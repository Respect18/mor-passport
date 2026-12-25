(() => {
const $ = i => document.getElementById(i), KEY = "mor-passport-v1", N = [1,2,3,4,5,6,7,8];
let D = { name: "", got: [], done: {}, xp: 0, av: 0, mute: false, mis: {}, k: "", when: {}, hard: {}, pay: {}, buy: [] };
/* vista previa del profesor: con #level-2 se abre ese nivel y no se guarda nada */
const VER = +(location.hash.match(/^#level-([1-8])$/) || [])[1] || 0;
if (VER) { D.name = "Preview"; for (let i = 1; i < VER; i++) D.got.push("s" + i); } else try { D = { ...D, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (e) {}
const save = () => { if (!VER) try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) {} };
const has = k => D.got.includes(k), esc = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cls = n => CLASES[n - 1], calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const next = () => N.find(i => !has("s" + i)) || 9;
const ico = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I = {
  pair: '<rect x="3" y="4" width="8" height="10" rx="2"/><rect x="13" y="10" width="8" height="10" rx="2"/><path d="M15 5h3a1.500 1.500 0 0 1 1.500 1.500V7M9 19H6a1.500 1.500 0 0 1-1.500-1.500V17"/>',
  ear: '<path d="M4 10v4h4l5 4V6L8 10zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>', mute: '<path d="M4 10v4h4l5 4V6L8 10zM17 10l4 4M21 10l-4 4"/>',
  boss: '<path d="M4 4l9 9M4 4v4M4 4h4M20 4l-9 9M20 4v4M20 4h-4M6 14l4 4M18 14l-4 4M8 16l-4 4M16 16l4 4"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M8 16V9l4 4 4-4v7"/>',
  ok: '<path d="M5 13l4.500 4.500L19 7.500"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', heart: '<path d="M12 20C5 15 3 11.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500c0 3-2 6.500-9 11.500z"/>'
};
/* personajes hechos en Canva: pj-0.webp a pj-5.webp */
const AV = ["Fox", "Robot", "Ninja", "Alien", "Ghost", "Dragon"];
const avatar = i => `<img class="pj" src="pj-${AV[i] ? i : 0}.webp" alt="${AV[i] || AV[0]}" width="420" height="420">`;
/* el jefe tiene tres caras: 0 reta, 1 se ríe, 2 pierde */
const BOSS = ["The boss", "The boss is laughing", "The boss is dizzy"], jefeImg = i => `<img class="pj" src="boss-${i}.webp" alt="${BOSS[i]}" width="460" height="460">`;
const LV = NIVELES;
const lvl = () => { let i = 0; LV.forEach((l, k) => { if (D.xp >= l[0]) i = k; }); return i; };

/* sonido, voz y confeti */
let ac = null;
const beep = (fs, d = .09, type = "triangle") => { if (D.mute) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); fs.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * d; o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.13, t); g.gain.exponentialRampToValueAtTime(.001, t + d * 1.8); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d * 2); }); } catch (e) {} };
const good = () => beep([660, 880]), bad = () => { beep([220, 170], .11, "square"); if (navigator.vibrate) navigator.vibrate(60); }, win = () => beep([523, 659, 784, 1047], .11);
const voz = !!window.speechSynthesis;
const say = t => { if (!voz) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = .85; speechSynthesis.speak(u); };
/* partículas: mode "gota" sale del punto tocado, "canon" sale de las dos esquinas y luego llueve */
const COL = ["#b6f03c", "#ff6a4d", "#ffffff", "#ffd23f", "#a98bff"];
let P = [], corre = false;
function pieza(x, y, a, v, vida) { P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: 6 + Math.random() * 9, c: COL[Math.random() * 5 | 0], f: Math.random() * 3 | 0, g: Math.random() * 6, w: (Math.random() - .5) * .3, t: vida }); }
function anima() {
  const c = $("fx"), x = c.getContext("2d"), z = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight; let antes = 0;
  c.width = W * z; c.height = H * z; corre = true;
  requestAnimationFrame(function f(ahora) {
    const d = antes ? Math.min((ahora - antes) / 16.700, 3) : 1; antes = ahora;
    x.setTransform(z, 0, 0, z, 0, 0); x.clearRect(0, 0, W, H); P = P.filter(p => (p.t -= d) > 0 && p.y < H + 40);
    for (const p of P) { p.vx *= .985 ** d; p.vy = p.vy * .985 ** d + .3 * d; p.x += p.vx * d; p.y += p.vy * d; p.g += p.w * d;
      x.save(); x.translate(p.x, p.y); x.rotate(p.g); x.globalAlpha = Math.min(1, p.t / 20); x.fillStyle = p.c;
      if (p.f === 0) { x.beginPath(); x.arc(0, 0, p.s / 2, 0, 7); x.fill(); } else if (p.f === 1) { x.scale(1, Math.cos(p.g * 3)); x.fillRect(-p.s / 2, -p.s * .8, p.s, p.s * 1.600); } else { x.scale(1, Math.cos(p.g * 2)); x.fillRect(-p.s, -2.500, p.s * 2, 5); }
      x.restore(); }
    if (P.length) requestAnimationFrame(f); else { corre = false; x.clearRect(0, 0, W, H); }
  });
}
const lanza = () => { if (!corre && P.length) anima(); };
function gota(el, n = 14) { if (calm || !el) return; const b = el.getBoundingClientRect(); for (let i = 0; i < n; i++) pieza(b.left + b.width / 2, b.top + b.height / 2, Math.random() * 6.300, 4 + Math.random() * 7, 45); lanza(); }
let turno = 0;
function confeti(grande) {
  if (calm) return; const yo = ++turno, tira = k => { if (yo !== turno || ov.hidden) return; const H = innerHeight, W = innerWidth, f = Math.sqrt(H) * .82;
    for (let i = 0; i < 45; i++) { pieza(-10, H * .82, -1.150 + (Math.random() - .5) * .6, f * (.55 + Math.random() * .55), 200); pieza(W + 10, H * .82, -1.990 + (Math.random() - .5) * .6, f * (.55 + Math.random() * .55), 200); } lanza(); };
  tira(); if (grande) [650, 1300].forEach(t => setTimeout(tira, t));
}
/* los puntos suben contando */
function cuenta(el, p) { if (!el) return; const pon = n => el.textContent = `+${n} XP`; if (calm) return pon(p); let k = 0; pon(0); const t = setInterval(() => { if (!el.isConnected) return clearInterval(t); pon(Math.round(p * Math.min(1, ++k / 18))); if (k % 3 === 0) beep([500 + k * 28], .04, "sine"); if (k >= 18) clearInterval(t); }, 45); }
const heroe = () => `<div class="hero"><i class="disc"></i>${avatar(D.av)}</div>`;
/* avance para el profesor: puntos, códigos, juegos y palabras que costaron. Nunca el nombre ni los textos. */
const resumen = () => ({ xp: D.xp, av: D.av, got: D.got.slice(0, 16), done: Object.keys(D.done), when: D.when, hard: D.hard, pay: D.pay, buy: D.buy });
const manda = d => fetch(SYNC, { method: "POST", body: JSON.stringify({ k: d.k, d: d.d }), keepalive: true });
let espera = 0;
function envia(ya) { if (!SYNC || !D.k || VER) return; D.pend = 1; save(); clearTimeout(espera); espera = setTimeout(async () => { const antes = JSON.stringify(resumen()); try { const r = await manda({ k: D.k, d: resumen() }); if (r.ok && antes === JSON.stringify(resumen())) { D.pend = 0; save(); } } catch (e) {} }, ya ? 0 : 1500); }
const pendiente = () => { if (D.pend) envia(true); };
addEventListener("online", pendiente); document.addEventListener("visibilitychange", pendiente);
const falla = w => { w = w.toLowerCase().replace(/[^a-z' ]/g, "").trim().slice(0, 30); if (w) { D.hard[w] = Math.min(999, (D.hard[w] || 0) + 1); save(); } };
/* une este celular con la página de Mor y recupera lo guardado */
async function conecta(c) {
  const r = await manda({ k: c, d: null }); if (r.status === 403) return false; if (!r.ok) throw Error(r.status);
  const s = (await r.json()).saved; D.k = c;
  if (s) { D.xp = Math.max(D.xp, s.xp); if (!D.name) D.av = s.av; D.got = [...new Set([...D.got, ...s.got])]; s.done.forEach(k => D.done[k] = 1); D.when = { ...s.when, ...D.when }; for (const w in s.hard) D.hard[w] = Math.max(D.hard[w] || 0, s.hard[w]);
    D.pay = { ...s.pay, ...D.pay }; D.buy = [...D.buy, ...(s.buy || []).filter(x => !D.buy.some(y => y.t === x.t))].sort((a, b) => a.t - b.t); }
  save(); draw(); envia(true); return true;
}
function gana(k, pts) { const nuevo = !D.done[k], p = nuevo ? pts : 5, l = lvl(); D.done[k] = 1; D.when[k] = Date.now(); D.xp += p; save(); draw(); envia(); return { p, sube: lvl() > l }; }

/* Mor Dollars: se ganan en clase (llegan con el código de la clase) y se gastan en la tienda. Los puntos XP son de los juegos y solo suben de nivel. */
const PREMIOS = [[10, "Choose the game", I.boss], [20, "Choose the song", I.ear], [30, "A class with no homework", I.film]], PAGO = ["Voice mission", "Entry challenge", "Homework", "Class game"];
const suma = p => [...p].reduce((a, x) => a + +x, 0), saldo = () => Object.values(D.pay).reduce((a, p) => a + suma(p), 0) - D.buy.reduce((a, x) => a + x.p, 0);
function tienda() {
  const b = saldo(), nx = PREMIOS.find(p => p[0] > b), cl = Object.keys(D.pay).sort();
  hoja("Mor Shop", "Win Mor Dollars in class. Spend them here.", `<div class="cash"><span>${ico(I.coin)}</span><b>${b}</b><small>Mor Dollars</small></div>${nx ? `<div class="xp"><i style="width:${b / nx[0] * 100}%"></i></div><p class="mu">${nx[0] - b} more to get “${nx[1]}”</p>` : ""}<div class="ac sho">${PREMIOS.map(([p, t, i], k) => `<button data-k="${k}" ${b < p ? "disabled" : ""}><span class="ic ${["c", "", "l"][k]}">${ico(b < p ? I.lock : i)}</span><span><b>${t}</b><small>${p} Mor Dollars</small></span></button>`).join("")}</div>
  <details class="tip"${cl.length ? "" : " open"}><summary>How to win: up to 10 every class</summary><div class="lk"><span>Voice mission</span><span><b>3</b></span><span>Entry challenge</span><span>up to <b>3</b></span><span>Homework</span><span><b>1</b></span><span>Class game</span><span><b>3</b> if you win, <b>1</b> if you play</span></div></details>${cl.length ? `<details class="tip"><summary>My history</summary><div class="lk">${cl.map(n => `<span>Class ${n}</span><span><b>+${suma(D.pay[n])}</b></span>`).join("")}${D.buy.map(x => `<span>${PREMIOS.find(p => p[0] === x.p)[1]}</span><span><b>-${x.p}</b></span>`).join("")}</div></details>` : ""}`); salir();
  ov.querySelector(".sho").onclick = e => { const c = e.target.closest("[data-k]"); if (!c) return; const [p, t] = PREMIOS[c.dataset.k];
    hoja(t, `Use ${p} of your ${b} Mor Dollars?`, `<div class="op"><button class="btn y big">Yes, I want it</button><button class="btn w big">Not now</button></div>`); salir(tienda);
    const [si, no] = ov.querySelectorAll(".btn"); no.onclick = tienda; si.onclick = () => { if (saldo() < p) return tienda(); D.buy.push({ p, t: Date.now() }); save(); draw(); envia(); win();
      juego(`<div class="end">${heroe()}<h2>${t}!</h2><p>It's yours. Tell Mor in your next class.</p><div class="gain">${saldo()} left</div><button class="btn y big">Continue</button></div>`); ov.querySelector(".btn").onclick = cerrar; confeti(true); }; };
}

/* mapa */
let recien = false;
const PX = [50, 76, 62, 30, 24, 50, 76, 50], ST = 190;
function draw() {
  $("me").innerHTML = avatar(D.av); $("hn").textContent = D.name || "Tap to add your name";
  const l = lvl(), a = LV[l][0], b = LV[l + 1] ? LV[l + 1][0] : a;
  $("xb").style.width = (b > a ? (D.xp - a) / (b - a) * 100 : 100) + "%";
  $("lv").textContent = `${LV[l][1]} · ${D.xp}${b > a ? "/" + b : ""} XP`;
  $("wal").innerHTML = ico(I.coin) + `<b>${saldo()}</b>`; $("wal").setAttribute("aria-label", `Mor Shop: ${saldo()} Mor Dollars`);
  $("snd").innerHTML = ico(D.mute ? I.mute : I.ear); $("snd").setAttribute("aria-label", D.mute ? "Turn sound on" : "Turn sound off");
  const m = $("map"), nx = next(), y = i => 70 + i * ST;
  m.style.height = y(8) + 60 + "px";
  let way = `M50 ${y(0)}`; for (let i = 1; i < 8; i++) way += ` C${PX[i - 1]} ${y(i) - 60} ${PX[i]} ${y(i - 1) + 60} ${PX[i]} ${y(i)}`;
  let s = `<svg class="way" viewBox="0 0 100 ${y(8) + 60}" preserveAspectRatio="none"><path d="${way}" transform="translate(0 42)" fill="none" stroke="#d9d0f3" stroke-width="14" stroke-linecap="round" stroke-dasharray="1 26" vector-effect="non-scaling-stroke"/></svg>`;
  N.forEach((n, i) => {
    const S = SELLOS[i], c = cls(n), on = has("s" + n), abierto = (on || n <= nx) && c.words, now = n === nx;
    const pips = c.words && (on || now) ? `<span class="pips">${["m", "l", "b", "e"].map(k => `<i class="${D.done[k + n] ? "on" : ""}"></i>`).join("")}</span>` : "";
    s += `<button class="nd ${on || abierto ? "" : "off"} ${now ? "now" : ""} ${PX[i] < 40 ? "iz" : ""} ${now && recien ? "abre" : ""}" data-n="${n}" style="left:${PX[i]}%;top:${y(i)}px">${now ? `<span class="tag">${c.words ? "Play!" : "Next"}</span>` : ""}<span class="bl">${on || abierto ? ico(S[3]) : ico(I.lock)}${on ? `<span class="st">${SELLO(n, "m" + n)}</span>` : ""}</span>${now ? `<span class="yo">${avatar(D.av)}</span>` : ""}<span class="cap">Class ${n}<small>${c.t}</small></span>${pips}</button>`;
  });
  m.innerHTML = s; recien = false;
}
const ov = $("ov");
let fin = null, volver = null;
function abrir(h, c = "") { turno++; P = []; ov.className = c; ov.innerHTML = h; ov.hidden = false; ov.scrollTop = 0; document.body.style.overflow = "hidden"; const b = ov.querySelector("button,input"); if (b) b.focus({ preventScroll: true }); }
function cerrar() { turno++; P = []; clearInterval(fin); if (voz) speechSynthesis.cancel(); ov.hidden = true; ov.innerHTML = ""; document.body.style.overflow = ""; if (volver) volver.focus({ preventScroll: true }); }
const salir = f => ov.querySelectorAll(".x").forEach(b => b.onclick = f || cerrar);
const hoja = (t, p, b) => abrir(`<div class="sh" role="dialog" aria-modal="true" aria-label="${t}"><div class="hd"><div><h2>${t}</h2>${p ? `<p>${p}</p>` : ""}</div><button class="x" aria-label="Close">✕</button></div>${b}</div>`);
ov.onclick = e => { if (e.target === ov && !ov.classList.contains("full")) cerrar(); };
addEventListener("keydown", e => { if (e.key === "Escape" && !ov.hidden) cerrar(); });

/* hoja de un nivel */
function nivel(n) {
  const c = cls(n), nx = next();
  if (!c.words) return hoja(c.t, `Class ${n}`, `<p>Mor is building this level. It opens before class ${n}.</p>`), salir();
  if (n > nx) return hoja("Locked level", `Class ${n} · ${c.t}`, `<p>Get the stamp of class ${n - 1} to open it. Mor gives you the code at the end of the class.</p>`), salir();
  const ok = k => !!D.done[k + n], drama = ok("m") && ok("b");
  const bt = (k, i, col, t, s, off) => `<button data-a="${k}" ${off ? "disabled" : ""}><span class="ic ${col}">${ico(off ? I.lock : i)}</span><span><b>${t}</b><small>${s}</small></span>${ok(k) ? `<span class="ok" role="img" aria-label="Done">${ico(I.ok)}</span>` : ""}</button>`;
  hoja(c.t, `Class ${n}`, `<div class="ac">${bt("m", I.pair, "l", "Word match", "Find the pairs · 20 XP")}${voz ? bt("l", I.ear, "", "Good ears", "Listen and choose · 20 XP") : ""}${bt("b", I.boss, "c", "Boss fight", "3 hearts. Don't lose them! · 30 XP")}${bt("e", I.film, "", `Episode ${n}: ${c.drama.t}`, drama ? "Mini drama · you choose the ending" : "Finish Word match and Boss fight to open", !drama)}${c.mission ? bt("v", I.mic, "l", "Voice mission", "Win 3 Mor Dollars · 20 XP") : ""}</div>${c.look ? `<details class="tip"><summary>Help: look at the pattern</summary><div class="lk">${c.look.map(l => `<span>${l[0]}</span><span>${l[1]}</span>`).join("")}</div></details>` : ""}${c.song ? `<p style="margin-top:10px">Song of the class: <b>${c.song[0]}</b>, ${c.song[1]}</p>` : ""}`);
  salir(); ov.querySelector(".ac").onclick = e => { const b = e.target.closest("[data-a]"); if (b) ({ m: parejas, l: oido, b: jefe, e: drama_, v: mision })[b.dataset.a](n); };
}
const juego = (h, c = "") => { abrir(`<div class="gm">${h}</div>`, "full " + c); };
const barra = x => `<div class="gt"><button class="x" aria-label="Exit">✕</button><div class="xp"><i style="width:0"></i></div>${x || ""}</div>`;
const pon = p => { const b = ov.querySelector(".gt .xp i"); if (b) b.style.width = p * 100 + "%"; };
function premio(n, k, pts, t, p) {
  const r = gana(k + n, pts); win();
  juego(`<div class="end">${heroe()}<h2>${t}</h2><p>${p}</p><div class="gain">+${r.p} XP</div>${r.sube ? `<div class="sube">Level up! You are ${LV[lvl()][1]}</div>` : ""}<button class="btn y big">Continue</button></div>`);
  ov.querySelector(".btn").onclick = () => nivel(n); cuenta(ov.querySelector(".gain"), r.p); confeti(r.sube);
}
/* 1. parejas */
function parejas(n) {
  const w = mix(cls(n).words); let r = 0, sel = null, ok = 0, err = 0;
  juego(barra() + `<h2>Word match</h2><p>Tap the English word and its pair.</p><div class="mt"></div><div class="fb" role="status"></div>`); salir(() => nivel(n));
  const mt = ov.querySelector(".mt"), fb = ov.querySelector(".fb");
  const ronda = () => { ok = 0; sel = null; const g = w.slice(r * 4, r * 4 + 4), a = mix(g), b = mix(g); mt.innerHTML = a.map((x, i) => `<button class="cd" data-w="${w.indexOf(x)}" data-l="en">${x[0]}</button><button class="cd" data-w="${w.indexOf(b[i])}" data-l="es">${b[i][1]}</button>`).join(""); };
  mt.onclick = e => {
    const c = e.target.closest(".cd"); if (!c || c.disabled || c === sel) return;
    if (c.dataset.l === "en") say(c.textContent);
    if (!sel || sel.dataset.l === c.dataset.l) { if (sel) sel.classList.remove("sel"); sel = c; c.classList.add("sel"); return; }
    const p = sel; sel = null; p.classList.remove("sel");
    if (p.dataset.w === c.dataset.w) { good(); ok++; gota(p, 9); gota(c, 9); [p, c].forEach(x => { x.classList.add("ok"); x.disabled = true; }); fb.textContent = ["Nice!", "Great!", "Perfect!", "You're on fire!"][ok - 1]; pon((r * 4 + ok) / w.length); if (ok === 4) setTimeout(() => { if (!mt.isConnected) return; if (++r * 4 < w.length) { fb.textContent = "Round " + (r + 1); ronda(); } else premio(n, "m", 20, "All pairs found!", err ? "Play again and try with no mistakes." : "No mistakes. Amazing!"); }, 550); }
    else { bad(); err++; falla(w[(p.dataset.l === "en" ? p : c).dataset.w][0]); fb.textContent = "Not a pair. Try again."; [p, c].forEach(x => { x.classList.add("bad"); setTimeout(() => x.classList.remove("bad"), 420); }); }
  };
  ronda();
}
/* 2. oído */
function oido(n) {
  const W = cls(n).words, q = mix(W).slice(0, 6); let i = 0;
  juego(barra() + `<h2>Good ears</h2><p>Listen. What does it mean?</p><div class="qq"><button class="spk" aria-label="Listen again">${ico(I.ear)}</button><div class="op mt" style="margin:0"></div></div><div class="fb" role="status"></div>`); salir(() => nivel(n));
  const op = ov.querySelector(".op"), fb = ov.querySelector(".fb");
  const pide = () => { const w = q[i]; op.innerHTML = mix([w, ...mix(W.filter(x => x !== w)).slice(0, 3)]).map(x => `<button class="cd" data-k="${x === w ? 1 : 0}">${x[1]}</button>`).join(""); say(w[0]); };
  ov.querySelector(".spk").onclick = () => say(q[i][0]);
  op.onclick = e => { const c = e.target.closest(".cd"); if (!c || op.dataset.w) return; if (c.dataset.k === "0") { bad(); falla(q[i][0]); c.classList.add("bad"); c.disabled = true; fb.textContent = "Listen again."; say(q[i][0]); return; }
    good(); gota(c); c.classList.add("ok"); fb.textContent = q[i][0]; op.dataset.w = 1; pon((i + 1) / q.length); setTimeout(() => { if (!op.isConnected) return; delete op.dataset.w; fb.textContent = ""; if (++i < q.length) pide(); else premio(n, "l", 20, "Super ears!", "You understand English with no text."); }, 800); };
  pide();
}
/* 3. jefe */
function jefe(n) {
  const c = cls(n), v = mix(c.words).slice(0, 3).map(w => { const o = mix([w, ...mix(c.words.filter(x => x !== w)).slice(0, 2)]); return [`“${w[1]}” in English`, o.map(x => x[0]), o.indexOf(w)]; });
  const Q = mix([...c.quiz, ...v]); let i = 0, hp = 3;
  juego(barra('<div class="hp"></div>') + `<h2>Boss fight</h2><p>Answer to attack. A mistake costs one heart.</p><div class="duel"><div class="a">${avatar(D.av)}</div><div class="b">${jefeImg(0)}</div></div><div class="qq"><div class="s"></div><div class="op"></div></div><div class="fb" role="status"></div>`); salir(() => nivel(n));
  const op = ov.querySelector(".op"), fb = ov.querySelector(".fb"), H = ov.querySelector(".hp");
  const yo = ov.querySelector(".duel .a"), el = ov.querySelector(".duel .b"), mov = (e, k) => { e.className = e.className[0]; void e.offsetWidth; e.classList.add(k); };
  const cara = i => { const m = el.firstElementChild; m.src = `boss-${i}.webp`; m.alt = BOSS[i]; }; new Image().src = "boss-1.webp"; new Image().src = "boss-2.webp";
  const vida = () => { H.setAttribute("aria-label", hp + " hearts"); H.innerHTML = [0, 1, 2].map(k => `<svg viewBox="0 0 24 24" fill="${k < hp ? "#ff6a4d" : "none"}" stroke="#ff6a4d" stroke-width="2">${I.heart}</svg>`).join(""); };
  const pide = () => { cara(0); ov.querySelector(".s").textContent = Q[i][0]; op.innerHTML = Q[i][1].map((o, j) => `<button class="cd" data-j="${j}">${o}</button>`).join(""); };
  op.onclick = e => { const b = e.target.closest(".cd"); if (!b || op.dataset.w) return; const si = +b.dataset.j === Q[i][2]; op.dataset.w = 1;
    b.classList.add(si ? "ok" : "bad"); if (si) { good(); mov(yo, "atk2"); cara(2); mov(el, i + 1 < Q.length ? "hit" : "ko"); gota(el, 18); fb.textContent = ["Hit!", "Boom!", "Critical hit!"][i % 3]; } else { bad(); falla(Q[i][1][Q[i][2]]); hp--; vida(); cara(1); mov(el, "atk"); mov(yo, "hit"); H.children[hp].classList.add("rota"); op.children[Q[i][2]].classList.add("ok"); fb.textContent = "The answer is “" + Q[i][1][Q[i][2]] + "”."; }
    pon((i + 1) / Q.length);
    setTimeout(() => { if (!op.isConnected) return; delete op.dataset.w; fb.textContent = "";
      if (!hp) { juego(`<div class="end"><div style="width:230px">${jefeImg(1)}</div><h2>The boss wins… today</h2><p>You got ${i - 2} right. Try again!</p><button class="btn y big" id="r1">Try again</button><button class="btn w big" id="r2">Practise the words first</button></div>`); $("r1").onclick = () => jefe(n); $("r2").onclick = () => parejas(n); return; }
      if (++i < Q.length) pide(); else premio(n, "b", 30, "Boss defeated!", hp === 3 ? "And you have all your hearts!" : "You finished with " + hp + (hp > 1 ? " hearts." : " heart.")); }, si ? (i + 1 < Q.length ? 750 : 950) : 1900); };
  vida(); pide();
}
/* 4. mini drama */
function drama_(n) {
  const d = cls(n).drama; let i = 0;
  juego(`<div class="gt"><button class="x" aria-label="Exit">✕</button><span class="ep">Episode ${n}</span></div><h2>${d.t}</h2><div class="ch" aria-live="polite"></div><div class="ft"><button class="btn y big">Next</button></div>`, "dr"); salir(() => nivel(n));
  const ch = ov.querySelector(".ch"), ft = ov.querySelector(".ft"), der = d.l.find(x => x[0])[0];
  const linea = ([q, t]) => { ch.insertAdjacentHTML("beforeend", `<div class="bb ${q ? (q === der ? "" : "r") : "n"}">${q ? `<small>${q}</small>` : ""}${t}</div>`); beep([q ? 420 : 200], .05, "sine"); ov.scrollTop = ov.scrollHeight; };
  const sigue = () => { if (i < d.l.length) { linea(d.l[i++]); if (i === d.l.length) elige(); } };
  const elige = () => { ft.innerHTML = `<p style="font:600 20px Fredoka,sans-serif;margin-bottom:12px">${d.q}</p><div class="op">${d.o.map((o, j) => `<button class="btn ${j ? "w" : "y"}" data-j="${j}">${o[0]}</button>`).join("")}</div>`; ov.scrollTop = ov.scrollHeight;
    ft.querySelector(".op").onclick = e => { const b = e.target.closest("[data-j]"); if (!b) return; const L = d.o[b.dataset.j][1]; linea(L[0]); ft.innerHTML = ""; setTimeout(() => { if (!ch.isConnected) return; linea(L[1]); ft.innerHTML = `<p class="ep" style="text-align:center;margin-bottom:12px">To be continued in class ${n + 1}…</p><button class="btn y big">Finish</button>`; ov.scrollTop = ov.scrollHeight; ft.querySelector(".btn").onclick = () => { gana("e" + n, 10); nivel(n); }; }, 900); }; };
  ft.querySelector(".btn").onclick = sigue; sigue();
}
/* 5. misión de voz: arma su texto, lo ensaya y lo graba en WhatsApp */
const gen = (f, g) => g ? f.replace("His / Her", g === "m" ? "His" : "Her").replace("He / She", g === "m" ? "He" : "She") : f;
function mision(n) {
  const c = cls(n), g = D.mis[n] || [], sx = c.frame.some(f => f.includes(" / "));
  hoja("Voice mission", c.mission, `${sx ? `<div class="sg" role="group" aria-label="Who is it?">${[["m", "He · a man"], ["f", "She · a woman"]].map(o => `<button data-g="${o[0]}" aria-pressed="${g[9] === o[0]}">${o[1]}</button>`).join("")}</div>` : ""}<div class="fl">${c.frame.map((f, i) => `<label><span>${gen(f, g[9]).replace("______.", "…")}</span><input data-i="${i}" maxlength="50" autocomplete="off" placeholder="Your words" value="${esc(g[i] || "")}"></label>`).join("")}</div><p class="er" role="status"></p><button class="btn y big">Practise my text</button>`);
  salir(() => nivel(n));
  ov.querySelector(".fl").oninput = () => { const s = (D.mis[n] || [])[9]; D.mis[n] = [...ov.querySelectorAll(".fl input")].map(x => x.value.trim()); if (s) D.mis[n][9] = s; save(); };
  if (sx) ov.querySelector(".sg").onclick = e => { const b = e.target.closest("button"); if (!b) return; D.mis[n] = D.mis[n] || []; D.mis[n][9] = b.dataset.g; save(); ov.querySelectorAll(".sg button").forEach(x => x.setAttribute("aria-pressed", x === b)); ov.querySelectorAll(".fl span").forEach((x, i) => x.textContent = gen(c.frame[i], b.dataset.g).replace("______.", "…")); };
  ov.querySelector(".btn").onclick = () => { const t = D.mis[n] || []; if (sx && !t[9]) { ov.querySelector(".er").textContent = "Choose he or she first."; return; } if (c.frame.some((_, i) => !t[i])) { ov.querySelector(".er").textContent = "Complete all the sentences first."; return; } ensaya(n, c.frame.map((f, i) => gen(f, t[9]).replace("______", t[i].replace(/\.+$/, "")))); };
}
function ensaya(n, L) {
  hoja("Your 20 seconds", "Read it aloud. Then record it.", `<div class="say">${L.map(esc).join("<br>")}</div><div class="clk" role="timer">20</div><div class="op"><button class="btn w big" id="t1">Start the timer</button><button class="btn y big" id="t2">I sent my voice note!</button></div><p style="margin-top:16px;color:var(--mu)">Open the WhatsApp group, hold the microphone and read your text. Mistakes are OK!</p>`);
  salir(() => { clearInterval(fin); mision(n); });
  $("t1").onclick = () => { clearInterval(fin); let s = 20; const k = ov.querySelector(".clk"); k.textContent = s; fin = setInterval(() => { k.textContent = --s; if (s <= 0) { clearInterval(fin); k.textContent = "Time!"; win(); } }, 1000); };
  $("t2").onclick = () => { clearInterval(fin); premio(n, "v", 20, "Mission sent!", "You get 3 Mor Dollars with your class code."); };
}
/* códigos */
const huella = t => { let x = 2166136261; for (const c of new TextEncoder().encode(t)) x = Math.imul(x ^ c, 16777619) >>> 0; return x; };
function codigo() {
  hoja("Secret code", "Mor gives you a code at the end of the class. Write the word and the numbers.", `<form><input class="in" aria-label="Code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE"><p class="er" role="status"></p><button class="btn y big">Unlock</button></form>`); salir();
  const f = ov.querySelector("form"), i = f.querySelector("input"), er = f.querySelector(".er"); i.focus();
  f.onsubmit = e => { e.preventDefault(); const c = i.value.toUpperCase().replace(/[^A-Z]/g, ""), g = i.value.replace(/\D/g, ""); let k = null;
    for (const a of ["s", "t"]) for (const n of N) if (HUELLAS[huella("mor" + a + n + c)] === a + n) k = a + n;
    /* código de clase: palabra del sello + 4 números de Mor Dollars + 1 de control (los arma puntos.js en la página del profesor) */
    if (k && g) { const n = k[1], p = g.slice(0, 4); if (k[0] !== "s" || n < 2 || !/^[03][0-3][01][013]\d$/.test(g) || huella("pay" + n + p) % 10 !== +g[4]) { bad(); er.textContent = "The word is right. Check the numbers."; return; } if (!has(k) || D.pay[n] !== p) return clase(+n, p); }
    if (!c) er.textContent = "Write your code first."; else if (!k && SYNC && !VER && c.length >= 12) {
      er.textContent = "Connecting…"; conecta(c).then(ok => { if (!er.isConnected) return; if (!ok) { bad(); er.textContent = "That code doesn't work. Check the letters."; return; } win();
        juego(`<div class="end">${heroe()}<h2>Connected!</h2><p>Mor can see your points, stamps and games. Not your name or your texts.</p><button class="btn y big">Continue</button></div>`); ov.querySelector(".btn").onclick = () => { cerrar(); aNivel(); }; confeti();
      }).catch(() => { if (er.isConnected) er.textContent = "No internet. Try again in a moment."; });
    } else if (!k) { bad(); er.textContent = "That code doesn't work. Check the letters."; } else if (has(k)) er.textContent = "You already have this one."; else {
      const l = lvl(), s = k[0] === "s", n = +k[1]; D.got.push(k); D.when[k] = Date.now(); D.xp += s ? 50 : 30; save(); draw(); envia(); win(); const todo = s && N.every(j => has("s" + j));
      juego(`<div class="end"><div class="hero sv">${s ? SELLO(todo ? 9 : n, "p") : '<svg viewBox="0 0 24 24" fill="#ffd23f"><path d="M12 2l2.900 6.600 7.100.6-5.400 4.700 1.600 7-6.200-3.700-6.200 3.700 1.600-7L2 9.200l7.100-.6z"/></svg>'}</div><h2>${todo ? "Mission complete!" : s ? `Class ${n} stamped!` : "Homework star!"}</h2><p>${todo ? "You have all 8 stamps." : s ? (n < 8 ? `Level ${n + 1} is open.` : "Great work!") : `Thanks for your homework of class ${n}.`}</p><div class="gain">+${s ? 50 : 30} XP</div>${lvl() > l ? `<div class="sube">Level up! You are ${LV[lvl()][1]}</div>` : ""}<button class="btn y big">Continue</button></div>`);
      ov.querySelector(".btn").onclick = () => { recien = s; draw(); cerrar(); aNivel(); }; ov.querySelector(".gm").classList.add("temb"); cuenta(ov.querySelector(".gain"), s ? 50 : 30); setTimeout(() => confeti(s), calm ? 0 : 500); } };
}
/* sello, estrella de la tarea anterior y Mor Dollars, todo con un solo código */
function clase(n, p) {
  const l = lvl(), antes = saldo(); let x = 0; const da = (k, v) => { if (!has(k)) { D.got.push(k); D.when[k] = Date.now(); D.xp += v; x += v; } };
  const nuevo = !has("s" + n); da("s" + n, 50); if (p[2] === "1") da("t" + (n - 1), 30); D.pay[n] = p; save(); draw(); envia(); win(); const todo = N.every(j => has("s" + j));
  juego(`<div class="end"><div class="hero sv">${SELLO(todo ? 9 : n, "p")}</div><h2>${todo ? "Mission complete!" : `Class ${n} stamped!`}</h2><div class="pay">${[...p].map((v, i) => `<span class="${v > 0 ? "si" : ""}">${PAGO[i]}<b>+${v}</b></span>`).join("")}</div><div class="gain">${saldo()} Mor Dollars</div><p>${[x ? `+${x} XP` : "", p[2] === "1" ? "homework star" : "", nuevo && n < 8 ? `level ${n + 1} is open` : ""].filter(Boolean).join(" · ")}</p>${lvl() > l ? `<div class="sube">Level up! You are ${LV[lvl()][1]}</div>` : ""}<button class="btn y big">Continue</button></div>`);
  ov.querySelector(".btn").onclick = () => { recien = nuevo; draw(); cerrar(); aNivel(); }; ov.querySelector(".gm").classList.add("temb"); const g = ov.querySelector(".gain"), z = saldo(); if (!calm && z > antes) { let i = antes; g.textContent = `${i} Mor Dollars`; const t = setInterval(() => { if (!g.isConnected) return clearInterval(t); g.textContent = `${++i} Mor Dollars`; beep([600 + i * 20], .05, "sine"); if (i >= z) clearInterval(t); }, 110); } setTimeout(() => confeti(true), calm ? 0 : 500);
}
/* jugador */
function jugador() {
  hoja("Your player", "Choose your name and your character.", `<input class="in nm" maxlength="16" aria-label="Your name" autocomplete="off" placeholder="Your name" value="${esc(D.name)}"><div class="avs">${AV.map((a, i) => `<button class="av" data-i="${i}" aria-pressed="${i === D.av}">${avatar(i)}</button>`).join("")}</div><button class="btn y big">Ready!</button>`); salir();
  ov.querySelector(".nm").oninput = e => { D.name = e.target.value.trim(); save(); draw(); };
  ov.querySelector(".avs").onclick = e => { const b = e.target.closest(".av"); if (!b) return; D.av = +b.dataset.i; save(); draw(); beep([600], .06); ov.querySelectorAll(".av").forEach(x => x.setAttribute("aria-pressed", x === b)); };
  ov.querySelector(".btn").onclick = () => { cerrar(); aNivel(); };
}
/* tarjeta para compartir */
const img = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
async function tarjeta() {
  const s = N.filter(n => has("s" + n)).length, t = N.filter(n => has("t" + n)).length, w = N.reduce((a, n) => a + (D.done["m" + n] ? cls(n).words.length : 0), 0);
  hoja("My passport", "Show it to your family.", `<img id="shImg" alt="${s} of 8 stamps, ${t} homework stars and ${w} words learned" width="1080" height="1350"><button class="btn y big" disabled>Share it</button>`); salir();
  try {
    const [T, L, A] = await Promise.all([img("sellos.png"), img("logo-blanco.svg"), img(`pj-${AV[D.av] ? D.av : 0}.webp`), document.fonts.load("600 40px Fredoka"), document.fonts.load("800 30px Nunito")]);
    const c = document.createElement("canvas"); c.width = 1080; c.height = 1350; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 1350); g.addColorStop(0, "#5a2be0"); g.addColorStop(1, "#4119ad"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
    const F = (z, r = 600) => `${r} ${z}px Fredoka,sans-serif`, tx = (q, X, Y, f, k, al = "left", m) => { x.font = f; x.fillStyle = k; x.textAlign = al; x.fillText(q, X, Y, m); };
    const caja = (X, Y, w, h, r, k) => { x.fillStyle = k; x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.fill(); };
    caja(60, 60, 220, 220, 48, "#b6f03c"); x.drawImage(A, 68, 72, 208, 208);
    tx("ENGLISH PASSPORT", 316, 116, F(36), "#b6f03c"); tx(D.name || "Player 1", 316, 196, F(76), "#fff", "left", 700); tx(`${LV[lvl()][1]} · ${D.xp} XP · ${saldo()} Mor Dollars`, 316, 254, F(38), "#e0d6ff", "left", 700);
    N.forEach((n, i) => { const X = 60 + i % 4 * 245, Y = 340 + (i / 4 | 0) * 250; if (has("s" + n)) x.drawImage(T, i * 360, 0, 360, 360, X, Y, 225, 225); else { x.setLineDash([16, 13]); x.lineWidth = 6; x.strokeStyle = "#b9a3f5"; x.beginPath(); x.arc(X + 112, Y + 112, 104, 0, 7); x.stroke(); x.setLineDash([]); tx(n, X + 112, Y + 136, F(68), "#b9a3f5", "center"); } });
    [[s + "/8", "stamps"], [t, t === 1 ? "homework star" : "homework stars"], [w, "words learned"]].forEach(([a, b], i) => { const X = 60 + i * 326; caja(X, 880, 308, 200, 32, "#ffffff1f"); tx(a, X + 154, 980, F(88), "#b6f03c", "center"); tx(b, X + 154, 1044, F(34, 500), "#fff", "center", 290); });
    x.drawImage(L, 340, 1140, 400, 400 * L.height / L.width);
    const b = await new Promise(r => c.toBlob(r, "image/png")), f = new File([b], "my-english-passport.png", { type: "image/png" }), u = URL.createObjectURL(b);
    if (!$("shImg")) return; $("shImg").src = u; const bt = ov.querySelector(".btn"), pu = navigator.canShare && navigator.canShare({ files: [f] }); bt.disabled = false; bt.textContent = pu ? "Share it" : "Download it";
    bt.onclick = () => { if (pu) navigator.share({ files: [f] }).catch(() => {}); else { const a = document.createElement("a"); a.href = u; a.download = f.name; a.click(); } };
  } catch (e) { const p = ov.querySelector(".hd p"); if (p) p.textContent = "I can't make the picture now. Take a screenshot of your map."; }
}
const aNivel = () => { const b = document.querySelector(".nd.now"); if (b) b.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" }); };
const con = f => e => { volver = e.currentTarget; f(e); };
$("map").onclick = e => { const b = e.target.closest(".nd"); if (b) { volver = null; beep([500], .05); nivel(+b.dataset.n); } };
$("bCode").onclick = con(codigo); $("bShare").onclick = con(tarjeta); $("wal").onclick = con(tienda); $("me").onclick = con(jugador); $("hn").onclick = jugador;
$("snd").onclick = () => { D.mute = !D.mute; save(); draw(); good(); };
pendiente(); draw(); if (VER) { document.body.insertAdjacentHTML("beforeend", '<div class="demo">Teacher preview: nothing is saved</div>'); nivel(VER); } else if (!D.name) jugador(); else aNivel();
if ("serviceWorker" in navigator && !VER && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
