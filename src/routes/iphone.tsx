import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import iphone from "@/assets/iphone.jpg";
import leather from "@/assets/material-leather.jpg";
import titanium from "@/assets/material-titanium.jpg";

export const Route = createFileRoute("/iphone")({
  head: () => ({
    meta: [
      { title: "Premium iPhone Accessories — Atelier" },
      {
        name: "description",
        content:
          "Leather cases, MagSafe wallets, lanyards, and titanium bumpers — premium iPhone accessories designed to be worthy of the device.",
      },
      { property: "og:title", content: "Premium iPhone Accessories — Atelier" },
      {
        property: "og:description",
        content: "Premium iPhone accessories from an independent studio. Join the waitlist.",
      },
      { property: "og:url", content: "/iphone" },
      { property: "og:image", content: iphone },
      { name: "twitter:image", content: iphone },
    ],
    links: [{ rel: "canonical", href: "/iphone" }],
  }),
  component: () => (
    <CategoryPage
      eyebrow="iPhone"
      title="For the device in your pocket."
      subtitle="The iPhone deserves more than a plastic shell. Our cases, lanyards, and MagSafe accessories are designed to feel like an extension of the phone itself."
      body="A small, considered range. Every piece is engineered around MagSafe alignment and the precise camera geometry of each model."
      heroImg={iphone}
      products={[
        { name: "Leather Case 01", tag: "Full-grain · Graphite", img: iphone },
        { name: "Titanium Bumper", tag: "Grade 5 · Brushed", img: titanium },
        { name: "Woven Lanyard", tag: "Braided nylon", img: leather },
      ]}
    />
  ),
});
