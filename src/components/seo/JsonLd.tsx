/** Structured data for search engines: one or more Schema.org nodes as a single JSON-LD graph. */
export default function JsonLd({ nodes }: { nodes: Record<string, unknown>[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
