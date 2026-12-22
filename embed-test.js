/* SEM sound-archives directory: EMBED TEST ONLY (stand-in data, not the real directory).
 * Pasted onto an SEM page as:
 *   <div id="sem-archives-test"></div>
 *   <script src="https://<host>/embed-test.js" defer></script>
 * It writes "Embed works" into the div and draws a 3-row table from test.json,
 * fetched from the same place this script came from. Text is inserted as text, never as HTML.
 */
(function () {
  "use strict";
  var script = document.currentScript;
  var base = script ? script.src.replace(/[^\/]*$/, "") : "";

  function el(tag, text, cls) {
    var e = document.createElement(tag);
    if (text != null) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }

  function css() {
    if (document.getElementById("sem-archives-test-css")) return;
    var s = el("style");
    s.id = "sem-archives-test-css";
    s.textContent = [
      "#sem-archives-test{font-family:Roboto,system-ui,sans-serif;color:#333;max-width:48rem;margin:1.5rem 0}",
      "#sem-archives-test .sat-ok{display:inline-block;background:#8c001a;color:#fff;font-weight:700;padding:.35rem .7rem;border-radius:3px}",
      "#sem-archives-test .sat-note{color:#5f6060;font-size:.875rem;margin:.6rem 0 1rem;max-width:38rem}",
      "#sem-archives-test table{border-collapse:collapse;width:100%;font-size:.95rem}",
      "#sem-archives-test th,#sem-archives-test td{text-align:left;padding:.45rem .6rem;border-bottom:1px solid #dcdcdc;vertical-align:top}",
      "#sem-archives-test th{font-weight:700;border-bottom:2px solid #8c001a}",
      "#sem-archives-test .sat-err{color:#8c001a;font-weight:700}",
      "@media (max-width:600px){#sem-archives-test td,#sem-archives-test th{padding:.35rem .3rem;font-size:.85rem}}"
    ].join("\n");
    document.head.appendChild(s);
  }

  function run() {
    var box = document.getElementById("sem-archives-test");
    if (!box) return;                      // renders nothing outside its own div
    css();
    box.textContent = "";
    box.appendChild(el("p", "Embed works", "sat-ok"));
    box.appendChild(el("p", "Test only: the archives below are invented stand-ins, loaded from " +
      base + "test.json. Screen width: " + window.innerWidth + "px.", "sat-note"));
    fetch(base + "test.json", { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var t = el("table"), head = el("tr");
        ["Archive", "Type", "City", "Country"].forEach(function (h) {
          var th = el("th", h); th.scope = "col"; head.appendChild(th);
        });
        var thead = el("thead"); thead.appendChild(head); t.appendChild(thead);
        var tb = el("tbody");
        data.archives.forEach(function (a) {
          var tr = el("tr");
          [a.name, a.type, a.city, a.country].forEach(function (v) { tr.appendChild(el("td", v)); });
          tb.appendChild(tr);
        });
        t.appendChild(tb);
        box.appendChild(t);
        box.appendChild(el("p", "Data loaded: " + data.archives.length + " rows (test build " + data.build + ").", "sat-note"));
      })
      .catch(function (e) {
        box.appendChild(el("p", "Script ran, but the test data did not load (" + e.message + ").", "sat-err"));
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
