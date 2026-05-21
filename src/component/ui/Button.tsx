import Link from "next/link";
import type { MouseEventHandler } from "react";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizeClasses = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-5 text-sm sm:text-[15px]",
  lg: "min-h-12 px-6 text-sm sm:text-base",
};

const variantClasses = {
  primary:
    "bg-[linear-gradient(135deg,#1699e0_0%,#3bb54a_100%)] text-white shadow-[0_16px_30px_rgba(29,155,232,0.22)] hover:-translate-y-0.5 hover:shadow-[0_20px_36px_rgba(29,155,232,0.28)]",
  secondary:
    "border border-slate-200 bg-white/90 text-slate-950 shadow-[0_10px_24px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 hover:border-sky-200 hover:bg-white",
  ghost:
    "border border-white/20 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/15",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  const classNames = [
    "inline-flex items-center justify-center rounded-2xl font-extrabold tracking-[-0.01em] transition-all duration-200",
    sizeClasses[size],
    variantClasses[variant],
    className,
  ].join(" ");

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classNames}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classNames}>
      {children}
    </button>
  );
}
