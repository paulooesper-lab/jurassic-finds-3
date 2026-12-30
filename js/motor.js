// Motor: tela, sprites, letras, controles, câmera e desenho da fase
"use strict";
const V = { W: 400, H: 224, cv: null, c: null, q: 0, escala: 1 };
const IM = {}; // imagens carregadas
const lim = (v, a, b) => v < a ? a : v > b ? b : v, sorte = (a, b) => a + Math.random() * (b - a), escolha = a => a[Math.random() * a.length | 0], aprox = (v, a, p) => v < a ? Math.min(a, v + p) : Math.max(a, v - p);
// tom: a fase inteira muda de paleta (noite, pôr do sol) sem precisar de outra arte
const TINGIDAS = {}; function tingida(nome, cor) { const id = nome + cor; if (TINGIDAS[id]) return TINGIDAS[id]; const i = IM[nome]; if (!i) return null; const [c, x] = novaTela(i.width, i.height); x.drawImage(i, 0, 0); x.globalCompositeOperation = "multiply"; x.fillStyle = cor; x.fillRect(0, 0, i.width, i.height); x.globalCompositeOperation = "destination-in"; x.drawImage(i, 0, 0); return TINGIDAS[id] = c; }
const IMT = n => V.tom ? tingida(n, V.tom) : IM[n];
const novaTela = (w, h) => { const c = document.createElement("canvas"); c.width = Math.max(1, w); c.height = Math.max(1, h); const x = c.getContext("2d", { willReadFrequently: false }); x.imageSmoothingEnabled = false; return [c, x]; };

// ---------------------------------------------------------------- carregar
function carregar(nome, src, n) { return new Promise(r => { const i = new Image(); i.onload = () => { IM[nome] = i; r(true); }; i.onerror = () => { if ((n || 0) < 4) return setTimeout(() => carregar(nome, src, (n || 0) + 1).then(r), 300 + (n || 0) * 500); console.warn("sem arte:", src); r(false); }; i.src = src; }); } // se a rede falhar, tenta de novo
async function carregarTudo(prog) {
  const L = []; const s = window.ARTE;
  for (const n in s.spr) L.push([n, n.startsWith("obj_") ? `img/cen/${n}.png` : `img/spr/${n}.png`]);
  for (const n in s.terra) L.push(["terra_" + n, `img/cen/terra_${n}.png`]);
  for (const n in s.cen) if (!SEM_USO.has(n)) L.push([n, /^(fundo|meio|cenario|raio|ceu|morro|marco|pano)/.test(n) ? `img/cen/${n}.png` : `img/tela/${n}.png`]);
  L.push(["retratos", "img/tela/retratos.png"]);
  let f = 0; await Promise.all(L.map(([n, a]) => carregar(n, a + "?v=" + (window.VERSAO || 1)).then(() => { f++; prog && prog(f / L.length); })));
}

// ---------------------------------------------------------------- letras 5x7 (maiúsculas + acentos)
const Letra = (() => {
  const F = "0000000000|00005F0000|0007000700|147F147F14|242A7F2A12|2313086462|3649562050|0008070300|001C224100|0041221C00|2A1C7F1C2A|08083E0808|0080703000|0808080808|0000606000|2010080402|3E5149453E|00427F4000|7249494946|2141494D33|1814127F10|2745454539|3C4A494931|4121110907|3649494936|464949291E|0000140000|0040340000|0008142241|1414141414|0041221408|0201590906|3E415D594E|7C1211127C|7F49494936|3E41414122|7F4141413E|7F49494941|7F09090901|3E41415173|7F0808087F|00417F4100|2040413F01|7F08142241|7F40404040|7F021C027F|7F0408107F|3E4141413E|7F09090906|3E4151215E|7F09192946|2649494932|03017F0103|3F4040403F|1F2040201F|3F4038403F|6314081463|0304780403|6159494D43".split("|");
  const AC = { "\u0301": [[3, -2], [2, -1]], "\u0300": [[1, -2], [2, -1]], "\u0302": [[2, -2], [1, -1], [3, -1]], "\u0303": [[1, -1], [2, -2], [3, -1], [4, -2]], "\u0327": [[2, 7], [3, 8]] };
  const cache = new Map();
  const COR = { branco: ["#ffffff", "#acacce"], ouro: ["#ffeea8", "#ffac34", "#ce7400"], azul: ["#cef0ff", "#74ace8"], verm: ["#ffce90", "#ff5734", "#ac1f1f"], verde: ["#eaffac", "#74ce57", "#349034"], cinza: ["#90909c", "#74747f"], preto: ["#000", "#000"] };
  function fazer(s, cor, grosso) {
    const cs = [...s.toUpperCase().normalize("NFD")], pt = []; let x = 1, av = grosso ? 8 : 6, base = 1;
    for (const ch of cs) {
      if (AC[ch]) { for (const [a, b] of AC[ch]) { pt.push([base + a, b]); if (grosso) pt.push([base + a + 1, b]); } continue; }
      if (ch.charCodeAt(0) >= 0x300 && ch.charCodeAt(0) < 0x370) continue;
      const g = F[ch.charCodeAt(0) - 32]; base = x; if (g) for (let i = 0; i < 5; i++) { const b = parseInt(g.substr(i * 2, 2), 16); for (let y = 0; y < 8; y++) if (b >> y & 1) { pt.push([x + i, y]); if (grosso) pt.push([x + i + 1, y]); } } x += av;
    }
    const [c, k] = novaTela(x + 1, 13), C = COR[cor] || COR.branco; k.fillStyle = "#000010";
    for (const [a, b] of pt) { k.fillRect(a - 1, b + 2, 3, 3); }
    for (const [a, b] of pt) { k.fillStyle = C[lim(Math.floor((b + 1) / 8 * C.length), 0, C.length - 1)]; k.fillRect(a, b + 3, 1, 1); }
    return c;
  }
  return {
    larg: (s, g) => [...s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")].length * (g ? 8 : 6) + 2,
    pôr(s, x, y, cor, g, alinha) { s = String(s); const id = s + "|" + cor + "|" + (g ? 1 : 0); let c = cache.get(id); if (!c) { if (cache.size > 400) cache.clear(); c = fazer(s, cor || "branco", g); cache.set(id, c); } if (alinha === "c") x -= c.width / 2; else if (alinha === "d") x -= c.width; V.c.drawImage(c, Math.round(x), Math.round(y) - 3); return c.width; },
    quebra(s, n) { const r = []; let l = ""; for (const p of s.split(" ")) { if ((l + " " + p).trim().length > n) { r.push(l); l = p; } else l = (l + " " + p).trim(); } if (l) r.push(l); return r; }
  };
})();
const txt = (s, x, y, cor, g, a) => Letra.pôr(T_(s), x, y, cor, g, a);

// ---------------------------------------------------------------- sprites
const tintas = {};
function sombra(nome) { const id = nome + "_s" + (V.tom || ""); if (tintas[id]) return tintas[id]; const i = IMT(nome); if (!i) return null; const [c, x] = novaTela(i.width, i.height); x.drawImage(i, 0, 0); x.globalCompositeOperation = "source-atop"; x.fillStyle = "rgba(2,8,28,.34)"; x.fillRect(0, 0, i.width, i.height); return tintas[id] = c; } // enfeites de trás mais escuros que o caminho
function tinta(nome, cor) { const id = nome + cor; if (tintas[id]) return tintas[id]; const i = IM[nome]; if (!i) return null; const [c, x] = novaTela(i.width, i.height); x.drawImage(i, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = cor; x.fillRect(0, 0, i.width, i.height); return tintas[id] = c; }
// x,y = pés. o: {tinta, alfa, giro, topo (y é o topo), esc}
function spr(nome, q, x, y, vira, o) {
  const A = window.ARTE.spr[nome], im = V.tinta ? tinta(nome, V.tinta) : V.sombra ? sombra(nome) : o && o.tinta ? tinta(nome, o.tinta) : IMT(nome); if (!A || !im) return; const f = A[q]; if (!f) return;
  const c = V.c; x = Math.round(x); y = Math.round(y); const oy = o && o.topo ? 0 : f[5];
  if (!vira && !(o && (o.giro || o.alfa != null || o.esc))) { c.drawImage(im, f[0], f[1], f[2], f[3], x - f[4], y - oy, f[2], f[3]); return; }
  c.save(); if (o && o.alfa != null) c.globalAlpha = o.alfa; c.translate(x, y);
  if (o && o.giro) { c.translate(0, -f[3] / 2); c.rotate(o.giro); c.translate(0, f[3] / 2); } if (o && o.esc) c.scale(o.esc, o.esc); if (vira) c.scale(-1, 1);
  c.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -oy, f[2], f[3]); c.restore();
}
// debaixo d'água: a mesma arte com filtro azul (mais forte no fundo), ondulando em faixas como nos jogos de 16 bits
const FILTRO = [null, "rgba(18,92,116,.42)", "rgba(12,62,84,.62)", "rgba(20,104,128,.24)", "rgba(14,72,94,.44)"]; // bicho grande, planta do fundo, peixe perto, peixe fundo
function submersa(nome, n) { const id = nome + "_a" + n; if (tintas[id]) return tintas[id]; const i = IM[nome]; if (!i) return null; const [c, x] = novaTela(i.width, i.height); x.drawImage(i, 0, 0); x.globalCompositeOperation = "source-atop"; x.fillStyle = FILTRO[n]; x.fillRect(0, 0, i.width, i.height); return tintas[id] = c; }
function sprAgua(nome, q, x, y, vira, n, branco) {
  const A = window.ARTE.spr[nome], im = branco ? tinta(nome, "#fff") : submersa(nome, n || 1); if (!A || !im || !A[q]) return; const f = A[q], c = V.c, F = 3; x = Math.round(x); y = Math.round(y) - f[5]; if (y > V.H || x < -f[2] - 8 || x > V.W + f[2] + 8) return;
  c.save(); c.translate(x, y); if (vira) c.scale(-1, 1); for (let k = 0; k < f[3] && y + k < V.H; k += F) { const h = Math.min(F, f[3] - k); c.drawImage(im, f[0], f[1] + k, f[2], h, -f[4] + Math.round(Math.sin((y + k) * .13 + J.t * .09) * 1.3), k, f[2], h); } c.restore();
}
const HALO = { cor: "#0c1020" };
function realce(e, cam) { V.tinta = HALO.cor; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) e.desenhar({ x: cam.x + a, y: cam.y + b }); V.tinta = null; e.desenhar(cam); } // contorno de 1 pixel para o jogador não sumir no cenário
const tam = (nome, q) => { const f = window.ARTE.spr[nome] && window.ARTE.spr[nome][q]; return f ? [f[2], f[3]] : [16, 16]; };
function caixa(x, y, w, h, cor, borda) { const c = V.c; c.fillStyle = cor || "#000820"; c.fillRect(x, y, w, h); c.fillStyle = borda || "#ce9034"; c.fillRect(x, y, w, 1); c.fillRect(x, y + h - 1, w, 1); c.fillRect(x, y, 1, h); c.fillRect(x + w - 1, y, 1, h); }
let XADREZ = {};
function xadrez(n, cor) { const id = n + cor; if (XADREZ[id]) return XADREZ[id]; const [c, x] = novaTela(4, 4), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; x.fillStyle = cor; for (let i = 0; i < 16; i++) if (B[i] < n) x.fillRect(i % 4, i >> 2, 1, 1); return XADREZ[id] = V.c.createPattern(c, "repeat"); }

// ---------------------------------------------------------------- controles
const Ctl = {
  k: { esq: 0, dir: 0, cima: 0, baixo: 0, a: 0, b: 0, c: 0, e: 0, st: 0 }, ant: {}, ap: {}, tec: {}, toque: {}, pulso: {}, pad: {}, mouse: { x: 0, y: 0, visto: 0, esq: 0, dir: 0, pe: 0, pd: 0, roda: 0 }, // pulso: toque tão rápido que começou e acabou entre dois quadros
  robo: null, ultimo: "tec",
  MAPA: { ArrowLeft: "esq", ArrowRight: "dir", ArrowUp: "cima", ArrowDown: "baixo", KeyA: "esq", KeyD: "dir", KeyW: "cima", KeyS: "baixo", KeyZ: "a", KeyX: "b", KeyC: "c", KeyJ: "a", KeyK: "b", KeyL: "c", KeyE: "e", KeyV: "e", Space: "c", Enter: "st", Escape: "st", KeyP: "st", ShiftLeft: "a", ShiftRight: "a" },
  iniciar() {
    addEventListener("keydown", e => { const k = this.MAPA[e.code]; if (e.ctrlKey || e.metaKey || e.altKey) return; if (k) { this.tec[e.code] = 1; if (!e.repeat) this.pulso[k] = 1; this.ultimo = "tec"; e.preventDefault(); Som.iniciar(); } });
    addEventListener("keyup", e => { delete this.tec[e.code]; }); addEventListener("blur", () => { this.tec = {}; this.toque = {}; });
  },
  ler() {
    const n = { esq: 0, dir: 0, cima: 0, baixo: 0, a: 0, b: 0, c: 0, e: 0, st: 0 };
    for (const t in this.tec) n[this.MAPA[t]] = 1; for (const t in this.toque) if (this.toque[t]) n[t] = 1; for (const t in this.pulso) n[t] = 1; this.pulso = {};
    let gp = null; if (!this.semPad) try { gp = navigator.getGamepads ? [...navigator.getGamepads()].find(p => p) : null; } catch (e) { this.semPad = 1; }
    if (gp) { const b = i => gp.buttons[i] && gp.buttons[i].pressed, x = gp.axes[0] || 0, y = gp.axes[1] || 0; if (b(14) || x < -.4) n.esq = 1; if (b(15) || x > .4) n.dir = 1; if (b(12) || y < -.5) n.cima = 1; if (b(13) || y > .5) n.baixo = 1; if (b(2) || b(4)) n.a = 1; if (b(3) || b(5) || b(1)) n.b = 1; if (b(0)) n.c = 1; if (b(6) || b(7)) n.e = 1; if (b(9)) n.st = 1; }
    const M = this.mouse; if (M.visto > 0) M.visto--; if (J.ativo && (M.esq || M.pe || M.dir || M.pd)) { const rap = J.camp === "raptor"; n.mouse = 1; if (M.esq || M.pe) n[rap ? "a" : "b"] = 1; if (M.dir || M.pd) n[rap ? "b" : "a"] = 1; } M.pe = M.pd = 0; // esquerdo: atira ou morde; direito: troca a arma ou chuta
    if (this.robo) Object.assign(n, this.robo);
    if (n.esq && n.dir) n.esq = n.dir = 0;
    for (const t in n) this.ap[t] = n[t] && !this.k[t] ? 1 : 0; this.k = n; return n;
  },
  miraMouse(x, y) { return [this.mouse.x + J.cam.x - x, this.mouse.y + J.cam.y - y]; }, // do ponto dado até o cursor, em pixels da fase
  ligarMouse(cv, jogando) { // cv: tela do jogo; jogando(): true só durante a fase
    const M = this.mouse, onde = e => { const r = cv.getBoundingClientRect(); M.x = (e.clientX - r.left) / r.width * V.W; M.y = (e.clientY - r.top) / r.height * V.H; M.visto = 600; }; let soma = 0, ult = -999, ant = 0;
    addEventListener("pointermove", e => { if (e.pointerType !== "touch") onde(e); });
    cv.addEventListener("pointerdown", e => { if (e.pointerType === "touch" || !jogando()) return; onde(e); this.ultimo = "tec"; if (e.button === 0) M.esq = M.pe = 1; else if (e.button === 2) M.dir = M.pd = 1; });
    const solta = e => { if (!e || e.type !== "pointerup") M.esq = M.dir = 0; else if (e.button === 0) M.esq = 0; else if (e.button === 2) M.dir = 0; }; addEventListener("pointerup", solta); addEventListener("pointercancel", solta); addEventListener("blur", solta);
    // com um botão já apertado, o segundo só aparece em mousedown/mouseup
    cv.addEventListener("mousedown", e => { if (jogando() && e.buttons === 3) { if (e.button === 0) M.esq = M.pe = 1; else if (e.button === 2) M.dir = M.pd = 1; } }); addEventListener("mouseup", e => { if (e.button === 0) M.esq = 0; else if (e.button === 2) M.dir = 0; });
    cv.addEventListener("contextmenu", e => e.preventDefault());
    cv.addEventListener("wheel", e => { if (!jogando()) return; e.preventDefault(); const n = e.timeStamp; if (n - ult < 140) return; if (n - ant > 300) soma = 0; ant = n; soma += e.deltaMode ? e.deltaY * 40 : e.deltaY; if (Math.abs(soma) >= 50) { M.roda = Math.sign(soma); soma = 0; ult = n; } }, { passive: false });
  },
  qualquer() { const a = this.ap; return a.a || a.b || a.c || a.st; },
  vibra(ms) { if (OPC.vibrar && this.ultimo === "toque" && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }
};

// ---------------------------------------------------------------- tela
function ajustar() {
  const cx = V.caixa, w = cx.clientWidth || innerWidth, h = cx.clientHeight || innerHeight; let W = 320;
  if (!OPC.tela) W = lim(Math.round(224 * w / h / 2) * 2, 320, 480);
  V.W = W; V.cv.width = W; V.cv.height = V.H; V.c.imageSmoothingEnabled = false;
  let e = Math.min(w / W, h / V.H); if (!window.CELULAR && e >= 2 && Math.floor(e) / e > .93) e = Math.floor(e); V.escala = e;
  V.cv.style.width = Math.round(W * e) + "px"; V.cv.style.height = Math.round(V.H * e) + "px"; V.caixa.classList.toggle("crt", !!OPC.crt); V.caixa.style.setProperty("--px", e + "px");
}

// ---------------------------------------------------------------- cenário pré-desenhado
const ruido1 = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
class Cenario {
  constructor(m) {
    this.m = m; this.t = m.tema; this.ch = []; this.L = 256; this.tr = window.ARTE.terra[this.t]; this.im = m.tom ? tingida("terra_" + this.t, m.tom) : IM["terra_" + this.t]; this.f1 = m.f1 || null; this.barco = 0;
    const n = m.w * m.h, d = this.d = new Uint8Array(n).fill(9), f = [];
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.g[m.i(x, y)] !== CHEIO) { d[m.i(x, y)] = 0; f.push(x, y); }
    for (let k = 0; k < f.length; k += 2) { const x = f[k], y = f[k + 1], v = d[m.i(x, y)]; if (v > 6) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (m.em(x + a, y + b) && d[m.i(x + a, y + b)] > v + 1) { d[m.i(x + a, y + b)] = v + 1; f.push(x + a, y + b); } }
    const pat = (im, tr) => { if (!im) return null; const [c, x] = novaTela(tr.w, tr.h); x.drawImage(im, 0, 0); return c; }; this.pat = pat(this.im, this.tr);
    if (m.fora) { const F = m.fora, tr = window.ARTE.terra[F.terra], im = tingida("terra_" + F.terra, F.tom); this.fora = { tr, im, pat: pat(im, tr) }; } // área externa: outro piso, outro fundo
    if (m.trechos) this.trs = m.trechos.map(z => { const tr = window.ARTE.terra[z.terra], im = z.tom ? tingida("terra_" + z.terra, z.tom) : IM["terra_" + z.terra]; return Object.assign({ tr, im, pat: pat(im, tr) }, z); }); // jogo 2: a mesma fase passa por vários lugares, cada um com piso e fundo próprios
  }
  pedaco(i) {
    if (this.ch[i]) return this.ch[i];
    const m = this.m, L = this.L, [cv, c] = novaTela(L, m.h * T), x0 = i * L / T, partes = this.trs ? this.trs.filter(z => z.x1 > x0 && z.x0 < x0 + 16).map(z => [Math.max(x0, z.x0), Math.min(x0 + 16, z.x1), z]) : [[x0, x0 + 16, m.fora && x0 >= m.fora.x0 ? this.fora : this]], cheio = (x, y) => x < 0 || x >= m.w || y >= m.h || (y >= 0 && m.g[m.i(x, y)] === CHEIO), sol = (x, y) => cheio(x, y) || (m.em(x, y) && m.g[m.i(x, y)] === RAMPA);
    for (const [xa, xb, F] of partes) { const tr = F.tr; // um pedaço pode ter dois pisos
    // miolo
    c.save(); c.translate(-i * L, 0); c.beginPath();
    for (let y = 0; y < m.h; y++) for (let x = xa; x < xb && x < m.w; x++) { const g = m.g[m.i(x, y)]; if (g === CHEIO) c.rect(x * T, y * T, T, T); else if (g === RAMPA) { const k = m.i(x, y); c.moveTo(x * T, (y + 1) * T); c.lineTo(x * T, (y + 1) * T - m.hl[k]); c.lineTo((x + 1) * T, (y + 1) * T - m.hr[k]); c.lineTo((x + 1) * T, (y + 1) * T); c.closePath(); } }
    c.fillStyle = F.pat ? c.createPattern(F.pat, "repeat") : "#555"; if (F.dy) { c.save(); c.translate(0, F.dy); c.fill(); c.restore(); } else c.fill(); const FA = F.funde && this.trs[this.trs.indexOf(F) - 1], fz = wx => FA ? 1 - (wx - F.x0 * T) / F.funde : 0; if (FA && FA.pat) { c.save(); c.clip(); c.fillStyle = c.createPattern(FA.pat, "repeat"); for (let wx = xa * T; wx < xb * T; wx += 2) { const a = fz(wx); if (a <= 0) break; c.globalAlpha = a; c.fillRect(wx, 0, 2, m.h * T); } c.restore(); } // dy: a textura começa na linha do chão (o casco do píer)
    // sombra por profundidade
    for (let y = 0; y < m.h; y++) for (let x = xa; x < xb && x < m.w; x++) { const v = F.liso ? Math.min(7, 1 + y - F.dy / T) : this.d[m.i(x, y)]; if (m.g[m.i(x, y)] === CHEIO && v >= 2) { const s = [0, 0, 4, 8, 12, 16][Math.min(5, v)]; c.fillStyle = this.trs || m.suave ? `rgba(10,8,14,${[0, 0, .16, .32, .46, .58, .68, .76][Math.min(7, v)]})` : xadrez(s, "#05060c"); c.fillRect(x * T, y * T, T, T); } }
    // bordas laterais e de baixo
    for (let y = 0; y < m.h; y++) for (let x = xa; x < xb && x < m.w; x++) {
      if (m.g[m.i(x, y)] !== CHEIO) continue; const X = x * T, Y = y * T;
      if (m.duro) { if (!sol(x - 1, y)) { c.fillStyle = "rgba(255,255,255,.22)"; c.fillRect(X, Y, 1, T); } if (!sol(x + 1, y)) { c.fillStyle = "rgba(0,0,0,.5)"; c.fillRect(X + T - 2, Y, 2, T); } if (!sol(x, y + 1)) { c.fillStyle = "rgba(0,0,0,.55)"; c.fillRect(X, Y + T - 3, T, 3); } continue; }
      for (let k = 0; k < T; k += 2) {
        if (!sol(x - 1, y)) { const e = Math.floor(ruido1(x * 31 + (Y + k) * 7) * 3.4); c.clearRect(X, Y + k, e, 2); c.fillStyle = "rgba(255,240,200,.16)"; c.fillRect(X + e, Y + k, 1, 2); }
        if (!sol(x + 1, y)) { const e = Math.floor(ruido1(x * 17 + (Y + k) * 5) * 3.4); c.clearRect(X + T - e, Y + k, e, 2); c.fillStyle = "rgba(0,0,0,.45)"; c.fillRect(X + T - e - 2, Y + k, 2, 2); }
        if (!sol(x, y + 1)) { const e = Math.floor(ruido1((X + k) * 13 + y * 3) * 5); c.clearRect(X + k, Y + T - e, 2, e); c.fillStyle = "rgba(0,0,0,.5)"; c.fillRect(X + k, Y + T - e - 3, 2, 3); }
      }
    }
    // faixa de cima (grama, piso, lama...)
    if (F.im) for (let y = 0; y < m.h; y++) for (let x = xa; x < xb && x < m.w; x++) {
      const k = m.i(x, y), g = m.g[k]; if (!(g === RAMPA || (g === CHEIO && !sol(x, y - 1)))) continue;
      if (g === RAMPA && y > 0 && m.g[k - m.w] === CHEIO) continue;
      for (let p = 0; p < T; p++) { const wx = x * T + p, s = g === CHEIO ? y * T : Math.round(m.topo(x, y, wx)); c.drawImage(F.im, wx % tr.w, tr.ty, 1, tr.th, wx, s - tr.sobe, 1, tr.th); const a = fz(wx); if (a > 0 && FA.im) { const q = FA.tr; c.globalAlpha = a; c.drawImage(FA.im, wx % q.w, q.ty, 1, q.th, wx, s - q.sobe, 1, q.th); c.globalAlpha = 1; } }
    }
    c.restore(); }
    return this.ch[i] = cv;
  }
  objeto(o, cam) { const n = "obj_" + (o.f || this.t), f = window.ARTE.spr[n]; if (!f || !f[o.n]) return; const x = o.x * T - cam.x, w = f[o.n][2]; if (x + w < -20 || x - w > V.W + 20) return; if (o.topo) spr(n, o.n, x, o.y * T - cam.y, o.vira, { topo: true }); else spr(n, o.n, x, o.y * T - cam.y + 3, o.vira); }
  fundo(cam, t) {
    if (this.trs && !this.m.recife) return this.fundoT(cam, t); if (this.m.nado) return Mar.fundo(cam, t); V.tom = this.m.tom; const F = this.m.fora, X = F ? Math.round(F.x0 * T - cam.x) : 1e9;
    if (X >= V.W) this.fundo0(cam, t); else if (X <= 0) this.fundo0(cam, t, F.fundo); else { const c = V.c; c.save(); c.beginPath(); c.rect(0, 0, X, V.H); c.clip(); this.fundo0(cam, t); c.restore(); c.save(); c.beginPath(); c.rect(X, 0, V.W - X, V.H); c.clip(); this.fundo0(cam, t, F.fundo); c.restore(); } V.tom = null;
  }
  mescla(z, cam, t) { // o fundo de antes vai sumindo aos poucos por cima do novo, sem risco reto no meio da tela
    const a = Math.round(z.x0 * T - cam.x), N = z.mescla; if (a >= V.W || a + N <= 0) return; const y = this.trs[this.trs.indexOf(z) - 1], c = V.c; if (!this.telaM || this.telaM[0].width !== V.W) this.telaM = novaTela(V.W, V.H);
    const era = this.t; V.c = this.telaM[1]; this.t = y.cen; this.pa = (y.p0 == null ? y.x0 : y.p0) * T; this.pb = (y.p1 == null ? y.x1 : y.p1) * T; this.fundo0(cam, t); V.c = c; this.t = era;
    for (let i = 0; i < N; i += 4) { const x = a + i; if (x < 0 || x > V.W - 4) continue; c.globalAlpha = 1 - (i + 2) / N; c.drawImage(this.telaM[0], x, 0, 4, V.H, x, 0, 4, V.H); } c.globalAlpha = 1;
  }
  fundoT(cam, t) { // cada trecho desenha só a sua parte da tela
    const c = V.c, era = this.t; for (const z of this.trs) { const a = Math.max(0, Math.round(z.x0 * T - cam.x)), b = Math.min(V.W, Math.round(z.x1 * T - cam.x)); if (b <= a) continue; c.save(); c.beginPath(); c.rect(a, 0, b - a, V.H); c.clip(); this.t = z.cen; this.pa = (z.p0 == null ? z.x0 : z.p0) * T; this.pb = (z.p1 == null ? z.x1 : z.p1) * T; this.fundo0(cam, t); c.restore(); if (z.mescla && b > 0) this.mescla(z, cam, t); } this.t = era; this.pa = this.pb = 0;
  }
  fundo0(cam, t, fora) {
    const c = V.c, m = this.m, fx = (im, v, dy, H) => { if (!im) return; const w = im.width; let x = -((cam.x * v) % w); if (x > 0) x -= w; for (; x < V.W; x += w) c.drawImage(im, Math.round(x), Math.round(dy)); };
    const mv = Math.max(1, m.h * T - V.H), p = lim(cam.y / mv, 0, 1); const n = fora || this.f1 || "fundo_" + this.t, ar = !!this.m.tempestade || !!fora, r = J.relamp, dy = -p * 32 - (fora ? 6 : 0); fx(IMT(n), .22, dy); if (r > 0 && IM["raio_" + n]) { c.globalAlpha = ar ? Math.min(.75, r / 22) : r > 17 ? 1 : r > 14 ? .2 : r > 8 ? .85 : r / 14; fx(IM["raio_" + n], .22, dy); c.globalAlpha = 1; if (ar && r > 6) { const f = window.ARTE.spr.raios[J.raioQ], x = Math.round((.08 + J.raioX * .84) * V.W); c.save(); c.beginPath(); c.rect(0, 0, V.W, (fora ? 78 : 104) - p * 32); c.clip(); c.globalAlpha = r > 14 ? 1 : r / 14; spr("raios", J.raioQ, x, -p * 32 - 6, J.raioX > .5, { topo: true, alfa: c.globalAlpha }); c.restore(); } } if (!this.f1 && !fora) fx(IMT("meio_" + this.t), .5, 6 - p * 26);
  }
  fosso(o, cam) { const c = V.c, x = o.x0 * T - cam.x, w = (o.x1 + 1 - o.x0) * T, y = o.y * T - cam.y; if (x > V.W || x + w < 0) return; for (let k = 0; y + k * 6 < V.H; k++) { c.fillStyle = `rgba(5,6,12,${Math.min(1, .05 + k * .062).toFixed(3)})`; c.fillRect(x, y + k * 6, w, 6); } }
  painel(o, cam) { // rocha ou parede do fundo, com a mesma textura do chão, mais escura
    const X = Math.max(-4, Math.round(o.x0 * T - cam.x)), X1 = Math.min(V.W + 4, Math.round((o.x1 + 1) * T - cam.x)), Y = Math.max(-4, Math.round(o.y * T - cam.y)), Y1 = Math.min(V.H + 4, Math.round((o.y + o.h) * T - cam.y)); if (X1 <= X || Y1 <= Y || !this.pat) return; const c = V.c, cx = Math.round(cam.x), cy = Math.round(cam.y);
    if (!this.patF) { const [k, x] = novaTela(this.pat.width, this.pat.height); x.drawImage(this.pat, 0, 0); x.fillStyle = "rgba(6,10,22,.5)"; x.fillRect(0, 0, k.width, k.height); this.patF = V.c.createPattern(k, "repeat"); }
    c.save(); c.translate(-cx, -cy); c.fillStyle = this.patF; c.fillRect(X + cx, Y + cy, X1 - X, Y1 - Y); c.restore(); const x0 = Math.round(o.x0 * T - cam.x), x1 = Math.round((o.x1 + 1) * T - cam.x), y0 = Math.round(o.y * T - cam.y);
    for (let y = Y; y < Y1; y += 2) { const e = Math.floor(ruido1((y + cy >> 1) * 7.3 + o.x0) * 4), d = Math.floor(ruido1((y + cy >> 1) * 5.1 + o.x1) * 4); c.fillStyle = "rgba(255,240,200,.2)"; if (!o.reto && x0 > -8) c.fillRect(x0 + e, y, 1, 2); c.fillStyle = "rgba(0,0,0,.6)"; if (!o.reto && x1 < V.W + 8) c.fillRect(x1 - 3 - d, y, 3 + d, 2); } if (y0 > -8) { c.fillStyle = "rgba(255,240,200,.25)"; c.fillRect(X, y0, X1 - X, 1); }
  }
  pega(o, cam) { // pedras saltadas para escalar: luz em cima, sombra embaixo, cada uma de um tamanho
    if (this.m.malha) { // no navio é uma rede de corda
      const c = V.c, X = Math.round(o.x0 * T - cam.x), Y = Math.round(o.y0 * T - cam.y), W = (o.x1 + 1 - o.x0) * T, H = (o.y1 + 1 - o.y0) * T, P = (x, y, k) => { if (x < X || x >= X + W || y < Y || y >= Y + H || x < -2 || x > V.W || y < -2 || y > V.H) return; c.fillStyle = "#1c1008"; c.fillRect(x, y + 1, 2, 2); c.fillStyle = k ? "#e0bc80" : "#a87c48"; c.fillRect(x, y, 2, 2); };
      if (X > V.W || X + W < 0) return; for (let i = -Math.ceil(H / 12); i <= Math.ceil(W / 12); i++) for (let k = 0; k <= H; k += 2) { P(X + i * 12 + k, Y + k, (k >> 1) % 6 < 2); P(X + W - i * 12 - k, Y + k, (k >> 1) % 6 < 2); } c.fillStyle = "#3a2410"; c.fillRect(X, Y - 2, W, 4); c.fillStyle = "#c89858"; c.fillRect(X, Y - 2, W, 2); return;
    }
    const c = V.c, cor = this.m.pegaCor || "#a89878", tom = f => "#" + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(cor.slice(i, i + 2), 16) * f)).toString(16).padStart(2, "0")).join(""), A = tom(1.3), B = tom(.92), D = tom(.6), E = tom(.34);
    for (let y = o.y0; y <= o.y1; y++) for (let x = o.x0; x <= o.x1; x++) { const r = ruido1(x * 13.7 + y * 5.3), q = ruido1(x * 3.1 + y * 17.9); if ((x + y) % 2 && r < .35) continue; const X = Math.round(x * T - cam.x + 1 + r * 5), Y = Math.round(y * T - cam.y + q * 9), w = 7 + (q * 41 & 3), h = 4 + (r * 23 & 1); if (X < -14 || X > V.W || Y < -10 || Y > V.H) continue; c.fillStyle = "#07080c"; c.fillRect(X - 1, Y + 1, w + 2, h); c.fillRect(X, Y + h + 1, w + 1, 2); c.fillStyle = E; c.fillRect(X, Y + h - 1, w, 2); c.fillStyle = D; c.fillRect(X, Y + 2, w, h - 2); c.fillStyle = B; c.fillRect(X, Y + 1, w - 1, 2); c.fillStyle = A; c.fillRect(X + 1, Y, w - 3, 1); }
  }
  janela(o, cam) { // moldura e vidro das salas da estação
    const c = V.c, x = Math.round(o.x * T - cam.x), y = Math.round(o.y * T - cam.y), w = o.w * T, h = o.h * T; if (x > V.W || x + w < 0 || y > V.H || y + h < 0) return;
    c.fillStyle = "rgba(180,226,232,.10)"; c.fillRect(x, y, w, h); c.fillStyle = "rgba(230,250,255,.16)"; for (let k = 0; k < 10; k++) c.fillRect(x + 18 + k * 2 - 20 + (h >> 2), y + h - (k + 1) * (h / 10), 12, h / 10);
    c.fillStyle = "#101820"; for (const [a, b, d, e] of [[-3, -3, w + 6, 5], [-3, h - 2, w + 6, 5], [-3, -3, 5, h + 6], [w - 2, -3, 5, h + 6], [(w >> 1) - 1, 0, 4, h]]) c.fillRect(x + a, y + b, d, e);
    c.fillStyle = "#c8d0d4"; for (const [a, b, d, e] of [[-2, -2, w + 4, 2], [-2, -2, 2, h + 4], [(w >> 1), 1, 1, h - 2]]) c.fillRect(x + a, y + b, d, e); c.fillStyle = "#74808a"; c.fillRect(x - 2, y + h, w + 4, 2); c.fillRect(x + w, y - 2, 2, h + 4); c.fillStyle = "#f07818"; c.fillRect(x - 2, y + h + 2, w + 4, 1);
  }
  atras(cam) { V.tom = this.m.tom; for (const o of this.m.objs) if (o.t === "painel") this.painel(o, cam); for (const o of this.m.objs) if (o.t === "janela") this.janela(o, cam); for (const o of this.m.objs) if (o.t === "fosso") this.fosso(o, cam); V.sombra = true; for (const o of this.m.objs) if (o.t === "obj" && !o.frente && !o.agua) this.objeto(o, cam); V.sombra = false; V.tom = null; }
  frente(cam) { V.tom = this.m.tom; for (const o of this.m.objs) if (o.t === "obj" && o.frente) this.objeto(o, cam); V.tom = null; }
  luzes(cam) { // à noite, os postes acendem
    const f = window.ARTE.spr["obj_" + this.t]; if (!f) return; if (this.m.acesas) { for (const o of this.m.objs) { const L = o.t === "obj" && !o.f && this.m.acesas[o.n]; if (!L || Math.abs(o.x * T - cam.x - V.W / 2) > V.W / 2 + 110) continue; for (const [dx, dy, r] of L) halo(o.x * T - cam.x + dx, o.y * T - cam.y + 3 + dy, r, "#ffc857"); } return; } if (!this.m.noite) return; for (const o of this.m.objs) { if (o.t !== "obj" || o.n !== 3) continue; const x = o.x * T - cam.x, y = o.y * T - cam.y - f[3][3] + 8; if (x < -60 || x > V.W + 60) continue; halo(x, y, 34); }
  }
  repete(n, f, x0, x1, y, cam, alt) { const A = window.ARTE.spr[n], im = IMT(n); if (!A || !im) return; const q = A[f], c = V.c, m2 = 3; let x = Math.max(x0, x0 + Math.floor((cam.x - x0) / (q[2] - m2 * 2)) * (q[2] - m2 * 2)); for (; x < x1 && x - cam.x < V.W; x += q[2] - m2 * 2) { const w = Math.min(q[2] - m2 * 2, x1 - x); c.drawImage(im, q[0] + m2, q[1], w, q[3], Math.round(x - cam.x), Math.round(y - cam.y - (alt || 0)), w, q[3]); } }
  chao(cam) {
    const c = V.c, a = Math.floor(cam.x / this.L), b = Math.floor((cam.x + V.W) / this.L), m = this.m, sy = Math.round(cam.y);
    for (const o of m.objs) {
      if (o.t === "escada") { if (o.x * T - cam.x < -20 || o.x * T - cam.x > V.W) continue; const f = window.ARTE.spr.extra, q = f && f[m.duro ? 5 : 4]; if (!q) continue; for (let y = o.y0 * T; y < (o.y1 + 1) * T; y += q[3]) { const h = Math.min(q[3], (o.y1 + 1) * T - y); c.drawImage(IM.extra, q[0], q[1], q[2], h, Math.round(o.x * T + 8 - q[2] / 2 - cam.x), Math.round(y - cam.y), q[2], h); } }
      else if (o.t === "pega") this.pega(o, cam); else if (o.t === "cabo") { const X = Math.round(o.x * T - cam.x), a = Math.max(0, o.y0 * T - cam.y), b = Math.min(V.H, o.y1 * T - cam.y); if (X > -4 && X < V.W + 4 && b > a) { c.fillStyle = "#1c242c"; c.fillRect(X - 1, a, 4, b - a); c.fillStyle = "#aab4bc"; c.fillRect(X, a, 2, b - a); c.fillStyle = "#e4eaee"; for (let y = a - ((cam.y | 0) % 6); y < b; y += 6) c.fillRect(X, y, 1, 2); } }
      else if (o.t === "cipo") { this.repete("extra", m.duro ? 3 : 2, o.x0 * T, (o.x1 + 1) * T, o.y * T + 2, cam); if (m.duro) { const c = V.c, x = o.x0 * T - cam.x, w = (o.x1 + 1 - o.x0) * T, y = o.y * T + 3 - cam.y; c.fillStyle = "#1a1408"; c.fillRect(x, y - 1, w, 4); c.fillStyle = "#ffce34"; c.fillRect(x, y, w, 2); } }
      else if (o.t === "espinho") { const q = window.ARTE.spr.extra; if (q) this.repete("extra", o.osso ? 1 : 0, o.x0 * T, (o.x1 + 1) * T, (o.y + 1) * T + 2, cam, q[o.osso ? 1 : 0][3]); }
    }
    for (let i = Math.max(0, a); i <= b && i * this.L < m.w * T; i++) c.drawImage(this.pedaco(i), Math.round(i * this.L - cam.x), -sy);
    V.tom = m.tom; for (const p of m.plats) this.plataforma(p, cam); V.tom = null;
  }
  plataforma(p, cam) {
    if (p.arte === "nada") return; const X = p.x * T - cam.x, W = p.w * T; if (X + W < -8 || X > V.W + 8) return;
    const tm = p.arte || this.t, q = PLAT_Q[tm], n = "obj_" + tm, A = window.ARTE.spr[n], im = IMT(n); if (!A || !im || !A[q]) { V.c.fillStyle = "#765"; V.c.fillRect(X, p.y * T - cam.y, W, 6); return; }
    if (p.ate == null) { let y = p.y + 1; const cx = Math.floor(p.x + p.w / 2); while (y < this.m.h && this.m.g[this.m.i(cx, y)] !== CHEIO) y++; p.ate = (y - p.y) * T + (SOBRA[tm] || 0) + 2; }
    this.tira(im, A[q], X, p.y * T - cam.y - (SOBRA[tm] || 0), W, p.ate);
  }
  tira(im, f, X, Y, W, ate) { // peça esticada em 3 partes, com o meio repetido e espelhado
    if (ate && ate < f[3]) f = [f[0], f[1], f[2], ate]; const c = V.c, b = Math.min(Math.floor(f[2] * .28), W >> 1), mi = f[2] - b * 2; X = Math.round(X); Y = Math.round(Y); c.drawImage(im, f[0], f[1], b, f[3], X, Y, b, f[3]);
    let x = X + b, r = W - b * 2, i = 0; while (r > 0) { const w = Math.min(mi, r); c.drawImage(im, f[0] + b, f[1], w, f[3], x, Y, w, f[3]); x += w; r -= w; i++; } c.drawImage(im, f[0] + f[2] - b, f[1], b, f[3], X + W - b, Y, b, f[3]);
  }
  dentroAgua(cam) { // água funda por dentro: tampa a paisagem de trás com um fundo próprio (m.fundoA ou a.fundo; sem arte, o degradê com raios de luz)
    const c = V.c, m = this.m; if (m.nado || m.rio) return; for (const a of m.aguas) {
      if (a.raso || a.lama || a.seco) continue; const x0 = Math.max(0, Math.round(a.x0 * T - cam.x)), x1 = Math.min(V.W, Math.round((a.x1 + 1) * T - cam.x)), y = Math.round(a.y * T - cam.y) + 5; if (x1 <= x0 || y > V.H) continue;
      const cor = a.cor || m.cor || ["#0c3444", "#347490", "#aceaea"]; V.tom = m.tom; const im = IMT(a.fundo || m.fundoA) || fundoAgua(cor, m.fundoLiso), w = im.width; V.tom = null; c.save(); c.beginPath(); c.rect(x0, y, x1 - x0, V.H - y); c.clip(); c.fillStyle = cor[0]; c.fillRect(x0, y, x1 - x0, V.H - y);
      const d = cam.x * .55 + (a.dx || 0); let i = Math.floor((x0 + d) / w); for (; i * w - d < x1; i++) { const X = Math.round(i * w - d), Y = y - (m.fundoY || 0); if (i & 1) { c.save(); c.translate(X + w, Y); c.scale(-1, 1); c.drawImage(im, 0, 0); c.restore(); } else c.drawImage(im, X, Y); } c.restore(); // um pedaço sim, um não, espelhado: a emenda some
    }
  }
  agua(cam, t) {
    const c = V.c, base = { lab: ["#6a2a04", "#ff8a24", "#ffd884"], caverna: ["#0c2a5a", "#34acce", "#74e8ff"], usina: ["#1f3a1f", "#57ac34", "#ceff57"], rio: ["#0c3444", "#347490", "#aceaea"], vale: ["#24381c", "#577a34", "#a8ce74"], capim: ["#3a3a14", "#8a8a34", "#d8d484"], floresta: ["#3a2410", "#7a5a2a", "#c8a868"], alagado: ["#14403c", "#3a8a78", "#b8ecd8"], aviario: ["#0c4048", "#34909a", "#c8f4f0"], templo: ["#0c4440", "#2c9a8c", "#b8f4e4"], pantano: ["#28300c", "#5a7424", "#b0c868"], cemiterio: ["#2a2c10", "#5c6424", "#a8a85a"], base: ["#0c1c38", "#24508a", "#7ab0dc"], estacao: ["#0c4448", "#2c9496", "#c4f4ec"], garagem: ["#10201c", "#2c5a4c", "#84b8a0"] }[this.t] || ["#0c3444", "#347490", "#aceaea"];
    for (const a of this.m.aguas) { if (a.lama) { pintaLama(a, cam, t); continue; } const cor = a.cor || this.m.cor || base, x0 = Math.max(0, Math.round(a.x0 * T - cam.x)), x1 = Math.min(V.W, Math.round((a.x1 + 1) * T - cam.x)), y = Math.round(a.y * T - cam.y) + 5; if (x1 <= x0 || y > V.H) continue; if (a.rente && !a.leito) { a.leito = []; const s = a.y * T + 5; for (let wx = a.x0 * T; wx < (a.x1 + 1) * T; wx++) { const g = this.m.piso(wx, s - 24, s + a.raso + 24, false, true); a.leito.push(g == null ? a.raso : Math.min(a.raso, Math.round(g - s))); } } const lw = x => a.leito[lim(x + Math.round(cam.x) - a.x0 * T, 0, a.leito.length - 1)]; // rente: a água acompanha o barranco
      if (!a.raso && a.chaoA === undefined) { const s = a.y * T + 5, L = []; let tem = false; if (!this.m.nado && !this.m.rio) for (let wx = a.x0 * T; wx < (a.x1 + 1) * T; wx += 2) { const g = this.m.piso(wx, s - 60, this.m.h * T, false, true); if (g != null) tem = true; L.push(g == null ? 1e4 : g - s); } a.chaoA = tem ? L : null; } const ch = a.chaoA, fd = x => ch[lim((x + Math.round(cam.x) - a.x0 * T) >> 1, 0, ch.length - 1)]; // tanque com chão: a cor da água para no chão, não pinta por cima dele
      c.globalAlpha = a.raso ? .6 : this.m.nado || this.m.rio ? .72 : .34; c.fillStyle = cor[0]; if (ch) { for (let x = x0; x < x1; x += 2) { const h = Math.min(V.H - y, fd(x)) - 1; if (h > 0) c.fillRect(x, y + 2, 2, h); } } else if (a.rente) for (let x = x0; x < x1; x++) { const h = lw(x) - 2; if (h > 0) c.fillRect(x, y + 2, 1, h); } else c.fillRect(x0, y + 2, x1 - x0, a.raso ? a.raso - 2 : V.H - y); c.globalAlpha = 1; for (let x = x0; x < x1; x += 2) { if ((a.rente && lw(x) < 1) || (ch && fd(x) < 1)) continue; const wx = x + Math.round(cam.x), o = Math.round(Math.sin(wx * .09 + t * .06) * 1.4 + Math.sin(wx * .031 - t * .035) * 1.2); c.fillStyle = cor[2]; c.fillRect(x, y + o, 2, 1); c.fillStyle = cor[1]; c.fillRect(x, y + o + 1, 2, 2); if (!a.raso && ((wx >> 1) * 7 + (t >> 4) * 3) % 23 === 0) { c.fillStyle = cor[1]; c.fillRect(x, y + 9 + (wx * 5 % 17), 4, 1); } } }
  }
}
const FUNDOS_A = {}; function fundoAgua(cor, liso) { // fundo de água sem arte própria: clareia perto da superfície, escurece no fundo, com raios de luz, pedras e plantas em silhueta. Emenda sozinho a cada 256 pixels
  const id = cor.join() + (liso || ""); if (FUNDOS_A[id]) return FUNDOS_A[id]; const W = 256, H = 232, [tela, k] = novaTela(W, H), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), mix = (a, b, p) => a.map((v, i) => Math.round(v + (b[i] - v) * p)), A = rgb(cor[0]), C = rgb(cor[1]), N = 8, tons = [], P = Math.PI * 2 / W;
  for (let i = 0; i < N; i++) tons.push(mix(mix(A, C, .62), A.map(v => v * .5), i / (N - 1))); const im = k.createImageData(W, H), algas = liso ? [] : Array.from({ length: 13 }, (_, i) => [i * 83 % W, 18 + i * 37 % 34, i]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = x + y * .45, r = Math.sin(u * P * 3) + .7 * Math.sin(u * P * 7 + 1); let v = .4 + y / 170 * (N - 1) - Math.max(0, r) * 1.2 * Math.max(0, 1 - y / 130);
    if (!liso) { const p1 = 96 + 13 * Math.sin(x * P * 2 + 1) + 6 * Math.sin(x * P * 5), p2 = 126 + 9 * Math.sin(x * P * 3 + 4) + 5 * Math.sin(x * P * 8); if (y > p1) v += .9; if (y > p2) v += 1.1; for (const [ax, h, i] of algas) if (y > p1 - h && y <= p1 + 2) { const d = Math.abs(((x - ax - Math.sin(y * .11 + i) * 4) % W + W * 1.5) % W - W / 2); if (d < 1.6) v += 1.1; } }
    const c = tons[lim(Math.floor(v + B[(x & 3) + (y & 3) * 4] / 16), 0, N - 1)], q = (y * W + x) * 4; im.data[q] = c[0]; im.data[q + 1] = c[1]; im.data[q + 2] = c[2]; im.data[q + 3] = 255;
  }
  k.putImageData(im, 0, 0); return FUNDOS_A[id] = tela;
}
const HALOS = {}; function halo(x, y, r, cor) { // luz em pontilhado, como no console
  const id = r + (cor || ""); let h = HALOS[id]; if (!h) { const [c, k] = novaTela(r * 2, r * 2), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]; k.fillStyle = cor || "#ffee90"; for (let b = 0; b < r * 2; b++) for (let a = 0; a < r * 2; a++) { const d = 1 - Math.hypot(a - r, b - r) / r; if (d > 0 && B[(a & 3) + (b & 3) * 4] < d * d * 13) k.fillRect(a, b, 1, 1); } h = HALOS[id] = c; } V.c.drawImage(h, Math.round(x - r), Math.round(y - r));
}
const PLAT_Q = { domo: 2, domob: 3, crist: 1, torres: 1, samam: 3, navios: 1, navios2: 2, pant3: 3, pant3b: 2, mamu: 2, ossar: 3, ecos: 2, brom: 2, bromb: 0, folha: 2, inset: 2, colme: 3, sampa: 3, lab: 3, mercado: 3, capim: 3, floresta: 3, alagado: 3, aviario: 3, estacao: 3, garagem: 3, rio: 3, templo: 3, pantano: 3, mar: 2, cemiterio: 3, base: 3, porto: 3, peixe: 3, clande: 3, porao: 3, redes: 3, teto: 3, cerca: 3, placa: 3, patio: 3, lago: 3 }; // peça da folha de objetos usada como plataforma
// quantos pixels da arte da plataforma ficam acima da linha de pisar
const SOBRA = { domo: 2, domob: 1, crist: 3, torres: 3, samam: 3, navios: 3, navios2: 3, pant3: 3, pant3b: 3, mamu: 3, ossar: 5, ecos: 3, brom: 3, bromb: 3, folha: 3, inset: 3, colme: 3, sampa: 3, lab: 2, mercado: 2, capim: 3, floresta: 3, alagado: 3, aviario: 3, estacao: 2, garagem: 2, rio: 2, templo: 2, pantano: 3, mar: 2, cemiterio: 3, base: 2, porto: 3, peixe: 3, clande: 3, porao: 37, redes: 2, teto: 3, cerca: 3, placa: 6, patio: 3, lago: 3 };
