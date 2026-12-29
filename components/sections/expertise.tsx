import { BarChart3, Plane, Compass } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { FadeIn } from "@/components/fade-in";

const GROUPS = [
  {
    icon: BarChart3,
    title: "Build & maintain data",
    items: [
      "Pipelines and models (SQL, Python, PySpark, Microsoft Fabric)",
      "Data quality, governance and error detection",
      "Automated KPI dashboards (Power BI, DAX, Tableau)",
      "Data mining, cleaning and automation (R, Excel)",
    ],
  },
  {
    icon: Plane,
    title: "Explore & model",
    items: [
      "Demand forecasting and scenario models",
      "Regression, clustering and fare testing",
      "Statistical analysis and evaluation",
      "Network & commercial analytics",
    ],
  },
  {
    icon: Compass,
    title: "Aviation decisions",
    items: [
      "Network, fleet and schedule planning",
      "Revenue management and route profitability",
      "Safety (SMS, flight data monitoring) and OTP",
      "CORSIA and emissions analytics",
    ],
  },
];

export function Expertise() {
  return (
    <section id="expertise" className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Expertise"
          title="The whole data ecosystem, applied to aviation"
          description="I build the data, keep it trustworthy, model it, and turn it into decisions airline teams act on."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((group, i) => (
            <FadeIn key={group.title} delay={i * 0.08}>
              <div className="h-full rounded-lg border border-border bg-card p-6">
                <group.icon className="size-5 text-primary" />
                <h3 className="mt-4 font-serif text-lg font-medium">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
