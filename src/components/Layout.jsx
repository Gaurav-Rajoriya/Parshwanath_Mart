import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { site, nav } from "../config/site";
import { products } from "../data/products";
import { Btn, Split } from "./Bits";

const hide = (e) => { e.currentTarget.style.display = "none"; };
const Logo = () => (
  <Link to="/" className="brand" aria-label={`${site.name} home`}>
    <img src={site.logo} alt="" width="44" height="44" onError={hide} />
    <span>{site.name}</span>
  </Link>
);

function NavDropdown({ to, label }) {
  const [off, setOff] = useState(false);
  return (
    <div
      className={`dd${off ? " off" : ""}`}
      onClick={() => { setOff(true); document.activeElement?.blur?.(); }}  // close + drop focus
      onMouseLeave={() => setOff(false)}                                    // allow hover to open it again
    >
      <NavLink to={to}>{label}</NavLink>
      <div className="dd-menu">
        {products.map((p) => <Link key={p.slug} to={`/products/${p.slug}`}>{p.name}</Link>)}
      </div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { // toggles a class directly: no React re-render on scroll
    const on = () => header.current?.classList.toggle("scrolled", window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => { document.removeEventListener("keydown", onKey); document.documentElement.classList.remove("menu-open"); };
  }, [open]);
  return (
    <header className="nav" ref={header}>
      <div className="nav-in">
        <Logo />
        <button className="burger" aria-expanded={open} aria-controls="site-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><i /><i /><i /></button>
        <nav id="site-nav" className={open ? "open" : ""} aria-label="Primary">
          {nav.map(([to, label]) => to === "/products"
  ? <NavDropdown key={to} to={to} label={label} />
  : <NavLink key={to} to={to} end={to === "/"} className={to === "/contact" ? "nav-cta" : undefined}>{label}</NavLink>)}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-intro">
            <Logo />
            <p>A trading house for agricultural commodities and spices, working from {site.location} with wholesalers, importers and distributors who buy in bulk.</p>
            <Btn to="/contact" kind="gold">Start a Business Enquiry</Btn>
          </div>
          <div><h4>Explore</h4>{nav.filter(([to]) => to !== "/contact").map(([to, l]) => <Link key={to} to={to}>{l}</Link>)}</div>
          <div><h4>Products</h4>{products.map((p) => <Link key={p.slug} to={`/products/${p.slug}`}>{p.name}</Link>)}</div>
          <div>
            <h4>Contact</h4>
            <p>{site.location}</p>
            {site.contactEmail && <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}
            {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>}
            <Link to="/contact">Enquiry form</Link>
          </div>
        </div>
        <div className="foot-mark" aria-hidden="true"><Split as="p" text={site.name} /></div>
        <div className="foot-bar">
          <small>© {new Date().getFullYear()} {site.name}. <a href="https://export4tradeindia.com/" target="_blank"> All rights reserved by {site.memberName}</a></small>
          {site.memberLogo && <img src={site.memberLogo} alt={`Member of ${site.memberName}`} height="44" onError={hide} />}
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  const { pathname } = useLocation();
  return (<>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar />
    <main id="main" key={pathname} className="page">{children}</main>
    <Footer />
  </>);
}
