export const products = [
  {
    id: "aerostand",
    name: "AeroStand for MacBook",
    price: 129,
    category: "macbook",
    tagline: "Elevated Architecture.",
    description: "Sculpted from a single block of aerospace-grade 5 aluminum, AeroStand raises your MacBook Pro to the perfect ergonomic eye level. Designed with structural cable-routing slots and rubber interface rings to eliminate metallic friction.",
    features: [
      "Bead-blasted anodized surface matching MacBook space gray and silver finishes.",
      "6.2-inch precise screen height elevation.",
      "Spine cable aperture keeps your desk wires organized and out of sight.",
      "Open thermal structure maximizes laptop cooling airflow."
    ],
    colors: [
      { name: "Space Gray", value: "#3a3d40" },
      { name: "Silver", value: "#d1d5db" }
    ],
    sizes: ["13-14 inch", "15-16 inch"],
    image: "/images/macbook_stand.png",
    specs: [
      { key: "Material", value: "6000-series Anodized Aluminum" },
      { key: "Weight", value: "1.2 kg" },
      { key: "Dimensions", value: "250mm x 220mm x 155mm" },
      { key: "Angle", value: "Fixed 18° inclination" }
    ],
    seoTitle: "AURA AeroStand | Premium Aluminum MacBook Stand",
    seoDescription: "Elevate your workspace with Aura AeroStand. Machined from aerospace-grade aluminum, offering perfect ergonomic alignment and built-in cable management for MacBook Pro and Air."
  },
  {
    id: "magcase-pro",
    name: "MagCase Pro for iPhone",
    price: 79,
    category: "iphone",
    tagline: "Tactical Heritage.",
    description: "The ultimate synthesis of strength and texture. Combining high-tensile aramid carbon fiber with vegetable-tanned Italian calf leather, MagCase Pro features CNC-machined titanium camera bezels and responsive metal button caps.",
    features: [
      "Aramid fiber mesh provides 5x steel strength-to-weight ratio protection.",
      "Premium Tuscany leather back panel wraps around MagSafe connection coils.",
      "Machined Grade 5 Titanium overlays for responsive power/volume haptics.",
      "Raised 1.5mm protective lip around screen and camera modules."
    ],
    colors: [
      { name: "Natural Titanium", value: "#a29e95" },
      { name: "Space Black", value: "#1a1a1a" },
      { name: "Tuscan Brown", value: "#5c4033" }
    ],
    sizes: ["iPhone 15 Pro", "iPhone 15 Pro Max", "iPhone 14 Pro", "iPhone 14 Pro Max"],
    image: "/images/iphone_case.png",
    specs: [
      { key: "Material", value: "1500D Aramid Fiber, Italian Calf Leather, Grade 5 Titanium" },
      { key: "Weight", value: "28 grams" },
      { key: "MagSafe Compatibility", value: "N52 Neodymium Magnets (up to 15W Qi2)" },
      { key: "Drop Rating", value: "10 feet (MIL-STD-810G)" }
    ],
    seoTitle: "AURA MagCase Pro | Premium Titanium & Aramid iPhone Case",
    seoDescription: "Discover Aura MagCase Pro. Handcrafted aramid fiber and genuine Italian leather case with titanium haptic buttons and full MagSafe compatibility for iPhone Pro series."
  },
  {
    id: "magcharger-trio",
    name: "MagCharger Trio",
    price: 149,
    category: "iphone", // Fits multiple, default category is iphone
    tagline: "Architectural Charging Dock.",
    description: "A solid block of machined aluminum and obsidian glass that wirelessly powers your iPhone, Apple Watch, and AirPods simultaneously. Featuring Qi2 alignment and subtle glow indicators.",
    features: [
      "Simultaneous 3-in-1 power delivery for Phone, Watch, and AirPods.",
      "Qi2 certified fast magnetic charging up to 15W.",
      "Obsidian glass base with weighted anti-slip design.",
      "Adjustable viewpoint tilt angle for StandBy mode support."
    ],
    colors: [
      { name: "Obsidian Black", value: "#121212" },
      { name: "Silver Matte", value: "#e5e7eb" }
    ],
    image: "/images/charging_trio.png",
    specs: [
      { key: "Input", value: "USB-C (minimum 30W recommended)" },
      { key: "Phone Output", value: "15W Qi2 MagSafe" },
      { key: "Watch Output", value: "5W Fast Charge Series 9/Ultra" },
      { key: "Pods Output", value: "5W Qi interface base" }
    ],
    seoTitle: "AURA MagCharger Trio | Premium 3-in-1 Charging Dock",
    seoDescription: "The Aura MagCharger Trio charges iPhone, Apple Watch, and AirPods on a luxury obsidian glass and aluminum dock. Fast Qi2 MagSafe charging with StandBy support."
  },
  {
    id: "folio-stand",
    name: "Magnetic Folio Stand for iPad",
    price: 99,
    category: "ipad",
    tagline: "Magnetic Agility.",
    description: "A zero-clutter folding mount that magnetically attaches to iPad Pro. Supports multiple angles including vertical reading and drafting mode with micro-suede protective sheets.",
    features: [
      "High-power Neodymium magnet array embeds securely into the rear plate.",
      "Suede fabric linings wipe away dust particles when folded shut.",
      "Tuscan calfskin leather shell with premium matte structural feel.",
      "Instantly converts into landscape, portrait, or low angle typing board."
    ],
    colors: [
      { name: "Space Graphite", value: "#2e3033" },
      { name: "Natural Sand", value: "#e8e3d9" }
    ],
    sizes: ["iPad Pro 11-inch", "iPad Pro 12.9-inch"],
    image: "/images/ipad_folio.png",
    specs: [
      { key: "Material", value: "Split-Leather outer, Microfiber inner, Magnet Array" },
      { key: "Thickness", value: "2.4 mm flat profile" },
      { key: "Mounting type", value: "Magnetic backboard alignment" }
    ],
    seoTitle: "AURA Magnetic Folio Stand | Premium iPad Folio Case",
    seoDescription: "Shop Aura Magnetic Folio Stand for iPad Pro. Suede-lined premium leather case with zero-clutter magnetic mounting for typing, reading, and drafting."
  },
  {
    id: "terra-band",
    name: "Terra Band for Apple Watch",
    price: 69,
    category: "apple-watch",
    tagline: "Wrist Heritage.",
    description: "Built for active days and formal evenings alike. Pairs naturally-tanned leather straps with custom-machined Grade 5 Titanium lugs matching Apple Watch Ultra and Series cases.",
    features: [
      "Tough, breathable channel layout keeps moisture away from the wrist.",
      "Custom CNC lug hooks slide cleanly into standard Apple Watch tracks.",
      "Full-grain tanned leather that ages gracefully over months of use.",
      "Traditional metal buckle for reliable adjustments during training."
    ],
    colors: [
      { name: "Natural Titanium / Tan", value: "#d2b48c" },
      { name: "Space Black / Dark", value: "#2c2c2c" }
    ],
    sizes: ["40-41mm", "44-45mm", "49mm (Ultra)"],
    image: "/images/watch_band.png",
    specs: [
      { key: "Lug Material", value: "Grade 5 Titanium" },
      { key: "Strap Material", value: "Italian Vegetable Leather & FKM Rubber inner" },
      { key: "Wrist Fit", value: "145mm - 210mm circumference" }
    ],
    seoTitle: "AURA Terra Band | Titanium & Leather Apple Watch Strap",
    seoDescription: "Elevate your wrist wear with the Aura Terra Band. Custom machined Grade 5 titanium lugs and genuine calfskin leather strap compatible with Apple Watch Ultra and Series."
  },
  {
    id: "resocase-airpods",
    name: "ResoCase for AirPods Pro",
    price: 49,
    category: "airpods",
    tagline: "Resonant Shield.",
    description: "An ultra-thin, heavy-impact case shell molded in aramid fiber with silver metal hinges. Fits snugly over AirPods Pro charging cases without adding bulk.",
    features: [
      "1500D aramid fiber build provides military-grade scratch shield protection.",
      "Side loops allow premium lanyard attachment hooks.",
      "Full access to speaker grille and USB-C port openings.",
      "Qi and MagSafe charging pass-through support."
    ],
    colors: [
      { name: "Carbon Weave", value: "#262626" },
      { name: "Titanium Matte", value: "#999999" }
    ],
    image: "/images/airpods_case.png",
    specs: [
      { key: "Material", value: "Aramid composite, Steel hinge pins" },
      { key: "Thickness", value: "1.1 mm case wall" },
      { key: "Weight", value: "12 grams" }
    ],
    seoTitle: "AURA ResoCase | Aramid Fiber Case for AirPods Pro",
    seoDescription: "Shield your AirPods Pro case in style. Aura ResoCase features impact-resistant aramid fiber, custom metal hinge pins, and seamless MagSafe support."
  }
];

export const getProductsByCategory = (category) => {
  return products.filter((p) => p.category === category);
};

export const getProductById = (id) => {
  return products.find((p) => p.id === id);
};
