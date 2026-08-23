import { Reveal, ChapterMark } from "./Reveal";
import { about } from "@/data";

export const About = () => (
  <section id="about" data-testid="about-section" className="py-24 md:py-32">
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 md:grid-cols-12">
      <div className="md:col-span-4">
        <Reveal>
          <ChapterMark number="02" label="About" />
          <h2 className="mt-6 font-display text-3xl font-medium tracking-tight md:text-4xl">
            Where operations
            <br />
            meet <span className="text-primary">intelligence</span>
          </h2>
        </Reveal>
      </div>
      <div className="md:col-span-8">
        <Reveal delay={0.15}>
          <p className="max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg md:leading-loose">
            {about}
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-10 sm:grid-cols-3">
            {[
              ["05+", "Years across AI, ML & analytics"],
              ["02", "Degrees — B.Tech & MSc"],
              ["03", "Roles across UK & India"],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="font-display text-4xl font-light text-primary md:text-5xl">
                  {num}
                </div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
