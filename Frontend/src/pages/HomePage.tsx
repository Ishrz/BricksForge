import { AppFooter } from "../components/layout/AppFooter";
import { AppHeader } from "../components/layout/AppHeader";
import { AppShell } from "../components/layout/AppShell";
import { s } from "../styles/style";
import { HomeCapabilities } from "../components/home/HomeCapabilities";
import { HomeCta } from "../components/home/HomeCta";
import { HomeHero } from "../components/home/HomeHero";
import { HomeWorkflow } from "../components/home/HomeWorkflow";

export function HomePage() {
  return (
    <AppShell header={<AppHeader />} footer={<AppFooter />}>
      <div className={s.home.root}>
        <HomeHero />
        <HomeWorkflow />
        <HomeCapabilities />
        <HomeCta />
      </div>
    </AppShell>
  );
}
