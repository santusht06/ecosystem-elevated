"use client";

import Link from "next/link";
import { ArrowRight, HelpCircle, Store as StoreIcon, MessageSquare } from "lucide-react";
import CategoryScroller from "@/components/CategoryScroller";
import { products } from "@/data/products";

export default function Home() {
  // Select first 4 products for "The Latest" carousel
  const latestProducts = products.slice(0, 4);
  // Select remaining products or all for the accessories list
  const accessoryProducts = products.slice(2, 6);

  return (
    <div className="relative w-full bg-brand-bg text-brand-text py-8 md:py-12">
      {/* 1. Welcome Header (Apple Store Welcome Banner) */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-10 select-none">
        <div className="md:col-span-8 flex flex-col">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-brand-text leading-tight">
            Store. <span className="text-brand-text-muted font-normal">The best way to buy the products you love.</span>
          </h1>
        </div>
        <div className="md:col-span-4 flex flex-col gap-3 text-xs font-normal text-brand-text-muted pt-2">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-brand-accent stroke-[1.5]" />
            <div>
              <p className="text-brand-text">Need shopping help?</p>
              <button className="text-brand-accent hover:underline text-left">Ask a Specialist</button>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <StoreIcon className="w-4 h-4 text-brand-text stroke-[1.5]" />
            <div>
              <p className="text-brand-text">Visit an Aura Store</p>
              <button className="text-brand-accent hover:underline text-left">Find a location near you</button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Circular Category Slider */}
      <section className="mb-14">
        <CategoryScroller />
      </section>

      {/* 3. The Latest Carousel (Horizontal Snapping Row) */}
      <section className="mb-20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 md:px-12 mb-6 select-none">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            The latest. <span className="text-brand-text-muted font-normal">Take a look at what’s new right now.</span>
          </h2>
        </div>

        {/* Snapping scroller */}
        <div className="flex gap-6 overflow-x-auto pb-8 px-6 md:px-12 hide-scrollbar snap-x scroll-smooth">
          {latestProducts.map((p, index) => {
            const isDarkCard = index % 2 === 1; // Alternating dark and light cards
            return (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className={`w-[290px] md:w-[380px] h-[450px] shrink-0 rounded-[28px] p-8 flex flex-col justify-between cubic-transition snap-start hover:scale-[1.01] shadow-sm relative overflow-hidden border border-brand-border/30 ${
                  isDarkCard ? "bg-brand-text text-white" : "bg-brand-secondary-bg text-brand-text"
                }`}
              >
                {/* Product Image background overlay */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:opacity-90 mix-blend-multiply"
                  style={{ backgroundImage: `url('${p.image}')` }}
                />
                
                {/* Dynamic light gradient for light card, dark gradient for dark card */}
                <div className={`absolute inset-0 opacity-90 ${
                  isDarkCard 
                    ? "bg-gradient-to-t from-black via-black/30 to-transparent" 
                    : "bg-gradient-to-t from-white via-white/50 to-transparent"
                }`} />

                <div className="relative z-10">
                  <span className={`text-[9px] uppercase tracking-widest font-semibold block mb-2 ${
                    isDarkCard ? "text-brand-light-border" : "text-brand-text-muted"
                  }`}>
                    {index === 0 && <span className="text-[#bf4800] uppercase font-bold mr-2">New</span>}
                    {p.category.toUpperCase()} ACCESSORY
                  </span>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight max-w-[220px] leading-tight">
                    {p.name}
                  </h3>
                  <p className={`text-xs font-light mt-2 max-w-[200px] leading-relaxed ${
                    isDarkCard ? "text-brand-light-border/80" : "text-brand-text-muted"
                  }`}>
                    {p.tagline}
                  </p>
                </div>

                <div className="relative z-10 flex justify-between items-center pt-4 border-t border-brand-border/20 mt-auto">
                  <span className="text-sm font-semibold">${p.price}</span>
                  <span className={`text-xs font-semibold tracking-wide flex items-center gap-1 hover:underline ${
                    isDarkCard ? "text-white" : "text-brand-accent"
                  }`}>
                    <span>Buy</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Accessories Scroll Row ("Accessories. Organized by device.") */}
      <section className="mb-20 overflow-hidden bg-brand-secondary-bg py-16 border-t border-b border-brand-border/40">
        <div className="max-w-6xl mx-auto px-6 md:px-12 mb-8 select-none">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
            Accessories. <span className="text-brand-text-muted font-normal">Organized by device.</span>
          </h2>
        </div>

        {/* Snapping scroller */}
        <div className="flex gap-6 overflow-x-auto px-6 md:px-12 hide-scrollbar snap-x scroll-smooth">
          {accessoryProducts.map((p) => (
            <Link
              key={p.id}
              href={`/product/${p.id}`}
              className="w-[280px] md:w-[320px] h-[340px] shrink-0 bg-white rounded-[24px] p-6 flex flex-col justify-between cubic-transition snap-start hover:scale-[1.01] shadow-sm relative overflow-hidden border border-brand-border/30 group"
            >
              {/* Product image backdrop */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-85 cubic-transition"
                style={{ backgroundImage: `url('${p.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent opacity-90" />

              <div className="relative z-10">
                <span className="text-[9px] uppercase tracking-wider text-brand-text-muted font-semibold bg-brand-secondary-bg border border-brand-border/40 px-2 py-0.5">
                  {p.category}
                </span>
                <h3 className="text-md font-semibold text-brand-text mt-4 leading-tight">
                  {p.name}
                </h3>
              </div>

              <div className="relative z-10 flex justify-between items-center mt-auto border-t border-brand-border/20 pt-4">
                <span className="text-xs font-semibold text-brand-text">${p.price}</span>
                <span className="text-brand-accent text-xs font-normal group-hover:translate-x-0.5 cubic-transition flex items-center gap-1">
                  <span>Shop</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Brand Story Creed Banner */}
      <section className="py-20 max-w-4xl mx-auto text-center px-6 select-none">
        <span className="text-[10px] uppercase tracking-widest text-brand-text-muted font-bold block mb-4">AURA Creed</span>
        <p className="text-2xl md:text-3xl font-light text-brand-text leading-relaxed tracking-tight">
          “We believe design is not how it looks, but how it aligns. We don’t build accessories to stand out; we build them to integrate, completing the ecosystem you already own.”
        </p>
        <div className="w-12 h-px bg-brand-border mx-auto my-8" />
        <span className="text-xs text-brand-text-muted font-normal uppercase tracking-wider">Designed in California</span>
      </section>
    </div>
  );
}
