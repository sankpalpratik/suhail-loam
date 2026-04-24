import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useSite } from "@/context/SiteContext";

const LINKS = [
  { to: "/process", label: "Process" },
  { to: "/problems", label: "Problems" },
  { to: "/solutions", label: "Solutions" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
  { to: "/patents", label: "Patents" },
];

export default function Nav() {
  const { setLeadOpen } = useSite();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  return (
    <nav
      data-testid="site-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bone/85 backdrop-blur-xl border-b border-stone" : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" data-testid="nav-logo">
          <span className="font-serif text-[28px] leading-none text-espresso">Loam<span className="text-terracotta">.</span>ai</span>
          {location.pathname === "/" && (
            <span data-testid="nav-active-dot" className="w-[7px] h-[7px] bg-lime rounded-full shrink-0" />
          )}
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className={({ isActive }) =>
                `nav-link text-[13px] uppercase tracking-[0.18em] font-medium transition-colors inline-flex items-center gap-2 ${
                  isActive ? "text-espresso is-active" : "text-umber hover:text-espresso"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            data-testid="nav-discovery-cta"
            onClick={() => setLeadOpen(true)}
            className="hidden md:inline-flex items-center gap-2 bg-espresso text-bone px-5 py-3 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-terracotta transition-colors group"
          >
            <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
            Schedule a Discovery Call
          </button>
          <button
            data-testid="nav-mobile-toggle"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden w-10 h-10 flex items-center justify-center border border-stone"
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-bone border-t border-stone" data-testid="mobile-menu">
          <div className="px-6 py-6 flex flex-col gap-4">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                data-testid={`mobile-link-${l.label.toLowerCase()}`}
                className={({ isActive }) =>
                  `nav-link text-base py-2 border-b border-stone inline-flex items-center gap-2 ${
                    isActive ? "text-espresso is-active" : "text-umber"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <button
              data-testid="mobile-discovery-cta"
              onClick={() => setLeadOpen(true)}
              className="mt-3 bg-espresso text-bone px-5 py-4 text-[12px] uppercase tracking-[0.2em] font-medium"
            >
              Schedule a Discovery Call
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
