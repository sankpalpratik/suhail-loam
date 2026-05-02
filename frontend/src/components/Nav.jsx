import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSite } from "@/context/SiteContext";

export default function Nav() {
  const { setLeadOpen } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      data-testid="site-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bone/85 backdrop-blur-xl border-b border-stone" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" data-testid="nav-logo">
          <span className="font-serif text-[24px] md:text-[28px] leading-none text-espresso">
            Loam<span className="text-terracotta">.</span>ai
          </span>
          {location.pathname === "/" && (
            <span data-testid="nav-active-dot" className="w-[7px] h-[7px] bg-lime rounded-full shrink-0" />
          )}
        </Link>

        <button
          data-testid="nav-discovery-cta"
          onClick={() => setLeadOpen(true)}
          className="inline-flex items-center gap-2 bg-espresso text-bone px-4 md:px-5 py-3 text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-terracotta transition-colors group"
        >
          <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
          <span className="hidden sm:inline">Schedule a Discovery Call</span>
          <span className="sm:hidden">Discovery Call</span>
        </button>
      </div>
    </nav>
  );
}
