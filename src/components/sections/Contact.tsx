import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/waitlist.functions";
import { Reveal } from "@/components/Reveal";
import { toast } from "sonner";

export function Contact() {
  const send = useServerFn(submitContact);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      const res = await send({ data: { name, email, message } });
      if (res.ok) {
        setDone(true);
        toast.success("Message sent.");
      }
    } catch {
      toast.error("Couldn't send. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="contact" className="bg-background py-24 md:py-40">
      <div className="container-apple grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20">
        <Reveal className="md:col-span-5">
          <p className="text-eyebrow mb-5">Contact</p>
          <h2 className="text-display-lg text-foreground mb-6">
            Press, partners, <br /> or just a hello.
          </h2>
          <p className="text-lede max-w-sm">
            We read every message personally.
          </p>
          <div className="mt-10 space-y-2 text-[14px] text-foreground/80">
            <div>hello@atelier.studio</div>
            <div className="text-muted-foreground">London · Cupertino · Tokyo</div>
          </div>
        </Reveal>

        <Reveal className="md:col-span-7">
          {done ? (
            <div className="rounded-3xl bg-surface p-12 text-center">
              <div className="text-display-md text-foreground">Thank you.</div>
              <p className="text-lede mt-3">We'll respond within two business days.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  required
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  className="form-input"
                />
                <input
                  required
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  maxLength={200}
                  className="form-input"
                />
              </div>
              <textarea
                required
                placeholder="How can we help?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                maxLength={2000}
                className="form-input resize-none"
              />
              <div className="flex justify-end">
                <button type="submit" disabled={busy} className="btn-pill btn-dark disabled:opacity-50">
                  {busy ? "Sending…" : "Send message"}
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
      <style>{`
        .form-input {
          width: 100%;
          background: var(--surface);
          border: 1px solid transparent;
          border-radius: 12px;
          padding: 0.85rem 1rem;
          font-size: 15px;
          color: var(--foreground);
          transition: border-color .2s, background .2s, box-shadow .2s;
        }
        .form-input::placeholder { color: var(--muted-foreground); }
        .form-input:focus {
          outline: none;
          background: var(--background);
          border-color: var(--accent);
          box-shadow: 0 0 0 4px oklch(0.62 0.18 254 / 0.12);
        }
      `}</style>
    </section>
  );
}
