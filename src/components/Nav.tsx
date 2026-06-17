import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const links = [
  { to: "/iphone", label: "iPhone" },
  { to: "/macbook", label: "MacBook" },
  { to: "/ipad", label: "iPad" },
  { to: "/apple-watch", label: "Watch" },
  { to: "/airpods", label: "AirPods" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "backdrop-blur-xl bg-background/72 hairline-b"
          : "bg-transparent",
      ].join(" ")}
    >
      <nav className="container-wide flex h-12 items-center justify-between text-[13px] text-foreground/85">
        <Link to="/" className="font-medium tracking-tight text-foreground">
          Atelier<span className="text-muted-foreground">.</span>
        </Link>
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="transition-opacity hover:opacity-60"
                activeProps={{ className: "text-foreground" }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <a href="#waitlist" className="text-accent hover:underline">
          Join waitlist
        </a>
      </nav>
    </header>
  );
}
