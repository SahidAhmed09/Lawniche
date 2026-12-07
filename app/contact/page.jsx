import { Frame, PageHead, JsonLd } from "../../components/Chrome";
import { ConsultForm } from "../../components/Shell";
import { contact } from "../../data/services";
import { pageMeta, organizationLd, websiteLd, webPageLd, breadcrumbLd } from "../../data/seo";

const title = "Contact Our Guwahati Office";
const description = "Book a consultation with Lawniche in Guwahati on insolvency, company secretarial, LLP, audit, taxation or restructuring matters.";
const trail = [{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }];

export const metadata = pageMeta({ title, description, path: "/contact" });

export default function Contact() {
  return (
    <Frame>
      <JsonLd graph={[organizationLd(), websiteLd(), webPageLd({ type: "ContactPage", path: "/contact", title, description }), breadcrumbLd(trail)]} />
      <PageHead trail={trail} title="Book a consultation" lede="Share a few details about the matter and the area you need help with." />
      <section className="ex-sec ex-tint pg-body">
        <div className="wrap ex-consult">
          <div>
            <h2 className="ex-h2">Reach the firm</h2>
            <ul className="contact-list">
              <li><span>Phone</span>{contact.phone}</li>
              <li><span>Email</span>{contact.email}</li>
              <li><span>Office</span>{contact.address}</li>
            </ul>
          </div>
          <ConsultForm className="ex-form" />
        </div>
      </section>
    </Frame>
  );
}
