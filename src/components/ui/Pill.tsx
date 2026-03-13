import { cn } from "@/lib/utils";

interface PillProps {
  label: string;
  value: string;
  sublabel?: string;
  variant?: "green" | "yellow" | "orange" | "red" | "neutral";
}

const variantStyles = {
  green: "bg-emerald-50 text-emerald-700 border-emerald-200",
  yellow: "bg-amber-50 text-amber-700 border-amber-200",
  orange: "bg-orange-50 text-orange-700 border-orange-200",
  red: "bg-red-50 text-red-700 border-red-200",
  neutral: "bg-gray-50 text-gray-700 border-gray-200",
};

export function Pill({ label, value, sublabel, variant = "neutral" }: PillProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center px-4 py-3 rounded-2xl border",
        variantStyles[variant]
      )}
    >
      <span className="text-[10px] uppercase tracking-wider font-medium opacity-70">
        {label}
      </span>
      <span className="font-mono text-lg font-bold leading-tight mt-0.5">
        {value}
      </span>
      {sublabel && (
        <span className="text-[10px] opacity-60 mt-0.5">{sublabel}</span>
      )}
    </div>
  );
}

export function intensityToVariant(
  intensity: "low" | "medium" | "high"
): PillProps["variant"] {
  switch (intensity) {
    case "low":
      return "green";
    case "medium":
      return "yellow";
    case "high":
      return "red";
  }
}
