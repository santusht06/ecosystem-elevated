import PageHeader from "@/components/shared/PageHeader";
import Reveal from "@/components/shared/Reveal";

export const metadata = {
  title: "About AURA",
  description:
    "AURA crafts premium accessories for the Apple ecosystem. Learn about our materials, design philosophy, and commitment to excellence.",
};

export default function AboutPage() {
  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <PageHeader
        eyebrow="Our Story"
        title="Designed for those who demand more."
        description="AURA was founded on a simple belief: your accessories should match the quality of the devices they protect. Every product is engineered with aerospace-grade materials and crafted with obsessive attention to detail."
      />

      {/* Philosophy Section */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-20 border-t border-brand-border/40">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <Reveal delay={0}>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-text-muted font-semibold block mb-4">
                01 — Materials
              </span>
              <h3 className="text-xl font-light tracking-tight mb-4">
                Aerospace-grade. Nothing less.
              </h3>
              <p className="text-xs text-brand-text-muted font-light leading-relaxed">
                We source Grade 5 Titanium, 6000-series anodized aluminum, and 1500D aramid carbon fiber.
                Our leathers are vegetable-tanned in Tuscany using centuries-old techniques. Every material
                is selected for its ability to age gracefully while providing uncompromising protection.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-text-muted font-semibold block mb-4">
                02 — Engineering
              </span>
              <h3 className="text-xl font-light tracking-tight mb-4">
                Precision at every micron.
              </h3>
              <p className="text-xs text-brand-text-muted font-light leading-relaxed">
                CNC-machined titanium buttons. Bead-blasted aluminum surfaces matching Apple's exact
                finishes. N52 Neodymium magnets aligned within 0.1mm tolerance for perfect MagSafe
                connection. We engineer to the same standards as the devices themselves.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-brand-text-muted font-semibold block mb-4">
                03 — Sustainability
              </span>
              <h3 className="text-xl font-light tracking-tight mb-4">
                Built to last, not to landfill.
              </h3>
              <p className="text-xs text-brand-text-muted font-light leading-relaxed">
                Each AURA product is designed to outlast multiple device generations. Our packaging is
                100% recycled and recyclable. We offset our carbon footprint and maintain a repair
                program that extends product life indefinitely.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Brand Creed */}
      <section className="py-24 bg-brand-secondary-bg border-t border-b border-brand-border/40">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center px-6 select-none">
            <span className="text-[10px] uppercase tracking-widest text-brand-text-muted font-bold block mb-6">
              The AURA Creed
            </span>
            <p className="text-2xl md:text-4xl font-light text-brand-text leading-relaxed tracking-tight">
              "We believe design is not how it looks, but how it integrates.
              We don't build accessories to stand out — we build them to complete
              the ecosystem you already own."
            </p>
            <div className="w-12 h-px bg-brand-border mx-auto my-8" />
            <span className="text-xs text-brand-text-muted font-light uppercase tracking-wider">
              Designed in California
            </span>
          </div>
        </Reveal>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "50K+", label: "Products Shipped" },
            { value: "4.9★", label: "Average Rating" },
            { value: "12", label: "Countries" },
            { value: "2021", label: "Founded" },
          ].map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div>
                <span className="text-3xl md:text-4xl font-light tracking-tighter text-brand-text">
                  {stat.value}
                </span>
                <p className="text-[10px] uppercase tracking-widest text-brand-text-muted font-semibold mt-2">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
