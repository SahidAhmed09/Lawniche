import Link from "next/link";
import { notFound } from "next/navigation";
import { Frame, PageHead, CtaBand, Faqs, JsonLd } from "../../../components/Chrome";
import { services } from "../../../data/services";
import { guides } from "../../../data/content";
import { pageMeta, organizationLd, websiteLd, webPageLd, breadcrumbLd, faqLd, serviceLd, servicePath } from "../../../data/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: guides[s.id].slug }));

const find = (slug) => services.find((s) => guides[s.id].slug === slug);

export async function generateMetadata({ params }) {
  const s = find((await params).slug);
  if (!s) return {};
  const g = guides[s.id];
  return pageMeta({ title: g.metaTitle, description: g.metaDescription, path: servicePath(s.id) });
}

export default async function ServicePage({ params }) {
  const s = find((await params).slug);
  if (!s) notFound();
  const g = guides[s.id];
  const path = servicePath(s.id);
  const trail = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.short, path }];
  return (
    <Frame>
      <JsonLd graph={[organizationLd(), websiteLd(), webPageLd({ path, title: g.metaTitle, description: g.metaDescription }), breadcrumbLd(trail), serviceLd(s), faqLd(g.faqs)]} />
      <PageHead trail={trail} title={s.title} lede={s.tagline} />
      <div className="wrap art">
        <article className="prose">
          <section>
            <h2>{g.question}</h2>
            <p className="answer">{g.answer}</p>
          </section>
          <section>
            <h2>Key areas we cover</h2>
            <ul className="areas">
              {s.areas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
          {g.sections.map((x) => (
            <section key={x.h}>
              <h2>{x.h}</h2>
              {x.p.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </section>
          ))}
          <section>
            <h2>{g.local.h}</h2>
            <p>{g.local.p}</p>
            <p><Link className="text-link" href="/guwahati">Lawniche in Guwahati and the Northeast</Link></p>
          </section>
          <section>
            <h2>Frequently asked questions</h2>
            <Faqs faqs={g.faqs} />
          </section>
          <p className="note">General information only, not advice on any particular matter. Law and due dates change; please confirm the current position before acting.</p>
        </article>
        <aside aria-label="Related services">
          <h2>Related services</h2>
          <ul>
            {g.related.map((id) => (
              <li key={id}><Link href={servicePath(id)}>{services.find((x) => x.id === id).title}</Link></li>
            ))}
          </ul>
          <Link href="/contact" className="btn-primary">Book a consultation</Link>
        </aside>
      </div>
      <CtaBand />
    </Frame>
  );
}
