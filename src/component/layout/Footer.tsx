"use client";

import Image from "next/image";
import Link from "next/link";
import { useRequestDemoContext } from "@/src/component/requestDemoModal/RequestDemoContext";
import {
  footerSections,
  primaryCtas,
  resolveLocalePath,
  socialLinks,
} from "@/src/config/site-navigation";

type FooterProps = {
  locale: string;
};

export default function Footer({ locale }: FooterProps) {
  const demo = useRequestDemoContext();
  return (
    <footer className="bg-[#0f1c2d] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_repeat(5,minmax(0,1fr))]">
          <div>
            <Link href={resolveLocalePath("/:locale", locale)} className="flex items-center gap-3">
              <span className="relative h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-white shadow-[0_14px_30px_rgba(255,255,255,0.08)]">
                <Image src="/logo.png" alt="4Edge logo" fill sizes="44px" className="object-contain" />
              </span>
              <span className="text-lg font-black tracking-[-0.03em] text-white">4Edge</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/68">
              Platform engineering, structured learning systems, and scalable
              training delivery for enterprise operations.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-xs font-black tracking-[0.14em] text-white transition-colors hover:bg-white/10"
                >
                  {link.label.slice(0, 2).toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-black uppercase tracking-[0.18em] text-white">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={resolveLocalePath(link.href, locale)}
                      className="text-sm leading-6 text-white/68 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.18em] text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-white/68">
              <li>hello@e4edge.com</li>
              <li>+1 (234) 567-890</li>
              <li>Mon-Fri 9:00-17:00</li>
              <li>123 Platform Way, Suite 100</li>
            </ul>
            <div className="mt-6 grid gap-3">
              <button
                type="button"
                onClick={() => demo.open()}
                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center text-sm font-bold text-white"
              >
                {primaryCtas.demo.label}
              </button>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-white">
                  Newsletter
                </span>
                <div className="flex rounded-2xl border border-white/10 bg-white/5 p-1">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-white/35"
                  />
                  <button
                    type="button"
                    className="rounded-xl bg-white px-3 py-2 text-sm font-bold text-slate-950"
                  >
                    Join
                  </button>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-white/52 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>{new Date().getFullYear()} 4Edge IT Solutions</p>
          <div className="flex flex-wrap gap-4">
            <Link href={resolveLocalePath("/:locale/company", locale)} className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href={resolveLocalePath("/:locale/company", locale)} className="hover:text-white">
              Terms
            </Link>
            <Link href={resolveLocalePath("/:locale/blog", locale)} className="hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
