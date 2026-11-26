import Link from "next/link";
import type { PracticeArea } from "@/types/content";

interface PracticeCardProps {
 area: PracticeArea;
}

export function PracticeCard({ area }: PracticeCardProps) {
 return (
 <Link
 href={`/atuacao/${area.slug}`}
 className="group flex h-full flex-col bg-white p-7 transition-colors duration-200 hover:border-fba-bordo/45 sm:p-8"
 >
 <p className="eyebrow text-fba-bronze">{area.eyebrow}</p>
 <h3 className="font-display mt-2 text-xl font-bold leading-snug text-fba-text transition-colors group-hover:text-fba-bordo">
 {area.title}
 </h3>
 <p className="mt-3 flex-1 text-sm leading-relaxed text-fba-text-muted">
 {area.summary}
 </p>
 </Link>
 );
}
