// ヘルプページの小さな振る舞い（外部ライブラリなし）
// - 見出しに # リンクを付け、右の「このページの内容」を h2 / h3 から組み立てる
// - 読んでいる見出しを目次で強調する
// - 狭い画面でサイドバーを開閉する / 配色を切り替える / コードをコピーする
(function () {
  "use strict";

  var THEME_KEY = "tagle-docs-theme";
  var article = document.querySelector(".article");

  function slugify(text, used) {
    var base = text.trim().toLowerCase()
      .replace(/[\s　]+/g, "-")
      .replace(/[!-,./:-@[-^`{-~、。「」（）・？！]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "section";
    var slug = base;
    var n = 2;
    while (used[slug] || document.getElementById(slug)) {
      slug = base + "-" + n;
      n += 1;
    }
    used[slug] = true;
    return slug;
  }

  // 見出しの # リンクと目次
  function buildToc() {
    if (!article) return;
    var headings = article.querySelectorAll("h2, h3");
    var toc = document.querySelector(".toc");
    var list = document.querySelector(".toc-list");
    var used = {};
    var links = [];

    headings.forEach(function (h) {
      if (h.closest(".figure, .cards")) return;
      if (!h.id) h.id = slugify(h.textContent || "", used);

      var anchor = document.createElement("a");
      anchor.className = "heading-anchor";
      anchor.href = "#" + h.id;
      anchor.textContent = "#";
      anchor.setAttribute("aria-label", "この見出しへのリンク");
      h.insertBefore(anchor, h.firstChild);

      if (!list) return;
      var li = document.createElement("li");
      li.className = h.tagName === "H3" ? "toc-h3" : "toc-h2";
      var a = document.createElement("a");
      a.href = "#" + h.id;
      // # リンクを除いた見出しの文字だけを目次に出す
      a.textContent = (h.textContent || "").replace(/^#/, "").trim();
      li.appendChild(a);
      list.appendChild(li);
      links.push({ heading: h, link: a });
    });

    if (toc && links.length >= 2) toc.hidden = false;
    if (links.length === 0 || !("IntersectionObserver" in window)) return;

    // 画面の上の方を通り過ぎた最後の見出しを「読んでいるところ」とする
    var observer = new IntersectionObserver(function () {
      var current = null;
      for (var i = 0; i < links.length; i += 1) {
        if (links[i].heading.getBoundingClientRect().top < window.innerHeight * 0.35) {
          current = links[i];
        }
      }
      if (!current) current = links[0];
      links.forEach(function (item) {
        item.link.classList.toggle("is-active", item === current);
      });
    }, { rootMargin: "0px 0px -60% 0px", threshold: [0, 1] });
    links.forEach(function (item) { observer.observe(item.heading); });
  }

  // 狭い画面のサイドバー
  function setupNav() {
    var button = document.querySelector(".nav-toggle");
    var scrim = document.querySelector(".scrim");
    if (!button) return;
    function setOpen(open) {
      document.body.classList.toggle("nav-open", open);
      button.setAttribute("aria-expanded", open ? "true" : "false");
      button.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    }
    button.addEventListener("click", function () {
      setOpen(!document.body.classList.contains("nav-open"));
    });
    if (scrim) scrim.addEventListener("click", function () { setOpen(false); });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setOpen(false);
    });
  }

  // 配色の切り替え（明るい ⇄ 暗い）。選んだものはこのブラウザにだけ覚える
  function setupTheme() {
    var button = document.querySelector(".theme-toggle");
    if (!button) return;
    button.addEventListener("click", function () {
      var root = document.documentElement;
      var current = root.dataset.theme ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = current === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* 覚えられなくても切り替えは効く */ }
    });
  }

  // コードブロックのコピー
  function setupCopy() {
    if (!article || !navigator.clipboard) return;
    article.querySelectorAll("pre").forEach(function (pre) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "copy-button";
      button.textContent = "コピー";
      button.addEventListener("click", function () {
        var code = pre.querySelector("code");
        navigator.clipboard.writeText((code || pre).textContent || "").then(function () {
          button.textContent = "コピーしました";
          setTimeout(function () { button.textContent = "コピー"; }, 1600);
        }, function () {
          button.textContent = "コピーできませんでした";
        });
      });
      pre.appendChild(button);
    });
  }

  buildToc();
  setupNav();
  setupTheme();
  setupCopy();
})();
