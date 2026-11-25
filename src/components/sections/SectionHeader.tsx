interface SectionHeaderProps {
 eyebrow: string;
 title: string;
 description?: string;
 theme?:"light"|"dark";
 align?:"left"|"center";
}

export function SectionHeader({
 eyebrow,
 title,
 description,
 theme ="light",
 align ="left",
}: SectionHeaderProps) {
 const isDark = theme ==="dark";
 const alignClasses = align ==="center"?"mx-auto text-center":"";

 return (
 <div className={`max-w-3xl ${alignClasses}`}>
 <p className={`eyebrow ${isDark ?"text-fba-gold":"text-fba-bronze"}`}>
 {eyebrow}
 </p>
 <h2
 className={`font-display mt-3 text-[clamp(1.75rem,3vw,2.25rem)] font-bold leading-[1.18] tracking-tight ${
 isDark ?"text-white":"text-fba-text"
 }`}
 >
 {title}
 </h2>
 {description ? (
 <p
 className={`mt-4 text-base leading-relaxed ${
 isDark ?"text-fba-text-inverse-muted":"text-fba-text-muted"
 }`}
 >
 {description}
 </p>
 ) : null}
 </div>
 );
}
