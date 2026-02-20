import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const stats = [
  { value: "60fps", label: "Buttery smooth" },
  { value: "∞", label: "Possibilities" },
  { value: "0ms", label: "Perceived lag" },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" className="py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Image column with parallax */}
          <div ref={imageRef} className="relative aspect-[3/4] overflow-hidden order-2 lg:order-1">
            <motion.img
              style={{ y: imageY }}
              src={heroBg}
              alt="About visual"
              className="w-full h-[115%] object-cover -mt-[7.5%]"
            />
            {/* Overlay frame */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute inset-0 border border-gold/20 pointer-events-none"
            />
            {/* Corner accents */}
            {["top-0 left-0", "top-0 right-0", "bottom-0 left-0", "bottom-0 right-0"].map((pos, i) => (
              <motion.div
                key={pos}
                initial={{ opacity: 0, scale: 0 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                className={`absolute ${pos} w-6 h-6 border-gold/60 ${
                  pos.includes("top-0 left-0") ? "border-t-2 border-l-2" :
                  pos.includes("top-0 right-0") ? "border-t-2 border-r-2" :
                  pos.includes("bottom-0 left-0") ? "border-b-2 border-l-2" :
                  "border-b-2 border-r-2"
                }`}
              />
            ))}
          </div>

          {/* Text column */}
          <div ref={ref} className="order-1 lg:order-2">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-xs tracking-widest uppercase text-gold mb-4 inline-block"
            >
              The Philosophy
            </motion.span>

            <div className="overflow-hidden mb-6">
              <motion.h2
                initial={{ y: 80, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-4xl sm:text-5xl font-serif font-bold text-foreground leading-tight"
              >
                Motion is a{" "}
                <span className="italic text-gradient-gold">language</span>{" "}
                of its own
              </motion.h2>
            </div>

            {[
              "Great animation isn't decoration — it's communication. Every transition tells a story about where you've been and where you're going.",
              "Lenis provides the foundation: a physics-based scroll engine that makes native scrolling feel inadequate. Framer Motion builds on that with declarative, composable animation primitives."
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.7 }}
                className="text-muted-foreground font-light leading-relaxed mb-4"
              >
                {text}
              </motion.p>
            ))}

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.7 }}
              className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-border"
            >
              {stats.map((stat) => (
                <div key={stat.value}>
                  <p className="text-3xl font-serif font-bold text-gold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
