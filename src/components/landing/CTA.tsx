import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function CTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-32 px-6 relative overflow-hidden" id="cta">
      {/* Radial glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-gold/5 blur-[120px]" />
      </div>

      <div ref={ref} className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 border border-gold/30 rounded-full text-sm text-gold tracking-widest uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          Get started today
        </motion.div>

        <div className="overflow-hidden mb-6">
          <motion.h2
            initial={{ y: 100, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-5xl sm:text-7xl font-serif font-black text-foreground leading-none"
          >
            Build something{" "}
            <span className="text-gradient-gold italic block sm:inline">
              unforgettable
            </span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-muted-foreground font-light text-lg max-w-lg mx-auto mb-12"
        >
          Every great product starts with an experience worth remembering. Start crafting yours today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#"
            className="group relative px-10 py-4 bg-gold text-primary-foreground font-medium tracking-widest text-sm uppercase overflow-hidden"
          >
            <span className="relative z-10">Start Building</span>
            <motion.div
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-foreground/10"
            />
          </a>
          <a
            href="#"
            className="px-10 py-4 border border-foreground/20 text-foreground font-medium tracking-widest text-sm uppercase hover:border-gold hover:text-gold transition-colors duration-300"
          >
            View Docs
          </a>
        </motion.div>

        {/* Decorative lines */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.2 }}
          style={{ originX: 0.5 }}
          className="mt-20 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        />
      </div>
    </section>
  );
}
