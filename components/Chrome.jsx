import Link from "next/link";
import { SmartHeader } from "./Shell";
import { Maze } from "./Maze";
import { services } from "../data/services";
import { servicePath, abs } from "../data/seo";
import { site } from "../data/site";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function JsonLd({ graph }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function Frame({ children }) {
  return (
    <div className="ex" id="top">
      <a className="skip" href="#main">Skip to content</a>
      <SmartHeader
        className="ex-hdr"
        logo={<img src="/logo-t.png" alt="Lawniche" width="141" height="46" />}
        links={nav}
        cta="Book a consultation"
      />
      <main id="main">{children}</main>
      <footer className="ex-foot">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <img src="/logo-t.png" alt="Lawniche" width="153" height="50" className="flogo" loading="lazy" />
              <p>{site.tagline}</p>
              <p>Offices in {site.city}, {site.region}</p>
            </div>
            <nav aria-label="Services">
              <h2>Services</h2>
              <ul>
                {services.map((s) => (
                  <li key={s.id}><Link href={servicePath(s.id)}>{s.short}</Link></li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Firm">
              <h2>Firm</h2>
              <ul>
                {[...nav, { href: "/guwahati", label: "Guwahati and Northeast" }].map((n) => (
                  <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
          <p className="small">© {site.name}. Content on this website is general information, not legal, tax or professional advice.</p>
        </div>
      </footer>
    </div>
  );
}

export function PageHead({ trail, title, lede }) {
  return (
    <section className="pg-head">
      <Maze id="head-g" className="pg-maze" width={14} />
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="crumbs">
          <ol>
            {trail.map((t, i) => (
              <li key={t.path}>
                {i < trail.length - 1 ? <Link href={t.path}>{t.name}</Link> : <span aria-current="page">{t.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1>{title}</h1>
        {lede && <p className="pg-lede">{lede}</p>}
      </div>
    </section>
  );
}

/* Answers stay in the HTML even while closed, so crawlers and answer engines can read them. */
export function Faqs({ faqs }) {
  return (
    <div className="faqs">
      {faqs.map((f) => (
        <details key={f.q}>
          <summary><h3>{f.q}</h3></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title = "Have a matter in front of you?", text = "Tell us where you are and we will arrange a consultation with the right practice." }) {
  return (
    <section className="ex-sec ex-navy cta-band">
      <Maze id="cta-g" className="cta-maze" stops={["#6fa8dd", "#2565a3", "#2fc2b8"]} width={12} />
      <div className="wrap">
        <h2 className="ex-h2">{title}</h2>
        <p>{text}</p>
        <Link href="/contact" className="btn-light">Book a consultation</Link>
      </div>
    </section>
  );
}
