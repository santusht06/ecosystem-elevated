import titanium from "@/assets/material-titanium.jpg";
import leather from "@/assets/material-leather.jpg";
import aluminum from "@/assets/material-aluminum.jpg";
import { Reveal } from "@/components/Reveal";

const materials = [
  { name: "Titanium", note: "Grade 5, brushed by hand", img: titanium },
  { name: "Full-grain leather", note: "Vegetable-tanned in Tuscany", img: leather },
  { name: "Aluminum", note: "Recycled 6000-series, anodized", img: aluminum },
  { name: "Silicone", note: "Liquid-injected, soft-touch", img: titanium },
  { name: "Carbon fiber", note: "Twill-woven, matte clear coat", img: aluminum },
];

export function Materials() {
  return (
    <section id="materials" className="bg-background py-24 md:py-40">
      <div className="container-wide">
        <Reveal className="mb-16 md:mb-20 max-w-3xl">
          <p className="text-eyebrow mb-5">Materials &amp; craftsmanship</p>
          <h2 className="text-display-xl text-foreground">
            Up close, <span className="text-muted-foreground">obsessively.</span>
          </h2>
          <p className="text-lede mt-6 max-w-xl">
            Every surface is chosen for how it ages. Every seam is judged in
            macro. The best accessories disappear into the device — the
            materials are the only thing that lingers.
          </p>
        </Reveal>
      </div>

      <Reveal className="relative overflow-hidden">
        <div className="flex w-max gap-6 animate-marquee will-change-transform">
          {[...materials, ...materials].map((m, i) => (
            <figure
              key={`${m.name}-${i}`}
              className="relative w-[420px] md:w-[560px] aspect-[4/3] overflow-hidden rounded-2xl bg-surface shrink-0"
            >
              <img
                src={m.img}
                alt={`Macro photograph of ${m.name}`}
                loading="lazy"
                width={1280}
                height={800}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-background">
                <span className="text-display-md drop-shadow-sm">{m.name}</span>
                <span className="text-[12px] opacity-90">{m.note}</span>
              </figcaption>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
