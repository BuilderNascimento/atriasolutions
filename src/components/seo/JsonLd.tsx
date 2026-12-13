import { siteConfig } from "@/lib/site";
import { faqItems, services } from "@/lib/content";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationSchema() {
  const { contact } = siteConfig;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CleaningService",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        description: siteConfig.description,
        url: siteConfig.url,
        telephone: contact.phone,
        email: contact.email,
        image: `${siteConfig.url}/opengraph-image`,
        priceRange: "€€",
        address: {
          "@type": "PostalAddress",
          streetAddress: contact.address,
          postalCode: contact.postalCode,
          addressLocality: contact.city,
          addressCountry: "FR",
        },
        areaServed: [
          { "@type": "City", name: "Paris" },
          { "@type": "AdministrativeArea", name: "Hauts-de-Seine" },
          { "@type": "AdministrativeArea", name: "Seine-Saint-Denis" },
          { "@type": "AdministrativeArea", name: "Val-de-Marne" },
        ],
        geo: {
          "@type": "GeoCoordinates",
          latitude: 48.8686,
          longitude: 2.3312,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:00",
          closes: "20:00",
        },
        sameAs: [siteConfig.social.linkedin],
        makesOffer: services.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.short,
          },
        })),
      }}
    />
  );
}

export function FaqSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: `${siteConfig.url}${item.url}`,
        })),
      }}
    />
  );
}

export function FaqJsonLd({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  path,
  areas,
}: {
  name: string;
  description: string;
  path: string;
  areas: string[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url: `${siteConfig.url}${path}`,
        provider: { "@id": `${siteConfig.url}/#organization` },
        areaServed: areas.map((a) => ({ "@type": "Place", name: a })),
      }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  path,
  date,
}: {
  title: string;
  description: string;
  path: string;
  date: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        datePublished: date,
        dateModified: date,
        mainEntityOfPage: `${siteConfig.url}${path}`,
        author: { "@type": "Organization", name: siteConfig.name },
        publisher: { "@id": `${siteConfig.url}/#organization` },
        image: `${siteConfig.url}/opengraph-image`,
        inLanguage: "fr-FR",
      }}
    />
  );
}
