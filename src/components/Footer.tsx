import { FileText } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary">
            <FileText className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold text-foreground">Smallpdf</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 Smallpdf — PDF made simple.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
