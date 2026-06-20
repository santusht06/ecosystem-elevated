import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ReduxProvider from "@/providers/ReduxProvider";
import AuthProvider from "@/providers/AuthProvider";
import ToastProvider from "@/providers/ToastProvider";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "AURA | Premium Apple Ecosystem Accessories",
    template: "%s | AURA",
  },
  description:
    "Explore beautifully handcrafted accessories. Experience aramid carbon fiber cases, aluminum charging blocks, and luxury leather stands designed for iPhone, MacBook, iPad, Apple Watch, and AirPods.",
  keywords: [
    "Apple accessories",
    "iPhone case",
    "MacBook stand",
    "AirPods case",
    "Apple Watch band",
    "iPad folio",
    "MagSafe accessories",
    "premium accessories",
    "luxury Apple accessories",
  ],
  authors: [{ name: "AURA" }],
  creator: "AURA",
  openGraph: {
    title: "AURA | Premium Apple Ecosystem Accessories",
    description:
      "Handcrafted accessories designed exclusively to elevate your Apple ecosystem.",
    type: "website",
    locale: "en_US",
    siteName: "AURA",
  },
  twitter: {
    card: "summary_large_image",
    title: "AURA | Premium Apple Ecosystem Accessories",
    description:
      "Handcrafted accessories designed exclusively to elevate your Apple ecosystem.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-brand-accent/20 selection:text-brand-accent bg-brand-bg text-brand-text">
        <ReduxProvider>
          <AuthProvider>
            <ToastProvider>
              <SmoothScroll>
                <div className="flex flex-col min-h-screen">
                  <Header />
                  <main className="flex-grow pt-12">{children}</main>
                  <Footer />
                </div>
              </SmoothScroll>
            </ToastProvider>
          </AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
