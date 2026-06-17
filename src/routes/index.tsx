import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { FeaturedCollections } from "@/components/sections/FeaturedCollections";
import { Materials } from "@/components/sections/Materials";
import { Compatibility } from "@/components/sections/Compatibility";
import { Waitlist } from "@/components/sections/Waitlist";
import { Community } from "@/components/sections/Community";
import { BrandStory } from "@/components/sections/BrandStory";
import { Contact } from "@/components/sections/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Atelier — Premium accessories for the Apple ecosystem" },
      {
        name: "description",
        content:
          "An independent studio crafting accessories worthy of iPhone, MacBook, iPad, Apple Watch, and AirPods. Join the waitlist for our first edition.",
      },
      { property: "og:title", content: "Atelier — Premium accessories for the Apple ecosystem" },
      {
        property: "og:description",
        content: "Accessories worthy of Apple. Join the waitlist for our first edition.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Nav />
      <Hero />
      <Ecosystem />
      <FeaturedCollections />
      <Materials />
      <Compatibility />
      <Waitlist />
      <Community />
      <BrandStory />
      <Contact />
      <Footer />
    </main>
  );
}
