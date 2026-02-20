import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";

const words = ["Motion.", "Elegance.", "Presence."];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };

  const item = {
    hidden: { opacity: 0, y: 60, skewY: 3 },
    show: { opacity: 1, y: 0, skewY: 0, transition: { duration: 1, ease: "easeOut" as const } },
  };

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax BG */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <img src={heroBg} alt="Hero background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/60" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-2 border border-gold/30 rounded-full text-sm text-gold tracking-widest uppercase"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          Crafted with Framer Motion & Lenis
        </motion.div>

        {/* Headline */}
        <motion.div variants={container} initial="hidden" animate="show" className="overflow-hidden">
          {["Design Beyond", "the Ordinary"].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.h1
                variants={item}
                className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-serif font-black leading-none tracking-tight text-foreground"
              >
                {i === 0 ? line : (
                  <>
                    the{" "}
                    <span className="text-gradient-gold italic">Ordinary</span>
                  </>
                )}
              </motion.h1>
            </div>
          ))}
        </motion.div>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-lg mx-auto leading-relaxed font-light"
        >
          Buttery-smooth scrolling meets fluid animations. An experience that moves with intention.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 flex items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#features"
            className="px-8 py-4 bg-gold text-primary-foreground font-medium tracking-wide text-sm uppercase hover:opacity-90 transition-opacity"
          >
            Explore
          </a>
          <a
            href="#about"
            className="px-8 py-4 border border-foreground/20 text-foreground font-medium tracking-wide text-sm uppercase hover:border-gold hover:text-gold transition-colors"
          >
            Learn More
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
