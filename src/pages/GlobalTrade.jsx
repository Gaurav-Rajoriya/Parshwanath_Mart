import { CtaBand, Eyebrow, PageHero, Photo, Reveal, SectionHead, Split, usePageMeta } from "../components/Bits";

const flow = [
  ["Send your brief", "Share product, quantity, destination and any specific requirements through the enquiry form."],
  ["Business review", "The business reads your enquiry and replies directly, asking questions where something is unclear."],
  ["Discuss the details", "Specifications, packing, documentation and timing are discussed for your order."],
  ["Agree and proceed", "Commercial terms are agreed directly between the business and the buyer."],
];
const brief = ["Product and form required", "Quantity, and whether the need is one-off or recurring", "Destination country or port", "Preferred packing format", "Target timing", "Documents your market requires", "Your company and contact details"];
export default function GlobalTrade() {
  usePageMeta("Global Trade", "Bulk and export enquiries for Indian agricultural commodities and spices. Brief PARSHWANATH MART on product, quantity, destination and packing.");
  return (<>
    <PageHero eyebrow="Global trade" title="Agricultural trade, handled as a business conversation." intro="Professional B2B enquiry handling for importers, overseas distributors and wholesale buyers." image="trade-hero" />

    <section className="wrap sec split">
      <div><Eyebrow>International supply vision</Eyebrow><Split text="From Indian farms to buyers abroad." />
        <Reveal><p className="lead2">Our aim is to connect agricultural products from India with business buyers worldwide. International trade rewards clarity: the clearer the brief, the faster a useful answer can follow.</p>
          <p className="lead2">We therefore treat each overseas enquiry as a conversation about your market, your requirements and the practicalities of moving goods, not as a catalogue transaction.</p></Reveal></div>
      <Photo id="t-containers" ratio="3/2" parallax />
    </section>

    <section className="sec soft"><div className="wrap">
      <SectionHead eyebrow="How an enquiry works" title="Four steps from brief to agreement" />
      <ol className="flow">{flow.map(([t, d], i) => <Reveal key={t} className="flow-step"><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></Reveal>)}</ol>
    </div></section>

    <section className="wrap sec split rev">
      <Photo id="t-warehouse" ratio="3/2" parallax />
      <div><Eyebrow>Commercial coordination</Eyebrow><Split text="Packing and shipment, discussed openly." />
        <Reveal><p className="lead2">Packaging choices and shipment arrangements affect condition on arrival, especially for fresh produce and moisture-sensitive powders. We discuss these with each buyer and do not publish shipping volumes, routes or partners on this site.</p></Reveal></div>
    </section>

    <section className="band dark sec"><div className="wrap two">
      <div><Eyebrow light>To help us respond quickly</Eyebrow><Split text="What to include in your enquiry." />
        <Reveal><p className="lead">A complete brief shortens the conversation. If you are unsure of a detail, send what you have and we will ask for the rest.</p></Reveal></div>
      <Reveal><ul className="ticks">{brief.map((b) => <li key={b}>{b}</li>)}</ul></Reveal>
    </div></section>

    <CtaBand title="Ready to brief us?" text="International and domestic bulk buyers are equally welcome." label="Send a Trade Enquiry" />
  </>);
}
