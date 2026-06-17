import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import macbook from "@/assets/macbook.jpg";
import aluminum from "@/assets/material-aluminum.jpg";

export const Route = createFileRoute("/macbook")({
  head: () => ({
    meta: [
      { title: "Premium MacBook Accessories — Atelier" },
      {
        name: "description",
        content:
          "Aluminum stands, USB-C hubs, felt sleeves, and desk objects designed for MacBook Pro and MacBook Air.",
      },
      { property: "og:title", content: "Premium MacBook Accessories — Atelier" },
      {
        property: "og:description",
        content: "A studio for MacBook. Stands, hubs, sleeves. Join the waitlist.",
      },
      { property: "og:url", content: "/macbook" },
      { property: "og:image", content: macbook },
      { name: "twitter:image", content: macbook },
    ],
    links: [{ rel: "canonical", href: "/macbook" }],
  }),
  component: () => (
    <CategoryPage
      eyebrow="MacBook"
      title="A studio around the laptop."
      subtitle="Stands, hubs, sleeves — milled from recycled aluminum to disappear into your desk and reveal the machine."
      body="One silhouette across three objects. Designed to live on the desk, not in a drawer."
      heroImg={macbook}
      products={[
        { name: "Aluminum Stand", tag: "Recycled 6000", img: macbook },
        { name: "USB-C Hub Pro", tag: "8-in-1", img: aluminum },
        { name: "Felt Sleeve", tag: "100% wool", img: macbook },
      ]}
    />
  ),
});
