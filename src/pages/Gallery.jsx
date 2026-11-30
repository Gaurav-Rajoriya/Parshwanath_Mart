import { useState } from "react";
import { images } from "../config/images";
import Lightbox from "../components/Lightbox";
import { CtaBand, PageHero, Photo, SectionHead, usePageMeta } from "../components/Bits";

const cats = {
  "Agricultural landscapes": ["hero-field", "about-fields", "g-landscape-2"],
  "Agricultural commodities": ["soybean-detail", "onion-detail", "g-bulk-grain"],
  "Spices and seeds": ["cumin-detail", "chilli-detail", "turmeric-detail", "coriander-detail", "g-whole-spices"],
  "Fresh produce": ["onion-hero", "g-onion-crate"],
  "Processing and handling": ["story-harvest", "story-sorting", "q-grading", "q-packaging"],
  "Warehousing and logistics": ["t-warehouse", "t-containers", "t-port"],
};
const all = Object.entries(cats).flatMap(([cat, ids]) => ids.map((id) => ({ id, cat })));
export default function Gallery() {
  usePageMeta("Gallery", "A visual look at agricultural landscapes, commodities, spices, fresh produce, handling and logistics.");
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const items = filter === "All" ? all : all.filter((i) => i.cat === filter);
  return (<>
    <PageHero eyebrow="Gallery" title="The world these commodities come from." intro="Landscapes, textures and handling, in pictures." image="g-landscape-2" />
    <section className="wrap sec">
      <SectionHead eyebrow="Visual stories" title="Browse by theme" />
      <p className="muted-note first">The photographs in this gallery are illustrative editorial photography. None is presented as company premises, staff, products in company packaging or achievements, unless its caption says so.</p>
      <div className="filters" role="group" aria-label="Filter gallery by theme">
        {["All", ...Object.keys(cats)].map((c) => <button key={c} type="button" className={filter === c ? "on" : ""} aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>)}
      </div>
      <ul className="ggrid">{items.map((it, i) => (
        <li key={it.id}><button type="button" onClick={() => setOpen(i)} aria-label={`Open image: ${images[it.id]?.alt || it.id}`}>
          <Photo id={it.id} ratio="4/3" reveal={false} /><span>{it.cat}</span></button></li>))}</ul>
    </section>
    {open != null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    <CtaBand title="Interested in these commodities?" text="Tell us what you need and we will respond directly." label="Send an Enquiry" />
  </>);
}
