import { FileText, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <FileText className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Smallpdf</span>
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            <button className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Outils <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <a href="#" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
              Tarifs
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
            Se connecter
          </Button>
          <Button size="sm">Essai gratuit</Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
