import { motion } from "framer-motion";

export function EyebrowLabel({ children, className = "", testid }) {
  return (
    <div
      data-testid={testid}
      className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-umber font-medium ${className}`}
    >
      <span className="w-[6px] h-[6px] bg-lime rounded-full" />
      {children}
    </div>
  );
}

export function PageHero({ eyebrow, title, lede, testid = "page-hero" }) {
  return (
    <section data-testid={testid} className="relative pt-40 pb-20 md:pt-48 md:pb-28 border-b border-stone">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-2">
          <EyebrowLabel>{eyebrow}</EyebrowLabel>
        </div>
        <div className="md:col-span-8">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-espresso"
          >
            {title}
          </motion.h1>
          {lede && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
              className="mt-8 max-w-2xl text-lg md:text-xl text-umber leading-relaxed"
            >
              {lede}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}

export function Section({ children, id, className = "", testid }) {
  return (
    <section id={id} data-testid={testid} className={`relative py-24 md:py-32 ${className}`}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">{children}</div>
    </section>
  );
}

export function FunnelTag({ stage }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-umber">
      <span className="w-6 h-px bg-lime" />
      {stage}
    </span>
  );
}
