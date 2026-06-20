"use client";

import { useState } from "react";
import { Mail, MessageSquare, MapPin, Send } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Reveal from "@/components/shared/Reveal";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Message sent. We'll get back to you within 24 hours.");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact us."
        description="Have a question about a product, your order, or just want to say hello? We'd love to hear from you."
      />

      <section className="max-w-6xl mx-auto px-6 md:px-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Input
                    label="Full Name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="john@example.com"
                    icon={Mail}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <Input
                  label="Subject"
                  placeholder="Question about my order..."
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-widest text-brand-text-muted font-semibold">
                    Message
                  </label>
                  <textarea
                    placeholder="Tell us more..."
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="apple-input text-xs font-light py-3 px-4 w-full resize-none"
                  />
                </div>
                <Button type="submit" size="lg" isLoading={isSubmitting} className="mt-2">
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </Button>
              </form>
            </Reveal>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-5">
            <Reveal delay={0.2}>
              <div className="flex flex-col gap-8 bg-brand-secondary-bg border border-brand-border/40 rounded-[20px] p-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-bg border border-brand-border/40 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-brand-text-muted" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-brand-text uppercase tracking-wider mb-1">
                      Email
                    </h4>
                    <p className="text-xs text-brand-text-muted font-light">
                      hello@auraaccessories.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-bg border border-brand-border/40 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4 text-brand-text-muted" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-brand-text uppercase tracking-wider mb-1">
                      Live Chat
                    </h4>
                    <p className="text-xs text-brand-text-muted font-light">
                      Available Mon—Fri, 9AM—6PM PST
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-bg border border-brand-border/40 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-brand-text-muted" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-brand-text uppercase tracking-wider mb-1">
                      Office
                    </h4>
                    <p className="text-xs text-brand-text-muted font-light">
                      1 Infinite Loop<br />
                      Cupertino, CA 95014
                    </p>
                  </div>
                </div>

                <div className="w-full h-px bg-brand-border/40" />

                <p className="text-[11px] text-brand-text-muted font-light leading-relaxed">
                  We typically respond within 24 hours. For order-related inquiries,
                  please include your order number.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
