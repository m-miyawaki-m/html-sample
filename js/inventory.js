"use strict";

(function () {
  var currentFilter = "all";
  var currentSearch = "";

  // Build filter chips
  function buildFilters() {
    var locations = Store.getLocations();
    var chipsEl = document.getElementById("filterChips");
    var html = '<span class="chip active" data-filter="all">全て</span>';
    for (var i = 0; i < locations.length; i++) {
      html += '<span class="chip" data-filter="' + locations[i] + '">' + locations[i] + '棚</span>';
    }
    html += '<span class="chip" data-filter="low">在庫少</span>';
    chipsEl.innerHTML = html;

    // Chip click handlers
    var chips = chipsEl.querySelectorAll(".chip");
    for (var j = 0; j < chips.length; j++) {
      chips[j].addEventListener("click", function () {
        currentFilter = this.getAttribute("data-filter");
        var all = chipsEl.querySelectorAll(".chip");
        for (var k = 0; k < all.length; k++) {
          all[k].classList.remove("active");
        }
        this.classList.add("active");
        renderList();
      });
    }
  }

  // Render product list
  function renderList() {
    var data = Store.load();
    var products = data.products;
    var listEl = document.getElementById("itemList");
    var filtered = [];

    for (var i = 0; i < products.length; i++) {
      var p = products[i];

      // Search filter
      if (currentSearch) {
        var q = currentSearch.toLowerCase();
        if (p.name.toLowerCase().indexOf(q) === -1 && p.sku.toLowerCase().indexOf(q) === -1) {
          continue;
        }
      }

      // Location/status filter
      if (currentFilter === "low") {
        if (p.qty > p.threshold) continue;
      } else if (currentFilter !== "all") {
        if (p.location.split("-")[0] !== currentFilter) continue;
      }

      filtered.push(p);
    }

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div>該当する商品がありません</div>';
      return;
    }

    var html = "";
    for (var j = 0; j < filtered.length; j++) {
      var item = filtered[j];
      var cls = qtyClass(item);
      html +=
        '<div class="item-card" data-id="' + item.id + '">' +
          '<div class="item-info">' +
            '<div class="item-name">' + item.name + '</div>' +
            '<div class="item-meta">' + item.sku + ' | ' + item.location + '</div>' +
          '</div>' +
          '<div class="item-qty ' + cls + '">' + item.qty + '</div>' +
        '</div>';
    }
    listEl.innerHTML = html;

    // Card click handlers for modal
    var cards = listEl.querySelectorAll(".item-card");
    for (var k = 0; k < cards.length; k++) {
      cards[k].addEventListener("click", function () {
        var id = parseInt(this.getAttribute("data-id"));
        showDetail(id);
      });
    }
  }

  // Show detail modal
  function showDetail(id) {
    var product = Store.getProduct(id);
    if (!product) return;

    document.getElementById("modalName").textContent = product.name;
    document.getElementById("modalSku").textContent = product.sku;

    var detailsHtml =
      '<div class="detail-row"><span class="detail-label">在庫数</span><span class="detail-value">' + product.qty + '</span></div>' +
      '<div class="detail-row"><span class="detail-label">ロケーション</span><span class="detail-value">' + product.location + '</span></div>' +
      '<div class="detail-row"><span class="detail-label">しきい値</span><span class="detail-value">' + product.threshold + '</span></div>' +
      '<div class="detail-row"><span class="detail-label">ステータス</span><span class="detail-value">' +
        (product.qty <= product.threshold ? '⚠️ 在庫少' : '✅ 正常') +
      '</span></div>';
    document.getElementById("modalDetails").innerHTML = detailsHtml;

    var overlay = document.getElementById("modalOverlay");
    overlay.classList.add("show");

    overlay.addEventListener("click", function handler(e) {
      if (e.target === overlay) {
        overlay.classList.remove("show");
        overlay.removeEventListener("click", handler);
      }
    });
  }

  // Search input handler
  document.getElementById("searchInput").addEventListener("input", function () {
    currentSearch = this.value;
    renderList();
  });

  // Init
  buildFilters();
  renderList();
})();
