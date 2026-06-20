"use client";

import { useState } from "react";
import { Check, Heart, HelpCircle, Star } from "lucide-react";

const deviceData = {
  iphone: {
    label: "iPhone",
    models: ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 14 Pro Max", "iPhone 14 Pro"],
    accessories: [
      {
        id: "magcase_pro",
        name: "MagCase Pro",
        material: "Aramid Fiber & Full-Grain Leather",
        connection: "MagSafe (15W Optimized)",
        description: "Ultra-thin tactical armor with precise tactile titanium button covers.",
      },
      {
        id: "magcharger_trio",
        name: "MagCharger Trio",
        material: "Bead-Blasted Aluminum & Obsidian Glass",
        connection: "Magnetic Qi2 Wireless Charging",
        description: "Architectural charging stand that floats your iPhone next to your Apple Watch.",
      },
    ],
  },
  macbook: {
    label: "MacBook",
    models: ["MacBook Pro 16-inch (M3)", "MacBook Pro 14-inch (M3)", "MacBook Air 15-inch", "MacBook Air 13-inch"],
    accessories: [
      {
        id: "aerostand",
        name: "AeroStand",
        material: "Aerospace Grade 5 Aluminum",
        connection: "Ergonomic Alignment Mount",
        description: "Elevates your MacBook screen by 6 inches. Hidden cable routing channel in the spine.",
      },
    ],
  },
  ipad: {
    label: "iPad",
    models: ["iPad Pro 12.9-inch (M2)", "iPad Pro 11-inch (M2)", "iPad Air 10.9-inch"],
    accessories: [
      {
        id: "folio_stand",
        name: "Folio Stand",
        material: "Premium Suede Lining & Vegetable Leather",
        connection: "Neodymium Magnetic Mounting",
        description: "Zero-clutter desk stand that magnetically attaches to iPad Pro for drafting or vertical viewing.",
      },
    ],
  },
  watch: {
    label: "Watch",
    models: ["Apple Watch Ultra 2", "Apple Watch Ultra", "Apple Watch Series 9", "Apple Watch Series 8"],
    accessories: [
      {
        id: "terra_band",
        name: "Terra Band",
        material: "Italian Calf Leather & Brushed Titanium",
        connection: "Custom Machined Lugs",
        description: "Designed for rugged conditions with refined aesthetics. Breathable channel grooves.",
      },
    ],
  },
  airpods: {
    label: "AirPods",
    models: ["AirPods Pro (2nd Gen)", "AirPods Pro (1st Gen)", "AirPods (3rd Gen)"],
    accessories: [
      {
        id: "resocase",
        name: "ResoCase AirPods",
        material: "Carbon-Shield & Anodized Aluminum",
        connection: "USB-C Cutout & MagSafe Charging Pass-through",
        description: "Form-fitting precision vault. Integrated premium lanyard loop hook.",
      },
    ],
  },
};

export default function DeviceSelector() {
  const [selectedCategory, setSelectedCategory] = useState("iphone");
  const [selectedModel, setSelectedModel] = useState(deviceData.iphone.models[0]);
  const [wishlistedIds, setWishlistedIds] = useState([]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setSelectedModel(deviceData[cat].models[0]);
  };

  const handleWishlist = async (acc) => {
    const isAlreadyWishlisted = wishlistedIds.includes(acc.id);
    let updatedWishlist = [];

    // LocalStorage sync
    const currentItems = JSON.parse(localStorage.getItem("ecosystem_wishlist") || "[]");
    if (isAlreadyWishlisted) {
      updatedWishlist = currentItems.filter((i) => i.id !== acc.id);
      setWishlistedIds((prev) => prev.filter((id) => id !== acc.id));
    } else {
      updatedWishlist = [...currentItems, { id: acc.id, name: acc.name, model: selectedModel }];
      setWishlistedIds((prev) => [...prev, acc.id]);
    }
    localStorage.setItem("ecosystem_wishlist", JSON.stringify(updatedWishlist));

    // Dispatch global event for Header refresh
    window.dispatchEvent(new Event("wishlist_changed"));

    // Track analytics event via Backend API
    try {
      await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          device_model: selectedModel,
          accessory_id: acc.id,
          accessory_name: acc.name,
        }),
      });

      // Track analytics click event as well
      await fetch("/api/analytics/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: isAlreadyWishlisted ? "remove_wishlist" : "add_wishlist",
          item_id: acc.id,
          category: selectedCategory,
        }),
      });
    } catch (e) {
      console.warn("Could not sync wishlist to backend database", e);
    }
  };

  return (
    <section id="compatibility" className="py-24 px-6 md:px-12 bg-brand-dark border-t border-brand-graphite">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Device selector controls */}
        <div className="lg:col-span-5">
          <span className="text-xs uppercase tracking-widest text-brand-gray font-normal block mb-3">
            Compatibility System
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-brand-white mb-6">
            Tailored Fit.
          </h2>
          <p className="text-brand-gray text-xs md:text-sm font-light leading-relaxed mb-10">
            Select your specific device ecosystem to discover engineered matches that provide tailored integrations and refined geometric alignments.
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {Object.keys(deviceData).map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 text-xs font-light tracking-wider rounded-none cubic-transition cursor-pointer border ${
                  selectedCategory === cat
                    ? "bg-brand-white text-brand-black border-brand-white"
                    : "bg-transparent text-brand-gray border-brand-graphite hover:text-brand-white hover:border-brand-gray"
                }`}
              >
                {deviceData[cat].label}
              </button>
            ))}
          </div>

          {/* Model Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-wider text-brand-gray">Select Model</label>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="bg-brand-black border border-brand-graphite text-brand-white text-xs font-light py-3 px-4 rounded-none focus:outline-none focus:border-brand-gray cubic-transition w-full max-w-sm appearance-none cursor-pointer"
            >
              {deviceData[selectedCategory].models.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic accessory list */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h3 className="text-xs font-normal tracking-widest text-brand-gray uppercase mb-2">
            Matched Premium Accessories ({deviceData[selectedCategory].accessories.length})
          </h3>

          <div className="flex flex-col gap-4">
            {deviceData[selectedCategory].accessories.map((acc) => {
              const isWishlisted = wishlistedIds.includes(acc.id);
              return (
                <div
                  key={acc.id}
                  className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-brand-gray/30 cubic-transition"
                >
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-sm font-normal text-brand-white">{acc.name}</h4>
                      <span className="text-[9px] uppercase tracking-widest bg-brand-graphite text-brand-gray py-0.5 px-2 font-light">
                        {acc.connection}
                      </span>
                    </div>
                    <p className="text-xs text-brand-gray font-light max-w-lg leading-relaxed mb-4">
                      {acc.description}
                    </p>
                    <div className="text-[10px] text-brand-gray font-light">
                      <span className="text-brand-white">Core Materials: </span>
                      {acc.material}
                    </div>
                  </div>

                  <div className="flex items-center justify-end shrink-0">
                    <button
                      onClick={() => handleWishlist(acc)}
                      className={`flex items-center gap-2 border px-4 py-2 text-[11px] font-light tracking-wide cubic-transition cursor-pointer ${
                        isWishlisted
                          ? "bg-brand-white text-brand-black border-brand-white"
                          : "bg-transparent text-brand-white border-brand-graphite hover:border-brand-white"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-brand-black text-brand-black" : ""}`} />
                      <span>{isWishlisted ? "Added to Wishlist" : "Wishlist"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
