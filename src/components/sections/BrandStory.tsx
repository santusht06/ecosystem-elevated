import { Reveal } from "@/components/Reveal";

export function BrandStory() {
  return (
    <section id="story" className="bg-surface py-28 md:py-44">
      <div className="container-apple">
        <Reveal className="max-w-3xl">
          <p className="text-eyebrow mb-6">Our story</p>
          <h2 className="text-display-xl text-foreground mb-10">
            We loved our Apple devices. <br />
            <span className="text-muted-foreground">
              We couldn't find accessories worthy of them.
            </span>
          </h2>
          <div className="space-y-6 text-[17px] leading-[1.65] text-foreground/80 font-light max-w-xl">
            <p>
              Atelier began as a small group of designers and engineers who
              spent more on their devices than on their cars — and could never
              find a case, a band, or a stand that felt like an extension of
              the object itself.
            </p>
            <p>
              So we started making them. One product at a time. No catalog. No
              compromises. No plastic cases pretending to be leather.
            </p>
            <p>
              Everything we make is in service of the device. If we can't
              improve on what Apple ships in the box, we don't make it.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
