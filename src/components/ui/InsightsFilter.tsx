"use client";

import { useState } from "react";
import type { InsightArticle } from "@/types/content";
import { InsightCard } from "@/components/ui/InsightCard";

interface InsightsFilterProps {
 articles: InsightArticle[];
 categories: string[];
}

export function InsightsFilter({ articles, categories }: InsightsFilterProps) {
 const [selected, setSelected] = useState<string>("Todas");

 const filtered =
 selected ==="Todas"
 ? articles
 : articles.filter((item) => item.category === selected);

 return (
 <div>
 <div
 className="flex flex-wrap gap-2.5"
 role="tablist"
 aria-label="Filtrar artigos por área"
 >
 {["Todas", ...categories].map((category) => {
 const active = selected === category;
 return (
 <button
 key={category}
 type="button"
 role="tab"
 aria-selected={active}
 onClick={() => setSelected(category)}
 className={`-[10px] border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
 active
 ?"border-fba-bordo bg-fba-bordo text-white"
 :"border-fba-border bg-white text-fba-text-muted hover:border-fba-bordo/40 hover:text-fba-text"
 }`}
 >
 {category}
 </button>
 );
 })}
 </div>

 <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
 {filtered.map((article) => (
 <InsightCard key={article.slug} article={article} />
 ))}
 </div>
 </div>
 );
}
