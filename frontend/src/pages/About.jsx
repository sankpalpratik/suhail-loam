import { PageHero, Section } from "@/components/primitives";
import { useSite } from "@/context/SiteContext";

const FOUNDER_IMG = "https://customer-assets.emergentagent.com/job_green-trust/artifacts/lpinmwpz_ff3204e0-e7c5-4795-954a-1b8ea968ee5b~1.jpg";

const TIMELINE = [
  { y: "2014 to 2018", t: "Early Silicon Valley years", b: "First production systems at venture-backed startups. A crash course in the discipline of shipping to real users, on real servers, with real money at stake." },
  { y: "2018 to 2021", t: "Enterprise scale", b: "Worked on infrastructure and platforms serving millions of users. The difference between 'works on my laptop' and 'works at 2 AM on a holiday weekend' is a lot of engineering." },
  { y: "2021 to 2023", t: "U.S. Patent granted", b: "Awarded a U.S. patent for a novel AI systems architecture after more than eighteen months of examination. It was a strong outside signal that the engineering was genuinely new work." },
  { y: "2023 to now", t: "Loam.ai", b: "Brought the Valley playbook back to growing businesses in India. Engineer led, patent backed, AI assisted delivery, at a much lower cost and without making cost the whole story." },
];

export default function About() {
  const { setLeadOpen, founderEmail } = useSite();
  return (
    <div data-testid="about-page">
      <PageHero
        eyebrow="About"
        title={<>One engineer, ten years, <span className="italic text-terracotta">one patent.</span></>}
        lede="Loam is intentionally small. The person on the discovery call is also the person writing the code and owning the outcome. No business development lead passing you to a team somewhere else."
      />

      <Section testid="about-portrait">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="aspect-[4/5] overflow-hidden border border-stone relative grain">
              <img src={FOUNDER_IMG} alt="Suhail Barot, Founder" className="w-full h-full object-cover grayscale contrast-105" />
              <div className="absolute bottom-5 left-5 right-5 text-bone">
                <div className="font-mono text-[10px] uppercase tracking-[0.28em] opacity-80">Founder · Loam.ai</div>
                <div className="font-serif text-3xl mt-1">Suhail Barot</div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-px bg-stone border border-stone">
              {[
                { k: "Years", v: "10+" },
                { k: "Patents", v: "1 U.S." },
                { k: "Geographies", v: "SV · IN" },
                { k: "Role", v: "Engineer" },
              ].map((i) => (
                <div key={i.k} className="bg-bone p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-umber">{i.k}</div>
                  <div className="mt-2 font-serif text-2xl text-espresso">{i.v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <h2 className="font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
              A specialist, not <span className="italic">a generalist.</span>
            </h2>
            <div className="mt-8 space-y-6 text-lg text-umber leading-relaxed max-w-2xl">
              <p>Suhail Barot spent his first decade as an engineer inside Silicon Valley, shipping early stage products and then scaling infrastructure for enterprise grade systems. Along the way he filed, prosecuted, and was granted a U.S. patent in AI architecture.</p>
              <p>Loam.ai is the natural next step. The goal is to bring that same engineering standard to growing businesses in India, without importing Valley pricing along with it. Most Indian consultancies cannot match the standard, and most Valley shops will not look at engagements at this size. Loam is built to do both.</p>
              <p>You talk to Suhail on the discovery call. You talk to Suhail when we are designing the architecture. You talk to Suhail when something breaks in production. That is the product.</p>
            </div>

            <div className="mt-10 border-t border-stone pt-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-terracotta">Operating beliefs</div>
              <ul className="mt-6 space-y-4">
                {[
                  "Custom engineering beats SaaS once the process is genuinely your own.",
                  "ROI has to be named in numbers, before any serious code is written.",
                  "Direct founder contact is a feature, not a luxury.",
                  "AI-assisted delivery lets a small team do large-team work.",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-espresso">
                    <span className="mt-2 w-[6px] h-[6px] bg-lime rounded-full flex-shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <button data-testid="about-discovery-cta" onClick={() => setLeadOpen(true)} className="group inline-flex items-center gap-3 bg-espresso text-bone px-7 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors">
                <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
                Talk to Suhail
              </button>
              <a href={`mailto:${founderEmail}`} data-testid="about-email" className="inline-flex items-center gap-2 border border-espresso text-espresso px-7 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-espresso hover:text-bone transition-colors">
                {founderEmail}
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section testid="about-timeline" className="bg-sand">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-umber">
              <span className="w-[6px] h-[6px] bg-lime rounded-full" /> Journey
            </div>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
              Ten years, <span className="italic">in brief.</span>
            </h2>
          </div>
        </div>
        <div className="relative border-t border-stone">
          {TIMELINE.map((m, i) => (
            <div key={m.y} data-testid={`timeline-${i + 1}`} className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-stone py-10">
              <div className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.28em] text-terracotta">{m.y}</div>
              <div className="md:col-span-4 font-serif text-3xl text-espresso leading-tight">{m.t}</div>
              <div className="md:col-span-5 text-umber text-base leading-relaxed">{m.b}</div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
