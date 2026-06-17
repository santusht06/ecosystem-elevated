import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="bg-surface hairline-t mt-32">
      <div className="container-wide py-16 text-[12px] text-muted-foreground">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          <div>
            <div className="text-foreground text-[13px] font-medium mb-3">Shop by device</div>
            <ul className="space-y-2">
              <li><Link to="/iphone" className="hover:underline">iPhone</Link></li>
              <li><Link to="/macbook" className="hover:underline">MacBook</Link></li>
              <li><Link to="/ipad" className="hover:underline">iPad</Link></li>
              <li><Link to="/apple-watch" className="hover:underline">Apple Watch</Link></li>
              <li><Link to="/airpods" className="hover:underline">AirPods</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-foreground text-[13px] font-medium mb-3">Atelier</div>
            <ul className="space-y-2">
              <li><a href="#story" className="hover:underline">Our story</a></li>
              <li><a href="#materials" className="hover:underline">Materials</a></li>
              <li><a href="#community" className="hover:underline">Community</a></li>
            </ul>
          </div>
          <div>
            <div className="text-foreground text-[13px] font-medium mb-3">Get involved</div>
            <ul className="space-y-2">
              <li><a href="#waitlist" className="hover:underline">Join waitlist</a></li>
              <li><a href="#waitlist" className="hover:underline">Survey</a></li>
              <li><a href="#contact" className="hover:underline">Contact</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-2">
            <div className="text-foreground text-[13px] font-medium mb-3">Designed for the Apple ecosystem.</div>
            <p className="max-w-sm leading-relaxed">
              Atelier is an independent studio. We are not affiliated with, endorsed by,
              or sponsored by Apple Inc. iPhone, iPad, MacBook, Apple Watch, and AirPods
              are trademarks of Apple Inc.
            </p>
          </div>
        </div>
        <div className="hairline-t pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} Atelier Studio. All rights reserved.</span>
          <span className="flex gap-6">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Cookies</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
