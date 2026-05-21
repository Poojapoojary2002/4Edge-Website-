import type { ReactNode } from "react";
import SiteShell from "@/src/component/layout/SiteShell";

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  return <SiteShell locale={locale}>{children}</SiteShell>;
}