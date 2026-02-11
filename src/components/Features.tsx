import { Shield, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Sécurisé",
    description: "Vos fichiers sont chiffrés et supprimés automatiquement après une heure.",
  },
  {
    icon: Zap,
    title: "Rapide",
    description: "Traitez vos PDF en quelques secondes grâce à notre technologie cloud.",
  },
  {
    icon: Globe,
    title: "Accessible partout",
    description: "Fonctionne sur tous les appareils, directement depuis votre navigateur.",
  },
];

const Features = () => {
  return (
    <section className="border-t border-border bg-secondary/50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-8 sm:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
