import { Reveal, ChapterMark } from "./Reveal";
import { skills } from "@/data";

export const Skills = () => (
  <section
    id="skills"
    data-testid="skills-section"
    className="border-t border-border/60 py-24 md:py-32"
  >
    <div className="mx-auto max-w-6xl px-6">
      <Reveal>
        <ChapterMark number="04" label="Skills" />
        <h2 className="mt-6 max-w-xl font-display text-3xl font-medium tracking-tight md:text-4xl">
          A technical toolkit, built for{" "}
          <span className="text-primary">delivery</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.07}>
            <div
              data-testid={`skill-group-${i}`}
              className="group h-full rounded-xl border border-border bg-card/60 p-7 backdrop-blur-xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.3)]"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                {group.category}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-border px-3.5 py-1.5 text-xs text-muted-foreground transition-colors duration-300 hover:border-primary/60 hover:text-foreground md:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
