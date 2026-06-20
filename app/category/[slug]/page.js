import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { products } from "@/data/products";

// Static details for category listings
const categoryMeta = {
  iphone: {
    title: "Premium iPhone Accessories",
    subtitle: "Aramid Carbon & Full-Grain Leather.",
    description: "Engineered specifically for the iPhone Pro models. Features built-in N52 Neodymium magnets for optimized MagSafe charging, titanium buttons, and raised bezel guards.",
  },
  macbook: {
    title: "Premium MacBook Accessories",
    subtitle: "Anodized Aerospace Aluminum Architecture.",
    description: "Designed for developers, designers, and writers. Elevates your screen to optimal eye level while hiding workspace cables behind structural metal spines.",
  },
  ipad: {
    title: "Premium iPad Accessories",
    subtitle: "Magnetic Floating Folds.",
    description: "Elevates iPad Pro utility. Features integrated high-force magnetic attachment plates that hold your iPad in portrait or drafting angles with zero mechanical clamps.",
  },
  "apple-watch": {
    title: "Premium Apple Watch Accessories",
    subtitle: "Titanium Clasp Leather Legacy.",
    description: "Adapts Apple Watch to boardroom formal and rugged outdoor setups alike. Engineered buckles that replicate the Apple Watch Ultra titanium sheen.",
  },
  airpods: {
    title: "Premium AirPods Accessories",
    subtitle: "Carbon Fiber Acoustic Shields.",
    description: "Premium case shell designed to protect your sound. Precision-molded carbon-shield keeps AirPods Pro safe without interfering with MagSafe or USB-C interfaces.",
  }
};

export async function generateStaticParams() {
  return [
    { slug: "iphone" },
    { slug: "macbook" },
    { slug: "ipad" },
    { slug: "apple-watch" },
    { slug: "airpods" }
  ];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const meta = categoryMeta[slug] || { title: "Premium Accessories", description: "Apple compatible accessories." };
  
  return {
    title: `${meta.title} | AURA`,
    description: meta.description,
    openGraph: {
      title: `${meta.title} | AURA`,
      description: meta.description,
    }
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const meta = categoryMeta[slug];

  if (!meta) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-brand-bg text-brand-text">
        <h1 className="text-xl font-light">Category Not Found</h1>
        <Link href="/shop" className="text-brand-accent hover:underline mt-4 text-xs font-light">
          Return to Shop catalog
        </Link>
      </div>
    );
  }

  // Filter items matching current category slug
  const matchedProducts = products.filter((p) => p.category === slug);

  return (
    <div className="bg-brand-bg min-h-screen text-brand-text w-full">
      {/* Category Hero Header */}
      <section className="relative py-20 px-6 md:px-12 max-w-6xl mx-auto border-b border-brand-border/40 select-none">
        <Link 
          href="/shop" 
          className="inline-flex items-center gap-2 text-xs text-brand-text-muted hover:text-brand-text cubic-transition mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Catalog</span>
        </Link>

        <span className="text-xs uppercase tracking-widest text-brand-text-muted font-semibold block mb-4">
          Ecosystem Series / {slug.replace("-", " ")}
        </span>
        
        <h1 className="text-4xl md:text-7xl font-light tracking-tighter mb-4 text-gradient-dark">
          {meta.title}
        </h1>
        
        <p className="text-brand-text-muted text-xs md:text-sm font-light max-w-xl leading-relaxed mt-4">
          {meta.description}
        </p>
      </section>

      {/* Product List Grid */}
      <section className="py-16 px-6 md:px-12 max-w-6xl mx-auto">
        {matchedProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xs text-brand-text-muted">No accessories registered in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {matchedProducts.map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.id}`}
                className="bg-brand-secondary-bg border border-brand-border/40 p-8 flex flex-col justify-between h-[380px] hover:border-brand-border cubic-transition hover:shadow-md group relative"
              >
                {/* Background image preview */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-70 group-hover:opacity-90 cubic-transition group-hover:scale-[1.01]" 
                  style={{ backgroundImage: `url('${p.image}')` }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent opacity-95" />

                <div className="relative z-10">
                  <span className="text-[9px] uppercase tracking-wider text-brand-text-muted font-semibold bg-brand-light-border px-2 py-0.5 border border-brand-border/40 select-none">
                    SPEC 0{products.indexOf(p) + 1}
                  </span>
                  <h3 className="text-xl font-normal text-brand-text mt-4 mb-2">{p.name}</h3>
                  <p className="text-xs text-brand-text-muted font-light leading-relaxed max-w-xs">{p.tagline}</p>
                </div>

                <div className="relative z-10 pt-4 flex justify-between items-center border-t border-brand-border/30 mt-auto">
                  <span className="text-sm font-semibold text-brand-text">${p.price}</span>
                  <span className="text-brand-accent group-hover:translate-x-1 cubic-transition text-xs font-light tracking-wider flex items-center gap-1.5">
                    <span>Buy Accessory</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
