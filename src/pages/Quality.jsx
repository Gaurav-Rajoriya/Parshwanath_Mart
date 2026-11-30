import { CtaBand, Eyebrow, PageHero, Photo, Reveal, SectionHead, Split, usePageMeta } from "../components/Bits";

const steps = [
  ["Product selection", "Every lot begins with the question of purpose. Whether the goods are headed for crushing, repacking, retail or food service decides which qualities matter most, so selection starts with the buyer's brief rather than with whatever is on hand."],
  ["Raw material sourcing", "Our products originate from agricultural supply networks. Source details are shared with buyers on request.", "q-sourcing"],
  ["Sorting and grading", "Produce is typically cleaned and sorted by size, colour and condition so that a lot is consistent within itself. The standard applied to any specific order is discussed with the buyer, not assumed.", "q-grading"],
  ["Handling and storage", "Dryness, airflow and cleanliness protect commodities between harvest and dispatch. Spices and seeds need protection from moisture and odour; fresh produce needs ventilation.", "q-storage"],
  ["Packaging considerations", "Packing should suit the product and the journey: breathable for fresh produce, moisture-resistant for powders. Preferred packing formats can be discussed with each enquiry.", "q-packaging"],
  ["Quality documentation", "Documentation requirements differ by market. Tell us which documents your buyers or authorities expect, and we will discuss what can be provided."],
  ["Supplier coordination", "Working with supply networks means coordinating on timing, quantity and condition. Clear, early communication prevents surprises at the point of dispatch."],
  ["Customer requirements", "Your standards come first. Share your specification, reference sample or intended use, and we will tell you plainly how well we can meet it."],
];
export default function Quality() {
  usePageMeta("Quality & Sourcing", "How PARSHWANATH MART approaches product selection, sourcing, sorting, handling, storage and packaging for agricultural commodities and spices.");
  return (<>
    <PageHero eyebrow="Quality & sourcing" title="Consistency you can plan around." intro="A walk through how we think about selecting, handling and supplying agricultural commodities and spices." image="quality-hero" />

    <section className="wrap sec how">
      <div><Eyebrow>How to read this page</Eyebrow><Split text="Approach, not claims." /></div>
      <Reveal><p className="lead2">This page describes our approach to quality and the considerations that apply to these commodities in general. It deliberately does not publish grades, test values, certifications or capacity figures. Where such specifics apply to an order, they are shared directly with the buyer so they can be checked.</p></Reveal>
    </section>

    <section className="wrap sec">
      <SectionHead eyebrow="The quality journey" title="Eight considerations, in order" />
      <ol className="qsteps">{steps.map(([t, d, img], i) => (
        <li key={t} className={`${img ? "has-img" : ""}${i % 2 ? " flip" : ""}`}>
          <div><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></div>
          {img && <Photo id={img} ratio="3/2" parallax />}
        </li>))}</ol>
    </section>

    <section className="band dark sec"><div className="wrap two">
      <div><Eyebrow light>What we share on enquiry</Eyebrow><Split text="Specifics, shared directly." />
        <Reveal><p className="lead">Grades, handling standards, packing formats and available documentation are discussed with the buyer for each order. That keeps the information current and checkable.</p></Reveal></div>
      <Reveal><ul className="ticks"><li>Product variety and form</li><li>Handling and packing preferences</li><li>Documentation your market requires</li><li>Timing and availability for the season</li></ul></Reveal>
    </div></section>
    <CtaBand title="Have a specification to meet?" text="Send us your requirement and we will tell you plainly how we can respond." label="Send an Enquiry" />
  </>);
}
