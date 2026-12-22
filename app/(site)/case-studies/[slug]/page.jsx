import { notFound } from "next/navigation";
import caseStudies from "@/data/caseStudies.json";
import CaseStudyDetail from "@/pages/CaseStudyDetail";

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = caseStudies.find((cs) => cs.slug === slug);
  if (!study) return { title: "Case Study Not Found | Everence" };
  const description = study.shortDescription || study.description || study.excerpt || study.title;
  return {
    title: `${study.title} | Everence Case Study`,
    description: String(description).slice(0, 160),
    alternates: { canonical: `https://www.everence.io/case-studies/${slug}` },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  if (!caseStudies.some((cs) => cs.slug === slug)) notFound();
  return <CaseStudyDetail slug={slug} />;
}
