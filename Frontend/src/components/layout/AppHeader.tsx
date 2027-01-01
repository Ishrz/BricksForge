import { NavLink, Link } from "react-router-dom";
import { Radar } from "lucide-react";
import { cn } from "cn";
import { s } from "../../styles/style";

export function AppHeader() {
  return (
    <>
      <Link to="/" className={s.appHeader.brandLink} aria-label="BricksForge home">
        <span className={s.appHeader.logo}>
          <Radar className={s.icon.md} strokeWidth={2.25} aria-hidden="true" />
        </span>
        <span className="flex min-w-0 flex-col gap-0.5">
          <span className={s.appHeader.brandTitle}>BricksForge</span>
          <span className={s.appHeader.brandSubtitle}>
            Review intelligence
          </span>
        </span>
      </Link>

      <nav className={s.appHeader.nav} aria-label="Primary">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            cn(s.appHeader.navLink, isActive && s.appHeader.navLinkActive)
          }
        >
          Overview
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) =>
            cn(s.appHeader.navLink, isActive && s.appHeader.navLinkActive)
          }
        >
          Products
        </NavLink>
      </nav>
    </>
  );
}
