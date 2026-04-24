import { PageHero, Section } from "@/components/primitives";
import { useSite } from "@/context/SiteContext";
import { ArrowUpRight } from "lucide-react";

const STEPS = [
  { n: "01", title: "Discovery Call", len: "30 minutes", body: "The first call is a real working session, not a sales pitch. We walk through where the work is slowing down, what data you already have, and who is involved in the process day to day.", outputs: ["Bottleneck map", "Stakeholder diagram", "Early view on ROI levers"] },
  { n: "02", title: "Tailored Proposal", len: "5 to 7 days", body: "Within a week you have a written proposal. It covers the scope, the KPIs we expect to move, the cost, and the timeline. Everything is agreed and signed off before we start building.", outputs: ["Scope of work", "KPI and ROI targets", "Sprint plan and milestones"] },
  { n: "03", title: "Sprint Delivery", len: "2 to 4 week sprints", body: "We deliver in short focused sprints. Each one ends with a live deployment and a demo, so value builds up as we go and you can pause, re-scope, or extend without writing off earlier work.", outputs: ["Live deployments", "Sprint demos", "ROI checkpoint per sprint"] },
  { n: "04", title: "Ongoing Support", len: "Continuous", body: "After go-live we stay involved. We monitor the system, iterate on what we learn, and roll out upgrades. You have a direct line to the engineer who built it, not a generic ticketing queue.", outputs: ["Uptime monitoring", "Quarterly iteration", "Direct founder contact"] },
];

export default function Process() {
  const { setLeadOpen } = useSite();
  return (
    <div data-testid="process-page">
      <PageHero
        eyebrow="Process"
        title={<>How we <span className="italic text-terracotta">run a project.</span></>}
        lede="Most consulting engagements drag on for months and leave you unsure what was actually built. Our process is the opposite. Short sprints, clear deliverables, and a number we are trying to move together."
      />

      <Section testid="process-timeline">
        <div className="relative">
          <div className="absolute left-[10px] md:left-1/2 top-0 bottom-0 w-px bg-stone" />
          <div className="space-y-20 md:space-y-28">
            {STEPS.map((s, i) => (
              <div key={s.n} data-testid={`process-node-${i + 1}`} className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-24 relative">
                <div className={`${i % 2 === 0 ? "md:text-right md:pr-16" : "md:col-start-2 md:pl-16"} pl-10 md:pl-0 relative`}>
                  <div className="absolute left-0 top-2 md:left-auto md:top-4 w-4 h-4 bg-bone border border-terracotta rounded-full z-10 before:content-[''] before:absolute before:inset-1 before:bg-lime before:rounded-full" style={{ [i % 2 === 0 ? "right" : "left"]: "-10px" }} />
                  <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-umber">Step {s.n} · {s.len}</div>
                  <h3 className="mt-4 font-serif text-5xl text-espresso leading-[0.95]">{s.title}</h3>
                </div>
                <div className={`${i % 2 === 0 ? "md:col-start-2 md:pl-16" : "md:pr-16 md:text-right"} pl-10 md:pl-0`}>
                  <p className="text-lg text-umber leading-relaxed">{s.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {s.outputs.map((o) => (
                      <span key={o} className="text-[11px] uppercase tracking-[0.22em] border border-espresso/20 px-3 py-1 text-espresso">{o}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section testid="process-principles" className="bg-espresso text-bone">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-bone/50">
              <span className="w-[6px] h-[6px] bg-lime rounded-full" /> Our operating principles
            </div>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95]">
              Four principles we <span className="italic text-lime">stick to.</span>
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 space-y-10">
            {[
              { k: "ROI-First Engineering", v: "If a feature cannot be tied to a business number, we will flag it and usually argue against building it." },
              { k: "AI-Assisted Delivery", v: "Our stack, from Cursor to custom pipelines, lets a small team move faster without cutting corners on quality." },
              { k: "Linear Pricing, Compounding Value", v: "You pay for engineering time. The efficiency gains from what we build stay with you for as long as the system runs." },
              { k: "Systems That Can Evolve", v: "We design things so that the next feature is easier to build than the last one, not harder." },
            ].map((p, i) => (
              <div key={p.k} className="border-t border-bone/15 pt-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] text-bone/40 uppercase tracking-[0.28em]">0{i + 1}</span>
                  <div className="font-serif text-2xl">{p.k}</div>
                </div>
                <p className="mt-3 text-bone/70 leading-relaxed max-w-xl">{p.v}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section testid="process-cta">
        <div className="border border-stone p-10 md:p-16 bg-sand">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <h2 className="font-serif text-4xl md:text-5xl leading-[0.98] text-espresso">
                Ready for the first call?
              </h2>
              <p className="mt-5 max-w-xl text-umber text-lg">
                Thirty minutes, a proper conversation about your operations, and a clearer picture of where time or money is leaking. Even if we don&apos;t end up working together, you leave with something useful.
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <button data-testid="process-discovery-cta" onClick={() => setLeadOpen(true)} className="group inline-flex items-center gap-3 bg-espresso text-bone px-7 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors">
                <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
                Schedule a Discovery Call
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
