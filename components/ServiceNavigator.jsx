"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { services } from "../data/services";
import { servicePath } from "../data/seo";

const PIN_QUERY = "(min-width: 981px) and (min-height: 620px)";
const TOP = 96; // sticky offset, matches CSS

/* Scroll-driven on large screens: the block pins while scrolling steps through
   the service areas, changing the left marker and the right panel together.
   On small screens it falls back to tappable tabs. */
export default function ServiceNavigator() {
  const n = services.length;
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const trackRef = useRef(null);
  const stickRef = useRef(null);
  const pinned = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    let raf = 0;
    const update = () => {
      pinned.current = mq.matches;
      if (!mq.matches || !trackRef.current || !stickRef.current) return;
      const r = trackRef.current.getBoundingClientRect();
      const scrollable = r.height - stickRef.current.offsetHeight - TOP;
      const p = Math.min(1, Math.max(0, (TOP - r.top) / Math.max(1, scrollable)));
      setProgress(p);
      setActive(Math.min(n - 1, Math.floor(p * n * 0.9999)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mq.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mq.removeEventListener("change", onScroll);
    };
  }, [n]);

  const go = (i) => {
    setActive(i);
    if (!pinned.current || !trackRef.current || !stickRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const scrollable = rect.height - stickRef.current.offsetHeight - TOP;
    const trackTop = rect.top + window.scrollY;
    const target = trackTop - TOP + ((i + 0.5) / n) * scrollable;
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  const s = services[active];
  return (
    <div className="nav2-track" ref={trackRef} style={{ "--n": n }}>
      <div className="nav2-stick" ref={stickRef}>
        <div className="nav2" style={{ "--p": progress }}>
          <div className="nav2-list" role="tablist" aria-label="Service areas" aria-orientation="vertical">
            <span className="nav2-fill" aria-hidden="true" />
            {services.map((x, i) => (
              <button
                key={x.id}
                role="tab"
                id={`tab-${x.id}`}
                aria-selected={i === active}
                aria-controls="svc-panel"
                tabIndex={i === active ? 0 : -1}
                className={i === active ? "on" : i < active ? "done" : ""}
                onClick={() => go(i)}
                onKeyDown={(e) => {
                  let t = null;
                  if (e.key === "ArrowDown" || e.key === "ArrowRight") t = (active + 1) % n;
                  if (e.key === "ArrowUp" || e.key === "ArrowLeft") t = (active - 1 + n) % n;
                  if (t !== null) {
                    e.preventDefault();
                    go(t);
                    document.getElementById(`tab-${services[t].id}`)?.focus();
                  }
                }}
              >
                <span className="node" aria-hidden="true" />
                <span className="lbl">{x.short}</span>
              </button>
            ))}
          </div>
          <div className="nav2-panel" role="tabpanel" id="svc-panel" aria-labelledby={`tab-${s.id}`} key={s.id} aria-live="polite">
            <h3>{s.title}</h3>
            <p className="lede">{s.tagline}</p>
            <p className="body">{s.body}</p>
            <h4>Key areas we cover</h4>
            <ul className="areas">
              {s.areas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <Link className="text-link" href={servicePath(s.id)}>Read about {s.short}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
