const items = [
  "AI Operations",
  "Model Evaluation",
  "Machine Learning",
  "Data Analytics",
  "Prompt Engineering",
  "Workforce Strategy",
  "Quality Assurance",
];

export const Marquee = () => (
  <div
    data-testid="editorial-marquee"
    className="relative overflow-hidden border-y border-border/60 py-5"
    aria-hidden="true"
  >
    <div className="animate-marquee flex w-max whitespace-nowrap">
      {[0, 1].map((dup) => (
        <div key={dup} className="flex items-center">
          {items.map((item) => (
            <span
              key={`${dup}-${item}`}
              className="mx-8 font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground/50"
            >
              {item}
              <span className="ml-16 text-primary/60">//</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
