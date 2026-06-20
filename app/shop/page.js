"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { ArrowRight, HelpCircle } from "lucide-react";
import CategoryScroller from "@/components/CategoryScroller";

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
  };

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text py-8 md:py-12">
      {/* Editorial Page Header */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-10 select-none">
        <div className="md:col-span-8 flex flex-col">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-brand-text leading-tight">
            Shop Aura. <span className="text-brand-text-muted font-normal">Handcrafted accessories built for Apple.</span>
          </h1>
        </div>
        <div className="md:col-span-4 flex items-center gap-2 text-xs font-normal text-brand-text-muted pt-3">
          <HelpCircle className="w-4 h-4 text-brand-text-muted" />
          <span>Need help finding the correct fit?</span>
        </div>
      </section>

      {/* Category Scroller Navigation Filter */}
      <section className="mb-12 border-b border-brand-light-border pb-4">
        <CategoryScroller activeCategory={selectedCategory} onSelect={handleCategorySelect} />
      </section>

      {/* Product Catalog Grid */}
      <section className="py-8 px-6 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredProducts.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.id}`}
              className="bg-brand-secondary-bg border border-brand-border/40 p-6 flex flex-col justify-between h-[400px] rounded-[24px] hover:border-brand-border cubic-transition hover:shadow-md group relative overflow-hidden"
            >
              {/* Product Image preview box */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:opacity-90 cubic-transition group-hover:scale-[1.02]" 
                style={{ backgroundImage: `url('${p.image}')` }}
              />

              {/* Light overlay for text visibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent opacity-95" />

              <div className="relative z-10 flex justify-between items-start">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-brand-text-muted font-semibold bg-brand-light-border px-2 py-0.5 border border-brand-border/40">
                    {p.category.replace("-", " ")}
                  </span>
                  <h3 className="text-md font-semibold text-brand-text mt-3 mb-1">
                    {p.name}
                  </h3>
                  <p className="text-[11px] text-brand-text-muted font-light leading-relaxed">
                    {p.tagline}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 flex justify-between items-center border-t border-brand-border/30 mt-auto">
                <div className="flex gap-1.5 items-center">
                  {p.colors.map((c) => (
                    <span
                      key={c.name}
                      title={c.name}
                      className="w-3.5 h-3.5 rounded-full border border-brand-border/80 shadow-inner"
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-brand-text">${p.price}</span>
                  <span className="bg-brand-accent hover:bg-brand-accent-hover text-white p-1.5 rounded-full cubic-transition group-hover:translate-x-0.5">
                    <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
