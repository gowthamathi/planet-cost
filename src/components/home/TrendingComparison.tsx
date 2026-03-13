import Link from "next/link";
import type { Category } from "@/lib/types";

interface TrendingComparisonProps {
  category: Category;
}

export function TrendingComparison({ category }: TrendingComparisonProps) {
  if (!category.trendingComparison) return null;

  const { title, productA, productB, presetAttributesA, presetAttributesB } =
    category.trendingComparison;

  const paramsA = new URLSearchParams(
    Object.entries(presetAttributesA).map(([k, v]) => [k, String(v)])
  ).toString();
  const paramsB = new URLSearchParams(
    Object.entries(presetAttributesB).map(([k, v]) => [k, String(v)])
  ).toString();

  return (
    <Link
      href={`/compare?catA=${category.slug}&catB=${category.slug}&${paramsA}&${paramsB}`}
      className="block bg-white rounded-2xl border border-border-subtle p-4 card-hover min-w-[260px]"
    >
      <p className="text-xs text-text-muted uppercase tracking-wider mb-2">
        Trending comparison
      </p>
      <p className="text-sm font-medium text-text-primary">{title}</p>
      <div className="flex items-center gap-2 mt-3">
        <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full">
          {productA}
        </span>
        <span className="text-xs text-text-muted">vs</span>
        <span className="text-xs bg-green-50 text-green-600 px-2 py-0.5 rounded-full">
          {productB}
        </span>
      </div>
    </Link>
  );
}
