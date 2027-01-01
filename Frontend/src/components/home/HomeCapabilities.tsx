import {
  Check,
  Gauge,
  ListChecks,
  MessageSquareText,
} from "lucide-react";
import { s } from "../../styles/style";

const CAPABILITIES = [
  {
    icon: Gauge,
    title: "One health score per product",
    text: "See immediately which products are healthy, which need attention, and which are critical.",
    points: [
      "Rating and review volume at a glance",
      "Negative sentiment share against thresholds",
      "Consistent status labels across the catalogue",
    ],
  },
  {
    icon: MessageSquareText,
    title: "The story behind the score",
    text: "Every product detail explains the signal with the evidence behind it.",
    points: [
      "Sentiment breakdown across reviews",
      "Top complaint themes ranked by volume",
      "A highlighted review that captures the moment",
    ],
  },
  {
    icon: ListChecks,
    title: "A next step you can act on",
    text: "Turn analysis into work with an AI brief and a shared flag state.",
    points: [
      "AI summary grounded in recent reviews",
      "Recommended next step for the PM",
      "Flag products for follow-up in Lakebase",
    ],
  },
] as const;

export function HomeCapabilities() {
  return (
    <section className={s.home.section} aria-labelledby="home-capabilities-title">
      <div className={s.home.sectionHead}>
        <p className={s.home.sectionEyebrow}>Built for product managers</p>
        <h2 id="home-capabilities-title" className={s.home.sectionTitle}>
          Answers the questions you actually ask
        </h2>
        <p className={s.home.sectionSubtitle}>
          Skip the dashboard archaeology. BricksForge keeps the signal, the
          evidence, and the next action together.
        </p>
      </div>

      <div className={s.home.featureGrid}>
        {CAPABILITIES.map((capability) => {
          const Icon = capability.icon;

          return (
            <article key={capability.title} className={s.home.featureCard}>
              <span className={s.home.featureIcon}>
                <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className={s.home.featureTitle}>{capability.title}</h3>
              <p className={s.home.featureText}>{capability.text}</p>
              <ul className={s.home.featureList} role="list">
                {capability.points.map((point) => (
                  <li key={point} className={s.home.featureListItem}>
                    <Check className={s.home.featureCheck} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
