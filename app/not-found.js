import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-20 bg-brand-bg">
      <span className="text-[10px] uppercase tracking-widest text-brand-text-muted font-semibold block mb-6">
        Error 404
      </span>

      <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-brand-text mb-4">
        Page not found.
      </h1>

      <p className="text-sm md:text-base font-light text-brand-text-muted max-w-md leading-relaxed mb-10">
        The page you're looking for doesn't exist or has been moved.
        Let's get you back to exploring premium accessories.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link
          href="/"
          className="apple-button-primary text-xs uppercase tracking-wider font-semibold flex items-center gap-2"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <Link
          href="/shop"
          className="apple-button-secondary text-xs uppercase tracking-wider font-medium"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
}
