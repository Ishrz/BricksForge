import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";
import { s } from "../../styles/style";
import { buttonVariants } from "../ui/button";

export function HomeCta() {
  return (
    <section className={s.home.cta} aria-labelledby="home-cta-title">
      <span className={s.home.ctaGlow} aria-hidden="true" />
      <div className={s.home.ctaInner}>
        <div className={s.home.ctaCopy}>
          <h2 id="home-cta-title" className={s.home.ctaTitle}>
            See where to look first
          </h2>
          <p className={s.home.ctaText}>
            Open the product dashboard to browse health signals, filter by
            status, and dive into the full review breakdown for any SKU.
          </p>
        </div>
        <Link
          to="/products"
          className={cn(buttonVariants({ size: "lg" }), s.home.primaryCta)}
        >
          Open product dashboard
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
