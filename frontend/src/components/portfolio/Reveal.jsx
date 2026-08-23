import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const ChapterMark = ({ number, label }) => (
  <div className="flex items-center gap-4">
    <span className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-primary">
      {number}
    </span>
    <span className="h-px w-10 bg-primary/60" />
    <span className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-muted-foreground">
      {label}
    </span>
  </div>
);
