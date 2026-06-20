"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import Reveal from "@/components/shared/Reveal";

const faqData = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        q: "How long does shipping take?",
        a: "Standard shipping takes 5–7 business days. Express shipping delivers in 2–3 business days. Overnight shipping is available for select locations and delivers within 1 business day. All orders over $99 ship free.",
      },
      {
        q: "Do you ship internationally?",
        a: "Yes, we ship to over 12 countries. International orders typically arrive within 7–14 business days. Import duties and taxes may apply depending on your country's regulations.",
      },
      {
        q: "Can I track my order?",
        a: "Absolutely. Once your order ships, you'll receive an email with a tracking number. You can also track your order status from your dashboard.",
      },
      {
        q: "What if my order arrives damaged?",
        a: "We stand behind every product. If your order arrives damaged, contact us within 48 hours with photos and we'll send a replacement at no extra cost.",
      },
    ],
  },
  {
    category: "Products & Compatibility",
    questions: [
      {
        q: "Are your cases MagSafe compatible?",
        a: "Yes, all our iPhone cases feature N52 Neodymium magnets precisely aligned for MagSafe compatibility, supporting up to 15W Qi2 wireless charging.",
      },
      {
        q: "What materials do you use?",
        a: "We use Grade 5 Titanium, 6000-series anodized aluminum, 1500D aramid carbon fiber, and full-grain Italian vegetable-tanned leather. Every material is selected for durability and premium feel.",
      },
      {
        q: "Will the leather age over time?",
        a: "Yes — and that's by design. Our vegetable-tanned Italian leather develops a beautiful patina over time, making each product uniquely yours. This is a sign of genuine leather quality.",
      },
      {
        q: "How do I find the right size?",
        a: "Each product page includes detailed compatibility information. Select your specific device model and we'll show you the exact match. Need help? Contact our support team.",
      },
    ],
  },
  {
    category: "Returns & Warranty",
    questions: [
      {
        q: "What is your return policy?",
        a: "We offer a 30-day hassle-free return policy. Items must be in original condition with packaging. Refunds are processed within 5–7 business days of receiving the returned item.",
      },
      {
        q: "Do your products come with a warranty?",
        a: "Every AURA product comes with a 2-year limited warranty covering manufacturing defects. This doesn't cover normal wear, accidental damage, or unauthorized modifications.",
      },
      {
        q: "How do I initiate a return?",
        a: "Log into your account, go to Orders, and select the item you'd like to return. You can also contact us at hello@auraaccessories.com with your order number.",
      },
    ],
  },
  {
    category: "Account & Payments",
    questions: [
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards (Visa, Mastercard, American Express), Stripe, Razorpay, and Cash on Delivery (select regions). Apple Pay and Google Pay support coming soon.",
      },
      {
        q: "Is my payment information secure?",
        a: "Yes. All payments are processed through PCI-compliant payment gateways (Stripe/Razorpay). We never store your credit card details on our servers.",
      },
      {
        q: "Can I create an account without placing an order?",
        a: "Yes, you can create an account to save your wishlist, manage addresses, and get faster checkout. Registration is free and takes less than a minute.",
      },
    ],
  },
];

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-brand-border/40">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-5 flex justify-between items-center text-left cursor-pointer group"
      >
        <span className="text-sm font-medium text-brand-text group-hover:text-brand-accent cubic-transition pr-8">
          {question}
        </span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-brand-text-muted shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-brand-text-muted shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="pb-5 animate-slide-up">
          <p className="text-xs text-brand-text-muted font-light leading-relaxed max-w-2xl">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <PageHeader
        eyebrow="Support"
        title="Frequently asked questions."
        description="Find answers to common questions about our products, shipping, returns, and more."
      />

      <section className="max-w-4xl mx-auto px-6 md:px-12 pb-24">
        {faqData.map((section, sectionIdx) => (
          <Reveal key={section.category} delay={sectionIdx * 0.1}>
            <div className="mb-12">
              <h2 className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold mb-2 flex items-center gap-2">
                <HelpCircle className="w-3.5 h-3.5" />
                {section.category}
              </h2>
              <div>
                {section.questions.map((item) => (
                  <FAQItem key={item.q} question={item.q} answer={item.a} />
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div className="bg-brand-secondary-bg border border-brand-border/40 rounded-[20px] p-8 text-center mt-8">
            <h3 className="text-lg font-light tracking-tight mb-2">
              Still have questions?
            </h3>
            <p className="text-xs text-brand-text-muted font-light mb-4">
              Our team is here to help. Reach out and we'll respond within 24 hours.
            </p>
            <a
              href="/contact"
              className="apple-button-primary text-xs uppercase tracking-wider font-semibold inline-block"
            >
              Contact Support
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
