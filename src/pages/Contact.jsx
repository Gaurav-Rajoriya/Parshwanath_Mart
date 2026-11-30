import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { site } from "../config/site";
import { products } from "../data/products";
import { Btn, Eyebrow, Photo, Split, usePageMeta } from "../components/Bits";

// Defined OUTSIDE Contact so inputs are not remounted (and cleared) on re-render.
// `name` is the label FormSubmit puts in the email; the DOM id is a safe slug of it.
const slug = (n) => n.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");
const Field = ({ name, label, hint, err, optional, children }) => {
  const id = slug(name);
  const props = { id, name, "aria-invalid": !!err, "aria-describedby": err ? `${id}-e` : hint ? `${id}-h` : undefined };
  return (
    <div className={`field${err ? " bad" : ""}`}>
      <label htmlFor={id}>{label}{optional && <small> (optional)</small>}</label>
      {children(props)}
      {hint && !err && <span className="hint" id={`${id}-h`}>{hint}</span>}
      {err && <em className="err" id={`${id}-e`} role="alert">{err}</em>}
    </div>);
};

const rules = {
  "Full Name": (v) => (v.length < 2 ? "Please enter your full name." : ""),
  "Business Email": (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter a valid email address, for example name@company.com."),
  "Phone / WhatsApp": (v) => (/^\+?[\d\s()-]{7,20}$/.test(v) && v.replace(/\D/g, "").length >= 7 ? "" : "Enter a phone number with country code, for example +91 98765 43210."),
  Country: (v) => (v.length < 2 ? "Please tell us your country." : ""),
  "Product of Interest": (v) => (v ? "" : "Please choose a product."),
  Message: (v) => (v.length < 10 ? "Please add a few words about what you need (at least 10 characters)." : ""),
};
const validate = (d) => {
  const e = {};
  Object.entries(rules).forEach(([k, fn]) => { const m = fn(String(d.get(k) || "").trim()); if (m) e[k] = m; });
  return e;
};

export default function Contact() {
  usePageMeta("Contact & Business Enquiry", "Send a bulk or export enquiry to PARSHWANATH MART: product, quantity, destination and requirements.");
  const [params] = useSearchParams();
  const pre = products.find((p) => p.slug === params.get("product"))?.name || "";
  const [status, setStatus] = useState("idle"), [errors, setErrors] = useState({});
  const form = useRef(null);
  const configured = Boolean(site.formSubmitEmail);

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "sending" || !configured) return;
    const data = new FormData(form.current);
    if (data.get("_honey")) return; // spam trap
    const errs = validate(data); setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) { form.current.querySelector(`[name="${first}"]`)?.focus(); return; }
    setStatus("sending");
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(site.formSubmitEmail)}`, { method: "POST", headers: { Accept: "application/json" }, body: data });
      const j = await r.json().catch(() => ({}));
      if (r.ok && String(j.success) === "true") { setStatus("ok"); form.current.reset(); } else setStatus("err");
    } catch { setStatus("err"); }
  }

  return (<>
    <section className="phero small">
      <div className="phero-shade" aria-hidden="true" />
      <div className="wrap phero-in">
        <Eyebrow light>Contact &amp; business enquiry</Eyebrow>
        <Split as="h1" text="Tell us what you need." onScroll={false} />
        <p className="lead">{site.name}, {site.location}. Wholesale and export enquiries are answered by the business directly.</p>
      </div>
    </section>
    <section className="wrap sec contact">
      <div className="cform">
        {status === "ok" ? (
          <div className="msg ok done" role="status" tabIndex="-1" ref={(el) => el?.focus()}>
            <h2>Thank you. Your enquiry has been sent.</h2>
            <p>The business will review your requirement and reply to the email address you provided.</p>
            <button type="button" className="btn outline" onClick={() => setStatus("idle")}>Send another enquiry</button>
          </div>
        ) : (
          <form ref={form} onSubmit={onSubmit} noValidate key={pre} aria-describedby="form-state">
            <h2>Business enquiry form</h2>
            <input type="hidden" name="_subject" value="New Bulk Product Enquiry - PARSHWANATH MART" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="text" name="_honey" tabIndex="-1" autoComplete="off" className="honey" aria-hidden="true" />
            <div className="fgrid">
              <Field name="Full Name" label="Full name *" err={errors["Full Name"]}>{(p) => <input {...p} type="text" autoComplete="name" />}</Field>
              <Field name="Company Name" label="Business name" optional>{(p) => <input {...p} type="text" autoComplete="organization" />}</Field>
              <Field name="Business Email" label="Email *" err={errors["Business Email"]}>{(p) => <input {...p} type="email" autoComplete="email" inputMode="email" />}</Field>
              <Field name="Phone / WhatsApp" label="Phone / WhatsApp *" err={errors["Phone / WhatsApp"]}>{(p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" />}</Field>
              <Field name="Country" label="Country *" err={errors.Country}>{(p) => <input {...p} type="text" autoComplete="country-name" />}</Field>
              <Field name="Product of Interest" label="Product of interest *" err={errors["Product of Interest"]}>{(p) => (
                <select {...p} defaultValue={pre}>
                  <option value="" disabled>Select a product</option>
                  {[...products.map((x) => x.name), "Multiple Products", "Other"].map((o) => <option key={o} value={o}>{o}</option>)}
                </select>)}</Field>
            </div>
            <Field name="Required Quantity" label="Quantity or requirements" optional hint="For example: quantity, packing preference, destination, timing.">{(p) => <input {...p} type="text" />}</Field>
            <Field name="Message" label="Message *" err={errors.Message}>{(p) => <textarea {...p} rows="5" />}</Field>
            <button className="btn gold" type="submit" disabled={status === "sending" || !configured}>{status === "sending" ? "Sending…" : "Send Enquiry"}<span className="arr" aria-hidden="true">→</span></button>
            <div id="form-state" aria-live="polite">
              {!configured && <p className="msg warn">This form is not active yet. Add the receiving email address (see README, “Activate the enquiry form”).</p>}
              {status === "err" && <p className="msg bad" role="alert">We could not send your enquiry. Please check your connection and try again.</p>}
            </div>
          </form>
        )}
      </div>
      <aside className="cside">
        <Photo id="contact-side" ratio="4/5" />
        <h3>{site.name}</h3><p>{site.location}</p>
        {site.contactEmail && <p><a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></p>}
        {site.phone && <p><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>}
        <p className="muted-note">Choosing a product from its page pre-selects it here. Include destination and packing preferences so the reply can be specific.</p>
        <Btn to="/products" kind="outline">Browse products</Btn>
      </aside>
    </section>
  </>);
}
