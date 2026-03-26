"use strict";

/* === Dummy Data Management (localStorage) === */
var Store = {
  KEY: "wms_data",

  getDefault: function () {
    return {
      products: [
        { id: 1, name: "段ボール箱 A", sku: "SKU-001", qty: 2, location: "A-1-3", threshold: 10 },
        { id: 2, name: "段ボール箱 B", sku: "SKU-002", qty: 1, location: "A-2-1", threshold: 5 },
        { id: 3, name: "パレット C", sku: "SKU-003", qty: 150, location: "B-2-1", threshold: 20 },
        { id: 4, name: "部品 D", sku: "SKU-004", qty: 89, location: "A-3-2", threshold: 15 },
        { id: 5, name: "資材 E", sku: "SKU-005", qty: 15, location: "C-1-1", threshold: 20 },
        { id: 6, name: "梱包材 F", sku: "SKU-006", qty: 200, location: "B-1-2", threshold: 30 },
        { id: 7, name: "ラベル G", sku: "SKU-007", qty: 500, location: "C-2-3", threshold: 50 },
        { id: 8, name: "工具 H", sku: "SKU-008", qty: 8, location: "D-1-1", threshold: 10 }
      ],
      history: [
        { id: 1, type: "in", productId: 3, qty: 50, date: "2026-03-27T10:30:00" },
        { id: 2, type: "out", productId: 4, qty: 20, date: "2026-03-27T10:15:00" },
        { id: 3, type: "in", productId: 5, qty: 30, date: "2026-03-27T09:45:00" },
        { id: 4, type: "out", productId: 1, qty: 5, date: "2026-03-27T09:30:00" },
        { id: 5, type: "in", productId: 6, qty: 100, date: "2026-03-27T09:00:00" },
        { id: 6, type: "out", productId: 7, qty: 30, date: "2026-03-26T17:00:00" },
        { id: 7, type: "in", productId: 8, qty: 10, date: "2026-03-26T16:30:00" }
      ],
      nextHistoryId: 8
    };
  },

  load: function () {
    var raw = localStorage.getItem(this.KEY);
    if (!raw) {
      var data = this.getDefault();
      this.save(data);
      return data;
    }
    return JSON.parse(raw);
  },

  save: function (data) {
    localStorage.setItem(this.KEY, JSON.stringify(data));
  },

  reset: function () {
    localStorage.removeItem(this.KEY);
    return this.load();
  },

  getProduct: function (id) {
    var data = this.load();
    for (var i = 0; i < data.products.length; i++) {
      if (data.products[i].id === id) return data.products[i];
    }
    return null;
  },

  getProductBySku: function (sku) {
    var data = this.load();
    for (var i = 0; i < data.products.length; i++) {
      if (data.products[i].sku === sku) return data.products[i];
    }
    return null;
  },

  addHistory: function (type, productId, qty) {
    var data = this.load();
    var product = null;
    for (var i = 0; i < data.products.length; i++) {
      if (data.products[i].id === productId) {
        product = data.products[i];
        break;
      }
    }
    if (!product) return false;

    if (type === "in") {
      product.qty += qty;
    } else {
      if (product.qty < qty) return false;
      product.qty -= qty;
    }

    data.history.unshift({
      id: data.nextHistoryId++,
      type: type,
      productId: productId,
      qty: qty,
      date: new Date().toISOString()
    });

    this.save(data);
    return true;
  },

  getAlerts: function () {
    var data = this.load();
    var alerts = [];
    for (var i = 0; i < data.products.length; i++) {
      var p = data.products[i];
      if (p.qty <= p.threshold) {
        alerts.push(p);
      }
    }
    return alerts;
  },

  getTodayStats: function () {
    var data = this.load();
    var today = new Date().toISOString().slice(0, 10);
    var inCount = 0;
    var outCount = 0;
    var totalQty = 0;

    for (var i = 0; i < data.history.length; i++) {
      if (data.history[i].date.slice(0, 10) === today) {
        if (data.history[i].type === "in") inCount++;
        else outCount++;
      }
    }
    for (var j = 0; j < data.products.length; j++) {
      totalQty += data.products[j].qty;
    }
    return { inCount: inCount, outCount: outCount, totalQty: totalQty };
  },

  getLocations: function () {
    var data = this.load();
    var locs = {};
    for (var i = 0; i < data.products.length; i++) {
      var loc = data.products[i].location.split("-")[0];
      locs[loc] = true;
    }
    return Object.keys(locs).sort();
  }
};

/* === Utility === */
function formatTime(isoStr) {
  var d = new Date(isoStr);
  var h = ("0" + d.getHours()).slice(-2);
  var m = ("0" + d.getMinutes()).slice(-2);
  return h + ":" + m;
}

function formatDate(isoStr) {
  var d = new Date(isoStr);
  var mon = d.getMonth() + 1;
  var day = d.getDate();
  return mon + "/" + day;
}

function showToast(msg) {
  var toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

function qtyClass(product) {
  if (product.qty <= 0) return "low";
  if (product.qty <= product.threshold) return "low";
  if (product.qty <= product.threshold * 2) return "warning";
  return "normal";
}
