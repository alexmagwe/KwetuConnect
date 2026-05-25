import type { ReactNode } from "react";
import { Reveal } from "./reveal";

type SectionHeaderProps = {
  eyebrow?: ReactNode;
  headline: ReactNode;
  sub?: ReactNode;
  align?: "left" | "center";
};

export function SectionHeader({
  eyebrow,
  headline,
  sub,
  align = "left",
}: SectionHeaderProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={"max-w-3xl " + alignCls}>
      {eyebrow && (
        <Reveal>
          <div
            className={
              "eyebrow mb-5 flex items-center gap-2 " +
              (align === "center" ? "justify-center" : "")
            }
          >
            <span className="dot" />
            <span>{eyebrow}</span>
          </div>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2 className="font-serif text-[40px] md:text-[58px] leading-[1.02] tracking-[-0.015em]">
          {headline}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={160}>
          <p className="mt-5 text-[16.5px] md:text-[18px] text-white/65 max-w-2xl leading-[1.55]">
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
