interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

/** Renderiza dados estruturados schema.org com escape seguro de "<". */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
