import { Link, useLocation } from "react-router-dom";
import { Activity, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Only show on the public-facing landing pages
  const isInternalPage = !(["/", "/demo"].includes(location.pathname));
  if (isInternalPage) return null;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "py-3 border-b border-white/10 bg-black/70 backdrop-blur-xl"
          : "py-5 border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 transition-colors group-hover:bg-white/15 border border-white/10">
            <Activity className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-bold tracking-tight text-white">
            Workforce <span className="text-white/50">Digital Twin</span>
          </span>
        </Link>

        {/* Nav links — hidden on small screens */}
        <div className="hidden md:flex items-center gap-1">
          {[
            { name: "Intelligence", href: "/predictive-intelligence" },
            { name: "Simulations", href: "/portfolio-simulation" },
            { name: "Strategy", href: "/budget-strategy" },
            { name: "M&A", href: "/ma-modeling" },
            { name: "About", href: "/about" },
          ].map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className={cn(
                "px-3.5 py-2 text-sm font-medium rounded-full transition-all",
                location.pathname === link.href
                  ? "text-white bg-white/10"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <Link to="/dashboard">
          <button
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-bold text-black transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-[1.03] active:scale-[0.98]"
          >
            Command Center
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </Link>
      </div>
    </nav>
  );
}
