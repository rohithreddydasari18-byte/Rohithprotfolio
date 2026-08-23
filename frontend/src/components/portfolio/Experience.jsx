import { Reveal, ChapterMark } from "./Reveal";
import { experience } from "@/data";

export const Experience = () => (
  <section
    id="experience"
    data-testid="experience-section"
    className="border-t border-border/60 py-24 md:py-32"
  >
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-12">
      <div className="md:col-span-3">
        <div className="md:sticky md:top-28">
          <Reveal>
            <ChapterMark number="03" label="Experience" />
            <h2 className="mt-6 font-display text-3xl font-medium tracking-tight md:text-4xl">
              The road
              <br />
              so far
            </h2>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              From freelance AI training to leading UK operations at an AI
              annotation startup.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="md:col-span-9">
        <div className="relative border-l border-border pl-8 md:pl-12">
          {experience.map((job, i) => (
            <Reveal key={job.role + job.company} delay={i * 0.08}>
              <article
                data-testid={`experience-item-${i}`}
                className={i < experience.length - 1 ? "pb-16" : ""}
              >
                <span
                  className={`absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full ${
                    job.current
                      ? "bg-primary shadow-[0_0_12px_2px_hsl(var(--primary)/0.5)]"
                      : "bg-muted-foreground/50"
                  }`}
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-medium md:text-2xl">
                    {job.role}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  {job.company} — {job.location}
                </p>
                <ul className="mt-5 space-y-3">
                  {job.points.map((point, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground md:text-base"
                    >
                      <span className="mt-2 h-px w-4 shrink-0 bg-primary/60" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
