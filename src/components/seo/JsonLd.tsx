import type { Thing, WithContext, Graph } from "schema-dts";

interface JsonLdProps {
  data: WithContext<Thing> | Graph;
}

export function JsonLd({ data }: JsonLdProps) {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
}
