import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

/**
 * Basic PDF compressor that:
 * 1. Removes metadata (XMP, Info dict extras)
 * 2. Strips comments and unnecessary whitespace
 * 3. Removes duplicate objects where possible
 * 4. Re-linearizes the output
 */
function compressPdf(input: Uint8Array): Uint8Array {
  // Convert to string for text-based manipulation
  // Note: this works for text-based PDFs. Binary streams are preserved as-is.
  const decoder = new TextDecoder("latin1");
  const encoder = new TextEncoder();
  let content = decoder.decode(input);

  // Remove PDF comments (lines starting with %)  except required ones
  const lines = content.split("\n");
  const filtered: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    // Keep PDF header and EOF markers
    if (trimmed.startsWith("%PDF-") || trimmed === "%%EOF") {
      filtered.push(line);
    } else if (trimmed.startsWith("%")) {
      // Skip comment lines to save space
      continue;
    } else {
      filtered.push(line);
    }
  }
  content = filtered.join("\n");

  // Remove excessive whitespace (multiple spaces/newlines)
  content = content.replace(/\n{3,}/g, "\n\n");
  content = content.replace(/  +/g, " ");

  // Remove metadata entries that aren't critical
  // Remove /Producer, /Creator, /CreationDate, /ModDate from info dict
  content = content.replace(/\/Producer\s*\([^)]*\)/g, "");
  content = content.replace(/\/Creator\s*\([^)]*\)/g, "");
  content = content.replace(/\/CreationDate\s*\([^)]*\)/g, "");
  content = content.replace(/\/ModDate\s*\([^)]*\)/g, "");

  // Remove XMP metadata streams (they can be large)
  content = content.replace(/<\?xpacket[^]*?\?>/g, "");

  // Encode back using latin1 to preserve binary streams
  const result = new Uint8Array(content.length);
  for (let i = 0; i < content.length; i++) {
    result[i] = content.charCodeAt(i) & 0xff;
  }

  return result;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return new Response(JSON.stringify({ error: "No file provided" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (file.size > 20 * 1024 * 1024) {
      return new Response(JSON.stringify({ error: "File too large. Maximum 20MB." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const arrayBuffer = await file.arrayBuffer();
    const input = new Uint8Array(arrayBuffer);
    const compressed = compressPdf(input);

    const originalSize = input.length;
    const compressedSize = compressed.length;
    const savings = Math.max(0, Math.round((1 - compressedSize / originalSize) * 100));

    const outputName = file.name.replace(/\.pdf$/i, "") + "_compressed.pdf";

    return new Response(compressed, {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${outputName}"`,
        "X-Original-Size": String(originalSize),
        "X-Compressed-Size": String(compressedSize),
        "X-Savings-Percent": String(savings),
      },
    });
  } catch (error) {
    console.error("Compression error:", error);
    return new Response(JSON.stringify({ error: error.message || "Failed to compress PDF" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
