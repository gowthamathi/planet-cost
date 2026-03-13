import { SearchBar } from "@/components/home/SearchBar";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { TrendingComparison } from "@/components/home/TrendingComparison";
import { categories } from "@/data/categories";

export default function Home() {
  const trending = categories.filter((c) => c.trendingComparison);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      {/* Hero */}
      <section className="py-16 sm:py-24 text-center">
        <h1 className="text-3xl sm:text-5xl font-bold text-text-primary tracking-tight leading-tight">
          If convenience had a bill,
          <br />
          <span className="text-planet-500">here it is.</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-text-secondary max-w-lg mx-auto">
          See the real environmental cost of everyday products.
          Not a guilt trip — just data, honestly presented.
        </p>
        <div className="mt-8">
          <SearchBar />
        </div>
      </section>

      {/* Categories */}
      <section className="pb-12">
        <h2 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">
          Pick a product
        </h2>
        <CategoryGrid />
      </section>

      {/* Trending Comparisons */}
      {trending.length > 0 && (
        <section className="pb-16">
          <h2 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">
            Trending comparisons
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3">
            {trending.slice(0, 3).map((cat) => (
              <TrendingComparison key={cat.slug} category={cat} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
