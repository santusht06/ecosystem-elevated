import { cn } from "@/lib/utils";

const badgeVariants = {
  default: "bg-brand-secondary-bg text-brand-text-muted border-brand-border/40",
  primary: "bg-brand-accent/10 text-brand-accent border-brand-accent/20",
  success: "bg-green-50 text-green-700 border-green-200",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  danger: "bg-red-50 text-red-600 border-red-200",
  dark: "bg-brand-text text-white border-brand-text",
  new: "bg-[#bf4800]/10 text-[#bf4800] border-[#bf4800]/20",
};

export default function Badge({
  children,
  variant = "default",
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5",
        "text-[10px] uppercase tracking-widest font-semibold",
        "border rounded-sm select-none",
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
