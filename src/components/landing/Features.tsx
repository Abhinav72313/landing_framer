import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    number: "01",
    title: "Lenis Scroll",
    desc: "Silky-smooth inertia scrolling that makes every interaction feel refined and intentional.",
    icon: "↓",
  },
  {
    number: "02",
    title: "Scroll Reveals",
    desc: "Content surfaces with precision timing — staggered entrances that guide the eye naturally.",
    icon: "✦",
  },
  {
    number: "03",
    title: "Parallax Depth",
    desc: "Multi-layer parallax creates a sense of depth that draws users deeper into the experience.",
    icon: "⬡",
  },
  {
    number: "04",
    title: "Spring Physics",
    desc: "Framer Motion spring animations that feel organic — bouncy where expected, firm where needed.",
    icon: "◈",
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative p-8 border border-border hover:border-gold/40 transition-colors duration-500 bg-card/50 backdrop-blur-sm"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-gold" />

      <div className="flex items-start justify-between mb-8">
        <span className="text-4xl font-light text-muted-foreground/30 font-serif">{feature.number}</span>
        <span className="text-2xl text-gold group-hover:scale-110 transition-transform duration-300 inline-block">
          {feature.icon}
        </span>
      </div>

      <h3 className="text-xl font-serif font-bold text-foreground mb-3 group-hover:text-gold transition-colors duration-300">
        {feature.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed text-sm font-light">{feature.desc}</p>

      {/* Bottom line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: index * 0.12 + 0.3, ease: "easeOut" }}
        style={{ originX: 0 }}
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-gold/60 to-transparent"
      />
    </motion.div>
  );
}

export function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div ref={ref} className="mb-20">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-widest uppercase text-gold mb-4 inline-block"
          >
            What's inside
          </motion.span>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: 80, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-4xl sm:text-6xl font-serif font-bold text-foreground max-w-xl leading-tight"
            >
              Animation that{" "}
              <span className="italic text-gradient-gold">breathes</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            style={{ originX: 0 }}
            className="mt-8 h-px bg-gradient-to-r from-gold/60 via-gold/20 to-transparent max-w-xl"
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {features.map((f, i) => (
            <FeatureCard key={f.number} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
