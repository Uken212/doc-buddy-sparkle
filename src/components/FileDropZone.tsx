import { useState, useCallback, useRef } from "react";
import { Upload, X, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FileDropZoneProps {
  acceptedTypes?: string;
  colorClass?: string;
  onFilesSelected?: (files: File[]) => void;
}

const FileDropZone = ({ acceptedTypes = ".pdf", colorClass = "text-primary", onFilesSelected }: FileDropZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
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

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "relative flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-12 transition-all duration-200 cursor-pointer",
          isDragging
            ? "border-primary bg-primary/5 scale-[1.02]"
            : "border-border bg-card hover:border-primary/40 hover:bg-primary/[0.02]"
        )}
      >
        <div className={cn("flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10")}>
          <Upload className={cn("h-8 w-8", colorClass)} />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-foreground">
            Glissez vos fichiers ici
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            ou cliquez pour sélectionner
          </p>
        </div>
        <Button variant="default" size="lg" className="mt-2 rounded-xl px-8 shadow-lg shadow-primary/20">
          Choisir un fichier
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
        <div className="mt-6 space-y-2">
          {files.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="flex items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-sm"
            >
              <FileText className={cn("h-5 w-5 shrink-0", colorClass)} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {(file.size / 1024 / 1024).toFixed(2)} Mo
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
          <Button size="lg" className="mt-4 w-full rounded-xl shadow-lg shadow-primary/20">
            Lancer le traitement
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileDropZone;
