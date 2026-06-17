import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import watch from "@/assets/watch.jpg";
import titanium from "@/assets/material-titanium.jpg";
import leather from "@/assets/material-leather.jpg";

export const Route = createFileRoute("/apple-watch")({
  head: () => ({
    meta: [
      { title: "Premium Apple Watch Bands & Accessories — Atelier" },
      {
        name: "description",
        content:
          "Titanium loops, sport bands, modern leather, and charging accessories for Apple Watch Ultra, Series 10, 9, and SE.",
      },
      { property: "og:title", content: "Premium Apple Watch Accessories — Atelier" },
      {
        property: "og:description",
        content: "Bands and accessories engineered for the watch on your wrist.",
      },
      { property: "og:url", content: "/apple-watch" },
      { property: "og:image", content: watch },
      { name: "twitter:image", content: watch },
    ],
    links: [{ rel: "canonical", href: "/apple-watch" }],
  }),
  component: () => (
    <CategoryPage
      eyebrow="Apple Watch"
      title="Bands, reimagined."
      subtitle="Woven titanium, milled clasps, hypoallergenic finishes. Apple Watch bands that feel as engineered as the device they meet."
      body="Every band is built around the lug geometry of each Apple Watch generation. No clicks, no compromises."
      heroImg={watch}
      products={[
        { name: "Titanium Loop", tag: "Woven · Silver", img: watch },
        { name: "Sport Band 01", tag: "Fluoroelastomer", img: titanium },
        { name: "Leather Modern", tag: "Saddle · Magnetic", img: leather },
      ]}
    />
  ),
});
