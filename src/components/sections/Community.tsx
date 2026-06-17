import c1 from "@/assets/community-1.jpg";
import c2 from "@/assets/community-2.jpg";
import c3 from "@/assets/community-3.jpg";
import { Reveal } from "@/components/Reveal";

const setups = [
  { img: c1, by: "@minimal.workspace", spec: "MacBook Pro 14\" · Studio Display" },
  { img: c2, by: "@drawn.daily", spec: "iPad Pro 13\" · Pencil Pro" },
  { img: c3, by: "@quiet.objects", spec: "Apple Watch Ultra 2 · AirPods Pro" },
];

export function Community() {
  return (
    <section id="community" className="bg-background py-24 md:py-40">
      <div className="container-wide">
        <Reveal className="mb-16 md:mb-20 max-w-3xl">
          <p className="text-eyebrow mb-5">Community</p>
          <h2 className="text-display-xl text-foreground">
            Setups <span className="text-muted-foreground">we love.</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {setups.map((s, i) => (
            <Reveal
              key={s.by}
              delay={i * 100}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-surface"
            >
              <img
                src={s.img}
                alt={`Apple ecosystem setup by ${s.by}`}
                loading="lazy"
                width={1280}
                height={960}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/50 to-transparent text-background">
                <div className="text-[14px] font-medium">{s.by}</div>
                <div className="text-[12px] opacity-85">{s.spec}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
