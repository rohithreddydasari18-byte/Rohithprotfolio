import { GraduationCap } from "lucide-react";
import { Reveal, ChapterMark } from "./Reveal";
import { education } from "@/data";

export const Education = () => (
  <section
    id="education"
    data-testid="education-section"
    className="border-t border-border/60 py-24 md:py-32"
  >
    <div className="mx-auto max-w-6xl px-6">
      <Reveal>
        <ChapterMark number="05" label="Education" />
        <h2 className="mt-6 font-display text-3xl font-medium tracking-tight md:text-4xl">
          Academic foundation
        </h2>
      </Reveal>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        {education.map((edu, i) => (
          <Reveal key={edu.degree} delay={i * 0.1}>
            <div
              data-testid={`education-card-${i}`}
              className="group flex h-full gap-5 rounded-xl border border-border bg-card/60 p-7 transition-all duration-300 hover:border-primary/50"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary/10">
                <GraduationCap size={20} />
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
                  {edu.period}
                </span>
                <h3 className="mt-2 font-display text-lg font-medium leading-snug md:text-xl">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {edu.school} — {edu.location}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
