import PageHeader from "@/components/shared/PageHeader";

export const metadata = { title: "Privacy Policy", description: "AURA's privacy policy and data handling practices." };

export default function PrivacyPolicyPage() {
  const sections = [
    { title: "Information We Collect", content: "We collect information you provide directly, such as your name, email address, shipping address, and payment information when you make a purchase or create an account. We also collect usage data through cookies and analytics tools to improve your shopping experience." },
    { title: "How We Use Your Information", content: "We use your information to process orders, manage your account, send transactional emails (order confirmations, shipping updates), improve our services, and personalize your experience. We never sell your personal information to third parties." },
    { title: "Data Security", content: "We implement industry-standard security measures including SSL encryption, secure payment processing through PCI-compliant gateways (Stripe, Razorpay), and regular security audits. Your payment information is never stored on our servers." },
    { title: "Cookies & Analytics", content: "We use essential cookies for site functionality and analytics cookies (PostHog, Google Analytics) to understand how visitors interact with our site. You can manage cookie preferences through your browser settings." },
    { title: "Third-Party Services", content: "We work with trusted partners for payment processing (Stripe, Razorpay), email delivery (Resend), image hosting (Cloudinary), and analytics (PostHog, Google Analytics). Each partner has their own privacy policy governing data handling." },
    { title: "Your Rights", content: "You have the right to access, update, or delete your personal information at any time through your account settings or by contacting us. You can unsubscribe from marketing emails using the link in any email." },
    { title: "Data Retention", content: "We retain your personal information for as long as your account is active or as needed to provide services. Order records are kept for 7 years for accounting and legal compliance purposes." },
    { title: "Changes to This Policy", content: "We may update this privacy policy from time to time. We will notify you of any material changes by posting the new policy on this page with an updated effective date." },
  ];

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <PageHeader eyebrow="Legal" title="Privacy Policy." description="Last updated: June 2026" />
      <article className="max-w-3xl mx-auto px-6 md:px-12 pb-24">
        {sections.map((s, i) => (
          <section key={i} className="mb-10">
            <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-3">{s.title}</h2>
            <p className="text-xs text-brand-text-muted font-light leading-relaxed">{s.content}</p>
          </section>
        ))}
        <p className="text-xs text-brand-text-muted font-light">For questions about this policy, contact <a href="mailto:hello@auraaccessories.com" className="text-brand-accent hover:underline">hello@auraaccessories.com</a>.</p>
      </article>
    </div>
  );
}
