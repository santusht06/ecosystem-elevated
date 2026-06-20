"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: "iphone",
    name: "iPhone",
    tagline: "Uncompromising Protection.",
    description: "Aramid carbon fiber weaves combined with full-grain Italian leather.",
    link: "/category/iphone",
    image: "/images/iphone_case.png",
  },
  {
    id: "macbook",
    name: "MacBook",
    tagline: "Elevated Architecture.",
    description: "Machined aerospace aluminum stand that perfectly complements your desk setup.",
    link: "/category/macbook",
    image: "/images/macbook_stand.png",
  },
  {
    id: "ipad",
    name: "iPad",
    tagline: "Magnetic Agility.",
    description: "Floating leather folio mount with variable precision typing angles.",
    link: "/category/ipad",
    image: "/images/ipad_folio.png",
  },
  {
    id: "watch",
    name: "Watch",
    tagline: "Wrist Heritage.",
    description: "Grade 5 titanium buckles paired with premium tanned leather bands.",
    link: "/category/apple-watch",
    image: "/images/watch_band.png",
  },
  {
    id: "airpods",
    name: "AirPods",
    tagline: "Resonant Shell.",
    description: "Minimalist carbon-shield enclosures with micro-textured titanium clips.",
    link: "/category/airpods",
    image: "/images/airpods_case.png",
  },
];

export default function EcosystemShowcase() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="ecosystem" className="py-24 px-6 md:px-12 bg-brand-bg max-w-7xl mx-auto border-t border-brand-border">
      <div className="mb-16">
        <span className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold block mb-3">
          The Ecosystem
        </span>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-text">
          Designed for Apple.
        </h2>
        <p className="text-brand-text-muted text-xs md:text-sm font-light mt-4 max-w-lg leading-relaxed">
          Every accessory is engineered as a seamless extension of Apple's aesthetic language, integrating high-grade materials with clean structural principles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {products.map((product, idx) => {
          const isHovered = hoveredIndex === idx;
          const isAnythingHovered = hoveredIndex !== null;

          return (
            <Link
              href={product.link}
              key={product.id}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative h-[380px] md:h-[450px] overflow-hidden border border-brand-border/60 bg-brand-secondary-bg p-6 flex flex-col justify-between cubic-transition group cursor-pointer ${
                isAnythingHovered && !isHovered ? "opacity-60 scale-[0.98]" : "opacity-100 scale-100"
              } shadow-sm`}
            >
              {/* Product Background Image Placeholder (User can feed actual images) */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:opacity-85 cubic-transition group-hover:scale-105"
                style={{ backgroundImage: `url('${product.image}')` }}
              />

              {/* Gradient Shade for premium readability in light theme */}
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent opacity-90" />

              <div className="relative z-10 flex justify-between items-start">
                <span className="text-xs font-semibold text-brand-text-muted tracking-wider uppercase">
                  {product.name}
                </span>
                <ArrowRight className="w-4 h-4 text-brand-text-muted group-hover:text-brand-text cubic-transition group-hover:translate-x-1" />
              </div>

              <div className="relative z-10">
                <h3 className="text-lg font-normal tracking-tight text-brand-text mb-2">
                  {product.tagline}
                </h3>
                <p className="text-[11px] leading-relaxed text-brand-text-muted font-light group-hover:text-brand-text cubic-transition max-w-[200px]">
                  {product.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
