const galleryRoot = new URL(document.documentElement.dataset.assetRoot, location.href);
const asset = (path) => new URL(path, galleryRoot).href;
const $ = (selector) => document.querySelector(selector);
// Fold accents for matching only; preserve the original Vietnamese display text.
const normalizeSearch = (value) => value.normalize("NFD").toLowerCase()
  .replace(/\p{M}/gu, "").replace(/đ/g, "d");
const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const collectTokens = (node, prefix = "") => {
  const found = [];
  if (!node || typeof node !== "object") return found;
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith("$")) continue;
    const name = prefix ? prefix + "." + key : key;
    if (value && typeof value === "object" && Object.prototype.hasOwnProperty.call(value, "$value")) found.push({name, token:value});
    else found.push(...collectTokens(value, name));
  }
  return found;
};
const getStatus = (token) => token?.$extensions?.["vn.source"] || "unverified";
const getHex = (token) => token?.$value?.hex || "";
let brands = [];
let toastTimer;
const compared = new Set();

function restoreCompareSelection() {
  const valid = new Set(brands.map(brand => brand.slug));
  const slugs = new URLSearchParams(location.search).get("compare") || "";
  for (const slug of slugs.split(",")) {
    if (valid.has(slug)) compared.add(slug);
    if (compared.size === 3) break;
  }
}
function saveCompareSelection() {
  const url = new URL(location.href);
  if (compared.size) url.searchParams.set("compare", [...compared].join(","));
  else url.searchParams.delete("compare");
  history.replaceState(history.state, "", url);
}

async function fetchJSON(path) {
  const response = await fetch(asset(path));
  if (!response.ok) throw new Error("Could not load " + path + " (" + response.status + ")");
  return response.json();
}
async function fetchText(path) {
  const response = await fetch(asset(path));
  if (!response.ok) throw new Error("Could not load " + path + " (" + response.status + ")");
  return response.text();
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}
async function copyText(value, label = "Copied") {
  try {
    await navigator.clipboard.writeText(value);
    showToast(label);
  } catch {
    const input = document.createElement("textarea");
    input.value = value;
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    document.execCommand("copy");
    input.remove();
    showToast(label);
  }
}
function summarize(record) {
  const all = record.tokensFlat;
  const counts = {};
  all.forEach(({token}) => { const status = getStatus(token); counts[status] = (counts[status] || 0) + 1; });
  return counts;
}
function renderCard(brand) {
  const status = getStatus(brand.tokens.color?.primary);
  const selected = compared.has(brand.slug);
  return `<article class="brand-card">
    <a class="card-open" href="brand.html?brand=${escapeHTML(brand.slug)}" aria-label="Open ${escapeHTML(brand.name)} design system">
      <div class="card-image"><img src="${escapeHTML(asset(brand.files.palette_card))}" alt="${escapeHTML(brand.name)} palette card" loading="lazy"></div>
      <div class="card-body">
        <div class="card-topline"><span class="card-industry">${escapeHTML(brand.industry)}</span><span class="status-pill">${escapeHTML(status)}</span></div>
        <h3 class="card-name">${escapeHTML(brand.name)}</h3>
        <div class="card-foot"><span class="primary-ref"><i class="primary-dot" style="background:${escapeHTML(brand.primary)}"></i>${escapeHTML(brand.primary)}</span><span class="token-meta">${brand.colorCount} colors · ${brand.tokenCount} tokens ↗</span></div>
      </div>
    </a>
    <button class="compare-pick ${selected?"selected":""}" type="button" data-compare="${escapeHTML(brand.slug)}" aria-label="Compare ${escapeHTML(brand.name)}" aria-pressed="${selected}">Compare</button>
  </article>`;
}
function renderBrands() {
  const query = normalizeSearch($("#search").value.trim());
  const industry = $("#industry").value;
  const source = $("#source").value;
  const filtered = brands.filter((brand) => {
    const searchable = normalizeSearch(brand.name + " " + brand.industry + " " + brand.slug + " " + (brand.searchText || ""));
    const statuses = brand.tokensFlat.map(x => getStatus(x.token));
    return (!query || searchable.includes(query)) && (!industry || brand.industry === industry) && (!source || statuses.includes(source));
  });
  $("#brand-grid").innerHTML = filtered.length ? filtered.map(renderCard).join("") : "";
  $("#empty-state").hidden = filtered.length !== 0;
  $("#result-count").textContent = filtered.length + " / " + brands.length + " SYSTEMS";
}
function initFilters() {
  const industries = [...new Set(brands.map((brand) => brand.industry))].sort();
  $("#industry").innerHTML = '<option value="">All industries</option>' + industries.map((item) => `<option value="${escapeHTML(item)}">${escapeHTML(item)}</option>`).join("");
  $("#industry-total").textContent = industries.length;
  ["input","change"].forEach((eventName) => {
    $("#search").addEventListener(eventName, renderBrands);
    $("#industry").addEventListener(eventName, renderBrands);
    $("#source").addEventListener(eventName, renderBrands);
  });
  document.addEventListener("keydown", focusDirectorySearch);
}
function focusDirectorySearch(event) {
  if (event.defaultPrevented || event.isComposing || event.altKey || event.shiftKey ||
      event.ctrlKey === event.metaKey || event.key.toLowerCase() !== "k") return;
  const search = $("#search");
  const target = event.target;
  if ($("#detail-dialog").open || (target !== search && target instanceof HTMLElement &&
      (target.isContentEditable || target.closest("input, textarea, select")))) return;
  event.preventDefault();
  search.focus();
}
function renderSwatches(colors) {
  if (!colors.length) return '<p class="notice">No color tokens were found in this brand file.</p>';
  return '<div class="swatch-grid">' + colors.map(({name,token}) => {
    const hex = getHex(token) || "#777777";
    const status = getStatus(token);
    return `<button class="swatch-item" type="button" data-copy-value="${escapeHTML(hex)}" aria-label="Copy ${escapeHTML(name)} ${escapeHTML(hex)}">
      <span class="swatch-chip" style="background:${escapeHTML(hex)}"></span>
      <span><span class="swatch-name">${escapeHTML(name.replaceAll("."," / "))}</span><br><span class="swatch-hex">${escapeHTML(hex)}</span></span>
      <span class="swatch-status">${escapeHTML(status)}</span>
    </button>`;
  }).join("") + "</div>";
}
function renderTypeTokens(tokens) {
  const items = tokens.filter(({name}) => /fontFamily|fontWeight/i.test(name));
  if (!items.length) return '<p class="notice">No font tokens are recorded in this file yet.</p>';
  return '<div class="type-list">' + items.map(({name,token}) => {
    const value = token.$value;
    const display = Array.isArray(value) ? value.join(", ") : String(value);
    return `<span class="type-chip"><b>${escapeHTML(name)}</b> · ${escapeHTML(display)}</span>`;
  }).join("") + "</div>";
}
async function openBrand(slug) {
  const brand = brands.find((item) => item.slug === slug);
  if (!brand) return;
  const dialog = $("#detail-dialog");
  $("#dialog-content").innerHTML = '<div class="loading-card">Loading design tokens…</div>';
  dialog.showModal();
  try {
    const [css] = await Promise.all([fetchText(brand.files.tokens_css)]);
    const all = brand.tokensFlat;
    const colors = brand.colorTokens;
    const counts = summarize(brand);
    const statusLine = Object.entries(counts).map(([key,value]) => `<span><b>${value}</b> ${escapeHTML(key)}</span>`).join("");
    const html = `
      <section class="detail-hero" style="--primary:${escapeHTML(brand.primary)}">
        <div><p class="eyebrow">BRAND SYSTEM / ${escapeHTML(brand.slug.toUpperCase())}</p><h2 id="detail-title">${escapeHTML(brand.name)}</h2><p>${escapeHTML(brand.industry)} · ${brand.colorCount} color tokens · ${brand.tokenCount} total tokens</p></div>
        <div class="detail-primary"><span>PRIMARY REFERENCE</span><strong>${escapeHTML(brand.primary)}</strong></div>
      </section>
      <div class="detail-stats">${statusLine}</div>
      <section class="detail-section"><h3>Color tokens</h3>${renderSwatches(colors)}</section>
      <section class="detail-section"><h3>Typography tokens</h3>${renderTypeTokens(all)}</section>
      <section class="detail-section">
        <div class="code-head"><h3>CSS variables</h3><button class="copy-button" type="button" data-copy-css>Copy CSS ↗</button></div>
        <pre class="code-block" id="brand-css">${escapeHTML(css)}</pre>
      </section>
      <div class="notice">Evidence status: <b>unverified</b> means no direct source URL is recorded; <b>derived</b> values are computed by this repository; <b>repo-default</b> values are generic fallbacks, not brand specifications.</div>
      <div class="detail-links">
        <a href="${escapeHTML(asset(brand.files.guide))}" target="_blank" rel="noreferrer">Brand guide ↗</a>
        <a href="${escapeHTML(asset(brand.files.tokens_json))}" target="_blank" rel="noreferrer">DTCG JSON ↗</a>
        <a href="${escapeHTML(asset(brand.files.tokens_css))}" target="_blank" rel="noreferrer">CSS file ↗</a>
        <a href="${escapeHTML(asset(brand.files.example))}" target="_blank" rel="noreferrer">Worked example ↗</a>
      </div>`;
    $("#dialog-content").innerHTML = html;
  } catch (error) {
    $("#dialog-content").innerHTML = `<p class="notice">${escapeHTML(error.message)}</p>`;
  }
}
function syncComparePick(pick, selected) {
  if (!pick) return;
  // Keep the focused card button connected during selection changes.
  pick.setAttribute("aria-pressed", String(selected));
  pick.classList.toggle("selected", selected);
}
function updateCompareTray() {
  const tray = $("#compare-tray");
  if (!tray) return;
  tray.hidden = compared.size === 0;
  $("#compare-count").textContent = compared.size + " selected";
  $("#compare-selection").innerHTML = [...compared].map(slug => {
    const name = brands.find(brand => brand.slug === slug).name;
    return `<li><button type="button" data-remove-compare="${escapeHTML(slug)}" aria-label="Remove ${escapeHTML(name)}"><span>${escapeHTML(name)}</span><span aria-hidden="true">×</span></button></li>`;
  }).join("");
  $("#compare-open").disabled = compared.size < 2;
  $("#compare-open").textContent = compared.size < 2 ? "Select one more brand" : "Compare selected systems ↗";
}
async function init() {
  try {
    const manifest = await fetchJSON("tokens/index.json");
    brands = await Promise.all(manifest.brands.map(async (brand) => {
      try {
        const [tokens, guide] = await Promise.all([fetchJSON(brand.files.tokens_json), fetchText(brand.files.guide)]);
        const tokensFlat = collectTokens(tokens);
        const colorTokens = collectTokens(tokens.color);
        const searchText = guide + " " + tokensFlat.map(x => x.name + " " + JSON.stringify(x.token.$value) + " " + (x.token.$description || "")).join(" ");
        return {...brand,tokens,tokensFlat,colorTokens,searchText,tokenCount:tokensFlat.length,colorCount:colorTokens.length};
      } catch (error) {
        return {...brand,tokens:{color:{}},tokensFlat:[],colorTokens:[],tokenCount:0,colorCount:0,loadError:error.message};
      }
    }));
    const totalTokens = brands.reduce((sum,brand) => sum + brand.tokenCount,0);
    const totalColors = brands.reduce((sum,brand) => sum + brand.colorCount,0);
    $("#brand-total").textContent = brands.length;
    $("#token-total").textContent = totalTokens.toLocaleString("en-US");
    $("#color-total").textContent = totalColors.toLocaleString("en-US");
    initFilters();
    restoreCompareSelection();
    renderBrands();
    updateCompareTray();
  } catch (error) {
    $("#brand-grid").innerHTML = `<div class="loading-card">Could not load the collection: ${escapeHTML(error.message)}</div>`;
  }
}
$("#brand-grid").addEventListener("click", (event) => {
  const pick = event.target.closest("[data-compare]");
  if (!pick) return;
  const slug = pick.dataset.compare;
  if (compared.has(slug)) compared.delete(slug);
  else if (compared.size < 3) compared.add(slug);
  else { showToast("Compare up to three brands at a time"); return; }
  syncComparePick(pick, compared.has(slug));
  saveCompareSelection();
  updateCompareTray();
});
$("#compare-selection").addEventListener("click", event => {
  const remove = event.target.closest("[data-remove-compare]");
  if (!remove) return;
  const slug = remove.dataset.removeCompare;
  const index = [...compared].indexOf(slug);
  if (index < 0) return;
  const cardPick = $("#brand-grid").querySelector(`[data-compare="${CSS.escape(slug)}"]`);
  const shouldRestoreFocus = document.activeElement === remove;
  compared.delete(slug);
  syncComparePick(cardPick, false);
  saveCompareSelection();
  updateCompareTray();
  if (shouldRestoreFocus) {
    const remaining = $("#compare-selection").querySelectorAll("[data-remove-compare]");
    (remaining[index] || remaining[index - 1] || cardPick || $("#search")).focus();
  }
});
$("#compare-open")?.addEventListener("click", () => {
  if (compared.size < 2) return;
  location.href = "compare.html?brands=" + [...compared].join(",");
});
$("#dialog-close").addEventListener("click", () => $("#detail-dialog").close());
$("#detail-dialog").addEventListener("click", (event) => { if (event.target === $("#detail-dialog")) $("#detail-dialog").close(); });
$("#dialog-content").addEventListener("click", (event) => {
  const copyValue = event.target.closest("[data-copy-value]");
  if (copyValue) copyText(copyValue.dataset.copyValue, "Color copied");
  if (event.target.closest("[data-copy-css]")) copyText($("#brand-css")?.textContent || "", "CSS copied");
});
init();
