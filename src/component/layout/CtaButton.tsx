import Link from "next/link";
import type { ReactNode } from "react";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function CtaButton({
  href,
  children,
  variant = "primary",
}: CtaButtonProps) {
  const sharedClassName =
    "inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80";

  const variantClassName =
    variant === "primary"
      ? "border border-white/40 bg-white/10 text-white hover:bg-white/20"
      : "bg-white text-sky-700 hover:bg-sky-50";

  return (
    <Link href={href} className={`${sharedClassName} ${variantClassName}`}>
      {children}
    </Link>
  );
}
