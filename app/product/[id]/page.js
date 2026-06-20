"use client";

import { useState, use, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getProductById } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ArrowLeft, ChevronDown, ChevronUp, Loader2, ShoppingBag } from "lucide-react";

export default function ProductPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const router = useRouter();
  const { addToCart } = useCart();
  const product = getProductById(params.id);

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [openSpecs, setOpenSpecs] = useState(false);
  const [openFeatures, setOpenFeatures] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [addedMessage, setAddedMessage] = useState(false);

  // Set default configurations on mount/product load
  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      if (product.sizes) {
        setSelectedSize(product.sizes[0]);
      }
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-brand-bg text-brand-text p-6">
        <h2 className="text-xl font-light">Accessory Not Found</h2>
        <Link href="/shop" className="text-brand-accent hover:underline mt-4 text-xs font-light">
          Return to Shop catalog
        </Link>
      </div>
    );
  }

  const handleAddToBag = () => {
    setIsAdding(true);
    setTimeout(() => {
      addToCart(product, selectedColor, selectedSize, quantity);
      setIsAdding(false);
      setAddedMessage(true);
      setTimeout(() => setAddedMessage(false), 3000);
    }, 600);
  };

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text w-full">
      {/* Apple-Style Sticky Product Top Bar */}
      <div className="sticky top-12 left-0 w-full z-40 bg-white/95 backdrop-blur border-b border-brand-border/60 py-3.5 px-6 md:px-12 flex items-center justify-between select-none">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-brand-text-muted font-bold">Aura Series</span>
          <h2 className="text-sm font-semibold text-brand-text">{product.name}</h2>
        </div>
        <div className="flex items-center gap-4 text-xs font-normal">
          <span className="text-brand-text font-semibold">${product.price}</span>
          <button
            onClick={handleAddToBag}
            disabled={isAdding}
            className="bg-brand-accent hover:bg-brand-accent-hover text-white px-4 py-1.5 rounded-full font-medium cubic-transition flex items-center gap-1.5 text-[11px] disabled:opacity-50"
          >
            {isAdding ? <Loader2 className="w-3 h-3 animate-spin" /> : <span>Add to Bag</span>}
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Breadcrumb back navigation */}
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs text-brand-text-muted hover:text-brand-text cubic-transition mb-8 select-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All accessories</span>
        </Link>

        {/* Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Sticky Product Image panel */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="bg-brand-secondary-bg border border-brand-border/40 aspect-square w-full rounded-[24px] relative overflow-hidden flex items-center justify-center shadow-inner">
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-85 hover:opacity-100 cubic-transition hover:scale-[1.01]" 
                style={{ backgroundImage: `url('${product.image}')` }}
              />
              <div className="absolute top-6 left-6 text-[9px] text-brand-text-muted uppercase tracking-widest bg-white/95 border border-brand-border/40 px-3 py-1 font-semibold">
                Designed for Apple compatibility
              </div>
            </div>
          </div>

          {/* Right Column: Scrolling configurations selector */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#bf4800] font-bold">New release</span>
              <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-brand-text mt-2 mb-2 leading-tight">
                Buy {product.name}
              </h1>
              <p className="text-brand-text-muted text-xs md:text-sm font-light leading-relaxed">
                {product.tagline}
              </p>
            </div>

            <div className="w-full h-px bg-brand-border/40" />

            {/* Colors selection */}
            <div>
              <label className="text-[11px] uppercase tracking-widest text-brand-text-muted font-bold block mb-3">
                1. Select Finish: <span className="text-brand-text font-normal normal-case">{selectedColor?.name}</span>
              </label>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center cubic-transition cursor-pointer ${
                      selectedColor?.name === color.name
                        ? "border-brand-accent scale-105 shadow-md"
                        : "border-brand-border hover:scale-105"
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  >
                    {selectedColor?.name === color.name && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white opacity-95 mix-blend-difference" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes selection if applicable */}
            {product.sizes && (
              <div>
                <label className="text-[11px] uppercase tracking-widest text-brand-text-muted font-bold block mb-3">
                  2. Select Size
                </label>
                <div className="flex flex-col gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-full text-left px-5 py-4 text-xs font-normal border rounded-[12px] cubic-transition flex items-center justify-between cursor-pointer ${
                        selectedSize === size
                          ? "bg-white border-brand-accent shadow-sm border-2"
                          : "bg-transparent text-brand-text-muted border-brand-border/60 hover:text-brand-text hover:border-brand-text"
                      }`}
                    >
                      <span>{size}</span>
                      {selectedSize === size && <span className="w-2 h-2 rounded-full bg-brand-accent" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center justify-between border border-brand-border/60 p-4 rounded-[12px] bg-brand-secondary-bg">
              <span className="text-[11px] uppercase tracking-widest text-brand-text-muted font-bold">Quantity</span>
              <div className="flex border border-brand-border bg-white items-center rounded-md">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-xs text-brand-text-muted hover:text-brand-text cubic-transition cursor-pointer"
                >
                  -
                </button>
                <span className="px-4 text-xs font-normal">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-xs text-brand-text-muted hover:text-brand-text cubic-transition cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <button
                onClick={handleAddToBag}
                disabled={isAdding}
                className="w-full bg-brand-accent hover:bg-brand-accent-hover text-white py-3.5 px-6 rounded-full text-xs uppercase tracking-wider font-semibold cubic-transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isAdding ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              {addedMessage && (
                <div className="text-center text-xs text-green-600 bg-green-50 border border-green-200 py-2.5 rounded-[12px] animate-fade-in">
                  Accessory added to shopping bag.
                </div>
              )}
            </div>

            {/* Accordions */}
            <div className="flex flex-col border-t border-brand-border/40 mt-4 select-none">
              {/* Highlights */}
              <div className="border-b border-brand-border/40">
                <button
                  onClick={() => setOpenFeatures(!openFeatures)}
                  className="w-full py-4 flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-brand-text cursor-pointer"
                >
                  <span>Highlights</span>
                  {openFeatures ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openFeatures && (
                  <div className="pb-6 text-xs text-brand-text-muted leading-relaxed font-light flex flex-col gap-4 animate-slide-up">
                    <p>{product.description}</p>
                    <ul className="list-disc list-inside flex flex-col gap-2">
                      {product.features.map((feat, index) => (
                        <li key={index} className="pl-1">{feat}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Technical Specifications */}
              <div className="border-b border-brand-border/40">
                <button
                  onClick={() => setOpenSpecs(!openSpecs)}
                  className="w-full py-4 flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-brand-text cursor-pointer"
                >
                  <span>Specifications</span>
                  {openSpecs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {openSpecs && (
                  <div className="pb-6 animate-slide-up">
                    <div className="flex flex-col gap-2">
                      {product.specs.map((spec) => (
                        <div key={spec.key} className="flex justify-between border-b border-brand-light-border/40 py-1.5 text-xs font-light">
                          <span className="text-brand-text-muted">{spec.key}</span>
                          <span className="text-brand-text font-normal">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
