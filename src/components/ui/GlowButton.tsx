import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type BaseProps = {
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

type ButtonAsLink = BaseProps &
  ComponentPropsWithoutRef<typeof Link> & {
    href: string;
  };

type ButtonAsButton = BaseProps &
  ComponentPropsWithoutRef<"button"> & {
    href?: undefined;
  };

type GlowButtonProps = ButtonAsLink | ButtonAsButton;

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-heading text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-neo-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-neo-black";

const variants = {
  solid:
    "bg-gradient-to-r from-neo-blue via-neo-cyan to-neo-indigo text-neo-black btn-glow hover:brightness-110 hover:scale-[1.04] hover:shadow-[0_0_35px_rgba(34,211,238,0.55),0_0_80px_rgba(59,130,246,0.35)] active:scale-[0.98]",
  outline:
    "border border-white/15 text-foreground hover:scale-[1.03] hover:border-neo-cyan/60 hover:text-neo-cyan hover:bg-neo-cyan/5 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] active:scale-[0.98]",
};

const shine = (
  <span
    aria-hidden
    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
  />
);

export default function GlowButton({
  children,
  variant = "solid",
  className = "",
  href,
  ...props
}: GlowButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        {...(props as Omit<ComponentPropsWithoutRef<typeof Link>, "href">)}
      >
        {shine}
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ComponentPropsWithoutRef<"button">)}>
      {shine}
      {children}
    </button>
  );
}
