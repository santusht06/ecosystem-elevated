"use client";

import Link from "next/link";
import { Laptop, Smartphone, Tablet, Watch, Headphones, Grid } from "lucide-react";

const categories = [
  { id: "macbook", label: "Mac", icon: Laptop, link: "/category/macbook" },
  { id: "iphone", label: "iPhone", icon: Smartphone, link: "/category/iphone" },
  { id: "ipad", label: "iPad", icon: Tablet, link: "/category/ipad" },
  { id: "apple-watch", label: "Apple Watch", icon: Watch, link: "/category/apple-watch" },
  { id: "airpods", label: "AirPods", icon: Headphones, link: "/category/airpods" },
  { id: "all", label: "All Accessories", icon: Grid, link: "/shop" },
];

export default function CategoryScroller({ activeCategory = null, onSelect = null }) {
  return (
    <div className="w-full select-none pb-6">
      <div className="flex gap-8 md:gap-12 overflow-x-auto py-4 px-4 md:justify-center hide-scrollbar snap-x">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = activeCategory === cat.id;

          const content = (
            <div className="flex flex-col items-center gap-3 shrink-0 cursor-pointer group snap-start">
              {/* Circle Icon Container */}
              <div 
                className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center cubic-transition ${
                  isSelected 
                    ? "bg-brand-text text-white shadow-md border-brand-text" 
                    : "bg-brand-secondary-bg hover:bg-brand-light-border border border-brand-border/30 hover:border-brand-border"
                } group-hover:scale-105`}
              >
                <Icon className={`w-8 h-8 md:w-10 md:h-10 stroke-[1.2] ${isSelected ? "text-white" : "text-brand-text"}`} />
              </div>
              
              {/* Label */}
              <span className={`text-[11px] font-normal tracking-wide cubic-transition text-center ${
                isSelected ? "text-brand-text font-semibold" : "text-brand-text-muted group-hover:text-brand-text"
              }`}>
                {cat.label}
              </span>
            </div>
          );

          if (onSelect) {
            return (
              <button key={cat.id} onClick={() => onSelect(cat.id)} className="focus:outline-none">
                {content}
              </button>
            );
          }

          return (
            <Link key={cat.id} href={cat.link}>
              {content}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
