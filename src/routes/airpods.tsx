import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import airpods from "@/assets/airpods.jpg";

export const Route = createFileRoute("/airpods")({
  head: () => ({
    meta: [
      { title: "Premium AirPods Accessories — Atelier" },
      {
        name: "description",
        content:
          "Silicone cases, woven lanyards, desk stands, and replacement ear tips for AirPods Pro, AirPods 4, and AirPods Max.",
      },
      { property: "og:title", content: "Premium AirPods Accessories — Atelier" },
      {
        property: "og:description",
        content: "Cases, lanyards, stands — designed for AirPods.",
      },
      { property: "og:url", content: "/airpods" },
      { property: "og:image", content: airpods },
      { name: "twitter:image", content: airpods },
    ],
    links: [{ rel: "canonical", href: "/airpods" }],
  }),
  component: () => (
    <CategoryPage
      eyebrow="AirPods"
      title="Small objects. Big care."
      subtitle="Silicone cases, woven lanyards, and desk stands — built to protect the smallest, most-loved object in the lineup."
      body="Designed to hang from a bag, sit on a desk, or live in a pocket — without scratching."
      heroImg={airpods}
      products={[
        { name: "Silicone Case", tag: "Soft-touch · Cloud", img: airpods },
        { name: "Woven Lanyard", tag: "Braided nylon", img: airpods },
        { name: "Desk Stand", tag: "Aluminum", img: airpods },
      ]}
    />
  ),
});
