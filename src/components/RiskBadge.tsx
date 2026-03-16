interface RiskBadgeProps {
  density: string;
}

const getRiskLevel = (density: string) => {
  switch (density) {
    case "密集":
    case "较多":
      return { color: "bg-risk-danger", label: "高风险" };
    case "少量":
      return { color: "bg-risk-caution", label: "中风险" };
    case "偶尔出没":
      return { color: "bg-risk-safe", label: "低风险" };
    default:
      return { color: "bg-muted", label: "未知" };
  }
};

const RiskBadge = ({ density }: RiskBadgeProps) => {
  const risk = getRiskLevel(density);
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2 h-full min-h-[3rem] rounded-full ${risk.color}`} />
      <span className="text-xs font-medium text-muted-foreground">{risk.label}</span>
    </div>
  );
};

export default RiskBadge;
