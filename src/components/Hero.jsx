import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "../config/site";
import { Btn, Eyebrow, Photo, Split } from "./Bits";
import { reduced } from "./Smooth";
gsap.registerPlugin(ScrollTrigger);
export default function Hero() {
  const root = useRef(null);
  useEffect(() => {
    if (reduced()) return undefined;
   const ctx = gsap.context(() => {
  gsap.from(".hero .fade", {
    y: 22, opacity: 0, duration: 1, stagger: 0.12, delay: 0.7, ease: "power3.out",
    clearProps: "transform", // lets the torch's fixed background work on the hero text after the animation
  });
  gsap.from(".hero-badge", { opacity: 0, x: -16, duration: 1, delay: 1.3, ease: "power3.out", clearProps: "transform" });
}, root);
return () => ctx.revert();
}, []);
  return (
    <section className="hero" ref={root}>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          
          <Split as="h1" text={site.tagline} onScroll={false} />
          <p className="lead fade">Agricultural commodities and spices, supplied to wholesalers, importers and distributors with a commitment to quality, reliability and long-term business relationships.</p>
          <div className="row fade"><Btn to="/contact" kind="gold">Send a Business Enquiry</Btn><Btn to="/products" kind="ghost">Explore Products</Btn></div>
        </div>
        <div className="hero-visual">
          <Photo id="hero-field" ratio="fill" className="hero-photo" eager parallax />
        </div>
      </div>
    </section>
  );
}
