import { SectionHeader } from "@/components/section-header";
import { FadeIn } from "@/components/fade-in";

const POINTS = [
  {
    title: "One person for the whole data chain",
    text: "Pipelines, data quality, models and dashboards.",
  },
  {
    title: "Airline context",
    text: "The analysis answers the question the business is actually asking.",
  },
  {
    title: "Measurable results",
    text: "Scheduling efficiency up 15% and reporting time down 40%.",
  },
];

export function WhyWorkWithMe() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <FadeIn className="space-y-4 text-pretty">
          <SectionHeader eyebrow="Why work with me" title="A decision is only as good as the data under it" />
          <p className="text-lg text-foreground/90">
            I started in aviation as a data intern at Astral Aviation. The
            Excel error check I built there cut data inaccuracies by half, and
            it taught me the rule I still work by.
          </p>
          <p className="text-muted-foreground">
            Since then I&apos;ve followed the data across the airline, from
            cargo, safety and CORSIA reporting to network planning and revenue
            management at Jambojet, where I now work with 10M+ records a year.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            What a team gets
          </p>
          <ul className="space-y-4">
            {POINTS.map((p) => (
              <li key={p.title} className="rounded-lg border border-border bg-card p-5">
                <p className="font-medium">{p.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
