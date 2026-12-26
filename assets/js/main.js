/* qvm2 — الحركة والتفاعل.
   مكتبة خارجية واحدة: Lenis للتمرير الناعم (assets/js/vendor/lenis.min.js).
   كل مشهد مربوط بموضع التمرير، ويتنعّم بحلقة رسم واحدة للصفحة. */
(function () {
  "use strict";

  /* ---------- الإعدادات: عدّلها هنا ---------- */
  var CONFIG = {
    // معرّف فيديو الـ Showreel على يوتيوب. اتركه فارغاً حتى يجهز.
    showreelYoutubeId: "",
    // إلى أن يُرفع الـ Showreel على يوتيوب: زر «شاهد الفيديو» يشغّل فيديو الافتتاح كاملاً بالصوت.
    showreelVideo: "https://mbakur.com/hero-desktop.mp4",
    // رابط أداة حجز المواعيد. اتركه فارغاً لتبقى الأزرار على صفحة التواصل.
    bookingUrl: ""
  };

  var root = document.documentElement;
  // نصوص الواجهة بلغة الصفحة
  var EN = root.lang === "en";
  var UI = EN
    ? { video: "Video", soon: "The showreel is being prepared.<br>Its link is added in assets/js/main.js", local: "The local preview doesn\u2019t send forms. Once uploaded to the hosting, forms are sent through send.php." }
    : { video: "فيديو", soon: "الـ Showreel قيد التجهيز.<br>يُضاف رابطه في ملف assets/js/main.js", local: "المعاينة المحلية لا ترسل النماذج. بعد الرفع على الاستضافة يعمل الإرسال عبر send.php." };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var motion = !reduce && root.classList.contains("motion");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var mobile = function () { return window.innerWidth <= 860; };

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function seg(p, a, b) { return clamp((p - a) / (b - a), 0, 1); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* روابط الحجز: تتحول لأداة الحجز فقط إذا وُضع رابطها */
  if (/^https?:\/\//.test(CONFIG.bookingUrl)) {
    $$("[data-booking]").forEach(function (a) { a.setAttribute("href", CONFIG.bookingUrl); a.setAttribute("rel", "noopener"); });
  }

  /* ---------- التمرير الناعم ---------- */
  var lenis = null;
  if (motion && typeof window.Lenis === "function") {
    lenis = new window.Lenis({ autoRaf: false, lerp: 0.09, wheelMultiplier: 1 });
    window.lenis = lenis; // متاح للتجربة من أدوات المطوّر
  }
  function scrollY() { return lenis ? lenis.scroll : window.scrollY; }

  /* روابط داخل الصفحة: تمرير ناعم مع ترك مسافة للرأس */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.getElementById(id.slice(1));
      if (!target) return;
      // صفحة الأعمال: الرابط إلى حاسة أو إلى شيء داخلها يفتح غرفتها أولاً
      var room = target.closest && target.closest(".room");
      if (room) { e.preventDefault(); openRoom(room.id, target === room ? null : target); return; }
      if (!lenis) return;
      e.preventDefault();
      lenis.scrollTo(anchorTop(target), { duration: 1.4 });
      history.replaceState(null, "", id);
    });
  });

  /* ---------- الرأس ---------- */
  var header = $(".site-header");
  var toggle = $(".nav-toggle");
  var nav = $(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (header) header.classList.remove("is-hidden");
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("is-open"); }); });
  }
  var lastY = scrollY();
  var hasHeroScene = !!$(".hero[data-scene]");
  function headerTick() {
    if (!header) return;
    var y = scrollY(), vh = window.innerHeight;
    header.classList.toggle("is-scrolled", hasHeroScene ? y > Math.min(vh * 0.5, 320) : y > 20);
    if (!motion) return;
    var open = nav && nav.classList.contains("is-open");
    var focused = header.contains(document.activeElement);
    if (y > vh * 0.22 && y > lastY + 2 && !open && !focused) header.classList.add("is-hidden");
    else if (y < lastY - 2 || y <= vh * 0.22 || focused) header.classList.remove("is-hidden");
    lastY = y;
  }

  /* ---------- الافتتاح: سطرا العنوان ---------- */
  var heroIntro = $(".hero, .q-hero");
  if (heroIntro) requestAnimationFrame(function () { setTimeout(function () { heroIntro.classList.add("is-ready"); }, 120); });

  /* ---------- الظهور العادي ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && motion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, sibs = el.parentElement ? $$(":scope > .reveal", el.parentElement) : [el];
        var i = Math.max(0, sibs.indexOf(el));
        if (!el.hasAttribute("data-delay") && sibs.length > 1) el.style.transitionDelay = (i % 4) * 0.08 + "s";
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -15% 0px", threshold: 0.01 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- صور يوتيوب: قص الأشرطة السوداء، وصورة أوضح للإطارات الكبيرة ---------- */
  var VERTICAL = ["OlnzoL0Xd4Y", "jX74idisrEI", "nPvtkaZAOU4", "qI_ZLyrH_30", "NK9aRPfZt7w", "wQgCGCDW5J8", "2bKyT6JuVjQ", "9ETj9ZmK89M", "G3tW-rWMxiI"];
  function ytInfo(img) {
    var m = (img.currentSrc || img.src).match(/img\.youtube\.com\/vi\/([^/]+)\/(\w+)\.jpg/);
    return m ? { id: m[1], kind: m[2] } : null;
  }
  function fitThumb(img) {
    var info = ytInfo(img);
    if (!info || !img.complete || !img.naturalWidth) return;
    var box = img.parentElement, W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    var iw = img.naturalWidth, ih = img.naturalHeight, cw, ch, ratio = parseFloat(img.getAttribute("data-ratio"));
    // data-ratio: فيلم مصوّر بنسبة عريضة (مثل 2.39) تُقص أشرطته السوداء من الصورة
    if (ratio) { cw = iw; ch = iw / ratio; }
    else if (iw >= 1280) { cw = iw; ch = ih; }
    else if (VERTICAL.indexOf(info.id) > -1) { ch = ih; cw = ih * 9 / 16; }
    else { cw = iw; ch = iw * 9 / 16; }
    var cover = Math.max(W / iw, H / ih), need = Math.max(W / cw, H / ch);
    img.style.setProperty("--fit", (need / cover).toFixed(3));
  }
  function prepThumb(img) {
    var info = ytInfo(img);
    if (!info) return;
    img.addEventListener("load", function () { fitThumb(img); });
    if (img.complete) fitThumb(img);
    // صورة بدقة أعلى للفيديوهات الأفقية في الإطارات الكبيرة
    if (info.kind === "hqdefault" && VERTICAL.indexOf(info.id) === -1 && img.parentElement.clientWidth > 520) {
      var hi = new Image();
      hi.onload = function () { if (hi.naturalWidth >= 1280) img.src = hi.src; };
      hi.src = "https://img.youtube.com/vi/" + info.id + "/maxresdefault.jpg";
    }
  }
  var thumbs = $$("img.media, .player img");
  thumbs.forEach(prepThumb);

  /* ---------- محرك المشاهد ---------- */
  var scenes = [];
  function scene(s) { s.cur = null; s.last = null; s.lerp = s.lerp || 0.14; scenes.push(s); return s; }
  // التقدم داخل قسم مثبّت: 0 عند بداية التثبيت، 1 عند نهايته
  function pinned(el, vh) { var r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - vh), 0, 1); }
  // التقدم أثناء المرور: 0 حين تكون حافة العنصر العليا عند a من الشاشة، 1 حين تصل b
  function through(el, vh, a, b) { var r = el.getBoundingClientRect(); return clamp((vh * a - r.top) / (vh * (a - b)), 0, 1); }

  /* 1. الافتتاح */
  var heroEl = $('.hero[data-scene="hero"]');
  if (heroEl && motion) (function () {
    var media = $(".hero__media", heroEl), video = $("video", media), shade = $(".hero__shade", heroEl);
    var copy = $(".hero__copy", heroEl), arch = $(".hero__arch", heroEl), play = $(".hero__play", heroEl), cap = $(".hero__caption", heroEl);
    var box = { t: 0, r: 0, b: 0, l: 0 };
    function layout() {
      var vw = root.clientWidth, vh = window.innerHeight, g = clamp(vw * 0.04, 20, 48);
      if (!mobile()) {
        var W = Math.min(vw * 0.36, 600), H = W * 10 / 16, top = vh / 2 - H / 2 + 40;
        box = { t: top, b: vh - top - H, l: g, r: vw - g - W };
      } else {
        var prev = copy.style.transform; copy.style.transform = "none";
        var bottomOfCopy = copy.getBoundingClientRect().bottom - heroEl.querySelector(".hero__sticky").getBoundingClientRect().top;
        copy.style.transform = prev;
        var bottom = 96, topM = Math.max(bottomOfCopy + 22, vh * 0.42);
        if (vh - topM - bottom < 150) topM = vh - bottom - 150;
        box = { t: topM, b: bottom, l: g, r: g };
      }
      s.last = null;
    }
    var s = scene({
      lerp: 0.16,
      measure: function (vh) { return pinned(heroEl, vh); },
      render: function (p) {
        var vw = root.clientWidth, vh = window.innerHeight;
        var e = easeInOut(seg(p, 0.03, 0.42)), k = 1 - e;
        var t = box.t * k, r = box.r * k, b = box.b * k, l = box.l * k;
        media.style.clipPath = "inset(" + t.toFixed(1) + "px " + r.toFixed(1) + "px " + b.toFixed(1) + "px " + l.toFixed(1) + "px round " + (22 * k).toFixed(1) + "px)";
        video.style.transform = "scale(" + mix(1.14, 1, e).toFixed(4) + ")";
        shade.style.opacity = mix(0.3, 0.62, seg(p, 0.25, 0.6)).toFixed(3);
        var o = 1 - seg(p, 0.02, 0.24);
        copy.style.opacity = o.toFixed(3);
        copy.style.transform = "translate3d(0," + (-seg(p, 0.02, 0.6) * vh * 0.32).toFixed(1) + "px,0)";
        copy.style.visibility = o < 0.02 ? "hidden" : "visible";
        arch.style.opacity = (1 - seg(p, 0, 0.3)).toFixed(3);
        var cx = l + (vw - l - r) / 2, cy = t + (vh - t - b) / 2;
        play.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0) translate(-50%,-50%) scale(" + mix(1, 1.18, e).toFixed(3) + ")";
        var c = seg(p, 0.44, 0.6);
        cap.style.opacity = c.toFixed(3);
        cap.style.transform = "translate3d(0," + ((1 - easeOut(c)) * 26).toFixed(1) + "px,0)";
      },
      layout: layout
    });
  })();

  /* 4. اللقطات تتجمع حول العنوان */
  var convergeEl = $('[data-scene="converge"]');
  if (convergeEl && motion) (function () {
    var head = $(".constellation__head", convergeEl);
    var floats = $$(".float", convergeEl).map(function (el) {
      var f = (el.getAttribute("data-from") || "0,0,0").split(",").map(Number);
      return { el: el, x: f[0], y: f[1], r: f[2], rest: Number(el.getAttribute("data-rest") || 0), depth: Number(el.getAttribute("data-depth") || 1) };
    });
    scene({
      lerp: 0.1,
      desktopOnly: true,
      // التقدم يبدأ قبل التثبيت حتى لا تدخل الشاشة فارغة
      measure: function (vh) { var r = convergeEl.getBoundingClientRect(); return clamp((vh - r.top) / r.height, 0, 1); },
      render: function (p) {
        var vw = root.clientWidth, vh = window.innerHeight;
        var a = easeOut(seg(p, 0.08, 0.56)), drift = seg(p, 0.56, 1);
        floats.forEach(function (f) {
          var x = f.x / 100 * vw * (1 - a), y = f.y / 100 * vh * (1 - a) - f.depth * drift * 80;
          var rot = mix(f.r, f.rest, a), sc = mix(1.3, 1, a);
          f.el.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0) rotate(" + rot.toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")";
          f.el.style.opacity = clamp(a * 2.2, 0, 1).toFixed(3);
        });
        var h = seg(p, 0.36, 0.52), he = easeOut(h);
        head.style.opacity = h.toFixed(3);
        head.style.transform = "translate3d(0," + ((1 - he) * 34 - drift * 30).toFixed(1) + "px,0) scale(" + mix(0.94, 1, he).toFixed(4) + ")";
      },
      reset: function () { floats.forEach(function (f) { f.el.style.transform = ""; f.el.style.opacity = ""; }); head.style.opacity = ""; head.style.transform = ""; }
    });
  })();

  /* 4ب. شريط الأعمال الأفقي */
  var reelEl = $('[data-scene="reelx"]');
  if (reelEl) (function () {
    var viewport = $(".reel-x__viewport", reelEl), track = $(".reel-x__track", reelEl);
    var cards = $$(".xcard:not(.xcard--end)", reelEl), count = $(".reel-x__count b", reelEl), bar = $(".reel-x__bar", reelEl);
    var all = $$(".xcard", reelEl), total = 0, centers = [];
    function setCount(i) { var t = String(i + 1).padStart(2, "0"); if (count.textContent !== t) count.textContent = t; }
    // في الجوال (أو بدون حركة) الشريط يُسحب باليد، والعدّاد يتبع البطاقة الوسطى
    viewport.addEventListener("scroll", function () {
      var vc = viewport.getBoundingClientRect(), mid = vc.left + vc.width / 2, best = 0, bd = 1e9;
      cards.forEach(function (c, i) { var r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
      setCount(best);
      var max = viewport.scrollWidth - viewport.clientWidth;
      bar.style.setProperty("--bar", mix(0.14, 1, max ? Math.abs(viewport.scrollLeft) / max : 0).toFixed(4));
    }, { passive: true });
    if (!motion) return;
    function layout() {
      track.style.transform = "none";
      all.forEach(function (c) { c.style.transform = ""; });
      if (mobile()) { reelEl.style.height = ""; s.last = null; return; }
      total = Math.max(0, track.scrollWidth - viewport.clientWidth);
      reelEl.style.height = (total * 0.8 + window.innerHeight * 1.15) + "px";
      centers = all.map(function (c) { var r = c.getBoundingClientRect(); return r.left + r.width / 2; });
      s.last = null;
    }
    var s = scene({
      lerp: 0.12,
      desktopOnly: true,
      measure: function (vh) { return pinned(reelEl, vh); },
      render: function (p) {
        var vw = root.clientWidth, x = total * seg(p, 0.03, 0.97);
        track.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
        var best = 0, bd = 1e9;
        all.forEach(function (c, i) {
          var d = (centers[i] + x - vw / 2) / vw, ad = Math.min(Math.abs(d), 1);
          c.style.transform = "scale(" + (1 - ad * 0.1).toFixed(4) + ")";
          var img = c.querySelector("img.media");
          if (img) img.style.setProperty("--px", (-d * 9).toFixed(2) + "%");
          if (i < cards.length && Math.abs(d) < bd) { bd = Math.abs(d); best = i; }
        });
        setCount(best);
        bar.style.setProperty("--bar", mix(0.14, 1, p).toFixed(4));
      },
      layout: layout,
      reset: function () { track.style.transform = ""; all.forEach(function (c) { c.style.transform = ""; }); }
    });
  })();

  /* 5. أقسام تنفتح كبطاقة تتسع */
  if (motion) $$("[data-open]").forEach(function (el) {
    scene({
      lerp: 0.14,
      measure: function (vh) { return through(el, vh, 1.0, 0.25); },
      render: function (p) {
        if (p >= 0.999) { el.style.clipPath = "none"; return; }
        var e = easeOut(p), side = mobile() ? 16 : Math.min(root.clientWidth * 0.06, 80);
        el.style.clipPath = "inset(0 " + (side * (1 - e)).toFixed(1) + "px round " + ((mobile() ? 32 : 56) * (1 - e)).toFixed(1) + "px)";
      }
    });
  });

  /* 5ب. النص يُقرأ كلمة كلمة */
  if (motion) $$("[data-words]").forEach(function (el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      var frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var span = document.createElement("span"); span.className = "w"; span.textContent = part; frag.appendChild(span);
      });
      node.parentNode.replaceChild(frag, node);
    });
    var words = $$(".w", el), N = words.length;
    scene({
      lerp: 0.18,
      measure: function (vh) { return through(el, vh, 0.88, 0.3); },
      render: function (p) {
        var lit = p * (N + 3);
        words.forEach(function (w, i) { w.style.opacity = (0.16 + 0.84 * clamp(lit - i, 0, 1)).toFixed(3); });
      }
    });
  });

  /* عناوين تنزلق من جهتين */
  if (motion) $$(".slide-lines").forEach(function (el) {
    var lines = $$(".sl", el);
    scene({
      lerp: 0.12,
      measure: function (vh) { return through(el, vh, 1.05, 0.45); },
      render: function (p) {
        var e = easeOut(p), k = 1 - e;
        lines.forEach(function (l, i) {
          l.style.transform = "translate3d(" + ((i % 2 ? 40 : -40) * k).toFixed(2) + "%,0,0)";
          l.style.opacity = mix(0.15, 1, e).toFixed(3);
        });
      }
    });
  });

  /* 7. كيف نشتغل */
  var stepsEl = $('[data-scene="steps"]');
  if (stepsEl && motion) (function () {
    var steps = $$(".step", stepsEl);
    scene({
      lerp: 0.14,
      measure: function (vh) { return through(stepsEl, vh, 0.85, 0.4); },
      render: function (p) {
        stepsEl.style.setProperty("--line", p.toFixed(4));
        steps.forEach(function (st, i) { st.classList.toggle("is-lit", p >= (i + 0.35) / steps.length || mobile() && p > 0.05); });
      }
    });
  })();

  /* 8. البطاقات المتراكبة */
  var deckSection = $(".deck-section");
  if (deckSection && motion) (function () {
    var cards = $$(".card", deckSection), n = cards.length;
    scene({
      lerp: 0.12,
      desktopOnly: true,
      measure: function (vh) { return pinned(deckSection, vh); },
      render: function (p) {
        var e = easeInOut(p), top = n - 1;
        cards.forEach(function (card, i) {
          // البطاقة العليا (الصورة الشخصية) تبقى في المنتصف، والبطاقات خلفها تنفرد على الجانبين بالتساوي
          var x = 0, y = 0, r = 0;
          if (i !== top) {
            var s = (i - (top - 1) / 2) * 1.35;
            x = s * 78; y = Math.abs(s) * 18; r = s * 7;
            if (s === 0) { y = -34; r = -4; } // البطاقة الوسطى تطل من فوق
          }
          card.style.transform = "translate3d(" + (x * e).toFixed(1) + "px," + (y * e).toFixed(1) + "px,0) rotate(" + (r * e).toFixed(2) + "deg)";
        });
      },
      reset: function () { cards.forEach(function (c) { c.style.transform = ""; }); }
    });
  })();

  /* 10. صور الدعوة بعمق مختلف */
  if (motion) $$(".invite__row").forEach(function (row) {
    var frames = $$("[data-depth]", row);
    scene({
      lerp: 0.12,
      measure: function (vh) { return through(row, vh, 1.15, -0.2); },
      render: function (p) {
        frames.forEach(function (f, i) {
          var d = Number(f.getAttribute("data-depth"));
          f.style.transform = "translate3d(0," + ((0.5 - p) * d * 140).toFixed(1) + "px,0) rotate(" + ((i - 1) * 3).toFixed(1) + "deg)";
        });
      }
    });
  });

  /* صفحة الأعمال: الصورة تتحرك داخل إطارها */
  var gridCards = $$(".work-grid .work-card");
  function gridParallax() {
    if (!motion || mobile() || !gridCards.length) return;
    var vh = window.innerHeight;
    gridCards.forEach(function (c) {
      if (c.classList.contains("is-hidden")) return;
      var r = c.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var d = (r.top + r.height / 2 - vh / 2) / vh;
      var img = c.querySelector("img.media");
      if (img) img.style.setProperty("--py", (clamp(d, -1, 1) * -7).toFixed(2) + "%");
    });
  }

  /* ---------- صفحة الأعمال: لوحة كاملة لكل عمل ---------- */
  var wpPanels = $$(".wp");
  var wpState = [];
  var hud = $(".wp-hud"), hudItems = $$(".wp-hud__list li"), hudCount = $(".wp-hud__count b"), wpList = $(".wp-list");
  if (wpPanels.length) {
    var loadPanel = function (panel) {
      $$("img[data-src]", panel).forEach(function (img) {
        img.src = img.getAttribute("data-src");
        img.removeAttribute("data-src");
        prepThumb(img);
      });
    };
    if ("IntersectionObserver" in window) {
      var pio = new IntersectionObserver(function (es) {
        es.forEach(function (en) { en.target.classList.toggle("is-near", en.isIntersecting); if (en.isIntersecting) loadPanel(en.target); });
      }, { rootMargin: "100% 0px 100% 0px" });
      wpPanels.forEach(function (pn) { pio.observe(pn); });
    } else wpPanels.forEach(function (pn) { pn.classList.add("is-near"); loadPanel(pn); });

    wpPanels.forEach(function (panel, i) {
      var content = $(".wp__content", panel), bg = $(".wp__bg", panel), phone = $(".wp__phone", panel);
      wpState[i] = 1;
      if (!motion) { panel.classList.add("is-active"); return; }
      scene({
        lerp: 0.14,
        // 0 حين تدخل اللوحة من أسفل الشاشة، 1 حين تخرج من أعلاها
        measure: function (vh) { var r = panel.getBoundingClientRect(); return clamp((vh - r.top) / (vh + r.height), 0, 1); },
        render: function (p) {
          var d = Math.abs(p - 0.5);
          wpState[i] = panel.classList.contains("is-hidden") ? 1 : d;
          // العنوان والأزرار أبطأ من الصفحة: تنتقل بين عمل وعمل والصورة ثابتة
          content.style.transform = "translate3d(0," + mix(-20, 20, p).toFixed(2) + "vh,0)";
          content.style.opacity = (1 - seg(d, 0.2, 0.44)).toFixed(3);
          panel.classList.toggle("is-active", d < 0.27);
          bg.style.setProperty("--zoom", mix(1.12, 1, easeOut(seg(p, 0, 0.5))).toFixed(4));
          if (phone) phone.style.setProperty("--ps", mix(0.9, 1, easeOut(seg(p, 0.1, 0.5))).toFixed(4));
        }
      });
    });
  }
  var hudLast = -1;
  function hudTick() {
    if (!hud || !wpList) return;
    var r = wpList.getBoundingClientRect(), vh = window.innerHeight;
    var best = -1, bd = 2;
    wpState.forEach(function (d, i) { if (d < bd) { bd = d; best = i; } });
    hud.classList.toggle("is-on", r.top < vh * 0.5 && r.bottom > vh * 0.5 && bd < 0.36);
    if (best === hudLast || best < 0) return;
    hudLast = best;
    var pos = 0, k = 0;
    hudItems.forEach(function (li) {
      var on = Number(li.getAttribute("data-i")) === best;
      li.classList.toggle("is-active", on);
      if (!li.hidden) { k++; if (on) pos = k; }
    });
    hudCount.textContent = String(pos || 1).padStart(2, "0");
    var total = $(".wp-hud__count span");
    if (total) total.textContent = "/ " + String(k).padStart(2, "0");
  }
  function measurePanelsStatic() {
    // بدون حركة: نحدد اللوحة الأقرب للمنتصف مباشرة
    if (motion || !wpPanels.length) return;
    var vh = window.innerHeight;
    wpPanels.forEach(function (panel, i) {
      if (panel.classList.contains("is-hidden")) { wpState[i] = 1; return; }
      var r = panel.getBoundingClientRect();
      wpState[i] = Math.abs(clamp((vh - r.top) / (vh + r.height), 0, 1) - 0.5);
    });
  }

  /* ---------- صفحة الأعمال: خمس غرف بحسب الحاسة ---------- */
  var rooms = $$(".room");
  var roomLinks = $$("[data-room]");
  var senseBar = $(".sense-bar"), doorsEl = $(".doors");
  var devMode = root.classList.contains("dev");
  function scrollToY(y, now) {
    if (lenis) lenis.scrollTo(y, now ? { immediate: true, force: true } : { duration: 1.4, force: true });
    else window.scrollTo({ top: y, behavior: now || reduce ? "auto" : "smooth" });
  }
  // موضع التمرير المناسب لعنصر: داخل الممر ثلاثي الأبعاد نحسبه من تقدّم المسار
  function anchorTop(el) {
    var tun = el.closest && el.closest(".tunnel");
    if (tun && motion && !mobile()) {
      var list = $$(".pane", tun).filter(function (p) { return devMode || !p.classList.contains("is-empty"); });
      var i = Math.max(0, list.indexOf(el)), n = list.length, r = tun.getBoundingClientRect();
      return r.top + scrollY() + (n > 1 ? (r.height - window.innerHeight) * i / (n - 1) : 0);
    }
    var off = el.classList.contains("wp") ? 0 : senseBar ? 150 : 90;
    return el.getBoundingClientRect().top + scrollY() - off;
  }
  function openRoom(name, target, now) {
    var room = document.getElementById(name);
    if (!room || !room.classList.contains("room")) return;
    if (!room.classList.contains("is-current")) {
      rooms.forEach(function (r) { r.classList.toggle("is-current", r === room); });
      roomLinks.forEach(function (a) {
        var on = a.getAttribute("data-room") === name;
        a.classList.toggle("is-current", on);
        if (a.getAttribute("role") === "tab") a.setAttribute("aria-selected", on ? "true" : "false");
        else if (a.classList.contains("sense-bar__link")) { if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }
      });
      relayout();
      scenes.forEach(function (s) { s.cur = null; s.last = null; });
      hudLast = -1;
    }
    var el = target || $(".room__head", room) || room;
    scrollToY(anchorTop(el), now);
    history.replaceState(null, "", "#" + (target && target.id ? target.id : name));
  }
  if (rooms.length) {
    // الوصول برابط مباشر: ‎/work#heard أو ‎/work#seen-03
    var h0 = decodeURIComponent(location.hash.slice(1)), t0 = h0 && document.getElementById(h0), r0 = t0 && t0.closest ? t0.closest(".room") : null;
    if (r0) {
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      var go = function () { openRoom(r0.id, t0 === r0 ? null : t0, true); };
      go(); window.addEventListener("load", function () { setTimeout(go, 60); });
    }
  }
  function senseTick() {
    if (!senseBar || !doorsEl) return;
    senseBar.classList.toggle("is-on", doorsEl.getBoundingClientRect().bottom < 40);
  }

  if (rooms.length && motion) {
    // يُشاهَد: شريطا الشاشة العريضة ينغلقان على عنوان المشهد
    $$(".slate").forEach(function (sl) {
      var inner = $(".slate__inner", sl);
      scene({
        lerp: 0.12,
        measure: function (vh) { var r = sl.getBoundingClientRect(); return clamp((vh - r.top) / (vh + r.height), 0, 1); },
        render: function (p) {
          var c = 1 - Math.abs(p - 0.5) * 2;
          sl.style.setProperty("--lb", easeOut(clamp(c * 1.5, 0, 1)).toFixed(3));
          inner.style.transform = "translate3d(0," + mix(7, -7, p).toFixed(2) + "vh,0)";
          sl.classList.toggle("is-active", c > 0.4);
        }
      });
    });

    // يُسمَع: الأسطوانة تدور مع التمرير، ورأس التشغيل يمرّ على موجة كل مقطع
    var studio = $(".studio");
    if (studio) (function () {
      var disc = $(".vinyl__disc", studio), vinyl = $(".vinyl", studio), list = $(".tracks", studio);
      var nowEl = $("[data-now]", studio), sideEl = $(".vinyl__side", studio);
      scene({
        lerp: 0.1,
        measure: function (vh) { var r = list.getBoundingClientRect(); return clamp((vh * 0.6 - r.top) / Math.max(1, r.height), 0, 1); },
        render: function (p) {
          disc.style.transform = "rotate(" + (p * 1080).toFixed(1) + "deg)";
          vinyl.style.setProperty("--arm", mix(0, 24, p).toFixed(2) + "deg");
        }
      });
      $$(".track", studio).forEach(function (tr) {
        var title = $(".track__title", tr).textContent, lab = $(".track__n", tr).textContent, side = tr.getAttribute("data-side");
        scene({
          lerp: 0.16,
          measure: function (vh) { return through(tr, vh, 0.78, 0.32); },
          render: function (p) {
            tr.style.setProperty("--ph", p.toFixed(4));
            var on = p > 0.001 && p < 0.999;
            if (on === tr._on) return;
            tr._on = on;
            tr.classList.toggle("is-playing", on);
            if (on) { if (nowEl) nowEl.textContent = lab + " · " + title; if (sideEl) sideEl.textContent = "SIDE " + side; }
          }
        });
      });
    })();

    // يُرى: الشريط ينزلق جانبياً مع التمرير، والصور «تتحمّض» من ضوء الغرفة البرتقالي
    $$(".strip").forEach(function (st) {
      var track = $(".strip__track", st), span = 0;
      scene({
        lerp: 0.1,
        layout: function () {
          span = mobile() ? 0 : Math.max(0, track.offsetWidth - st.clientWidth);
          if (mobile()) track.style.transform = "";
        },
        measure: function (vh) { var r = st.getBoundingClientRect(); return clamp((vh - r.top) / (vh + r.height), 0, 1); },
        render: function (p) {
          if (span) track.style.transform = "translate3d(" + (easeInOut(seg(p, 0.1, 0.9)) * span).toFixed(1) + "px,0,0)";
          st.style.setProperty("--dev", seg(p, 0.15, 0.5).toFixed(3));
        }
      });
    });

    // يُعرَف: خطوط بناء الشعار تُرسم، ثم تظهر الألوان والخط
    $$(".board").forEach(function (bd) {
      scene({ lerp: 0.1, measure: function (vh) { return through(bd, vh, 0.95, 0.3); }, render: function (p) { bd.style.setProperty("--draw", p.toFixed(4)); } });
    });

    // يُلمَس: ممر ثلاثي الأبعاد، الكاميرا تتقدم بين اللوحات
    $$(".tunnel").forEach(function (tn) {
      var stage = $(".tunnel__stage", tn), world = $(".tunnel__world", tn), hudB = $(".tunnel__hud b", tn), list = [], D = 1100;
      scene({
        lerp: 0.085,
        desktopOnly: true,
        layout: function () {
          list = $$(".pane", tn).filter(function (p) { return devMode || !p.classList.contains("is-empty"); });
          list.forEach(function (p, i) { p.style.setProperty("--i", i); });
          tn.style.setProperty("--n", list.length);
        },
        reset: function () { world.style.transform = ""; list.forEach(function (p) { p.style.removeProperty("--o"); p.classList.remove("is-front"); }); },
        measure: function (vh) { return pinned(tn, vh); },
        render: function (p) {
          var n = list.length, z = p * Math.max(0, n - 1);
          world.style.transform = "translate3d(0,0," + (z * D).toFixed(1) + "px)";
          stage.style.setProperty("--cam", (z * D).toFixed(1));
          list.forEach(function (pn, i) {
            var d = i - z;
            pn.style.setProperty("--o", (d < 0 ? clamp(1 + d / 0.42, 0, 1) : clamp(1 - (d - 0.6) / 2.4, 0.06, 1)).toFixed(3));
            pn.classList.toggle("is-front", Math.abs(d) < 0.5);
          });
          if (hudB) hudB.textContent = String(Math.min(n, Math.round(z) + 1)).padStart(2, "0");
        }
      });
      // ميل خفيف لزاوية النظر مع حركة المؤشر
      if (fine) tn.addEventListener("pointermove", function (e) {
        stage.style.perspectiveOrigin = (50 + (e.clientX / window.innerWidth - 0.5) * 12).toFixed(2) + "% " + (46 + (e.clientY / window.innerHeight - 0.5) * 8).toFixed(2) + "%";
      }, { passive: true });
    });
  }

  /* ---------- شريط الثقة: سرعته تتأثر بسرعة التمرير واتجاهه ---------- */
  var marquees = $$(".marquee__track").map(function (track) {
    // يتكرر المحتوى حتى يغطي عرض الشريط كاملاً، ثم يُضاعف لتكتمل الحلقة بلا فراغ
    var unit = track.innerHTML, box = track.parentElement.clientWidth || window.innerWidth;
    for (var n = 0; n < 6 && track.scrollWidth < box + 60; n++) track.innerHTML += unit;
    track.innerHTML += track.innerHTML;
    if (motion) track.style.animation = "none";
    // data-dir="-1": يتحرك بالاتجاه المعاكس، data-speed: نسبة السرعة
    return { el: track, x: 0, dir: 1, hover: false, base: Number(track.getAttribute("data-dir") || 1), k: Number(track.getAttribute("data-speed") || 1) };
  });
  marquees.forEach(function (m) {
    m.el.parentElement.addEventListener("mouseenter", function () { m.hover = true; });
    m.el.parentElement.addEventListener("mouseleave", function () { m.hover = false; });
  });
  function marqueeTick(dt) {
    if (!motion) return;
    var v = lenis ? lenis.velocity : 0;
    marquees.forEach(function (m) {
      if (Math.abs(v) > 0.3) m.dir = v > 0 ? 1 : -1;
      var speed = 46 * m.k * (1 + Math.min(Math.abs(v), 60) / 7) * (m.hover ? 0.25 : 1);
      var half = m.el.scrollWidth / 2;
      if (!half) return;
      m.x = (m.x + m.dir * m.base * speed * dt) % half;
      if (m.x < 0) m.x += half;
      m.el.style.transform = "translate3d(" + m.x.toFixed(1) + "px,0,0)";
    });
  }

  /* ---------- مؤشر «شاهد» ومعاينة المحاور ---------- */
  var pointer = { x: -999, y: -999 };
  var tag = null, tagS = 0, tagX = -999, tagY = -999, tagOn = false;
  var peek = null, peekImg = null, peekX = -999, peekY = -999, peekPrevX = 0;
  if (motion && fine) {
    window.addEventListener("pointermove", function (e) { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
    if ($("[data-cursor]")) {
      tag = document.createElement("div"); tag.className = "cursor-tag"; tag.setAttribute("aria-hidden", "true"); document.body.appendChild(tag);
      root.classList.add("has-cursor-tag");
      $$("[data-cursor]").forEach(function (el) {
        el.addEventListener("pointerenter", function () { tag.textContent = el.getAttribute("data-cursor"); tagOn = true; if (tagX < -900) { tagX = pointer.x; tagY = pointer.y; } });
        el.addEventListener("pointerleave", function () { tagOn = false; });
      });
    }
    var previewRows = $$("[data-preview]");
    if (previewRows.length) {
      peek = document.createElement("div"); peek.className = "peek"; peek.setAttribute("aria-hidden", "true");
      peekImg = document.createElement("img"); peekImg.alt = ""; peek.appendChild(peekImg); document.body.appendChild(peek);
      previewRows.forEach(function (row) { var pre = new Image(); pre.src = row.getAttribute("data-preview"); });
      peekImg.addEventListener("load", function () { fitThumb(peekImg); });
      previewRows.forEach(function (row) {
        row.addEventListener("pointerenter", function () {
          var src = row.getAttribute("data-preview");
          if (peekImg.getAttribute("src") !== src) { peek.classList.remove("is-on"); void peek.offsetWidth; peekImg.src = src; }
          if (peekX < -900) { peekX = pointer.x; peekY = pointer.y; }
          peek.classList.add("is-on");
        });
        row.addEventListener("pointerleave", function () { peek.classList.remove("is-on"); });
      });
    }
  }
  function pointerTick(dt) {
    var f = 1 - Math.pow(1 - 0.2, dt * 60);
    if (tag) {
      tagX += (pointer.x - tagX) * f; tagY += (pointer.y - tagY) * f;
      tagS += ((tagOn ? 1 : 0) - tagS) * (1 - Math.pow(1 - 0.18, dt * 60));
      tag.style.transform = "translate3d(" + tagX.toFixed(1) + "px," + tagY.toFixed(1) + "px,0) scale(" + tagS.toFixed(3) + ")";
    }
    if (peek) {
      var g = 1 - Math.pow(1 - 0.13, dt * 60);
      peekX += (pointer.x - peekX) * g; peekY += (pointer.y - peekY) * g;
      var vx = peekX - peekPrevX; peekPrevX = peekX;
      peek.style.transform = "translate3d(" + peekX.toFixed(1) + "px," + peekY.toFixed(1) + "px,0) translate(-50%,-62%) rotate(" + clamp(vx * 0.6, -9, 9).toFixed(2) + "deg)";
    }
  }

  /* ---------- حلقة الرسم الواحدة ---------- */
  var lastT = 0, wasMobile = mobile();
  function frame(t) {
    var dt = lastT ? Math.min((t - lastT) / 1000, 0.05) : 1 / 60;
    lastT = t;
    if (lenis) lenis.raf(t);
    var vh = window.innerHeight, isMob = mobile(), i, s;
    for (i = 0; i < scenes.length; i++) { s = scenes[i]; if (!(s.desktopOnly && isMob)) s.tgt = s.measure(vh); }
    var f;
    for (i = 0; i < scenes.length; i++) {
      s = scenes[i];
      if (s.desktopOnly && isMob) continue;
      if (s.cur === null) s.cur = s.tgt;
      else { f = 1 - Math.pow(1 - s.lerp, dt * 60); s.cur += (s.tgt - s.cur) * f; if (Math.abs(s.tgt - s.cur) < 0.0002) s.cur = s.tgt; }
      if (s.cur !== s.last) { s.render(s.cur); s.last = s.cur; }
    }
    headerTick();
    measurePanelsStatic();
    hudTick();
    senseTick(dt);
    marqueeTick(dt);
    pointerTick(dt);
    gridParallax();
    requestAnimationFrame(frame);
  }

  function relayout() {
    var isMob = mobile();
    scenes.forEach(function (s) {
      if (s.desktopOnly && isMob && s.reset) s.reset();
      if (s.layout) s.layout();
      s.last = null;
    });
    if (isMob !== wasMobile) { scenes.forEach(function (s) { s.cur = null; }); wasMobile = isMob; }
    thumbs.forEach(fitThumb);
    if (lenis) lenis.resize();
  }
  var rT;
  window.addEventListener("resize", function () { clearTimeout(rT); rT = setTimeout(relayout, 120); });
  window.addEventListener("load", relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  relayout();
  requestAnimationFrame(frame);

  /* ---------- نافذة الفيديو ---------- */
  var modal = $(".modal");
  var modalBox = modal ? $(".modal__box", modal) : null;
  function openModal(id, videoFile, driveId) {
    if (!modal) return;
    // videoFile: فيديو مستضاف في الموقع نفسه (data-video)، وإلا يوتيوب، وإلا الـ Showreel
    var file = videoFile || (!id && CONFIG.showreelVideo);
    // driveId: فيلم يُشغَّل مباشرة من قوقل درايف (data-drive) بدون رفعه للموقع
    modalBox.innerHTML = driveId
      ? '<iframe src="https://drive.google.com/file/d/' + encodeURIComponent(driveId) + '/preview" title="' + UI.video + '" allow="autoplay; fullscreen" allowfullscreen></iframe>'
      : file
      ? '<video src="' + file + '" title="' + (videoFile ? UI.video : "Showreel") + '" controls controlslist="nodownload noplaybackrate noremoteplayback" disablepictureinpicture disableremoteplayback autoplay playsinline></video>'
      : id
      ? '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0" title="' + UI.video + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'
      : '<div class="modal__empty">' + UI.soon + '</div>';
    modalBox.classList.toggle("is-vertical", VERTICAL.indexOf(id) > -1);
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
  }
  function closeModal() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modalBox.innerHTML = "";
    document.body.style.overflow = "";
    if (lenis) lenis.start();
  }
  $$("[data-reel]").forEach(function (b) {
    b.addEventListener("click", function () {
      var file = b.getAttribute("data-video"), drive = b.getAttribute("data-drive");
      if (drive) openModal("", "", drive); else if (file) openModal("", file); else openModal(b.getAttribute("data-reel") || CONFIG.showreelYoutubeId);
    });
  });
  if (modal) {
    modal.addEventListener("click", function (e) { if (e.target === modal || e.target.closest(".modal__close")) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  }

  /* ---------- الفلاتر: العناصر تنتقل لأماكنها الجديدة بدل القفز ---------- */
  var filters = $$("[data-filter]");
  var filtered = $$("[data-tags]");
  filters.forEach(function (btn) {
    var f = btn.getAttribute("data-filter");
    var n = f === "all" ? filtered.length : filtered.filter(function (it) { return it.getAttribute("data-tags").split(" ").indexOf(f) > -1; }).length;
    if (filtered.length && $(".work-grid, .wp-list")) btn.insertAdjacentHTML("beforeend", '<span class="filter__n">' + n + "</span>");
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      var first = new Map();
      filtered.forEach(function (it) { if (!it.classList.contains("is-hidden")) first.set(it, it.getBoundingClientRect()); });
      filtered.forEach(function (it) {
        var show = f === "all" || it.getAttribute("data-tags").split(" ").indexOf(f) > -1;
        it.classList.toggle("is-hidden", !show);
        if (show) it.classList.add("is-in");
      });
      if (motion && Element.prototype.animate) {
        var k = 0;
        filtered.forEach(function (it) {
          if (it.classList.contains("is-hidden") || it.classList.contains("wp")) return;
          var last = it.getBoundingClientRect(), was = first.get(it);
          if (was) {
            var dx = was.left - last.left, dy = was.top - last.top;
            if (Math.abs(dx) > 1 || Math.abs(dy) > 1) it.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], { duration: 750, easing: "cubic-bezier(.22,1,.36,1)" });
          } else {
            it.animate([{ opacity: 0, transform: "translateY(36px) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: 60 * k++, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
          }
        });
      }
      thumbs.forEach(fitThumb);
      // صفحة الأعمال: الفهرس الجانبي يتبع الفلتر
      if (hudItems.length) {
        hudItems.forEach(function (li) { var pn = wpPanels[Number(li.getAttribute("data-i"))]; li.hidden = pn.classList.contains("is-hidden"); });
        wpPanels.forEach(function (pn, i) { if (pn.classList.contains("is-hidden")) wpState[i] = 1; });
        hudLast = -1;
        scenes.forEach(function (sc) { sc.last = null; });
      }
      if (lenis) lenis.resize();
    });
  });

  /* ---------- النماذج ---------- */
  $$("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      if (location.protocol === "file:") {
        e.preventDefault();
        var note = $(".form-note", form);
        if (note) note.textContent = UI.local;
      }
    });
  });

  /* ---------- فيديو الافتتاح: نسخة الجوال أو الكمبيوتر ---------- */
  var heroVideo = $(".hero__media video");
  if (heroVideo) {
    heroVideo.src = window.innerWidth < 760 ? heroVideo.getAttribute("data-mobile") : heroVideo.getAttribute("data-desktop");
    if (reduce) heroVideo.removeAttribute("autoplay");
    else { var pl = heroVideo.play(); if (pl && pl.catch) pl.catch(function () {}); }
  }

  /* ---------- مشغّل يوتيوب الخفيف: يُحمّل عند الضغط فقط ---------- */
  $$("[data-yt]").forEach(function (box) {
    var btn = $(".player__btn", box);
    if (!btn) return;
    btn.addEventListener("click", function () {
      var id = box.getAttribute("data-yt");
      box.insertAdjacentHTML("beforeend", '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0" title="' + (box.getAttribute("data-title") || UI.video) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>');
      btn.remove();
    });
  });

  /* حماية الفيديو: لا قائمة «حفظ الفيديو» بالزر الأيمن، ولا سحب للملف */
  document.addEventListener("contextmenu", function (e) {
    if (e.target.closest && e.target.closest("video, .hero__media, .modal__box")) e.preventDefault();
  });
  document.addEventListener("dragstart", function (e) {
    if (e.target.closest && e.target.closest("video")) e.preventDefault();
  });

  /* السنة في التذييل */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
