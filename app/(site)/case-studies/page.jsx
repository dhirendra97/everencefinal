// app/(site)/case-studies/page.jsx
// NOTE: Header/Footer come from app/(site)/layout.jsx, so no <Layout> wrapper here.
import caseStudies from "@/data/caseStudies.json";
import CaseStudiesListing from "@/components/CaseStudies/CaseStudiesListing";

const PAGE_URL = "https://www.everence.io/case-studies";

export const metadata = {
  title: "Case Studies | Digital Forensics & Cybersecurity Success Stories",
  description:
    "Explore Everence case studies on digital forensics, fraud investigations, incident response and cybersecurity — real challenges, structured solutions and measurable outcomes for organisations in India.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Case Studies | Everence Technologies",
    description:
      "Real digital forensic and cybersecurity engagements — how Everence helps organisations investigate, contain and recover.",
    url: PAGE_URL,
    images: ["/images/everence-og.jpg"],
  },
};

const studies = Array.isArray(caseStudies) ? caseStudies : [];

// Schema ItemList bhi latest-first (page par jaisa dikhta hai waisa hi order)
const latestFirst = [...studies].reverse();

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Case Studies | Everence Technologies",
      description: metadata.description,
      isPartOf: { "@id": "https://www.everence.io/#website" },
      about: { "@id": "https://www.everence.io/#organization" },
      inLanguage: "en-IN",
      mainEntity: { "@id": `${PAGE_URL}#itemlist` },
    },
    {
      "@type": "ItemList",
      "@id": `${PAGE_URL}#itemlist`,
      numberOfItems: studies.length,
      itemListElement: latestFirst.map((cs, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${PAGE_URL}/${cs.slug}`,
        name: String(cs.title || "").trim(),
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.everence.io/home",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Case Studies",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function CaseStudiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <CaseStudiesListing studies={studies} />
    </>
  );
}