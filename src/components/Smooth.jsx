import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// Scroll lock helpers (used by the gallery lightbox and mobile menu) that respect Lenis when active.
export const lockScroll = () => { window.__lenis?.stop(); document.documentElement.classList.add("no-scroll"); };
export const unlockScroll = () => { window.__lenis?.start(); document.documentElement.classList.remove("no-scroll"); };
// The ONLY smooth-scroll system: Lenis driven by the GSAP ticker.
export default function Smooth() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0); window.__lenis = lenis;
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => { window.removeEventListener("load", onLoad); gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = null; };
  }, []);
  useEffect(() => {
    window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
    const id = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(id);
  }, [pathname]);
  return null;
}
