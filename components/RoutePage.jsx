import Link from "next/link";
import { Reveal, Magnetic, ConsultForm } from "./Shell";
import { Frame, Faqs } from "./Chrome";
import { about, generalFaqs } from "../data/content";
import { servicePath } from "../data/seo";
import ServiceNavigator from "./ServiceNavigator";
import Tilt from "./Tilt";
import { pillars, services, audiences, contact } from "../data/services";

/*
Client-approved direction: Minimal (paper and ink) carrying the logo's blues.
Navy for type and actions, blue for interaction, teal only where a route arrives.
The logo's blue-navy-teal sweep draws the maze and every guiding line. Tokens: app/route.css.
*/

const steps = [
  { t: "Understand", d: "We read the position first: documents, deadlines, exposure and what the statute actually requires." },
  { t: "Plan", d: "A clear route with owners and dates, whether it is a filing, a restructuring or a resolution plan." },
  { t: "Execute", d: "Filings, representations before the RD, ROC and NCLT, drafting and negotiation." },
  { t: "Retain", d: "Ongoing compliance, registers and advisory, with upcoming deadlines tracked." },
];

export default function RoutePage() {
  return (
    <Frame>
        {/* HERO */}
        <section className="ex-hero">
          <div className="wrap ex-hero-grid">
            <div className="ex-hero-copy">
              <h1>
                <span className="ln"><span>The clear route{" "}</span></span>
                <span className="ln"><span>through every filing,{" "}</span></span>
                <span className="ln"><span>proceeding and audit.</span></span>
              </h1>
              <p className="ex-sub">
                From Guwahati, Lawniche brings insolvency and bankruptcy, legal and secretarial, and auditing and taxation under one roof, so one team can see your whole matter.
              </p>
              <div className="ex-actions">
                <Magnetic href="#consult" className="btn-primary">Book a consultation</Magnetic>
                <a href="#services" className="btn-ghost">Explore our services</a>
              </div>
            </div>

            <Tilt className="ex-maze">
              <svg viewBox="-30 -30 660 660" role="presentation">
                <defs>
                  <linearGradient id="exg" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0" style={{ stopColor: "#2565a3" }} />
                    <stop offset="0.55" style={{ stopColor: "#062c51" }} />
                    <stop offset="1" style={{ stopColor: "#129b93" }} />
                  </linearGradient>
                </defs>
                <g transform="rotate(45 300 300)">
                  <path
                    className="route"
                    pathLength="1"
                    d="M 70 530 L 70 70 L 530 70 L 530 470 L 130 470 L 130 130 L 470 130 L 470 410 L 190 410 L 190 190 L 410 190 L 410 350 L 250 350 L 250 250 L 330 250"
                    fill="none"
                    stroke="url(#exg)"
                    strokeWidth="26"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                  />
                </g>
                <circle className="term" cx="300" cy="300" r="15" fill="var(--teal)" />
                <circle className="term-ring" cx="300" cy="300" r="15" fill="none" stroke="var(--teal)" strokeWidth="2" />
              </svg>
            </Tilt>
          </div>

          <div className="wrap">
            <ol className="ex-stations" aria-label="Our three practices">
              {pillars.map((p) => (
                <li key={p.name}>
                  <span className="dot" aria-hidden="true" />
                  <Link href={servicePath(p.ids[0])}>{p.name}</Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WHAT IS */}
        <section className="ex-sec what" id="what-is-lawniche">
          <div className="wrap ex-serve">
            <h2 className="ex-h2">What is Lawniche?</h2>
            <div className="prose">
              <p className="answer">{about.intro}</p>
              <p>{about.mission}</p>
              <div className="link-row">
                <Link className="text-link" href="/about">About the firm</Link>
                <Link className="text-link" href="/guwahati">Our Guwahati practice and the Northeast</Link>
              </div>
            </div>
          </div>
        </section>

        {/* PRACTICES */}
        <section className="ex-sec" id="practices">
          <div className="wrap">
            <Reveal as="h2" className="ex-h2 narrow">One firm for the whole lifecycle of a company.</Reveal>
            <div className="ex-practices">
              {pillars.map((p, i) => (
                <Reveal key={p.name} delay={i * 90} className="prow">
                  <h3>{p.name}</h3>
                  <p>{p.ids.map((id) => services.find((s) => s.id === id).tagline).join(" ")}</p>
                  <Link className="text-link" href={servicePath(p.ids[0])} aria-label={`See the detail: ${p.name}`}>See the detail</Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="ex-sec ex-tint" id="services">
          <div className="wrap">
            <Reveal as="h2" className="ex-h2 narrow">Find the matter in front of you.</Reveal>
            <ServiceNavigator />
          </div>
        </section>

        {/* APPROACH */}
        <section className="ex-sec ex-navy" id="approach">
          <div className="wrap">
            <Reveal as="h2" className="ex-h2 narrow">How a matter moves with us.</Reveal>
            <ol className="ex-steps">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.t} delay={i * 110}>
                  <span className="pt" aria-hidden="true" />
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* WHO WE SERVE */}
        <section className="ex-sec" id="serve">
          <div className="wrap ex-serve">
            <Reveal as="h2" className="ex-h2">Built for the people who carry the responsibility.</Reveal>
            <dl>
              {audiences.map((a, i) => (
                <Reveal key={a.who} delay={i * 80} className="arow">
                  <dt>{a.who}</dt>
                  <dd>{a.need}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* CONSULT */}
        <section className="ex-sec ex-tint" id="consult">
          <div className="wrap ex-consult">
            <div>
              <h2 className="ex-h2">Tell us where you are. We will map the route.</h2>
              <p className="lede">Share a few details and we will arrange a consultation with the right practice.</p>
              <ul className="contact-list">
                <li><span>Phone</span>{contact.phone}</li>
                <li><span>Email</span>{contact.email}</li>
                <li><span>Office</span>{contact.address}</li>
              </ul>
            </div>
            <ConsultForm className="ex-form" />
          </div>
        </section>
        <section className="ex-sec" id="faq">
          <div className="wrap ex-serve">
            <div>
              <h2 className="ex-h2">Questions, answered plainly.</h2>
              <Link className="text-link faq-more" href="/faq">All frequently asked questions</Link>
            </div>
            <Faqs faqs={generalFaqs.slice(0, 4)} />
          </div>
        </section>
    </Frame>
  );
}
