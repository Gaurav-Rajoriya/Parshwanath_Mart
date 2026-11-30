import { useEffect, useRef } from "react";
import { images } from "../config/images";
import { lockScroll, unlockScroll } from "./Smooth";
import { Photo } from "./Bits";

// Accessible full-screen viewer: Esc closes, ←/→ navigate, swipe on touch, focus trapped and restored, scroll locked.
export default function Lightbox({ items, index, onClose, onIndex }) {
  const box = useRef(null), touch = useRef(null);
  const n = items.length, cur = items[index];
  const go = (d) => onIndex((index + d + n) % n);
  useEffect(() => {
    const opener = document.activeElement;
    lockScroll();
    box.current?.querySelector("button")?.focus();
    return () => { unlockScroll(); opener?.focus?.(); };
  }, []);
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        const f = box.current.querySelectorAll("button"); if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });
  useEffect(() => { // preload neighbours so next/prev feels instant
    [1, -1].forEach((d) => { const m = images[items[(index + d + n) % n].id]; if (m) { const i = new Image(); i.src = m.src; } });
  }, [index, items, n]);
  const meta = images[cur.id];
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label="Image viewer" ref={box}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { if (touch.current == null) return; const dx = e.changedTouches[0].clientX - touch.current; touch.current = null; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
      <button className="lb-close" onClick={onClose} aria-label="Close viewer">✕</button>
      <button className="lb-nav prev" onClick={() => go(-1)} aria-label="Previous image">←</button>
      <button className="lb-nav next" onClick={() => go(1)} aria-label="Next image">→</button>
      <figure className="lb-fig">
        <Photo key={cur.id} id={cur.id} ratio="3/2" reveal={false} className="lb-photo" eager />
        <figcaption><b>{cur.cat}</b> {meta?.alt} <span>{index + 1} / {n}</span></figcaption>
      </figure>
    </div>
  );
}
