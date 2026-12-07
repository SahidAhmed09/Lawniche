import Link from "next/link";
import { Frame, PageHead, CtaBand, Faqs, JsonLd } from "../../components/Chrome";
import { services } from "../../data/services";
import { guides } from "../../data/content";
import { site } from "../../data/site";
import { pageMeta, organizationLd, websiteLd, webPageLd, breadcrumbLd, faqLd, servicePath } from "../../data/seo";

const title = "Law, CA, CS & Insolvency Firm in Guwahati";
const description = "Lawniche in Guwahati: insolvency and NCLT matters, company secretarial, LLP, audit, GST and restructuring help for Assam and the Northeast.";
const trail = [{ name: "Home", path: "/" }, { name: "Guwahati", path: "/guwahati" }];

const faqs = [
  { q: "Is there a firm in Guwahati that handles insolvency, company law and tax together?", a: "Yes. Lawniche, based in Guwahati, works across insolvency and bankruptcy, advocacy, chartered accountancy and company secretarial services." },
  { q: "Which NCLT bench covers Assam and the Northeast?", a: "The NCLT Guwahati Bench covers Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim and Tripura. Check the current notification before filing." },
  { q: "I am outside the Northeast but my matter is in Guwahati. Can Lawniche help?", a: "Yes. Creditors, investors and companies in Delhi or elsewhere with a company, asset or proceeding connected to Guwahati can send an enquiry." },
  { q: "What should I send before a first meeting?", a: "The name and registered office of the entity, a short account of the matter, and any notice or order with its response date." },
];

const needs = {
  insolvency: "A default, a demand notice, a claim to file or a stressed asset to assess.",
  secretarial: "Incorporating a company, catching up on ROC filings or closing a dormant one.",
  llp: "Forming an LLP, converting a firm or keeping annual filings current.",
  "audit-tax": "Statutory audit, GST and income tax compliance or a notice to answer.",
  mna: "Merging, demerging, transferring or buying a business.",
};

export const metadata = pageMeta({ title, description, path: "/guwahati" });

export default function Guwahati() {
  return (
    <Frame>
      <JsonLd graph={[organizationLd(), websiteLd(), webPageLd({ path: "/guwahati", title, description }), breadcrumbLd(trail), faqLd(faqs)]} />
      <PageHead trail={trail} title="Insolvency, legal, CA and CS services in Guwahati" lede="Lawniche has its offices in Guwahati, Assam, and brings four professional disciplines to one matter." />
      <section className="ex-sec pg-body">
        <div className="wrap ex-serve">
          <h2 className="ex-h2">What can we help you with?</h2>
          <dl>
            {services.map((s) => (
              <div key={s.id} className="arow">
                <dt><Link href={servicePath(s.id)}>{guides[s.id].metaTitle}</Link></dt>
                <dd>{needs[s.id]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="ex-sec ex-tint">
        <div className="wrap ex-serve">
          <h2 className="ex-h2">Across the Northeast</h2>
          <div className="prose">
            <p className="answer">Enquiries are welcome from {site.states.slice(0, -1).join(", ")} and {site.states.at(-1)}, and from clients elsewhere in India with matters connected to the region.</p>
            <p>These eight states fall under the NCLT Guwahati Bench for company law and corporate insolvency matters, which makes Guwahati the practical centre for many of those proceedings.</p>
          </div>
        </div>
      </section>
      <section className="ex-sec">
        <div className="wrap ex-serve">
          <h2 className="ex-h2">Common questions</h2>
          <Faqs faqs={faqs} />
        </div>
      </section>
      <CtaBand title="Speak to our Guwahati team." />
    </Frame>
  );
}
