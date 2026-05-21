import SolutionPage from "@/src/component/solutions/SolutionPage";
import { content } from "./content";

type PageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function WorkforceLearningPage({ params }: PageProps) {
   const { locale } = await params;
  
    return <SolutionPage locale={locale} content={content} />;
}
