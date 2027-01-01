import { Link } from "react-router-dom";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { cn } from "cn";
import { s } from "../../styles/style";
import { buttonVariants } from "../ui/button";
import { HomeSignalPreview } from "./HomeSignalPreview";

const HERO_POINTS = [
  "Enriched review signals",
  "AI-generated briefs",
  "Flag & track priorities",
];

export function HomeHero() {
  return (
    <section className={s.home.hero} aria-labelledby="home-hero-title">
      <div className={s.home.heroGrid}>
        <div className={s.home.heroCopy}>
          <p className={s.home.heroEyebrow}>
            <Sparkles className="size-3" aria-hidden="true" />
            Review intelligence for product teams
          </p>

          <h1 id="home-hero-title" className={s.home.heroTitle}>
            Turn customer reviews into{" "}
            <span className={s.home.heroAccent}>clear product decisions.</span>
          </h1>

          <p className={s.home.heroSubtitle}>
            BricksForge reads enriched reviews from Databricks, scores every
            product&apos;s health, surfaces the complaint themes behind it, and
            writes an AI brief on what to fix next.
          </p>

          <div className={s.home.heroActions}>
            <Link
              to="/products"
              className={cn(buttonVariants({ size: "lg" }), s.home.primaryCta)}
            >
              Explore products
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href="#how-it-works"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), s.home.secondaryCta)}
            >
              See how it works
            </a>
          </div>

          <ul className={s.home.heroPoints} role="list">
            {HERO_POINTS.map((point) => (
              <li key={point} className={s.home.heroPoint}>
                <Check className={s.home.heroPointIcon} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <HomeSignalPreview />
      </div>
    </section>
  );
}
