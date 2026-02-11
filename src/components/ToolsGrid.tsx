import { pdfTools } from "@/data/tools";
import ToolCard from "@/components/ToolCard";

const ToolsGrid = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="mb-2 text-center text-2xl font-bold text-foreground sm:text-3xl">
        Tous les outils PDF dont vous avez besoin
      </h2>
      <p className="mx-auto mb-12 max-w-lg text-center text-muted-foreground">
        Compressez, convertissez, fusionnez et bien plus encore — tout en un seul endroit.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-5">
        {pdfTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </section>
  );
};

export default ToolsGrid;
