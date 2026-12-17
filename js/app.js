(() => {
  const PRODUCTS = [
    {
      id: "P101",
      name: "Aero 靜音無線滑鼠",
      category: "輸入裝置",
      price_twd: 890,
      features: ["雙模連線", "靜音微動開關"],
      status: "complete",
      notes: "資料完整",
      image: "./assets/images/products/mouse.png",
      source_files: ["產品P101.txt"]
    },
    {
      id: "P102",
      name: "多功能雷射簡報筆",
      category: "簡報配件",
      price_twd: 1290,
      features: ["紅光雷射", "支援翻頁與音量控制"],
      status: "complete",
      notes: "已統一中英文欄位名稱",
      image: "./assets/images/products/presenter.png",
      source_files: ["product_P102.txt"]
    },
    {
      id: "P201",
      name: "高速雙介面隨身碟",
      category: "儲存裝置",
      price_twd: 650,
      features: ["USB-A 與 Type-C 雙接頭", "金屬防潑水外殼"],
      status: "complete",
      notes: "已移除多餘空行",
      image: "./assets/images/products/usb-drive.png",
      source_files: ["隨身碟P201.txt"]
    },
    {
      id: "P202",
      name: "磁吸無線充電盤",
      category: "充電配件",
      price_twd: 1190,
      features: ["15W 快充", "支援 MagSafe 磁吸"],
      status: "complete",
      notes: "已依標準順序重排欄位（產品實拍圖待補）",
      image: null,
      placeholderIcon: "charger",
      source_files: ["prodP202.txt"]
    },
    {
      id: "P301",
      name: "旗艦降噪無線耳機",
      category: "音訊裝置",
      price_twd: 3990,
      features: ["主動式降噪", "30 小時續航"],
      status: "pending_confirmation",
      notes: "已拆出編號 P301；早鳥定價待主管會議確認",
      image: "./assets/images/products/headset.png",
      source_files: ["旗艦無線耳機.txt"]
    },
    {
      id: "P302",
      name: "輕量化機械鍵盤",
      category: "輸入裝置",
      price_twd: 2490,
      features: ["熱插拔軸體", "三模無線連線"],
      status: "complete",
      notes: "已去除定價「元」字樣（產品實拍圖待補）",
      image: null,
      placeholderIcon: "keyboard",
      source_files: ["product-P302.txt"]
    },
    {
      id: "P401",
      name: "極輕薄商務筆電",
      category: "電腦主機",
      price_twd: 32900,
      features: ["極窄邊框螢幕", "隨貨附贈原廠保護套"],
      status: "complete",
      notes: "已合併兩份重複來源檔",
      image: "./assets/images/products/laptop.png",
      source_files: ["prod-P401-copy.txt", "筆電宣傳資料.txt"]
    },
    {
      id: "P402",
      name: "多埠 Type-C 集線器",
      category: "擴充配件",
      price_twd: 1490,
      features: ["HDMI 4K 輸出", "PD 百瓦快充"],
      status: "complete",
      notes: "已統一分隔符號（產品實拍圖待補）",
      image: null,
      placeholderIcon: "hub",
      source_files: ["product-P402.txt"]
    },
    {
      id: "P403",
      name: "環保玻璃隨行水瓶（新品禮贈）",
      category: "待確認",
      price_twd: null,
      features: [],
      status: "pending_confirmation",
      notes: "缺分類與特色；定價及是否列入首波型錄待確認",
      image: "./assets/images/products/glass-bottle.png",
      source_files: ["product-new.txt"]
    }
  ];

  const SPACES = [
    {
      id: "classroom-101",
      title: "標準教學教室 101",
      dims: "1280×960 WebP",
      thumb: "./assets/images/scenes/thumb/classroom-101.webp",
      large: "./assets/images/scenes/large/classroom-101.webp",
      recommended: "建議搭配：P102 多功能雷射簡報筆、P201 高速雙介面隨身碟"
    },
    {
      id: "classroom-102",
      title: "多媒體教室 102",
      dims: "1280×720 WebP",
      thumb: "./assets/images/scenes/thumb/classroom-102.webp",
      large: "./assets/images/scenes/large/classroom-102.webp",
      recommended: "建議搭配：P401 極輕薄商務筆電、P402 多埠 Type-C 集線器"
    },
    {
      id: "meeting-room-201",
      title: "商務會議室 201",
      dims: "720×1280 WebP",
      thumb: "./assets/images/scenes/thumb/meeting-room-201.webp",
      large: "./assets/images/scenes/large/meeting-room-201.webp",
      recommended: "建議搭配：P101 Aero 靜音無線滑鼠、P202 磁吸無線充電盤"
    },
    {
      id: "computer-room-301",
      title: "電腦實作教室 301",
      dims: "800×600 WebP",
      thumb: "./assets/images/scenes/thumb/computer-room-301.webp",
      large: "./assets/images/scenes/large/computer-room-301.webp",
      recommended: "建議搭配：P302 輕量化機械鍵盤、P201 高速雙介面隨身碟"
    },
    {
      id: "lecture-hall-401",
      title: "大型階梯講堂 401",
      dims: "1280×720 WebP",
      thumb: "./assets/images/scenes/thumb/lecture-hall-401.webp",
      large: "./assets/images/scenes/large/lecture-hall-401.webp",
      recommended: "建議搭配：P102 多功能雷射簡報筆、P301 旗艦降噪無線耳機"
    }
  ];

  const PLACEHOLDER_SVGS = {
    charger: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="10"/><path d="M32 54v6"/></svg>`,
    keyboard: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="6" y="18" width="52" height="28" rx="4"/><path d="M14 26h4m6 0h4m6 0h4m6 0h6M14 33h4m6 0h4m6 0h4m6 0h6M18 40h28"/></svg>`,
    hub: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="14" y="20" width="38" height="24" rx="4"/><path d="M6 32h8M24 28v8m8-8v8m8-8v8"/></svg>`
  };

  let activeCategory = "全部";
  let searchQuery = "";

  const filtersEl = document.getElementById("category-filters");
  const searchInput = document.getElementById("search-input");
  const productGrid = document.getElementById("product-grid");
  const spaceGrid = document.getElementById("space-grid");
  const modal = document.getElementById("detail-modal");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function formatPrice(val) {
    if (val === null || val === undefined) return "定價待確認";
    return `NT$ ${Number(val).toLocaleString("zh-TW")}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderCategoryFilters() {
    const categories = ["全部", ...new Set(PRODUCTS.map((p) => p.category || "待確認"))];
    filtersEl.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="pill ${cat === activeCategory ? "is-active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
      )
      .join("");
  }

  function renderProducts() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PRODUCTS.filter((item) => {
      const cat = item.category || "待確認";
      const matchCat = activeCategory === "全部" || cat === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      const haystack = [item.id, item.name, cat, ...(item.features || []), item.notes].join(" ").toLowerCase();
      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      productGrid.innerHTML = `<div class="empty-state">找不到符合「${escapeHtml(searchQuery)}」的產品，請嘗試其他關鍵字或切換分類。</div>`;
      return;
    }

    productGrid.innerHTML = filtered
      .map((item) => {
        const isPending = item.status !== "complete";
        const mediaHtml = item.image
          ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />`
          : `<div class="media-placeholder">${PLACEHOLDER_SVGS[item.placeholderIcon] || ""}<span>產品實拍圖待補</span></div>`;
        const featuresHtml =
          item.features && item.features.length > 0
            ? item.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")
            : `<li>規格特色待確認</li>`;

        return `
          <article class="product-card">
            <div class="product-media">
              <span class="code-badge">${escapeHtml(item.id)}</span>
              <span class="status-badge ${isPending ? "is-pending" : "is-ok"}">${isPending ? "待確認" : "已確認"}</span>
              ${mediaHtml}
            </div>
            <div class="product-body">
              <span class="product-cat">${escapeHtml(item.category || "待確認")}</span>
              <h3 class="product-title">${escapeHtml(item.name)}</h3>
              <ul class="feature-list">${featuresHtml}</ul>
              <div class="product-footer">
                <span class="price ${item.price_twd === null ? "is-pending" : ""}">${formatPrice(item.price_twd)}</span>
                <button type="button" class="detail-btn" data-product-id="${escapeHtml(item.id)}">查看規格</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderSpaces() {
    spaceGrid.innerHTML = SPACES.map(
      (space) => `
        <button type="button" class="space-card" data-space-id="${escapeHtml(space.id)}">
          <div class="space-thumb">
            <img src="${escapeHtml(space.thumb)}" alt="${escapeHtml(space.title)}" loading="lazy" />
          </div>
          <div class="space-info">
            <h3>${escapeHtml(space.title)}</h3>
            <p>${escapeHtml(space.dims)}</p>
          </div>
        </button>
      `
    ).join("");
  }

  function openProductModal(id) {
    const item = PRODUCTS.find((p) => p.id === id);
    if (!item) return;
    const isPending = item.status !== "complete";
    const mediaHtml = item.image
      ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />`
      : `<div class="media-placeholder">${PLACEHOLDER_SVGS[item.placeholderIcon] || ""}<span>產品實拍圖待補</span></div>`;
    const featuresHtml =
      item.features && item.features.length > 0
        ? item.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")
        : `<li>規格特色待確認</li>`;

    modalBody.innerHTML = `
      <div class="modal-media">${mediaHtml}</div>
      <div>
        <span class="eyebrow">${escapeHtml(item.id)} ・ ${escapeHtml(item.category || "待確認")}</span>
        <h2 id="modal-title" style="margin:0 0 0.5rem;">${escapeHtml(item.name)}</h2>
        <p class="price ${item.price_twd === null ? "is-pending" : ""}" style="margin:0 0 0.9rem;">${formatPrice(item.price_twd)}</p>
        <ul class="feature-list" style="margin-bottom:1rem;">${featuresHtml}</ul>
        <p style="margin:0 0 0.5rem;font-size:0.92rem;"><strong>狀態備註：</strong>${escapeHtml(item.notes)}</p>
        <p class="modal-meta">狀態：${isPending ? "需確認後定案" : "資料已確認"} ｜ 來源：${escapeHtml(item.source_files.join("、"))}</p>
      </div>
    `;
    modal.hidden = false;
  }

  function openSpaceModal(id) {
    const space = SPACES.find((s) => s.id === id);
    if (!space) return;
    modalBody.innerHTML = `
      <div class="modal-media"><img src="${escapeHtml(space.large)}" alt="${escapeHtml(space.title)}" /></div>
      <div>
        <span class="eyebrow">應用場域大圖檢視</span>
        <h2 id="modal-title" style="margin:0 0 0.5rem;">${escapeHtml(space.title)}</h2>
        <p style="margin:0 0 0.75rem;color:var(--ink-muted);">${escapeHtml(space.recommended)}</p>
        <p class="modal-meta">圖片規格：${escapeHtml(space.dims)}（1280px 最佳化 WebP）</p>
      </div>
    `;
    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
  }

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    renderCategoryFilters();
    renderProducts();
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  productGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-product-id]");
    if (!btn) return;
    openProductModal(btn.dataset.productId);
  });

  spaceGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-space-id]");
    if (!card) return;
    openSpaceModal(card.dataset.spaceId);
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  renderCategoryFilters();
  renderProducts();
  renderSpaces();
})();
