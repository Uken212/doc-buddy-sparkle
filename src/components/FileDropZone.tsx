import { useState, useCallback, useRef, useEffect } from "react";
import { Upload, X, FileText, CheckCircle2, Download, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type ProcessingState = "idle" | "processing" | "done" | "error";

interface ConversionResult {
  blob: Blob;
  filename: string;
}

interface FileDropZoneProps {
  acceptedTypes?: string;
  colorClass?: string;
  onFilesSelected?: (files: File[]) => void;
  convertFile?: (file: File) => Promise<ConversionResult>;
}

const FileDropZone = ({ acceptedTypes = ".pdf", colorClass = "text-primary", onFilesSelected, convertFile }: FileDropZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [state, setState] = useState<ProcessingState>("idle");
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<ConversionResult[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    setFiles((prev) => [...prev, ...droppedFiles]);
    onFilesSelected?.(droppedFiles);
  }, [onFilesSelected]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selected = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selected]);
      onFilesSelected?.(selected);
    }
  }, [onFilesSelected]);

  const removeFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const startProcessing = useCallback(async () => {
    setState("processing");
    setProgress(0);
    setErrorMsg("");
    setResults([]);

    if (convertFile) {
      try {
        const allResults: ConversionResult[] = [];
        for (let i = 0; i < files.length; i++) {
          setProgress(Math.round(((i) / files.length) * 80));
          const result = await convertFile(files[i]);
          allResults.push(result);
        }
        setResults(allResults);
        setProgress(100);
        setState("done");
      } catch (err: any) {
        console.error("Conversion error:", err);
        setErrorMsg(err?.message || "Conversion failed. Please try again.");
        setState("error");
      }
    } else {
      // Simulated processing for tools without a real converter
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setState("done");
            return 100;
          }
          const remaining = 100 - prev;
          const increment = Math.max(0.5, remaining * 0.08);
          return Math.min(100, prev + increment);
        });
      }, 80);
    }
  }, [files, convertFile]);

  const reset = useCallback(() => {
    setState("idle");
    setProgress(0);
    setFiles([]);
    setResults([]);
    setErrorMsg("");
  }, []);

  // --- ERROR STATE ---
  if (state === "error") {
    return (
      <div className="w-full max-w-2xl mx-auto animate-fade-in">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-destructive/30 bg-card p-12 text-center shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
            <X className="h-10 w-10 text-destructive" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Conversion failed</h2>
            <p className="mt-2 text-muted-foreground">{errorMsg}</p>
          </div>
          <Button size="lg" variant="outline" onClick={reset} className="gap-2 rounded-xl">
            <RotateCcw className="h-4 w-4" />
            Try again
          </Button>
        </div>
      </div>
    );
  }

  // --- DONE STATE ---
  if (state === "done") {
    return (
      <div className="w-full max-w-2xl mx-auto animate-fade-in">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-12 text-center shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10 animate-scale-in">
            <CheckCircle2 className="h-10 w-10 text-success" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Processing complete!</h2>
            <p className="mt-2 text-muted-foreground">
              {files.length} file{files.length > 1 ? "s" : ""} processed successfully
            </p>
          </div>

          <div className="w-full space-y-2">
            {(results.length > 0 ? results : files).map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3"
              >
                <FileText className={cn("h-5 w-5 shrink-0", colorClass)} />
                <p className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
                  {"filename" in item ? item.filename : (item as File).name}
                </p>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
              </div>
            ))}
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="flex-1 gap-2 rounded-xl shadow-lg shadow-primary/20"
              onClick={() => {
                if (results.length > 0) {
                  results.forEach((r) => {
                    const url = URL.createObjectURL(r.blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = r.filename;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                  });
                } else {
                  files.forEach((file) => {
                    const url = URL.createObjectURL(file);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = file.name;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                  });
                }
              }}
            >
              <Download className="h-4 w-4" />
              Download
            </Button>
            <Button size="lg" variant="outline" onClick={reset} className="flex-1 gap-2 rounded-xl">
              <RotateCcw className="h-4 w-4" />
              New file
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // --- PROCESSING STATE ---
  if (state === "processing") {
    return (
      <div className="w-full max-w-2xl mx-auto animate-fade-in">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-12 text-center shadow-sm">
          <div className="relative flex h-20 w-20 items-center justify-center">
            <div className="absolute inset-0 rounded-full border-4 border-muted" />
            <div
              className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"
              style={{ animationDuration: "1s" }}
            />
            <span className="text-lg font-bold text-foreground">{Math.round(progress)}%</span>
          </div>

          <div>
            <h2 className="text-xl font-bold text-foreground">Processing…</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Please wait a moment
            </p>
          </div>

          <div className="w-full space-y-3">
            <Progress value={progress} className="h-2.5 rounded-full" />
            <div className="space-y-1.5">
              {files.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3"
                >
                  <FileText className={cn("h-5 w-5 shrink-0", colorClass)} />
                  <p className="min-w-0 flex-1 truncate text-left text-sm font-medium text-foreground">
                    {file.name}
                  </p>
                  {progress >= 100 ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                  ) : (
                    <span className="shrink-0 text-xs text-muted-foreground">{Math.round(progress)}%</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- IDLE STATE (drop zone) ---
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-12 transition-all duration-200 cursor-pointer",
          isDragging
            ? "border-primary bg-primary/5 scale-[1.02]"
            : "border-border bg-card hover:border-primary/40 hover:bg-primary/[0.02]"
        )}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          inputRef.current?.click();
        }}
      >
        <div className={cn("flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10")}>
          <Upload className={cn("h-8 w-8", colorClass)} />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-foreground">
            Drop your files here
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            or click to browse
          </p>
        </div>
        <Button
          type="button"
          variant="default"
          size="lg"
          className="mt-2 rounded-xl px-8 shadow-lg shadow-primary/20"
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current?.click();
          }}
        >
          Choose file
        </Button>
        <input
          ref={inputRef}
          type="file"
          accept={acceptedTypes}
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {files.length > 0 && (
        <div className="mt-6 space-y-2 animate-fade-in">
          {files.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-sm"
            >
              <FileText className={cn("h-5 w-5 shrink-0", colorClass)} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(index);
                }}
                className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
          <Button
            size="lg"
            onClick={startProcessing}
            className="mt-4 w-full rounded-xl shadow-lg shadow-primary/20"
          >
            Start processing
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileDropZone;
