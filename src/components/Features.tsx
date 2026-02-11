import { Shield, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Bank-level security",
    description: "Your files are encrypted with 256-bit SSL and automatically deleted after one hour.",
  },
  {
    icon: Zap,
    title: "Lightning fast",
    description: "Process your PDFs in seconds with our cloud-powered infrastructure.",
  },
  {
    icon: Globe,
    title: "Works everywhere",
    description: "Access all tools from any device, right in your browser. No installs needed.",
  },
];

const Features = () => {
  return (
    <section className="border-t border-border bg-secondary/50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 sm:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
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
