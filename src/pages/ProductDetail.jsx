import { Navigate, useParams } from "react-router-dom";
import { bySlug, categories, packagingNote, products } from "../data/products";
import { Btn, CtaBand, Eyebrow, Photo, ProductCard, Reveal, SectionHead, Split, usePageMeta } from "../components/Bits";

function ProductView({ p }) {
  usePageMeta(p.name, `${p.short} Send a bulk enquiry to PARSHWANATH MART.`);
  const cat = categories.find((c) => c.id === p.category);
  const related = products.filter((x) => x.slug !== p.slug && (x.category === p.category)).concat(products.filter((x) => x.slug !== p.slug && x.category !== p.category)).slice(0, 3);
  return (<>
    <section className="pd-hero" style={{ "--accent": p.accent }}>
      <div className="wrap pd-grid">
        <div>
          <Eyebrow light>{cat?.label}{p.hindi ? ` · ${p.hindi}` : ""}</Eyebrow>
          <Split as="h1" text={p.name} onScroll={false} />
          <p className="lead">{p.tagline}</p>
          <div className="row"><Btn to={`/contact?product=${p.slug}`} kind="gold">Enquire About {p.name.replace(/ \(.*\)/, "")}</Btn><Btn to="/products" kind="ghost">All products</Btn></div>
        </div>
        <Photo id={p.heroImg} ratio="4/3" eager parallax />
      </div>
    </section>

    <section className="wrap sec split">
      <div><Eyebrow>Introduction</Eyebrow><Split text={`About ${p.name.replace(/ \(.*\)/, "")}`} />
        <Reveal>{p.intro.map((t) => <p className="lead2" key={t.slice(0, 20)}>{t}</p>)}</Reveal></div>
      <aside className="glance"><h2>At a glance</h2>
        <dl><div><dt>Category</dt><dd>{cat?.label}</dd></div><div><dt>Form</dt><dd>{p.form}</dd></div><div><dt>Supply basis</dt><dd>Wholesale and export enquiries</dd></div><div><dt>Packaging</dt><dd>{packagingNote}</dd></div></dl>
      </aside>
    </section>

    <section className="sec soft"><div className="wrap">
      <SectionHead eyebrow="Key characteristics" title="What to look for" />
      <div className="traits">{p.traits.map(([t, d]) => <Reveal key={t} className="trait"><h3>{t}</h3><p>{d}</p></Reveal>)}</div>
    </div></section>

    <section className="wrap sec split rev">
      <Photo id={p.detailImg} ratio="4/5" parallax />
      <div><Eyebrow>Applications</Eyebrow><Split text="Where it is used" />
        <Reveal><ul className="uses">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul></Reveal></div>
    </section>

    <section className="band dark sec"><div className="wrap two">
      <div><Eyebrow light>Sourcing and quality</Eyebrow><Split text="Sourcing considerations" />
        <Reveal><dl className="stack">{p.sourcing.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></Reveal></div>
      <div><Eyebrow light>Handling and storage</Eyebrow><Split text="Keeping it in condition" />
        <Reveal><dl className="stack">{p.handling.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></Reveal></div>
    </div></section>

    <section className="wrap sec note-sec"><p>General product guidance on this page describes the commodity, not a guaranteed specification. {p.prompt}</p></section>

    <section className="wrap sec"><SectionHead eyebrow="Related products" title="Also in the catalogue" />
      <div className="pgrid">{related.map((r) => <ProductCard key={r.slug} p={r} />)}</div></section>
    <CtaBand title={`Enquire about ${p.name.replace(/ \(.*\)/, "")}`} text={p.prompt} label="Send a Product Enquiry" to={`/contact?product=${p.slug}`} />
  </>);
}

export default function ProductDetail() {
  const { slug } = useParams();
  const p = bySlug(slug);
  if (!p) return <Navigate to="/products" replace />;
  return <ProductView key={p.slug} p={p} />; // key remounts so headings and scroll animations restart per product
}
