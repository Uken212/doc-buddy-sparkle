import { pdfTools } from "@/data/tools";
import ToolCard from "@/components/ToolCard";

const ToolsGrid = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <h2 className="mb-3 text-center text-2xl font-bold text-foreground sm:text-3xl">
        Every PDF tool you need
      </h2>
      <p className="mx-auto mb-14 max-w-lg text-center text-muted-foreground">
        Compress, convert, merge, and more — all in one place.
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
