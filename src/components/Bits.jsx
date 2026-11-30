import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reduced } from "./Smooth";
import { images } from "../config/images";
import { site } from "../config/site";
gsap.registerPlugin(ScrollTrigger);

// Runs a GSAP setup inside a context so tweens AND ScrollTriggers are reverted on unmount. Skipped for reduced motion.
export const useCtx = (fn, ref, deps = []) => useEffect(() => {
  if (reduced() || !ref.current) return undefined;
  const c = gsap.context(fn, ref);
  return () => c.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, deps);

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name} | Agricultural Products & Spices, ${site.location}`;
    const m = document.querySelector('meta[name="description"]');
    if (m && description) m.setAttribute("content", description);
  }, [title, description]);
}

export const Btn = ({ to, children, kind = "solid", ...rest }) => (
  <Link to={to} className={`btn ${kind}`} {...rest}>{children}<span className="arr" aria-hidden="true">→</span></Link>
);
export const Eyebrow = ({ children, light }) => <p className={`eyebrow${light ? " light" : ""}`}>{children}</p>;

export function Reveal({ children, className = "", y = 32, delay = 0 }) {
  const ref = useRef(null);
  useCtx(() => {
    gsap.from(ref.current, {
      y, opacity: 0, duration: 1, delay, ease: "power3.out",
      clearProps: "transform", // lets the torch's fixed background work on text inside once the animation ends
      scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
    });
  }, ref);
  return <div ref={ref} className={className}>{children}</div>;
}

export function Split({ text, as: Tag = "h2", className = "", onScroll = true }) {
  const ref = useRef(null);
  useCtx(() => {
    gsap.from(ref.current.querySelectorAll(".w > span"), {
      yPercent: 110, duration: 1, stagger: 0.05, ease: "power4.out",
      clearProps: "transform",
      delay: onScroll ? 0 : 0.25,
      scrollTrigger: onScroll ? { trigger: ref.current, start: "top 92%", once: true } : undefined,
    });
  }, ref, [text]);
  return <Tag ref={ref} className={className} aria-label={text}>{text.split(" ").map((w, i) => <span key={i} className="w" aria-hidden="true"><span>{w}</span>{" "}</span>)}</Tag>;
}

// A photograph from the central manifest (src/config/images.js). Fixed aspect ratio => no layout shift.
// If the file is not present yet, a neutral tonal block is shown (never an illustration).
export function Photo({ id, className = "", ratio, eager = false, parallax = false, reveal = true, caption }) {
  const meta = images[id];
  const frame = useRef(null);
  const [failed, setFailed] = useState(!meta);
  useCtx(() => {
    const el = frame.current, img = el.querySelector(".pimg");
    if (reveal) gsap.fromTo(el, { clipPath: "inset(7% 7% 7% 7%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, delay: eager ? 0.15 : 0, ease: "power3.out", scrollTrigger: eager ? undefined : { trigger: el, start: "top 92%", once: true } });
    if (parallax && img) gsap.fromTo(img, { yPercent: -7, scale: 1.14 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  }, frame, [id, failed]);
  const style = ratio === "fill" ? undefined : { aspectRatio: ratio || meta?.ratio || "4/3" };
  return (
    <figure ref={frame} className={`photo ${className}`} style={style}>
      {!failed && meta
        ? <img className="pimg" src={meta.src} alt={meta.alt} loading={eager ? "eager" : "lazy"} decoding="async" fetchpriority={eager ? "high" : undefined} onError={() => setFailed(true)} />
        : <div className="ph" style={{ "--tone": meta?.tone || "#3a4a3a" }} aria-hidden="true">{import.meta.env.DEV && <span>Photo pending: {id}</span>}</div>}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function PageHero({ eyebrow, title, intro, image, children }) {
  return (
    <section className="phero">
      {image && <Photo id={image} ratio="fill" className="phero-bg" eager reveal={false} parallax />}
      <div className="phero-shade" aria-hidden="true" />
      <div className="wrap phero-in">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <Split as="h1" text={title} onScroll={false} />
        {intro && <p className="lead">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export const SectionHead = ({ eyebrow, title, children, light, center }) => (
  <div className={`shead${center ? " center" : ""}`}>
    {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
    <Split text={title} />
    {children && <Reveal><p className="lead2">{children}</p></Reveal>}
  </div>
);

export const CtaBand = ({ title, text, label = "Send an Enquiry", to = "/contact", note }) => (
  <section className="cta band dark">
    <div className="wrap cta-in">
      <div><Split text={title} />{text && <Reveal><p className="lead">{text}</p></Reveal>}</div>
      <Reveal><Btn to={to} kind="gold">{label}</Btn>{note && <p className="cta-note">{note}</p>}</Reveal>
    </div>
  </section>
);

export function ProductCard({ p }) {
  return (
    <article className="pcard" style={{ "--accent": p.accent }}>
      <Link to={`/products/${p.slug}`} className="pcard-img" aria-label={`${p.name} details`}><Photo id={p.heroImg} ratio="4/3" /></Link>
      <div className="pcard-body">
        <span className="pcard-form">{p.form}</span>
        <h3><Link to={`/products/${p.slug}`}>{p.name}</Link></h3>
        <p>{p.short}</p>
        <div className="row"><Btn to={`/products/${p.slug}`} kind="solid">Explore</Btn><Btn to={`/contact?product=${p.slug}`} kind="outline">Enquire</Btn></div>
      </div>
    </article>
  );
}
