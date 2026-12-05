(function () {
  "use strict";
  var C = window.SAMZCO_CONFIG;
  if (!C) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function money(n) { return "$" + n.toFixed(2); }
  function isSafeUrl(u) { return typeof u === "string" && /^https:\/\//i.test(u); }

  var inBundle = (C.bundle && C.bundle.contents) || [];
  var sum = C.products.reduce(function (a, p) { return inBundle.indexOf(p.id) > -1 ? a + p.price : a; }, 0);

  function buyControl(p) {
    if (isSafeUrl(p.checkout)) {
      var a = el("a", "btn-primary", "Buy on Etsy - " + money(p.price));
      a.href = p.checkout; a.target = "_blank"; a.rel = "noopener noreferrer";
      return a;
    }
    var b = el("span", "btn-soon", "Opening soon - " + money(p.price));
    b.setAttribute("aria-disabled", "true");
    return b;
  }

  function card(p) {
    var c = el("article", "card");
    c.dataset.type = p.type;
    c.id = p.id;
    var img = el("img", "card-img"); img.src = p.image; img.alt = p.name + " preview"; img.loading = "lazy"; img.width = 640; img.height = 400;
    c.appendChild(img);
    var body = el("div", "card-body");
    body.appendChild(el("span", "tag", p.type === "Excel" ? "Excel workbook" : "Printable PDF"));
    body.appendChild(el("h3", "card-title", p.name));
    body.appendChild(el("p", "card-text", p.blurb));
    var ul = el("ul", "card-list");
    p.includes.forEach(function (i) { ul.appendChild(el("li", null, i)); });
    body.appendChild(ul);
    body.appendChild(buyControl(p));
    c.appendChild(body);
    return c;
  }

  var grid = document.getElementById("product-grid");
  if (grid) C.products.forEach(function (p) { grid.appendChild(card(p)); });

  var bundle = document.getElementById("bundle");
  if (bundle) {
    var b = C.bundle;
    var wrap = el("div", "bundle-wrap");
    var img = el("img", "bundle-img"); img.src = b.image; img.alt = b.name + " preview"; img.loading = "lazy";
    var info = el("div");
    info.appendChild(el("span", "tag", "Bundle"));
    info.appendChild(el("h2", "section-title", b.name));
    info.appendChild(el("p", "card-text", b.blurb));
    var price = el("p", "bundle-price");
    price.appendChild(el("span", "bundle-now", money(b.price)));
    price.appendChild(el("span", "bundle-was", "Bought separately: " + money(sum)));
    info.appendChild(price);
    info.appendChild(buyControl(b));
    wrap.appendChild(img); wrap.appendChild(info);
    bundle.appendChild(wrap);
  }

  /* filter tabs */
  var tabs = document.querySelectorAll("[data-filter]");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      var f = t.getAttribute("data-filter");
      tabs.forEach(function (x) { x.setAttribute("aria-pressed", x === t ? "true" : "false"); });
      document.querySelectorAll("#product-grid .card").forEach(function (c) {
        c.style.display = (f === "all" || c.dataset.type === f) ? "" : "none";
      });
    });
  });

  /* footer details */
  document.querySelectorAll("[data-support-email]").forEach(function (n) {
    n.textContent = C.supportEmail; n.href = "mailto:" + C.supportEmail;
  });
  document.querySelectorAll("[data-ai-disclosure]").forEach(function (n) { n.textContent = C.aiDisclosure; });
  var yr = document.getElementById("year"); if (yr) yr.textContent = new Date().getFullYear();

  /* email sign-up: only shown when a real form endpoint AND a real free file are configured */
  var box = document.getElementById("signup");
  if (box) {
    if (isSafeUrl(C.emailFormAction) && C.freeGiftName) {
      box.hidden = false;
      var h = document.getElementById("signup-title"); if (h) h.textContent = "Get a free " + C.freeGiftName;
      var form = document.getElementById("signup-form"); if (form) form.action = C.emailFormAction;
    } else {
      box.hidden = true;
    }
  }
})();
