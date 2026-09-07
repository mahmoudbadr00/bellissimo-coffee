"use client";

import { cn } from "@/lib/utils";
import { Reveal, RevealLines } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "start" | "center";
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2";
  children?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "start",
  className,
  titleClassName,
  as = "h2",
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <Reveal as="span" className="eyebrow" y={12}>
          {eyebrow}
        </Reveal>
      )}
      <RevealLines
        as={as}
        text={title}
        className={cn(
          "font-display text-balance text-[clamp(2.4rem,5.2vw,5.4rem)] leading-[1.02] tracking-[-0.02em] text-ink rtl:leading-[1.3] rtl:tracking-normal",
          titleClassName,
        )}
      />
      {body && (
        <Reveal
          as="p"
          delay={0.15}
          className={cn(
            "max-w-xl text-pretty text-[1.05rem] leading-relaxed text-muted rtl:text-[1.15rem]",
            align === "center" && "mx-auto",
          )}
        >
          {body}
        </Reveal>
      )}
      {children}
    </div>
  );
}
