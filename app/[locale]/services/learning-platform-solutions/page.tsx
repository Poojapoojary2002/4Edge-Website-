import ServicePage from "@/src/component/services/ServicePage";
import content from "./content";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function LearningPlatformSolutionsPage({ params }: PageProps) {
  const { locale } = await params;

  return <ServicePage locale={locale} content={content} />;
}
