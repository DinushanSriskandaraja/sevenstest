import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { industriesData, getIndustryBySlug } from "@/data/industries";
import { IndustryPageTemplate } from "@/components/sections/IndustryPageTemplate";

export function generateStaticParams() {
  return industriesData.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return buildMetadata({
    title: industry.seoTitle,
    description: industry.seoDescription,
    path: industry.path,
    keywords: [industry.primaryKeyword, ...industry.secondaryKeywords],
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    notFound();
  }

  return <IndustryPageTemplate industry={industry} />;
}
