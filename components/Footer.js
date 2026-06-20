import Link from "next/link";
import { Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-secondary-bg border-t border-brand-border pt-16 pb-8 px-6 md:px-12 text-brand-text-muted text-xs font-light tracking-wide">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
        <div className="col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-1.5 text-brand-text font-normal text-sm tracking-widest">
            <Shield className="w-4 h-4 stroke-[1.5] text-brand-text" />
            <span>AURA</span>
          </div>
          <p className="text-[11px] leading-relaxed max-w-sm">
            Ecosystem accessories created with grade 5 titanium, aerospace aluminum, and premium Italian full-grain leather. Designed in California.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-brand-text font-semibold text-[11px] uppercase tracking-wider">Ecosystem</h4>
          <Link href="/shop" className="hover:text-brand-text cubic-transition">Shop All</Link>
          <Link href="/category/iphone" className="hover:text-brand-text cubic-transition">iPhone</Link>
          <Link href="/category/macbook" className="hover:text-brand-text cubic-transition">MacBook</Link>
          <Link href="/category/ipad" className="hover:text-brand-text cubic-transition">iPad</Link>
          <Link href="/category/apple-watch" className="hover:text-brand-text cubic-transition">Apple Watch</Link>
          <Link href="/category/airpods" className="hover:text-brand-text cubic-transition">AirPods</Link>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-brand-text font-semibold text-[11px] uppercase tracking-wider">About</h4>
          <span className="cursor-default">Our Materials</span>
          <span className="cursor-default">Design Philosophy</span>
          <span className="cursor-default">Sustainability</span>
          <span className="cursor-default">Press Room</span>
        </div>

        <div className="flex flex-col gap-3">
          <h4 className="text-brand-text font-semibold text-[11px] uppercase tracking-wider">Legal</h4>
          <span className="hover:text-brand-text cubic-transition cursor-pointer">Privacy Policy</span>
          <span className="hover:text-brand-text cubic-transition cursor-pointer">Terms of Service</span>
          <span className="hover:text-brand-text cubic-transition cursor-pointer">Cookie Settings</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-brand-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-brand-text-muted/80">
        <p>© {currentYear} Aura Inc. All rights reserved. Aura is an independent brand designing premium accessories compatible with the Apple ecosystem.</p>
        <p>Crafted for the discerning.</p>
      </div>
    </footer>
  );
}
