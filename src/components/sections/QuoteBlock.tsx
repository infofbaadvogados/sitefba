interface QuoteBlockProps {
  id?: string;
  eyebrow: string;
  text: string;
  attribution: string;
}

export function QuoteBlock({
  id = "bloco-citacao",
  eyebrow,
  text,
  attribution,
}: QuoteBlockProps) {
  return (
    <div
      id={id}
      title={`Citação institucional — ${eyebrow}`}
      className="border-l-2 border-fba-gold bg-fba-bordo px-7 py-10 sm:px-12 sm:py-14"
    >
      <p title={eyebrow} className="eyebrow text-fba-gold">
        {eyebrow}
      </p>
      <blockquote
        title="Texto da citação"
        className="font-display mt-5 text-[clamp(1.375rem,2.5vw,1.875rem)] italic leading-[1.38] text-white"
      >
        “{text}”
      </blockquote>
      <div
        title="Separador decorativo da citação"
        className="mt-7 h-0.5 w-10 bg-fba-gold"
        aria-hidden="true"
      />
      <p title="Autoria da citação" className="mt-4 text-sm text-fba-text-inverse-muted">
        {attribution}
      </p>
    </div>
  );
}
