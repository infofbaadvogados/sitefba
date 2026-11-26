interface SectionCommentProps {
  title: string;
}

/**
 * Renderiza um comentário HTML real (<!-- SEÇÃO: ... -->) no código-fonte
 * gerado pelo Next.js, sem exibir nada na interface nem afetar o layout.
 */
export function SectionComment({ title }: SectionCommentProps) {
  const safeTitle = title.replace(/--/g, "—");
  return (
    <span
      hidden
      aria-hidden="true"
      title={`Identificação da seção: ${safeTitle}`}
      data-section-comment={safeTitle}
      className="hidden"
      dangerouslySetInnerHTML={{ __html: `<!-- SEÇÃO: ${safeTitle} -->` }}
    />
  );
}
