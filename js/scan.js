"use strict";

(function () {
  var data = Store.load();
  var resultEl = document.getElementById("scanResult");
  var resultNameEl = document.getElementById("resultName");
  var receivingLink = document.getElementById("toReceiving");
  var shippingLink = document.getElementById("toShipping");

  document.getElementById("simulateBtn").addEventListener("click", function () {
    // Pick a random product
    var products = data.products;
    var idx = Math.floor(Math.random() * products.length);
    var product = products[idx];

    resultNameEl.textContent = product.name + " (" + product.sku + ")";
    receivingLink.href = "receiving.html?product=" + product.id;
    shippingLink.href = "shipping.html?product=" + product.id;

    resultEl.classList.add("show");
    showToast("スキャン成功: " + product.sku);
  });
})();
