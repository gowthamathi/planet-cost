"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { categories } from "@/data/categories";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const filtered = query.length > 0
    ? categories.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.tagline.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="relative max-w-md mx-auto">
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products... (phone, AC, sneakers)"
          className="w-full pl-10 pr-4 py-3 rounded-xl border border-border-subtle bg-white text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-planet-500 focus:border-transparent"
        />
      </div>

      {filtered.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border-subtle rounded-xl shadow-lg overflow-hidden z-10">
          {filtered.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => {
                router.push(`/product/${cat.slug}`);
                setQuery("");
              }}
              className="w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-surface-secondary transition-colors"
            >
              <span className="text-xl">{cat.icon}</span>
              <div>
                <p className="text-sm font-medium text-text-primary">
                  {cat.name}
                </p>
                <p className="text-xs text-text-muted">{cat.tagline}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
