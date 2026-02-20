import { motion } from "framer-motion";

const items = [
  "Framer Motion", "Smooth Scroll", "Lenis", "Parallax", "Stagger", "Reveal",
  "Framer Motion", "Smooth Scroll", "Lenis", "Parallax", "Stagger", "Reveal",
];

export function Marquee() {
  return (
    <div className="relative py-10 overflow-hidden border-y border-border">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-6 mx-6 text-sm tracking-widest uppercase text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
