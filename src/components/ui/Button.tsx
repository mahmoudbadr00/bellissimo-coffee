"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useMagnetic } from "@/hooks/useMagnetic";

type Variant = "primary" | "outline" | "outlineLight" | "ghost" | "cream";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 rounded-full font-body font-semibold transition-[background-color,color,border-color,box-shadow] duration-500 ease-out-expo select-none whitespace-nowrap rtl:tracking-normal";

const variants: Record<Variant, string> = {
  primary:
    "bg-amber text-night hover:bg-amber-2 shadow-[0_10px_30px_-10px_var(--glow)] hover:shadow-[0_18px_40px_-10px_var(--glow)]",
  cream: "bg-cream text-night hover:bg-white",
  outline:
    "border border-line-strong text-ink hover:border-amber hover:text-amber bg-transparent",
  outlineLight:
    "border border-white/25 text-cream hover:border-amber hover:text-amber bg-transparent",
  ghost: "text-ink hover:text-amber bg-transparent",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-5 text-[0.7rem] uppercase tracking-[0.18em] rtl:text-[0.88rem]",
  md: "h-12 px-7 text-[0.76rem] uppercase tracking-[0.18em] rtl:text-[0.95rem]",
  lg: "h-14 px-9 text-[0.8rem] uppercase tracking-[0.2em] rtl:text-[1rem]",
};

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
  magnetic?: boolean;
  onClick?: ComponentProps<"button">["onClick"];
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className,
  children,
  icon,
  magnetic = true,
  onClick,
  type = "button",
  disabled,
  ariaLabel,
}: ButtonProps) {
  const { attach, x, y, onPointerMove, onPointerLeave } = useMagnetic(magnetic ? 0.3 : 0);
  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    disabled && "opacity-50 pointer-events-none",
    className,
  );

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="relative z-10 transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-1 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-1">
          {icon}
        </span>
      )}
    </>
  );

  const motionProps = {
    style: { x, y },
    onPointerMove,
    onPointerLeave,
    whileTap: { scale: 0.97 },
  };

  if (href) {
    if (external) {
      return (
        <motion.a
          ref={(el) => attach(el)}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          aria-label={ariaLabel}
          {...motionProps}
        >
          {inner}
        </motion.a>
      );
    }
    return (
      <motion.div
        ref={(el) => attach(el)}
        className="inline-flex"
        {...motionProps}
      >
        <Link
          href={href}
          className={classes}
          aria-label={ariaLabel}
          onClick={onClick as ComponentProps<typeof Link>["onClick"]}
        >
          {inner}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      ref={(el) => attach(el)}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      {...motionProps}
    >
      {inner}
    </motion.button>
  );
}
