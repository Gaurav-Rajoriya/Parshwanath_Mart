import { site } from "../config/site";
import { categories, products } from "../data/products";
import { Btn, CtaBand, Eyebrow, PageHero, Photo, Reveal, SectionHead, Split, usePageMeta } from "../components/Bits";

const values = [
  ["Honest communication", "We say what we can confirm and are plain about what we cannot."],
  ["Reliability", "Follow-through matters more to a business buyer than any slogan."],
  ["Respect for the crop", "Agricultural goods are seasonal and variable. We treat that as a fact to plan around."],
  ["Long-term thinking", "We would rather build a lasting trading relationship than win a single order."],
];
export default function About() {
  usePageMeta("About Us", `${site.name} is an agricultural commodities and spices trading business based in ${site.location}.`);
  return (<>
    <PageHero eyebrow="About us" title="Agriculture, supplied with care." intro=" Parshwanath Mart delivers premium agricultural products and spices with a commitment to quality, freshness, and reliability." image="about-hero" />

    <section className="wrap sec split">
      <div><Eyebrow>The company</Eyebrow><Split text="A trading business with an agricultural focus." />
        <Reveal><p className="lead2">We supply agricultural commodities and spices to domestic and international buyers, concentrating on bulk supply and export enquiries. Our work sits between the farm economy and the businesses that depend on it: wholesalers, importers, distributors and packers.</p>
          <p className="lead2">Rather than carry an unfocused catalogue, we concentrate on six products we can describe properly, so that every conversation with a buyer is informed and specific.</p></Reveal></div>
      <Photo id="about-fields" ratio="3/2" parallax />
    </section>

    <section className="band dark sec"><div className="wrap two">
      <div><Eyebrow light>Vision</Eyebrow><Split text="Connecting Indian agriculture with buyers worldwide." />
        <Reveal><p className="lead">Our goal is to be a trading partner that business buyers around the world can approach with confidence for agricultural products from India.</p></Reveal></div>
      <div><Eyebrow light>Mission</Eyebrow><Split text="Dependable supply, honestly described." />
        <Reveal><p className="lead">To supply agricultural commodities and spices with clear communication, a careful approach to quality, and a commitment to the long-term relationships that sustain trade.</p></Reveal></div>
    </div></section>

    <section className="wrap sec">
      <SectionHead eyebrow="Agricultural product focus" title="Three families of produce">Each family behaves differently in the field, in storage and in the market, so we treat them as distinct disciplines.</SectionHead>
      <div className="cats">{categories.map((c, i) => (
        <Reveal key={c.id} className="cat"><span className="num">0{i + 1}</span><div><h3>{c.label}</h3><p>{c.blurb}</p></div>
          <ul>{products.filter((p) => p.category === c.id).map((p) => <li key={p.slug}>{p.name}</li>)}</ul></Reveal>))}</div>
    </section>

    <section className="sec soft"><div className="wrap two">
      <div><Eyebrow>Sourcing philosophy</Eyebrow><Split text="Start from the purpose." />
        <Reveal><p className="lead2">We believe good sourcing begins with understanding what the buyer will do with a commodity. Crushing, repacking, retail and food service all weigh the same product differently, so we ask about use before we discuss specifics.</p></Reveal></div>
      <div><Eyebrow>Quality approach</Eyebrow><Split text="Careful, and candid about limits." />
        <Reveal><p className="lead2">We aim for consistency and reliability. Grades, handling standards and documentation are provided to buyers directly on enquiry, and we do not publish claims that we cannot support.</p><Btn to="/quality-sourcing" kind="outline">Read about quality &amp; sourcing</Btn></Reveal></div>
    </div></section>

    <section className="wrap sec">
      <SectionHead eyebrow="Business values" title="How we like to work" />
      <div className="traits four">{values.map(([t, d]) => <Reveal key={t} className="trait"><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
    </section>

    <section className="wrap sec commit">
      <Eyebrow>Commitment to customers</Eyebrow>
      <Split text="Every enquiry is read by the business." />
      <Reveal><p className="lead2">Tell us your product, quantity, destination and any specific requirements. We respond to wholesale and export enquiries directly, and we would rather ask a clarifying question than assume.</p></Reveal>
    </section>
    <CtaBand title="Let's talk about your requirement" label="Send an Enquiry" />
  </>);
}
