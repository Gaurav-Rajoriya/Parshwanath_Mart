// Business configuration. Empty values are never shown on the site and never invented.
// Optional build-time overrides (set in a local .env file or your host's env settings):
//   VITE_FORMSUBMIT_EMAIL, VITE_CONTACT_EMAIL, VITE_CONTACT_PHONE
const env = import.meta.env || {};
export const site = {
  name: "PARSHWANATH MART",
  short: "Parshwanath Mart",
  location: "Plot No. 07, Anmol Township, Village Gopalpura, Jhalawar, Jhalawar, Rajasthan, 326001",
  tagline: "Quality Grown. Globally Sourced.",
  contactEmail: env.VITE_CONTACT_EMAIL || "jainsXXXXnshu7472@gmail.com",      // shown in footer + contact page
  phone: env.VITE_CONTACT_PHONE || "94XXXX7472",             // shown in footer + contact page
  formSubmitEmail: env.VITE_FORMSUBMIT_EMAIL || "jainsudhanshu7472@gmail.com", // receives enquiries (FormSubmit); can differ from contactEmail
  // Company-supplied logos (hosted by the business / its trade-portal membership). Download into
  // public/assets and change these to /assets/... for reliability.
  logo: "https://export4tradeindia.com/vendor/company_logo/company_WhatsApp_Image_2026-11-24_at_2_53_20_PM_6b055b97a6e0a.jpeg",
  memberLogo: "https://ms-export.co.in/wp-content/uploads/2024/01/MEMBER-OF-2.png",
  memberName: "Export 4 Trade India",
};
export const nav = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/products", "Products"],
  ["/quality-sourcing", "Quality & Sourcing"],
  ["/global-trade", "Global Trade"],
  ["/gallery", "Gallery"],
  ["/contact", "Contact & Enquiry"],
];
