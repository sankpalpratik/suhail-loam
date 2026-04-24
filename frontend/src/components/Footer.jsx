import { Link } from "react-router-dom";
import { useSite } from "@/context/SiteContext";

export default function Footer() {
  const { founderEmail, setLeadOpen } = useSite();
  return (
    <footer data-testid="site-footer" className="relative bg-espresso text-bone border-t border-soil">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="font-serif text-5xl md:text-6xl leading-[0.95]">
              Let&apos;s get<br />
              to <span className="italic">work</span>
              <span className="inline-block w-2 h-2 bg-lime rounded-full ml-2 mb-3" />
            </div>
            <p className="mt-6 max-w-sm text-bone/70 text-base leading-relaxed">
              If your operations feel stuck, your spreadsheets feel fragile, or your team feels stretched thin, it is probably time for a short conversation.
            </p>
            <button
              data-testid="footer-discovery-cta"
              onClick={() => setLeadOpen(true)}
              className="mt-8 inline-flex items-center gap-3 bg-bone text-espresso px-6 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-lime transition-colors"
            >
              Schedule a Discovery Call →
            </button>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <div className="text-[11px] uppercase tracking-[0.22em] text-bone/50 mb-5">Navigate</div>
            <ul className="space-y-3 text-base">
              <li><Link to="/process" className="link-lime text-bone/85 hover:text-bone">Our Process</Link></li>
              <li><Link to="/problems" className="link-lime text-bone/85 hover:text-bone">Problems</Link></li>
              <li><Link to="/solutions" className="link-lime text-bone/85 hover:text-bone">Solutions</Link></li>
              <li><Link to="/portfolio" className="link-lime text-bone/85 hover:text-bone">Portfolio</Link></li>
              <li><Link to="/about" className="link-lime text-bone/85 hover:text-bone">About</Link></li>
              <li><Link to="/patents" className="link-lime text-bone/85 hover:text-bone">Patents</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-[11px] uppercase tracking-[0.22em] text-bone/50 mb-5">Contact</div>
            <ul className="space-y-3 text-base">
              <li>
                <a data-testid="footer-email" href={`mailto:${founderEmail}`} className="link-lime text-bone/85 hover:text-bone">
                  {founderEmail}
                </a>
              </li>
              <li className="text-bone/60 text-sm">Bangalore · Silicon Valley</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-bone/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-serif text-2xl">Loam<span className="text-lime">.</span>ai</span>
            <span className="text-[11px] uppercase tracking-[0.22em] text-bone/40">© {new Date().getFullYear()} · All rights reserved</span>
          </div>
          <div className="text-[11px] uppercase tracking-[0.22em] text-bone/40 font-mono">
            Engineer led · ROI first · Patent backed
          </div>
        </div>
      </div>
    </footer>
  );
}
