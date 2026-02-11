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
    title: "Compresser PDF",
    description: "Réduisez la taille de votre PDF sans perdre en qualité.",
    icon: FileDown,
    colorClass: "text-tool-compress",
    bgClass: "bg-tool-compress/10",
  },
  {
    id: "pdf-to-word",
    title: "PDF en Word",
    description: "Convertissez facilement vos fichiers PDF en documents Word modifiables.",
    icon: FileType,
    colorClass: "text-tool-convert",
    bgClass: "bg-tool-convert/10",
  },
  {
    id: "pdf-to-image",
    title: "PDF en Image",
    description: "Extrayez chaque page de votre PDF sous forme d'image JPG ou PNG.",
    icon: Image,
    colorClass: "text-tool-split",
    bgClass: "bg-tool-split/10",
  },
  {
    id: "merge",
    title: "Fusionner PDF",
    description: "Combinez plusieurs fichiers PDF en un seul document.",
    icon: Merge,
    colorClass: "text-tool-merge",
    bgClass: "bg-tool-merge/10",
  },
  {
    id: "split",
    title: "Diviser PDF",
    description: "Séparez un PDF en plusieurs fichiers individuels.",
    icon: Scissors,
    colorClass: "text-tool-split",
    bgClass: "bg-tool-split/10",
  },
  {
    id: "edit",
    title: "Modifier PDF",
    description: "Ajoutez du texte, des images et des annotations à votre PDF.",
    icon: Pencil,
    colorClass: "text-tool-edit",
    bgClass: "bg-tool-edit/10",
  },
  {
    id: "sign",
    title: "Signer PDF",
    description: "Signez vos documents PDF électroniquement en quelques clics.",
    icon: PenTool,
    colorClass: "text-tool-sign",
    bgClass: "bg-tool-sign/10",
  },
  {
    id: "protect",
    title: "Protéger PDF",
    description: "Ajoutez un mot de passe pour sécuriser votre document PDF.",
    icon: Lock,
    colorClass: "text-tool-protect",
    bgClass: "bg-tool-protect/10",
  },
  {
    id: "word-to-pdf",
    title: "Word en PDF",
    description: "Convertissez vos documents Word en fichiers PDF.",
    icon: FileText,
    colorClass: "text-tool-convert",
    bgClass: "bg-tool-convert/10",
  },
  {
    id: "excel-to-pdf",
    title: "Excel en PDF",
    description: "Transformez vos feuilles de calcul Excel en PDF.",
    icon: FileSpreadsheet,
    colorClass: "text-tool-ocr",
    bgClass: "bg-tool-ocr/10",
  },
  {
    id: "image-to-pdf",
    title: "Image en PDF",
    description: "Convertissez vos images JPG ou PNG en fichiers PDF.",
    icon: FileUp,
    colorClass: "text-tool-merge",
    bgClass: "bg-tool-merge/10",
  },
  {
    id: "ocr",
    title: "OCR PDF",
    description: "Reconnaissez le texte dans vos PDF scannés grâce à l'OCR.",
    icon: ScanText,
    colorClass: "text-tool-ocr",
    bgClass: "bg-tool-ocr/10",
  },
];
