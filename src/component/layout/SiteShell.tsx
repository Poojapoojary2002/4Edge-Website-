import type { ReactNode } from "react";
import Navbar from "./Navbar";
import FinalCTA from "./FinalCTA";
import Footer from "./Footer";

type SiteShellProps = {
  locale: string;
  children: ReactNode;
};

export default function SiteShell({ locale, children }: SiteShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(29,155,232,0.15),transparent_24%),radial-gradient(circle_at_top_right,rgba(59,181,74,0.10),transparent_18%),linear-gradient(180deg,#fbfdff_0%,#eef6ff_100%)] text-slate-950">
      <Navbar locale={locale} />
      <main>{children}</main>
      <FinalCTA locale={locale} />
      <Footer locale={locale} />
    </div>
  );
}