import { format } from "date-fns";

interface ReportCardProps {
  location_name: string;
  bird_size: string;
  density: string;
  space_type: string;
  notes: string | null;
  created_at: string;
}

const getRiskColor = (density: string, bird_size: string) => {
  const isLarge = bird_size.startsWith("大型");
  const isMedium = bird_size.startsWith("中型");
  const isHighDensity = density.startsWith("高危");
  const isMedDensity = density.startsWith("中等");

  if (isLarge || isHighDensity) return "bg-risk-danger";
  if (isMedium || isMedDensity) return "bg-risk-caution";
  return "bg-risk-safe";
};

const getRiskLabel = (density: string, bird_size: string) => {
  const isLarge = bird_size.startsWith("大型");
  const isHighDensity = density.startsWith("高危");
  const isMedium = bird_size.startsWith("中型");
  const isMedDensity = density.startsWith("中等");

  if (isLarge || isHighDensity) return "高危";
  if (isMedium || isMedDensity) return "预警";
  return "安全";
};

const sizeIcon = (size: string) => {
  if (size.startsWith("小型"))
    return <div className="w-2.5 h-2.5 rounded-full bg-primary/50" />;
  if (size.startsWith("中型"))
    return <div className="w-3.5 h-3.5 rounded-sm bg-primary/50" />;
  if (size.startsWith("大型"))
    return <div className="w-4 h-4 rotate-45 bg-primary/50" style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }} />;
  return null;
};

const shortSize = (size: string) => {
  if (size.startsWith("小型")) return "小型";
  if (size.startsWith("中型")) return "中型";
  if (size.startsWith("大型")) return "大型";
  return size;
};

const shortDensity = (density: string) => {
  if (density.startsWith("极低")) return "极低";
  if (density.startsWith("中等")) return "中等";
  if (density.startsWith("高危")) return "高危";
  return density;
};

const ReportCard = ({ location_name, bird_size, density, space_type, notes, created_at }: ReportCardProps) => {
  const riskLabel = getRiskLabel(density, bird_size);

  return (
    <div className="bg-card rounded-xl border border-border/60 overflow-hidden flex transition-all hover:shadow-md">
      {/* Risk color strip */}
      <div className={`w-1.5 shrink-0 ${getRiskColor(density, bird_size)}`} />

      <div className="p-4 flex-1 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground leading-tight">{location_name}</h3>
            <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${
              riskLabel === "高危" ? "bg-risk-danger/15 text-destructive" :
              riskLabel === "预警" ? "bg-risk-caution/15 text-foreground" :
              "bg-risk-safe/15 text-foreground"
            }`}>
              {riskLabel}
            </span>
          </div>
          <span className="text-xs text-muted-foreground whitespace-nowrap">
            {format(new Date(created_at), "MM/dd")}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
            {sizeIcon(bird_size)}
            {shortSize(bird_size)}
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
            {shortDensity(density)}
          </span>
          <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium">
            {space_type}
          </span>
        </div>

        {notes && (
          <p className="text-sm text-muted-foreground leading-relaxed">{notes}</p>
        )}
      </div>
    </div>
  );
};

export default ReportCard;
