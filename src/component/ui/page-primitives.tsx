import type { ReactNode } from "react";
import IconPlaceholder from "@/src/component/ui/IconPlaceholder";

type ParagraphProps = {
  value: string;
  className?: string;
};

function hasHtml(value: string) {
  return /<\/?[a-z][\s\S]*>/i.test(value);
}

export function RichTextParagraph({ value, className = "" }: ParagraphProps) {
  if (hasHtml(value)) {
    return (
      <div
        className={className}
        // The content modules may provide trusted inline markup that needs to render verbatim.
        dangerouslySetInnerHTML={{ __html: value }}
      />
    );
  }

  return (
    <>
      {value.split(/\n{2,}/).map((paragraph, index) => (
        <p key={`${paragraph}-${index}`} className={className}>
          {paragraph}
        </p>
      ))}
    </>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-black uppercase tracking-[0.22em]",
        dark
          ? "bg-white/10 text-white"
          : "bg-[linear-gradient(135deg,rgba(29,155,232,0.10),rgba(139,92,246,0.08))] text-sky-700",
      ].join(" ")}
    >
      <span className={["h-2 w-2 rounded-full", dark ? "bg-emerald-300" : "bg-[linear-gradient(135deg,#3bb54a_0%,#8b5cf6_100%)]"].join(" ")} />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  dark = false,
  align = "left",
}: {
  eyebrow?: string;
  title?: string;
  children?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={["max-w-4xl", align === "center" ? "mx-auto text-center" : ""].join(" ")}>
      {eyebrow ? <Eyebrow dark={dark}>{eyebrow}</Eyebrow> : null}
      {title ? (
        <h2 className={["mt-5 text-balance text-3xl font-black tracking-[-0.06em] sm:text-4xl lg:text-5xl", dark ? "text-white" : "text-slate-950"].join(" ")}>
          {title}
        </h2>
      ) : null}
      {children ? (
        <div className={["mt-4 space-y-4 text-base leading-8", dark ? "text-white/80" : "text-slate-600"].join(" ")}>
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function Section({
  children,
  id,
  dark = false,
  className = "",
}: {
  children: ReactNode;
  id?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <section id={id} className={["px-4 py-16 sm:px-6 lg:px-8 lg:py-24", className].join(" ")}>
      <div
        className={[
          "mx-auto max-w-7xl",
          dark
            ? "rounded-4xl bg-[linear-gradient(180deg,#0f1a2a_0%,#25325d_52%,#15253c_100%)] p-8 shadow-[0_28px_70px_rgba(13,28,48,0.18)] sm:p-10"
            : "",
        ].join(" ")}
      >
        {children}
      </div>
    </section>
  );
}

export function SurfaceCard({
  children,
  tone = "default",
  className = "",
}: {
  children: ReactNode;
  tone?: "default" | "blue" | "green" | "purple" | "amber" | "dark";
  className?: string;
}) {
  const tones = {
    default:
      "border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(249,252,255,0.94)_100%)] text-slate-950",
    blue:
      "border border-slate-200/80 bg-[linear-gradient(180deg,rgba(223,241,255,0.90)_0%,rgba(255,255,255,0.96)_100%)] text-slate-950",
    green:
      "border border-slate-200/80 bg-[linear-gradient(180deg,rgba(227,247,229,0.86)_0%,rgba(255,255,255,0.96)_100%)] text-slate-950",
    purple:
      "border border-slate-200/80 bg-[linear-gradient(180deg,rgba(239,233,255,0.90)_0%,rgba(255,255,255,0.96)_100%)] text-slate-950",
    amber:
      "border border-slate-200/80 bg-[linear-gradient(180deg,rgba(255,243,226,0.88)_0%,rgba(255,255,255,0.96)_100%)] text-slate-950",
    dark: "border border-white/10 bg-white/8 text-white",
  };

  return (
    <article
      className={[
        "rounded-[1.75rem] p-6 shadow-[0_16px_36px_rgba(13,28,48,0.08)]",
        tones[tone],
        className,
      ].join(" ")}
    >
      {children}
    </article>
  );
}

export function BulletList({
  items,
  dark = false,
}: {
  items: string[];
  dark?: boolean;
}) {
  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className={["relative pl-5 text-base leading-7", dark ? "text-white/84" : "text-slate-600"].join(" ")}>
          <span className={["absolute left-0 top-3 h-2 w-2 rounded-full", dark ? "bg-emerald-300" : "bg-emerald-500"].join(" ")} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function PlaceholderPanel({
  title,
  description,
  fieldLabel,
  dark = false,
}: {
  title: string;
  description?: string;
  fieldLabel?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={[
        "rounded-[1.75rem] p-6 shadow-[0_16px_36px_rgba(13,28,48,0.10)]",
        dark
          ? "bg-[linear-gradient(180deg,#1699e0_0%,#8b5cf6_42%,#123654_100%)] text-white"
          : "border border-slate-200/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.98)_0%,rgba(231,244,255,0.96)_100%)] text-slate-950",
      ].join(" ")}
    >
      <div className={["flex h-full min-h-64 flex-col justify-between rounded-[1.3rem] border p-5", dark ? "border-white/10 bg-white/6" : "border-slate-200/70 bg-white/75"].join(" ")}>
        <div>
          <div className="flex items-center gap-3">
            <IconPlaceholder label={title} tone={dark ? "dark" : "blue"} />
            <div>
              <p className={["text-sm font-black uppercase tracking-[0.16em]", dark ? "text-white/70" : "text-sky-700"].join(" ")}>
                Visual Reference
              </p>
              <h3 className="mt-1 text-xl font-black tracking-[-0.04em]">{title}</h3>
            </div>
          </div>
          {description ? (
            <p className={["mt-5 max-w-md text-sm leading-7", dark ? "text-white/80" : "text-slate-600"].join(" ")}>
              {description}
            </p>
          ) : null}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <div className={["rounded-2xl p-4", dark ? "bg-white/10" : "bg-slate-100"].join(" ")}>
            <p className={["text-xs font-bold uppercase tracking-[0.16em]", dark ? "text-white/60" : "text-slate-500"].join(" ")}>Layout</p>
            <p className={["mt-2 text-sm leading-6", dark ? "text-white/86" : "text-slate-700"].join(" ")}>Responsive grid, layered cards, and reserved media space.</p>
          </div>
          <div className={["rounded-2xl p-4", dark ? "bg-white/10" : "bg-slate-100"].join(" ")}>
            <p className={["text-xs font-bold uppercase tracking-[0.16em]", dark ? "text-white/60" : "text-slate-500"].join(" ")}>Source Field</p>
            <p className={["mt-2 text-sm leading-6", dark ? "text-white/86" : "text-slate-700"].join(" ")}>{fieldLabel ?? "No image field provided"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FaqGrid({
  items,
}: {
  items: Array<{ question: string; answer: string }>;
}) {
  if (!items.length) {
    return null;
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {items.map((item, index) => (
        <SurfaceCard key={`${item.question}-${index}`} tone={index % 4 === 0 ? "blue" : index % 4 === 1 ? "green" : index % 4 === 2 ? "purple" : "amber"}>
          <h3 className="text-xl font-black tracking-[-0.03em] text-slate-950">{item.question || "FAQ"}</h3>
          {item.answer ? (
            <div className="mt-4 space-y-4 text-base leading-8 text-slate-600">
              <RichTextParagraph value={item.answer} className="text-base leading-8 text-slate-600" />
            </div>
          ) : null}
        </SurfaceCard>
      ))}
    </div>
  );
}
