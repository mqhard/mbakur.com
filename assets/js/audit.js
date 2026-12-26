/* استبيان التشخيص: التنقل بين الأقسام، وحفظ الإجابات في جهاز العميل، ورسائل الإرسال. */
(function () {
  "use strict";
  var form = document.querySelector(".au-form");
  if (!form) return;
  var KEY = "mbakur-audit", $ = function (s, c) { return (c || document).querySelector(s); };
  var all = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var steps = all(".au-step", form), prog = $(".au-prog"), note = $(".form-note", form), now = 0;
  var query = new URLSearchParams(location.search);
  var fields = all("input, textarea", form).filter(function (f) { return f.type !== "hidden" && f.name !== "website" && f.name !== "consent"; });

  // التخزين قد يكون مقفلاً في بعض المتصفحات: الاستبيان يعمل بدونه
  function store(v) { try { if (v === null) localStorage.removeItem(KEY); else localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  function saved() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }

  if (query.get("sent") === "1") {
    store(null);
    form.hidden = true;
    var done = $(".au-done"); done.hidden = false;
    $("h2", done).focus({ preventScroll: true });
    done.scrollIntoView({ block: "center" });
    return;
  }

  // الخيارات تُحفظ برقمها، فتبقى صحيحة بالعربي والإنجليزي
  function save() {
    var d = { step: now, v: {} };
    fields.forEach(function (f, i) { if (f.type === "checkbox") { if (f.checked) d.v[i] = 1; } else if (f.value) d.v[i] = f.value; });
    store(d);
  }
  var old = saved(), vals = old.v || {};
  fields.forEach(function (f, i) { if (vals[i] === undefined) return; if (f.type === "checkbox") f.checked = true; else if (!f.value) f.value = vals[i]; });

  function show(n, move) {
    now = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach(function (s, i) { s.classList.toggle("is-on", i === now); });
    all("button", prog).forEach(function (b, i) {
      b.classList.toggle("is-past", i + 1 < now); b.classList.toggle("is-now", i + 1 === now);
      if (i + 1 === now) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
    prog.style.setProperty("--at", now);
    note.textContent = "";
    if (window.lenis) window.lenis.resize();
    if (!move) return;
    var y = prog.getBoundingClientRect().top + window.scrollY - 96;
    if (window.lenis) window.lenis.scrollTo(y, { duration: 0.7 }); else window.scrollTo(0, y);
    $("h2", steps[now]).focus({ preventScroll: true });
    save();
  }
  function check(from, to) {
    for (var i = from; i <= to; i++) {
      var bad = all("input, textarea", steps[i]).filter(function (f) { var ok = f.checkValidity(); if (f.type !== "checkbox") f.setAttribute("aria-invalid", ok ? "false" : "true"); return !ok; })[0];
      if (bad) {
        if (i !== now) show(i, true);
        note.textContent = "";
        bad.focus({ preventScroll: false }); bad.reportValidity();
        return false;
      }
    }
    return true;
  }

  form.parentNode.classList.add("is-js");
  form.noValidate = true;
  prog.hidden = false;
  show(old.step || 0, false);

  form.addEventListener("click", function (e) {
    if (e.target.closest("[data-next]")) { if (check(now, now)) show(now + 1, true); }
    else if (e.target.closest("[data-prev]")) show(now - 1, true);
  });
  prog.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b) show(+b.getAttribute("data-go"), true); });
  form.addEventListener("input", save);
  form.addEventListener("change", save);
  form.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.isComposing && e.target.tagName === "INPUT" && now < steps.length - 1) { e.preventDefault(); if (e.target.type !== "checkbox" && check(now, now)) show(now + 1, true); }
  });
  form.addEventListener("submit", function (e) {
    save();
    if (!check(0, steps.length - 1)) { e.preventDefault(); return; }
    if (location.protocol !== "file:") $("[type=submit]", form).disabled = true;
  });
  window.addEventListener("pageshow", function () { $("[type=submit]", form).disabled = false; });

  if (query.get("error") === "1") {
    var box = $(".au-error"); box.hidden = false;
    show(steps.length - 1, false);
    $("[data-copy]", box).addEventListener("click", function () {
      var btn = this, out = [];
      steps.forEach(function (s) {
        out.push("", "* " + $("h2", s).textContent + " *");
        all(".field", s).forEach(function (f) {
          var c = all("input:checked", f).map(function (x) { return x.value; }), t = $("input:not([type=checkbox]), textarea", f), v = t ? t.value.trim() : c.join(", ");
          if (v) out.push($("label", f).textContent + ": " + v);
        });
      });
      navigator.clipboard.writeText(out.join("\n").trim()).then(function () { btn.textContent = btn.getAttribute("data-done"); });
    });
  }
})();
