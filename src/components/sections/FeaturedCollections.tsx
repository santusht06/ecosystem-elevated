import iphone from "@/assets/iphone.jpg";
import macbook from "@/assets/macbook.jpg";
import watch from "@/assets/watch.jpg";
import { Reveal } from "@/components/Reveal";

const stories = [
  {
    eyebrow: "Edition 01",
    title: "The Graphite Series.",
    body: "Full-grain leather. Aerospace-grade aluminum. Magnetic alignment to the millimeter. A complete line for iPhone, designed to age beautifully.",
    img: iphone,
    cta: "Notify me when it drops",
  },
  {
    eyebrow: "Workspace",
    title: "Studio for MacBook.",
    body: "A stand, a hub, a sleeve. Three objects, one silhouette — milled from a single block of recycled aluminum to disappear into your desk.",
    img: macbook,
    cta: "Add to wishlist",
    reverse: true,
  },
  {
    eyebrow: "Wrist",
    title: "Bands, reimagined.",
    body: "Woven titanium, milled clasps, hypoallergenic finishes. Apple Watch bands that feel as engineered as the device they meet.",
    img: watch,
  },
];

export function FeaturedCollections() {
  return (
    <section className="bg-surface py-24 md:py-40">
      <div className="container-wide">
        <Reveal className="mb-20 md:mb-28 max-w-3xl">
          <p className="text-eyebrow mb-5">Featured collections</p>
          <h2 className="text-display-xl text-foreground">
            Stories told <span className="text-muted-foreground">in objects.</span>
          </h2>
        </Reveal>

        <div className="space-y-28 md:space-y-40">
          {stories.map((s, i) => (
            <Reveal
              key={s.title}
              className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${
                s.reverse ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="md:col-span-7 relative aspect-[4/3] overflow-hidden rounded-2xl bg-background">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  width={1280}
                  height={960}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="md:col-span-5">
                <p className="text-eyebrow mb-4">{s.eyebrow}</p>
                <h3 className="text-display-lg text-foreground mb-6">{s.title}</h3>
                <p className="text-lede mb-8 max-w-md">{s.body}</p>
                <a href="#waitlist" className="btn-pill btn-dark">
                  {s.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
