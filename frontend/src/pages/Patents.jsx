import { PageHero, Section } from "@/components/primitives";
import { useSite } from "@/context/SiteContext";

const PATENT_IMG = "https://images.unsplash.com/photo-1567886443095-e03ddfbbff0f?crop=entropy&cs=srgb&fm=jpg&q=85&w=1600";

export default function Patents() {
  const { setLeadOpen } = useSite();
  return (
    <div data-testid="patents-page">
      <PageHero
        eyebrow="Patents"
        title={<>Granted, not just <span className="italic text-terracotta">claimed.</span></>}
        lede="A U.S. patent is one of the clearest forms of technical validation any engineering firm can point to. It is a government examiner spending more than eighteen months on the work and concluding that it is genuinely new."
      />

      <Section testid="patents-spec" className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.05] mix-blend-multiply pointer-events-none">
          <img src={PATENT_IMG} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-umber border-b border-stone pb-3">
              // Technical Specification
            </div>
            <div className="mt-8 space-y-6">
              {[
                ["Jurisdiction", "United States Patent & Trademark Office"],
                ["Domain", "AI Systems Architecture"],
                ["Holder", "Suhail Barot"],
                ["Status", "Granted"],
                ["Exam Duration", "18+ months"],
                ["Type", "Utility patent"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-2 gap-4 text-sm">
                  <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-umber">{k}</div>
                  <div className="font-serif text-xl text-espresso">{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-7 md:col-start-6 space-y-8">
            <h2 className="font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
              Why the patent matters, <span className="italic">beyond the logo.</span>
            </h2>
            <div className="text-lg text-umber leading-relaxed space-y-5 max-w-2xl">
              <p>The AI consulting market is full of thin wrappers on the same set of APIs, with similar prompts and similar interfaces. For a buyer, that can be very hard to evaluate, especially if you are not already an engineer yourself.</p>
              <p>A granted utility patent is one of the clearest possible signals in the other direction. It means the U.S. Patent Office, after more than a year and a half of examination, agreed that the underlying architecture is both new and non-obvious. That is not something you can rebrand your way into.</p>
              <p>For Loam, that architecture sits underneath every custom engagement. You are not only buying engineering hours, you are also building on top of a defensible technical foundation.</p>
            </div>
          </div>
        </div>
      </Section>

      <Section testid="patents-matters" className="bg-espresso text-bone">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-6">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-bone/50">
              <span className="w-[6px] h-[6px] bg-lime rounded-full" /> Why it matters for you
            </div>
            <h2 className="mt-6 font-serif text-5xl md:text-6xl leading-[0.95]">
              Four things a patent actually <span className="italic text-lime">buys you.</span>
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-soil">
          {[
            { n: "01", k: "Engineering credibility", v: "You are not helping someone prototype their first AI project. The architecture has been reviewed by independent examiners and held up." },
            { n: "02", k: "Defensibility", v: "The IP underneath your system is protected. A competitor can copy the outputs but cannot easily copy the approach." },
            { n: "03", k: "Longevity", v: "Patents are granted for twenty years. The architecture your system is built on is not a short-lived trend." },
            { n: "04", k: "A clear signal", v: "In a noisy market, a U.S. patent is an easy filter to apply. If you are trying to tell one partner apart from another, it is one of the simplest tests you can run." },
          ].map((c) => (
            <div key={c.n} className="bg-espresso p-10 md:p-12">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-bone/40">{c.n}</span>
                <div className="h-px flex-1 bg-bone/15" />
              </div>
              <h3 className="mt-6 font-serif text-3xl">{c.k}</h3>
              <p className="mt-4 text-bone/70 text-lg leading-relaxed" dangerouslySetInnerHTML={{ __html: c.v }} />
            </div>
          ))}
        </div>
      </Section>

      <Section testid="patents-cta">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-8">
            <h2 className="font-serif text-5xl md:text-6xl leading-[0.95] text-espresso">
              Due diligence is healthy, <span className="italic text-terracotta">actually starting is better.</span>
            </h2>
            <p className="mt-6 text-lg text-umber max-w-2xl">
              You have seen the credentials. The next step is a short call to see how the architecture actually maps to the operational problems you have today.
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <button data-testid="patents-discovery-cta" onClick={() => setLeadOpen(true)} className="group inline-flex items-center gap-3 bg-espresso text-bone px-7 py-4 text-[12px] uppercase tracking-[0.22em] font-medium hover:bg-terracotta transition-colors">
              <span className="w-[5px] h-[5px] bg-lime rounded-full group-hover:scale-150 transition-transform" />
              Schedule a Discovery Call
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}
