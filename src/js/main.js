/**
 * FashionFable main application script:
 * - Tabbed Product Showcase & Shop by Classics grids
 * - Product Quick-View Modal with size picker & focus trap
 * - Slide-over Shopping Bag Drawer with $70+ free shipping progress & localStorage
 * - Wishlist persistence & header badge
 * - Live Search dropdown (desktop pill & mobile reveal bar)
 * - Info Modal (shipping, mission, store, help, login, signup, wishlist)
 * - Newsletter validation, sticky header & mobile drawer
 */
(() => {
  const CART_KEY = "fashionfable_cart";
  const WISHLIST_KEY = "fashionfable_wishlist";
  const FREE_SHIPPING_THRESHOLD = 70;
  const VALID_SIZES = ["XS", "S", "M", "L", "XL"];

  const PRODUCTS = {
    "camila-featherlight": {
      id: "camila-featherlight",
      name: "Camila Featherlight",
      price: 259,
      categoryKey: "knitwear",
      image: "assets/images/prod-camila-knit.jpg",
    },
    "aidan-fisherman": {
      id: "aidan-fisherman",
      name: "Aidan Fisherman",
      price: 197,
      categoryKey: "knitwear",
      image: "assets/images/prod-aidan-fisherman.jpg",
    },
    "emelie-featherlight": {
      id: "emelie-featherlight",
      name: "Emelie Featherlight",
      price: 149,
      categoryKey: "essentials",
      image: "assets/images/prod-emelie-tee.jpg",
    },
    "shane-cashmere": {
      id: "shane-cashmere",
      name: "Shane Cashmere",
      price: 219,
      categoryKey: "cashmere",
      image: "assets/images/prod-shane-cashmere.jpg",
    },
    "isabelle-featherlight": {
      id: "isabelle-featherlight",
      name: "Isabelle Featherlight",
      price: 268,
      categoryKey: "women",
      image: "assets/images/prod-isabelle-dress.jpg",
    },
    "elliot-featherlight-polo": {
      id: "elliot-featherlight-polo",
      name: "Elliot Featherlight Polo",
      price: 279,
      categoryKey: "polo",
      image: "assets/images/prod-elliot-polo.jpg",
    },
    "martine-featherlight": {
      id: "martine-featherlight",
      name: "Martine Featherlight",
      price: 189,
      categoryKey: "knitwear",
      image: "assets/images/prod-martine-cardigan.jpg",
    },
    "pilgrim-rib-crew": {
      id: "pilgrim-rib-crew",
      name: "Pilgrim Rib Crew",
      price: 168,
      categoryKey: "essentials",
      image: "assets/images/prod-aidan-fisherman.jpg",
    },
    "mercer-knit-polo": {
      id: "mercer-knit-polo",
      name: "Mercer Knit Polo",
      price: 245,
      categoryKey: "polo",
      image: "assets/images/prod-elliot-polo.jpg",
    },
    "atelier-cashmere-cardigan": {
      id: "atelier-cashmere-cardigan",
      name: "Atelier Cashmere Cardigan",
      price: 295,
      categoryKey: "cashmere",
      image: "assets/images/prod-martine-cardigan.jpg",
    },
    "solstice-knit-tee": {
      id: "solstice-knit-tee",
      name: "Solstice Knit Tee",
      price: 135,
      categoryKey: "essentials",
      image: "assets/images/prod-emelie-tee.jpg",
    },
    "nordic-fisherman-archive": {
      id: "nordic-fisherman-archive",
      name: "Nordic Fisherman Archive",
      price: 310,
      categoryKey: "limited",
      image: "assets/images/prod-aidan-fisherman.jpg",
    },
    "marais-cashmere-edition": {
      id: "marais-cashmere-edition",
      name: "Marais Cashmere Edition",
      price: 340,
      categoryKey: "limited",
      image: "assets/images/prod-shane-cashmere.jpg",
    },
  };

  const SHOWCASE_TABS = {
    bestseller: [
      "camila-featherlight",
      "aidan-fisherman",
      "emelie-featherlight",
      "shane-cashmere",
    ],
    trending: [
      "martine-featherlight",
      "shane-cashmere",
      "isabelle-featherlight",
      "elliot-featherlight-polo",
    ],
    new: [
      "isabelle-featherlight",
      "elliot-featherlight-polo",
      "solstice-knit-tee",
      "aidan-fisherman",
    ],
    oneoff: [
      "nordic-fisherman-archive",
      "marais-cashmere-edition",
      "isabelle-featherlight",
      "atelier-cashmere-cardigan",
    ],
  };

  const CLASSICS_IDS = [
    "elliot-featherlight-polo",
    "martine-featherlight",
    "shane-cashmere",
    "isabelle-featherlight",
  ];

  const state = {
    activeTab: "bestseller",
    cart: [],
    wishlist: [],
    activeQuickViewId: null,
    selectedSize: "M",
    activeInfoKey: null,
    lastFocusedEl: null,
    newsletterState: null,
    checkoutDone: false,
  };

  function tr(key, fallback = "") {
    if (
      window.FashionFableI18n &&
      typeof window.FashionFableI18n.t === "function"
    ) {
      const value = window.FashionFableI18n.t(key, fallback);
      if (value !== key) return value;
    }
    return fallback || key;
  }

  function formatPrice(amount) {
    return `$${Number(amount).toFixed(2)}`;
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function createHeartSvg() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute(
      "d",
      "M12 20.5L10.55 19.18C5.4 14.51 2 11.43 2 7.65C2 4.57 4.42 2.2 7.5 2.2C9.24 2.2 10.91 3.01 12 4.29C13.09 3.01 14.76 2.2 16.5 2.2C19.58 2.2 22 4.57 22 7.65C22 11.43 18.6 14.51 13.45 19.19L12 20.5Z",
    );
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "1.8");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);
    return svg;
  }

  function hasProduct(id) {
    return (
      typeof id === "string" &&
      Object.prototype.hasOwnProperty.call(PRODUCTS, id)
    );
  }

  function loadStorage() {
    try {
      const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      if (Array.isArray(savedCart)) {
        state.cart = savedCart
          .filter((item) => {
            if (!item || typeof item !== "object") return false;
            const qty = Number(item.qty);
            return (
              hasProduct(item.id) &&
              VALID_SIZES.includes(item.size) &&
              Number.isFinite(qty) &&
              qty >= 1
            );
          })
          .map((item) => ({
            id: item.id,
            size: item.size,
            qty: Math.min(99, Math.floor(Number(item.qty))),
          }));
      }
    } catch {
      state.cart = [];
    }

    try {
      const savedWishlist = JSON.parse(
        localStorage.getItem(WISHLIST_KEY) || "[]",
      );
      if (Array.isArray(savedWishlist)) {
        state.wishlist = [...new Set(savedWishlist.filter(hasProduct))];
      }
    } catch {
      state.wishlist = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch {
      // Ignore storage write errors
    }
  }

  function saveWishlist() {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(state.wishlist));
    } catch {
      // Ignore storage write errors
    }
  }

  function updateHeaderBadges() {
    const bagCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const bagBadge = document.getElementById("bag-count");
    if (bagBadge) {
      bagBadge.textContent = String(bagCount);
      bagBadge.hidden = bagCount === 0;
    }

    const wishBadge = document.getElementById("wishlist-count");
    if (wishBadge) {
      wishBadge.textContent = String(state.wishlist.length);
      wishBadge.hidden = state.wishlist.length === 0;
    }
  }

  function toggleWishlist(productId) {
    if (!hasProduct(productId)) return;
    const idx = state.wishlist.indexOf(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
    } else {
      state.wishlist.push(productId);
    }
    saveWishlist();
    updateHeaderBadges();
    syncWishlistButtons();

    if (state.activeInfoKey === "wishlist") {
      renderInfoModal("wishlist");
    }
  }

  function syncWishlistButtons() {
    const addLabel = tr("featured.addWishlist", "Save to wishlist");
    const removeLabel = tr("featured.removeWishlist", "Remove from wishlist");

    document.querySelectorAll("[data-wishlist-btn]").forEach((btn) => {
      const id = btn.getAttribute("data-wishlist-btn");
      const saved = state.wishlist.includes(id);
      btn.classList.toggle("is-saved", saved);
      btn.setAttribute("aria-pressed", String(saved));
      btn.setAttribute("aria-label", saved ? removeLabel : addLabel);
    });

    const qvWishBtn = document.getElementById("qv-wishlist-btn");
    if (qvWishBtn && state.activeQuickViewId) {
      const saved = state.wishlist.includes(state.activeQuickViewId);
      qvWishBtn.textContent = saved
        ? tr("modal.savedWishlist", "SAVED IN WISHLIST")
        : tr("modal.saveWishlist", "SAVE TO WISHLIST");
    }
  }

  function buildProductCard(product) {
    const card = createEl("article", "product-card");
    const media = createEl("div", "product-media");

    const mediaBtn = createEl("button", "product-media-trigger");
    mediaBtn.type = "button";
    mediaBtn.setAttribute("aria-label", product.name);
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.loading = "lazy";
    img.decoding = "async";
    mediaBtn.appendChild(img);
    mediaBtn.addEventListener("click", () =>
      openQuickView(product.id, mediaBtn),
    );

    const saved = state.wishlist.includes(product.id);
    const wishBtn = createEl("button", `wishlist-btn${saved ? " is-saved" : ""}`);
    wishBtn.type = "button";
    wishBtn.setAttribute("data-wishlist-btn", product.id);
    wishBtn.setAttribute("aria-pressed", String(saved));
    wishBtn.setAttribute(
      "aria-label",
      saved
        ? tr("featured.removeWishlist", "Remove from wishlist")
        : tr("featured.addWishlist", "Save to wishlist"),
    );
    wishBtn.appendChild(createHeartSvg());
    wishBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(product.id);
    });

    const qvBtn = createEl(
      "button",
      "quickview-bar",
      tr("featured.quickView", "QUICK VIEW"),
    );
    qvBtn.type = "button";
    qvBtn.addEventListener("click", () => openQuickView(product.id, qvBtn));

    media.append(mediaBtn, wishBtn, qvBtn);

    const meta = createEl("div", "product-meta");
    const nameBtn = createEl("button", "product-name", product.name);
    nameBtn.type = "button";
    nameBtn.addEventListener("click", () => openQuickView(product.id, nameBtn));
    const priceEl = createEl(
      "span",
      "product-price",
      formatPrice(product.price),
    );

    meta.append(nameBtn, priceEl);
    card.append(media, meta);
    return card;
  }

  function renderFeaturedGrid(animate = false) {
    const grid = document.getElementById("featured-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const ids = SHOWCASE_TABS[state.activeTab] || SHOWCASE_TABS.bestseller;
    ids.forEach((id, idx) => {
      const product = PRODUCTS[id];
      if (!product) return;
      const card = buildProductCard(product);
      card.style.setProperty("--stagger", String(idx));
      if (animate) card.classList.add("is-stagger-in");
      grid.appendChild(card);
    });
  }

  function renderClassicsGrid() {
    const grid = document.getElementById("classics-grid");
    if (!grid) return;
    grid.innerHTML = "";

    CLASSICS_IDS.forEach((id, idx) => {
      const product = PRODUCTS[id];
      if (!product) return;
      const card = buildProductCard(product);
      card.style.setProperty("--stagger", String(idx));
      grid.appendChild(card);
    });
  }

  function updateShowcaseInkBar() {
    const tabsWrap = document.querySelector(".showcase-tabs");
    const activeTab = tabsWrap?.querySelector(".showcase-tab.is-active");
    if (!tabsWrap || !activeTab || activeTab.offsetWidth <= 0) return;

    tabsWrap.style.setProperty(
      "--tab-ink-left",
      `${activeTab.offsetLeft - 2}px`,
    );
    tabsWrap.style.setProperty(
      "--tab-ink-width",
      `${activeTab.offsetWidth + 4}px`,
    );
    tabsWrap.classList.add("has-ink-bar");
  }

  function activateShowcaseTab(tabKey, moveFocus = false) {
    if (!SHOWCASE_TABS[tabKey]) return;
    state.activeTab = tabKey;

    const tabs = Array.from(document.querySelectorAll("[data-showcase-tab]"));
    const panel = document.getElementById("featured-tabpanel");

    tabs.forEach((tab) => {
      const active = tab.getAttribute("data-showcase-tab") === tabKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.setAttribute("tabindex", active ? "0" : "-1");
      if (active && panel) panel.setAttribute("aria-labelledby", tab.id);
      if (active && moveFocus) tab.focus();
    });

    updateShowcaseInkBar();
    renderFeaturedGrid(true);
  }

  function bindShowcaseTabs() {
    const tabs = Array.from(document.querySelectorAll("[data-showcase-tab]"));
    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        activateShowcaseTab(tab.getAttribute("data-showcase-tab"), false);
      });

      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
        else if (e.key === "ArrowLeft")
          next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;

        if (next !== null) {
          e.preventDefault();
          activateShowcaseTab(
            tabs[next].getAttribute("data-showcase-tab"),
            true,
          );
        }
      });
    });

    document.querySelectorAll("[data-tab-jump]").forEach((link) => {
      link.addEventListener("click", () => {
        const targetTab = link.getAttribute("data-tab-jump");
        if (targetTab) activateShowcaseTab(targetTab, false);
      });
    });
  }

  /* ========================================================================
     Overlays, Focus Trap, Quick-View, Bag Drawer, Info Modal
     ======================================================================== */
  function trapFocus(e, container) {
    if (e.key !== "Tab" || container.hidden) return;
    const focusables = Array.from(
      container.querySelectorAll(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((el) => !el.closest("[hidden]") && el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (!container.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
      return;
    }
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function resolveFocusReturnTarget(triggerEl) {
    const candidate = triggerEl || document.activeElement;
    if (candidate && candidate.nodeType === 1) {
      if (
        candidate.closest("#quickview-modal, #bag-drawer, #info-modal") &&
        state.lastFocusedEl
      ) {
        return state.lastFocusedEl;
      }
      if (candidate.closest("#mobile-drawer")) {
        return document.getElementById("nav-toggle");
      }
    }
    return candidate;
  }

  function closeAllOverlays(restoreFocus = true) {
    const overlays = [
      document.getElementById("quickview-modal"),
      document.getElementById("bag-drawer"),
      document.getElementById("info-modal"),
    ];
    let anyClosed = false;

    overlays.forEach((el) => {
      if (el && !el.hidden) {
        el.hidden = true;
        anyClosed = true;
      }
    });

    if (anyClosed) {
      document.body.classList.remove("overlay-open");
      state.activeQuickViewId = null;
      state.activeInfoKey = null;
      state.checkoutDone = false;

      if (
        restoreFocus &&
        state.lastFocusedEl &&
        document.contains(state.lastFocusedEl) &&
        !state.lastFocusedEl.closest("[hidden]") &&
        state.lastFocusedEl.offsetParent !== null &&
        typeof state.lastFocusedEl.focus === "function"
      ) {
        state.lastFocusedEl.focus();
      }
      if (restoreFocus) {
        state.lastFocusedEl = null;
      }
    }
  }

  function renderQuickView(productId) {
    if (!hasProduct(productId)) return;
    const product = PRODUCTS[productId];

    const img = document.getElementById("qv-image");
    const cat = document.getElementById("qv-category");
    const title = document.getElementById("qv-title");
    const price = document.getElementById("qv-price");
    const desc = document.getElementById("qv-desc");
    const addBtn = document.getElementById("qv-add-btn");

    if (img) {
      img.src = product.image;
      img.alt = product.name;
    }
    if (cat) {
      cat.textContent = tr(
        `products.categories.${product.categoryKey}`,
        product.categoryKey,
      );
    }
    if (title) title.textContent = product.name;
    if (price) price.textContent = formatPrice(product.price);
    if (desc) desc.textContent = tr(`products.${product.id}.desc`, "");
    if (addBtn) addBtn.textContent = tr("modal.addToBag", "ADD TO BAG");

    document.querySelectorAll("#qv-sizes .size-btn").forEach((btn) => {
      const selected = btn.getAttribute("data-size") === state.selectedSize;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });

    syncWishlistButtons();
  }

  function openQuickView(productId, triggerEl) {
    const modal = document.getElementById("quickview-modal");
    if (!modal || !hasProduct(productId)) return;

    const returnTarget = resolveFocusReturnTarget(triggerEl);
    closeAllOverlays(false);
    closeAllSearchDropdowns();
    state.activeQuickViewId = productId;
    state.selectedSize = "M";
    state.lastFocusedEl = returnTarget;

    renderQuickView(productId);
    modal.hidden = false;
    document.body.classList.add("overlay-open");
    document.getElementById("qv-close-btn")?.focus();
  }

  function addToCart(productId, size) {
    if (!hasProduct(productId) || !VALID_SIZES.includes(size)) return;
    state.checkoutDone = false;
    const existing = state.cart.find(
      (item) => item.id === productId && item.size === size,
    );
    if (existing) {
      existing.qty = Math.min(99, existing.qty + 1);
    } else {
      state.cart.push({ id: productId, size, qty: 1 });
    }
    saveCart();
    updateHeaderBadges();
    renderBag();
  }

  function updateCartQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;
    item.qty = Math.min(99, item.qty + delta);
    if (item.qty <= 0) {
      state.cart.splice(index, 1);
    }
    saveCart();
    updateHeaderBadges();
    renderBag();
  }

  function renderBag() {
    const container = document.getElementById("bag-items");
    const subtotalEl = document.getElementById("bag-subtotal");
    const meterText = document.getElementById("shipping-meter-text");
    const meterFill = document.getElementById("shipping-bar-fill");
    const footerEl = document.getElementById("bag-footer");
    const statusEl = document.getElementById("bag-status");
    if (!container) return;

    const subtotal = state.cart.reduce(
      (sum, item) => sum + (PRODUCTS[item.id]?.price || 0) * item.qty,
      0,
    );

    const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
    if (meterFill) meterFill.style.width = `${pct}%`;

    if (meterText) {
      if (subtotal >= FREE_SHIPPING_THRESHOLD) {
        meterText.textContent = tr(
          "bag.freeShippingUnlocked",
          "You've unlocked complimentary shipping!",
        );
      } else {
        const remaining = formatPrice(FREE_SHIPPING_THRESHOLD - subtotal);
        meterText.textContent = tr(
          "bag.freeShippingRemaining",
          "Add {amount} more for complimentary shipping ($70+).",
        ).replace("{amount}", remaining);
      }
    }

    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
    if (statusEl) {
      statusEl.hidden = !state.checkoutDone;
      statusEl.textContent = state.checkoutDone
        ? tr("bag.checkoutSuccess", "Thank you. Your demo order has been placed.")
        : "";
    }

    container.innerHTML = "";
    if (!state.cart.length) {
      const empty = createEl("div", "bag-empty");
      empty.appendChild(
        createEl("p", "", tr("bag.empty", "Your shopping bag is currently empty.")),
      );
      const contBtn = createEl(
        "button",
        "btn-outline",
        tr("bag.continueShopping", "CONTINUE SHOPPING"),
      );
      contBtn.type = "button";
      contBtn.addEventListener("click", () => closeAllOverlays(true));
      empty.appendChild(contBtn);
      container.appendChild(empty);
      if (footerEl) footerEl.hidden = true;
      return;
    }

    if (footerEl) footerEl.hidden = false;

    const sizeLabel = tr("bag.size", "Size");
    const removeLabel = tr("bag.remove", "Remove");
    const decLabel = tr("bag.qtyDecrease", "Decrease quantity");
    const incLabel = tr("bag.qtyIncrease", "Increase quantity");

    state.cart.forEach((entry, index) => {
      const product = PRODUCTS[entry.id];
      if (!product) return;

      const row = createEl("div", "bag-item");
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      row.appendChild(img);

      const details = createEl("div", "bag-item-details");
      const top = createEl("div", "bag-item-top");
      top.append(
        createEl("span", "bag-item-name", product.name),
        createEl("strong", "", formatPrice(product.price * entry.qty)),
      );

      const sizeEl = createEl(
        "span",
        "bag-item-size",
        `${sizeLabel}: ${entry.size}`,
      );

      const bottom = createEl("div", "bag-item-bottom");
      const qtyBox = createEl("div", "qty-control");

      const decBtn = createEl("button", "qty-btn", "−");
      decBtn.type = "button";
      decBtn.setAttribute("aria-label", decLabel);
      decBtn.addEventListener("click", () => updateCartQty(index, -1));

      const qtyVal = createEl("span", "qty-value", String(entry.qty));

      const incBtn = createEl("button", "qty-btn", "+");
      incBtn.type = "button";
      incBtn.setAttribute("aria-label", incLabel);
      incBtn.addEventListener("click", () => updateCartQty(index, 1));

      qtyBox.append(decBtn, qtyVal, incBtn);

      const remBtn = createEl("button", "text-action-btn text-action-muted", removeLabel);
      remBtn.type = "button";
      remBtn.addEventListener("click", () => updateCartQty(index, -entry.qty));

      bottom.append(qtyBox, remBtn);
      details.append(top, sizeEl, bottom);
      row.appendChild(details);
      container.appendChild(row);
    });
  }

  function openBag(triggerEl) {
    const drawer = document.getElementById("bag-drawer");
    if (!drawer) return;

    const returnTarget = resolveFocusReturnTarget(triggerEl);
    closeAllOverlays(false);
    closeMobileDrawer(false);
    state.lastFocusedEl = returnTarget;
    renderBag();
    drawer.hidden = false;
    document.body.classList.add("overlay-open");
    document.getElementById("bag-close-btn")?.focus();
  }

  function renderInfoModal(infoKey) {
    const titleEl = document.getElementById("info-modal-title");
    const bodyEl = document.getElementById("info-modal-body");
    if (!titleEl || !bodyEl) return;

    bodyEl.innerHTML = "";

    if (infoKey === "wishlist") {
      titleEl.textContent = tr("modal.wishlistTitle", "Your Wishlist");
      if (!state.wishlist.length) {
        bodyEl.appendChild(
          createEl(
            "p",
            "",
            tr(
              "modal.wishlistEmpty",
              "Your wishlist is currently empty. Tap the heart on any piece to save it for later.",
            ),
          ),
        );
        return;
      }

      const list = createEl("div", "wishlist-list");
      state.wishlist.forEach((id) => {
        const product = PRODUCTS[id];
        if (!product) return;

        const row = createEl("div", "wishlist-row");
        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        const info = createEl("div", "wishlist-row-info");
        info.append(
          createEl("strong", "", product.name),
          createEl("span", "", formatPrice(product.price)),
        );

        const actions = createEl("div", "wishlist-row-actions");
        const viewBtn = createEl(
          "button",
          "text-action-btn",
          tr("modal.viewItem", "QUICK VIEW"),
        );
        viewBtn.type = "button";
        viewBtn.addEventListener("click", () => openQuickView(product.id, viewBtn));

        const remBtn = createEl(
          "button",
          "text-action-btn text-action-muted",
          tr("modal.remove", "Remove"),
        );
        remBtn.type = "button";
        remBtn.addEventListener("click", () => toggleWishlist(product.id));

        actions.append(viewBtn, remBtn);
        row.append(img, info, actions);
        list.appendChild(row);
      });
      bodyEl.appendChild(list);
      return;
    }

    titleEl.textContent = tr(`info.${infoKey}.title`, "");
    bodyEl.appendChild(createEl("p", "", tr(`info.${infoKey}.body`, "")));

    const ul = createEl("ul", "info-bullets");
    ["b1", "b2", "b3"].forEach((bulletKey) => {
      const text = tr(`info.${infoKey}.${bulletKey}`, "");
      if (text) ul.appendChild(createEl("li", "", text));
    });
    if (ul.children.length) bodyEl.appendChild(ul);
  }

  function openInfoModal(infoKey, triggerEl) {
    const modal = document.getElementById("info-modal");
    if (!modal) return;

    const returnTarget = resolveFocusReturnTarget(triggerEl);
    closeAllOverlays(false);
    closeMobileDrawer(false);
    state.activeInfoKey = infoKey;
    state.lastFocusedEl = returnTarget;
    renderInfoModal(infoKey);
    modal.hidden = false;
    document.body.classList.add("overlay-open");
    document.getElementById("info-close-btn")?.focus();
  }

  /* ========================================================================
     Live Search
     ======================================================================== */
  function closeAllSearchDropdowns() {
    document.querySelectorAll(".search-dropdown").forEach((dd) => {
      dd.hidden = true;
    });
  }

  function renderSearchResults(inputEl, dropdownEl) {
    const query = inputEl.value.trim().toLowerCase();
    dropdownEl.innerHTML = "";

    if (!query) {
      dropdownEl.hidden = true;
      return;
    }

    const matches = Object.values(PRODUCTS).filter((product) => {
      const cat = tr(
        `products.categories.${product.categoryKey}`,
        product.categoryKey,
      ).toLowerCase();
      return (
        product.name.toLowerCase().includes(query) || cat.includes(query)
      );
    });

    if (!matches.length) {
      dropdownEl.appendChild(
        createEl(
          "p",
          "search-empty",
          tr("nav.noResults", "No matching pieces found."),
        ),
      );
      dropdownEl.hidden = false;
      return;
    }

    matches.slice(0, 6).forEach((product) => {
      const btn = createEl("button", "search-result-item");
      btn.type = "button";

      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;

      const textWrap = createEl("div");
      textWrap.append(
        createEl("span", "search-result-name", product.name),
        createEl(
          "span",
          "search-result-cat",
          tr(`products.categories.${product.categoryKey}`, product.categoryKey),
        ),
      );

      const price = createEl(
        "span",
        "search-result-price",
        formatPrice(product.price),
      );

      btn.append(img, textWrap, price);
      btn.addEventListener("click", () => {
        inputEl.value = "";
        closeAllSearchDropdowns();
        openQuickView(product.id, inputEl);
      });
      dropdownEl.appendChild(btn);
    });

    dropdownEl.hidden = false;
  }

  function bindSearch() {
    const pairs = [
      ["desktop-search-input", "desktop-search-results"],
      ["mobile-search-input", "mobile-search-results"],
    ];

    pairs.forEach(([inputId, dropdownId]) => {
      const inputEl = document.getElementById(inputId);
      const dropdownEl = document.getElementById(dropdownId);
      if (!inputEl || !dropdownEl) return;

      inputEl.addEventListener("input", () =>
        renderSearchResults(inputEl, dropdownEl),
      );
      inputEl.addEventListener("focus", () => {
        if (inputEl.value.trim()) renderSearchResults(inputEl, dropdownEl);
      });
    });

    const mobileSearchToggle = document.getElementById("mobile-search-toggle");
    const mobileSearchBar = document.getElementById("mobile-search-bar");
    const mobileSearchInput = document.getElementById("mobile-search-input");

    mobileSearchToggle?.addEventListener("click", () => {
      if (!mobileSearchBar) return;
      const willOpen = mobileSearchBar.hidden;
      closeMobileDrawer(false);
      mobileSearchBar.hidden = !willOpen;
      mobileSearchToggle.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) mobileSearchInput?.focus();
      else closeAllSearchDropdowns();
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) {
        closeAllSearchDropdowns();
      }
    });
  }

  /* ========================================================================
     Navigation, Mobile Drawer, Overlays & Newsletter Bindings
     ======================================================================== */
  function closeMobileDrawer(restoreFocus = false) {
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("nav-toggle");
    if (!drawer || !toggle) return;

    drawer.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("data-i18n-aria", "nav.menuOpen");
    toggle.setAttribute(
      "aria-label",
      tr("nav.menuOpen", "Open navigation menu"),
    );

    if (restoreFocus) toggle.focus();
  }

  function bindNavigationAndScroll() {
    const header = document.getElementById("site-header");
    const drawer = document.getElementById("mobile-drawer");
    const toggle = document.getElementById("nav-toggle");
    const mobileSearchBar = document.getElementById("mobile-search-bar");
    const mobileSearchToggle = document.getElementById("mobile-search-toggle");

    toggle?.addEventListener("click", () => {
      if (!drawer) return;
      const willOpen = drawer.hidden;
      if (willOpen && mobileSearchBar && !mobileSearchBar.hidden) {
        mobileSearchBar.hidden = true;
        mobileSearchToggle?.setAttribute("aria-expanded", "false");
      }
      drawer.hidden = !willOpen;
      toggle.setAttribute("aria-expanded", String(willOpen));

      const ariaKey = willOpen ? "nav.menuClose" : "nav.menuOpen";
      toggle.setAttribute("data-i18n-aria", ariaKey);
      toggle.setAttribute(
        "aria-label",
        tr(
          ariaKey,
          willOpen ? "Close navigation menu" : "Open navigation menu",
        ),
      );
    });

    drawer?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeMobileDrawer(false));
    });

    document.addEventListener("click", (e) => {
      if (drawer && !drawer.hidden && header && !header.contains(e.target)) {
        closeMobileDrawer(false);
      }
    });

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      header?.classList.toggle("is-scrolled", y > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function bindOverlays() {
    const qvModal = document.getElementById("quickview-modal");
    const bagDrawer = document.getElementById("bag-drawer");
    const infoModal = document.getElementById("info-modal");

    document
      .getElementById("qv-close-btn")
      ?.addEventListener("click", () => closeAllOverlays(true));
    document
      .getElementById("bag-close-btn")
      ?.addEventListener("click", () => closeAllOverlays(true));
    document
      .getElementById("info-close-btn")
      ?.addEventListener("click", () => closeAllOverlays(true));

    [qvModal, bagDrawer, infoModal].forEach((overlay) => {
      overlay?.addEventListener("click", (e) => {
        if (e.target === overlay) closeAllOverlays(true);
      });
    });

    document.querySelectorAll("#qv-sizes .size-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const size = btn.getAttribute("data-size");
        state.selectedSize = VALID_SIZES.includes(size) ? size : "M";
        document.querySelectorAll("#qv-sizes .size-btn").forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-selected", active);
          other.setAttribute("aria-pressed", String(active));
        });
      });
    });

    document.getElementById("qv-add-btn")?.addEventListener("click", () => {
      if (!state.activeQuickViewId) return;
      addToCart(state.activeQuickViewId, state.selectedSize);
      const trigger = state.lastFocusedEl;
      openBag(trigger);
    });

    document
      .getElementById("qv-wishlist-btn")
      ?.addEventListener("click", () => {
        if (state.activeQuickViewId) toggleWishlist(state.activeQuickViewId);
      });

    document
      .getElementById("bag-trigger")
      ?.addEventListener("click", (e) => openBag(e.currentTarget));

    document
      .getElementById("wishlist-trigger")
      ?.addEventListener("click", (e) =>
        openInfoModal("wishlist", e.currentTarget),
      );

    document
      .getElementById("mobile-wishlist-trigger")
      ?.addEventListener("click", (e) =>
        openInfoModal("wishlist", e.currentTarget),
      );

    document.querySelectorAll("[data-info-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-info-trigger");
        if (key) openInfoModal(key, btn);
      });
    });

    document
      .getElementById("bag-checkout-btn")
      ?.addEventListener("click", () => {
        if (!state.cart.length) return;
        state.cart = [];
        state.checkoutDone = true;
        saveCart();
        updateHeaderBadges();
        renderBag();
      });

    document.addEventListener("keydown", (e) => {
      if (qvModal && !qvModal.hidden) trapFocus(e, qvModal);
      if (bagDrawer && !bagDrawer.hidden) trapFocus(e, bagDrawer);
      if (infoModal && !infoModal.hidden) trapFocus(e, infoModal);

      if (e.key === "Escape") {
        closeAllSearchDropdowns();
        if (
          (qvModal && !qvModal.hidden) ||
          (bagDrawer && !bagDrawer.hidden) ||
          (infoModal && !infoModal.hidden)
        ) {
          closeAllOverlays(true);
          return;
        }
        const mobileSearchBar = document.getElementById("mobile-search-bar");
        const mobileSearchToggle = document.getElementById("mobile-search-toggle");
        if (mobileSearchBar && !mobileSearchBar.hidden) {
          mobileSearchBar.hidden = true;
          mobileSearchToggle?.setAttribute("aria-expanded", "false");
          mobileSearchToggle?.focus();
          return;
        }
        const drawer = document.getElementById("mobile-drawer");
        if (drawer && !drawer.hidden) {
          closeMobileDrawer(true);
        }
      }
    });
  }

  function bindNewsletter() {
    const form = document.getElementById("newsletter-form");
    const input = document.getElementById("newsletter-email");
    const status = document.getElementById("newsletter-status");
    if (!form || !input || !status) return;

    const updateStatus = () => {
      if (state.newsletterState === "invalid") {
        status.className = "newsletter-status is-error";
        status.textContent = tr(
          "footer.newsletterInvalid",
          "Please enter a valid email address.",
        );
      } else if (state.newsletterState === "success") {
        status.className = "newsletter-status is-success";
        status.textContent = tr(
          "footer.newsletterSuccess",
          "Thank you for subscribing to FashionFable.",
        );
      } else {
        status.className = "newsletter-status";
        status.textContent = "";
      }
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        state.newsletterState = "invalid";
        updateStatus();
        input.focus();
        return;
      }
      state.newsletterState = "success";
      updateStatus();
      form.reset();
    });

    window.addEventListener("fashionfable:langchange", updateStatus);
  }

  function initScrollReveal() {
    const sections = document.querySelectorAll(".reveal-section");
    if (!sections.length) return;

    const reducedMotion = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || typeof window.IntersectionObserver !== "function") {
      sections.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    document.documentElement.classList.add("has-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 },
    );

    sections.forEach((el) => observer.observe(el));
  }

  function initBannerParallax() {
    const sections = [
      document.getElementById("new-week"),
      document.getElementById("mission"),
    ].filter(Boolean);
    if (!sections.length) return;

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (motionQuery?.matches) {
        sections.forEach((el) => el.style.removeProperty("--parallax-offset"));
        return;
      }

      const vh = window.innerHeight || 1;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.bottom <= -100 || rect.top >= vh + 100) return;
        const denom = vh * 0.5 + rect.height * 0.5 || 1;
        const raw = (vh * 0.5 - (rect.top + rect.height * 0.5)) / denom;
        const progress = Math.max(-1, Math.min(1, raw));
        section.style.setProperty(
          "--parallax-offset",
          `${(progress * 72).toFixed(1)}px`,
        );
      });
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    motionQuery?.addEventListener?.("change", schedule);
    update();
  }

  function renderAllDynamic() {
    renderFeaturedGrid(false);
    renderClassicsGrid();
    updateShowcaseInkBar();
    updateHeaderBadges();
    renderBag();
    if (state.activeQuickViewId) renderQuickView(state.activeQuickViewId);
    if (state.activeInfoKey) renderInfoModal(state.activeInfoKey);
  }

  async function bootstrap() {
    loadStorage();
    bindNavigationAndScroll();
    bindShowcaseTabs();
    bindSearch();
    bindOverlays();
    bindNewsletter();
    initScrollReveal();
    initBannerParallax();

    window.addEventListener("fashionfable:langchange", renderAllDynamic);
    window.addEventListener("resize", updateShowcaseInkBar, { passive: true });

    window.FashionFableTheme?.init();
    if (window.FashionFableI18n) {
      await window.FashionFableI18n.init();
    } else {
      renderAllDynamic();
    }

    updateShowcaseInkBar();
    document.fonts?.ready?.then(updateShowcaseInkBar);
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})();
