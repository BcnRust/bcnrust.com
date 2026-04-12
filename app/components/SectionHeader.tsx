import type { ReactNode } from "react";

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  dark?: boolean;
};

export default function SectionHeader({
  index,
  label,
  title,
  description,
  action,
  dark = false,
}: Props) {
  const muteText = dark ? "text-white/40" : "text-ink/40";
  const rule = dark ? "bg-white/10" : "bg-ink/10";
  const body = dark ? "text-white/50" : "text-muted";
  const headline = dark ? "text-cream" : "text-ink";

  return (
    <div className="mb-16 md:mb-20">
      {/* Title row */}
      <div className="grid md:grid-cols-[1fr_auto] gap-8 md:gap-16 items-end">
        <h2
          className={`font-syne font-black tracking-tight leading-[0.9] ${headline}`}
          style={{ fontSize: "clamp(2.5rem, 5.5vw, 5.25rem)" }}
        >
          {title}
        </h2>

        <div className="flex flex-col gap-6 md:items-end">
          {description && (
            <p
              className={`font-mono text-[0.6rem] leading-loose tracking-wide max-w-xs ${body}`}
            >
              {description}
            </p>
          )}
          {action}
        </div>
      </div>
    </div>
  );
}
