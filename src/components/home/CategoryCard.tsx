import Link from "next/link";
import type { Category } from "@/lib/types";

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/product/${category.slug}`}
      className="group block bg-white rounded-2xl border border-border-subtle p-5 card-hover"
    >
      <span className="text-3xl block mb-3">{category.icon}</span>
      <h3 className="font-semibold text-text-primary text-sm group-hover:text-planet-900 transition-colors">
        {category.name}
      </h3>
      <p className="text-xs text-text-muted mt-1 leading-relaxed">
        {category.tagline}
      </p>
    </Link>
  );
}
