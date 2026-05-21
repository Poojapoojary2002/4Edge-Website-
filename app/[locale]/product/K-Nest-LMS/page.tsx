import ProductPage from "@/src/component/product/ProductPage";
import content from "./content";

export default async function DigitalLearningContentPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return <ProductPage locale={locale} content={content} />;
}
