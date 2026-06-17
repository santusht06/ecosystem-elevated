import { Link } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Waitlist } from "@/components/sections/Waitlist";

export interface CategoryPageProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  body: string;
  heroImg: string;
  products: { name: string; tag: string; img: string }[];
}

export function CategoryPage(p: CategoryPageProps) {
  return (
    <main className="bg-background text-foreground">
      <Nav />

      <section className="relative pt-32 md:pt-40 pb-20 md:pb-32">
        <div className="container-wide">
          <Reveal className="max-w-3xl">
            <p className="text-eyebrow mb-5">{p.eyebrow}</p>
            <h1 className="text-display-2xl text-foreground">{p.title}</h1>
            <p className="text-lede mt-6 max-w-xl">{p.subtitle}</p>
          </Reveal>

          <Reveal delay={120} className="mt-16 md:mt-24 relative aspect-[16/9] overflow-hidden rounded-3xl bg-surface">
            <img
              src={p.heroImg}
              alt={p.title}
              width={1920}
              height={1080}
              className="absolute inset-0 h-full w-full object-cover"
              fetchPriority="high"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-24 md:py-32">
        <div className="container-wide">
          <Reveal className="max-w-2xl mb-14">
            <h2 className="text-display-lg text-foreground">The collection.</h2>
            <p className="text-lede mt-4">{p.body}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {p.products.map((prod, i) => (
              <Reveal
                key={prod.name}
                delay={i * 80}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-background"
              >
                <img
                  src={prod.img}
                  alt={prod.name}
                  loading="lazy"
                  width={1280}
                  height={1280}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between bg-gradient-to-t from-background/80 via-background/0 to-transparent">
                  <div>
                    <div className="text-[15px] font-medium text-foreground">{prod.name}</div>
                    <div className="text-[12px] text-muted-foreground">{prod.tag}</div>
                  </div>
                  <a href="#waitlist" className="text-[12px] text-accent hover:underline">
                    Notify me →
                  </a>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 flex items-center justify-between text-[13px]">
            <Link to="/" className="text-muted-foreground hover:text-foreground">← Back to home</Link>
            <a href="#waitlist" className="text-accent hover:underline">
              Join the waitlist →
            </a>
          </div>
        </div>
      </section>

      <Waitlist />
      <Footer />
    </main>
  );
}
