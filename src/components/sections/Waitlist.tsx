import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { joinWaitlist } from "@/lib/waitlist.functions";
import { Reveal } from "@/components/Reveal";
import { toast } from "sonner";

const devices = [
  { v: "iphone", label: "iPhone" },
  { v: "macbook", label: "MacBook" },
  { v: "ipad", label: "iPad" },
  { v: "watch", label: "Apple Watch" },
  { v: "airpods", label: "AirPods" },
  { v: "all", label: "Everything" },
] as const;

export function Waitlist() {
  const submit = useServerFn(joinWaitlist);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [device, setDevice] = useState<typeof devices[number]["v"]>("iphone");
  const [interest, setInterest] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const res = await submit({ data: { name, email, device, interest } });
      if (res.ok) {
        setDone(true);
        toast.success("You're on the list.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="waitlist" className="bg-background py-24 md:py-40">
      <div className="container-apple">
        <Reveal className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
          <p className="text-eyebrow mb-5">Market validation</p>
          <h2 className="text-display-xl text-foreground">
            Be the first <span className="text-muted-foreground">to know.</span>
          </h2>
          <p className="text-lede mt-6 mx-auto max-w-xl">
            We're shaping the launch around the people who care most. Tell us
            which device you own and which products you'd like to see first.
          </p>
        </Reveal>

        <Reveal>
          <div className="mx-auto max-w-2xl rounded-3xl bg-surface p-8 md:p-12 hairline-b">
            {done ? (
              <div className="text-center py-12">
                <div className="text-display-md text-foreground">Welcome aboard.</div>
                <p className="text-lede mt-4">
                  We'll be in touch as the first edition approaches.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Field label="Name">
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={80}
                      className="form-input"
                      placeholder="Your name"
                    />
                  </Field>
                  <Field label="Email">
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      maxLength={200}
                      className="form-input"
                      placeholder="you@apple.com"
                    />
                  </Field>
                </div>

                <Field label="Which device do you own?">
                  <div className="flex flex-wrap gap-2 pt-1">
                    {devices.map((d) => (
                      <button
                        key={d.v}
                        type="button"
                        onClick={() => setDevice(d.v)}
                        className={[
                          "btn-pill text-[13px] transition-colors",
                          device === d.v
                            ? "bg-foreground text-background"
                            : "bg-background text-foreground hover:bg-secondary",
                        ].join(" ")}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </Field>

                <Field label="What would you love us to build first? (optional)">
                  <textarea
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    maxLength={300}
                    rows={3}
                    className="form-input resize-none"
                    placeholder="Titanium MagSafe wallet, woven AirPods lanyard, …"
                  />
                </Field>

                <div className="pt-2 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <p className="text-[12px] text-muted-foreground max-w-xs">
                    No spam. One email when the first edition is ready. Your data
                    helps us decide what to make.
                  </p>
                  <button
                    type="submit"
                    disabled={busy}
                    className="btn-pill btn-primary disabled:opacity-50"
                  >
                    {busy ? "Joining…" : "Join the waitlist"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          background: var(--background);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 0.75rem 1rem;
          font-size: 15px;
          color: var(--foreground);
          transition: border-color .2s, box-shadow .2s;
        }
        .form-input::placeholder { color: var(--muted-foreground); }
        .form-input:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 4px oklch(0.62 0.18 254 / 0.12);
        }
      `}</style>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[12px] text-muted-foreground mb-2">{label}</span>
      {children}
    </label>
  );
}
