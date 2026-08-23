import { Reveal, ChapterMark } from "./Reveal";
import { project } from "@/data";

export const Projects = () => (
  <section
    id="projects"
    data-testid="projects-section"
    className="border-t border-border/60 py-24 md:py-32"
  >
    <div className="mx-auto max-w-6xl px-6">
      <Reveal>
        <ChapterMark number="06" label="Projects" />
        <h2 className="mt-6 font-display text-3xl font-medium tracking-tight md:text-4xl">
          Selected academic work
        </h2>
      </Reveal>

      <Reveal delay={0.15}>
        <div
          data-testid="project-card"
          className="relative mt-14 overflow-hidden rounded-xl border border-border"
        >
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1758073519996-6d3c63b4922c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMGRhdGElMjB2aXN1YWxpemF0aW9uJTIwdGVjaG5vbG9neSUyMGRhcmt8ZW58MHx8fHwxNzg3NDk3MjQ3fDA&ixlib=rb-4.1.0&q=85)",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-1 gap-10 bg-background/60 p-8 backdrop-blur-sm md:grid-cols-12 md:p-12">
            <div className="md:col-span-4">
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
                {project.period}
              </span>
              <h3 className="mt-3 font-display text-2xl font-medium leading-snug">
                {project.title}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
                {project.org}
              </p>
            </div>
            <ul className="space-y-4 md:col-span-8">
              {project.points.map((point, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm leading-relaxed text-muted-foreground md:text-base"
                >
                  <span className="mt-2 h-px w-4 shrink-0 bg-primary/60" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
