"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { services, contact } from "../data/services";

/* Reveal: content is visible by default; JS adds the animated state only when supported. */
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) {
      setArmed(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return;
    }
    setArmed(true);
    const io = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={`${className} rv ${armed ? "rv-armed" : ""} ${shown ? "rv-in" : ""}`}
      style={{ "--d": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Sticky header that hides on scroll down and returns on scroll up. */
export function SmartHeader({ className = "", logo, links, cta }) {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (!open) setHidden(y > last && y > 240);
        last = y;
        ticking = false;
      });
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <header className={`${className} hdr ${hidden ? "hdr-hide" : ""} ${scrolled ? "hdr-solid" : ""} ${open ? "hdr-open" : ""}`}>
      <div className="hdr-in">
        <Link href="/" className="hdr-logo" aria-label="Lawniche home">{logo}</Link>
        <nav className="hdr-nav" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
        </nav>
        <Link className="hdr-cta" href="/contact" onClick={() => setOpen(false)}>{cta}</Link>
        <button
          className="hdr-burger"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>
      <span className="hdr-progress" aria-hidden="true" />
    </header>
  );
}

/* Pulls a button gently toward the cursor (fine pointers only). */
export function Magnetic({ className = "", href, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.22;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.32;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => (el.style.transform = `translate3d(${x}px,${y}px,0)`));
    };
    const leave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <a ref={ref} href={href} className={`${className} magnetic`}>
      {children}
    </a>
  );
}

/* Consultation form. No backend yet: validates, then shows a confirmation state. */
export function ConsultForm({ className = "" }) {
  const [status, setStatus] = useState("idle");
  const [errors, setErrors] = useState({});
  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next = {};
    if (!String(f.get("name") || "").trim()) next.name = "Please tell us your name.";
    const em = String(f.get("email") || "").trim();
    if (!/^\S+@\S+\.\S+$/.test(em)) next.email = "Enter an email address we can reply to.";
    if (!f.get("service")) next.service = "Choose the area closest to your matter.";
    setErrors(next);
    if (Object.keys(next).length === 0) setStatus("sent");
  };
  if (status === "sent") {
    return (
      <div className={`${className} form-done`} role="status">
        <h3>Thank you. We have your request.</h3>
        <p>A member of the Lawniche team will reply to arrange your consultation.</p>
        <button type="button" className="link-btn" onClick={() => setStatus("idle")}>Send another request</button>
      </div>
    );
  }
  return (
    <form className={`${className} cform`} onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="c-name">Full name</label>
        <input id="c-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
        {errors.name && <p className="err" id="e-name">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="c-email">Email</label>
        <input id="c-email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} />
        {errors.email && <p className="err" id="e-email">{errors.email}</p>}
      </div>
      <div className="field">
        <label htmlFor="c-phone">Phone <span className="opt">optional</span></label>
        <input id="c-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="c-service">What do you need help with?</label>
        <select id="c-service" name="service" defaultValue="" aria-invalid={!!errors.service} aria-describedby={errors.service ? "e-service" : undefined}>
          <option value="" disabled>Select an area</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>{s.title}</option>
          ))}
          <option value="other">Not sure yet</option>
        </select>
        {errors.service && <p className="err" id="e-service">{errors.service}</p>}
      </div>
      <div className="field wide">
        <label htmlFor="c-msg">Brief description <span className="opt">optional</span></label>
        <textarea id="c-msg" name="message" rows={4} />
      </div>
      <button type="submit" className="btn-primary form-submit">Book a consultation</button>
      <p className="form-note">Placeholder contact: {contact.phone} · {contact.email}</p>
    </form>
  );
}
