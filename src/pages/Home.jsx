import { Link } from "react-router-dom";
import { categories, products, bySlug } from "../data/products";
import { site } from "../config/site";
import { Btn, CtaBand, Eyebrow, Photo, Reveal, SectionHead, Split, usePageMeta } from "../components/Bits";
import Hero from "../components/Hero";

const featured = ["cumin-seeds", "fresh-onion", "turmeric-powder"].map(bySlug);
const journey = [
  ["story-field", "Growing", "Seeds, bulbs and spices begin as field crops. Variety, soil and season set the character of what is harvested."],
  ["story-harvest", "Harvest", "Timing and careful hand or machine harvesting protect the crop before it ever reaches a buyer."],
  ["story-sorting", "Sorting and grading", "Produce is cleaned and sorted so size, colour and condition are consistent within a lot."],
  ["story-packing", "Packing and dispatch", "Dry, sound packing and an agreed route keep a lot in condition until it is received."],
];
const why = [
  ["A focused agricultural range", "Six commodities across seeds, fresh produce and ground spices, discussed in real depth rather than as a long generic list."],
  ["Several products, one conversation", "Combine commodities in a single enquiry instead of approaching separate suppliers for each."],
  ["Built for business buyers", "Our approach is wholesale-first: wholesalers, importers and distributors are who we write for."],
  ["Product-specific enquiries", "Every product page leads to an enquiry form that already knows which commodity you are asking about."],
  ["Direct communication", "Enquiries are answered by the business directly, so requirements do not get lost between departments."],
  ["Attention to sourcing and quality", "Selection, handling and documentation are discussed openly. Specifics are shared on enquiry, never guessed."],
];
const strip = ["g-landscape-2", "g-whole-spices", "g-bulk-grain", "g-onion-crate"];

export default function Home() {
  usePageMeta("", "PARSHWANATH MART supplies agricultural commodities and spices to wholesale, import and distribution buyers from Jhalawar, Rajasthan. Send a business enquiry.");
  return (<>
    <Hero />

    <section className="wrap sec intro" id="intro">
      <div className="intro-copy">
        <Eyebrow>Who we are</Eyebrow>
        <Split text="A supplier built for serious buyers." />
        <Reveal>
          <p className="lead2">{site.name} trades in agricultural products and spices for domestic and international markets. We work with wholesalers, importers and distributors who value dependable communication and lasting relationships, and we keep our range focused on commodities we can discuss in real depth.</p>
          <dl className="facts">
            <div><dt>Based in</dt><dd>{site.location}</dd></div>
            <div><dt>Range</dt><dd>Seeds, fresh produce and ground spices</dd></div>
            <div><dt>Approach</dt><dd>Enquiry-led bulk supply</dd></div>
          </dl>
          <Btn to="/about" kind="outline">About the company</Btn>
        </Reveal>
      </div>
      <Photo id="intro-spices" ratio="4/5" parallax />
    </section>

    <section className="sec soft">
      <div className="wrap">
        <SectionHead eyebrow="Featured commodities" title="Three commodities, close up">Texture, colour and condition are how buyers first judge a commodity. Here are three of the six we supply.</SectionHead>
        <div className="feat">{featured.map((p) => (
          <Link key={p.slug} to={`/products/${p.slug}`} className="feat-card" style={{ "--accent": p.accent }}>
            <Photo id={p.detailImg} ratio="4/5" />
            <div><span>{p.form}</span><h3>{p.name}</h3><p>{p.tagline}</p><b>View product →</b></div>
          </Link>))}</div>
      </div>
    </section>

    <section className="wrap sec">
      <SectionHead eyebrow="Product categories" title="Find the commodity by family" />
      <div className="cats">{categories.map((c, i) => (
        <Reveal key={c.id} className="cat">
          <span className="num">0{i + 1}</span>
          <div><h3>{c.label}</h3><p>{c.blurb}</p></div>
          <ul>{products.filter((p) => p.category === c.id).map((p) => <li key={p.slug}><Link to={`/products/${p.slug}`}>{p.name}</Link></li>)}</ul>
        </Reveal>))}</div>
    </section>

    <section className="band dark sec">
      <div className="wrap split">
        <Photo id="home-sourcing" ratio="4/5" parallax />
        <div>
          <Eyebrow light>Sourcing and quality philosophy</Eyebrow>
          <Split text="Choose the right lot for the right purpose." />
          <Reveal>
            <p className="lead">Quality begins with matching a lot to what the buyer will do with it. Specific grades, handling standards and documentation are shared directly with buyers on enquiry rather than claimed in general terms.</p>
            <ul className="ticks">
              <li><b>Start with your use.</b> A crusher, a packer and a retailer each judge the same commodity differently.</li>
              <li><b>Judge the lot, not the label.</b> Appearance, aroma and condition are what count when goods arrive.</li>
              <li><b>Say only what can be confirmed.</b> If we cannot confirm something, we will tell you so.</li>
            </ul>
            <Btn to="/quality-sourcing" kind="ghost">Quality &amp; sourcing</Btn>
          </Reveal>
        </div>
      </div>
    </section>

    <section className="wrap sec">
      <SectionHead eyebrow="Field to dispatch" title="How these commodities reach a buyer">A general view of the journey these commodities typically take. Practices for any specific order are confirmed on enquiry.</SectionHead>
      <ol className="journey">{journey.map(([img, t, d], i) => (
        <li key={t}><Photo id={img} ratio="3/4" /><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>))}</ol>
    </section>

    <section className="sec soft">
      <div className="wrap why">
        <div className="why-side"><Photo id="why-side" ratio="4/5" parallax /></div>
        <div>
          <SectionHead eyebrow="Why choose Parshwanath Mart" title="What working with us looks like" />
          <ol className="why-list">{why.map(([t, d], i) => (<Reveal key={t} className="why-item"><span className="num">0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></Reveal>))}</ol>
          <div className="cred"><span>Business credentials</span>
            <p>{site.name} is a listed member of {site.memberName}.</p>
            {site.memberLogo && <img src={site.memberLogo} alt={`Member of ${site.memberName}`} height="48" onError={(e) => { e.currentTarget.style.display = "none"; }} />}</div>
        </div>
      </div>
    </section>

    <section className="wrap sec split trade-tease">
      <div>
        <Eyebrow>Global Trade</Eyebrow>
        <Split text="International enquiries are welcome." />
        <Reveal><p className="lead2">Importers and overseas distributors can brief us directly on product, quantity, destination and packing preferences. We discuss shipment and coordination requirements case by case.</p><Btn to="/global-trade" kind="solid">Global Trade</Btn></Reveal>
      </div>
      <Photo id="t-port" ratio="3/2" parallax />
    </section>

    <section className="wrap sec">
      <SectionHead eyebrow="Gallery" title="Agriculture in pictures" />
      <div className="strip">{strip.map((id) => <Photo key={id} id={id} ratio="1/1" />)}</div>
      <div className="strip-cta"><Btn to="/gallery" kind="outline">Open the gallery</Btn></div>
    </section>

    <CtaBand title="Planning a bulk or export order?" text="Tell us the product, quantity and destination. The business replies directly." label="Send a Business Enquiry" />
  </>);
}
