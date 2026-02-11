import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pdfTools } from "@/data/tools";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <FileText className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">Smallpdf</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <div ref={menuRef} className="relative">
              <button
                onClick={() => setOpen((v) => !v)}
                className="flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Outils
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")} />
              </button>

              {open && (
                <div className="absolute left-1/2 top-full z-50 mt-2 w-[540px] -translate-x-1/2 animate-fade-in rounded-xl border border-border bg-popover p-4 shadow-xl">
                  <div className="grid grid-cols-2 gap-1">
                    {pdfTools.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <Link
                          key={tool.id}
                          to={`/tool/${tool.id}`}
                          onClick={() => setOpen(false)}
                          className="flex items-center gap-3 rounded-lg p-2.5 transition-colors hover:bg-accent"
                        >
                          <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", tool.bgClass)}>
                            <Icon className={cn("h-4.5 w-4.5", tool.colorClass)} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground">{tool.title}</p>
                            <p className="truncate text-xs text-muted-foreground">{tool.description}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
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
