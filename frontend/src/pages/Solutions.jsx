import { PageHero, Section } from "@/components/primitives";
import { useSite } from "@/context/SiteContext";

const SOLUTIONS = [
  { n: "01", t: "Custom ERP & Automation", stat: "30%", unit: "drop in ops cost", body: "Custom ERPs that replace the usual mix of spreadsheets, WhatsApp groups, and legacy tools. We model your business as it actually runs, not as a vendor thinks it should.", wins: ["Inventory and forecasting", "Vendor and purchase automation", "Finance and GST workflows"] },
  { n: "02", t: "AI Customer Service", stat: "80%", unit: "tier-1 queries handled", body: "Agents that handle standard queries on their own and escalate the rest with full context. Integrated into your existing helpdesk, not dropped on top as another silo.", wins: ["Multi-channel routing", "Grounded in your knowledge base", "Clean handoff to humans"] },
  { n: "03", t: "Marketing & Sales AI", stat: "300%", unit: "avg. automation ROI", body: "Lead scoring, pipeline automation, and AI-assisted outbound that get better quarter over quarter. Built on top of the CRM you already use.", wins: ["Lead enrichment and scoring", "Outbound sequence engine", "Attribution and revenue mapping"] },
  { n: "04", t: "Operations & Logistics", stat: "50%", unit: "inventory cost cut", body: "Forecasting, route optimisation, and anomaly detection across physical operations. Especially useful for supply-chain heavy, multi-SKU businesses.", wins: ["Demand forecasting", "Anomaly detection", "Operational dashboards"] },
  { n: "05", t: "Data Analytics", stat: "25%", unit: "faster decisions", body: "Clean pipelines, a semantic layer, and dashboards that leadership teams actually open. We build the data foundation that AI needs in order to work well.", wins: ["Pipelines and warehouse", "Semantic layer", "Exec dashboards"] },
  { n: "06", t: "Social & Creatives", stat: "40%", unit: "higher conversion", body: "AI-native content pipelines for social, landing pages, and creative testing, so that marketing velocity can match product velocity.", wins: ["Creative iteration engine", "Landing page experiments", "Social content ops"] },
];

export default function Solutions() {
  const { setLeadOpen } = useSite();
  return (
    <div data-testid="solutions-page">
      <PageHero
        eyebrow="Solutions"
        title={<>Six areas where we can <span className="italic text-terracotta">move the numbers.</span></>}
        lede="Every engagement starts with a specific operational problem you want to solve, not a technology you want to buy. Here are the six places we have a track record of making a measurable difference."
      />

      <Section testid="solutions-grid">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone border border-stone">
          {SOLUTIONS.map((s, i) => (
            <article key={s.n} data-testid={`solution-card-${i + 1}`} className="bg-bone p-10 md:p-12 group hover:bg-sand transition-colors relative">
              <div className="flex items-start justify-between">
                <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-umber">{s.n}</div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-7xl md:text-8xl text-espresso leading-none">{s.stat}</span>
                  <span className="w-2 h-2 bg-lime rounded-full" />
                </div>
              </div>
              <div className="mt-3 text-[11px] uppercase tracking-[0.28em] text-terracotta">{s.unit}</div>
              <h3 className="mt-8 font-serif text-3xl md:text-4xl text-espresso leading-tight">{s.t}</h3>
              <p className="mt-5 text-umber text-base leading-relaxed max-w-lg">{s.body}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {s.wins.map((w) => (
                  <li key={w} className="text-[11px] uppercase tracking-[0.22em] border border-espresso/20 px-3 py-1 text-espresso">{w}</li>
                ))}
              </ul>
              <div className="mt-8 h-[1px] w-10 bg-lime group-hover:w-24 transition-all" />
            </article>
          ))}
        </div>
      </Section>

      <Section testid="solutions-funnel" className="bg-sand">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-umber">
              <span className="w-[6px] h-[6px] bg-lime rounded-full" /> Where AI shows up in your funnel
            </div>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
              From awareness through <span className="italic">retention,</span> without stitching together another SaaS stack.
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { stage: "01", t: "Attract", body: "Content systems, SEO workflows, and outbound engines that create qualified pipeline without relying on paid media alone.", items: ["Content operations", "Outbound email engine", "Organic funnels"] },
            { stage: "02", t: "Convert", body: "Lead scoring, quote-to-cash automation, and ERP intelligence that shorten the gap between interest and invoice.", items: ["CRM automation", "ERP and quoting", "Forecasting"] },
            { stage: "03", t: "Retain", body: "Customer success AI, churn prediction, and in-product intelligence that help keep your best accounts growing.", items: ["Churn models", "Expansion signals", "AI support"] },
          ].map((s) => (
            <div key={s.stage} data-testid={`funnel-${s.stage}`} className="bg-bone border border-stone p-8 md:p-10">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-terracotta">{s.stage}</span>
                <span className="w-6 h-px bg-lime" />
              </div>
              <h3 className="mt-6 font-serif text-3xl text-espresso">{s.t}</h3>
              <p className="mt-4 text-umber leading-relaxed">{s.body}</p>
              <ul className="mt-6 space-y-2">
                {s.items.map((it) => (
                  <li key={it} className="text-sm text-espresso flex items-center gap-2">
                    <span className="w-[5px] h-[5px] bg-lime rounded-full" /> {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section testid="solutions-cta">
        <div className="border border-stone p-10 md:p-14 bg-espresso text-bone">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <h2 className="font-serif text-5xl md:text-6xl leading-[0.95]">
                Not sure which one fits? <span className="italic text-lime">Start with a call.</span>
              </h2>
              <p className="mt-5 text-bone/75 text-lg max-w-2xl">
                Most engagements start in one area and grow into a second within the first 90 days. You do not need to choose the right one upfront, you just need a conversation.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <button data-testid="solutions-discovery-cta" onClick={() => setLeadOpen(true)} className="group inline-flex items-center gap-3 bg-bone text-espresso px-7 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-lime transition-colors">
                <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
                Schedule a Discovery Call
              </button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
