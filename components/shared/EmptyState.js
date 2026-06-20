import Link from "next/link";
import { cn } from "@/lib/utils";
import Button from "@/components/ui/Button";

/**
 * EmptyState — Shown when a list or view has no data.
 * Apple-style minimalist empty state with optional action.
 */
export default function EmptyState({
  icon: Icon,
  title = "Nothing here yet",
  description,
  actionLabel,
  actionHref,
  onAction,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-20 px-6",
        "bg-brand-secondary-bg border border-brand-border/40 rounded-[20px]",
        "animate-scale-up",
        className
      )}
    >
      {Icon && (
        <div className="w-16 h-16 rounded-full bg-brand-bg border border-brand-border/40 flex items-center justify-center mb-6">
          <Icon className="w-7 h-7 text-brand-text-muted stroke-[1.2]" />
        </div>
      )}

      <h3 className="text-lg font-light text-brand-text tracking-tight mb-2">
        {title}
      </h3>

      {description && (
        <p className="text-xs text-brand-text-muted font-light max-w-xs leading-relaxed mb-6">
          {description}
        </p>
      )}

      {actionLabel && actionHref && (
        <Link href={actionHref}>
          <Button variant="primary" size="sm">
            {actionLabel}
          </Button>
        </Link>
      )}

      {actionLabel && onAction && !actionHref && (
        <Button variant="primary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
