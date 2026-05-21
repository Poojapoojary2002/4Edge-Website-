"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";

type Item = {
  label: string;
  href: string;
  description?: string;
};

type MegaMenuProps = {
  label: string;
  href?: string;
  items: Item[];
  mobile?: boolean;
  onNavigate?: () => void;
};

export default function MegaMenu({
  label,
  href,
  items,
  mobile = false,
  onNavigate,
}: MegaMenuProps) {
  const [open, setOpen] = useState(false);

  if (mobile) {
    return (
      <details
        className="group rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3"
        onToggle={(event) => setOpen((event.target as HTMLDetailsElement).open)}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-base font-bold text-slate-950">
          <span>{label}</span>
          <ChevronRight size={16} className={open ? "rotate-90 text-slate-500" : "text-slate-500"} />
        </summary>
        <div className="mt-3 space-y-2 border-t border-slate-100 pt-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3 py-2 hover:bg-sky-50"
              onClick={onNavigate}
            >
              <span className="block text-base font-semibold text-slate-950">{item.label}</span>
            </Link>
          ))}
        </div>
      </details>
    );
  }

  return (
    <div className="group/nav-item relative">
      {href ? (
        <Link
          href={href}
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-base font-bold text-slate-950 transition-colors hover:bg-sky-50 hover:text-slate-950"
        >
          {label}
          <ChevronRight size={16} className="rotate-90 text-slate-950 transition-transform duration-200 group-hover/nav-item:rotate-270" />
        </Link>
      ) : (
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-base font-bold text-slate-950 transition-colors hover:bg-sky-50 hover:text-slate-950"
          aria-haspopup="menu"
        >
          {label}
          <ChevronRight size={16} className="rotate-90 text-slate-950 transition-transform duration-200 group-hover/nav-item:rotate-270" />
        </button>
      )}
      <div
        className="absolute left-0 top-full z-50 mt-1 w-80 translate-y-1 rounded-3xl border border-slate-200/80 bg-white/95 p-2 opacity-0 pointer-events-none transition-all duration-150 ease-in-out shadow-[0_20px_50px_rgba(15,23,42,0.12)] backdrop-blur group-hover/nav-item:opacity-100 group-hover/nav-item:pointer-events-auto group-hover/nav-item:translate-y-0"
      >
        <div className="space-y-1.5">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-2xl px-4 py-3 transition-colors hover:bg-[linear-gradient(135deg,rgba(29,155,232,0.08),rgba(139,92,246,0.08))]"
            >
              <span className="block text-base font-bold text-slate-950">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
