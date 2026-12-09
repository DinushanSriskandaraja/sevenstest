import { buildMetadata } from "@/lib/seo";
import { servicePagesData } from "@/data/services";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";

const service = servicePagesData["custom-software-development"];

export const metadata = buildMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.path,
  keywords: [service.primaryKeyword, ...service.secondaryKeywords],
});

export default function CustomSoftwareDevelopmentPage() {
  return <ServicePageTemplate service={service} />;
}
