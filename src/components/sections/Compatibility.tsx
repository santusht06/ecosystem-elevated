import { useState } from "react";
import { Reveal } from "@/components/Reveal";

const devices = [
  {
    key: "iphone",
    label: "iPhone",
    models: ["15 Pro Max", "15 Pro", "15", "14 series", "13 series"],
    accessories: ["Leather Case", "MagSafe Wallet", "Lanyard 01", "Titanium Bumper", "Shutter Grip"],
  },
  {
    key: "macbook",
    label: "MacBook",
    models: ["Pro 16\"", "Pro 14\"", "Air 15\"", "Air 13\""],
    accessories: ["Aluminum Stand", "USB-C Hub Pro", "Felt Sleeve", "Cable Set", "Desk Mat"],
  },
  {
    key: "ipad",
    label: "iPad",
    models: ["Pro 13\"", "Pro 11\"", "Air", "Mini"],
    accessories: ["Folio Cover", "Pencil Grip", "Easel Stand", "Paper-feel Film"],
  },
  {
    key: "watch",
    label: "Apple Watch",
    models: ["Ultra 2", "Series 10", "Series 9", "SE"],
    accessories: ["Titanium Loop", "Sport Band 01", "Leather Modern", "Charging Puck"],
  },
  {
    key: "airpods",
    label: "AirPods",
    models: ["Pro 2", "4", "Max"],
    accessories: ["Silicone Case", "Woven Lanyard", "Desk Stand", "Ear Tip Set"],
  },
] as const;

export function Compatibility() {
  const [active, setActive] = useState<typeof devices[number]["key"]>("iphone");
  const [model, setModel] = useState<string>(devices[0].models[0]);
  const dev = devices.find((d) => d.key === active)!;

  return (
    <section className="bg-surface py-24 md:py-40">
      <div className="container-wide">
        <Reveal className="mb-12 md:mb-16 max-w-3xl">
          <p className="text-eyebrow mb-5">Compatibility</p>
          <h2 className="text-display-xl text-foreground">
            Tell us your device. <span className="text-muted-foreground">We'll do the rest.</span>
          </h2>
        </Reveal>

        <Reveal>
          <div className="flex flex-wrap gap-2 mb-8">
            {devices.map((d) => (
              <button
                key={d.key}
                onClick={() => {
                  setActive(d.key);
                  setModel(d.models[0]);
                }}
                className={[
                  "btn-pill text-[13px] transition-colors",
                  active === d.key
                    ? "bg-foreground text-background"
                    : "bg-background text-foreground hover:bg-secondary",
                ].join(" ")}
              >
                {d.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
            <div className="md:col-span-4">
              <div className="text-eyebrow mb-3">Model</div>
              <ul className="rounded-2xl bg-background hairline-b overflow-hidden">
                {dev.models.map((m) => (
                  <li key={m}>
                    <button
                      onClick={() => setModel(m)}
                      className={[
                        "w-full text-left px-5 py-4 text-[14px] flex items-center justify-between transition-colors",
                        model === m
                          ? "bg-secondary text-foreground"
                          : "text-foreground/80 hover:bg-secondary/60",
                      ].join(" ")}
                    >
                      <span>{m}</span>
                      {model === m && <span className="text-accent">●</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-8">
              <div className="text-eyebrow mb-3">Compatible accessories</div>
              <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
                {dev.accessories.map((a, i) => (
                  <div
                    key={a}
                    className="group rounded-2xl bg-background p-6 hairline-b transition-all hover:-translate-y-0.5"
                    style={{ animation: `fade-in 0.5s ease-out ${i * 60}ms both` }}
                  >
                    <div className="text-[15px] text-foreground font-medium">{a}</div>
                    <div className="text-[12px] text-muted-foreground mt-1">
                      Fits {model}
                    </div>
                    <a
                      href="#waitlist"
                      className="mt-5 inline-block text-[13px] text-accent opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      Notify me →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
