"use strict";

(function () {
  var data = Store.load();
  var stats = Store.getTodayStats();
  var alerts = Store.getAlerts();

  // Summary cards
  var summaryEl = document.getElementById("summaryCards");
  summaryEl.innerHTML =
    '<div class="summary-card"><div class="value red">' + stats.inCount + '</div><div class="label">今日の入荷</div></div>' +
    '<div class="summary-card"><div class="value blue">' + stats.outCount + '</div><div class="label">今日の出荷</div></div>' +
    '<div class="summary-card"><div class="value green">' + stats.totalQty.toLocaleString() + '</div><div class="label">総在庫数</div></div>';

  // Alert badge
  var badgeEl = document.getElementById("alertBadge");
  if (alerts.length > 0) {
    badgeEl.textContent = alerts.length + "件の警告";
  } else {
    badgeEl.style.display = "none";
  }

  // Alert list
  var alertListEl = document.getElementById("alertList");
  if (alerts.length === 0) {
    alertListEl.innerHTML = '<div class="empty-state"><div class="empty-icon">✅</div>アラートはありません</div>';
  } else {
    var alertHtml = "";
    for (var i = 0; i < alerts.length; i++) {
      var p = alerts[i];
      alertHtml +=
        '<div class="alert-item">' +
          '<div><span class="name">' + p.name + '</span></div>' +
          '<span class="qty">残り ' + p.qty + '個</span>' +
        '</div>';
    }
    alertListEl.innerHTML = alertHtml;
  }

  // History list (recent 5)
  var historyEl = document.getElementById("historyList");
  var recent = data.history.slice(0, 5);
  if (recent.length === 0) {
    historyEl.innerHTML = '<div class="empty-state"><div class="empty-icon">📋</div>履歴はありません</div>';
  } else {
    var histHtml = "";
    for (var j = 0; j < recent.length; j++) {
      var h = recent[j];
      var product = Store.getProduct(h.productId);
      var typeCls = h.type === "in" ? "in" : "out";
      var typeLabel = h.type === "in" ? "入荷" : "出荷";
      var sign = h.type === "in" ? "+" : "-";
      histHtml +=
        '<div class="history-item">' +
          '<span class="type ' + typeCls + '">' + typeLabel + '</span>' +
          '<div class="info"><span class="product">' + (product ? product.name : "不明") + '</span> ' + sign + h.qty + '</div>' +
          '<span class="time">' + formatTime(h.date) + '</span>' +
        '</div>';
    }
    historyEl.innerHTML = histHtml;
  }
})();
