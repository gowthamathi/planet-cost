import type { Confidence } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ConfidenceBadgeProps {
  confidence: Confidence;
}

const dots: Record<Confidence, number> = {
  low: 1,
  medium: 2,
  high: 3,
};

const colors: Record<Confidence, string> = {
  low: "text-orange-500",
  medium: "text-amber-500",
  high: "text-emerald-500",
};

export function ConfidenceBadge({ confidence }: ConfidenceBadgeProps) {
  const filled = dots[confidence];
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex gap-0.5">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className={cn(
              "w-2 h-2 rounded-full",
              i <= filled ? colors[confidence].replace("text-", "bg-") : "bg-gray-200"
            )}
          />
        ))}
      </div>
      <span className="text-xs text-text-muted capitalize">{confidence} confidence</span>
    </div>
  );
}
