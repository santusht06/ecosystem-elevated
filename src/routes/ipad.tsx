import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/CategoryPage";
import ipad from "@/assets/ipad.jpg";
import leather from "@/assets/material-leather.jpg";

export const Route = createFileRoute("/ipad")({
  head: () => ({
    meta: [
      { title: "Premium iPad Accessories — Atelier" },
      {
        name: "description",
        content:
          "Folios, Pencil grips, easel stands, and paper-feel films designed for iPad Pro, Air, and Mini.",
      },
      { property: "og:title", content: "Premium iPad Accessories — Atelier" },
      {
        property: "og:description",
        content: "iPad accessories that disappear, so the canvas can stay.",
      },
      { property: "og:url", content: "/ipad" },
      { property: "og:image", content: ipad },
      { name: "twitter:image", content: ipad },
    ],
    links: [{ rel: "canonical", href: "/ipad" }],
  }),
  component: () => (
    <CategoryPage
      eyebrow="iPad"
      title="For the canvas."
      subtitle="Folios, stands, and Pencil grips made to disappear in your hand and reveal the work."
      body="A thin range, deliberately. The iPad is already perfect; we only make what improves it."
      heroImg={ipad}
      products={[
        { name: "Folio Cover", tag: "Leather · Silver", img: ipad },
        { name: "Easel Stand", tag: "Aluminum", img: ipad },
        { name: "Pencil Grip", tag: "Silicone soft-touch", img: leather },
      ]}
    />
  ),
});
