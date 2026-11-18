import React from "react";

/** מזריק JSON-LD לדף (Structured Data ל-SEO) */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** סכמת FAQPage — מאפשרת תוצאות עשירות של שאלות נפוצות בגוגל */
export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** סכמת Service — לעמודי שירות ספציפיים */
export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  areaServed?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: opts.name,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    provider: { "@id": "https://ashaf-d.com/#organization" },
    areaServed: (opts.areaServed || ["חיפה", "נתניה", "הרצליה", "רעננה"]).map((c) => ({
      "@type": "City",
      name: c,
    })),
  };
}

/** סכמת BreadcrumbList — פירורי לחם לתוצאות החיפוש */
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

/** FAQPage מתוך אותה רשימה שמוצגת בעמוד. מקבל q/a או question/answer. */
export function FaqJsonLd({
  items,
}: {
  items: ReadonlyArray<{ q?: string; a?: string; question?: string; answer?: string }>;
}) {
  const faqs = items
    .map((f) => ({ question: f.question ?? f.q ?? "", answer: f.answer ?? f.a ?? "" }))
    .filter((f) => f.question && f.answer);
  if (faqs.length === 0) return null;
  return <JsonLd data={faqPageSchema(faqs)} />;
}
