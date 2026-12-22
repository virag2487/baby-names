// =========================================================
// Baby Shah's zoo: behaviour shared by every page.
// Needs rashi.js (the chart), config.js (backend URL), characters.js and sounds.js first.
// =========================================================
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const API = window.BABY_NAMES_API || "";
const CALM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const NOCTURNAL = ["owl"]; // sleeps by day, wakes at night

// Suggestions are typed by anyone, so always escape them before they reach innerHTML.
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------------- characters ----------------
function actor(key, style = "", cls = "") {
  return `<button type="button" class="actor ${cls}" data-key="${key}" style="${style}" tabindex="-1" aria-hidden="true">${characterSVG(key)}<span class="zzz"><i>z</i><i>z</i><i>z</i></span></button>`;
}

function react(el) {
  if (el.classList.contains("react")) return false;
  el.classList.remove("asleep");
  el.classList.add("react");
  const say = document.createElement("span");
  say.className = "bubble-say";
  say.textContent = SOUNDS[el.dataset.key];
  el.append(say);
  if (el.dataset.key === "elephant") spray(el);
  setTimeout(() => el.classList.remove("react"), 1000);
  setTimeout(() => { say.remove(); syncSleep(); }, 1500);
  return true;
}
// Only a tap makes a sound; characters that react by themselves stay silent.
const tapped = (el) => { if (react(el)) zooSound.play(el.dataset.key); };

function spray(el) {
  if (CALM) return;
  $(".trunk-up", el)?.beginElement?.();
  const svg = $(".zoo-svg", el);
  svg.classList.add("spraying");
  setTimeout(() => svg.classList.remove("spraying"), 2400);
}

document.addEventListener("click", (e) => {
  const el = e.target.closest(".actor");
  if (el) tapped(el);
});

// ---------------- the world ----------------
const CLOUD = `<svg viewBox="0 0 220 90"><path d="M30 84 C6 84 4 54 30 52 C28 26 62 16 78 34 C90 4 142 6 146 40 C170 26 200 40 192 62 C214 66 210 84 194 84 Z" fill="#fff"/></svg>`;
const HILLS = `<svg class="hills" viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice">
  <path d="M0 190 C180 90 330 90 520 170 C700 60 900 70 1060 160 C1200 90 1340 110 1440 170 V460 H0 Z" fill="#a8d69b"/>
  <path d="M0 250 C200 170 420 180 640 236 C860 170 1150 160 1440 236 V460 H0 Z" fill="#8ac675"/>
  <path d="M640 460 C650 390 690 330 704 262 H736 C750 330 800 390 850 460 Z" fill="#f3deaa"/>
  <path d="M0 330 C240 270 480 300 660 326 C700 332 760 332 800 326 C1000 290 1240 280 1440 330 V460 H0 Z" fill="#6fb35b"/>
  <path d="M610 460 C638 420 676 376 691 326 H749 C766 376 818 420 872 460 Z" fill="#f8e7bb"/>
  ${[[90, 372], [260, 420], [430, 366], [560, 424], [930, 372], [1060, 430], [1210, 380], [1360, 424]].map(([x, y], i) => `<g stroke="#57994a" stroke-width="5" stroke-linecap="round"><path d="M${x} ${y} q-4 -14 -12 -18 M${x} ${y} v-22 M${x} ${y} q4 -14 12 -18"/></g><circle cx="${x + 34}" cy="${y + 4}" r="7" fill="${["#ff8fa3", "#ffd257", "#fff", "#c79bf0"][i % 4]}"/><circle cx="${x + 34}" cy="${y + 4}" r="2.8" fill="#f6a21c"/>`).join("")}
</svg>`;
const TREE_RIGHT = `<svg viewBox="0 0 420 560"><path d="M300 560 C312 440 300 330 306 220 H356 C360 330 362 440 388 560 Z" fill="#a06a3d"/><path d="M314 262 C230 250 150 254 70 236 C64 226 68 216 80 218 C160 232 240 222 318 222 Z" fill="#a06a3d"/><g class="canopy"><circle cx="330" cy="110" r="106" fill="#4f9147"/><circle cx="236" cy="150" r="70" fill="#5fa354"/><circle cx="392" cy="176" r="74" fill="#5fa354"/><circle cx="300" cy="84" r="66" fill="#77b867"/></g></svg>`;
const TREE_LEFT = `<svg viewBox="0 0 320 470"><path d="M142 470 C150 380 128 300 92 236 L116 222 C140 262 154 290 162 320 C168 282 190 250 222 218 L242 236 C204 288 188 372 196 470 Z" fill="#9b683e"/><g class="canopy"><ellipse cx="96" cy="196" rx="96" ry="42" fill="#5b9d4e"/><ellipse cx="226" cy="186" rx="94" ry="42" fill="#5b9d4e"/><ellipse cx="160" cy="154" rx="104" ry="44" fill="#79b965"/></g></svg>`;
const GATE = `<svg viewBox="0 0 380 270"><rect x="28" y="70" width="34" height="200" rx="8" fill="#b9793f"/><rect x="318" y="70" width="34" height="200" rx="8" fill="#b9793f"/><path d="M36 100 h18 M36 140 h18 M36 180 h18 M326 100 h18 M326 140 h18 M326 180 h18" stroke="#8a5528" stroke-width="4" stroke-linecap="round"/><path d="M12 78 C120 6 260 6 368 78 L356 122 C256 62 124 62 24 122 Z" fill="#ffb52e" stroke="#d98508" stroke-width="6" stroke-linejoin="round"/><path id="arc" d="M36 104 C128 44 252 44 344 104" fill="none"/><text font-family="'Baloo 2',sans-serif" font-weight="800" font-size="37" fill="#3a2a24" text-anchor="middle"><textPath href="#arc" startOffset="50%">Baby Shah’s Zoo</textPath></text>
  <circle cx="45" cy="56" r="13" fill="#e8506e"/><circle cx="335" cy="56" r="13" fill="#e8506e"/><g class="lamp"><circle cx="45" cy="56" r="34" fill="rgba(255,226,120,.45)"/><circle cx="335" cy="56" r="34" fill="rgba(255,226,120,.45)"/><circle cx="45" cy="56" r="13" fill="#fff0b0"/><circle cx="335" cy="56" r="13" fill="#fff0b0"/></g></svg>`;

const scatter = (n, fn) => Array.from({ length: n }, (_, i) => fn((i * 61.803) % 100, (i * 75.488 + 7) % 100, i)).join("");

function buildWorld() {
  const kind = document.body.dataset.world;
  const world = document.createElement("div");
  world.className = "world";
  world.setAttribute("aria-hidden", "true");
  world.innerHTML = `<div class="sky sky-day"></div><div class="sky sky-dusk"></div><div class="sky sky-night"></div>
    <div class="stars">${scatter(46, (x, y, i) => `<i style="left:${x}%;top:${y}%;--s:${2 + (i % 3)}px;animation-delay:-${i % 7}s"></i>`)}</div>
    <div class="sun"></div><div class="moon"></div>
    <div class="cloud" style="left:5%;top:15%">${CLOUD}</div><div class="cloud only-wide" style="left:68%;top:30%;animation-delay:-6s;scale:.75">${CLOUD}</div><div class="cloud only-wide" style="left:26%;top:7%;animation-delay:-9s;scale:.6">${CLOUD}</div>
    ${HILLS}
    ${kind !== "home" ? "" : `
      <div class="tree only-wide" style="--w:clamp(180px,23vw,330px);--y:clamp(84px,17vh,190px);left:-4%">${TREE_LEFT}</div>
      <div class="tree" style="--w:clamp(176px,min(30vw,57vh),440px);--y:clamp(56px,12vh,130px);right:clamp(-64px,-7vw,-60px)">${TREE_RIGHT}
        ${actor("monkeyswing", "--w:34%;--x:24%;--y:auto;top:40.500%")}${actor("owl", "--w:21%;--x:5%;--y:59.500%")}</div>
      <div class="gate">${GATE}</div>
      ${actor("giraffe", "--w:clamp(84px,max(14.500vw,min(30vw,15vh)),210px);--x:clamp(-10px,14vw - 90px,7vw);--y:clamp(66px,12vh,130px)")}
      ${actor("lion", "--w:clamp(96px,12.500vw,180px);--x:23%;--y:clamp(50px,8vh,86px)", "only-wide")}
      ${actor("penguin", "--w:clamp(76px,9.500vw,136px);--x:36%;--y:clamp(18px,3vh,34px)", "only-wide")}
      ${actor("panda", "--w:clamp(98px,12.500vw,180px);--x:clamp(39%,56% - 60px,54%);--y:clamp(24px,4vh,44px)")}
      ${actor("elephant", "--w:clamp(116px,15.500vw,226px);--x:clamp(62%,54% + 60px,68%);--y:clamp(56px,9vh,100px)")}
      ${actor("bunny", "--w:clamp(70px,8.500vw,122px);--x:84%;--y:clamp(12px,2.500vh,26px)", "only-wide")}
      ${actor("turtle", "--w:clamp(92px,11vw,156px);--x:3%;--y:clamp(4px,1.500vh,18px)")}
      ${actor("butterfly", "--w:clamp(46px,5vw,72px);--x:24%;--y:clamp(230px,43vh,400px)", "flier")}
      ${actor("bee", "--w:clamp(38px,4.200vw,60px);--x:71%;--y:clamp(210px,38vh,370px)", "flier")}`}
    <div class="tint"></div>
    <div class="fireflies">${scatter(14, (x, y, i) => `<i style="left:${x}%;top:${y}%;animation-delay:-${(i * 1.3) % 5}s"></i>`)}</div>`;
  document.body.prepend(world);

  const root = document.documentElement;
  const fixed = { golden: 0.3, dusk: 0.42 }[kind];
  if (fixed !== undefined) { root.style.setProperty("--night", fixed); return; }

  // Home turns from day to night as you scroll down. The names page only goes as far as sunset,
  // so its headings stay easy to read.
  const home = kind === "home", latest = home ? 1 : 0.3;
  let queued = false;
  const update = () => {
    queued = false;
    const h = innerHeight;
    const start = home ? 0.35 : 0.1, length = root.scrollHeight - h * (1.2 + start); // too short to scroll through, such as search results: stay in daylight
    const n = home || length > h * 0.25 ? (scrollY - h * start) / length : 0;
    night = latest * Math.min(1, Math.max(0, n || 0));
    root.style.setProperty("--night", night.toFixed(3));
    world.classList.toggle("dark", night > 0.5); // stars and fireflies only move once they can be seen
    syncSleep();
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  new ResizeObserver(update).observe(document.body);
  update();
  if (home) setInterval(() => { const e = $(".world .actor[data-key=elephant]"); if (night < 0.6 && !document.hidden) spray(e); }, 9000);
}

let night = 0;
function syncSleep() {
  $$(".world .actor").forEach((el, i) => {
    if (el.classList.contains("react")) return;
    const owl = NOCTURNAL.includes(el.dataset.key);
    el.classList.toggle("asleep", owl ? night < 0.55 : night > 0.66 + (i % 6) * 0.04);
  });
}

// Everyone glances towards the pointer.
addEventListener("pointermove", (e) => {
  const s = document.documentElement.style;
  s.setProperty("--lx", ((e.clientX / innerWidth - 0.5) * 5).toFixed(1) + "px");
  s.setProperty("--ly", ((e.clientY / innerHeight - 0.5) * 4).toFixed(1) + "px");
}, { passive: true });

// ---------------- backend ----------------
async function send(fields) {
  // A plain form post needs no CORS preflight, which Apps Script can't answer.
  const res = await fetch(API, { method: "POST", body: new URLSearchParams(fields) });
  return res.json();
}
async function loadNames() {
  const data = await (await fetch(`${API}?t=${Date.now()}`)).json();
  if (!data.ok) throw new Error("backend");
  // sheetFor is the For cell exactly as typed, which the backend needs to find the row again.
  return data.names.map((n) => ({ ...n, sheetFor: n.for, for: forWhom(n.for), home: rashiFor(n) }));
}
// Rows typed into the sheet by hand may say "boy", "G" or "both".
const forWhom = (v) => (/^(b|boys?|m|male)$/i.test(v) ? "Boy" : /^(g|girls?|f|female)$/i.test(v) ? "Girl" : "Either");

// ---------------- a name on the list ----------------
const keyOf = (n, who = n.for) => `${n.name.toLowerCase()}|${who}`;
// The names this device has hearted. Kept in memory when the browser blocks storage.
const mine = {
  kept: null,
  read() { try { return new Set(this.kept || JSON.parse(localStorage.getItem("hearts") || "[]")); } catch { return new Set(); } },
  // A "Boy" name can later become "Either", so an "Either" name also answers to its older keys.
  keys: (n) => (n.for === "Either" ? ["Either", "Boy", "Girl"].filter((w) => w === "Either" || !NAMES.some((o) => keyOf(o) === keyOf(n, w))) : [n.for]).map((w) => keyOf(n, w)),
  has(n) { const s = this.read(); return this.keys(n).some((k) => s.has(k)); },
  set(n, on) {
    const s = this.read();
    this.keys(n).forEach((k) => s.delete(k));
    if (on) s.add(keyOf(n));
    try { localStorage.setItem("hearts", JSON.stringify([...s])); } catch { this.kept = [...s]; }
  },
};
const heartLabel = (n) => `Heart ${n.name}, ${n.hearts || 0} so far`;
const HEART = `<svg viewBox="0 0 24 24"><path d="M12 20.500 C4 14.500 2.500 10.800 2.500 8.300 A4.900 4.900 0 0 1 12 6.600 A4.900 4.900 0 0 1 21.500 8.300 C21.500 10.800 20 14.500 12 20.500 Z" stroke-linejoin="round"/></svg>`;
const SPEAKER = `<svg viewBox="0 0 24 24"><path d="M4 9.500 v5 h3.500 L12 18.500 v-13 L7.500 9.500 Z M15.500 9 q2 3 0 6 M18.500 6.500 q4 5.500 0 11"/></svg>`;

let NAMES = [];
function nameHTML(n, showHome) {
  const on = mine.has(n);
  const bits = [showHome && (n.home ? n.home.name : "Still sorting"), n.for === "Either" ? "Boy or girl" : showHome && n.for].filter(Boolean).join(" · ");
  return `<div class="name" data-i="${NAMES.indexOf(n)}"><b>${esc(n.name)}</b>
    ${"speechSynthesis" in window ? `<button type="button" class="icon-btn speak" aria-label="Hear ${esc(n.name)}">${SPEAKER}</button>` : "<i></i>"}
    <button type="button" class="icon-btn heart" aria-pressed="${on}" aria-label="${esc(heartLabel(n))}">${HEART}<span>${n.hearts || 0}</span></button>
    ${n.meaning ? `<p>${esc(n.meaning)}</p>` : ""}${bits || n.by ? `<p class="by">${esc([bits, n.by && `from ${n.by}`].filter(Boolean).join(" · "))}</p>` : ""}</div>`;
}

document.addEventListener("click", async (e) => {
  const row = e.target.closest(".name");
  if (!row) return;
  const n = NAMES[row.dataset.i];
  const say = e.target.closest(".speak");
  if (say) return speak(n.name, say);
  const heart = e.target.closest(".heart");
  if (!heart || n.saving) return;
  const on = !mine.has(n), before = n.hearts || 0;
  // Remember it straight away, and look the hearts up each time: the enclosure can be
  // closed and reopened while this is saving, and a "boy or girl" name is on screen twice.
  const paint = (isOn, count) => {
    n.hearts = count;
    mine.set(n, isOn);
    $$(`.name[data-i="${row.dataset.i}"] .heart`).forEach((h) => { h.setAttribute("aria-pressed", isOn); h.setAttribute("aria-label", heartLabel(n)); $("span", h).textContent = count; });
  };
  n.saving = true;
  $(".oops", row)?.remove();
  paint(on, Math.max(0, before + (on ? 1 : -1)));
  try {
    const r = await send({ action: "heart", name: n.name, for: n.sheetFor, on: on ? "1" : "0" });
    if (!r.ok) throw new Error(r.error);
    paint(on, r.hearts);
  } catch {
    paint(!on, before);
    row.insertAdjacentHTML("beforeend", `<p class="oops" role="alert">That heart didn’t save. Please try again.</p>`);
    setTimeout(() => $(".oops", row)?.remove(), 5000);
  }
  n.saving = false;
});

function speak(name, btn) {
  const synth = speechSynthesis, voices = synth.getVoices();
  const u = new SpeechSynthesisUtterance(name);
  // Hindi first: it says Indian names far better than an English voice.
  u.voice = voices.find((v) => /^hi/i.test(v.lang)) || voices.find((v) => /^gu/i.test(v.lang)) || voices.find((v) => /en[-_]IN/i.test(v.lang)) || null;
  u.lang = u.voice ? u.voice.lang : "hi-IN";
  u.rate = 0.85;
  btn.classList.add("on");
  const finished = () => { btn.classList.remove("on"); zooSound.lower(false); };
  u.onend = u.onerror = finished;
  setTimeout(finished, 5000); // some phones never report the end
  zooSound.lower(true);
  synth.cancel();
  zooSound.hush();
  synth.speak(u);
}

const notice = (key, title, text, btn = "") => `<div class="card narrow notice">${actor(key)}<h2>${title}</h2><p style="margin-top:8px">${text}</p>${btn && `<div class="btns" style="margin-top:20px">${btn}</div>`}</div>`;
const fits = (n, who) => who === "All" || n.for === who || n.for === "Either";
const byHearts = (a, b) => (b.hearts || 0) - (a.hearts || 0) || a.name.localeCompare(b.name);

// ---------------- the four likely Rashis ----------------
const lettersOf = (r) => r.letters.map(([l]) => l).filter((l) => l !== "ष").join(" ");
const englishOf = (r) => [...new Set(r.letters.map(([, en]) => en.replace(/^(\w+) \(hard\)$/, "hard\u00a0$1")))].filter(Boolean).join(", ");
// "January 13, 2:10 am" in a time zone (the visitor's own when none is given).
function moment(iso, timeZone) {
  const p = {};
  new Intl.DateTimeFormat("en-US", { timeZone, month: "long", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true })
    .formatToParts(new Date(iso)).forEach((x) => { p[x.type] = x.value; });
  return `${p.month}\u00a0${p.day}, ${p.hour}:${p.minute}\u00a0${p.dayPeriod.toLowerCase()}`;
}

// Pacific time comes first, because that's where the baby will be born. Visitors elsewhere also get their own time.
function whenHTML(r) {
  const PT = "America/Los_Angeles", from = moment(r.from, PT), to = moment(r.to, PT), myFrom = moment(r.from), myTo = moment(r.to);
  const local = new Intl.DateTimeFormat("en-US", { timeZoneName: "long" });
  let zone = (local.formatToParts(new Date(r.from)).find((x) => x.type === "timeZoneName") || {}).value;
  // Some places only have "GMT+00:00" for a name: say "London time" instead.
  if (/^(GMT|UTC)[+-]/.test(zone)) { const city = (local.resolvedOptions().timeZone || "").split("/").slice(1).pop(); if (city) zone = `${city.replace(/_/g, " ")} time`; }
  const mine = myFrom === from && myTo === to ? "" : `<span class="mine"><b>In your time</b>${myFrom} to ${myTo}${zone ? ` (${esc(zone)})` : ""}</span>`;
  return `<p class="when"><b>One of our most likely Rashis</b>If the baby comes between ${from} and ${to}, Pacific time.${mine}</p>`;
}

function initLikely() {
  $$("[data-likely]").forEach((el) => {
    if (!LIKELY.length) { el.closest("section, .likely-box").hidden = true; return; }
    // Links on the home page; just a reminder on the form, where a link would lose what's been typed.
    const tag = el.closest(".likely-box") ? "div" : "a";
    el.innerHTML = LIKELY.map((r) => `<${tag} class="likely"${tag === "a" ? ` href="names.html#${r.id}"` : ""}><span class="face">${characterSVG(r.animal)}</span><b>${r.name}</b><big>${lettersOf(r)}</big><span>${englishOf(r)}</span></${tag}>`).join("");
  });
}

// ---------------- home ----------------
function initHome() {
  const el = $("#countdown");
  if (el) {
    const [y, m, d] = el.dataset.due.split("-").map(Number), now = new Date();
    const days = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    el.innerHTML = days > 1 ? `<b>${days}</b> days to go` : days === 1 ? "<b>1</b> day to go" : "Any moment now!";
  }
  const latest = $("#latest");
  if (!latest) return;
  if (!API) { latest.innerHTML = `<p class="none">The gates open very soon.</p>`; return; }
  loadNames().then((list) => {
    NAMES = list;
    latest.innerHTML = list.length ? `<div class="names">${list.slice(-6).reverse().map((n) => nameHTML(n, true)).join("")}</div>` : `<p class="none">No names yet. Yours could be the very first!</p>`;
  }).catch(() => { latest.innerHTML = `<p class="none">The names couldn’t load. Please refresh the page.</p>`; });
}

// ---------------- the name zoo ----------------
const HABITATS = {
  ram: ["#cdeaf6", "#a9cf8d"], bull: ["#ffe3b0", "#c9b26a"], monkey: ["#bfe8c4", "#5fa354"], crab: ["#aee3f2", "#f6dda6"], lion: ["#ffd79a", "#dcae5c"], peacock: ["#d7ccf5", "#7fb872"],
  flamingo: ["#ffd9d2", "#7cc7d6"], scorpion: ["#ffd0a6", "#e2a765"], horse: ["#c8e8fb", "#86bf68"], crocodile: ["#d5efbf", "#6d9f78"], elephant: ["#ffe9b8", "#93bd6a"], fish: ["#d3f1fa", "#f3dfae"], owl: ["#c9c4ee", "#6f8f77"],
};
const LOST = { id: "sorting", name: "Still sorting", guj: "", animal: "owl", letters: [["?", ""]] };
const FENCE = `<svg class="fence" viewBox="0 0 300 110" preserveAspectRatio="none"><path d="M0 34 H300 M0 70 H300" stroke="#d9a066" stroke-width="10"/>${[8, 56, 104, 152, 200, 248, 292].map((x) => `<path d="M${x - 10} 110 V22 L${x} 8 L${x + 10} 22 V110 Z" fill="#e6b27a" stroke="#b9793f" stroke-width="3"/>`).join("")}</svg>`;

function initNames() {
  const box = $("#pens");
  if (!box) return;
  const dlg = $("#den"), search = $("#search"), summary = $("#summary");
  let who = "All", open = null, state = API ? "loading" : "off";
  const pens = () => (NAMES.some((n) => !n.home) ? [...RASHIS, LOST] : RASHIS);
  const inPen = (r, w) => NAMES.filter((n) => (r === LOST ? !n.home : n.home === r) && fits(n, w)).sort(byHearts);

  const waiting = () => ({ off: "The gates open very soon.", loading: "Counting everyone in…", error: "The names couldn’t load. Please refresh the page." }[state]);

  function draw() {
    summary.textContent = waiting() ||
      (NAMES.length ? `${NAMES.length} ${NAMES.length === 1 ? "name" : "names"} so far. Tap an animal to see who’s home.` : "Everyone’s asleep until a name arrives. Tap an animal to wake it up.");
    const q = search.value.trim().toLowerCase();
    if (q && state === "ready") {
      const hits = NAMES.filter((n) => fits(n, who) && (n.name + " " + n.meaning + " " + n.by).toLowerCase().includes(q)).sort(byHearts);
      box.className = "";
      box.innerHTML = hits.length ? `<div class="card"><div class="names">${hits.map((n) => nameHTML(n, true)).join("")}</div></div>` : notice("koala", "Nobody by that name", "Try another spelling, or suggest it.", `<a class="btn" href="suggest.html">Suggest a name</a>`);
      return;
    }
    box.className = "pens";
    const card = (r) => {
      const [sky, ground] = HABITATS[r.animal], count = inPen(r, who).length;
      // Awake once it has a name to look after.
      return `<button type="button" class="pen${count ? "" : " asleep"}${LIKELY.includes(r) ? " lucky" : ""}" data-id="${r.id}" style="--sky:${sky};--ground:${ground}" aria-label="${r.name}, ${count} ${count === 1 ? "name" : "names"}${LIKELY.includes(r) ? ", most likely" : ""}">
        <span class="resident">${characterSVG(r.animal)}<span class="zzz"><i>z</i><i>z</i><i>z</i></span></span>${FENCE}
        ${state === "ready" ? `<span class="count${count ? "" : " zero"}">${count}</span>` : ""}<span class="board"><b>${r.name}</b><span>${lettersOf(r)}</span><small>${englishOf(r)}</small></span></button>`;
    };
    const rest = pens().filter((r) => !LIKELY.includes(r)).map(card).join("");
    box.innerHTML = !LIKELY.length ? rest : `<div class="pens-head"><h2>Most likely Rashis</h2><p>If the baby comes between January 10 and 15, it will be one of these four. We’d love lots of names here.</p></div>${LIKELY.map(card).join("")}
      <div class="pens-head"><h2>Just in case</h2><p>Babies choose their own birthday, so names for these are very welcome too.</p></div>${rest}`;
  }

  function fill(r) {
    const [sky, ground] = HABITATS[r.animal];
    const list = (w, title) => { const l = inPen(r, w); return `<h3>${title}</h3>${l.length ? `<div class="names">${l.map((n) => nameHTML(n)).join("")}</div>` : `<p class="none">No ${title.toLowerCase()} here yet.</p>`}`; };
    const lists = waiting() ? `<p class="none">${waiting()}</p>` : `${who !== "Girl" ? list("Boy", "Boy names") : ""}${who !== "Boy" ? list("Girl", "Girl names") : ""}`;
    const focused = dlg.contains(document.activeElement);
    dlg.innerHTML = `<button type="button" class="close" aria-label="Close">✕</button>
      <div class="den" style="--sky:${sky};--ground:${ground}">${actor(r.animal)}<div class="title"><h2 id="den-title">${r.name} <span lang="gu">${r.guj}</span></h2><p>${r === LOST ? "Letters that aren’t on our chart" : r.letters.map(([l, en]) => `${l} ${en}`).join(" · ")}</p></div></div>
      <div class="den-body">${r.from ? whenHTML(r) : ""}${lists}<div class="btns"><a class="btn" href="suggest.html">Suggest a name</a></div></div>`;
    if (focused) $(".close", dlg).focus();
  }
  // iPhones before iOS 15.4 have no dialog support, so open and close it by hand there.
  const basic = !dlg.showModal;
  const shut = () => { if (!basic) return dlg.close(); dlg.removeAttribute("open"); dlg.dispatchEvent(new Event("close")); };
  function wake(r) {
    open = r;
    fill(r);
    if (basic) { dlg.classList.add("basic"); dlg.setAttribute("open", ""); } else if (!dlg.open) dlg.showModal();
    history.replaceState(null, "", `#${r.id}`);
    setTimeout(() => { if (open) react($(".den .actor", dlg)); }, 350);
  }

  box.addEventListener("click", (e) => { const p = e.target.closest(".pen"); if (!p) return; const r = pens().find((x) => x.id === p.dataset.id); wake(r); zooSound.play(r.animal, 0.35); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest(".close")) shut(); });
  dlg.addEventListener("close", () => {
    const id = open?.id;
    open = null;
    history.replaceState(null, "", location.pathname + location.search);
    draw();
    $(`.pen[data-id="${id}"]`, box)?.focus({ preventScroll: true }); // put keyboard users back where they were
  });
  search.addEventListener("input", draw);
  $$(".seg button").forEach((b) => b.addEventListener("click", () => {
    who = b.dataset.who;
    $$(".seg button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    draw();
  }));

  draw();
  const linked = () => { const r = pens().find((p) => p.id === location.hash.slice(1)); if (r) wake(r); };
  addEventListener("hashchange", linked);
  if (!API) return linked();
  loadNames().then((l) => { NAMES = l; state = "ready"; }).catch(() => { state = "error"; }).finally(() => { draw(); open ? fill(open) : linked(); });
}

// ---------------- suggest a name ----------------
function initSuggest() {
  const form = $("#suggest");
  if (!form) return;
  const star = $(".star"), sign = $(".sign"), sounds = $("#sounds"), error = $("#error"), btn = $("button[type=submit]", form), done = $("#done");
  let letters = [], shown = "", home = null, picked = "", sending = false;
  // Some keyboards add invisible joiners inside Gujarati and Hindi letters.
  const typedName = () => form.name.value.replace(/[\u200B-\u200D\uFEFF]/g, "").trim();

  function show(key) {
    if (key === shown) return;
    shown = key;
    star.innerHTML = characterSVG(key);
    star.dataset.key = key;
    star.classList.remove("in"); void star.offsetWidth; star.classList.add("in");
  }
  function chosen() { return form.sound?.value || $("input:checked", sounds)?.value || letters[0] || ""; }
  function update() {
    const name = typedName(), next = startingLetters(name);
    // A hard or soft choice belongs to the name it was made for.
    if (next.join() !== letters.join() || (picked && !name.toLowerCase().startsWith(picked))) {
      letters = next;
      picked = "";
      sounds.hidden = letters.length < 2;
      $(".picks", sounds).innerHTML = letters.length < 2 ? "" : letters.map((l, i) => `<label><input type="radio" name="sound" value="${l}" ${i ? "" : "checked"}><span><big>${l}</big>${SOUND_HINTS[l]}</span></label>`).join("");
    }
    const l = chosen();
    home = LETTER_TO_RASHI[l] || null;
    show(home ? home.animal : "panda");
    sign.style.setProperty("--fs", name.length > 22 ? "1.15rem" : name.length > 13 ? "1.45rem" : "1.9rem");
    sign.innerHTML = !name ? `<b>Which name?</b><span>Type it below and meet its animal</span>` :
      `<b>${esc(name)}</b><span>${home ? `starts with ${l}, so it lives in ${home.name}${LIKELY.includes(home) ? ", one of our most likely Rashis!" : ""}` : "isn’t on our chart, so we’ll sort it by hand"}</span>`;
  }
  form.addEventListener("input", (e) => {
    if (e.target.name === "sound") picked = typedName().slice(0, 3).toLowerCase();
    if (["name", "sound"].includes(e.target.name)) update();
  });
  star.addEventListener("click", () => tapped(star));
  update();
  if (!API) { btn.disabled = true; btn.textContent = "Opening very soon"; }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sending) return;
    sending = true;
    error.hidden = true;
    const label = btn.textContent;
    btn.setAttribute("aria-disabled", "true"); btn.textContent = "Sending…"; // not "disabled", which would drop keyboard focus
    try {
      const name = typedName(), who = form.for.value;
      const r = await send({ name, for: who, letter: chosen(), rashi: home ? home.name : "", meaning: form.meaning.value, by: form.by.value, website: form.website.value });
      if (!r.ok) throw new Error(r.error);
      // Already on the list: find where it lives now. It may have been moved, or hidden by the parents.
      const same = r.duplicate ? (await loadNames().catch(() => [])).filter((n) => n.name.toLowerCase() === name.toLowerCase()) : [];
      const twin = same.find((n) => fits(n, who)) || same[0];
      react(star);
      if (!r.duplicate) confetti();
      $("h2", done).textContent = twin ? "Great minds think alike!" : "Thank you!";
      $("p", done).textContent = twin ? `${name} is already in the zoo. Give it a heart there.` : r.duplicate ? `We already have ${name} on our list.` : home ? `${name} has moved in with our ${home.name} family. ${LIKELY.includes(home) ? "That’s one of our most likely Rashis!" : "It’ll be ready if the baby surprises us."}` : `${name} is in. We’ll find its Rashi ourselves.`;
      const place = twin ? twin.home : home;
      $("a", done).textContent = r.duplicate && !twin ? "Visit the zoo" : "See it in the zoo";
      $("a", done).href = r.duplicate && !twin ? "names.html" : `names.html#${place ? place.id : "sorting"}`;
      form.hidden = true; done.hidden = false;
      $("h2", done).focus();
    } catch (err) {
      error.textContent = err instanceof TypeError || err instanceof SyntaxError || !err.message ? "That didn’t send. Check your connection and try again." : err.message;
      error.hidden = false;
    }
    sending = false;
    btn.removeAttribute("aria-disabled"); btn.textContent = label;
  });
  $("#again").addEventListener("click", () => {
    const by = form.by.value;
    form.reset(); form.by.value = by;
    done.hidden = true; form.hidden = false;
    update(); form.name.focus();
  });
}

function confetti() {
  if (CALM) return;
  const colors = ["#ffb52e", "#e8506e", "#5fa04e", "#4fb3d9", "#8e6fc0"], y0 = Math.min(innerHeight * 0.45, 360);
  for (let i = 0; i < 90; i++) {
    const el = document.createElement("i"), a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 300;
    el.className = "confetti";
    el.style.cssText = `left:50%;top:${y0}px;width:${7 + Math.random() * 7}px;height:${10 + Math.random() * 9}px;background:${colors[i % 5]}`;
    document.body.append(el);
    el.animate([{ transform: "scale(.4)" }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 170}px) rotate(${Math.random() * 500}deg)`, offset: 0.35, easing: "ease-in" }, { transform: `translate(${Math.cos(a) * d * 1.25}px,${innerHeight}px) rotate(${Math.random() * 1400}deg)`, opacity: 0.6 }], { duration: 1900 + Math.random() * 1300, easing: "cubic-bezier(.1,.7,.3,1)" }).onfinish = () => el.remove();
  }
}

// ---------------- share ----------------
function initShare() {
  const copy = $("#copy");
  if (!copy) return;
  const url = $("#link").href, text = `Help us name Baby Shah! Any name is welcome.${LIKELY.length ? ` The most likely starting letters are ${LIKELY.map(englishOf).join(", ")}.` : ""} Suggest one here:`;
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(url); copy.textContent = "Copied!"; }
    catch { getSelection().selectAllChildren($("#link")); copy.textContent = "Link selected, now copy it"; }
    setTimeout(() => { copy.textContent = "Copy link"; }, 3000);
  });
  $("#whatsapp").href = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
  const more = $("#more");
  if (navigator.share) { more.hidden = false; more.addEventListener("click", () => navigator.share({ title: "Name Baby Shah", text, url }).catch(() => {})); }
}

// ---------------- animal sounds on or off ----------------
function initMute() {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "mute";
  b.setAttribute("aria-label", "Music and animal sounds");
  const tip = document.createElement("span");
  tip.className = "music-tip";
  tip.textContent = "Tap for music";
  const draw = () => {
    const waiting = zooSound.waiting;
    b.classList.toggle("waiting", waiting);
    if (!waiting) tip.remove();
    b.setAttribute("aria-pressed", !zooSound.quiet && !waiting);
    b.title = waiting ? "Play the music" : zooSound.quiet ? "Turn music and sounds on" : "Turn music and sounds off";
    b.innerHTML = waiting ? `<svg viewBox="0 0 24 24"><path d="M9 17.500 V6 L19 4 V15.500 M9 17.500 a2.700 2.300 0 1 1 -5.400 0 a2.700 2.300 0 1 1 5.400 0 M19 15.500 a2.700 2.300 0 1 1 -5.400 0 a2.700 2.300 0 1 1 5.400 0"/></svg>` : `<svg viewBox="0 0 24 24"><path d="M4 9.500 v5 h3.500 L12 18.500 v-13 L7.500 9.500 Z ${zooSound.quiet ? "M16 9.500 l5 5 M21 9.500 l-5 5" : "M15.500 9 q2 3 0 6 M18.500 6.500 q4 5.500 0 11"}"/></svg>`;
  };
  // The first tap starts music the browser was holding back; after that it switches sound off and on.
  b.addEventListener("click", () => { if (zooSound.waiting) zooSound.startMusic(); else zooSound.quiet = !zooSound.quiet; draw(); });
  zooSound.onchange = draw;
  draw();
  $(".nav").append(b);
  // Give the browser a moment to start by itself before mentioning it.
  setTimeout(() => { if (!zooSound.waiting) return;
    $(".nav").append(tip);
    // No room on some phones: the gold button is enough there, so don't cover the title or the sign.
    const t = tip.getBoundingClientRect(), text = document.createRange();
    const covers = [...document.querySelectorAll("h1, #countdown")].some((el) => {
      text.selectNodeContents(el);
      // Letters start about 9px below the top of their line.
      return [...text.getClientRects()].some((r) => r.left < t.right && r.right > t.left && r.top + 9 < t.bottom && r.bottom > t.top);
    });
    if (covers) tip.remove(); else setTimeout(() => tip.remove(), 7000);
  }, 1200);
}

// ---------------- start ----------------
$(".nav-toggle")?.addEventListener("click", (e) => e.target.setAttribute("aria-expanded", $(".nav").classList.toggle("open")));
addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || !$(".nav.open")) return;
  $(".nav").classList.remove("open");
  $(".nav-toggle").setAttribute("aria-expanded", "false");
  $(".nav-toggle").focus();
});
$$("[data-actor]").forEach((el) => { el.outerHTML = actor(el.dataset.actor); });
$$("[data-art]").forEach((el) => { el.innerHTML = characterSVG(el.dataset.art); });
buildWorld();
initMute(); initLikely(); initHome(); initNames(); initSuggest(); initShare();
