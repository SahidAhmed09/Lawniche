import Link from "next/link";
import { Frame, PageHead, CtaBand, Faqs, JsonLd } from "../../components/Chrome";
import { generalFaqs, guides } from "../../data/content";
import { services } from "../../data/services";
import { pageMeta, organizationLd, websiteLd, webPageLd, breadcrumbLd, faqLd, servicePath } from "../../data/seo";

const title = "FAQ: IBC, Company Law, LLP, Audit, Tax and M&A";
const description = "Plain answers to common questions about insolvency under the IBC, company and LLP compliance, audit, taxation, mergers and working with Lawniche.";
const trail = [{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }];

export const metadata = pageMeta({ title, description, path: "/faq" });

export default function Faq() {
  const all = [...generalFaqs, ...services.flatMap((s) => guides[s.id].faqs)];
  return (
    <Frame>
      <JsonLd graph={[organizationLd(), websiteLd(), webPageLd({ path: "/faq", title, description }), breadcrumbLd(trail), faqLd(all)]} />
      <PageHead trail={trail} title="Frequently asked questions" lede="Short, direct answers. For anything specific to your situation, book a consultation." />
      <section className="ex-sec pg-body">
        <div className="wrap faq-groups">
          <section className="ex-serve">
            <h2>About working with us</h2>
            <Faqs faqs={generalFaqs} />
          </section>
          {services.map((s) => (
            <section key={s.id} className="ex-serve">
              <div>
                <h2>{s.short}</h2>
                <Link className="text-link" href={servicePath(s.id)}>About this service</Link>
              </div>
              <Faqs faqs={guides[s.id].faqs} />
            </section>
          ))}
        </div>
      </section>
      <CtaBand />
    </Frame>
  );
}
