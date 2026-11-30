import { useState } from "react";
import { categories, products } from "../data/products";
import { CtaBand, PageHero, ProductCard, SectionHead, usePageMeta } from "../components/Bits";

export default function Products() {
  usePageMeta("Product Catalogue", "Soybean seeds, cumin seeds, fresh onion, red chilli powder, turmeric powder and coriander powder for wholesale and export buyers.");
  const [cat, setCat] = useState("all");
  const list = cat === "all" ? products : products.filter((p) => p.category === cat);
  return (<>
    <PageHero eyebrow="Product catalogue" title="Six commodities, each described on its own terms." intro="Seeds, fresh produce and ground spices for wholesale and export buyers. Choose a product to read about its character, handling and storage." image="g-whole-spices" />
    <section className="wrap sec">
      <SectionHead eyebrow="Browse" title="The Catalogue" />
      <div className="filters" role="group" aria-label="Filter products by category">
        {[{ id: "all", label: "All products" }, ...categories].map((c) => (
          <button key={c.id} type="button" className={cat === c.id ? "on" : ""} aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</button>))}
      </div>
      <div className="pgrid">{list.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
    </section>
    <CtaBand title="Can't see exactly what you need?" text="Describe your requirement, including combinations of products, and we will respond." label="Send an Enquiry" />
  </>);
}
