import { buildMetadata } from "@/lib/seo";
import { servicePagesData } from "@/data/services";
import { ServicePageTemplate } from "@/components/sections/ServicePageTemplate";

const service = servicePagesData["web-application-development"];

export const metadata = buildMetadata({
  title: service.seoTitle,
  description: service.seoDescription,
  path: service.path,
  keywords: [service.primaryKeyword, ...service.secondaryKeywords],
});

export default function WebApplicationDevelopmentPage() {
  return <ServicePageTemplate service={service} />;
}
