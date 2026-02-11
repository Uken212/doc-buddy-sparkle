import { Link } from "react-router-dom";
import type { Tool } from "@/data/tools";

interface ToolCardProps {
  tool: Tool;
}

const ToolCard = ({ tool }: ToolCardProps) => {
  const Icon = tool.icon;

  return (
    <Link
      to={`/tool/${tool.id}`}
      className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-1 hover:border-primary/20 focus:outline-none focus:ring-2 focus:ring-ring"
    >
      <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${tool.bgClass} transition-transform duration-200 group-hover:scale-110`}>
        <Icon className={`h-7 w-7 ${tool.colorClass}`} />
      </div>
      <h3 className="text-base font-semibold text-foreground">{tool.title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
    </Link>
  );
};

export default ToolCard;
