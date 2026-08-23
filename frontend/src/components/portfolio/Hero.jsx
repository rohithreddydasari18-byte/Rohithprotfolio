import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, MapPin, Linkedin, Github, Instagram } from "lucide-react";
import { profile } from "@/data";
import { scrollToSection } from "@/lib/scroll";
import { ChapterMark } from "./Reveal";

const MaskedLine = ({ children, delay, className = "" }) => (
  <span className={`block overflow-hidden ${className}`}>
    <motion.span
      className="block"
      initial={{ y: "110%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  </span>
);

export const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section
      id="home"
      ref={ref}
      data-testid="hero-section"
      className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32"
    >
      <div className="hero-grid-bg absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-primary/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 md:grid-cols-12 md:gap-10">
        <motion.div style={{ y: textY }} className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <ChapterMark number="01" label="Introduction" />
          </motion.div>

          <h1
            data-testid="hero-name"
            className="mt-8 font-display text-5xl font-light leading-[1.02] tracking-tighter sm:text-6xl lg:text-7xl"
          >
            <MaskedLine delay={0.25}>Dasari Rohith</MaskedLine>
            <MaskedLine delay={0.38}>
              Reddy<span className="text-primary">.</span>
            </MaskedLine>
          </h1>

          <div
            data-testid="hero-headline"
            className="mt-7 max-w-xl font-mono text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            <MaskedLine delay={0.55}>
              AI &amp; Data Analytics Professional <span className="text-primary">|</span> UK
              Operations Leader
            </MaskedLine>
            <MaskedLine delay={0.68}>
              <span className="text-primary">|</span> ML &amp; Model Evaluation
            </MaskedLine>
          </div>

          <motion.p
            data-testid="hero-intro"
            className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
          >
            {profile.intro}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
          >
            <button
              data-testid="hero-contact-button"
              onClick={() => scrollToSection("contact")}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
            >
              Contact Me
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
            <a
              data-testid="hero-linkedin-button"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-medium text-foreground transition-all duration-300 hover:border-primary hover:text-primary"
            >
              View LinkedIn
              <Linkedin size={16} className="transition-transform duration-300 group-hover:scale-110" />
            </a>
          </motion.div>

          <motion.div
            data-testid="hero-location"
            className="mt-10 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.15 }}
          >
            <MapPin size={13} className="text-primary" />
            {profile.location}
          </motion.div>
        </motion.div>

        <div className="md:col-span-5">
          <motion.div
            style={{ y: imgY }}
            className="relative mx-auto max-w-sm md:max-w-none"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="pointer-events-none absolute -inset-10 rounded-full bg-primary/20 blur-[100px]"
              aria-hidden="true"
            />
            <div className="relative border border-border bg-card p-3">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  data-testid="hero-headshot"
                  src="/headshot.png"
                  alt="Dasari Rohith Reddy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center justify-between px-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                <span>London, UK</span>
                <span className="text-primary">EST. 2021</span>
              </div>
            </div>
            <div
              className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-full w-full border border-primary/40"
              aria-hidden="true"
            />
            <div className="mt-6 flex items-center justify-center gap-5 md:justify-end">
              <a
                data-testid="hero-social-linkedin"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
              >
                <Linkedin size={18} />
              </a>
              <a
                data-testid="hero-social-github"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
              >
                <Github size={18} />
              </a>
              <a
                data-testid="hero-social-instagram"
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary"
              >
                <Instagram size={18} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
