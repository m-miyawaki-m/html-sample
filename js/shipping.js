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
      opt.textContent = p.name + " (" + p.sku + ") - 在庫: " + p.qty;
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
    var destination = document.getElementById("destinationSelect").value;

    if (!productId) {
      showToast("商品を選択してください");
      return;
    }
    if (!destination) {
      showToast("出荷先を選択してください");
      return;
    }

    var product = Store.getProduct(productId);
    if (product.qty < qty) {
      showToast("在庫が不足しています（残り" + product.qty + "個）");
      return;
    }

    var success = Store.addHistory("out", productId, qty);
    if (success) {
      showToast(product.name + " -" + qty + " 出荷完了");
      qty = 1;
      document.getElementById("qtyValue").textContent = qty;
      document.getElementById("productSelect").value = "";
      document.getElementById("destinationSelect").value = "";
      // Refresh product list to update stock display
      var select = document.getElementById("productSelect");
      select.innerHTML = '<option value="">商品を選択</option>';
      populateProducts();
      renderHistory();
    }
  });

  // Render history
  function renderHistory() {
    var data = Store.load();
    var historyEl = document.getElementById("historyList");
    var outHistory = [];
    for (var i = 0; i < data.history.length; i++) {
      if (data.history[i].type === "out") {
        outHistory.push(data.history[i]);
      }
    }
    outHistory = outHistory.slice(0, 10);

    if (outHistory.length === 0) {
      historyEl.innerHTML = '<div class="empty-state"><div class="empty-icon">📋</div>出荷履歴はありません</div>';
      return;
    }

    var html = "";
    for (var j = 0; j < outHistory.length; j++) {
      var h = outHistory[j];
      var product = Store.getProduct(h.productId);
      html +=
        '<div class="history-item">' +
          '<span class="type out">出荷</span>' +
          '<div class="info"><span class="product">' + (product ? product.name : "不明") + '</span> -' + h.qty + '</div>' +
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
  renderHistory();
})();
