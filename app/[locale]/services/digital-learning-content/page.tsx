import ServicePage from "@/src/component/services/ServicePage";
import content from "./content";

export default async function DigitalLearningContentPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <ServicePage locale={locale} content={content} />;
}
