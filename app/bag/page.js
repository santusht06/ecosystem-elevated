"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Trash2, ArrowRight } from "lucide-react";

export default function BagPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-5xl font-light tracking-tight mb-12 select-none border-b border-brand-border/40 pb-6 text-gradient-dark">
          Review your Bag.
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-brand-secondary-bg border border-brand-border/40 p-10 flex flex-col items-center gap-4 animate-scale-up">
            <h2 className="text-xl font-light">Your Bag is empty.</h2>
            <p className="text-xs text-brand-text-muted font-light max-w-xs leading-relaxed">
              Before you check out, you must add some premium accessories matching your Apple devices.
            </p>
            <Link
              href="/shop"
              className="bg-brand-accent hover:bg-brand-accent-hover text-white px-6 py-2 rounded-full text-xs font-normal tracking-wide cubic-transition cursor-pointer"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            {/* Bag items list */}
            <div className="md:col-span-8 flex flex-col gap-6">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.color?.name}-${item.size}`}
                  className="flex flex-col sm:flex-row gap-6 items-start justify-between border-b border-brand-light-border pb-6 animate-fade-in"
                >
                  {/* Image and basic specs */}
                  <div className="flex gap-4 items-start">
                    <div className="w-20 h-20 bg-brand-secondary-bg border border-brand-border/40 shrink-0 relative overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${item.image}')` }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-brand-text">{item.name}</h3>
                      <p className="text-[11px] text-brand-text-muted font-light mt-1">
                        {item.color && <span>Finish: {item.color.name}</span>}
                        {item.color && item.size && <span> • </span>}
                        {item.size && <span>Size: {item.size}</span>}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.id, item.color?.name, item.size)}
                        className="text-red-500 hover:text-red-600 text-[11px] font-light flex items-center gap-1.5 mt-4 cubic-transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  {/* Quantity adjustment & Subtotal */}
                  <div className="flex sm:flex-col justify-between items-end gap-4 w-full sm:w-auto mt-4 sm:mt-0">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] uppercase tracking-widest text-brand-text-muted font-semibold">Qty</span>
                      <div className="flex border border-brand-border items-center bg-white">
                        <button
                          onClick={() => updateQuantity(item.id, item.color?.name, item.size, item.quantity - 1)}
                          className="px-2.5 py-1 text-xs text-brand-text-muted hover:text-brand-text cubic-transition"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-light">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.color?.name, item.size, item.quantity + 1)}
                          className="px-2.5 py-1 text-xs text-brand-text-muted hover:text-brand-text cubic-transition"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-brand-text-muted font-light block">Total</span>
                      <span className="text-sm font-semibold text-brand-text">${item.price * item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Checkout Pricing Sidebar */}
            <div className="md:col-span-4 bg-brand-secondary-bg border border-brand-border/40 p-6 flex flex-col gap-6 shadow-sm">
              <h2 className="text-sm font-semibold text-brand-text border-b border-brand-border pb-3">Order Summary</h2>

              <div className="flex flex-col gap-3 text-xs font-light">
                <div className="flex justify-between">
                  <span className="text-brand-text-muted">Subtotal</span>
                  <span>${cartSubtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-text-muted">Shipping</span>
                  <span className="text-green-600 font-normal">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-text-muted">Estimated Tax</span>
                  <span>$0.00</span>
                </div>
                <div className="w-full h-px bg-brand-border/50 my-2" />
                <div className="flex justify-between text-sm font-semibold">
                  <span>Total</span>
                  <span>${cartSubtotal}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-brand-accent hover:bg-brand-accent-hover text-white text-center py-3 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cubic-transition"
              >
                <span>Check Out</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <div className="text-[10px] text-brand-text-muted text-center font-light leading-relaxed">
                Free standard delivery and easy returns on all orders.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
