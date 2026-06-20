"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Loader2, CheckCircle2, CreditCard } from "lucide-react";

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNum, setOrderNum] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!name || !email || !address || !city || !zip || !card || !expiry || !cvv) {
      setErrorMsg("Please complete all details to check out.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    setTimeout(() => {
      // Create random order number
      const num = "AUR-" + Math.floor(100000 + Math.random() * 900000);
      setOrderNum(num);
      clearCart();
      setLoading(false);
      setOrderPlaced(true);
    }, 1200);
  };

  if (orderPlaced) {
    return (
      <div className="bg-brand-bg min-h-screen text-brand-text flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-brand-secondary-bg border border-brand-border/40 p-8 text-center flex flex-col items-center gap-5 shadow-sm animate-scale-up">
          <CheckCircle2 className="w-12 h-12 text-green-600 stroke-[1.2]" />
          <div>
            <h1 className="text-2xl font-light tracking-tight text-brand-text mb-2">Order Confirmed.</h1>
            <p className="text-xs text-brand-text-muted font-light leading-relaxed">
              Your order <span className="text-brand-text font-semibold">{orderNum}</span> has been logged. We will send updates and tracking details to <span className="text-brand-text font-medium">{email}</span>.
            </p>
          </div>
          <div className="w-full border-t border-brand-border/40 my-2 pt-4 flex justify-between text-xs text-brand-text-muted font-light">
            <span>Estimated Delivery</span>
            <span className="text-brand-text font-normal">3 - 5 Business Days</span>
          </div>
          <Link
            href="/shop"
            className="w-full bg-brand-text hover:bg-brand-text-muted text-white text-center py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider cubic-transition mt-4"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="bg-brand-bg min-h-screen text-brand-text flex items-center justify-center p-6">
        <div className="text-center max-w-sm flex flex-col items-center gap-4">
          <h2 className="text-xl font-light">Checkout is unavailable.</h2>
          <p className="text-xs text-brand-text-muted font-light leading-relaxed">
            Your shopping bag is empty. Please add items to your cart before proceeding.
          </p>
          <Link
            href="/shop"
            className="bg-brand-accent hover:bg-brand-accent-hover text-white px-6 py-2 rounded-full text-xs font-normal tracking-wide cubic-transition cursor-pointer"
          >
            Go to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Checkout Details Form */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-gradient-dark select-none">
            Checkout.
          </h1>

          {errorMsg && (
            <div className="text-xs text-red-500 bg-red-50 border border-red-200 p-3">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handlePlaceOrder} className="flex flex-col gap-6">
            {/* Contact details */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-semibold text-brand-text uppercase tracking-wider border-b border-brand-light-border pb-2">
                1. Contact Info
              </h3>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-brand-text-muted">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="apple-input text-xs font-light py-3 px-4 w-full"
                />
              </div>
            </div>

            {/* Shipping details */}
            <div className="flex flex-col gap-4 mt-4">
              <h3 className="text-xs font-semibold text-brand-text uppercase tracking-wider border-b border-brand-light-border pb-2">
                2. Shipping Address
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-wider text-brand-text-muted">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="apple-input text-xs font-light py-3 px-4 w-full"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-wider text-brand-text-muted">Street Address</label>
                  <input
                    type="text"
                    required
                    placeholder="123 Apple way"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="apple-input text-xs font-light py-3 px-4 w-full"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-wider text-brand-text-muted">City / Region</label>
                  <input
                    type="text"
                    required
                    placeholder="Cupertino"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="apple-input text-xs font-light py-3 px-4 w-full"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-wider text-brand-text-muted">Postal Code</label>
                  <input
                    type="text"
                    required
                    placeholder="95014"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="apple-input text-xs font-light py-3 px-4 w-full"
                  />
                </div>
              </div>
            </div>

            {/* Payment details */}
            <div className="flex flex-col gap-4 mt-4">
              <h3 className="text-xs font-semibold text-brand-text uppercase tracking-wider border-b border-brand-light-border pb-2 flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-brand-text" />
                <span>3. Payment Specifications (Mocked)</span>
              </h3>
              <div className="flex flex-col gap-2">
                <label className="text-[10px] uppercase tracking-wider text-brand-text-muted">Credit Card Number</label>
                <input
                  type="text"
                  required
                  placeholder="•••• •••• •••• ••••"
                  maxLength={19}
                  value={card}
                  onChange={(e) => setCard(e.target.value)}
                  className="apple-input text-xs font-light py-3 px-4 w-full font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-wider text-brand-text-muted">Expiry Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM / YY"
                    maxLength={5}
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    className="apple-input text-xs font-light py-3 px-4 w-full font-mono"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-wider text-brand-text-muted">Security Code (CVV)</label>
                  <input
                    type="text"
                    required
                    placeholder="•••"
                    maxLength={4}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="apple-input text-xs font-light py-3 px-4 w-full font-mono"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-brand-accent hover:bg-brand-accent-hover text-white text-xs uppercase tracking-wider font-semibold py-3.5 mt-6 w-full flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <span>Complete Order</span>
              )}
            </button>
          </form>
        </div>

        {/* Sidebar Order Review Pane */}
        <div className="lg:col-span-4 bg-brand-secondary-bg border border-brand-border/40 p-6 flex flex-col gap-6 shadow-sm">
          <h2 className="text-sm font-semibold text-brand-text border-b border-brand-border pb-3">Review Order</h2>
          <div className="flex flex-col gap-4 max-h-80 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={`${item.id}-${item.color?.name}-${item.size}`} className="flex justify-between gap-4 text-xs">
                <div className="flex-grow">
                  <h4 className="font-semibold text-brand-text leading-tight">{item.name}</h4>
                  <p className="text-[10px] text-brand-text-muted mt-0.5">
                    Qty: {item.quantity} {item.color && <span> • Finish: {item.color.name}</span>}
                  </p>
                </div>
                <span className="font-semibold shrink-0 text-brand-text">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="w-full h-px bg-brand-border" />
          <div className="flex justify-between text-xs font-light">
            <span className="text-brand-text-muted">Subtotal</span>
            <span>${cartSubtotal}</span>
          </div>
          <div className="flex justify-between text-xs font-light">
            <span className="text-brand-text-muted">Shipping</span>
            <span className="text-green-600 font-normal">FREE</span>
          </div>
          <div className="w-full h-px bg-brand-border/40" />
          <div className="flex justify-between text-sm font-semibold text-brand-text">
            <span>Order Total</span>
            <span>${cartSubtotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
