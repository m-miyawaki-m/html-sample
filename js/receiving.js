"use strict";

(function () {
  var qty = 1;

  // Populate product select
  function populateProducts() {
    var data = Store.load();
    var select = document.getElementById("productSelect");
    for (var i = 0; i < data.products.length; i++) {
      var p = data.products[i];
      var opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.name + " (" + p.sku + ")";
      select.appendChild(opt);
    }
  }

  // Populate location select
  function populateLocations() {
    var locations = Store.getLocations();
    var select = document.getElementById("locationSelect");
    var allLocations = ["A-1-1", "A-1-2", "A-1-3", "A-2-1", "A-3-2", "B-1-2", "B-2-1", "C-1-1", "C-2-3", "D-1-1"];
    for (var i = 0; i < allLocations.length; i++) {
      var opt = document.createElement("option");
      opt.value = allLocations[i];
      opt.textContent = allLocations[i];
      select.appendChild(opt);
    }
  }

  // Quantity controls
  document.getElementById("qtyMinus").addEventListener("click", function () {
    if (qty > 1) {
      qty--;
      document.getElementById("qtyValue").textContent = qty;
    }
  });

  document.getElementById("qtyPlus").addEventListener("click", function () {
    qty++;
    document.getElementById("qtyValue").textContent = qty;
  });

  // Confirm button
  document.getElementById("confirmBtn").addEventListener("click", function () {
    var productId = parseInt(document.getElementById("productSelect").value);
    if (!productId) {
      showToast("商品を選択してください");
      return;
    }

    var success = Store.addHistory("in", productId, qty);
    if (success) {
      var product = Store.getProduct(productId);
      showToast(product.name + " +" + qty + " 入荷完了");
      qty = 1;
      document.getElementById("qtyValue").textContent = qty;
      document.getElementById("productSelect").value = "";
      document.getElementById("locationSelect").value = "";
      renderHistory();
    }
  });

  // Render history
  function renderHistory() {
    var data = Store.load();
    var historyEl = document.getElementById("historyList");
    var inHistory = [];
    for (var i = 0; i < data.history.length; i++) {
      if (data.history[i].type === "in") {
        inHistory.push(data.history[i]);
      }
    }
    inHistory = inHistory.slice(0, 10);

    if (inHistory.length === 0) {
      historyEl.innerHTML = '<div class="empty-state"><div class="empty-icon">📋</div>入荷履歴はありません</div>';
      return;
    }

    var html = "";
    for (var j = 0; j < inHistory.length; j++) {
      var h = inHistory[j];
      var product = Store.getProduct(h.productId);
      html +=
        '<div class="history-item">' +
          '<span class="type in">入荷</span>' +
          '<div class="info"><span class="product">' + (product ? product.name : "不明") + '</span> +' + h.qty + '</div>' +
          '<span class="time">' + formatDate(h.date) + ' ' + formatTime(h.date) + '</span>' +
        '</div>';
    }
    historyEl.innerHTML = html;
  }

  // Check URL params for scan result
  var params = new URLSearchParams(window.location.search);
  var scannedProduct = params.get("product");
  if (scannedProduct) {
    document.getElementById("productSelect").value = scannedProduct;
  }

  // Init
  populateProducts();
  populateLocations();
  renderHistory();
})();
