import  SolutionPage  from "@/src/component/solutions/SolutionPage";
import { content } from "./content";

export default async function MultiTenantLearningPage({ params }: { params: Promise<{ locale: string }> }) {
   const { locale } = await params;
  
    return <SolutionPage locale={locale} content={content} />;
}