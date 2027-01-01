const $ = s => document.querySelector(s);
const el = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; parent?.append(e); return e; };
const rand = (a, b) => a + Math.random() * (b - a);

const sunflower = `<svg viewBox="-60 -60 120 170" aria-hidden="true">
<path d="M0 0Q-8 55 0 110" stroke="#5f7a2a" stroke-width="7" fill="none"/>
<path d="M-3 70Q-45 45-48 78Q-25 94-3 70M-2 88Q40 60 47 92Q24 110-2 88" fill="#718f32"/>
${[0,1].map(l => Array.from({length:16}, (_, i) => `<ellipse cy="-38" rx="${9-l*2}" ry="${21-l*4}" fill="${l?'#ffd633':'#eea500'}" transform="rotate(${i*22.5+l*11})"/>`).join("")).join("")}
<circle r="27" fill="#5a3517"/><circle r="19" fill="none" stroke="#a66b24" stroke-width="5" stroke-dasharray="2 4"/></svg>`;

// Foto cadangan bila file belum ada, supaya tidak ada gambar rusak
const fallback = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-60 -55 120 120"><rect x="-60" y="-55" width="120" height="120" fill="#bfe0ee"/><rect x="-60" y="30" width="120" height="35" fill="#8fae45"/>${sunflower.replace(/<svg[^>]*>|<\/svg>/g,"")}<text x="-55" y="-43" font-size="9" fill="#5a3517">Happy</text><text x="32" y="-43" font-size="9" fill="#5a3517">30th</text></svg>`);
const resolve = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(src); i.onerror = () => ok(fallback); i.src = src; });

/* Dekorasi */
[["-30px",null,"8px",150],[null,"-25px","0px",170],["6%",null,"-40px",100],[null,"8%","-50px",110],["-45px",null,"55%",110],[null,"-45px","50%",100]]
.forEach(([l, r, b, w], i) => { const f = el("div", "flower", $("#decor")); f.innerHTML = sunflower;
  Object.assign(f.style, { left:l ?? "auto", right:r ?? "auto", bottom:b, width:`min(${w}px,26vw)`, animationDelay:-i+"s" }); });
const scatter = (cls, n, text = "") => { for (let i = 0; i < n; i++) { const e = el("span", cls, $("#decor")); e.textContent = text;
  e.style.left = rand(0, cls === "fly" ? 20 : 98) + "%"; if (cls !== "petal") e.style.top = rand(8, 85) + "%";
  e.style.animationDelay = -rand(0, 14) + "s"; if (cls === "petal") e.style.animationDuration = rand(8, 16) + "s"; } };
scatter("petal", 18); scatter("dot", 14); scatter("fly", 3, "🦋");

/* Musik */
const song = $("#song"), play = $("#play");
song.src = CONFIG.music; song.volume = 0.6;
const label = () => play.textContent = song.paused ? "Play Our Song ♡" : "Pause ❚❚";
const start = () => song.play().catch(() => {});
song.onplay = song.onpause = label;
song.onerror = () => { play.textContent = "Song file missing"; play.title = "Put your mp3 at " + CONFIG.music; };
play.onclick = () => song.paused ? start() : song.pause();
$("#volume").oninput = e => song.volume = e.target.value;
// Cadangan bila autoplay diblokir: mulai pada interaksi pertama
const events = ["click", "touchend", "keydown"];
const firstTouch = e => { if (!e.target.closest?.("#music")) start(); };
events.forEach(n => document.addEventListener(n, firstTouch, true));
song.addEventListener("playing", () => events.forEach(n => document.removeEventListener(n, firstTouch, true)), { once: true });
start();

/* Layar pembuka */
$("#opening").onclick = () => {
  start();
  if (busy) return;
  goTo("home", "Welcome to your garden ♡");
  setTimeout(() => $("#opening")?.remove(), 1900);
};

/* Puzzle */
const box = $("#puzzle"); let order = [], tiles = [], picked = null, solved = false;
function place() {
  order.forEach((piece, pos) => { const t = tiles[piece];
    t.style.left = (pos % 3) * 33.333 + "%"; t.style.top = Math.floor(pos / 3) * 33.333 + "%";
    t.classList.toggle("ok", piece === pos); });
  const n = order.filter((p, i) => p === i).length;
  $("#fill").style.width = n / 9 * 100 + "%"; $("#progress").textContent = `${n} of 9 pieces in place`;
  if (n === 9 && !solved) win();
}
function shuffle() {
  solved = false; picked = null; box.classList.remove("solved"); $("#done").classList.remove("show"); $("#go").disabled = true;
  do order = [...Array(9).keys()].sort(() => Math.random() - .5); while (order.filter((p, i) => p === i).length > 1);
  tiles.forEach(t => t.classList.remove("sel")); place();
}
function swap(a, b) { [order[a], order[b]] = [order[b], order[a]]; place(); }
function win() {
  solved = true; box.classList.add("solved"); $("#done").classList.add("show"); $("#go").disabled = false;
  const r = box.getBoundingClientRect();
  for (let i = 0; i < 30; i++) { const s = el("span", "spark", document.body); s.textContent = i % 3 ? "✦" : "🌼";
    s.style.left = r.left + r.width / 2 + "px"; s.style.top = r.top + r.height / 2 + "px";
    s.style.setProperty("--x", rand(-220, 220) + "px"); s.style.setProperty("--y", rand(-220, 220) + "px"); setTimeout(() => s.remove(), 1500); }
}
function tap(pos) {
  if (picked === null) { picked = pos; tiles[order[pos]].classList.add("sel"); return; }
  tiles[order[picked]].classList.remove("sel"); const from = picked; picked = null; if (from !== pos) swap(from, pos);
}
const cell = e => { const r = box.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * 3), y = Math.floor((e.clientY - r.top) / r.height * 3);
  return x >= 0 && x < 3 && y >= 0 && y < 3 ? y * 3 + x : null; };
resolve(CONFIG.puzzlePhoto).then(src => {
  tiles = [...Array(9).keys()].map(p => { const t = el("div", "tile", box), img = el("img", "", t);
    img.src = src; img.alt = ""; img.style.left = -(p % 3) * 100 + "%"; img.style.top = -Math.floor(p / 3) * 100 + "%";
    t.tabIndex = 0; t.setAttribute("role", "button"); t.setAttribute("aria-label", "Puzzle piece " + (p + 1));
    t.onkeydown = e => { if (!solved && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); tap(order.indexOf(p)); } };
    t.onpointerdown = e => { if (solved) return; const x = e.clientX, y = e.clientY, from = order.indexOf(p); let moved = false;
      t.setPointerCapture(e.pointerId);
      t.onpointermove = m => { if (Math.hypot(m.clientX - x, m.clientY - y) > 8) moved = true;
        if (moved) { t.classList.add("drag"); t.style.translate = `${m.clientX - x}px ${m.clientY - y}px`; } };
      t.onpointerup = t.onpointercancel = u => { t.onpointermove = t.onpointerup = t.onpointercancel = null;
        t.classList.remove("drag"); t.style.translate = "";
        if (u.type === "pointercancel") return;
        if (!moved) return tap(from);
        tiles.forEach(k => k.classList.remove("sel")); picked = null;
        const to = cell(u); if (to !== null && to !== from) swap(from, to); };
    };
    return t; });
  shuffle();
});
$("#shuffle").onclick = shuffle;

/* Transisi */
let busy = false;
const head = sunflower.replace(/<path[^>]*>/g, "").replace("-60 -60 120 170", "-60 -60 120 120");
function goTo(id, text) {
  if (busy) return;
  busy = true;
  const veil = $("#veil");
  veil.innerHTML = "";
  for (let i = 0; i < 20; i++) { // bunga bermekaran
    const f = el("div", "mekar", veil);
    f.innerHTML = head;
    f.style.left = (i % 4) * 30 + rand(0, 10) + "%";
    f.style.top = Math.floor(i / 4) * 24 + rand(0, 6) + "%";
    f.style.animationDelay = rand(0, 0.5) + "s";
  }
  for (let i = 0; i < 60; i++) { // semburan kelopak
    const p = el("span", "sembur", veil);
    p.style.setProperty("--x", rand(-60, 60) + "vw");
    p.style.setProperty("--y", rand(-60, 60) + "vh");
    p.style.animationDelay = rand(0.2, 0.9) + "s";
  }
  el("p", "pesan", veil).textContent = text || (id === "surprise" ? "Opening your surprise ♡" : "Back to the garden ♡");
  veil.classList.add("on");
  setTimeout(() => {
    document.querySelectorAll(".page").forEach(p => p.classList.toggle("active", p.id === id));
    document.body.classList.toggle("evening", id === "surprise");
    scrollTo({ top: 0, behavior: "instant" });
    veil.classList.remove("on");
  }, 1900);
  setTimeout(() => { veil.innerHTML = ""; busy = false; }, 2600);
}
$("#go").onclick = () => { if (!solved) return; if (song.paused) start(); goTo("surprise"); };
$("#back").onclick = () => goTo("home");

/* Surat */
$("#envelope").onclick = function () {
  this.classList.add("open");
  setTimeout(() => { this.style.display = "none"; const paper = $("#paper");
    CONFIG.letter.forEach((text, i) => { const p = el("p", "", paper); p.textContent = text; p.style.animationDelay = .6 + i * .35 + "s"; });
    paper.classList.add("show"); }, 1100);
};

/* Bunga penutup */
$("#bloom").innerHTML = sunflower;
new IntersectionObserver(([e]) => e.isIntersecting && $("#bloom").classList.add("show")).observe($("#bloom"));

/* Dekorasi halaman depan */
const home = $("#home");
const bunting = el("div", "bunting", home);
for (let i = 0; i < 13; i++) el("i", "", bunting).style.animationDelay = -i * 0.3 + "s";
const field = el("div", "field", home);
for (let i = 0; i < 20; i++) {
  const s = el("div", "stem", field);
  s.innerHTML = sunflower;
  s.style.width = s.style.flexBasis = rand(75, 130) + "px";
  s.style.animationDelay = -rand(0, 4) + "s";
}
for (let i = 0; i < 14; i++) {
  const h = el("span", "heart", home);
  h.textContent = "♥";
  h.style.left = rand(3, 95) + "%";
  h.style.fontSize = rand(14, 30) + "px";
  h.style.animationDelay = -rand(0, 9) + "s";
}

/* Hiasan layar pembuka */
const opening = $("#opening");
if (opening) {
  opening.insertAdjacentHTML("afterbegin", '<div class="present">🎁</div><h2>Something special is waiting for you</h2>');
  [{ left: "-40px", bottom: "-60px" }, { right: "-40px", bottom: "-60px" }, { left: "-50px", top: "-70px" }, { right: "-50px", top: "-70px" }]
  .forEach(pos => { const f = el("div", "corner", opening); f.innerHTML = sunflower; Object.assign(f.style, pos); });
}