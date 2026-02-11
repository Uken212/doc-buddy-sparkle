import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { pdfTools } from "@/data/tools";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FileDropZone from "@/components/FileDropZone";
import { supabase } from "@/integrations/supabase/client";

const acceptedTypesMap: Record<string, string> = {
  "compress": ".pdf",
  "pdf-to-word": ".pdf",
  "pdf-to-image": ".pdf",
  "merge": ".pdf",
  "split": ".pdf",
  "edit": ".pdf",
  "sign": ".pdf",
  "protect": ".pdf",
  "word-to-pdf": ".doc,.docx",
  "excel-to-pdf": ".xls,.xlsx",
  "image-to-pdf": ".jpg,.jpeg,.png,.webp,.bmp,.gif",
  "ocr": ".pdf",
};

const ToolPage = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = pdfTools.find((t) => t.id === toolId);

  if (!tool) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Navbar />
        <main className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground">Tool not found</h1>
            <Link to="/" className="mt-4 inline-block text-primary hover:underline">
              Back to home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = tool.icon;
  const accepted = acceptedTypesMap[tool.id] || ".pdf";

  const callEdgeFunction = async (file: File, functionName: string, outputExtension: string) => {
    const formData = new FormData();
    formData.append("file", file);

    const { data: { session } } = await supabase.auth.getSession();
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/${functionName}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session?.access_token || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      const err = await response.json().catch(() => ({ error: "Processing failed" }));
      throw new Error(err.error || "Processing failed");
    }

    const blob = await response.blob();
    const baseName = file.name.replace(/\.[^.]+$/, "");
    const filename = `${baseName}${outputExtension}`;
    return { blob, filename };
  };

  const getConvertFile = () => {
    switch (tool.id) {
      case "pdf-to-word":
        return (file: File) => callEdgeFunction(file, "convert-pdf-to-word", ".docx");
      case "compress":
        return (file: File) => callEdgeFunction(file, "compress-pdf", "_compressed.pdf");
      case "pdf-to-image":
        return (file: File) => callEdgeFunction(file, "pdf-to-image", "_images.zip");
      default:
        return undefined;
    }
  };

  const convertFile = getConvertFile();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All tools
          </Link>

          <div className="mb-10 text-center">
            <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${tool.bgClass}`}>
              <Icon className={`h-8 w-8 ${tool.colorClass}`} />
            </div>
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl">{tool.title}</h1>
            <p className="mx-auto mt-3 max-w-md text-lg text-muted-foreground">{tool.description}</p>
          </div>

          <FileDropZone acceptedTypes={accepted} colorClass={tool.colorClass} convertFile={convertFile} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ToolPage;
