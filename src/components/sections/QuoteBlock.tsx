interface QuoteBlockProps {
 eyebrow: string;
 text: string;
 attribution: string;
}

export function QuoteBlock({ eyebrow, text, attribution }: QuoteBlockProps) {
 return (
 <div className="-[12px] bg-fba-bordo px-7 py-10 sm:px-12 sm:py-14">
 <p className="eyebrow text-fba-gold">{eyebrow}</p>
 <blockquote className="font-display mt-5 text-[clamp(1.375rem,2.5vw,1.875rem)] italic leading-[1.38] text-white">
 “{text}”
 </blockquote>
 <div className="mt-7 h-0.5 w-10 bg-fba-gold"aria-hidden="true"/>
 <p className="mt-4 text-sm text-fba-text-inverse-muted">{attribution}</p>
 </div>
 );
}
