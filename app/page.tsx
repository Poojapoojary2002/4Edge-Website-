import HomePageContent from "./[locale]/Home";
import SiteShell from "../src/component/layout/SiteShell";
import { content } from "./[locale]/content";

export default function Home() {
  return (
    <SiteShell locale="en">
      <HomePageContent locale="en" content={content} />
    </SiteShell>
  );
}
