import RoutePage from "../components/RoutePage";
import { JsonLd } from "../components/Chrome";
import { pageMeta, organizationLd, websiteLd, webPageLd, faqLd } from "../data/seo";
import { generalFaqs } from "../data/content";
import { site } from "../data/site";

const title = "Lawniche Guwahati | Insolvency, Legal, CA & CS Firm";

export const metadata = { ...pageMeta({ title, description: site.description, path: "/" }), title: { absolute: title } };

export default function Home() {
  return (
    <>
      <JsonLd graph={[organizationLd(), websiteLd(), webPageLd({ path: "/", title, description: site.description }), faqLd(generalFaqs.slice(0, 4))]} />
      <RoutePage />
    </>
  );
}
