import { site, knowsAbout } from "./site";
import { services, contact } from "./services";
import { guides } from "./content";

export const abs = (path = "/") => new URL(path, site.url).toString();
export const servicePath = (id) => `/services/${guides[id].slug}`;
export const orgId = () => abs("/#organization");

export function pageMeta({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: site.locale,
      url: path,
      title,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

const areaServed = () => [
  { "@type": "City", name: site.city },
  ...site.states.map((name) => ({ "@type": "State", name })),
  { "@type": "Country", name: "India" },
];

export function organizationLd() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": orgId(),
    name: site.name,
    url: abs("/"),
    logo: abs("/logo.png"),
    image: abs("/opengraph-image"),
    description: site.description,
    slogan: site.tagline,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "IN" },
    areaServed: areaServed(),
    knowsAbout,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: abs(servicePath(s.id)) },
      })),
    },
    ...(site.contactReady && { telephone: contact.phone, email: contact.email }),
  };
}

export const websiteLd = () => ({
  "@type": "WebSite",
  "@id": abs("/#website"),
  url: abs("/"),
  name: site.name,
  inLanguage: site.lang,
  publisher: { "@id": orgId() },
});

export const webPageLd = ({ type = "WebPage", path, title, description }) => ({
  "@type": type,
  "@id": abs(`${path}#webpage`),
  url: abs(path),
  name: title,
  description,
  inLanguage: site.lang,
  dateModified: site.updated,
  isPartOf: { "@id": abs("/#website") },
  about: { "@id": orgId() },
});

export const breadcrumbLd = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
});

export const faqLd = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const serviceLd = (s) => ({
  "@type": "Service",
  "@id": abs(`${servicePath(s.id)}#service`),
  name: s.title,
  serviceType: s.short,
  description: guides[s.id].answer,
  url: abs(servicePath(s.id)),
  provider: { "@id": orgId() },
  areaServed: areaServed(),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Key areas",
    itemListElement: s.areas.map((a) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: a } })),
  },
});
