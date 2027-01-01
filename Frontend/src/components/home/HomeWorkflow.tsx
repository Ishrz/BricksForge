import { BarChart3, Database, Flag, Sparkles } from "lucide-react";
import { s } from "../../styles/style";

const STEPS = [
  {
    number: "01",
    icon: Database,
    title: "Enrich reviews",
    text: "Customer reviews land in the Databricks lakehouse and are enriched with sentiment and complaint categories.",
    tag: "Databricks pipeline",
  },
  {
    number: "02",
    icon: BarChart3,
    title: "Score product health",
    text: "Ratings, review volume, and negative-sentiment share roll up into a clear health status for every SKU.",
    tag: "Health rules",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Generate an AI brief",
    text: "Databricks ai_gen() summarises the strongest signals and suggests the next step for the product team.",
    tag: "AI summary",
  },
  {
    number: "04",
    icon: Flag,
    title: "Flag and act",
    text: "Save the products worth investigating in Lakebase so the team can pick up priorities on any device.",
    tag: "Lakebase flags",
  },
] as const;

export function HomeWorkflow() {
  return (
    <section
      id="how-it-works"
      className={s.home.section}
      aria-labelledby="home-workflow-title"
    >
      <div className={s.home.sectionHead}>
        <p className={s.home.sectionEyebrow}>How it works</p>
        <h2 id="home-workflow-title" className={s.home.sectionTitle}>
          From raw feedback to a prioritized plan
        </h2>
        <p className={s.home.sectionSubtitle}>
          A four-step loop keeps product health current as new reviews arrive —
          no spreadsheets, no manual tagging.
        </p>
      </div>

      <ol className={s.home.stepGrid} role="list">
        {STEPS.map((step) => {
          const Icon = step.icon;

          return (
            <li key={step.number} className={s.home.stepCard}>
              <div className={s.home.stepTop}>
                <span className={s.home.stepIcon}>
                  <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className={s.home.stepNumber}>{step.number}</span>
              </div>
              <h3 className={s.home.stepTitle}>{step.title}</h3>
              <p className={s.home.stepText}>{step.text}</p>
              <span className={s.home.stepTag}>{step.tag}</span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
