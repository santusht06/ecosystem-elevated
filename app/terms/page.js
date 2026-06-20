import PageHeader from "@/components/shared/PageHeader";

export const metadata = { title: "Terms of Service", description: "AURA's terms of service and usage agreement." };

export default function TermsPage() {
  const sections = [
    { title: "Acceptance of Terms", content: "By accessing and using the AURA website and services, you agree to be bound by these terms. If you do not agree, please do not use our services." },
    { title: "Products & Pricing", content: "All product descriptions, images, and prices are subject to change without notice. We make every effort to display accurate product information. Prices are in USD and do not include applicable taxes or shipping unless stated otherwise." },
    { title: "Orders & Payment", content: "By placing an order, you are making an offer to purchase. We reserve the right to refuse or cancel any order for any reason, including suspected fraud. Payment is collected at the time of order placement." },
    { title: "Intellectual Property", content: "All content on this website, including text, graphics, logos, product images, and software, is the property of AURA and is protected by intellectual property laws. Apple, iPhone, MacBook, iPad, Apple Watch, AirPods, and MagSafe are trademarks of Apple Inc." },
    { title: "Limitation of Liability", content: "AURA shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services. Our maximum liability is limited to the purchase price of the product." },
    { title: "Governing Law", content: "These terms are governed by the laws of the State of California, United States. Any disputes shall be resolved in the courts of Santa Clara County, California." },
    { title: "Modifications", content: "We reserve the right to update these terms at any time. Continued use of our services after changes constitutes acceptance of the updated terms." },
  ];

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <PageHeader eyebrow="Legal" title="Terms of Service." description="Last updated: June 2026" />
      <article className="max-w-3xl mx-auto px-6 md:px-12 pb-24">
        {sections.map((s, i) => (
          <section key={i} className="mb-10">
            <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-3">{i + 1}. {s.title}</h2>
            <p className="text-xs text-brand-text-muted font-light leading-relaxed">{s.content}</p>
          </section>
        ))}
      </article>
    </div>
  );
}
