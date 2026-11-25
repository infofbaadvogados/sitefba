import Link from"next/link";
import { ArrowLeft } from"lucide-react";
import { FadeInOnScroll } from "@/components/ui/FadeInOnScroll";

export default function NotFound() {
 return (
 <section
 id="erro-404"
 className="scroll-mt-24 bg-fba-bg py-28"
 >
 <div className="container-fba text-center">
<FadeInOnScroll>
 <p className="eyebrow text-fba-bronze">Erro 404</p>
 <h1 className="font-display mt-3 text-4xl font-bold text-fba-text">
 Página não encontrada
 </h1>
 <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-fba-text-muted">
 O endereço solicitado não existe ou foi movido. Retorne à página inicial para
 explorar as áreas de atuação da FBA Advogados.
 </p>
 <Link
 href="/"
 className="mt-8 inline-flex items-center gap-2 bg-fba-bordo px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-fba-bordo-hover"
 >
 <ArrowLeft className="h-4 w-4"aria-hidden="true"/>
 Voltar para o início
 </Link>
 </FadeInOnScroll>
</div>
 </section>
 );
}
