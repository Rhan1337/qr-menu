// app.js
import { restaurant, products, allergens } from "./data.js";

const $ = (q) => document.querySelector(q);
const state = { lang: "tr" };

const UI = {
    tr: {
        qrMenu: "QR MENÜ",
        searchPlaceholder: "Ne Aramıştınız?",
        categories: "Kategoriler",
        menu: "Menü",
        home: "Ana Menü",
        back: "Geri",
        category: "Kategori",
        info: "Bilgiler",
        address: "Adres",
        phone: "Telefon",
        hours: "Saat",
        productsCount: "ürün",
        search: "Arama",
        searchResults: "Arama Sonuçları",
        resultsFor: "için",
        noResults: "Sonuç bulunamadı. Farklı bir kelime deneyin.",
        allergensTitle: "Alerjen Ürünler",
        similar: "Benzer Ürünler"
    },
    en: {
        qrMenu: "QR MENU",
        searchPlaceholder: "What are you looking for?",
        categories: "Categories",
        menu: "Menu",
        home: "Home",
        back: "Back",
        category: "Category",
        info: "Info",
        address: "Address",
        phone: "Phone",
        hours: "Hours",
        productsCount: "items",
        search: "Search",
        searchResults: "Search Results",
        resultsFor: "for",
        noResults: "No results found. Try a different keyword.",
        allergensTitle: "Allergens",
        similar: "Similar Items"
    }
};

function t(key) {
    return UI[state.lang]?.[key] ?? UI.tr[key] ?? key;
}

function money(p) {
    const v = Number(p.price).toFixed(2).replace(".", ",");
    return `${v} ${p.currency ?? "₺"}`;
}

function catTitle(c) {
    return state.lang === "en" ? (c.title_en || c.title) : c.title;
}
function catBadge(c) {
    return state.lang === "en" ? (c.badge_en || c.badge) : c.badge;
}
function groupTitle(g) {
    return state.lang === "en" ? (g.title_en || g.title) : g.title;
}
function productName(p) {
    return state.lang === "en" ? (p.name_en || p.name) : p.name;
}
function productDesc(p) {
    return state.lang === "en" ? (p.desc_en || p.desc) : p.desc;
}
function productTags(p) {
    const tr = p.tags ?? [];
    const en = p.tags_en ?? tr;
    return state.lang === "en" ? en : tr;
}
function allergenLabel(a, fallbackKey) {
    if (!a) return fallbackKey;
    return state.lang === "en" ? (a.label_en || a.label) : a.label;
}

/* ===== Fallback category images ===== */
function getCategoryFallbackImage(slug) {
    const map = {
        "gune-baslarken": "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1400&q=80",
        "yumurtali-lezzetler": "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1400&q=80",
        "atistirmaliklar": "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=1400&q=80",
        "salatalar": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1400&q=80",
        "pizzalar": "https://images.unsplash.com/photo-1601924582975-7b6b6f5b9b4b?auto=format&fit=crop&w=1400&q=80",
        "hamburgerler": "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=80",
        "tatlilar": "https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=1400&q=80",
        "sicak-icecekler": "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?auto=format&fit=crop&w=1400&q=80",
        "kahveler": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80",
        "limonatalar": "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1400&q=80",
        "soguk-kahveler": "https://images.unsplash.com/photo-1523942839745-7848d1c5f77f?auto=format&fit=crop&w=1400&q=80"
    };
    return map[slug] || "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1400&q=80";
}

/* ===== Slider ===== */
function setupSlider(rootEl, images) {
    if (!rootEl || !images || images.length === 0) return;

    const track = rootEl.querySelector(".slider-track");
    if (!track) return;

    const prevBtn = rootEl.querySelector(".slider-btn.prev");
    const nextBtn = rootEl.querySelector(".slider-btn.next");
    const dots = Array.from(rootEl.querySelectorAll(".slider-dot"));

    let index = 0;
    const clamp = (n) => Math.max(0, Math.min(images.length - 1, n));

    function goTo(i, animate = true) {
        index = clamp(i);
        track.style.transition = animate ? "transform .28s ease" : "none";
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((d, di) => d.classList.toggle("active", di === index));
    }
    function next() { goTo(index + 1); }
    function prev() { goTo(index - 1); }

    if (images.length > 1) {
        nextBtn?.addEventListener("click", next);
        prevBtn?.addEventListener("click", prev);
        dots.forEach((d, di) => d.addEventListener("click", () => goTo(di)));

        let startX = 0;
        let currentX = 0;
        let dragging = false;

        function onStart(e) {
            dragging = true;
            track.style.transition = "none";
            startX = e.touches ? e.touches[0].clientX : e.clientX;
            currentX = startX;
        }
        function onMove(e) {
            if (!dragging) return;
            currentX = e.touches ? e.touches[0].clientX : e.clientX;
            const dx = currentX - startX;
            const offsetPercent = (dx / rootEl.clientWidth) * 100;
            track.style.transform = `translateX(calc(-${index * 100}% + ${offsetPercent}%))`;
        }
        function onEnd() {
            if (!dragging) return;
            dragging = false;
            const dx = currentX - startX;
            const threshold = rootEl.clientWidth * 0.18;
            if (dx > threshold) prev();
            else if (dx < -threshold) next();
            else goTo(index);
        }

        rootEl.addEventListener("touchstart", onStart, { passive: true });
        rootEl.addEventListener("touchmove", onMove, { passive: true });
        rootEl.addEventListener("touchend", onEnd);
    }

    goTo(0, false);
}

/* ===== Drawer ===== */
function openDrawer() {
    document.body.style.overflow = "hidden";
    $("#overlay").classList.add("open");
    $("#drawer").classList.add("open");
}
function closeDrawer() {
    document.body.style.overflow = "";
    $("#overlay").classList.remove("open");
    $("#drawer").classList.remove("open");
}

/* ===== Router ===== */
function route() {
    const hash = location.hash || "#/";
    const parts = hash.replace("#/", "").split("/").filter(Boolean);

    if (parts.length === 0) return renderHome();
    if (parts[0] === "c" && parts[1]) return renderCategory(parts[1]);
    if (parts[0] === "p" && parts[1]) return renderProduct(parts[1]);
    if (parts[0] === "s" && parts[1]) {
        const q = decodeURIComponent(parts.slice(1).join("/"));
        return renderSearch(q);
    }

    renderHome();
}

/* ===== Views ===== */
function renderHome() {
    $("#view").innerHTML = `
    <section class="landing-hero">
      <div class="landing-top">
        <div class="landing-logo">
          <div class="landing-mark">MN</div>
          <div class="landing-name">
            <div class="landing-title">${restaurant.name}</div>
            <div class="landing-sub">${t("qrMenu")}</div>
          </div>
        </div>
      </div>

      <div class="landing-photo" role="img" aria-label="Restaurant image"></div>

      <div class="landing-search">
        <input id="searchInput" type="text" placeholder="${t("searchPlaceholder")}" />
        <button id="searchBtn" aria-label="${t("search")}">🔎</button>
      </div>
    </section>

    <section class="landing-cats">
      ${restaurant.groups.map(g => `
        <h2 class="landing-section">${groupTitle(g)}</h2>
        <div class="cat-grid">
          ${g.categories.map(c => `
            <a class="cat-card" href="#/c/${c.slug}">
              <div class="cat-img" style="background-image:url('${c.image || getCategoryFallbackImage(c.slug)}')"></div>
              <div class="cat-overlay"></div>
              <div class="cat-text">
                <div class="cat-title">${catTitle(c)}</div>
                ${catBadge(c) ? `<div class="cat-badge">${catBadge(c)}</div>` : ``}
              </div>
            </a>
          `).join("")}
        </div>
      `).join("")}
    </section>
  `;

    const input = document.querySelector("#searchInput");
    const btn = document.querySelector("#searchBtn");

    function runSearch() {
        const q = (input?.value ?? "").trim();
        if (!q) return;
        location.hash = `#/s/${encodeURIComponent(q)}`;
    }

    input?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") runSearch();
    });
    btn?.addEventListener("click", runSearch);

    renderBottomBar({
        left: t("categories"),
        leftAction: openDrawer,
        right: " ",
        rightAction: () => { },
        hideRight: true
    });
}

function renderSearch(query) {
    const q = (query ?? "").trim().toLowerCase();
    if (!q) return renderHome();

    const results = products.filter((p) => {
        const name = productName(p).toLowerCase();
        const desc = productDesc(p).toLowerCase();
        return name.includes(q) || desc.includes(q);
    });

    $("#view").innerHTML = `
    <div class="breadcrumb">
      <a href="#/">${t("home")}</a> › <strong>${t("search")}</strong>
    </div>

    <section class="hero">
      <h1>${t("searchResults")}</h1>
      <p><strong>"${query}"</strong> ${t("resultsFor")} ${results.length} ${t("productsCount")}</p>
    </section>

    <div class="grid">
      ${results.length
            ? results.map(p => `
            <a class="card" href="#/p/${p.id}">
              ${p.images?.length ? `<img class="card-img" src="${p.images[0]}" alt="${productName(p)}">` : ""}
              <div class="card-title">
                <h3>${productName(p)}</h3>
                <span class="price">${money(p)}</span>
              </div>
              <p class="desc">${productDesc(p)}</p>
            </a>
          `).join("")
            : `<div class="card"><p class="desc">${t("noResults")}</p></div>`
        }
    </div>
  `;

    renderBottomBar({
        left: t("back"),
        leftAction: () => history.back(),
        right: t("categories"),
        rightAction: openDrawer
    });
}

function renderCategory(slug) {
    const cat = restaurant.groups.flatMap((g) => g.categories).find((c) => c.slug === slug);
    const items = products.filter((p) => p.category === slug);

    $("#view").innerHTML = `
    <div class="breadcrumb">
      <a href="#/">${t("home")}</a>  ›  <strong>${cat ? catTitle(cat) : t("category")}</strong>
    </div>

    <section class="hero">
      <h1>${cat ? catTitle(cat) : t("category")}</h1>
      <p>${items.length} ${t("productsCount")}</p>
    </section>

    <div class="grid">
      ${items.length
            ? items.map(p => `
              <a class="card" href="#/p/${p.id}">
                ${p.images?.length ? `<img class="card-img" src="${p.images[0]}" alt="${productName(p)}">` : ""}
                <div class="card-title">
                  <h3>${productName(p)}</h3>
                  <span class="price">${money(p)}</span>
                </div>
                <p class="desc">${productDesc(p)}</p>
              </a>
            `).join("")
            : `<div class="card"><p class="desc">—</p></div>`
        }
    </div>
  `;

    renderBottomBar({
        left: t("home"),
        leftAction: () => (location.hash = "#/"),
        right: t("categories"),
        rightAction: openDrawer
    });
}

function renderProduct(id) {
    const p = products.find((x) => x.id === id);
    if (!p) return renderHome();

    const cat = restaurant.groups.flatMap((g) => g.categories).find((c) => c.slug === p.category);
    const similar = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);

    const imgs = p.images?.length ? p.images : [];
    const prep = p.prepMin ? `${p.prepMin} ${state.lang === "en" ? "min" : "Dakika"}` : null;

    $("#view").innerHTML = `
    <div class="detail-hero">
      ${imgs.length
            ? `
          <div class="slider" id="productSlider">
            <div class="slider-track">
              ${imgs.map(src => `
                <div class="slider-slide">
                  <img class="slider-img" src="${src}" alt="${productName(p)}">
                </div>
              `).join("")}
            </div>

            ${imgs.length > 1
                ? `
              <button class="slider-btn prev" aria-label="Prev">‹</button>
              <button class="slider-btn next" aria-label="Next">›</button>
              <div class="slider-dots" aria-label="Dots">
                ${imgs.map((_, i) => `<button class="slider-dot ${i === 0 ? "active" : ""}" aria-label="Photo ${i + 1}"></button>`).join("")}
              </div>
            ` : ""
            }
          </div>
        ` : ``
        }

      <div class="detail-body">
        <div class="breadcrumb">
          <a href="#/">${t("menu")}</a> › <a href="#/c/${p.category}">${cat ? catTitle(cat) : t("category")}</a> › <strong>${productName(p)}</strong>
        </div>

        <div class="detail-title">
          <h2>${productName(p)}</h2>
          <div class="price">${money(p)}</div>
        </div>

        <p class="desc">${productDesc(p)}</p>

        <div class="meta-row">
          ${prep ? `<span class="meta">⏱️ ${prep}</span>` : ""}
          <span class="meta">📌 ${cat ? catTitle(cat) : t("category")}</span>
        </div>

        ${p.allergens?.length
            ? `
              <div class="section-title">${t("allergensTitle")}</div>
              <div class="allergen-row">
                ${p.allergens.map((k) => {
                const a = allergens[k];
                return `<span class="allergen">${a?.icon ?? "ℹ️"} ${allergenLabel(a, k)}</span>`;
            }).join("")}
              </div>
            `
            : ""
        }

        ${similar.length
            ? `
              <div class="section-title">${t("similar")}</div>
              <div class="grid">
                ${similar.map(s => `
                  <a class="card" href="#/p/${s.id}">
                    <div class="card-title">
                      <h3>${productName(s)}</h3>
                      <span class="price">${money(s)}</span>
                    </div>
                    <p class="desc">${productDesc(s)}</p>
                  </a>
                `).join("")}
              </div>
            `
            : ""
        }
      </div>
    </div>
  `;

    setupSlider(document.querySelector("#productSlider"), imgs);

    renderBottomBar({
        left: t("category"),
        leftAction: () => (location.hash = `#/c/${p.category}`),
        right: t("home"),
        rightAction: () => (location.hash = "#/")
    });
}

/* ===== Drawer + Lang ===== */
function renderDrawer() {
    const html = restaurant.groups
        .map(
            (g) => `
      <div class="group-title">${groupTitle(g)}</div>
      ${g.categories.map((c) => `
        <a class="nav-item" href="#/c/${c.slug}" data-close="1">
          <span>${catTitle(c)}</span>
          ${catBadge(c) ? `<span class="badge">${catBadge(c)}</span>` : `<span></span>`}
        </a>
      `).join("")}
    `
        )
        .join("");

    $("#drawerBody").innerHTML = html;
}

function renderLangSelect() {
    const sel = $("#langSelect");
    sel.innerHTML = restaurant.languages.map((l) => `<option value="${l.code}">${l.label}</option>`).join("");
    sel.value = state.lang;

    sel.addEventListener("change", () => {
        state.lang = sel.value;
        $("#brandName").textContent = restaurant.name;
        renderDrawer();
        route(); // ✅ re-render current page with new language
    });
}

/* ===== Bottom Bar ===== */
function renderBottomBar({ left, leftAction, right, rightAction, hideRight = false }) {
    $("#bottomBar").innerHTML = `
    <div class="bottom-bar">
      <div class="bottom-inner">
        <button class="bottom-btn" id="bbLeft">${left}</button>
        ${hideRight ? "" : `<button class="bottom-btn secondary" id="bbRight">${right}</button>`}
      </div>
    </div>
  `;
    $("#bbLeft").addEventListener("click", leftAction);
    if (!hideRight) $("#bbRight").addEventListener("click", rightAction);
}

/* ===== Bind + Init ===== */
function bindUI() {
    $("#btnMenu").addEventListener("click", openDrawer);
    $("#btnCloseDrawer").addEventListener("click", closeDrawer);
    $("#overlay").addEventListener("click", closeDrawer);

    $("#drawerBody").addEventListener("click", (e) => {
        const a = e.target.closest("a[data-close='1']");
        if (a) closeDrawer();
    });

    window.addEventListener("hashchange", route);
}

function init() {
    $("#brandName").textContent = restaurant.name;
    renderDrawer();
    renderLangSelect();
    bindUI();
    route();
}

init();
