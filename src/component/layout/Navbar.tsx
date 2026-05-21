"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import MegaMenu from "@/src/component/ui/MegaMenu";
import Button from "@/src/component/ui/Button";
import { useRequestDemoContext } from "@/src/component/requestDemoModal/RequestDemoContext";
import { navItems, primaryCtas, resolveLocalePath } from "@/src/config/site-navigation";

type NavbarProps = {
  locale: string;
};

export default function Navbar({ locale }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const demo = useRequestDemoContext();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/88 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 pl-2 pr-4 sm:px-6 lg:px-8">
        <Link href={resolveLocalePath("/:locale", locale)} className="flex h-full items-center gap-2" aria-label="4Edge homepage">
          <Image src="/logo.png" alt="4Edge logo" width={180} height={72} className="h-full w-auto object-contain py-1" priority />
          {/* <span className="text-lg font-black tracking-[-0.03em] text-slate-950">4Edge</span> */}
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) =>
            item.children?.length ? (
              <MegaMenu
                key={item.label}
                label={item.label}
                href={item.href ? resolveLocalePath(item.href, locale) : undefined}
                items={item.children.map((child) => ({
                  label: child.label,
                  href: resolveLocalePath(child.href, locale),
                }))}
              />
            ) : (
              item.href ? (
                <Link
                  key={item.href}
                  href={resolveLocalePath(item.href, locale)}
                  className="rounded-xl px-3 py-2 text-base font-bold text-slate-950 transition-colors hover:bg-sky-50 hover:text-slate-950"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  className="rounded-xl px-3 py-2 text-base font-bold text-slate-950 transition-colors hover:bg-sky-50 hover:text-slate-950"
                >
                  {item.label}
                </button>
              )
            ),
          )}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button onClick={() => demo.open("expert")} variant="secondary">
            {primaryCtas.expert.label}
          </Button>
          <Button onClick={() => demo.open()}>
            {primaryCtas.demo.label}
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-950 lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((value) => !value)}
        >
          <span className="relative block h-4 w-5">
            <span className={["absolute left-0 top-0 h-0.5 w-5 rounded-full transition-transform", mobileOpen ? "translate-y-1.75 rotate-45 bg-slate-950" : "bg-slate-950"].join(" ")} />
            <span className={["absolute left-0 top-1.75 h-0.5 w-5 rounded-full transition-opacity", mobileOpen ? "opacity-0 bg-slate-950" : "bg-slate-950"].join(" ")} />
            <span className={["absolute left-0 top-3 h-0.5 w-5 rounded-full transition-transform", mobileOpen ? "-translate-y-1.75 -rotate-45 bg-slate-950" : "bg-slate-950"].join(" ")} />
          </span>
        </button>
      </div>

      {mobileOpen ? (
        <div id="mobile-navigation" className="border-t border-slate-200 bg-white/95 px-4 py-4 shadow-[0_20px_40px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
          <nav className="mx-auto max-w-7xl space-y-3" aria-label="Mobile navigation">
            {navItems.map((item) =>
              item.children?.length ? (
                <MegaMenu
                  key={item.label}
                  label={item.label}
                  href={item.href ? resolveLocalePath(item.href, locale) : undefined}
                  items={item.children.map((child) => ({
                    label: child.label,
                    href: resolveLocalePath(child.href, locale),
                  }))}
                  mobile
                  onNavigate={() => setMobileOpen(false)}
                />
              ) : (
                item.href ? (
                  <Link
                    key={item.href}
                    href={resolveLocalePath(item.href, locale)}
                    className="block rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-base font-bold text-slate-950"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    className="block w-full rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-left text-base font-bold text-slate-950"
                  >
                    {item.label}
                  </button>
                )
              ),
            )}
            <div className="grid gap-3 pt-2">
              <Button onClick={() => { demo.open(); setMobileOpen(false); }} className="w-full" size="lg">
                {primaryCtas.demo.label}
              </Button>
              <Button onClick={() => { demo.open("expert"); setMobileOpen(false); }} variant="secondary" className="w-full" size="lg">
                {primaryCtas.expert.label}
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
