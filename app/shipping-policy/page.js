import PageHeader from "@/components/shared/PageHeader";

export const metadata = {
  title: "Shipping Policy",
  description: "Learn about AURA's shipping methods, delivery times, and international shipping options.",
};

export default function ShippingPolicyPage() {
  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <PageHeader eyebrow="Policies" title="Shipping Policy." />

      <article className="max-w-3xl mx-auto px-6 md:px-12 pb-24 prose-aura">
        <section className="mb-12">
          <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-4">
            Domestic Shipping
          </h2>
          <div className="space-y-4 text-xs text-brand-text-muted font-light leading-relaxed">
            <p>All domestic orders are processed within 1–2 business days. Shipping times and costs:</p>
            <div className="bg-brand-secondary-bg border border-brand-border/40 rounded-[16px] overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-brand-border/40">
                    <th className="text-left px-5 py-3 font-semibold text-brand-text uppercase tracking-wider text-[10px]">Method</th>
                    <th className="text-left px-5 py-3 font-semibold text-brand-text uppercase tracking-wider text-[10px]">Delivery</th>
                    <th className="text-left px-5 py-3 font-semibold text-brand-text uppercase tracking-wider text-[10px]">Cost</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-brand-border/20">
                    <td className="px-5 py-3">Standard</td>
                    <td className="px-5 py-3">5–7 business days</td>
                    <td className="px-5 py-3">$9.99 (Free over $99)</td>
                  </tr>
                  <tr className="border-b border-brand-border/20">
                    <td className="px-5 py-3">Express</td>
                    <td className="px-5 py-3">2–3 business days</td>
                    <td className="px-5 py-3">$19.99</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3">Overnight</td>
                    <td className="px-5 py-3">1 business day</td>
                    <td className="px-5 py-3">$29.99</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-4">
            International Shipping
          </h2>
          <div className="space-y-3 text-xs text-brand-text-muted font-light leading-relaxed">
            <p>We ship to over 12 countries worldwide. International deliveries typically arrive within 7–14 business days. Import duties and taxes are the responsibility of the recipient.</p>
            <p>International tracking is available for all orders. You will receive tracking information via email once your order has shipped.</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-4">
            Order Tracking
          </h2>
          <div className="space-y-3 text-xs text-brand-text-muted font-light leading-relaxed">
            <p>Once your order has been shipped, you will receive an email with a tracking number. You can also track your order by logging into your account and visiting the Orders section.</p>
          </div>
        </section>

        <section>
          <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-4">
            Questions?
          </h2>
          <p className="text-xs text-brand-text-muted font-light leading-relaxed">
            For shipping-related inquiries, please contact us at{" "}
            <a href="mailto:hello@auraaccessories.com" className="text-brand-accent hover:underline">
              hello@auraaccessories.com
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
