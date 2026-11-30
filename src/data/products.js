// Product content. General commodity knowledge only — no grades, percentages, certifications, packing sizes,
// MOQs or export countries are stated. Business-specific specifications are shared on enquiry.
export const categories = [
  { id: "seeds", label: "Seeds", blurb: "Whole seeds traded in bulk for processing, cooking and further grinding." },
  { id: "fresh", label: "Fresh produce", blurb: "Perishable bulbs where grading, airflow and timing decide quality on arrival." },
  { id: "ground", label: "Ground spices", blurb: "Powders where colour, aroma, fineness and packing carry the product." },
];
export const products = [
  {
    slug: "soybean-seeds", name: "Soybean Seeds", hindi: "", category: "seeds", form: "Whole dry bean", accent: "#B9A272",
    heroImg: "soybean-hero", detailImg: "soybean-detail",
    short: "Whole soybeans for wholesale buyers, from crushers and feed mills to food manufacturers.",
    tagline: "A commodity bought by purpose, specified by use.",
    intro: [
      "Soybean is among the most widely traded agricultural commodities in the world, valued for edible oil, protein-rich meal and a broad range of food products. PARSHWANATH MART handles soybean seeds for domestic and international buyers who purchase in bulk.",
      "Requirements differ sharply between an oil crusher, a feed mill and a food manufacturer, so we prefer to begin each enquiry with how the lot will be used. The conversation that follows is then specific to your purpose rather than generic.",
    ],
    traits: [
      ["Appearance", "Round to slightly oval beans with a smooth, matte skin, typically cream to pale yellow, marked by a small darker hilum scar."],
      ["Size and uniformity", "Bean size and evenness vary by variety and season, which is why buyers often define requirements by end use."],
      ["Natural composition", "A legume rich in both protein and oil — the reason it is traded for crushing as well as for direct food use."],
      ["Dryness", "Moisture is critical in soybean handling. Targets are agreed per order rather than assumed."],
    ],
    uses: ["Oil extraction and soybean meal", "Soy milk, tofu and other soy foods", "Animal feed formulation", "Further processing into food ingredients"],
    sourcing: [
      ["Start from end use", "Crushing, feed and food applications each weigh size, cleanliness and dryness differently."],
      ["Variety and season", "Crop season and growing region influence bean size and composition."],
      ["Visual selection", "Checking for damaged, discoloured or foreign material is a standard consideration when preparing any lot for trade."],
    ],
    handling: [
      ["Keep it dry", "Soybeans absorb moisture readily; dry, well-ventilated storage is essential."],
      ["Off the floor", "Use clean, dry bags or bulk bins, kept clear of floors and damp walls."],
      ["Watch the stack", "Avoid heat build-up in deep stacks and protect against pests."],
    ],
    prompt: "Tell us the intended use, required quantity and destination so we can respond specifically.",
  },
  {
    slug: "cumin-seeds", name: "Cumin Seeds (Jeera)", hindi: "Jeera", category: "seeds", form: "Whole seed", accent: "#75553A",
    heroImg: "cumin-hero", detailImg: "cumin-detail",
    short: "Aromatic whole cumin for spice packers, wholesalers and importers.",
    tagline: "The warm, earthy backbone of countless kitchens.",
    intro: [
      "Cumin is a foundational spice of Indian cooking and of kitchens from the Middle East to North Africa. The seeds come from a small annual plant of the parsley family and are prized for a warm, earthy, faintly citrusy aroma.",
      "PARSHWANATH MART offers cumin seeds to wholesale buyers, spice packers and importers. Aroma, colour and cleanliness are the qualities buyers judge first, and they are the points we suggest you raise when you enquire.",
    ],
    traits: [
      ["Appearance", "Small, elongated, boat-shaped seeds with fine ridges along their length, in tan-brown to greenish-brown tones."],
      ["Aroma", "Warm, earthy and slightly pungent when crushed; a stronger aroma generally signals fresher seed."],
      ["Whole or ground", "Traded as whole seed and commonly ground by packers or buyers closer to market."],
      ["Cleanliness", "Buyers typically look for seed free of stems, stones and dust. Cleaning requirements are discussed per order."],
    ],
    uses: ["Tempering (tadka) for dals, curries and rice", "Spice blends and curry powders", "Breads, pickles, cheeses and savoury snacks", "Roasted and ground for raitas and chutneys", "Grinding and repacking by spice brands"],
    sourcing: [
      ["Crop-to-crop variation", "Colour and aroma shift with growing conditions and harvest, so lots are judged individually."],
      ["How lots are judged", "Aroma, colour, size and cleanliness are the usual measures for whole cumin."],
      ["Seasonal timing", "Cumin is a seasonal crop; availability and timing are best confirmed at the time of enquiry."],
    ],
    handling: [
      ["Airtight and cool", "Protect from heat, light and humidity to preserve aroma."],
      ["Whole keeps longer", "Whole seeds hold their aroma far longer than ground cumin."],
      ["Keep odours apart", "Spices absorb nearby smells, so store away from strongly scented goods."],
    ],
    prompt: "Share your quantity, aroma and cleanliness expectations and destination, and we will respond directly.",
  },
  {
    slug: "fresh-onion", name: "Fresh Onion", hindi: "", category: "fresh", form: "Fresh bulb", accent: "#8A3F55",
    heroImg: "onion-hero", detailImg: "onion-detail",
    short: "Fresh bulb onions for wholesale markets, food-service buyers and export enquiries.",
    tagline: "Fresh produce, where handling is half the product.",
    intro: [
      "Onion is a staple of kitchens everywhere, and one of the most heavily traded fresh vegetables. Fresh onions move as whole bulbs, graded by size and handled with close attention to airflow and dryness.",
      "PARSHWANATH MART supplies fresh onions for wholesale and export enquiries. Because produce is perishable and seasonal, quantity, size preference, packing and timing are best settled early in the conversation.",
    ],
    traits: [
      ["Bulb appearance", "Firm bulbs with dry, papery outer skins; colour runs from red and purple-tinged to yellow-brown by variety."],
      ["Size grading", "Onions are commonly sorted by diameter so buyers receive consistent bulb sizes."],
      ["Firmness", "Firm bulbs free of soft spots, sprouting or mould are the baseline for acceptable produce."],
      ["Curing", "Well-cured onions have dry necks and skins, which helps them store and travel."],
    ],
    uses: ["Wholesale and retail vegetable markets", "Restaurants and institutional kitchens", "Processors making pastes, flakes and dehydrated onion", "Fresh export markets", "Pickling and preserved foods"],
    sourcing: [
      ["Variety and season", "Harvest season and variety shape colour, size and keeping quality."],
      ["After harvest", "Onions are typically field-dried or cured before they are sorted and packed."],
      ["Sorting and grading", "Grading by size and removing damaged bulbs are standard steps before fresh onions are packed."],
    ],
    handling: [
      ["Ventilation first", "Cool, dry and well-ventilated storage; avoid humidity, which invites sprouting and rot."],
      ["Breathable packing", "Mesh bags or ventilated crates allow airflow. Avoid stacking too deep."],
      ["Transit matters", "Transport time and conditions influence how onions arrive, so route and timing are discussed with the order."],
    ],
    prompt: "Tell us your size preference, quantity, packing needs and delivery timing so we can respond precisely.",
  },
  {
    slug: "red-chilli-powder", name: "Red Chilli Powder", hindi: "", category: "ground", form: "Ground powder", accent: "#8E2F25",
    heroImg: "chilli-hero", detailImg: "chilli-detail",
    short: "Ground red chilli for distributors, food brands and importers who specify colour and heat.",
    tagline: "Colour and heat, balanced to your brief.",
    intro: [
      "Red chilli powder is made by grinding dried red chillies and gives colour and heat to cuisines around the world. Its character depends heavily on the chilli variety, how it was dried and how finely it is ground.",
      "PARSHWANATH MART offers red chilli powder to distributors, food brands and importers. Colour and pungency do not always rise together between varieties, so buyers are encouraged to describe the profile they need.",
    ],
    traits: [
      ["Colour", "From bright, vivid red to deeper brick-red tones depending on variety and processing."],
      ["Heat", "Pungency varies widely by variety. Some buyers want colour above heat, others the reverse."],
      ["Texture", "A fine, free-flowing powder; fineness of grind can be discussed to suit the end product."],
      ["Aroma", "Pleasantly pungent, with a fruity, lightly smoky note in well-dried chillies."],
    ],
    uses: ["Curries, gravies and marinades", "Masala blends and spice mixes", "Snacks, pickles and sauces", "Seasoning for meat and ready meals", "Repacking by private-label brands"],
    sourcing: [
      ["Raw chilli matters", "Variety and drying method strongly influence final colour and heat."],
      ["Agree the profile", "Buyers usually settle colour and heat against their own reference before ordering."],
      ["Grind and cleanliness", "Fineness and cleanliness are the quality points worth agreeing up front. Processing details are shared on enquiry."],
    ],
    handling: [
      ["Moisture-proof packing", "Chilli powder clumps and loses colour in humid conditions."],
      ["Out of the light", "Sunlight fades colour quickly; keep in cool, dark storage."],
      ["Ventilate handling areas", "Fine chilli dust irritates eyes and airways, so handle in ventilated spaces."],
    ],
    prompt: "Describe the colour, heat and fineness you need, plus quantity and destination.",
  },
  {
    slug: "turmeric-powder", name: "Turmeric Powder", hindi: "", category: "ground", form: "Ground powder", accent: "#C8921F",
    heroImg: "turmeric-hero", detailImg: "turmeric-detail",
    short: "Golden ground turmeric for bulk buyers, distributors and importers.",
    tagline: "Golden colour with an earthy, quietly bitter depth.",
    intro: [
      "Turmeric powder is made by drying and grinding the rhizome of Curcuma longa. It gives dishes a warm golden colour and a mild, earthy, slightly bitter flavour, and it is one of the most recognised spices in the world.",
      "PARSHWANATH MART supplies turmeric powder to bulk buyers, distributors and importers. Colour depth is often the first thing a buyer checks, so we suggest describing the shade you are matching when you enquire.",
    ],
    traits: [
      ["Colour", "Deep golden yellow to orange-yellow; depth of colour differs by variety and processing."],
      ["Aroma and flavour", "Warm, earthy and slightly bitter, with a mild peppery note."],
      ["Texture", "A fine, soft powder that clings and stains easily, so grind and packing choices matter."],
      ["Colour and flavour", "Used for the colour it gives as much as for taste, in both home cooking and prepared foods."],
    ],
    uses: ["Everyday curries, dals and rice", "Curry powders and spice blends", "Pickles, sauces and mustards", "Natural colouring in prepared foods", "Repacking by spice brands"],
    sourcing: [
      ["Variety and curing", "Rhizome variety and how it is cured and dried influence colour and aroma."],
      ["Raw material cleanliness", "Clean, well-dried rhizome is the starting point for a good powder."],
      ["No stated specification", "Colour or strength requirements are agreed against the buyer's own standard. None is claimed on this site."],
    ],
    handling: [
      ["Airtight, away from light", "Light dulls the colour, so use opaque or well-sealed packing."],
      ["Keep dry", "Moisture makes the powder clump and spoil."],
      ["Mind the staining", "Turmeric stains heavily; keep it apart from other goods during handling."],
    ],
    prompt: "Tell us the colour you are matching, quantity and destination.",
  },
  {
    slug: "coriander-powder", name: "Coriander Powder", hindi: "", category: "ground", form: "Ground powder", accent: "#5E7A4A",
    heroImg: "coriander-hero", detailImg: "coriander-detail",
    short: "Mild, citrusy ground coriander for blenders, packers and wholesale buyers.",
    tagline: "The gentle base note that holds a blend together.",
    intro: [
      "Coriander powder is ground from the dried seeds of the coriander plant. It offers a mild, citrusy-sweet earthiness and a little body, and sits underneath many spice blends rather than on top of them.",
      "PARSHWANATH MART offers coriander powder for wholesale and export requirements. Because its flavour is subtle, aroma and consistency matter most to blenders and packers, and these are worth raising at the start of an enquiry.",
    ],
    traits: [
      ["Appearance", "A pale golden-green to light brown powder, depending on the seed and how it is processed."],
      ["Aroma", "Fresh, lemony and faintly sweet — mellower than cumin."],
      ["Texture", "A fine powder that thickens sauces slightly."],
      ["Role in blends", "Often the base note in masalas, pairing naturally with cumin and turmeric."],
    ],
    uses: ["Curry bases and gravies", "Masala and spice blends", "Chutneys and marinades", "Sausages, breads and baked goods in other cuisines", "Blending and packing into retail spice ranges"],
    sourcing: [
      ["Seed quality", "Seed maturity and drying shape the colour and aroma of the powder."],
      ["Clean before grinding", "Whole seed is typically cleaned before it is ground."],
      ["Agree fineness", "Grind fineness and aroma expectations are best agreed per order. Processing details are shared on enquiry."],
    ],
    handling: [
      ["Seal against aroma loss", "Ground coriander loses aroma faster than whole seed; sealed packing helps."],
      ["Cool and dark", "Store away from heat and sunlight."],
      ["Keep dry", "Protect from humidity to avoid caking."],
    ],
    prompt: "Share your fineness and aroma expectations, quantity and destination.",
  },
];
export const bySlug = (s) => products.find((p) => p.slug === s);
export const packagingNote = "Packing formats, quantities and availability are confirmed individually with each enquiry.";
