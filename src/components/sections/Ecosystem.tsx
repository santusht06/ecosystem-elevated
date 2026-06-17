import { Link } from "@tanstack/react-router";
import iphone from "@/assets/iphone.jpg";
import macbook from "@/assets/macbook.jpg";
import ipad from "@/assets/ipad.jpg";
import watch from "@/assets/watch.jpg";
import airpods from "@/assets/airpods.jpg";
import { Reveal } from "@/components/Reveal";

const tiles = [
  { to: "/iphone", title: "iPhone", caption: "Cases, MagSafe, Lanyards", img: iphone, span: "md:col-span-2 md:row-span-2" },
  { to: "/macbook", title: "MacBook", caption: "Stands, hubs, sleeves", img: macbook, span: "md:col-span-2" },
  { to: "/ipad", title: "iPad", caption: "Folios, stands, Pencil", img: ipad, span: "" },
  { to: "/airpods", title: "AirPods", caption: "Cases, straps, stands", img: airpods, span: "" },
  { to: "/apple-watch", title: "Watch", caption: "Bands, chargers", img: watch, span: "md:col-span-2" },
];

export function Ecosystem() {
  return (
    <section id="ecosystem" className="py-24 md:py-40 bg-background">
      <div className="container-wide">
        <Reveal className="mb-16 md:mb-24 max-w-3xl">
          <p className="text-eyebrow mb-5">The ecosystem</p>
          <h2 className="text-display-xl text-foreground">
            One studio. <span className="text-muted-foreground">Every device.</span>
          </h2>
          <p className="text-lede mt-6 max-w-xl">
            Considered accessories for each surface of the Apple ecosystem —
            designed to feel native, never accessory.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 md:auto-rows-[260px]">
          {tiles.map((t, i) => (
            <Reveal
              key={t.to}
              delay={i * 80}
              className={`group relative overflow-hidden rounded-2xl bg-surface ${t.span}`}
            >
              <Link to={t.to} className="block h-full w-full">
                <img
                  src={t.img}
                  alt={`${t.title} accessories collection`}
                  width={1280}
                  height={1280}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-8">
                  <div className="text-display-md text-foreground">{t.title}</div>
                  <div className="mt-1 text-[13px] text-muted-foreground">{t.caption}</div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
