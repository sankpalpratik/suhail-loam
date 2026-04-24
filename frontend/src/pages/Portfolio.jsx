import { useState } from "react";
import { PageHero, Section } from "@/components/primitives";
import { useSite } from "@/context/SiteContext";
import { ChevronDown } from "lucide-react";

const CASES = [
  { tag: "Manufacturing · Family-Owned", vertical: "Jewellery", title: "AI-Powered ERP + Forecasting", summary: "Built a custom ERP with predictive inventory forecasting for a family-owned jewellery manufacturer, replacing a stack of spreadsheets and an end-to-end analytics layer on top of it.", problem: "A family-owned jewellery manufacturer was running seven figure inventory through a mix of Excel sheets, WhatsApp orders, and manual purchase flows. Forecasting was largely a matter of instinct, and a wrong call meant a lot of cash sitting in the wrong SKUs.", solution: "A custom ERP with predictive inventory forecasting, structured vendor and purchase workflows, and a clean analytics layer. Migration from the existing spreadsheet setup was handled carefully so the team did not lose a day of operations.", result: ["Lower inventory holding cost", "Higher forecasting accuracy", "Hours saved every week on ops"], stack: ["Custom ERP", "Forecasting models", "Analytics layer"] },
  { tag: "FinTech · Algorithmic", vertical: "Finance", title: "Automated Trading Platform", summary: "Delivered an automated algorithmic trading platform for a private finance firm, with custom strategies, real time analytics, and a full risk management dashboard.", problem: "A private finance firm was running strategies manually with fragmented execution tooling and no single view of risk. Latency, human error, and execution quality were all quietly dragging on returns.", solution: "A custom automated trading engine with strategy orchestration, real time P&L analytics, and risk dashboards. It was built so new strategies could be added without rewriting the core.", result: ["Lower strategy latency", "Clearer risk visibility", "Less operational overhead"], stack: ["Strategy engine", "Risk dashboards", "Real time analytics"] },
  { tag: "E-Commerce · 300+ Brands", vertical: "E-commerce SaaS", title: "All-in-One SaaS Dashboard", summary: "Built a centralised brand management dashboard for an operator serving more than 300 eco-friendly brands, bringing inventory, sales analytics, and CRM into a single operational surface.", problem: "A multi-brand eco-friendly e-commerce operator was managing 300+ brands across disconnected inventory tools, analytics platforms, and CRMs. Brand managers were spending more time reconciling tabs than making real decisions.", solution: "A single SaaS dashboard that unified inventory, sales analytics, and CRM, built specifically for the multi-brand operating model so every brand manager had one source of truth.", result: ["Shorter decision cycles", "Higher brand manager productivity", "Fewer tools in the stack"], stack: ["Multi-tenant SaaS", "Unified analytics", "CRM integration"] },
  { tag: "Import-Export · B2B", vertical: "Lab Goods", title: "CRM & Sales Automation", summary: "Built a sales and relationship management system for a family-owned lab goods business, covering follow-ups, quotation tracking, and pipeline reporting.", problem: "A family-owned lab goods import-export business was running B2B sales through WhatsApp, email threads, and pipeline tracking held together in someone&apos;s head. Deals were slipping, not on product or price, but on follow-ups.", solution: "A custom CRM with quotation tracking, automated follow-up sequences, and pipeline reporting. It was shaped around how the team actually worked, rather than forcing them into a generic funnel.", result: ["Shorter quote-to-close times", "More consistent follow-ups", "Clearer pipeline visibility at the top"], stack: ["Custom CRM", "Quotation engine", "Automation workflows"] },
];

const IMG = "https://images.unsplash.com/photo-1588847021877-29037eb00cb3?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600";

export default function Portfolio() {
  const { setLeadOpen } = useSite();
  const [open, setOpen] = useState(null);

  return (
    <div data-testid="portfolio-page">
      <PageHero
        eyebrow="Portfolio"
        title={<>Things we have built <span className="italic text-terracotta">and shipped.</span></>}
        lede="Four recent engagements across manufacturing, fintech, e-commerce, and B2B sales. Each one was a real operational change, not a pilot or a proof of concept."
      />

      <Section testid="portfolio-list">
        <div className="border-t border-stone">
          {CASES.map((c, i) => {
            const isOpen = open === i;
            return (
              <article key={c.title} data-testid={`case-${i + 1}`} className="border-b border-stone">
                <button data-testid={`case-toggle-${i + 1}`} onClick={() => setOpen(isOpen ? null : i)} className="w-full text-left py-8 md:py-10 group">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start md:items-end">
                    <div className="md:col-span-1 font-mono text-[11px] uppercase tracking-[0.28em] text-umber">0{i + 1}</div>
                    <div className="md:col-span-4">
                      <div className="text-[11px] uppercase tracking-[0.28em] text-terracotta">{c.tag}</div>
                      <h3 className="mt-3 font-serif text-3xl md:text-4xl text-espresso leading-tight">{c.title}</h3>
                    </div>
                    <div className="md:col-span-6 text-umber text-base md:text-lg leading-relaxed">{c.summary}</div>
                    <div className="md:col-span-1 flex md:justify-end">
                      <div className={`w-10 h-10 border border-espresso/30 flex items-center justify-center transition-all ${isOpen ? "bg-espresso text-bone rotate-180" : "text-espresso group-hover:bg-lime group-hover:border-lime"}`}>
                        <ChevronDown size={16} />
                      </div>
                    </div>
                  </div>
                </button>
                {isOpen && (
                  <div data-testid={`case-panel-${i + 1}`} className="pb-16 grid grid-cols-1 md:grid-cols-12 gap-10">
                    <div className="md:col-span-5">
                      <div className="aspect-[4/5] overflow-hidden border border-stone relative grain">
                        <img src={IMG} alt={c.title} className="w-full h-full object-cover opacity-80 mix-blend-multiply" />
                        <div className="absolute top-4 left-4 bg-bone px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-espresso">{c.vertical}</div>
                      </div>
                    </div>
                    <div className="md:col-span-7 space-y-10">
                      <Block k="Problem" v={c.problem} />
                      <Block k="Solution" v={c.solution} />
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-terracotta">Outcomes</div>
                        <ul className="mt-4 space-y-2">
                          {c.result.map((r) => (
                            <li key={r} className="flex items-center gap-3 text-lg text-espresso">
                              <span className="w-[6px] h-[6px] bg-lime rounded-full" /> {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-terracotta">Stack</div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {c.stack.map((s) => (
                            <span key={s} className="text-[11px] uppercase tracking-[0.22em] border border-espresso/25 px-3 py-1 text-espresso">{s}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Section>

      <Section testid="portfolio-cta" className="bg-sand">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-8">
            <h2 className="font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
              Your business could be <span className="italic text-terracotta">case 05.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-umber">
              We only take on a small number of engagements each quarter so that each one ships properly. If your operation feels stuck, the first step is a short call.
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <button data-testid="portfolio-discovery-cta" onClick={() => setLeadOpen(true)} className="group inline-flex items-center gap-3 bg-espresso text-bone px-7 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors">
              <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
              Schedule a Discovery Call
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}

function Block({ k, v }) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-terracotta">{k}</div>
      <p className="mt-4 text-lg text-espresso leading-relaxed" dangerouslySetInnerHTML={{ __html: v }} />
    </div>
  );
}
