interface SectionHeaderProps {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
}: SectionHeaderProps) {
  const isDark = theme === "dark";
  const alignClasses = align === "center" ? "mx-auto text-center" : "";

  return (
    <div id={id} title={title} className={`max-w-3xl ${alignClasses}`}>
      <p
        title={eyebrow}
        className={`eyebrow ${isDark ? "text-fba-gold" : "text-fba-bronze"}`}
      >
        {eyebrow}
      </p>
      <h2
        title={title}
        className={`font-display mt-3 text-[clamp(1.85rem,3.2vw,2.65rem)] font-normal leading-[1.14] tracking-[-0.02em] ${
          isDark ? "text-white" : "text-fba-text"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          title={description}
          className={`mt-4 text-base leading-relaxed ${
            isDark ? "text-fba-text-inverse-muted" : "text-fba-text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
