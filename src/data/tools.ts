import { FileDown, FileUp, Merge, Scissors, Pencil, PenTool, Lock, ScanText, FileType, Image, FileSpreadsheet, FileText } from "lucide-react";

export type Tool = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string;
  bgClass: string;
};

export const pdfTools: Tool[] = [
  {
    id: "compress",
    title: "Compress PDF",
    description: "Reduce file size while maintaining quality.",
    icon: FileDown,
    colorClass: "text-tool-compress",
    bgClass: "bg-tool-compress/10",
  },
  {
    id: "pdf-to-word",
    title: "PDF to Word",
    description: "Convert your PDFs into editable Word documents.",
    icon: FileType,
    colorClass: "text-tool-convert",
    bgClass: "bg-tool-convert/10",
  },
  {
    id: "pdf-to-image",
    title: "PDF to Image",
    description: "Extract each page as a high-quality JPG or PNG.",
    icon: Image,
    colorClass: "text-tool-split",
    bgClass: "bg-tool-split/10",
  },
  {
    id: "merge",
    title: "Merge PDF",
    description: "Combine multiple PDFs into a single document.",
    icon: Merge,
    colorClass: "text-tool-merge",
    bgClass: "bg-tool-merge/10",
  },
  {
    id: "split",
    title: "Split PDF",
    description: "Separate a PDF into individual files.",
    icon: Scissors,
    colorClass: "text-tool-split",
    bgClass: "bg-tool-split/10",
  },
  {
    id: "edit",
    title: "Edit PDF",
    description: "Add text, images, and annotations to any PDF.",
    icon: Pencil,
    colorClass: "text-tool-edit",
    bgClass: "bg-tool-edit/10",
  },
  {
    id: "sign",
    title: "Sign PDF",
    description: "Electronically sign your documents in seconds.",
    icon: PenTool,
    colorClass: "text-tool-sign",
    bgClass: "bg-tool-sign/10",
  },
  {
    id: "protect",
    title: "Protect PDF",
    description: "Add password protection to secure your PDF.",
    icon: Lock,
    colorClass: "text-tool-protect",
    bgClass: "bg-tool-protect/10",
  },
  {
    id: "word-to-pdf",
    title: "Word to PDF",
    description: "Convert Word documents to PDF format.",
    icon: FileText,
    colorClass: "text-tool-convert",
    bgClass: "bg-tool-convert/10",
  },
  {
    id: "excel-to-pdf",
    title: "Excel to PDF",
    description: "Transform your spreadsheets into PDF files.",
    icon: FileSpreadsheet,
    colorClass: "text-tool-ocr",
    bgClass: "bg-tool-ocr/10",
  },
  {
    id: "image-to-pdf",
    title: "Image to PDF",
    description: "Convert JPG or PNG images into PDF files.",
    icon: FileUp,
    colorClass: "text-tool-merge",
    bgClass: "bg-tool-merge/10",
  },
  {
    id: "ocr",
    title: "OCR PDF",
    description: "Recognize text in scanned PDFs with OCR.",
    icon: ScanText,
    colorClass: "text-tool-ocr",
    bgClass: "bg-tool-ocr/10",
  },
];
