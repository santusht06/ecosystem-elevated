import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Breadcrumb navigation component.
 * @param {Array} items - Array of { label, href } objects
 */
export default function Breadcrumb({ items = [], className }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn(
        "flex items-center gap-1.5 text-[11px] text-brand-text-muted font-light select-none",
        className
      )}
    >
      <Link
        href="/"
        className="hover:text-brand-text cubic-transition flex items-center gap-1"
      >
        <Home className="w-3 h-3" />
        <span>Home</span>
      </Link>

      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-1.5">
          <ChevronRight className="w-3 h-3 text-brand-border" />
          {index === items.length - 1 ? (
            <span className="text-brand-text font-medium">{item.label}</span>
          ) : (
            <Link
              href={item.href}
              className="hover:text-brand-text cubic-transition"
            >
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
