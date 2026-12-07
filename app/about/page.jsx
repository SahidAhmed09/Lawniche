import Link from "next/link";
import { Frame, PageHead, CtaBand, JsonLd } from "../../components/Chrome";
import { about } from "../../data/content";
import { pillars } from "../../data/services";
import { pageMeta, organizationLd, websiteLd, webPageLd, breadcrumbLd, servicePath } from "../../data/seo";

const title = "About Lawniche, Guwahati: Legal, CA & CS Firm";
const description = "Lawniche brings insolvency, advocacy, chartered accountancy and company secretarial professionals together for stressed assets, turnarounds and transactions.";
const trail = [{ name: "Home", path: "/" }, { name: "About", path: "/about" }];

export const metadata = pageMeta({ title, description, path: "/about" });

const summaries = {
  "Insolvency and Bankruptcy": "IBC advisory and representation, resolution plans and liquidation.",
  "Legal and Secretarial": "Corporate secretarial and governance, LLP compliance, and mergers and restructuring.",
  "Auditing and Taxation": "Audit, financial reporting, direct and indirect tax, and virtual CFO support.",
};

export default function About() {
  return (
    <Frame>
      <JsonLd graph={[organizationLd(), websiteLd(), webPageLd({ type: "AboutPage", path: "/about", title, description }), breadcrumbLd(trail)]} />
      <PageHead trail={trail} title="About Lawniche" lede={about.intro} />
      <section className="ex-sec pg-body">
        <div className="wrap ex-serve">
          <h2 className="ex-h2">What we do</h2>
          <div className="prose">
            <p className="answer">{about.mission}</p>
            <p>{about.stance}</p>
          </div>
        </div>
      </section>
      <section className="ex-sec ex-tint">
        <div className="wrap ex-serve">
          <h2 className="ex-h2">Areas we work in</h2>
          <dl>
            {about.domains.map((d) => (
              <div key={d.t} className="arow"><dt>{d.t}</dt><dd>{d.d}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <section className="ex-sec">
        <div className="wrap ex-serve">
          <h2 className="ex-h2">Three practices, one team</h2>
          <dl>
            {pillars.map((p) => (
              <div key={p.name} className="arow">
                <dt><Link href={servicePath(p.ids[0])}>{p.name}</Link></dt>
                <dd>{summaries[p.name]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand />
    </Frame>
  );
}
