"use client";

import Button from "@/src/component/ui/Button";
import { useRequestDemoContext } from "@/src/component/requestDemoModal/RequestDemoContext";
import { primaryCtas } from "@/src/config/site-navigation";

type FinalCTAProps = {
  locale: string;
};

export default function FinalCTA({ locale }: FinalCTAProps) {
  const demo = useRequestDemoContext();
  return (
    <section data-locale={locale} className="px-4 pb-10 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-4xl bg-[linear-gradient(135deg,#1699e0_0%,#3bb54a_100%)] px-6 py-12 text-center text-white shadow-[0_28px_70px_rgba(13,28,48,0.16)] sm:px-10 sm:py-16">
        <p className="text-xs font-black uppercase tracking-[0.24em] text-white">Final CTA</p>
        <h2 className="mx-auto mt-4 max-w-4xl text-balance text-3xl font-black tracking-[-0.06em] sm:text-4xl lg:text-5xl">
          Ready to Build a Scalable Learning System with 4Edge?
        </h2>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white">
          Explore the right platform, service, or program path with a team that
          connects strategy, delivery, and measurable learning operations.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button onClick={() => demo.open()} variant="secondary" size="lg">
            {primaryCtas.demo.label}
          </Button>
          <Button onClick={() => demo.open("expert")} variant="ghost" size="lg">
            {primaryCtas.expert.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
