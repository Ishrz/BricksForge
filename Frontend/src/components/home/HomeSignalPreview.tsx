import { Link } from "react-router-dom";
import { AlertCircle, ArrowUpRight, Star } from "lucide-react";
import { HEALTH_ORDER } from "../../lib/productFilters";
import type { ProductSummary } from "../../lib/api";
import { useProductsList } from "../../hooks/useProductsList";
import { formatRating, s } from "../../styles/style";
import { HealthBadge } from "../products/HealthBadge";
import { Skeleton } from "../ui/skeleton";

function priorityProducts(products: ProductSummary[]): ProductSummary[] {
  return [...products]
    .sort(
      (a, b) =>
        HEALTH_ORDER[a.health.status] - HEALTH_ORDER[b.health.status] ||
        (a.metrics.avgRating ?? 99) - (b.metrics.avgRating ?? 99),
    )
    .slice(0, 3);
}

export function HomeSignalPreview() {
  const { products, loading, error } = useProductsList();
  const topProducts = priorityProducts(products);

  return (
    <aside className={s.home.preview} aria-label="Priority products preview">
      <span className={s.home.previewGlow} aria-hidden="true" />

      <div className={s.home.previewHead}>
        <div className={s.home.previewTitleWrap}>
          <p className={s.home.previewTitle}>Priority queue</p>
          <p className={s.home.previewSubtitle}>
            Products that need attention first
          </p>
        </div>
        <span className={s.home.previewLive}>
          <span className={s.home.previewLiveDot}>
            <span className={s.home.previewLiveDotAfter} aria-hidden="true" />
          </span>
          Live
        </span>
      </div>

      {loading ? (
        <div className={s.home.previewList} aria-hidden="true">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className={s.home.previewSkeletonRow}>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-4 w-36" />
              </div>
              <div className="flex flex-col items-end gap-2">
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-3 w-14" />
              </div>
            </div>
          ))}
          <span className="sr-only" role="status">
            Loading priority products…
          </span>
        </div>
      ) : error ? (
        <div className={s.home.previewFallback} role="status">
          <span className="flex size-8 items-center justify-center rounded-md bg-danger-surface text-danger ring-1 ring-inset ring-danger/20">
            <AlertCircle className="size-4" aria-hidden="true" />
          </span>
          <p className={s.home.previewFallbackTitle}>
            Live snapshot unavailable
          </p>
          <p className={s.home.previewFallbackText}>
            The product feed could not be reached right now. Open the dashboard
            to retry once the workspace connection is back.
          </p>
        </div>
      ) : topProducts.length === 0 ? (
        <div className={s.home.previewFallback}>
          <p className={s.home.previewFallbackTitle}>No products yet</p>
          <p className={s.home.previewFallbackText}>
            Once the enrich pipeline lands review data, priority products will
            appear here.
          </p>
        </div>
      ) : (
        <ul className={s.home.previewList} role="list">
          {topProducts.map((product) => (
            <li key={product.productId}>
              <Link
                to={`/products/${product.productId}`}
                className={s.home.previewRow}
              >
                <span className={s.home.previewRowMain}>
                  <span className={s.home.previewRowCategory}>
                    {product.category}
                  </span>
                  <span className={s.home.previewRowName}>
                    {product.name}
                  </span>
                </span>

                <span className={s.home.previewRowMeta}>
                  <HealthBadge
                    status={product.health.status}
                    label={product.health.label}
                  />
                  <span className={s.home.previewRowRating}>
                    <Star
                      className="size-3 fill-warning text-warning"
                      aria-hidden="true"
                    />
                    {formatRating(product.metrics.avgRating)}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <div className={s.home.previewFooter}>
        <span className={s.home.previewFooterText}>
          Ranked by health severity and rating
        </span>
        <Link to="/products" className={s.home.previewFooterLink}>
          View all products
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
