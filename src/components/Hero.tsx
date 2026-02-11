import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background px-4 pb-12 pt-16 sm:px-6 sm:pb-16 sm:pt-24 lg:px-8">
      {/* Subtle gradient background */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Le PDF facile.
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Tous les outils dont vous avez besoin pour travailler avec vos PDF. Gratuit et facile d'utilisation.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <Button size="lg" className="h-14 gap-3 rounded-xl px-8 text-base font-semibold shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30">
            <Upload className="h-5 w-5" />
            Choisir un fichier
          </Button>
          <p className="text-sm text-muted-foreground">
            ou déposez un PDF ici
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
