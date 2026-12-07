import Link from "next/link";
import { Frame, PageHead, CtaBand, JsonLd } from "../../components/Chrome";
import { services } from "../../data/services";
import { guides } from "../../data/content";
import { pageMeta, organizationLd, websiteLd, webPageLd, breadcrumbLd, servicePath, abs } from "../../data/seo";

const title = "Legal, CS, CA & Insolvency Services in Guwahati";
const description = "Services from Guwahati: insolvency and bankruptcy, company secretarial, LLP compliance, audit and taxation, and mergers and restructuring.";
const trail = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }];

export const metadata = pageMeta({ title, description, path: "/services" });

export default function Services() {
  return (
    <Frame>
      <JsonLd graph={[organizationLd(), websiteLd(), webPageLd({ type: "CollectionPage", path: "/services", title, description }), breadcrumbLd(trail), { "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: abs(servicePath(s.id)) })) }]} />
      <PageHead trail={trail} title="Our services in Guwahati" lede="Five areas of work covering the life of a company, from incorporation and compliance to restructuring and insolvency." />
      <section className="ex-sec pg-body">
        <div className="wrap">
          {services.map((s) => (
            <article key={s.id} className="prow">
              <h2><Link href={servicePath(s.id)}>{s.title}</Link></h2>
              <p>{guides[s.id].answer}</p>
              <Link className="text-link" href={servicePath(s.id)} aria-label={`Read about ${s.title}`}>Read more</Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </Frame>
  );
}
