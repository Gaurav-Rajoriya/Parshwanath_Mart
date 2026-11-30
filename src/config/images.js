// CENTRAL IMAGE MANIFEST — every photograph on the site is referenced by id from here.
// To finalise an image: save the chosen photo as the file named in `src` (JPG/WebP, ~1600px wide),
// then set status to "verified", fill `credit` + `licenceUrl`, and update `alt` to describe the real photo.
// Nothing here is a verified URL. `search` is a suggested Unsplash/Freepik search phrase, not a link.
// kind "stock"   = illustrative editorial photography (never presented as company evidence)
// kind "company" = genuine company photograph (none supplied yet)
const I = (src, alt, used, search, tone, ratio = "4/3") => ({
  src: `/assets/photos/${src}`, alt, used, search, tone, ratio,
  kind: "stock", source: "Unsplash or Freepik (to be selected)", credit: "", licenceUrl: "", status: "needs-verification",
});
export const images = {
  "hero-field": I("hero-field.jpeg", "Golden agricultural fields at sunrise", "Home hero", "wheat or crop field sunrise India farmland", "#31503a", "4/5"),
  "intro-spices": I("intro-spices.png", "Close-up of assorted ground spices in bowls", "Home introduction", "ground spices bowls top view turmeric chilli coriander", "#7a5a2a", "4/5"),
  "home-sourcing": I("home-sourcing.png", "Hands sorting dried agricultural produce by hand", "Home sourcing & quality band", "hands sorting seeds grains close up", "#4a4636", "4/5"),
  "why-side": I("why-side.png", "Sacks of agricultural commodities stacked in a store", "Home why choose us", "sacks grain stacked storage", "#5a4d38", "4/5"),

  "soybean-hero": I("soybean-hero.png", "Pile of dry soybeans, close-up", "Soybean page hero; catalogue card", "soybeans close up macro dry", "#b9a272", "4/3"),
  "soybean-detail": I("soybean-detail.png", "Soybeans held in an open hand", "Soybean page detail; gallery", "soybeans in hand harvest", "#a8955f", "4/3"),
  "cumin-hero": I("cumin-hero.png", "Cumin seeds close-up showing ridged texture", "Cumin page hero; catalogue card", "cumin seeds macro close up", "#6e5233", "4/3"),
  "cumin-detail": I("cumin-detail.png", "Cumin seeds in a wooden scoop", "Cumin page detail; gallery", "cumin seeds wooden spoon", "#5d4429", "4/3"),
  "onion-hero": I("onion-hero.png", "Fresh red onions piled together", "Onion page hero; catalogue card", "red onions pile market fresh", "#7b3d4f", "4/3"),
  "onion-detail": I("onion-detail.png", "Onions harvested and laid out to dry in a field", "Onion page detail; gallery", "onion harvest field drying", "#6a4a3a", "4/3"),
  "chilli-hero": I("chilli-hero.png", "Red chilli powder heaped in a bowl with dried chillies", "Red chilli page hero; catalogue card", "red chilli powder dried chillies bowl", "#8a2a20", "4/3"),
  "chilli-detail": I("chilli-detail.png", "Texture close-up of red chilli powder", "Red chilli page detail; gallery", "red chilli powder texture macro", "#7a2a22", "4/3"),
  "turmeric-hero": I("turmeric-hero.png", "Turmeric powder with whole turmeric roots", "Turmeric page hero; catalogue card", "turmeric powder and roots", "#b4801c", "4/3"),
  "turmeric-detail": I("turmeric-detail.png", "Texture close-up of golden turmeric powder", "Turmeric page detail; gallery", "turmeric powder texture macro", "#a8741a", "4/3"),
  "coriander-hero": I("coriander-hero.png", "Coriander seeds and ground coriander powder", "Coriander page hero; catalogue card", "coriander seeds powder bowl", "#6b7a4a", "4/3"),
  "coriander-detail": I("coriander-detail.png", "Texture close-up of coriander powder", "Coriander page detail; gallery", "coriander powder texture", "#7a7a50", "4/3"),

  "about-hero": I("about-hero.jpg", "Farmland and rural landscape in warm light", "About hero", "rural india farmland landscape warm light", "#3e5a3c", "16/9"),
  "about-fields": I("about-fields.jpg", "Rows of crops stretching across farmland", "About: agricultural focus; gallery", "crop rows farmland aerial", "#3a5a3a", "3/2"),
  "quality-hero": I("quality-hero.jpg", "Close view of cleaned seeds being inspected", "Quality & Sourcing hero", "inspecting seeds quality close up hands", "#4b4a38", "16/9"),
  "q-sourcing": I("q-sourcing.jpg", "Farmer examining a crop in the field", "Quality: raw material sourcing", "farmer inspecting crop field", "#46603d", "3/2"),
  "q-grading": I("q-grading.jpg", "Workers grading produce on a sorting table", "Quality: sorting & grading; gallery", "sorting grading produce workers table", "#5a5438", "3/2"),
  "q-storage": I("q-storage.jpg", "Ventilated storage of agricultural bags", "Quality: handling & storage", "warehouse agricultural bags ventilated storage", "#4f4a3a", "3/2"),
  "q-packaging": I("q-packaging.jpg", "Spice and grain sacks prepared for dispatch", "Quality: packaging; gallery", "packing spices sacks dispatch", "#6a5a3a", "3/2"),

  "story-field": I("story-field.png", "Crops growing in an open field", "Home journey: field", "crops growing field green", "#3b5e3b", "3/4"),
  "story-harvest": I("story-harvest.png", "Farm workers harvesting by hand", "Home journey: harvest; gallery", "farm workers harvesting by hand", "#5b5a35", "3/4"),
  "story-sorting": I("story-sorting.png", "Produce being sorted before packing", "Home journey: sorting; gallery", "sorting produce before packing", "#5a5038", "3/4"),
  "story-packing": I("story-packing.png", "Filled sacks ready for loading", "Home journey: dispatch", "filled sacks ready loading truck", "#5e4c34", "3/4"),

  "trade-hero": I("trade-hero.jpg", "Stacked shipping containers at a port terminal", "Global Trade hero", "shipping containers port terminal", "#2f4a52", "16/9"),
  "t-containers": I("t-containers.jpg", "Cargo containers in rows under overcast sky", "Global Trade: shipment discussions; gallery", "cargo containers rows", "#3b4a50", "3/2"),
  "t-warehouse": I("t-warehouse.jpg", "Warehouse interior with pallets of goods", "Global Trade: coordination; gallery", "warehouse pallets interior", "#4a4a44", "3/2"),
  "t-port": I("t-port.jpg", "Cargo ship being loaded at a harbour", "Global Trade band; gallery", "cargo ship harbour loading", "#2f4650", "3/2"),
  "contact-side": I("contact-side.jpg", "Spices and seeds arranged on a table", "Contact page", "spices seeds arranged table overhead", "#6b5a35", "4/5"),

  "g-landscape-2": I("g-landscape-2.jpg", "Farmland under wide sky", "Gallery only", "farmland wide sky india", "#3c5c44", "4/3"),
  "g-bulk-grain": I("g-bulk-grain.jpg", "Bulk grain poured in a heap", "Gallery only", "bulk grain heap commodity", "#a89460", "4/3"),
  "g-whole-spices": I("g-whole-spices.jpg", "Assorted whole spices in small bowls", "Gallery only", "whole spices bowls assorted", "#6e4a2c", "4/3"),
  "g-onion-crate": I("g-onion-crate.jpg", "Crates of fresh onions at a market", "Gallery only", "onions crates market", "#7a4a4a", "4/3"),
};
export const image = (id) => images[id];
