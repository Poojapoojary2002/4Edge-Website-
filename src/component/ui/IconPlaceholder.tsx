type IconPlaceholderProps = {
  label: string;
  tone?: "blue" | "green" | "purple" | "amber" | "dark";
  size?: "sm" | "md";
};

const toneClasses = {
  blue: "bg-[linear-gradient(135deg,rgba(29,155,232,0.14),rgba(255,255,255,0.92))] text-sky-700",
  green: "bg-[linear-gradient(135deg,rgba(59,181,74,0.16),rgba(255,255,255,0.92))] text-emerald-700",
  purple: "bg-[linear-gradient(135deg,rgba(139,92,246,0.16),rgba(255,255,255,0.92))] text-violet-700",
  amber: "bg-[linear-gradient(135deg,rgba(245,158,11,0.18),rgba(255,255,255,0.92))] text-amber-700",
  dark: "bg-white/10 text-white",
};

const sizeClasses = {
  sm: "h-11 w-11 text-[11px]",
  md: "h-12 w-12 text-xs",
};

export default function IconPlaceholder({
  label,
  tone = "blue",
  size = "md",
}: IconPlaceholderProps) {
  const shorthand = label
    .split(/[\s/-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <span
      aria-hidden="true"
      className={[
        "inline-flex items-center justify-center rounded-2xl font-black tracking-[0.18em]",
        toneClasses[tone],
        sizeClasses[size],
      ].join(" ")}
    >
      {shorthand || "4E"}
    </span>
  );
}
