import Home from "./Home";
import content from "./content";

interface LocalePageProps {
  params: Promise<{ locale: string }>;
}

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale } = await params;
  return <Home locale={locale} content={content} />;
}
