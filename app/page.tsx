import { Home } from "@/components/site/home";
import { JsonLd } from "@/components/site/json-ld";
import { NameIntro } from "@/components/site/name-intro";
import { homeLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("/", "Atiksh Prasad | Full-stack and mobile developer, VIT Bhopal", "I build websites for small businesses and launch apps for startups. See BVConnect, Global Trade Exchange and Orbit, then email me.", "home", "Atiksh Prasad, full-stack and mobile developer");

export default function Page() {
  return <main><JsonLd data={homeLd} /><NameIntro><Home nav="island" hero="lead" cursor="lens" scroll="lead" about="letter-facts" skills="layers-ranked" moment="journey-measure" contact="brief" footer="wordmark" /></NameIntro></main>;
}
