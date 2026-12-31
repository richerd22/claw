(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "Machine on" : "After hours"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("claw-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["ru", "#rules"], ["nu", "#numbers"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the machine: you are the operator. Choose how often the claw grips at full strength, then play your own machine. */
  (function () {
    var c = document.getElementById("cl-c"); if (!c) return;
    var g = c.getContext("2d"), W = 340, H = 300, out = document.getElementById("cl-o"), sel = document.getElementById("cl-n"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var COL = ["#ffe14d", "#5ee6ff", "#ff8fc0", "#9be37a", "#c9a2ff", "#ffb36b"], SLOT = [96, 138, 180, 222, 264, 306], FLOOR = 246, TOP = 58;
    var toys = SLOT.map(function (x, i) { return {x: x, y: FLOOR, c: COL[i], e: i % 3}; });
    var x = 180, y = TOP, open = 1, phase = "idle", held = null, strong = false, plays = 0, wins = 0, next = 0, timer = 0;
    function say(t) { out.textContent = t; }
    function plan() { var n = +sel.value; next = n < 2 ? plays + 1 : plays + Math.max(2, Math.round(n * (0.6 + Math.random() * 0.8))); }
    function toy(t) {
      g.fillStyle = t.c; g.strokeStyle = "#2a0a3a"; g.lineWidth = 2.5;
      g.beginPath(); g.arc(t.x - 11, t.y - 13, 6, 0, 7); g.arc(t.x + 11, t.y - 13, 6, 0, 7); g.fill(); g.stroke();
      g.beginPath(); g.arc(t.x, t.y, 17, 0, 7); g.fill(); g.stroke();
      g.fillStyle = "#2a0a3a"; g.beginPath(); g.arc(t.x - 6, t.y - 3, 2.2, 0, 7); g.arc(t.x + 6, t.y - 3, 2.2, 0, 7); g.fill();
      g.beginPath(); if (t.e === 0) g.arc(t.x, t.y + 4, 5, .1 * Math.PI, .9 * Math.PI); else if (t.e === 1) { g.moveTo(t.x - 4, t.y + 7); g.lineTo(t.x + 4, t.y + 7); } else g.arc(t.x, t.y + 9, 4, 1.1 * Math.PI, 1.9 * Math.PI); g.stroke();
    }
    function draw() {
      g.clearRect(0, 0, W, H);
      var gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#c9f4ff"); gr.addColorStop(1, "#f2fdff"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = "#2a0a3a"; g.fillRect(0, FLOOR + 18, W, H); g.fillStyle = "#12041b"; g.fillRect(8, FLOOR - 26, 50, 60); g.fillStyle = "#ffe14d"; g.fillRect(8, FLOOR - 30, 50, 5);
      toys.forEach(function (t) { if (t !== held) toy(t); });
      g.fillStyle = "#2a0a3a"; g.fillRect(0, 22, W, 8); g.fillRect(x - 20, 14, 40, 22);
      g.strokeStyle = "#2a0a3a"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 36); g.lineTo(x, y - 18); g.stroke();
      if (held) { held.x = x; held.y = y + 12; toy(held); }
      var s = 8 + open * 14; g.lineWidth = 5; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#8a8f98";
      g.beginPath(); g.moveTo(x, y - 18); g.lineTo(x - s, y - 2); g.lineTo(x - s + 5, y + 22); g.moveTo(x, y - 18); g.lineTo(x + s, y - 2); g.lineTo(x + s - 5, y + 22); g.moveTo(x, y - 18); g.lineTo(x, y + 14 - open * 6); g.stroke();
      g.fillStyle = "#d4166a"; g.beginPath(); g.arc(x, y - 18, 7, 0, 7); g.fill();
    }
    function tally() { return " Plays " + plays + ". Prizes " + wins + "."; }
    var falling = null, slipped = false;
    function step() {
      var v = calm ? 12 : 4;
      if (phase === "down") { y += v; if (y >= FLOOR - 22) { y = FLOOR - 22; phase = "close"; } }
      else if (phase === "close") { open = Math.max(0, open - (calm ? .5 : .12)); if (open === 0) { held = toys.filter(function (t) { return Math.abs(t.x - x) <= 15; })[0] || null; phase = "up"; } }
      else if (phase === "up") {
        y -= v;
        if (held && !strong && y < 150) { var t = held; held = null; slipped = true; t.x = SLOT[toys.indexOf(t)]; t.y = FLOOR; say("Weak grip. It let go." + tally()); }
        if (y <= TOP) { y = TOP; if (held) phase = "carry"; else { if (!slipped) say("Nothing under it." + tally()); phase = "open"; } }
      }
      else if (phase === "carry") { x -= v; if (x <= 33) { x = 33; open = 1; falling = held; held = null; falling.x = 33; falling.y = y + 12; phase = "release"; } }
      else if (phase === "release") { falling.y += v * 2; if (falling.y > FLOOR + 34) { falling.x = SLOT[toys.indexOf(falling)]; falling.y = FLOOR; falling = null; wins++; say("Full grip. Yours." + tally()); phase = "home"; } }
      else if (phase === "home") { x += v; if (x >= 180) { x = 180; phase = "idle"; } }
      else if (phase === "open") { open = Math.min(1, open + .2); if (open === 1) phase = "idle"; }
      draw();
      if (phase !== "idle") requestAnimationFrame(step);
    }
    function drop() { if (phase !== "idle") return; plays++; strong = plays >= next; if (strong) plan(); slipped = false; phase = "down"; say("..."); requestAnimationFrame(step); }
    function nudge(d) { if (phase !== "idle") return; x = Math.max(70, Math.min(316, x + d * 14)); draw(); }
    function hold(el, d) { var iv = 0; function stop() { clearInterval(iv); iv = 0; } el.addEventListener("pointerdown", function (e) { e.preventDefault(); nudge(d); stop(); iv = setInterval(function () { nudge(d); }, 90); }); ["pointerup", "pointerleave", "pointercancel", "blur"].forEach(function (n) { el.addEventListener(n, stop); }); el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); nudge(d); } }); }
    hold(document.getElementById("cl-l"), -1); hold(document.getElementById("cl-r"), 1);
    document.getElementById("cl-d").addEventListener("click", drop);
    sel.addEventListener("change", function () { plan(); say("Set. Now play it."); });
    plan(); draw();
  })();

  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }

  /* search: built for people who can't name the thing. Loads its text on first use. */
  (function () {
    var q = $("fq"), out = $("fo"), wall = $("fn"), say = $("fs"), rnd = $("fr"), data = null, wait = null;
    if (!q) return;
    var STOP = {}; "a an the of in on at to is it its was were are be do does did and or that this there thing things what why how when who where which my i you they he she so with for from claw claws machine machines crane cranes game games some something one have has had like about because can".split(" ").forEach(function (w) { STOP[w] = 1; });
    function stem(w) { return w.replace(/'s$/, "").replace(/(ing|ed|es|s)$/, function (m) { return w.length - m.length > 2 ? "" : m; }); }
    function words(s) { return norm(s).replace(/[^a-z0-9']+/g, " ").trim().split(" ").filter(Boolean); }
    function load() {
      if (!wait) wait = fetch("/finds.json").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
        d.forEach(function (x) { x.h = words(x.heading).map(stem); x.a = words(x.also).map(stem); x.t = words(x.text).map(stem); }); data = d; return d;
      }).catch(function (e) { wait = null; throw e; });
      return wait;
    }
    function hit(list, w) { var n = 0; for (var i = 0; i < list.length; i++) if (list[i] === w || (w.length > 3 && list[i].indexOf(w) === 0)) n++; return n; }
    function find(text) {
      var raw = words(text), ws = raw.filter(function (w) { return !STOP[w]; }); if (!ws.length) ws = raw; ws = ws.map(stem);
      if (!ws.length) return [];
      var df = ws.map(function (w) { return data.filter(function (x) { return hit(x.h, w) || hit(x.a, w) || hit(x.t, w); }).length; });
      return data.map(function (x) {
        var s = 0, got = 0;
        ws.forEach(function (w, i) { var v = 9 * Math.min(1, hit(x.h, w)) + 8 * Math.min(1, hit(x.a, w)) + Math.min(3, hit(x.t, w)); if (v) { got++; s += v * Math.log(1 + data.length / df[i]); } });
        return { x: x, s: s * Math.pow(got / ws.length, 1.5), ws: ws };
      }).filter(function (r) { return r.s > 0; }).sort(function (a, b) { return b.s - a.s; }).filter(function (r, i, l) { return i < 2 || r.s > l[0].s * 0.3; }).slice(0, 6);
    }
    window.clawFind = function (t) { return load().then(function () { return find(t).map(function (r) { return { heading: r.x.heading, url: r.x.url }; }); }); };
    function snip(r) {
      var ss = r.x.text.match(/[^.?!]+[.?!]*/g) || [r.x.text], best = 0, top = -1;
      ss.forEach(function (t, i) { var ts = words(t).map(stem), n = r.ws.filter(function (w) { return hit(ts, w); }).length; if (n > top) { top = n; best = i; } });
      var t = ss.slice(best, best + 2).join("").trim(); return t.length > 190 ? t.slice(0, 187).replace(/\s\S*$/, "") + "..." : t;
    }
    function put(el, text, ws) { text.split(/(\s+)/).forEach(function (p) { var w = words(p).map(stem)[0]; if (w && ws.some(function (k) { return hit([w], k); })) { var m = document.createElement("mark"); m.textContent = p; el.appendChild(m); } else el.appendChild(document.createTextNode(p)); }); }
    function show() {
      var t = q.value.trim();
      if (!t) { out.hidden = true; wall.hidden = false; say.textContent = ""; return; }
      load().then(function () {
        if (q.value.trim() !== t) return;
        var rs = find(t); out.textContent = "";
        rs.forEach(function (r) { var li = document.createElement("li"), a = document.createElement("a"), b = document.createElement("b"), s = document.createElement("span"); a.href = r.x.url; b.textContent = r.x.heading; put(s, snip(r), r.ws); a.appendChild(b); a.appendChild(s); li.appendChild(a); out.appendChild(li); });
        if (!rs.length) { var li = document.createElement("li"); li.textContent = "Nothing matches that. Try one plain word for what you saw or heard."; li.style.padding = "1rem 0"; out.appendChild(li); }
        var l2 = document.createElement("li"), a2 = document.createElement("a"); a2.href = "https://deepdive.cold.fyi/#q-" + encodeURIComponent(t); a2.textContent = "Search every guide"; l2.appendChild(a2); out.appendChild(l2);
        out.hidden = false; wall.hidden = rs.length > 0; say.textContent = rs.length + " results";
      }).catch(function () { out.textContent = ""; var li = document.createElement("li"); li.textContent = "Search didn't load. Check your connection and type again."; li.style.padding = "1rem 0"; out.appendChild(li); out.hidden = false; });
    }
    q.addEventListener("input", show); q.addEventListener("focus", function () { load().catch(function () {}); });
    q.addEventListener("keydown", function (e) { if (e.key === "Enter") { var a = out.querySelector("a"); if (a && !out.hidden) location.href = a.href; } });
    rnd.addEventListener("click", function () { load().then(function (d) { location.href = d[Math.floor(Math.random() * d.length)].url; }).catch(function () { location.href = "/odd/"; }); });
    function jump() { if (location.hash === "#find") setTimeout(function () { q.focus(); }, 60); } jump(); window.addEventListener("hashchange", jump);
    if (q.value) show();
  })();
})();
