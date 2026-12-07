const STORE = {
  whatsappNumber: "94763554005",
};

const products = [
  {
    id: "street-a",
    name: "Solar Street Light — Series A",
    shortName: "Street Light Series A",
    category: "street",
    categoryLabel: "STREET LIGHTS · SERIES A",
    subtitle: "Constant lighting with motion sensing that dims the lamp when the area is clear.",
    imageAlt: "Solar House Series A solar street light",
    specSheet: "assets/specifications/solar-street-light-series-a.pdf",
    features: ["Operating mode: constant light with induction; 100% brightness when people arrive, 10% after they leave.", "Remote control included.", "Warranty: 2 years."],
    variants: [
      { id: "100w", label: "100 W", modelNo: "GUE-SL01-100", price: 7350, image: "assets/products/street-light-a/100W.jpg", highlights: ["Motion sensing · 100% / 10% brightness", "Remote control · 2-year warranty"], specs: ["100 W bulb model."] },
      { id: "200w", label: "200 W", modelNo: "GUE-SL01-200", price: 9350, image: "assets/products/street-light-a/200W.jpg", highlights: ["Motion sensing · 100% / 10% brightness", "Remote control · 2-year warranty"], specs: ["200 W bulb model."] },
      { id: "300w", label: "300 W", modelNo: "GUE-SL01-300", price: 10450, image: "assets/products/street-light-a/300W.jpg", highlights: ["6 V / 13 W panel · 6 Ah battery", "1,250 lm · 8–12 h lighting time"], specs: ["Lamp size: 620 × 240 × 55 mm.", "Solar panel: 6 V / 13 W.", "Battery: 3.2 V / 6 Ah, 32650 cells.", "LEDs: 360 × 2835 · 1,250 lm.", "Charging time: 4–6 hours; lighting time: 8–12 hours."] },
      { id: "400w", label: "400 W", modelNo: "GUE-SL01-400", price: 13350, image: "assets/products/street-light-a/400W.jpg", highlights: ["6 V / 18 W panel · 10 Ah battery", "1,567 lm · 8–12 h lighting time"], specs: ["Lamp size: 720 × 240 × 55 mm.", "Solar panel: 6 V / 18 W.", "Battery: 3.2 V / 10 Ah, 32650 cells.", "LEDs: 480 × 2835 · 1,567 lm.", "Charging time: 4–6 hours; lighting time: 8–12 hours."] },
      { id: "500w", label: "500 W", modelNo: "GUE-SL01-500", price: 15300, image: "assets/products/street-light-a/500W.jpg", highlights: ["6 V / 20 W panel · 15 Ah battery", "Lamp size: 820 × 240 × 55 mm"], specs: ["Lamp size: 820 × 240 × 55 mm.", "Solar panel: 6 V / 20 W.", "Battery: 3.2 V / 15 Ah, 32650 cells."] },
      { id: "600w", label: "600 W", modelNo: "GUE-SL01-600", price: 17350, image: "assets/products/street-light-a/600W.jpg", highlights: ["6 V / 22 W panel · 20 Ah battery", "Lamp size: 820 × 245 × 75 mm"], specs: ["Lamp size: 820 × 245 × 75 mm.", "Solar panel: 6 V / 22 W.", "Battery: 3.2 V / 20 Ah, 32650 cells."] },
    ],
  },
  {
    id: "street-a-plus",
    name: "Solar Street Light — A+",
    shortName: "Street Light A+",
    category: "street",
    categoryLabel: "STREET LIGHTS · A+",
    subtitle: "PIR sensing switches between full brightness and a lower standby level.",
    imageAlt: "Solar House A+ solar street light",
    specSheet: "assets/specifications/solar-street-light-a-plus.pdf",
    features: ["Operating mode: constant light with PIR sensing; 100% brightness when people are present, 10% otherwise.", "Includes remote control, remote battery and manual.", "Warranty: 2 years."],
    variants: [
      { id: "600w", label: "600 W", modelNo: "GUE-GH120-600W", price: 14650, image: "assets/products/street-light-a-plus/600W.jpg", highlights: ["18 W panel · 15 Ah battery", "486 LEDs · 342 × 397 mm lamp"], specs: ["Lamp size: 342 × 397 × 71 mm.", "Monocrystalline solar panel: 6 V / 18 W; panel size 335 × 308 mm.", "Lithium iron battery: 3.2 V / 15 Ah.", "LEDs: 486 × 5730.", "Shell color: black."] },
      { id: "1000w", label: "1000 W", modelNo: "GUE-GH120-1000W", price: 16850, image: "assets/products/street-light-a-plus/1000W.jpg", highlights: ["25 W panel · 20 Ah battery", "972 LEDs · 342 × 564 mm lamp"], specs: ["Lamp size: 342 × 564 × 71 mm.", "Monocrystalline solar panel: 6 V / 25 W; panel size 335 × 475 mm.", "Lithium iron battery: 3.2 V / 20 Ah.", "LEDs: 972 × 5730."] },
      { id: "1500w", label: "1500 W", modelNo: "GUE-GH120-1500W", price: 19650, image: "assets/products/street-light-a-plus/1500W.jpg", highlights: ["35 W panel · 30 Ah battery", "1,458 LEDs · 342 × 740 mm lamp"], specs: ["Lamp size: 342 × 740 × 71 mm.", "Monocrystalline solar panel: 6 V / 35 W; panel size 335 × 644 mm.", "Lithium iron battery: 3.2 V / 30 Ah.", "LEDs: 1,458 × 5730."] },
    ],
  },
  {
    id: "premium-street",
    name: "Premium Solar Street Light",
    shortName: "Premium Street Light",
    category: "street",
    categoryLabel: "STREET LIGHTS · PREMIUM",
    subtitle: "Aluminium-bodied models with model-specific panels, batteries and light output.",
    imageAlt: "Solar House premium aluminium solar street light",
    specSheet: "assets/specifications/premium-street-light.pdf",
    features: ["Die-cast aluminium body.", "Warranty: 2 years."],
    variants: [
      { id: "30w", label: "30 W", modelNo: "GUE-XJ02-801", price: 21300, image: "assets/products/premium-street-light/30W.jpg", highlights: ["20 Ah battery · 30 W panel", "1,800 lm · IP65"], specs: ["Battery: block type, 20 Ah.", "A-grade monocrystalline panel: 5 V / 30 W (430 × 350 mm).", "LEDs: 64 × 5050; color temperature 6,500–7,500 K.", "Lamp size: 530 × 260 × 80 mm; luminous output 1,800 lm.", "Discharge time: 18 hours.", "Intelligent light control, remote control and optional radar sensing.", "IP65 waterproof rating. Accessories: waterproof line, arm bracket, remote and screws."] },
      { id: "40w", label: "40 W", modelNo: "GUE-XJ02-802", price: 25350, image: "assets/products/premium-street-light/40W.jpg", highlights: ["30 Ah battery · 40 W panel", "2,650 lm · IP65"], specs: ["Battery: A-grade lithium iron phosphate, 30 Ah (2,000-cycle life).", "A-grade monocrystalline panel: 5 V / 40 W (480 × 400 mm).", "LEDs: 64 × 5050; color temperature 6,500–7,500 K.", "Lamp size: 530 × 260 × 80 mm; luminous output 2,650 lm.", "Discharge time: 18 hours.", "Intelligent light control, remote control and optional radar sensing.", "IP65 waterproof rating. Accessories: waterproof line, arm bracket, remote and screws."] },
      { id: "45w", label: "45 W", modelNo: "GUE-XJ02-803", price: 27650, image: "assets/products/premium-street-light/45W.jpg", highlights: ["36 Ah battery · 45 W panel", "3,358 lm · IP65"], specs: ["Battery: A-grade lithium iron phosphate, 36 Ah (2,000-cycle life).", "A-grade monocrystalline panel: 5 V / 45 W (530 × 400 mm).", "LEDs: 90 × 5050; color temperature 6,500–7,500 K.", "Lamp size: 615 × 300 × 80 mm; luminous output 3,358 lm.", "Discharge time: 1–2 rainy days.", "Intelligent light control, remote control and optional radar sensing.", "IP65 waterproof rating. Accessories: waterproof line, arm bracket, remote and screws."] },
      { id: "50w", label: "50 W", modelNo: "GUE-XJ02-804", price: 29650, image: "assets/products/premium-street-light/50W.jpg", highlights: ["48 Ah battery · 50 W panel", "3,512 lm · IP65"], specs: ["Battery: A-grade lithium iron phosphate, 48 Ah (2,000-cycle life).", "A-grade monocrystalline panel: 5 V / 50 W (590 × 400 mm).", "LEDs: 90 × 5050; color temperature 6,500–7,500 K.", "Lamp size: 615 × 300 × 80 mm; luminous output 3,512 lm.", "Discharge time: 2 rainy days.", "Intelligent light control, remote control and optional radar sensing.", "IP65 waterproof rating. Accessories: waterproof line, arm bracket, remote and screws."] },
      { id: "60w", label: "60 W", modelNo: "GUE-XJ02-805", price: 35350, image: "assets/products/premium-street-light/60W.jpg", highlights: ["60 Ah battery · 60 W panel", "3,840 lm · IP65"], specs: ["Battery: A-grade lithium iron phosphate, 60 Ah (2,000-cycle life).", "A-grade monocrystalline panel: 5 V / 60 W (670 × 445 mm).", "LEDs: 90 × 5050; color temperature 6,500–7,500 K.", "Lamp size: 615 × 300 × 80 mm; luminous output 3,840 lm.", "Discharge time: 1–2 rainy days.", "Intelligent light control, remote control and optional radar sensing.", "IP65 waterproof rating. Accessories: waterproof line, arm bracket, remote and screws."] },
      { id: "80w", label: "80 W", modelNo: "GUE-XJ02-806", price: 38650, image: "assets/products/premium-street-light/80W.jpg", highlights: ["75 Ah battery · 80 W panel", "5,500 lm · up to 3 rainy days"], specs: ["Battery: A-grade lithium iron phosphate, 75 Ah (2,000-cycle life).", "A-grade monocrystalline panel: 5 V / 80 W (670 × 580 mm).", "LEDs: 90 × 5050; luminous flux 5,500 lm.", "Lamp size: 615 × 300 × 80 mm.", "Discharge time: 3 rainy days.", "Controller: intelligent AI simulation MPPT.", "One-piece die-cast aluminium shell."] },
    ],
  },
  {
    id: "flood",
    name: "Solar Flood Light",
    shortName: "Flood Light",
    category: "flood",
    categoryLabel: "FLOOD LIGHTS",
    subtitle: "IP65 solar flood lights with remote control and light control.",
    imageAlt: "Solar House solar flood light with remote control",
    specSheet: "assets/specifications/solar-flood-light.pdf",
    features: ["ABS + PMMA body with IP65 waterproof rating.", "Charging time: 4–6 hours; continuous lighting time: 12–15 hours.", "Approximate irradiation area: 30 m².", "Remote control and light control.", "Warranty: 1 year."],
    variants: [
      { id: "100w", label: "100 W", modelNo: "GUE-SJL-100", price: 7350, image: "assets/products/flood-light/100W.jpg", highlights: ["12 W panel · 10,000 mAh battery", "40 LEDs · lamp 240 × 190 mm"], specs: ["Monocrystalline solar panel: 6 V / 12 W.", "LiFePO₄ battery: 3.2 V / 10,000 mAh.", "LEDs: 40 × 5054 SMD, 3,000–7,000 K.", "Lamp body size: 240 × 190 × 65 mm."] },
      { id: "200w", label: "200 W", modelNo: "GUE-SJL-200", price: 9850, image: "assets/products/flood-light/200W.jpg", highlights: ["15 W panel · 12,000 mAh battery", "96 LEDs · lamp 280 × 220 mm"], specs: ["Monocrystalline solar panel: 6 V / 15 W.", "LiFePO₄ battery: 3.2 V / 12,000 mAh.", "LEDs: 96 × 5054 SMD, 3,000–7,000 K.", "Lamp body size: 280 × 220 × 65 mm."] },
      { id: "300w", label: "300 W", modelNo: "GUE-SJL-300", price: 12350, image: "assets/products/flood-light/300W.jpg", highlights: ["18 W panel · 15,000 mAh battery", "162 LEDs · lamp 330 × 260 mm"], specs: ["Monocrystalline solar panel: 6 V / 18 W (350 × 350 mm).", "LiFePO₄ battery: 3.2 V / 15,000 mAh.", "LEDs: 162 × 5054 SMD, 3,000–7,000 K.", "Lamp body size: 330 × 260 × 65 mm."] },
      { id: "400w", label: "400 W", modelNo: "GUE-SJL-400", price: 14400, image: "assets/products/flood-light/400W.jpg", highlights: ["25 W panel · 20,000 mAh battery", "270 LEDs · lamp 390 × 300 mm"], specs: ["Monocrystalline solar panel: 6 V / 25 W.", "LiFePO₄ battery: 3.2 V / 20,000 mAh.", "LEDs: 270 × 5054 SMD, 3,000–7,000 K.", "Lamp body size: 390 × 300 × 65 mm."] },
      { id: "500w", label: "500 W", modelNo: "GUE-SJL-500", price: 17700, image: "assets/products/flood-light/500W.jpg", highlights: ["30 W panel · 25,000 mAh battery", "324 LEDs · lamp 390 × 300 mm"], specs: ["Monocrystalline solar panel: 6 V / 30 W (530 × 350 mm).", "LiFePO₄ battery: 3.2 V / 25,000 mAh.", "LEDs: 324 × 5054 SMD, 3,000–7,000 K.", "Lamp body size: 390 × 300 × 65 mm."] },
    ],
  },
  {
    id: "wall",
    name: "Solar Wall Light",
    shortName: "Wall Light",
    category: "wall",
    categoryLabel: "WALL LIGHTS",
    subtitle: "Two outdoor wall lamps with different materials, brightness modes and power systems.",
    imageAlt: "Solar House solar wall light",
    specSheet: "assets/specifications/solar-wall-light.pdf",
    features: [],
    variants: [
      { id: "small", label: "Small", modelNo: "GUE-BT05-1", price: 3400, image: "assets/products/wall-light/Small.jpg", highlights: ["5V / 4.5W panel · 2,000 mAh battery", "Two light colors · 50% / 100% brightness"], specs: ["Lamp size: 170 × 65 × 115 mm.", "Material: ABS + glass.", "Monocrystalline silicon solar panel: 5 V / 4.5 W.", "LiFePO₄ battery: 3.7 V / 2,000 mAh.", "15 × 2835 LEDs; five heads (2 up, 3 down); two-color light.", "Key switch and light control; 50% / 100% brightness modes. Hold the switch for 2–3 seconds to change light color."] },
      { id: "big", label: "Big", modelNo: "GUE-BD4005", price: 16500, image: "assets/products/wall-light/Big.jpg", highlights: ["5V / 4.5W panel · 7 Ah battery", "IP65 · aluminium + PC body"], specs: ["Product name: Solar wall lamp 4005.", "Monocrystalline silicon solar panel: 5 V / 4.5 W.", "Lithium battery: 3.2 V / 7 Ah.", "Material: aluminium + PC; shell color: black / gray.", "IP65 rating.", "Product size: 26 × 19 × 37 cm."] },
    ],
  },
];

const productsById = new Map(products.map((product) => [product.id, product]));
const productGrid = document.querySelector("#product-grid");
const compareSelects = [...document.querySelectorAll("[data-compare-model]")];
const compareResults = document.querySelector("#compare-results");
const cartStorageKey = "solar-house-lighting-enquiry";
function isValidCartEntry(entry) {
  if (!Array.isArray(entry) || entry.length !== 2) return false;
  const [key, quantity] = entry;
  if (typeof key !== "string" || !Number.isSafeInteger(quantity) || quantity < 1) return false;
  const [productId, variantId, extra] = key.split("|");
  if (!productId || !variantId || extra !== undefined) return false;
  const product = productsById.get(productId);
  return product?.variants.some((variant) => variant.id === variantId) || false;
}

function loadSavedCart() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(cartStorageKey) || "[]");
    return new Map(Array.isArray(saved) ? saved.filter(isValidCartEntry) : []);
  }
  catch { return new Map(); }
}
const cart = loadSavedCart();
let activeFilter = "all";
let activeProduct = null;
let toastTimer;

function formatLkr(amount) {
  return `LKR ${new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 }).format(amount)}`;
}

function getVariant(product, variantId) {
  return product.variants.find((variant) => variant.id === variantId) || product.variants[0];
}

function modelOptionLabel(variant) {
  return variant.modelNo ? `${variant.label} · ${variant.modelNo}` : variant.label;
}

function renderListItems(items, list) {
  list.replaceChildren(...items.map((text) => {
    const item = document.createElement("li");
    item.textContent = text;
    return item;
  }));
}

function renderProducts() {
  const visibleProducts = products.filter((product) => activeFilter === "all" || product.category === activeFilter);
  const visibleModels = visibleProducts.flatMap((product) => product.variants.map((variant) => ({ product, variant })));
  const categoryNames = { street: "Street Lights", flood: "Flood Lights", wall: "Wall Lights" };
  document.querySelector(".result-count").textContent = `${visibleModels.length} ${visibleModels.length === 1 ? "product" : "products"}`;
  productGrid.innerHTML = ["street", "flood", "wall"].map((category) => {
    const models = visibleModels.filter(({ product }) => product.category === category);
    if (!models.length) return "";
    return `<section class="product-category-group" aria-labelledby="product-category-${category}">
      <div class="product-category-heading"><h3 id="product-category-${category}">${categoryNames[category]}</h3><span>${models.length} ${models.length === 1 ? "model" : "models"}</span></div>
      <div class="product-category-cards">${models.map(({ product, variant }) => `<article class="product-card" data-family="${product.id}" data-model="${variant.id}">
        <div class="product-card__media"><span class="product-card__category">${product.categoryLabel}</span><button class="product-card__image-button" type="button" data-details="${product.id}" data-variant-id="${variant.id}" aria-label="View details for ${product.name}, ${variant.label}"><img class="product-card__image" src="${variant.image}" alt="" loading="lazy"></button></div>
        <div class="product-card__info"><div class="product-card__meta"><span>Solar House</span></div><h3>${product.name}</h3><p class="product-card__model"><strong>${variant.label}</strong><span>${variant.modelNo}</span></p><p class="product-card__subtitle">${product.subtitle}</p>
          <ul class="product-card__highlights" data-card-highlights="${product.id}|${variant.id}"></ul>
          <div class="product-card__bottom"><span class="product-card__price">${formatLkr(variant.price)}</span><button class="product-card__details" type="button" data-details="${product.id}" data-variant-id="${variant.id}">View details ↗</button></div>
          <button class="product-card__add" type="button" data-card-add="${product.id}" data-variant-id="${variant.id}">Add model to enquiry <span aria-hidden="true">＋</span></button>
        </div></article>`).join("")}</div>
    </section>`;
  }).join("");

  productGrid.querySelectorAll("[data-card-highlights]").forEach((list) => {
    const [productId, variantId] = list.dataset.cardHighlights.split("|");
    const product = productsById.get(productId);
    renderListItems(getVariant(product, variantId).highlights, list);
  });
  productGrid.querySelectorAll("[data-details]").forEach((button) => button.addEventListener("click", () => openProduct(button.dataset.details, button.dataset.variantId)));
  productGrid.querySelectorAll("[data-card-add]").forEach((button) => button.addEventListener("click", () => addToCart(button.dataset.cardAdd, button.dataset.variantId)));
}

function getComparisonValues(product, variant) {
  const details = [...variant.specs, ...product.features];
  const missing = "Not listed in supplied sheet";
  const afterLabel = (pattern, labelPattern) => {
    const line = details.find((detail) => pattern.test(detail));
    return line ? line.replace(labelPattern, "").replace(/[.;]\s*$/, "").trim() : missing;
  };
  const outputLine = details.find((detail) => /\b[\d,]+\s*lm\b/i.test(detail));
  const output = outputLine?.match(/([\d,]+\s*lm)\b/i)?.[1] || missing;
  const ipLine = details.find((detail) => /\bIP\s*\d{2,3}\b/i.test(detail));
  const ipRating = ipLine?.match(/\bIP\s*\d{2,3}\b/i)?.[0].replace(/\s/g, "") || missing;
  const runtimeLine = details.find((detail) => /(?:lighting|discharge) time\s*:/i.test(detail));
  const runtime = runtimeLine?.match(/(?:lighting|discharge) time\s*:\s*([^;.]+)/i)?.[1]?.trim() || missing;
  const warrantyLine = product.features.find((detail) => /warranty\s*:/i.test(detail));
  const warranty = warrantyLine?.match(/warranty\s*:\s*([^.;]+)/i)?.[1]?.trim() || missing;

  return [
    ["Model number", variant.modelNo || missing],
    ["Catalogue price", formatLkr(variant.price)],
    ["Solar panel", afterLabel(/\bpanel\s*:/i, /^.*\bpanel\s*:\s*/i)],
    ["Battery", afterLabel(/\bbattery\s*:/i, /^.*\bbattery\s*:\s*/i)],
    ["Light output", output],
    ["Water resistance", ipRating],
    ["Lighting / discharge time", runtime],
    ["Warranty", warranty],
  ];
}

function renderComparison() {
  const seen = new Set();
  const chosenKeys = compareSelects.map((select) => select.value).filter((key) => {
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  const selected = chosenKeys.map((key) => {
    const [productId, variantId] = key.split("|");
    const product = productsById.get(productId);
    const variant = product?.variants.find((item) => item.id === variantId);
    return product && variant ? { product, variant } : null;
  }).filter(Boolean);

  compareSelects.forEach((select) => {
    [...select.options].forEach((option) => {
      option.disabled = Boolean(option.value && chosenKeys.includes(option.value) && option.value !== select.value);
    });
  });

  if (!selected.length) {
    compareResults.replaceChildren();
    compareResults.hidden = true;
    return;
  }

  const table = document.createElement("table");
  table.className = "compare-table";
  table.setAttribute("aria-label", "Solar light model comparison");
  const head = document.createElement("thead");
  const headingRow = document.createElement("tr");
  const specHeading = document.createElement("th");
  specHeading.scope = "col";
  specHeading.textContent = "Specification";
  headingRow.append(specHeading);
  selected.forEach(({ product, variant }) => {
    const heading = document.createElement("th");
    heading.scope = "col";
    heading.textContent = `${product.shortName} · ${variant.label}`;
    headingRow.append(heading);
  });
  head.append(headingRow);
  table.append(head);

  const body = document.createElement("tbody");
  const rows = selected.map(({ product, variant }) => getComparisonValues(product, variant));
  rows[0].forEach(([label], rowIndex) => {
    const row = document.createElement("tr");
    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = label;
    row.append(heading);
    rows.forEach((values) => {
      const cell = document.createElement("td");
      cell.textContent = values[rowIndex][1];
      row.append(cell);
    });
    body.append(row);
  });
  table.append(body);
  compareResults.replaceChildren(table);
  compareResults.hidden = false;
}

function initializeComparison() {
  const choices = products.flatMap((product) => product.variants.map((variant) => ({ product, variant })));
  compareSelects.forEach((select) => {
    choices.forEach(({ product, variant }) => {
      const option = document.createElement("option");
      option.value = `${product.id}|${variant.id}`;
      option.textContent = `${product.shortName} · ${variant.label} · ${formatLkr(variant.price)}`;
      select.append(option);
    });
    select.addEventListener("change", renderComparison);
  });
}

function cartKey(productId, variantId) {
  return `${productId}|${variantId}`;
}

function persistCart() {
  try { window.localStorage.setItem(cartStorageKey, JSON.stringify([...cart.entries()])); } catch { /* The enquiry still works if browser storage is unavailable. */ }
  document.querySelector(".cart-count").textContent = [...cart.values()].reduce((sum, count) => sum + count, 0);
  renderCart();
}

function showToast(message) {
  const toast = document.querySelector(".toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function addToCart(productId, variantId) {
  const product = productsById.get(productId);
  if (!product?.variants.some((variant) => variant.id === variantId)) return;
  const key = cartKey(productId, variantId);
  cart.set(key, (cart.get(key) || 0) + 1);
  persistCart();
  showToast("Added to your Solar House enquiry");
}

function openModal(id) {
  const modal = document.querySelector(id);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal-backdrop.is-open")) document.body.classList.remove("is-locked");
}

function openProduct(productId, variantId) {
  activeProduct = productsById.get(productId);
  const select = document.querySelector("#detail-variant");
  select.innerHTML = activeProduct.variants.map((variant) => `<option value="${variant.id}">${modelOptionLabel(variant)}</option>`).join("");
  document.querySelector("#detail-title").textContent = activeProduct.name;
  document.querySelector("#detail-subtitle").textContent = activeProduct.subtitle;
  document.querySelector("#detail-spec").href = activeProduct.specSheet;
  select.value = activeProduct.variants.some((variant) => variant.id === variantId) ? variantId : activeProduct.variants[0].id;
  updateProductModal();
  openModal("#product-modal");
}

function updateProductModal() {
  if (!activeProduct) return;
  const variant = getVariant(activeProduct, document.querySelector("#detail-variant").value);
  const image = document.querySelector("#detail-image");
  image.src = variant.image;
  image.alt = `${activeProduct.imageAlt}, ${variant.label}`;
  document.querySelector("#detail-price").textContent = formatLkr(variant.price);
  renderListItems([...activeProduct.features, ...variant.specs], document.querySelector("#detail-features"));
}

document.querySelector("#detail-variant").addEventListener("change", updateProductModal);
document.querySelector("#detail-add").addEventListener("click", () => {
  if (!activeProduct) return;
  addToCart(activeProduct.id, document.querySelector("#detail-variant").value);
  closeModal(document.querySelector("#product-modal"));
});

function renderCart() {
  const list = document.querySelector("#cart-items");
  const entries = [...cart.entries()].filter(([, quantity]) => quantity > 0);
  document.querySelector("#cart-empty").hidden = entries.length > 0;
  document.querySelector("#cart-total-row").hidden = entries.length === 0;
  let total = 0;
  list.innerHTML = entries.map(([key, quantity]) => {
    const [productId, variantId] = key.split("|");
    const product = productsById.get(productId);
    if (!product) return "";
    const variant = getVariant(product, variantId);
    total += variant.price * quantity;
    return `<div class="cart-item"><span class="cart-item__thumb"><img src="${variant.image}" alt="" loading="lazy"></span><div><h3>${product.shortName} · ${variant.label}</h3><p>${formatLkr(variant.price)} each</p></div><div class="cart-item__side"><span class="cart-item__price">${formatLkr(variant.price * quantity)}</span><div class="cart-item__qty"><button type="button" data-qty="-1" data-key="${key}" aria-label="Remove one ${product.shortName} ${variant.label}">−</button><span>${quantity}</span><button type="button" data-qty="1" data-key="${key}" aria-label="Add one ${product.shortName} ${variant.label}">+</button></div><button class="cart-item__remove" type="button" data-remove="${key}">Remove</button></div></div>`;
  }).join("");
  document.querySelector("#cart-total").textContent = formatLkr(total);
  document.querySelector(".modal__cta").disabled = entries.length === 0;
  list.querySelectorAll("[data-qty]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.key;
    const next = (cart.get(key) || 0) + Number(button.dataset.qty);
    if (next < 1) cart.delete(key); else cart.set(key, next);
    persistCart();
  }));
  list.querySelectorAll("[data-remove]").forEach((button) => button.addEventListener("click", () => {
    cart.delete(button.dataset.remove);
    persistCart();
  }));
}

function openQuote() {
  closeModal(document.querySelector("#cart-modal"));
  closeModal(document.querySelector("#product-modal"));
  openModal("#quote-modal");
}

document.querySelectorAll(".filter-chip").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip === button));
  renderProducts();
}));
document.querySelectorAll("[data-coming-soon]").forEach((link) => link.addEventListener("click", (event) => {
  event.preventDefault();
  openModal("#coming-soon-modal");
}));
document.querySelectorAll("[data-close-coming-soon]").forEach((link) => link.addEventListener("click", () => closeModal(document.querySelector("#coming-soon-modal"))));
document.querySelectorAll("[data-category-link]").forEach((link) => link.addEventListener("click", () => {
  activeFilter = link.dataset.categoryLink;
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip.dataset.filter === activeFilter));
  renderProducts();
}));
document.querySelector("[data-open-cart]").addEventListener("click", () => openModal("#cart-modal"));
document.querySelectorAll("[data-close-cart]").forEach((button) => button.addEventListener("click", () => closeModal(document.querySelector("#cart-modal"))));
document.querySelectorAll("[data-open-quote]").forEach((button) => button.addEventListener("click", (event) => { event.preventDefault(); openQuote(); }));
document.querySelectorAll(".modal__close").forEach((button) => button.addEventListener("click", () => closeModal(button.closest(".modal-backdrop"))));
document.querySelectorAll(".modal-backdrop").forEach((backdrop) => backdrop.addEventListener("click", (event) => { if (event.target === backdrop) closeModal(backdrop); }));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") document.querySelectorAll(".modal-backdrop.is-open").forEach(closeModal); });

document.querySelector("#quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const items = [...cart.entries()].map(([key, quantity]) => {
    const [productId, variantId] = key.split("|");
    const product = productsById.get(productId);
    if (!product) return null;
    const variant = getVariant(product, variantId);
    return `• ${product.shortName} — ${variant.label} × ${quantity} — ${formatLkr(variant.price * quantity)}`;
  }).filter(Boolean);
  const lines = [
    "Hello Solar House! I'd like to enquire about solar lighting.",
    "",
    `Name: ${form.get("name")}`,
    `Phone: ${form.get("phone")}`,
    form.get("message") ? `Looking to light: ${form.get("message")}` : "",
    ...(items.length ? ["", "My selected lights:", ...items] : []),
  ].filter((line) => line !== "");
  const status = document.querySelector("#form-status");
  const number = STORE.whatsappNumber.replace(/\D/g, "");
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  status.textContent = "Your message is ready in WhatsApp. Send it there to complete your enquiry.";
});

const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  document.querySelector(".main-nav").classList.toggle("is-open", open);
});
document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  document.querySelector(".main-nav").classList.remove("is-open");
}));

document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
initializeComparison();
persistCart();
