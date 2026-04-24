import { PageHero, Section } from "@/components/primitives";
import { useSite } from "@/context/SiteContext";

const PILLARS = [
  { n: "01", k: "The Cost Barrier", pull: "Enterprise AI quotes are usually priced for enterprise buyers, not for businesses that are still growing.", body: "The standard AI consulting engagement tends to come with a six figure retainer, a nine month minimum, and a team of juniors learning on your time. For a company doing strong but not unlimited revenue, that maths never works. We price linearly, deliver in short sprints, and make sure you see value within weeks, not quarters.", signal: "We replace spreadsheets, not budgets." },
  { n: "02", k: "Undefined ROI", pull: "If the work cannot be tied to a number on your P&L, it is very hard to tell whether it is actually helping.", body: "A lot of AI strategy engagements end with a slide deck and a vague sense of progress. Ours end with dashboards showing which metric moved, by how much, and why. Before any code is written, we agree on the business number the system is meant to shift, whether that is inventory cost, lead response time, CAC, or support overhead, and we check it each sprint.", signal: "KPIs agreed before the code starts." },
  { n: "03", k: "One-Size-Fits-All Platforms", pull: "Off-the-shelf software forces your business to fit the tool. Custom engineering does the opposite.", body: "Every serious business has at least one process that is genuinely its own. That is usually where the real value sits. Generic SaaS tends to flatten those edges so everyone looks the same. Custom engineering protects them. We build around how your business actually runs, then automate on top of that reality, rather than forcing you into someone else&apos;s product roadmap.", signal: "Software that fits your process, not the other way round." },
  { n: "04", k: "The Tech Talent Gap", pull: "Building an in-house ML team is a six month project on its own, and usually a distraction from your actual business.", body: "Hiring senior ML engineers takes time, the ramp up is longer, and the salaries are rarely proportional to the problem. For most businesses, the need is for an outcome, not a permanent team. Loam gives you Silicon Valley calibre engineering, plus an AI assisted delivery stack, at a meaningfully lower cost and with none of the recruitment risk.", signal: "Silicon Valley engineering, at a budget that makes sense here." },
];

const MYTHS = [
  { m: "We will just wait until AI gets cheaper.", t: "While you wait, your competitors are accumulating six months of data, workflow learnings, and process improvements. Waiting is rarely a cheaper option once you account for what you did not learn." },
  { m: "We do not have clean data.", t: "Almost no business does when they start. Part of the early work is to shape your worst data source into something the system can actually use. You do not need a data team in place first." },
  { m: "Our business is too unique for AI.", t: "That is usually the strongest case for custom engineering, not against it. The more unusual your operation, the more likely generic SaaS has already failed to help." },
  { m: "We will just buy an off-the-shelf tool.", t: "Most of our clients have already bought two or three. The question worth asking is which of them your team actually logs into every day." },
];

export default function Problems() {
  const { setLeadOpen } = useSite();
  return (
    <div data-testid="problems-page">
      <PageHero
        eyebrow="Problems"
        title={<>Why AI projects quietly <span className="italic text-terracotta">go wrong.</span></>}
        lede="Growing businesses rarely fail at AI because the technology does not work. They fail because the engagement was never set up properly in the first place. These are the four patterns we see on almost every discovery call, and how we think about fixing them."
      />

      <Section testid="problems-pillars">
        <div className="space-y-24 md:space-y-32">
          {PILLARS.map((p, i) => (
            <article key={p.n} data-testid={`pillar-${i + 1}`} className="grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-stone pt-12">
              <div className="md:col-span-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-umber">Pillar {p.n}</div>
                <div className="font-serif text-8xl md:text-9xl leading-[0.85] text-espresso/10 mt-4">{p.n}</div>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-serif text-4xl md:text-5xl leading-[1] text-espresso">{p.k}</h2>
                <blockquote className="mt-8 font-serif italic text-2xl md:text-3xl text-terracotta leading-[1.15] border-l-2 border-lime pl-6 max-w-3xl" dangerouslySetInnerHTML={{ __html: p.pull }} />
                <p className="mt-8 text-lg text-umber leading-relaxed max-w-3xl" dangerouslySetInnerHTML={{ __html: p.body }} />
                <div className="mt-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-espresso border-t border-stone pt-4">
                  <span className="w-6 h-px bg-lime" />
                  <span dangerouslySetInnerHTML={{ __html: p.signal }} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section testid="problems-myths" className="bg-espresso text-bone">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-bone/50">
              <span className="w-[6px] h-[6px] bg-lime rounded-full" /> The objections we hear weekly
            </div>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95]">
              Four reasons people <span className="italic text-lime">hesitate,</span><br />and why they don&apos;t hold up.
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-soil">
          {MYTHS.map((m, i) => (
            <div key={i} className="bg-espresso p-10 md:p-12">
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone/40">Objection 0{i + 1}</div>
              <blockquote className="mt-6 font-serif text-2xl md:text-3xl leading-[1.1]" dangerouslySetInnerHTML={{ __html: `“${m.m}”` }} />
              <p className="mt-6 text-bone/70 text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: m.t }} />
            </div>
          ))}
        </div>
      </Section>

      <Section testid="problems-cta">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-8">
            <h2 className="font-serif text-5xl md:text-6xl leading-[0.98] text-espresso">
              You probably already know the problem.
            </h2>
            <p className="mt-6 text-xl text-umber max-w-2xl">
              Thirty minutes to understand it properly, then a written proposal with a fixed scope. That is all we are asking for at this point.
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <button data-testid="problems-discovery-cta" onClick={() => setLeadOpen(true)} className="group inline-flex items-center gap-3 bg-espresso text-bone px-7 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors">
              <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
              Start the diagnosis
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}
