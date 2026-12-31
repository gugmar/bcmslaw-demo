/* Ricerca statica client-side (senza WordPress/PHP) */
(function () {
  var indexPromise = null;
  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch("/bcmslaw-demo/assets/data/search-index.json")
        .then(function (r) { return r.json(); })
        .catch(function () { return []; });
    }
    return indexPromise;
  }

  function showResults(query, items, isEn) {
    var existing = document.getElementById("bcms-static-search-modal");
    if (existing) existing.remove();

    var overlay = document.createElement("div");
    overlay.id = "bcms-static-search-modal";
    overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.65);z-index:99999;display:flex;align-items:flex-start;justify-content:center;padding:80px 20px;overflow:auto;";

    var box = document.createElement("div");
    box.style.cssText = "background:#fff;max-width:720px;width:100%;padding:32px;box-shadow:0 12px 40px rgba(0,0,0,0.3);font-family:Raleway,sans-serif;position:relative;";

    var close = document.createElement("button");
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", isEn ? "Close" : "Chiudi");
    close.style.cssText = "position:absolute;top:14px;right:18px;border:0;background:none;font-size:28px;cursor:pointer;color:#333;line-height:1;";
    close.onclick = function () { overlay.remove(); };
    box.appendChild(close);

    var h = document.createElement("h3");
    h.style.cssText = "margin:0 0 18px 0;font-weight:300;font-size:22px;color:#222;";
    h.textContent = (isEn ? "Search results for: " : "Risultati di ricerca per: ") + '"' + query + '"';
    box.appendChild(h);

    if (!items.length) {
      var p = document.createElement("p");
      p.style.cssText = "color:#666;margin:0;";
      p.textContent = isEn ? "No matching pages found." : "Nessun contenuto trovato.";
      box.appendChild(p);
    } else {
      var ul = document.createElement("ul");
      ul.style.cssText = "list-style:none;padding:0;margin:0;";
      items.slice(0, 12).forEach(function (it) {
        var li = document.createElement("li");
        li.style.cssText = "padding:12px 0;border-bottom:1px solid #eee;";
        var a = document.createElement("a");
        a.href = it.url;
        a.textContent = it.title;
        a.style.cssText = "font-size:16px;font-weight:500;color:#222;text-decoration:none;display:block;margin-bottom:4px;";
        var ex = document.createElement("div");
        ex.textContent = it.excerpt;
        ex.style.cssText = "font-size:13px;color:#666;line-height:1.5;";
        li.appendChild(a);
        li.appendChild(ex);
        ul.appendChild(li);
      });
      box.appendChild(ul);
    }

    overlay.appendChild(box);
    overlay.addEventListener("click", function (ev) { if (ev.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("form.search-form, form.search-form-title").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="search"], input[name="s"], input[type="text"]');
        var q = (input && input.value || "").trim();
        if (!q) return;
        var isEn = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 ||
                   window.location.pathname.indexOf("/en/") === 0;
        loadIndex().then(function (records) {
          var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
          var matches = records.filter(function (rec) {
            if (isEn ? rec.lang !== "en" : rec.lang === "en") return false;
            var hay = (rec.title + " " + rec.text).toLowerCase();
            return terms.every(function (t) { return hay.indexOf(t) !== -1; });
          });
          showResults(q, matches, isEn);
        });
      });
    });
  });
})();
