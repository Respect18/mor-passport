(() => {
const $ = i => document.getElementById(i), KEY = "mor-passport-v1";
let D = { name: "", got: [] };
try { D = { ...D, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} };
const has = k => D.got.includes(k);
const huella = t => { let x = 2166136261; for (const c of new TextEncoder().encode(t)) x = Math.imul(x ^ c, 16777619) >>> 0; return x; };
const star = on => `<svg viewBox="0 0 24 24" role="img" aria-label="${on ? "Homework star" : "No star yet"}"><path d="M12 2l2.900 6.600 7.100.6-5.400 4.700 1.600 7-6.200-3.700-6.200 3.700 1.600-7L2 9.200l7.100-.6z" fill="${on ? "#F5B323" : "none"}" stroke="${on ? "#0E7C6B" : "#9dbdb6"}" stroke-width="1.500" stroke-linejoin="round"/></svg>`;

function draw() {
  const n = [1,2,3,4,5,6,7,8].filter(i => has("s" + i)).length, t = D.got.filter(k => k[0] === "t").length;
  $("pb").style.width = n / 8 * 100 + "%";
  $("cnt").textContent = `${n} of 8 stamps · ${t} ${t === 1 ? "star" : "stars"}`;
  $("grid").innerHTML = [1,2,3,4,5,6,7,8].map(i => `<div class="v ${has("s" + i) ? "on" : ""}"><div class="c">${has("s" + i) ? SELLO(i, "g" + i) : `<div class="no">${i}</div>`}</div><p>Class ${i} ${star(has("t" + i))}</p></div>`).join("")
    + `<div class="v fin ${n === 8 ? "on" : ""}"><div class="c">${n === 8 ? SELLO(9, "g9") : '<div class="no">?</div>'}</div><p>${n === 8 ? "Mission complete!" : "Final Challenge"}</p></div>`;
}
function pop(svg, t, p) { $("popS").innerHTML = svg; $("popT").textContent = t; $("popP").textContent = p; $("pop").hidden = false; $("popB").focus(); }
const close = () => { $("pop").hidden = true; $("cd").focus({ preventScroll: true }); };
$("popB").onclick = close;
addEventListener("keydown", e => { if (e.key === "Escape" && !$("pop").hidden) close(); });

$("nm").value = D.name;
$("nm").oninput = e => { D.name = e.target.value.trim(); save(); };
$("cf").onsubmit = e => {
  e.preventDefault();
  const c = $("cd").value.toUpperCase().replace(/[^A-Z]/g, "");
  if (!c) { $("cm").textContent = "Write your code first."; return; }
  let k = null;
  for (const a of ["s", "t"]) for (let i = 1; i < 9; i++) if (HUELLAS[huella("mor" + a + i + c)] === a + i) k = a + i;
  if (!k) { $("cm").textContent = "That code doesn't work. Check the letters."; return; }
  $("cd").value = "";
  if (has(k)) { $("cm").textContent = "You already have this one."; return; }
  $("cm").textContent = ""; D.got.push(k); save(); draw();
  const i = k[1], all = [1,2,3,4,5,6,7,8].every(j => has("s" + j));
  if (k[0] === "t") pop(star(true), `Star for class ${i}!`, "Thanks for your homework.");
  else if (all) pop(SELLO(9, "p"), "Mission complete!", "You have all 8 stamps.");
  else pop(SELLO(+i, "p"), `Class ${i} stamped!`, "Good job. See you in the next class.");
};

const say = t => {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .85; speechSynthesis.speak(u);
};
let cur = null;
function lesson(n) {
  cur = n; const c = CLASES.find(c => c.n === n);
  $("pick").innerHTML = CLASES.map(x => `<button data-n="${x.n}" aria-pressed="${x.n === n}">Class ${x.n}</button>`).join("");
  $("les").innerHTML = `<h2>${c.t}</h2><h3>1 · Learn the words</h3><p>Tap to listen. Tap again to see it in Spanish.</p><div class="wd">${c.words.map((w, i) => `<button data-w="${i}">${w[0]}</button>`).join("")}</div>
<h3>2 · Look at the pattern</h3><div class="lk">${c.look.map(l => `<span>${l[0]}</span><span>${l[1]}</span>`).join("")}</div>
<h3>3 · Check yourself</h3>${c.quiz.map((q, i) => `<div class="q" data-q="${i}"><p>${q[0]}</p><div>${q[1].map((o, j) => `<button data-o="${j}">${o}</button>`).join("")}</div></div>`).join("")}
<h3>4 · Listen to the song</h3><p><b>${c.song[0]}</b>, ${c.song[1]}</p>
<h3>5 · Your mission</h3><div class="ms"><h3>Send a voice note (20 seconds)</h3><p>${c.mission}</p><ul>${c.frame.map(f => `<li>${f}</li>`).join("")}</ul><button class="go" id="md">Listen to an example</button><p>Record it in the WhatsApp group. You can read, and mistakes are OK.</p></div>`;
  $("md").onclick = () => say(c.model);
}
$("pick").onclick = e => { const b = e.target.closest("button"); if (b) lesson(+b.dataset.n); };
$("les").onclick = e => {
  const c = CLASES.find(c => c.n === cur), w = e.target.closest("[data-w]"), o = e.target.closest("[data-o]");
  if (w) {
    const [en, es] = c.words[w.dataset.w], v = w.classList.contains("en") && !w.classList.contains("es");
    w.classList.add("en"); w.classList.toggle("es", v);
    w.innerHTML = v ? `${es}<small>${en}</small>` : en; if (!v) say(en);
  } else if (o) {
    const q = o.closest(".q"), ok = c.quiz[q.dataset.q][2];
    q.querySelectorAll("button").forEach(b => b.classList.remove("no"));
    o.classList.add(+o.dataset.o === ok ? "si" : "no");
    if (+o.dataset.o === ok) q.querySelectorAll("button").forEach(b => b.disabled = true);
  }
};
function view(v) {
  $("pass").hidden = v !== "pass"; $("study").hidden = v !== "study";
  $("ttl").textContent = v === "pass" ? "My passport" : "Get ready";
  document.querySelectorAll("nav button").forEach(b => b.dataset.v === v ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
  scrollTo(0, 0);
}
document.querySelector("nav").onclick = e => { const b = e.target.closest("button"); if (b) view(b.dataset.v); };
const next = [1,2,3,4,5,6,7,8].find(i => !has("s" + i)) || 8;
lesson((CLASES.find(c => c.n >= next) || CLASES[CLASES.length - 1]).n);
draw(); view("pass");
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
