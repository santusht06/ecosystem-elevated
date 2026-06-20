import PageHeader from "@/components/shared/PageHeader";

export const metadata = { title: "Returns & Refunds", description: "AURA's return policy, refund process, and exchange options." };

export default function ReturnsPage() {
  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <PageHeader eyebrow="Policies" title="Returns & Refunds." description="We want you to be completely satisfied with your purchase." />
      <article className="max-w-3xl mx-auto px-6 md:px-12 pb-24">
        <section className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-3">30-Day Return Policy</h2>
          <p className="text-xs text-brand-text-muted font-light leading-relaxed">You may return any AURA product within 30 days of delivery for a full refund. Items must be in original condition, unused, and in original packaging. Custom or personalized items are non-returnable.</p>
        </section>
        <section className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-3">How to Return</h2>
          <div className="space-y-2 text-xs text-brand-text-muted font-light leading-relaxed">
            <p><span className="text-brand-text font-medium">1.</span> Log into your account and navigate to Orders.</p>
            <p><span className="text-brand-text font-medium">2.</span> Select the item you wish to return and choose a reason.</p>
            <p><span className="text-brand-text font-medium">3.</span> Print the prepaid return label (domestic orders) or use your own shipping.</p>
            <p><span className="text-brand-text font-medium">4.</span> Pack the item securely and drop it off at the nearest carrier location.</p>
          </div>
        </section>
        <section className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-3">Refund Processing</h2>
          <p className="text-xs text-brand-text-muted font-light leading-relaxed">Once we receive your returned item, we'll inspect it and process your refund within 5–7 business days. Refunds are issued to the original payment method. You'll receive an email confirmation once the refund is processed.</p>
        </section>
        <section className="mb-10">
          <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-3">Exchanges</h2>
          <p className="text-xs text-brand-text-muted font-light leading-relaxed">We offer exchanges for different sizes or colors, subject to availability. To exchange an item, initiate a return and place a new order for the desired variant. We'll expedite the shipping of your exchange.</p>
        </section>
        <section>
          <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-3">Damaged or Defective Items</h2>
          <p className="text-xs text-brand-text-muted font-light leading-relaxed">If your product arrives damaged or defective, contact us within 48 hours at <a href="mailto:hello@auraaccessories.com" className="text-brand-accent hover:underline">hello@auraaccessories.com</a> with photos. We'll send a replacement at no additional cost.</p>
        </section>
      </article>
    </div>
  );
}
