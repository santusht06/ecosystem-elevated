import { cn } from "@/lib/utils";
import Reveal from "./Reveal";

/**
 * PageHeader — Large Apple-style page header used on editorial pages.
 */
export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  description,
  children,
  className,
  align = "left",
}) {
  const alignClasses = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <section
      className={cn(
        "max-w-6xl mx-auto px-6 md:px-12 py-16 md:py-24 select-none",
        className
      )}
    >
      <Reveal>
        <div className={cn("max-w-3xl", alignClasses[align])}>
          {eyebrow && (
            <span className="text-[10px] uppercase tracking-widest text-brand-text-muted font-semibold block mb-4">
              {eyebrow}
            </span>
          )}

          {title && (
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tighter text-brand-text leading-[1.05] mb-4">
              {title}
            </h1>
          )}

          {subtitle && (
            <p className="text-lg md:text-xl font-light text-brand-text-muted tracking-tight mb-4">
              {subtitle}
            </p>
          )}

          {description && (
            <p className="text-xs md:text-sm font-light text-brand-text-muted leading-relaxed max-w-xl">
              {description}
            </p>
          )}

          {children && <div className="mt-8">{children}</div>}
        </div>
      </Reveal>
    </section>
  );
}
