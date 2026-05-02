import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "@/context/SiteContext";
import { FunnelTag } from "@/components/primitives";

const PROCESS_STEPS = [
  { n: "01", title: "Discovery Call", body: "We sit down and actually understand your business. Where the work gets stuck, which people are stuck doing it, and what the numbers look like today." },
  { n: "02", title: "Tailored Proposal", body: "You get a written proposal with a fixed scope, clear KPIs, and the ROI we expect to move. We agree on this before any code is written." },
  { n: "03", title: "Sprint Delivery", body: "We ship in two to four week sprints. Each one adds something live and usable, so you can see value building up as we go." },
  { n: "04", title: "Ongoing Support", body: "Once the system is live, we stay on. Monitoring, iteration, upgrades. You always have a direct line to the engineer who built it." },
];

const PROBLEMS = [
  { k: "The Cost Barrier", p: "Most AI consultancies quote numbers that only make sense for Fortune 500 budgets, which leaves growing businesses priced out." },
  { k: "Undefined ROI", p: "Too many AI projects end with a deck and a demo. There is no clear link between the work and a number on your P&L." },
  { k: "One-Size-Fits-All", p: "Off-the-shelf SaaS forces your team to change how they work, instead of the software matching how the business actually runs." },
  { k: "The Talent Gap", p: "Hiring senior ML engineers is slow, expensive, and often overkill. Most businesses need the outcome, not a permanent team." },
];

const SOLUTIONS = [
  { t: "Custom ERP & Automation", stat: "30%", unit: "drop in ops cost", solves: "Spreadsheet chaos, manual purchase flows, no single source of truth.", problemTitle: "Spreadsheets running the business" },
  { t: "AI Customer Service", stat: "80%", unit: "tier-1 queries handled", solves: "Support backlogs, slow response times, generic SaaS bots that miss context.", problemTitle: "Support buried in tier-1 queries" },
  { t: "Marketing & Sales AI", stat: "300%", unit: "avg. automation ROI", solves: "Leaky pipelines, inconsistent follow-ups, attribution you don't trust.", problemTitle: "Pipelines leaking at every stage" },
  { t: "Operations & Logistics", stat: "50%", unit: "inventory cost cut", solves: "Demand forecasting by gut feel, route inefficiencies, hidden anomalies.", problemTitle: "Forecasting on gut feel" },
  { t: "Data Analytics", stat: "25%", unit: "faster decisions", solves: "Reports that nobody opens, conflicting numbers, no semantic layer.", problemTitle: "Reports nobody actually opens" },
  { t: "Social & Creatives", stat: "40%", unit: "higher conversion", solves: "Marketing velocity stuck behind product, generic creative, slow A/B.", problemTitle: "Marketing can't keep up with product" },
];

const PROSPECT_PROBLEMS = [...SOLUTIONS].reverse();

const PORTFOLIO = [
  {
    tag: "Manufacturing · Family-Owned",
    title: "AI-Powered ERP + Forecasting",
    body: "Built a custom ERP for a jewellery manufacturer, with predictive inventory forecasting, replacing a stack of spreadsheets and informal WhatsApp orders.",
    kind: "inventory",
    meta: "142 SKUs · +12% forecast",
  },
  {
    tag: "FinTech · Algorithmic",
    title: "Automated Trading Platform",
    body: "Delivered an automated trading platform for a private finance firm, with custom strategies, real time analytics, and a unified risk dashboard.",
    kind: "chart",
    meta: "Live P&L · 24/7",
  },
  {
    tag: "E-Commerce · 300+ Brands",
    title: "All-in-One SaaS Dashboard",
    body: "Built a single dashboard that brought inventory, sales, and CRM together for an operator managing more than 300 eco-friendly brands.",
    kind: "grid",
    meta: "300+ brands · 1 dashboard",
  },
  {
    tag: "Import-Export · B2B",
    title: "CRM & Sales Automation",
    body: "Created a CRM and sales automation system for a family-run lab goods business, covering follow-ups, quotations, and pipeline reporting.",
    kind: "funnel",
    meta: "Lead → Quote → Close",
  },
];

const FOUNDER_IMG = "https://customer-assets.emergentagent.com/job_green-trust/artifacts/lpinmwpz_ff3204e0-e7c5-4795-954a-1b8ea968ee5b~1.jpg";

export default function Home() {
  const { setLeadOpen } = useSite();

  return (
    <div data-testid="home-page">
      <section data-testid="home-hero" className="relative pt-32 md:pt-44 pb-24 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <FunnelTag stage="An engineer-led AI consultancy" />
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
            className="mt-8 font-serif text-[56px] sm:text-8xl lg:text-[144px] leading-[0.92] tracking-tight text-espresso max-w-[1200px]"
          >
            Enterprise-grade <span className="italic text-terracotta">AI</span>, grown for <span className="italic">your</span> business.
          </motion.h1>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="md:col-span-7 text-lg md:text-xl text-umber leading-relaxed"
            >
              Loam is the name for the richest, most fertile soil. We do something similar for growing businesses. Custom AI, built in short focused sprints, by a Silicon Valley engineer who holds the patents to back it up.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <button
              data-testid="hero-discovery-cta"
              onClick={() => setLeadOpen(true)}
              className="group inline-flex items-center gap-3 bg-espresso text-bone px-7 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors"
            >
              <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
              Schedule a Discovery Call
              <ArrowUpRight size={14} />
            </button>
          </motion.div>
        </div>

        <div className="mt-24 md:mt-36 border-y border-stone py-6 overflow-hidden">
          <div className="marquee-track">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex items-center gap-12 px-6 font-mono text-[11px] uppercase tracking-[0.28em] text-umber whitespace-nowrap">
                <span>Custom ERP</span><span className="w-1 h-1 bg-lime rounded-full" />
                <span>AI Customer Service</span><span className="w-1 h-1 bg-lime rounded-full" />
                <span>Automated Trading</span><span className="w-1 h-1 bg-lime rounded-full" />
                <span>Forecasting Engines</span><span className="w-1 h-1 bg-lime rounded-full" />
                <span>CRM Automation</span><span className="w-1 h-1 bg-lime rounded-full" />
                <span>Operational Intelligence</span><span className="w-1 h-1 bg-lime rounded-full" />
                <span>Data Pipelines</span><span className="w-1 h-1 bg-lime rounded-full" />
                <span>Creative & Social AI</span><span className="w-1 h-1 bg-lime rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="home-prospect-problems" className="relative py-28 md:py-36 border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
            <div className="md:col-span-6">
              <FunnelTag stage="01 / Problems you might have" />
              <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
                Any of these <span className="italic text-terracotta">sound familiar?</span>
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 flex items-end">
              <p className="text-lg text-umber max-w-md">
                These are the patterns we see on almost every first call. If two or three of them sound like your business, the rest of this page is probably worth reading carefully.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-stone">
            {PROSPECT_PROBLEMS.map((p, i) => (
              <div key={p.t} data-testid={`prospect-problem-${i + 1}`} className="border-r border-b border-stone p-10 bg-bone hover:bg-sand transition-colors group">
                <div className="flex items-start justify-between">
                  <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-umber">0{i + 1}</div>
                  <div className="w-6 h-px bg-lime mt-3 group-hover:w-12 transition-all" />
                </div>
                <h3 className="mt-8 font-serif text-2xl md:text-3xl text-espresso leading-tight">{p.problemTitle}</h3>
                <p className="mt-5 text-umber text-base leading-relaxed">{p.solves}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="home-problems" className="relative bg-espresso text-bone py-28 md:py-40 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative">
          <FunnelTag stage="02 / Why you haven't fixed this already" />
          <h2 className="mt-6 font-serif text-5xl md:text-7xl leading-[0.95] max-w-4xl">
            You have probably tried tech for this. <span className="italic text-lime">Here&apos;s</span> why it didn&apos;t stick.
          </h2>
          <p className="mt-6 max-w-xl text-bone/70 text-lg">
            These problems aren&apos;t new. The reason they keep showing up is rarely the technology itself. It is how the work gets scoped, priced, and managed.
          </p>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-px bg-soil">
            {PROBLEMS.map((p, i) => (
              <div key={p.k} data-testid={`problem-${i + 1}`} className="bg-espresso p-10 md:p-14 group hover:bg-soil transition-colors">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone/40">0{i + 1}</span>
                  <div className="h-px flex-1 bg-bone/15 group-hover:bg-lime transition-colors" />
                </div>
                <h3 className="mt-6 font-serif text-3xl md:text-4xl">{p.k}</h3>
                <p className="mt-4 text-bone/70 text-lg leading-relaxed max-w-md">{p.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="home-process" className="relative py-28 md:py-36 border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
            <div className="md:col-span-5">
              <FunnelTag stage="04 / Our Process" />
              <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
                How we actually <span className="italic text-terracotta">run an engagement.</span>
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 flex items-end">
              <p className="text-lg text-umber max-w-md">
                Four steps, four clear outputs. Every stage produces something measurable, so you can see where your money is going and stop the work at any point without losing what has already been built.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-stone">
            {PROCESS_STEPS.map((s, i) => (
              <div key={s.n} data-testid={`process-step-${i + 1}`} className="relative p-8 md:p-10 border-b md:border-b-0 md:border-r border-stone last:border-r-0 group hover:bg-sand transition-colors">
                <div className="font-serif text-6xl text-espresso/10 group-hover:text-terracotta transition-colors">{s.n}</div>
                <h3 className="mt-6 font-serif text-2xl text-espresso">{s.title}</h3>
                <p className="mt-3 text-umber leading-relaxed">{s.body}</p>
                <div className="mt-8 w-5 h-[1px] bg-lime" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="home-solutions" className="relative py-28 md:py-36 border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
            <div className="md:col-span-6">
              <FunnelTag stage="03 / Solutions" />
              <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
                What it looks like when <span className="italic text-terracotta">we fix them.</span>
              </h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 flex items-end">
              <p className="text-lg text-umber max-w-md">
                Every engagement starts with a real operational problem, not a technology. Here are the six areas where we have a track record of moving the metric that matters.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-stone">
            {SOLUTIONS.map((s, i) => (
              <div key={s.t} data-testid={`solution-${i + 1}`} className="border-r border-b border-stone p-10 bg-bone hover:bg-sand transition-colors group">
                <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-umber">0{i + 1}</div>
                <div className="mt-6 flex items-baseline gap-3">
                  <span className="font-serif text-6xl text-espresso">{s.stat}</span>
                  <span className="w-2 h-2 bg-lime rounded-full" />
                </div>
                <div className="text-umber text-sm uppercase tracking-wider mt-2">{s.unit}</div>
                <h3 className="mt-8 font-serif text-2xl text-espresso">{s.t}</h3>
                <div className="mt-4 pt-4 border-t border-stone">
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-terracotta mb-2">Solves</div>
                  <p className="text-umber text-sm leading-relaxed">{s.solves}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="home-portfolio" className="relative py-28 md:py-36 bg-sand border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
            <div className="md:col-span-7">
              <FunnelTag stage="05 / Portfolio" />
              <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
                A few of the systems <span className="italic">we have built</span> and shipped.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PORTFOLIO.map((c, i) => (
              <div key={c.title} data-testid={`portfolio-${i + 1}`} className="group relative bg-bone border border-stone p-8 md:p-10 hover:border-terracotta transition-colors">
                <div className="aspect-[16/9] w-full overflow-hidden border border-stone mb-8 relative">
                  <CaseGraphic kind={c.kind} meta={c.meta} />
                  <div className="absolute top-4 left-4 bg-bone text-espresso px-3 py-1 text-[10px] uppercase tracking-[0.22em]">
                    {c.tag}
                  </div>
                </div>
                <h3 className="font-serif text-3xl text-espresso">{c.title}</h3>
                <p className="mt-4 text-umber text-base leading-relaxed">{c.body}</p>
                <div className="mt-8 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-umber">Case · 0{i + 1}</span>
                  <div className="w-8 h-[1px] bg-lime group-hover:w-16 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="home-about" className="relative py-28 md:py-36 border-b border-stone">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5">
              <div className="aspect-[4/5] w-full overflow-hidden border border-stone relative grain">
                <img src={FOUNDER_IMG} alt="Suhail Barot, Founder" className="w-full h-full object-cover grayscale contrast-105" />
                <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-espresso/60 to-transparent text-bone">
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] opacity-80">Founder / Engineer</div>
                  <div className="font-serif text-2xl mt-1">Suhail Barot</div>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <FunnelTag stage="06 / About" />
              <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
                Ten years of engineering, <span className="italic text-terracotta">one founder.</span>
              </h2>
              <p className="mt-8 text-lg text-umber leading-relaxed">
                Suhail is not a generalist consultant. He spent a decade shipping production systems across Silicon Valley, from early stage startups to enterprise platforms. Loam is where he now brings that same standard of work to growing businesses in India, at a fraction of Valley pricing.
              </p>
              <ul className="mt-10 space-y-4 text-base">
                {[
                  "Over ten years across Silicon Valley startups and enterprise platforms",
                  "U.S. Patent Holder for novel work in AI system architecture",
                  "An AI-native stack that lets a small team move like a much larger one",
                  "Direct founder access, no account managers, no handoffs between teams",
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="mt-2 w-[6px] h-[6px] bg-lime rounded-full flex-shrink-0" />
                    <span className="text-espresso">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-stone border border-stone">
            {[
              { k: "Years of Engineering", v: "10+" },
              { k: "Geographies", v: "SV · IN" },
              { k: "U.S. Patents", v: "1 Granted" },
              { k: "Production Systems", v: "Shipped" },
              { k: "Industries Covered", v: "6+" },
              { k: "Team Size", v: "Founder-led" },
              { k: "Response Time", v: "< 24 hr" },
              { k: "Standards", v: "Silicon Valley" },
            ].map((i) => (
              <div key={i.k} className="bg-bone p-6 md:p-8">
                <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-umber">{i.k}</div>
                <div className="mt-3 font-serif text-2xl md:text-3xl text-espresso leading-tight">{i.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-16 md:mt-20 pt-14 border-t border-stone grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-terracotta">Why this matters</div>
              <h3 className="mt-4 font-serif text-3xl md:text-4xl leading-tight text-espresso">
                A granted patent is the cleanest filter you can apply.
              </h3>
              <p className="mt-5 text-lg text-umber leading-relaxed">
                The AI consulting market is full of thin wrappers around the same APIs. A U.S. patent means the U.S. Patent Office, after eighteen months of examination, agreed the underlying architecture is genuinely novel. That is harder to fake than any case study.
              </p>
            </div>
            <div className="md:col-span-5 md:col-start-8 border-l-2 border-lime pl-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-umber">From the founder</div>
              <p className="mt-3 font-serif italic text-2xl md:text-3xl leading-[1.15] text-espresso">
                You talk to me on the discovery call, the architecture call, and at 2am when something breaks. That is the product.
              </p>
              <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.28em] text-umber">Suhail Barot · Founder</div>
              <button
                data-testid="about-discovery-cta"
                onClick={() => setLeadOpen(true)}
                className="group mt-8 inline-flex items-center gap-3 bg-espresso text-bone px-6 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors"
              >
                <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
                Schedule a Discovery Call
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function CaseGraphic({ kind, meta }) {
  const common = { width: "100%", height: "100%", viewBox: "0 0 400 225", preserveAspectRatio: "xMidYMid meet" };
  const bg = "#EFEBE3";
  const ink = "#2C2621";
  const line = "#C89B7B";
  const umber = "#685C53";
  const terra = "#A75D4D";
  const lime = "#96D323";
  const stone = "#E0DCD1";

  const label = (
    <g>
      <line x1="24" y1="196" x2="56" y2="196" stroke={terra} strokeWidth="1" />
      <text x="24" y="210" fontFamily="JetBrains Mono, monospace" fontSize="8" fill={umber} letterSpacing="2">
        {meta?.toUpperCase()}
      </text>
    </g>
  );

  if (kind === "inventory") {
    const cols = 14, rows = 7;
    const terraSet = new Set([3, 8, 22, 31, 47, 56, 62, 71, 82]);
    const limeIdx = 45;
    return (
      <svg {...common}><rect width="400" height="225" fill={bg} />
        {Array.from({ length: cols * rows }).map((_, i) => {
          const col = i % cols, row = Math.floor(i / cols);
          const x = 28 + col * 24, y = 30 + row * 20;
          let fill = umber, r = 3;
          if (terraSet.has(i)) { fill = terra; r = 4; }
          if (i === limeIdx) { fill = lime; r = 5; }
          return <circle key={i} cx={x} cy={y} r={r} fill={fill} opacity={fill === umber ? 0.35 : 1} />;
        })}
        {label}
      </svg>
    );
  }

  if (kind === "chart") {
    const pts = [30, 60, 45, 80, 70, 110, 95, 130, 115, 150, 135, 110, 155, 140, 180, 90, 200, 120, 225, 75, 250, 100, 275, 55, 300, 70, 325, 40, 350, 50, 376, 25];
    const path = pts.reduce((acc, v, i) => acc + (i === 0 ? `M ${v} ` : i === 1 ? `${v}` : i % 2 === 0 ? ` L ${v} ` : `${v}`), "");
    const area = path + ` L 376 180 L 30 180 Z`;
    return (
      <svg {...common}><rect width="400" height="225" fill={bg} />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1="28" y1={30 + i * 20} x2="376" y2={30 + i * 20} stroke={stone} strokeWidth="0.5" />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={28 + i * 38} y1="30" x2={28 + i * 38} y2="180" stroke={stone} strokeWidth="0.5" />
        ))}
        <path d={area} fill={terra} opacity="0.12" />
        <path d={path} fill="none" stroke={terra} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="376" cy="25" r="5" fill={lime} />
        <circle cx="376" cy="25" r="10" fill={lime} opacity="0.2" />
        {label}
      </svg>
    );
  }

  if (kind === "grid") {
    const tiles = [
      { x: 28, y: 30, w: 90, h: 50, bars: 5, accent: false },
      { x: 130, y: 30, w: 120, h: 50, bars: 6, accent: true },
      { x: 262, y: 30, w: 110, h: 50, bars: 4, accent: false },
      { x: 28, y: 92, w: 150, h: 45, bars: 7, accent: false },
      { x: 190, y: 92, w: 90, h: 45, bars: 4, accent: false },
      { x: 292, y: 92, w: 80, h: 45, bars: 3, accent: false },
      { x: 28, y: 148, w: 80, h: 35, bars: 3, accent: false },
      { x: 120, y: 148, w: 100, h: 35, bars: 5, accent: false },
      { x: 232, y: 148, w: 70, h: 35, bars: 3, accent: false },
      { x: 314, y: 148, w: 58, h: 35, bars: 2, accent: false },
    ];
    return (
      <svg {...common}><rect width="400" height="225" fill={bg} />
        {tiles.map((t, i) => (
          <g key={i}>
            <rect x={t.x} y={t.y} width={t.w} height={t.h} fill={ink} fillOpacity={t.accent ? 0 : 0.04} stroke={t.accent ? lime : line} strokeWidth={t.accent ? 2 : 1} />
            <circle cx={t.x + 8} cy={t.y + 10} r="2" fill={t.accent ? lime : umber} />
            {Array.from({ length: t.bars }).map((_, b) => (
              <rect key={b} x={t.x + 8 + b * 10} y={t.y + t.h - 8 - (b % 3 + 1) * 6} width="5" height={(b % 3 + 1) * 6} fill={t.accent ? terra : umber} opacity={t.accent ? 0.8 : 0.4} />
            ))}
          </g>
        ))}
        {label}
      </svg>
    );
  }

  if (kind === "funnel") {
    const steps = [
      { label: "LEAD", w: 340, y: 40, count: "1,240" },
      { label: "QUOTE", w: 260, y: 80, count: "312" },
      { label: "NEGOTIATION", w: 180, y: 120, count: "84" },
      { label: "CLOSE", w: 100, y: 160, count: "31" },
    ];
    return (
      <svg {...common}><rect width="400" height="225" fill={bg} />
        {steps.map((s, i) => {
          const x = (400 - s.w) / 2;
          const accent = i === 2;
          return (
            <g key={i}>
              <rect x={x} y={s.y} width={s.w} height="24" fill={accent ? terra : ink} fillOpacity={accent ? 0.85 : 0.06} stroke={accent ? terra : line} strokeWidth="1" />
              <text x={x + 10} y={s.y + 16} fontFamily="JetBrains Mono, monospace" fontSize="9" fill={accent ? bg : umber} letterSpacing="2">
                {s.label}
              </text>
              <text x={x + s.w - 10} y={s.y + 16} textAnchor="end" fontFamily="Gambetta, serif" fontSize="14" fill={accent ? bg : ink}>
                {s.count}
              </text>
              {accent && <circle cx={x + s.w + 14} cy={s.y + 12} r="4" fill={lime} />}
            </g>
          );
        })}
        {label}
      </svg>
    );
  }

  return <svg {...common}><rect width="400" height="225" fill={bg} /></svg>;
}
