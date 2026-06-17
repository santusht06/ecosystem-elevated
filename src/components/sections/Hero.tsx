import { useEffect, useRef } from "react";
import heroImg from "@/assets/hero.jpg";

export function Hero() {
  const wrap = useRef<HTMLDivElement | null>(null);
  const img = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        if (img.current) {
          img.current.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(${1 + y * 0.00012})`;
        }
        if (wrap.current) {
          wrap.current.style.opacity = String(Math.max(0, 1 - y / 600));
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-background">
      <div className="absolute inset-0">
        <img
          ref={img}
          src={heroImg}
          alt="Premium titanium iPhone accessory floating in soft studio light"
          width={1920}
          height={1280}
          className="h-full w-full object-cover will-change-transform"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />
      </div>

      <div
        ref={wrap}
        className="relative z-10 container-wide h-full flex flex-col justify-center items-center text-center"
      >
        <p className="text-eyebrow mb-6 animate-[fade-in_1.2s_ease-out_both]">
          New · Coming 2026
        </p>
        <h1
          className="text-display-2xl text-foreground max-w-[14ch] animate-[fade-in_1.4s_ease-out_0.1s_both]"
        >
          Crafted for Apple.
        </h1>
        <p className="text-lede mt-6 max-w-xl animate-[fade-in_1.4s_ease-out_0.25s_both]">
          A new studio dedicated to accessories worthy of the devices you love.
          Minimal. Considered. Made to last.
        </p>
        <div className="mt-10 flex items-center gap-6 animate-[fade-in_1.4s_ease-out_0.4s_both]">
          <a href="#waitlist" className="btn-pill btn-primary">
            Join the waitlist
          </a>
          <a href="#ecosystem" className="btn-pill btn-ghost">
            Explore the ecosystem →
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-[11px] tracking-[0.18em] uppercase">Scroll</span>
        <span className="block h-8 w-px bg-foreground/40 animate-scroll-cue" />
      </div>
    </section>
  );
}
