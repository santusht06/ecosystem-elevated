"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Shield, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

const megaMenuData = {
  macbook: {
    title: "MacBook",
    explore: [
      { label: "Explore All Mac", link: "/shop" },
      { label: "MacBook Air", link: "/shop" },
      { label: "MacBook Pro", link: "/shop" },
      { label: "Mac mini", link: "/shop" },
      { label: "Displays", link: "/shop" },
    ],
    shop: [
      { label: "Shop Mac Accessories", link: "/category/macbook" },
      { label: "AeroStand Aluminum Mount", link: "/product/aerostand" },
      { label: "Ways to Buy", link: "/shop" },
    ],
    more: [
      { label: "Mac Support", link: "/support" },
      { label: "macOS Sequoia", link: "/software" },
      { label: "Apple Intelligence", link: "/ai" },
    ],
  },
  iphone: {
    title: "iPhone",
    explore: [
      { label: "Explore All iPhone", link: "/shop" },
      { label: "iPhone Cases", link: "/category/iphone" },
      { label: "MagSafe Accessories", link: "/category/iphone" },
      { label: "Compare iPhone models", link: "/shop" },
    ],
    shop: [
      { label: "Shop iPhone Accessories", link: "/category/iphone" },
      { label: "MagCase Pro Cover", link: "/product/magcase-pro" },
      { label: "MagCharger Trio", link: "/product/magcharger-trio" },
    ],
    more: [
      { label: "iPhone Support", link: "/support" },
      { label: "iOS 17 Features", link: "/software" },
      { label: "AppleCare for iPhone", link: "/support" },
    ],
  },
  ipad: {
    title: "iPad",
    explore: [
      { label: "Explore All iPad", link: "/shop" },
      { label: "iPad Pro Pro", link: "/shop" },
      { label: "iPad Air", link: "/shop" },
      { label: "iPad Keyboards", link: "/category/ipad" },
    ],
    shop: [
      { label: "Shop iPad Accessories", link: "/category/ipad" },
      { label: "Magnetic Folio Stand", link: "/product/folio-stand" },
      { label: "iPad Stylus tips", link: "/shop" },
    ],
    more: [
      { label: "iPad Support", link: "/support" },
      { label: "iPadOS Features", link: "/software" },
      { label: "AppleCare for iPad", link: "/support" },
    ],
  },
  "apple-watch": {
    title: "Watch",
    explore: [
      { label: "Explore All Watch", link: "/shop" },
      { label: "Apple Watch Ultra 2", link: "/shop" },
      { label: "Apple Watch Series 9", link: "/shop" },
      { label: "Watch Straps", link: "/category/apple-watch" },
    ],
    shop: [
      { label: "Shop Watch Accessories", link: "/category/apple-watch" },
      { label: "Terra Band Strap", link: "/product/terra-band" },
      { label: "Fast Chargers", link: "/shop" },
    ],
    more: [
      { label: "Watch Support", link: "/support" },
      { label: "watchOS Features", link: "/software" },
      { label: "AppleCare for Watch", link: "/support" },
    ],
  },
  airpods: {
    title: "AirPods",
    explore: [
      { label: "Explore All AirPods", link: "/shop" },
      { label: "AirPods Pro 2nd Gen", link: "/shop" },
      { label: "AirPods Max Case", link: "/shop" },
      { label: "AirPods Cases", link: "/category/airpods" },
    ],
    shop: [
      { label: "Shop AirPods Accessories", link: "/category/airpods" },
      { label: "ResoCase AirPods Shell", link: "/product/resocase-airpods" },
      { label: "Replacement Ear Tips", link: "/shop" },
    ],
    more: [
      { label: "AirPods Support", link: "/support" },
      { label: "AppleCare for headphones", link: "/support" },
    ],
  },
};

export default function Header() {
  const { cart, cartCount, cartSubtotal, removeFromCart } = useCart();
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null); // 'macbook' | 'iphone' | 'ipad' | 'apple-watch' | 'airpods' | null
  const hoverTimeoutRef = useRef(null);

  const handleMouseEnter = (menuId) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setActiveMenu(menuId);
    setIsBagOpen(false); // Close cart bag dropdown when nav menu opens
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  return (
    <>
      {/* 1. Backdrop Blur Overlay */}
      {activeMenu && (
        <div 
          className="fixed inset-0 top-12 bg-black/15 backdrop-blur-md z-30 transition-opacity duration-300 cursor-pointer animate-fade-in"
          onMouseEnter={handleMouseLeave}
        />
      )}

      {/* 2. Global Navigation Header */}
      <nav 
        className="fixed top-0 left-0 w-full z-50 glass-nav h-12 flex items-center px-6 justify-between select-none"
        onMouseLeave={handleMouseLeave}
      >
        <div className="flex items-center gap-6">
          <Link 
            href="/" 
            className="flex items-center gap-1.5 text-brand-text hover:text-brand-accent cubic-transition font-normal text-sm tracking-widest"
            onMouseEnter={handleMouseLeave}
          >
            <Shield className="w-4 h-4 stroke-[1.5] text-brand-text" />
            <span>AURA</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 text-xs font-normal text-brand-text-muted tracking-wider h-full">
          <Link 
            href="/shop" 
            className="hover:text-brand-text cubic-transition h-full flex items-center"
            onMouseEnter={handleMouseLeave}
          >
            Shop All
          </Link>
          {Object.keys(megaMenuData).map((key) => (
            <Link
              key={key}
              href={`/category/${key}`}
              className="hover:text-brand-text cubic-transition h-full flex items-center cursor-pointer"
              onMouseEnter={() => handleMouseEnter(key)}
            >
              {megaMenuData[key].title}
            </Link>
          ))}
        </div>

        <div className="relative flex items-center gap-4 h-full">
          {/* Interactive Cart Bag Icon */}
          <div 
            className="relative flex items-center h-full py-2 cursor-pointer"
            onMouseEnter={() => {
              handleMouseLeave(); // Close nav menus
              setIsBagOpen(true);
            }}
            onMouseLeave={() => setIsBagOpen(false)}
            onClick={() => setIsBagOpen(!isBagOpen)}
          >
            <button
              className="text-brand-text-muted hover:text-brand-text cubic-transition flex items-center p-1"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-brand-accent text-white text-[9px] font-semibold flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Apple-Style Bag Dropdown Overlay */}
            {isBagOpen && (
              <div className="absolute right-0 top-12 w-80 bg-white border border-brand-border shadow-2xl p-5 flex flex-col gap-4 animate-scale-up text-brand-text z-50">
                {cart.length === 0 ? (
                  <div className="text-center py-6">
                    <p className="text-xs text-brand-text-muted font-light mb-2">Your Bag is empty.</p>
                    <Link 
                      href="/shop" 
                      onClick={() => setIsBagOpen(false)}
                      className="text-xs text-brand-accent hover:underline font-light"
                    >
                      Shop accessories
                    </Link>
                  </div>
                ) : (
                  <>
                    <h4 className="text-xs font-semibold text-brand-text-muted border-b border-brand-light-border pb-2">
                      Bag Items
                    </h4>
                    
                    <div className="max-h-60 overflow-y-auto flex flex-col gap-3">
                      {cart.map((item) => (
                        <div key={`${item.id}-${item.color?.name}-${item.size}`} className="flex gap-3 justify-between items-start text-xs border-b border-brand-light-border/40 pb-2">
                          <div className="flex-grow">
                            <h5 className="font-medium text-brand-text">{item.name}</h5>
                            <p className="text-[10px] text-brand-text-muted mt-0.5">
                              {item.color && <span>{item.color.name}</span>}
                              {item.color && item.size && <span> • </span>}
                              {item.size && <span>{item.size}</span>}
                            </p>
                            <p className="text-[10px] text-brand-text-muted mt-0.5">
                              Qty: {item.quantity} × ${item.price}
                            </p>
                          </div>
                          <div className="text-right flex flex-col items-end gap-2 shrink-0">
                            <span className="font-normal text-brand-text">${item.price * item.quantity}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                removeFromCart(item.id, item.color?.name, item.size);
                              }}
                              className="text-brand-text-muted hover:text-red-500 cubic-transition"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-xs font-semibold pt-1">
                      <span>Subtotal</span>
                      <span>${cartSubtotal}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <Link
                        href="/bag"
                        onClick={() => setIsBagOpen(false)}
                        className="text-center py-2 border border-brand-border hover:bg-brand-secondary-bg text-brand-text text-[11px] font-medium cubic-transition"
                      >
                        Review Bag
                      </Link>
                      <Link
                        href="/checkout"
                        onClick={() => setIsBagOpen(false)}
                        className="text-center py-2 bg-brand-accent hover:bg-brand-accent-hover text-white text-[11px] font-medium cubic-transition"
                      >
                        Checkout
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 3. Full-Width Nav Mega Menu Dropdown */}
        {activeMenu && (
          <div 
            className="absolute left-0 top-12 w-full bg-white border-b border-brand-border shadow-2xl py-12 px-6 md:px-12 flex justify-center z-40 animate-mega-fade-up overflow-hidden"
            onMouseEnter={() => {
              if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
              }
            }}
            onMouseLeave={handleMouseLeave}
          >
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-12 text-brand-text">
              {/* Column 1: Explore */}
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-semibold text-brand-text-muted uppercase tracking-wider">
                  Explore {megaMenuData[activeMenu].title}
                </span>
                <div className="flex flex-col gap-3">
                  {megaMenuData[activeMenu].explore.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.link}
                      onClick={() => setActiveMenu(null)}
                      className="text-lg md:text-xl font-semibold hover:text-brand-accent text-brand-text tracking-tight leading-tight cubic-transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Column 2: Shop */}
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-semibold text-brand-text-muted uppercase tracking-wider">
                  Shop Accessories
                </span>
                <div className="flex flex-col gap-3.5">
                  {megaMenuData[activeMenu].shop.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.link}
                      onClick={() => setActiveMenu(null)}
                      className="text-xs font-normal text-brand-text hover:text-brand-accent cubic-transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Column 3: More from Category */}
              <div className="flex flex-col gap-4">
                <span className="text-[10px] font-semibold text-brand-text-muted uppercase tracking-wider">
                  More from {megaMenuData[activeMenu].title}
                </span>
                <div className="flex flex-col gap-3.5">
                  {megaMenuData[activeMenu].more.map((item, idx) => (
                    <Link
                      key={idx}
                      href={item.link}
                      onClick={() => setActiveMenu(null)}
                      className="text-xs font-normal text-brand-text hover:text-brand-accent cubic-transition"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
