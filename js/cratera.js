// Jurassic Finds 2: a cratera do ouro. Beirada da mata > degraus do garimpo > paredão dos fósseis (Henrique) > calhas e poça de mercúrio > a escavadeira > a galeria > o talpassauro, que cava igual toupeira
"use strict";
const MERCURIO = ["#5c6c2c", "#a8b84c", "#f4f8b0"], TERRA_CR = ["#8c3c1c", "#c4643c", "#e89c5c", "#5c2414"], OURO_CR = ["#ffe060", "#ffb424", "#fff6c0", "#a86c14"], LASCA_CR = ["#a87848", "#6c4824", "#d8b078"], LAMA_CR = ["#c89058", "#e8c08c", "#a06830", "#fff0d0"];
const CRAT = { achados: new Set(), total: 0 };
const FOSSIL_CR = [P("MANDÍBULA DE PEIXE-BOI EXTINTO", "JAW OF AN EXTINCT MANATEE"), P("CRÂNIO DE ANTA PRÉ-HISTÓRICA", "SKULL OF A PREHISTORIC TAPIR"), P("GARRA DE PREGUIÇA-GIGANTE", "GIANT GROUND SLOTH CLAW"), P("DENTE DE TOXODONTE", "TOXODON TOOTH"), P("CASCO DE TARTARUGA GIGANTE", "GIANT TURTLE SHELL")];
Object.assign(CENARIOS, {
  cratab: { chao: 18, l: [["pano", "pano_cratera", { y: -56, vy: .1, k: .34, baixo: "#2c1418" }], ["solta", "garimpom", { v: .5, base: 160, vy: .6, vao: [120, 280] }]] },
  cratad: { chao: 32, l: [["pano", "pano_paredao", { y: -20, vy: .06 }]] },
  cratap: { chao: 42, l: [["pano", "pano_paredao", { y: -30, vy: .06 }], ["solta", "garimpom", { v: .5, base: 160, vy: .6, vao: [150, 340] }]] },
  cratat: { chao: 50, l: [["pano", "pano_tunel", { y: -34, vy: .1 }]] },
  cratan: { chao: 50, l: [["pano", "pano_fundog", { y: -30, vy: .1 }]] }
});
PECAS.garimpom = ["meio2_garimpo", [[0, 0, 71, 102]], [[78, 0, 48, 102]], [[127, 0, 123, 102]], [[242, 0, 94, 102]], [[395, 0, 109, 102]], [[340, 0, 54, 102]]];
CALMO.iguana = { anda: [0, 1, 2, 3, 4, 5, 6], parado: 7, come: 8, chama: 9, susto: 10, corre: [4, 5, 6, 0, 1, 2], voz: "iguana", nome: P("IGUANA GIGANTE MUTANTE", "GIANT MUTANT IGUANA") };

// ------------------------------------------------------------------ o clima: guindastes gigantes parados na névoa
const TOM_CR = ["#bcaab8", "#9c94c0"]; // o chão também escurece: fim de tarde e noite
const GUINCHO_CR = { tex: {}, linha: [[0, 18], [58, 18], [86, 29], [112, 29], [150, 42], [362, 42], [378, 50], [2000, 50]] };

const GRUAS_LONGE = [[4, 1, 0], [58, 0, 1], [116, 2, 0], [178, 1, 1], [236, 0, 0], [296, 2, 1], [352, 1, 0], [446, 0, 0], [506, 1, 1], [566, 2, 0], [626, 0, 1]]; // [coluna, qual, virado]
const GRUAS_PERTO = [[36, 0, 0, 0, 96], [102, 1, 1, 3, 88], [170, 0, 1, 4, 74], [238, 2, 0, 1, 92], [306, 1, 0, 0, 84], [476, 1, 0, 1, 52], [540, 0, 1, 3, 70], [604, 1, 0, 0, 60]]; // [coluna, qual, virado, o que pende, altura do gancho na tela]
const PONTA_CR = [[.263, .98], [.34, .915], [-.19, .98]]; // onde fica a ponta de cada um, em parte da altura
function nevoaTex(cor, s) { // tira de névoa pontilhada que emenda dos lados
  const id = cor + s; if (GUINCHO_CR.tex[id]) return GUINCHO_CR.tex[id]; const W = 512, H = 84, [c, k] = novaTela(W, H), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], u = Math.PI * 2 / W, D = k.createImageData(W, H), C = [1, 3, 5].map(i => parseInt(cor.slice(i, i + 2), 16));
  for (let y = 0; y < H; y++) { const f = y / H, v = Math.sin(Math.PI * Math.min(1, f * 1.25 + .02)) ** .8 * (f > .8 ? (1 - f) * 5 : 1); for (let x = 0; x < W; x++) { const n = .52 + .24 * Math.sin(x * u * 2 + s + y * .035) + .17 * Math.sin(x * u * 5 + s * 2.3 - y * .06) + .12 * Math.sin(x * u * 11 + y * .12 + s) + .07 * Math.sin(x * u * 23 - y * .21); const q = Math.min(4, Math.floor(lim(n * v * 1.25 - .12, 0, 1) * 4 + (B[(x & 3) + (y & 3) * 4] + .5) / 16)), i = (y * W + x) * 4; D.data[i] = C[0]; D.data[i + 1] = C[1]; D.data[i + 2] = C[2]; D.data[i + 3] = q * 63; } } k.putImageData(D, 0, 0); // quatro grossuras, com pontilhado só na passagem de uma para a outra
  return GUINCHO_CR.tex[id] = c;
}
function nevoaCr(cam, t, cor, s, y, par, v, alfa) { const c = V.c, im = nevoaTex(cor, s), W = 512; let x = -(((cam.x * par + t * v) % W) + W) % W; if (x > 0) x -= W; c.globalAlpha = alfa; for (; x < V.W; x += W) c.drawImage(im, Math.round(x), Math.round(y)); c.globalAlpha = 1; }
function climaCr(o) { // o = cores da hora do dia; perto = só a névoa baixa, por cima das plantas
  return (cen, cam, t) => {
    const cx = cam.x + V.W / 2, L = GUINCHO_CR.linha; let i = 1; while (L[i][0] * T < cx) i++; const [a, ya] = L[i - 1], [b, yb] = L[i], row = ya + (yb - ya) * lim((cx / T - a) / (b - a), 0, 1), dy = (row * T - V.H * .64 - cam.y) * .12, c = V.c, r = J.relamp, luz = r > 17 || r > 8 && r < 15;
    if (o.perto) { nevoaCr(cam, t, o.nev, 4, 104 + dy * 1.6, .55, .34, .5); cinzaCr(cam, t, o); return; }
    if (r > 0) { c.globalAlpha = r > 17 ? .34 : r > 14 ? .06 : r > 8 ? .24 : r / 60; c.fillStyle = "#d8dcf4"; c.fillRect(0, 0, V.W, V.H); c.globalAlpha = 1; }
    const K = CENARIOS[cen.t], [, pn, pb] = K.l[0], pi = IMT(pn); if (pi) { const px = panoX(pi, cam, cen.m, pb.k, cen.pa, cen.pb), py = Math.min(0, Math.round(pb.y + (K.chao * T - V.H * .64 - cam.y) * pb.vy)); for (const [fx, fy, n] of FOGO_CR[cen.t]) fogoCr(px + fx, py + fy, n, t, o); }
    if (cen.t !== "cratan") QUEDAS_CR.forEach((q, i) => { if (q[3] && cen.t !== "cratab") quedaCr(i, cam, cx, dy, o, luz); });
    nevoaCr(cam, t, o.nev, 1, 26 + dy, .1, .12, .34);
    for (const [wx, q, v] of GRUAS_LONGE) { const x = V.W / 2 + (wx * T - cx) * .16, y = 154 + dy; if (x < -170 || x > V.W + 170) continue; spr("guindal", q, x, y, !!v, { tinta: luz ? "#14121c" : o.longe }); const h = tam("guindal", q)[1], [px, py] = PONTA_CR[q]; if ((t + wx * 7) % 130 < 60) halo(x + (v ? -px : px) * h, y - py * h, 6, "#ff4a34"); }
    if (cen.t === "cratab") QUEDAS_CR.forEach((q, i) => { if (!q[3]) quedaCr(i, cam, cx, dy, o, luz); });
    nevoaCr(cam, t, o.nev, 2, 74 + dy, .2, .2, .62);
    for (const [wx, q, v, g, gy] of GRUAS_PERTO) {
      const x = V.W / 2 + (wx * T - cx) * .34, y = 166 + dy; if (x < -330 || x > V.W + 330) continue; const [w, h] = tam("guinda", q), [px, py] = PONTA_CR[q], X = Math.round(x + (v ? -px : px) * h), Y = y - py * h, n = "obj_gancho", H = gy + dy + Math.sin(t * .006 + wx) * 16, an = Math.sin(t * .017 + wx) * .05;
      V.tom = o.tom; spr("guinda", q, x, y, !!v); if (luz) spr("guinda", q, x, y, !!v, { tinta: "#14121c", alfa: .7 }); const l = H - Y, gx = X + Math.sin(an) * l; c.fillStyle = o.cabo; for (let k = 0; k < l; k += 3) { const m = Y + k; if (m < -4) continue; const xx = Math.round(X + (gx - X) * k / l); c.fillRect(xx - 2, Math.round(m), 1, 3); c.fillRect(xx + 2, Math.round(m), 1, 3); }
      const s = tam(n, g); spr(n, g, gx, H + s[1], false, { giro: an }); if (luz) spr(n, g, gx, H + s[1], false, { giro: an, tinta: "#14121c", alfa: .7 }); V.tom = null; if (Y > -8 && (t + wx * 5) % 120 < 60) halo(X, Y, 11, "#ff4a34");
    }
    nevoaCr(cam, t, o.nev, 3, 92 + dy, .36, .27, .72);
  };
}
// a floresta sendo destruída: árvore gigante tombando, queimada no horizonte, fumaça e cinza no ar
const QUEDAS_CR = [[10, 0, -1, 0], [26, 1, 1, 0], [47, 2, -1, 0], [68, 1, 1, 1], [126, 0, -1, 1], [200, 2, 1, 1], [262, 1, -1, 1], [328, 0, 1, 1]]; // [coluna que faz cair, qual árvore, lado, 1 = na beira de cima do paredão]
const BEIRA_CR = [[130, 42, 8], [262, 62, 14], [455, 66, 18], [610, 60, 10], [716, 62, 12]], FOGO_CR = { cratab: [[216, 117, 10], [237, 137, 10], [408, 129, 12], [546, 138, 14]], cratad: BEIRA_CR, cratap: BEIRA_CR, cratan: [[232, 68, 10], [396, 84, 16], [486, 92, 8]] }; // [x, y, tamanho] dentro da imagem do fundo
const BOLA_CR = {};
function bolaCr(r, cor) { // rolo de fumaça ou de poeira, com a beira pontilhada
  const id = r + cor; if (BOLA_CR[id]) return BOLA_CR[id]; const [c, k] = novaTela(r * 2, r * 2); k.fillStyle = cor; for (let y = 0; y < r * 2; y++) for (let x = 0; x < r * 2; x++) { const d = Math.hypot(x + .5 - r, y + .5 - r) / r; if (d < .66 || d < 1 && (x + y) % 2 === 0 && (d < .86 || x % 2 === 0)) k.fillRect(x, y, 1, 1); } return BOLA_CR[id] = c;
}
function fogoCr(x, y, n, t, o) { // queimada longe: fumaça que sobe torta e um fio de fogo embaixo
  const c = V.c; if (x < -90 || x > V.W + 60) return; for (let i = 0; i < 15; i++) { const f = (t * .0016 + i / 15 + n * .13) % 1, r = 4 + Math.round(f * 6) * 2 + (n >> 3), im = bolaCr(r, o.fumo[i % 2]); c.globalAlpha = Math.min(1, f * 9) * (1 - f * f) * .8; c.drawImage(im, Math.round(x + f * f * 62 + Math.sin(f * 9 + i) * 4 - r), Math.round(y - 4 - f * 96 - r)); }
  c.globalAlpha = 1; halo(x, y - 2, n + 7 + Math.round(Math.sin(t * .11 + x) * 2), "#e8581c"); for (let i = -n; i <= n; i += 2) { const h = 1 + Math.round(Math.abs(Math.sin(t * .13 + i * 1.7) + Math.sin(t * .07 + i * .9)) * 2.6 * (1 - Math.abs(i) / (n + 3))); c.fillStyle = "#ff6a1c"; c.fillRect(Math.round(x + i), Math.round(y - h), 2, h); c.fillStyle = "#ffd048"; c.fillRect(Math.round(x + i), Math.round(y - (h >> 1)), 1, h >> 1); }
}
function quedaCr(i, cam, cx, dy, o, luz) { // a árvore inclina devagar, despenca e levanta poeira
  const [wx, q, d, alto] = QUEDAS_CR[i], n = alto ? "tombal" : "tomba", t = (J.mapa.quedasCr || {})[i] || 0, x = Math.round(V.W / 2 + (wx * T + (alto ? 900 : 215) - cx) * (alto ? .082 : .24)), k = V.c, S = window.ARTE.spr[n] && window.ARTE.spr[n][q], C = 74; if (!S || x < -170 || x > V.W + 170) return;
  const f = Math.min(1, t / C), a = d * (f * f * f * 1.46 + Math.sin(Math.min(t, 40) * .8) * .006), cai = alto && t > C - 14 ? (t - C + 14) ** 2 * .035 : 0, y = Math.round((alto ? 40 : 141) + dy + cai); if (y > V.H + 90) return;
  k.save(); k.translate(x, y); k.rotate(a); k.drawImage(luz ? tinta(n, "#14121c") : tingida(n, o.mata), S[0], S[1], S[2], S[3], -S[4], -S[5], S[2], S[3]); k.restore();
  const p = t - C + (alto ? -44 : 0); if (p > 0 && p < 110) for (let j = 0; j < 9; j++) { const r = 5 + Math.min(13, p >> 2), L = alto ? 26 : S[3] * .9; k.globalAlpha = .7 * (1 - p / 110); k.drawImage(bolaCr(r, o.nev), Math.round(x + d * (alto ? 10 : L * .12) + d * L * (j / 8) + (ruido1(j * 3.1 + i) - .5) * p * .4 - r), Math.round((alto ? 132 : 138) + dy - p * (.06 + ruido1(j * 7.7) * .16) - r)); k.globalAlpha = 1; }
}
function cinzaCr(cam, t, o) { // cinza caindo e uma ou outra brasa, bem miúdas para ninguém confundir com tiro
  const c = V.c, L = V.W + 20; for (let i = 0; i < 34; i++) { const v = .3 + ruido1(i * 3.7) * .5, x = ((ruido1(i * 9.1) * L - cam.x * (.7 + v * .4) - t * v * .7 + Math.sin(t * .02 + i) * 6) % L + L) % L - 10, y = (ruido1(i * 5.3) * 210 + t * v * .6 - cam.y * .5) % 210, b = i % 7 === 0; if (b && (t + i * 13) % 50 > 30) continue; c.fillStyle = b ? "#ff8a34" : o.cinza; c.fillRect(Math.round(x), Math.round(y < 0 ? y + 210 : y), !b && i % 3 === 0 ? 2 : 1, 1); }
}
class FarolCr { // poste com a luz vermelha que acende e apaga
  constructor(x, y) { Object.assign(this, { x, y, t: x | 0, longe: true, largo: true, sempre: true }); }
  passo() { this.t++; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = .5 + .5 * Math.sin(this.t * .06); if (x < -60 || x > V.W + 60) return; spr("obj_gancho", 7, x, y + 2); if (!V.tinta && k > .3) { halo(x, y - 110, Math.round(8 + 14 * k), "#ff4a34"); halo(x, y - 110, 5, "#ffb09c"); } }
}
class ClimaCr { // trovão longe e ferro rangendo. No túnel não se vê o céu
  constructor() { Object.assign(this, { x: 0, y: 0, t: 0, prox: 420, sempre: true, largo: true }); }
  passo() { this.t++; const x = J.jog.x / T; if (x > 360 && x < 440) return; if (this.t === this.prox) { this.prox += 560 + (Math.random() * 520 | 0); J.relamp = 22; J.raioX = Math.random(); J.raioQ = 0; setTimeout(() => Som.fx("trovao"), 700); } if (this.t % 470 === 200) Som.fx("rangeg", 4); const Q = J.mapa.quedasCr = J.mapa.quedasCr || {}; QUEDAS_CR.forEach((q, i) => { if (Q[i]) Q[i]++; else if (x > q[0] && x < q[0] + 24) { Q[i] = 1; Som.fx("arvorecr", 1); } }); }
  desenhar() { }
}
{ const D = { nev: "#928c9c", longe: "#544e60", tom: "#a094a4", cabo: "#2c2830", mata: "#8c8494", fumo: ["#241e2a", "#342c3a"], cinza: "#b0a8b4" }, N = { nev: "#4c5480", longe: "#23264a", tom: "#6c6c98", cabo: "#14162c", mata: "#5c5c84", fumo: ["#0c0c1c", "#1c1a30"], cinza: "#6c7098" }, faz = o => ["faz", climaCr(o)]; // fim de tarde de tempestade e, lá no fundo, noite
  for (const [n, o] of [["cratab", D], ["cratad", D], ["cratap", D], ["cratan", N]]) { const l = CENARIOS[n].l; l.splice(1, 0, faz(o)); l.push(faz(Object.assign({ perto: 1 }, o))); } ESCURAS.cratera = 1; }

// ------------------------------------------------------------------ terra que se mexe: o montinho e a crista correndo por cima dele
function monteCr(x, y, w, h, semente) { // terra revirada, mais alta no meio
  const k = V.c; x = Math.round(x); y = Math.round(y); const s = (semente || 0) * 1.7; for (let i = -w; i <= w; i += 2) { const f = 1 - (i / w) * (i / w), a = Math.round(h * f * (.86 + Math.sin(i * .31 + s) * .1 + Math.sin(i * .83 + s * 2) * .08)); if (a < 1) continue; k.fillStyle = TERRA_CR[3]; k.fillRect(x + i, y - a - 1, 2, a + 4); k.fillStyle = TERRA_CR[0]; k.fillRect(x + i, y - a, 2, a + 1); k.fillStyle = TERRA_CR[1]; k.fillRect(x + i, y - a, 2, Math.ceil(a * .4)); if ((i * 7 + 990) % 5 < 2) { k.fillStyle = TERRA_CR[2]; k.fillRect(x + i, y - a, 2, 1); } if ((i * 13 + 1300) % 11 < 2 && a > 5) { k.fillStyle = TERRA_CR[(i * 3 + 300) % 2 ? 2 : 3]; k.fillRect(x + i, y - a + 3 + (i * 5 + 500) % Math.max(1, a - 4), 2, 2); } }
}
function cristaCr(x, y, dir, h, treme) { const k = V.c, H = tam("talpa", 24)[1], X = Math.round(x), Y = Math.round(y); k.save(); k.beginPath(); k.rect(0, 0, V.W, Y - 2); k.clip(); spr("talpa", 24, X + (treme ? (J.t & 2 ? 1 : -1) : 0), Y + H - Math.round(h), dir < 0); k.restore(); }
const cavaFx = (x, y, n) => { for (let i = 0; i < (n || 1); i++) J.fx(0, x + sorte(-14, 14), y - 3, { cor: escolha(TERRA_CR), tam: 2 + (Math.random() * 2 | 0), vx: sorte(-1.4, 1.4), vy: sorte(-3, -1), g: .18, vida: 28 }); };
class TerraoCr { // torrão que voa em arco
  constructor(x, y, vx, vy, d) { Object.assign(this, { x, y, vx, vy, d: d || 7, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .16; this.x += this.vx; this.y += this.vy; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, false, true) : null, b = acertou(this, 5, 8) && J.jog.ferir(this.d, this.x); if (p != null || b || this.t > 200) { this.morto = true; jorra(this.x, this.y - 3, 6, 2, TERRA_CR, { tam: 2, vida: 26 }); } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), g = this.t >> 2 & 1; k.fillStyle = TERRA_CR[3]; k.fillRect(x - 5, y - 8, 10, 9); k.fillStyle = TERRA_CR[0]; k.fillRect(x - 4, y - 7, 8, 7); k.fillStyle = TERRA_CR[1]; k.fillRect(x - 3 + g, y - 6, 4, 3); k.fillStyle = TERRA_CR[2]; k.fillRect(x - 2 + g, y - 6, 2, 1); }
}
class PedraCr { // pedra com veio de ouro, arremessada: a sombra mostra onde cai
  constructor(x, y, X, n, d) { Object.assign(this, { x, y, X, t: 0, n, d: d || 9, vx: (X - x) / n, vy: -.085 * n, proj: true, sempre: true, largo: true }); this.yf = J.jog.y; const p = J.mapa.piso(lim(X, 4, J.mapa.w * T - 4), y, y + 400, false, true); if (p != null) this.yf = p; this.vy = (this.yf - y) / n - .085 * n; }
  passo() { this.t++; this.vy += .17; this.x += this.vx; this.y += this.vy; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, false, true) : null, b = acertou(this, 11, 22) && J.jog.ferir(this.d, this.x, true); if (p != null || b || this.t > 240) { this.morto = true; Som.fx("pedra"); J.trem(4); jorra(this.x, this.y - 8, 14, 3.2, ["#4c4c58", "#7c7c88", ...OURO_CR], { tam: 3, vida: 44 }); if (this.brinde && Math.random() < .4) J.novo(new Item(this.x, this.y - 10, 11, { cai: 1 })); } }
  desenhar(c) { const k = V.c, w = 5 + Math.round(12 * lim(this.t / this.n, 0, 1)), X = Math.round(this.X - c.x), Y = Math.round(this.yf - c.y); k.fillStyle = J.t & 4 ? "#ff5a34" : "#5c1c0c"; k.fillRect(X - w, Y - 1, w * 2, 2); spr("obj_garimpo2", 2, this.x - c.x, this.y - c.y + 2, false, { esc: .8, giro: this.t * .14 * (Math.sign(this.vx) || 1) }); }
}

// ------------------------------------------------------------------ os degraus: deslizamento, jato d'água e cesto de corda
class BalsaCr extends Calmo { // a iguana da poça: espera na beira de quem chega e leva para o outro lado
  constructor(x, y, o) { super(x, y, Object.assign({ v: 1.25 }, o)); this.pausa = 0; this.meio = (this.x0 + this.x1) / 2; }
  passo() {
    const j = J.jog, em = j.plat === this; if (this.foge <= 0 && Math.abs(j.x - this.cx) < 460) {
      if (em) { if (!this.leva) { this.leva = this.cx < this.meio ? 1 : -1; this.pausa = 16; } const fim = this.leva > 0 ? this.x1 - 2 : this.x0 + 2; if ((fim - this.cx) * this.leva <= 2) this.pausa = 30; else if (this.pausa <= 0) this.dir = this.leva; }
      else { this.leva = 0; const s = j.x < this.meio ? -1 : 1, X = s < 0 ? this.x0 + 2 : this.x1 - 2; if (Math.abs(X - this.cx) > 3) { if (j.chao || Math.abs(j.x - this.cx) > 90) { this.dir = Math.sign(X - this.cx); this.pausa = 0; } } else { this.dir = -s; this.pausa = 90; } }
    } super.passo();
  }
}
class RolaCr { // pedra que desce rolando; um dardo quebra
  constructor(x, y, dir, d) { Object.assign(this, { x, y, dir, t: -(d || 0), vx: dir * 2.5, vy: 0, g: 0, mw: 14, alt: 28, proj: true, sempre: true, largo: true }); }
  levar(t) { if (this.t < 0) return false; this.quebra(1); return true; }
  quebra(b) { if (this.morto) return; this.morto = true; Som.fx("pedra"); jorra(this.x, this.y - 12, 18, 3.4, ["#4c4c58", "#7c7c88", ...OURO_CR], { tam: 3, vida: 46 }); if (b) { Esp.soma(2); J.novo(new Item(this.x, this.y - 14, 11, { cai: 1 })); } }
  passo() { this.t++; if (this.t < 0) return; this.vy = Math.min(7, this.vy + .3); this.x += this.vx; this.y += this.vy; this.g += this.vx * .07; const m = J.mapa, p = m.piso(lim(this.x, 3, m.w * T - 4), this.y - 14, this.y + 8, false, true); if (p != null && this.vy >= 0) { if (this.vy > 3) { Som.fx("pedra", .2); J.trem(3); this.vy *= -.25; } else this.vy = 0; this.y = p; } if (this.t % 7 === 0 && this.vy === 0) J.fx(14, this.x - this.dir * 10, this.y - 2, { vida: 14 }); if (acertou(this, 12, 24) && J.jog.ferir(11, this.x, true)) return this.quebra(); if (this.t > 230 || m.cheio(this.x + this.dir * 14, this.y - 18) || this.y > m.h * T) this.quebra(); }
  desenhar(c) { if (this.t >= 0) spr("obj_garimpo2", 2, this.x - c.x, this.y - c.y + 1, false, { giro: this.g }); }
}
class DeslizaCr { // o barranco solta pedras atrás de quem passa
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n || 3, sempre: true }); }
  passo() { const j = J.jog; if (j.x < this.x || !j.chao || Math.abs(j.y - this.y) > 90) return; this.morto = true; if (j.x > this.x + 160) return; J.trem(9); Som.fx("estrondo"); J.aviso(P("O BARRANCO ESTÁ CAINDO! PULE AS PEDRAS OU ATIRE NELAS!", "THE SLOPE IS COMING DOWN! JUMP THE BOULDERS OR SHOOT THEM!")); for (let i = 0; i < this.n; i++) { const x = Math.max(20, J.cam.x - 24), p = J.mapa.piso(x, 0, J.mapa.h * T, false, true); J.novo(new RolaCr(x, (p == null ? j.y : p) - 4, 1, 20 + i * 62)); } }
  desenhar() { }
}
class JatoCr { // canhão d'água: desmancha barranco e empurra gente. Um tiro nele fecha a torneira
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || -1, L: (o.l || 11) * T, t: o.fase || 0, off: 0, mw: 16, alt: 60, inimigo: true, largo: true, k: 0 }); }
  get fora() { return this.off > 0; }
  levar(t) { if (this.off > 0) return false; this.off = 600; Som.fx("lataria"); jorra(this.x + this.dir * 20, this.y - 50, 14, 2.6, LAMA_CR, { tam: 2, vida: 34 }); if (!JatoCr.disse) { JatoCr.disse = 1; J.aviso(P("TORNEIRA FECHADA! PASSE ENQUANTO ELE NÃO VOLTA.", "VALVE SHUT! GET PAST BEFORE IT COMES BACK.")); } return true; }
  passo() {
    const j = J.jog, longe = Math.abs(j.x - this.x) > 420; if (this.off > 0) { this.off--; this.k = aprox(this.k, 0, .08); return; } if (longe) return; const f = ++this.t % 190; this.on = f > 78; this.k = aprox(this.k, this.on ? 1 : 0, .07); if (f === 46) Som.fx("bolha", .3); if (this.on && f % 24 === 0) Som.fx("areia", .25); if (this.k < .3) return;
    const d = (j.x - this.x) * this.dir, y = this.boca(); if (d > 10 && d < this.L * this.k && j.y > y - 4 && j.y - j.alt < y + 16 && j.est !== "morto") { const n = j.x + this.dir * 2.3; if (!J.mapa.cheio(n + this.dir * j.mw, j.y - 12)) j.x = n; if (!JatoCr.viu) { JatoCr.viu = 1; J.aviso(P("O JATO EMPURRA! AGACHE, ESPERE PARAR OU ATIRE NO CANHÃO.", "THE JET PUSHES YOU! DUCK, WAIT, OR SHOOT THE CANNON.")); } }
    for (const e of J.ents) if (e !== this && e.inimigo && !e.grande && !e.chefe && e.levar && e.mw && !e.morto) { const q = (e.x - this.x) * this.dir; if (q > 10 && q < this.L * this.k && Math.abs(e.y - this.y) < 26 && e.alt > 24) { e.x += this.dir * 1.6; } }
    if (this.t % 2 === 0) J.fx(0, this.x + this.dir * this.L * this.k, y + sorte(-6, 10), { cor: escolha(LAMA_CR), tam: 2, vx: -this.dir * sorte(0, 1.4), vy: sorte(-2, .5), g: .16, vida: 26 });
  }
  boca() { return this.y - 49; }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y; if (x < -260 || x > V.W + 260) return; spr("obj_garimpo", 3, x, y + 2, this.dir < 0); if (this.k <= 0) return; const k = V.c, X = x + this.dir * 36, Y = this.boca() - c.y, L = this.L * this.k - 30, n = Math.max(0, Math.floor(L / 3));
    for (let i = 0; i < n; i++) { const q = i / n, h = 4 + q * 10, s = Math.sin(i * .4 - J.t * .7) * q * 2, a = Math.round(X + this.dir * i * 3), b = Math.round(Y + q * q * 16 + s); k.fillStyle = LAMA_CR[2]; k.fillRect(a - 1, b - Math.round(h / 2) - 1, 3, Math.round(h) + 2); k.fillStyle = LAMA_CR[0]; k.fillRect(a - 1, b - Math.round(h / 2), 3, Math.round(h)); k.fillStyle = ((i >> 1) * 5 + 999 - J.t * 3 % 990) % 11 < 4 ? LAMA_CR[3] : LAMA_CR[1]; k.fillRect(a - 1, b - Math.round(h / 4) + ((i * 7 >> 2) % 3 - 1), 3, Math.max(1, Math.round(h / 3))); }
  }
}
class CestoCr { // cesto de corda: sobe e desce sozinho
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, y1: o.y1 * T, per: o.per || 260, t: o.fase || 0, pw: 20, pa: 0, dx: 0, dy: 0, plataforma: true, largo: true, sempre: true }); }
  passo() { const y = this.y; this.t++; this.y = this.y0 + (this.y1 - this.y0) * (1 - Math.cos(this.t / this.per * Math.PI * 2)) / 2; this.dy = this.y - y; if (this.t % 60 === 0 && Math.abs(J.jog.x - this.x) < 200) Som.fx("corda", .1); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (x < -40 || x > V.W + 40) return; for (let q = y - 60; q > -4; q -= 4) { k.fillStyle = "#4c3418"; k.fillRect(x - 2, q - 3, 5, 4); k.fillStyle = q % 8 ? "#c8a060" : "#a87c40"; k.fillRect(x - 1, q - 3, 3, 3); } spr("obj_garimpo", 2, x, y + 33); }
}
class AndaimeCr { // chapa pendurada por duas cordas: dá para subir
  constructor(x, y) { Object.assign(this, { x, y, longe: true, largo: true, sempre: true }); }
  passo() { }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (x < -60 || x > V.W + 60) return; for (const d of [-37, 35]) for (let q = y - 1; q > -4; q -= 4) { k.fillStyle = "#3c2810"; k.fillRect(x + d - 1, q - 3, 4, 4); k.fillStyle = q % 8 ? "#a87c40" : "#7c5828"; k.fillRect(x + d, q - 3, 2, 3); } spr("obj_garimpo2", 3, x, y + 16); }
}
class LampCr { // poste de luz do garimpo. na galeria, é o lampião da escora
  constructor(x, y, o) { Object.assign(this, { x, y, q: o && o.q, t: x % 50, longe: true, largo: true, sempre: true }); this.luz = this.q === "escora" ? [0, -76, 74] : [0, -88, 90]; }
  passo() { this.t++; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -90 || x > V.W + 90) return; if (this.q === "escora") spr("obj_garimpo2", 5, x, y + 3); else spr("obj_garimpo", 6, x, y + 3); if (V.tinta) return; if (this.q === "escora") halo(x, y - 76, 12 + Math.sin(this.t * .1) * 2, "#ffd070"); else for (const d of [-20, 20]) halo(x + d, y - 90, 10 + Math.sin(this.t * .07 + d), "#fff0b0"); }
}
class EscuroCr { // na galeria só dá para ver em volta da gente e dos lampiões
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, k: 0, naFrente: true, largo: true, sempre: true }); }
  passo() { const x = J.jog.x; this.k = lim(Math.min((x - this.x0) / 140, (this.x1 - x) / 140), 0, 1); }
  desenhar(c) {
    if (this.k <= 0 || V.tinta) return; const j = J.jog, k = V.c, B = 8, luz = [[j.x - c.x, j.y - c.y - 24, 78]]; for (const e of J.ents) if (e.luz && Math.abs(e.x - c.x - V.W / 2) < V.W / 2 + 90) luz.push([e.x - c.x + e.luz[0], e.y - c.y + e.luz[1], e.luz[2]]);
    for (let y = 0; y < V.H; y += B) { let ini = 0, ant = -1; for (let x = 0; x <= V.W; x += B) { let n = -1; if (x < V.W) { let f = 9; for (const [a, b, r] of luz) f = Math.min(f, Math.hypot(x + 4 - a, y + 4 - b) / r); n = Math.round(lim((f - .8) * 18, 0, 11) * this.k); } if (n !== ant) { if (ant > 0) { k.fillStyle = xadrez(ant, "#08040c"); k.fillRect(ini, y, x - ini, B); } ini = x; ant = n; } } }
  }
}

// ------------------------------------------------------------------ fósseis para achar: os cinco são de bichos que garimpeiro já encontrou de verdade
class AchadoCr {
  constructor(x, y, o) { Object.assign(this, { x, y, id: o.id, t: o.id * 37, largo: true, longe: true }); }
  passo() {
    this.t++; const j = J.jog; if (Math.abs(j.x - this.x) > 18 || Math.abs(j.y - this.y) > 34 || j.est === "morto") return; this.morto = true; CRAT.achados.add(this.id); const n = CRAT.achados.size, N = CRAT.total, q = T_(FOSSIL_CR[this.id]); Som.fx("item"); Som.fx("osso"); jorra(this.x, this.y - 10, 16, 2.4, [...TERRA_CR, "#fff0c8"], { tam: 2, vida: 40 }); Esp.soma(8);
    if (n === N) { J.vidas++; Som.fx("vida"); J.aviso(P("COLEÇÃO COMPLETA! " + q + ". VIDA EXTRA!", "FULL COLLECTION! " + q + ". EXTRA LIFE!")); } else J.aviso(P("FÓSSIL " + n + " DE " + N + ": " + q, "FOSSIL " + n + " OF " + N + ": " + q));
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_fosseis", 6, x + 18, y + 2, false, { esc: .9 }); spr("obj_fosseis", this.id, x, y + 2 - (this.t % 80 < 40 ? 0 : 1)); if (V.tinta) return; const f = this.t % 90; if (f < 24) { halo(x - 8 + (f >> 1), y - 14, 5, "#fff6c0"); } }
}
class BarreiraCr { // o desmoronamento que só abre com o osso do amigo
  constructor(x, y) { Object.assign(this, { x, y, n: 0, t: 0, largo: true, sempre: true, longe: true }); }
  passo() { const j = J.jog, a = J.mapa.parceiro; this.t++; if (this.ab) return; if (j.x > this.x + 40) { this.ab = 1; return; } if (j.x > this.x - 34) { j.x = this.x - 34; if (j.vx > 0) j.vx = 0; } if (!a || a.est === "espera" || Math.abs(j.x - this.x) > 130 || Math.abs(a.x - this.x) > 170) return; if (!this.vez) { this.vez = 1; this.t = 0; a.diz(P("PERA AÍ! DEIXA COM O MEU FÓSSIL.", "HOLD ON! LET MY FOSSIL HANDLE IT."), 120); } if (this.t === 50 || this.t === 100) { a.arremessa(this); } if (this.t === 74 || this.t === 124) { this.n++; J.trem(9); Som.fx("pedra"); Som.fx("quebra"); jorra(this.x, this.y - 40, 26, 4, ["#4c4c58", "#7c7c88", ...TERRA_CR, ...OURO_CR], { tam: 3, vida: 56 }); if (this.n > 1) { this.ab = 1; Som.fx("estrondo"); J.novo(new Item(this.x, this.y - 40, 1, { cai: 1 })); J.novo(new Item(this.x + 22, this.y - 40, 11, { cai: 1 })); a.diz(P("ABRIU! PODE PASSAR.", "IT IS OPEN! GO AHEAD."), 90); } } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 2; if (this.ab) { for (const d of [-26, 24]) spr("obj_garimpo2", 2, x + d, y, false, { esc: .5 }); return; } const P_ = this.n ? [[-16, 0, 1], [14, 0, .9], [0, -24, .9]] : [[-18, 0, 1.1], [16, 0, 1], [0, -26, 1], [-14, -48, .9], [12, -52, .95], [0, -74, .8]]; for (const [a, b, e] of P_) spr("obj_garimpo2", 2, x + a, y + b, a > 0, { esc: e, giro: a * .1 }); }
}

// ------------------------------------------------------------------ o Henrique anda junto: joga o osso em quem ameaça e manda caixa na hora do aperto
class OssoCr extends Osso { constructor(a, j, alvo) { super(a.x, a.y, alvo, j); } }
class HenriqueCr extends ParceiroC {
  constructor(x, y) { SIT.salvas = new Set(); super(x, y); SIT.rastro = []; this.q = J.quem === "henrique" ? "andre" : "henrique"; this.osT = 200; this.casa = x; const passou = J.jog.x > x + 40; this.est = passou ? "segue" : "espera"; this.x = passou ? J.jog.x - 30 : x; this.y = passou ? J.jog.y : y; this.dir = 1; }
  arremessa(a) { const s = Math.sign(a.x - this.x) || 1; this.dir = s; this.jogaT = 26; J.novo(new OssoCr(a, { x: this.x, y: this.y, dir: s, get alt() { return 50; } }, null)); }
  passo() {
    const j = J.jog, F = J.mapa.comporta; if (F && F.est === 4) return this.nadando(j, F); if (F && F.est === 3) { this.t++; if (this.falaT > 0) this.falaT--; const X = F.x - 24, d = X - this.x, y = this.y; this.v = Math.abs(d) > 4 ? lim(d * .2, -4.4, 4.4) : 0; this.x += this.v; this.an += Math.abs(this.v) * .075; this.y = Math.abs(d) < 90 ? aprox(this.y, F.y, 5) : Math.min(this.y, F.base); if (Math.abs(this.y - F.y) < 6) this.y = F.y; this.vy = this.y === F.y ? 0 : this.y - y; if (this.v) this.dir = Math.sign(this.v); else this.dir = -1; return; }
    if (this.est === "espera") {
      this.t++; this.v = this.vy = 0; if (this.falaT > 0) this.falaT--; const d = j.x - this.x; if (!this.ola) { if (this.t % 46 === 0 && Math.abs(d) < 260) { Som.fx("areia", .1); cavaFx(this.x + 14, this.y, 2); } if (d > -120) { this.ola = this.t; this.dir = -1; Som.fx("item"); this.diz(this.q === "henrique" ? P("GALERA! VEM VER! TEM FÓSSIL AQUI, E NÃO É POUCO!", "FOLKS! COME SEE! THERE ARE FOSSILS HERE, LOTS OF THEM!") : P("ATÉ QUE ENFIM! ACHEI UM MONTE DE FÓSSIL PARA VOCÊ!", "FINALLY! I FOUND A PILE OF FOSSILS FOR YOU!"), 170); } return; }
      if (this.t === this.ola + 176) this.diz(P("ELES ACHARAM CAVANDO OURO E JOGARAM FORA! EU VOU COM VOCÊ.", "THEY DUG THEM UP LOOKING FOR GOLD AND THREW THEM OUT! I AM COMING WITH YOU."), 190); if (this.t > this.ola + 210 || d > 60) { this.est = "segue"; SIT.rastro = []; } return;
    }
    super.passo(); if (this.osT > 0) this.osT--; else if (!J.cena && this.t % 20 === 0 && !(this.jogaT > 0)) { const e = J.ents.filter(e => e.inimigo && e.levar && !e.fora && !e.morto && !e.invulneravel && !e.surdo && !(e.chefe && /espera|entra|fundo/.test(e.est)) && Math.abs(e.x - this.x) < 200 && Math.abs(e.y - this.y) < 60 && !(e instanceof JatoCr)).sort((a, b) => Math.abs(a.x - this.x) - Math.abs(b.x - this.x))[0]; if (e) { this.osT = [420, 520, 640][J.dif]; this.dir = Math.sign(e.x - this.x) || 1; this.jogaT = 26; J.novo(new OssoCr(this, this, e)); if (Math.random() < .4) this.diz(P("SEGURA O FÓSSIL!", "CATCH THIS FOSSIL!"), 70); } }
  }
  nadando(j, F) { // vem atrás pelo mesmo caminho, na água e no deque
    this.t++; if (this.falaT > 0) this.falaT--; const R = this.R || (this.R = []), u = R[R.length - 1], B = J.mapa.lagoa, oy = this.y; if (!u || Math.hypot(u[0] - j.x, u[1] - j.y) > 2) R.push([j.x, j.y]); if (R.length > 60) R.shift(); const a = R[Math.max(0, R.length - 16)], deque = B && B.chegou && !j.nada, d = deque ? Math.max(B.lx + 30, j.x - 34) - this.x : R.length > 15 ? a[0] - this.x : 0;
    if (Math.abs(d) > 420) this.x = a[0]; this.v = Math.abs(d) < 2 ? 0 : lim(d * .16, -4, 4); this.x += this.v; if (deque) this.y = this.x > B.lx - 4 ? aprox(this.y, B.y, 4) : aprox(this.y, F.n + 14, 2); else if (R.length > 15) this.y = aprox(this.y, a[1], 3); const m = this.mol; this.mol = this.y > F.n + 10 && !(B && this.x > B.lx + 14); if (this.mol !== !!m) { J.fx(13, this.x, F.n); Som.fx("splash", .5); }
    this.vy = this.mol ? 0 : this.y - oy; this.an += this.mol ? Math.abs(this.v) * .05 + .03 : Math.abs(this.v) * .075; if (Math.abs(this.v) > .5) viraC(this, Math.sign(this.v)); else if (Math.abs(j.x - this.x) > 14) viraC(this, Math.sign(j.x - this.x)); this.festa = J.fimT ? 1 : 0;
  }
  ajuda(j, f) { if (this.cd > 0 || J.cena || f.est === "espera") return; const mal = j.vida < j.vidaMax * .42; if (!mal && this.t % 700 !== 0) return; this.cd = [620, 820, 1000][J.dif]; const q = mal ? 7 : j.muni[0] < 16 ? 0 : 1; J.novo(new EntregaC(this.x, this.y - 50, j.x + (j.x < f.x ? -26 : 26), q)); this.jogaT = 24; this.diz(mal ? P("SEGURA! TAVA NA MINHA MOCHILA!", "CATCH! IT WAS IN MY BACKPACK!") : P("TOMA, MUNIÇÃO!", "HERE, MORE DARTS!"), 90); Som.fx("mola"); }
  desenhar(c) { if (this.est === "espera" && !this.ola) { const x = this.x - c.x, y = this.y - c.y; if (x < -60 || x > V.W + 60) return; spr(this.q, 11, x, y + (this.t % 46 < 8 ? 1 : 0), false); return; } const x = this.x - c.x, y = this.y - c.y; if (x < -70 || x > V.W + 70) return; if (this.mol) { const n = "nada_" + this.q, vai = Math.abs(this.v) > .4; if (window.ARTE.spr[n]) spr(n, vai ? Math.floor(this.an) & 3 : 7, x, y + (vai ? 6 : 24), this.dir < 0); if (this.falaT > 0 && !V.tinta) balao(lim(x, 90, V.W - 90), y - 40, this.s); return; } if (this.jogaT > 0) this.jogaT--; const q = this.festa ? 20 + (J.t >> 4 & 1) : this.jogaT > 0 ? (this.jogaT > 13 ? 21 : 15) : Math.abs(this.vy) > 2.4 ? (this.vy < 0 ? 9 : 10) : Math.abs(this.v) > .4 ? Math.floor(this.an * 1.5) % 8 : 8; spr(this.q, q, x, y, this.dir < 0); if (this.falaT > 0 && !V.tinta) balao(lim(x, 90, V.W - 90), y - 58, this.s); }
}

// ------------------------------------------------------------------ os lagartos que beberam da poça errada
class TeiuCr extends Bicho { // teiú de duas caudas: corre deitado, levanta para perseguir e chicoteia com as duas
  constructor(x, y, o) { super(x, y, 22, 30, [4, 5, 6][J.dif]); Object.assign(this, { dir: (o && o.dir) || -1, raioR: ((o && o.raio) || 4) * T, largo: true, n: 0, come: o && o.come }); }
  zangar() { this.viu = 1; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "ronda") { if (this.isca(200)) return; if (this.ve(this.viu ? 250 : 168, 60)) { this.viu = 1; espera_(this, "ergue"); Som.fx("teiu"); this.dir = Math.sign(dx) || 1; if (!TeiuCr.disse) { TeiuCr.disse = 1; J.aviso(P("TEIÚ DE DUAS CAUDAS! PULE O CHICOTE.", "A TWO-TAILED TEGU! JUMP OVER THE WHIP.")); } return; } return this.ronda(.75); }
    if (e === "ergue") { this.vx = 0; this.encara(dx); this.grav(); if (this.t > 28 / v) espera_(this, "corre"); return; }
    if (e === "corre") { this.vx = this.dir * 2.3 * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 16, this.y - 2, { vida: 14 }); Som.fx("passinho", .1); } if (this.parede || this.beira(this.dir) || this.t > 96 || Math.sign(dx) !== this.dir && a > 46) { this.vx = 0; espera_(this, "volta"); return; } if (a < 72 && Math.abs(j.y - this.y) < 50 && this.t > 8) espera_(this, this.n++ % 2 ? "bote" : "rabo"); return; }
    if (e === "bote") { this.vx = this.t > 11 && this.t < 19 ? this.dir * 3.2 : 0; if (this.beira(this.dir)) this.vx = 0; this.grav(); if (this.t === 14) { Som.fx("morde"); } if (this.t > 12 && this.t < 21 && Math.sign(dx) === this.dir && a < 50 && j.y > this.y - 40) j.ferir(11, this.x, true); if (this.t > 38) espera_(this, "volta"); return; }
    if (e === "rabo") { this.vx = 0; this.grav(); if (this.t === 3) Som.fx("teiu", .3); if (this.t === 22) { Som.fx("lanca"); J.fx(14, this.x + this.dir * 40, this.y - 4); } if (this.t > 21 && this.t < 28 && a < 66 && j.y > this.y - 22) j.ferir(10, this.x, true); if (this.t > 46) espera_(this, "volta"); return; }
    this.vx = aprox(this.vx, 0, .2); this.grav(); if (this.t > 50 / v) espera_(this, "ronda");
  }
  desenhar(c) { let q; const e = this.est, t = this.t; if (this.dorme > 0) q = 11; else if (this.tonto > 0) q = 10; else if (e === "ergue") q = 5; else if (e === "corre") q = 6 + (Math.floor(this.an * 1.2) & 1); else if (e === "bote") q = t < 11 ? 4 : t < 24 ? 8 : 4; else if (e === "rabo") q = t < 21 ? 5 : t < 32 ? 9 : 4; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2.4) & 3 : 4; this.ponto("teiu", q, { x: c.x, y: c.y - 2 }); }
}
class CalangoCr extends Bicho { // calango de seis patas: anda no teto e cai em cima de quem passa
  constructor(x, y, o) { super(x, y, 12, 18, [1, 2, 2][J.dif]); Object.assign(this, { dir: (o && o.dir) || -1, raioR: 5 * T, teto: !!(o && o.teto) }); if (this.teto) this.est = "gruda"; }
  zangar() { this.viu = 1; if (/gruda|treme/.test(this.est)) { espera_(this, "cai"); this.vy = 1; } }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "gruda") { this.vy = 0; if (this.t % 200 < 60) this.dir = Math.sign(dx) || 1; if (a < 58 && j.y > this.y - 20 && j.est !== "morto") { espera_(this, "treme"); Som.fx("calango"); if (!CalangoCr.disse) { CalangoCr.disse = 1; J.aviso(P("OLHE PARA CIMA! OS CALANGOS DE SEIS PATAS ANDAM NO TETO.", "LOOK UP! THE SIX-LEGGED LIZARDS WALK ON THE CEILING.")); } } return; }
    if (e === "treme") { if (this.t % 4 === 0) J.fx(0, this.x + sorte(-12, 12), this.y + 4, { cor: escolha(TERRA_CR), tam: 2, vy: 1, g: .1, vida: 24 }); if (this.t > 24 / v) { espera_(this, "cai"); this.vy = .6; } return; }
    if (e === "cai") { this.vx = aprox(this.vx, 0, .05); this.grav(); if (this.toca(10, 18) && j.ferir(9, this.x)) this.viu = 1; if (this.chao) { this.viu = 1; Som.fx("caixa", .2); J.fx(14, this.x, this.y - 2); espera_(this, "volta"); } return; }
    if (e === "ronda") { if (this.ve(this.viu ? 230 : 180, 70)) { this.viu = 1; Som.fx("calango", .5); this.dir = Math.sign(dx) || 1; espera_(this, "corre"); return; } return this.ronda(1.1); }
    if (e === "corre") { this.vx = this.dir * 2.7 * v; this.grav(); this.an += .26; if (this.toca(8, 16) && j.ferir(7, this.x)) { espera_(this, "volta"); return; } if (this.parede || this.beira(this.dir) || this.t > 80 || Math.sign(dx) !== this.dir && a > 60) { this.vx = 0; espera_(this, "volta"); return; } if (a < 92 && a > 40 && this.t > 10 && Math.sign(dx) === this.dir) espera_(this, "arma"); return; }
    if (e === "arma") { this.vx = 0; this.grav(); if (this.t > 14 / v) { espera_(this, "bote"); this.vy = -4; this.vx = this.dir * 3.1; this.chao = false; Som.fx("mola", .1); } return; }
    if (e === "bote") { this.grav(); if (this.toca(8, 18) && j.ferir(9, this.x, true)) this.vx *= -.3; if (this.chao && this.t > 4) espera_(this, "volta"); return; }
    this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > 56 / v) espera_(this, "ronda");
  }
  desenhar(c) { let q; const e = this.est; if (this.dorme > 0) q = this.chao ? 11 : 9; else if (this.tonto > 0) q = 10; else if (/gruda|treme/.test(e)) { const o = this.pisca & 1 ? { tinta: "#ffffff" } : {}; return spr("calango", 8, this.x - c.x + (e === "treme" ? (this.t & 2 ? 1 : -1) : 0), this.y - c.y, this.dir < 0, o); } else if (e === "cai") q = 9; else if (e === "arma") q = 5; else if (e === "bote") q = this.t < 12 ? 6 : 7; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2) & 3 : 4; this.ponto("calango", q, { x: c.x, y: c.y - 1 }); }
}

// ------------------------------------------------------------------ o chefe do garimpo e a escavadeira dele
class EscavCr {
  constructor(x, y, o) { Object.assign(this, { x, y, mw: 56, alt: 90, chefe: true, inimigo: true, carro: true, largo: true, sempre: true, est: "espera", dir: -1, t: 0, an: 0, vx: 0, n: 0, A: [o.x0 * T, o.x1 * T], nome: P("A ESCAVADEIRA", "THE EXCAVATOR"), vidaMax: [48, 68, 82][J.dif] }); this.vd = this.vidaMax; J.mapa.escav = this; }
  get fora() { return this.vd <= 0; }
  partes() { return /espera|fala/.test(this.est) || this.fora ? [] : [[this.x - this.dir * 8, this.y, 56, 88], ...(this.est === "presa" ? [[this.x + this.dir * 110, this.y, 50, 40]] : [])]; }
  levar(t, f) { if (/espera|fala/.test(this.est) || this.vd <= 0) return false; this.pisca = 7; this.vd -= Math.min(f, 3) * (this.est === "presa" ? 1.6 : .7); if (t !== "dardo") Som.fx("acerto"); if (this.vd <= 0) this.caiu(); return true; }
  caiu() { this.vd = 0; espera_(this, "fim"); J.nocautes += 2; Som.fx("quebra"); Som.fx("estrondo"); Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.trava = null; J.foco = null; J.cena = false; J.chefe = this.antes || null; J.mapa.fera = null; this.inimigo = false; J.trem(13); jorra(this.x, this.y - 60, 40, 4.6, ["#ffc434", "#a86c14", "#5c5c64", "#ffffff"], { tam: 3, vida: 66 }); J.novo(new Fujao(this.x + 20, this.y - 4, { k: 8, dir: 1, fala: P("EU SÓ QUERIA FICAR RICO!", "I JUST WANTED TO GET RICH!") })); J.novo(new Item(lim(this.x - this.dir * 96, this.A[0] + 20, this.A[1] - 20), J.cam.y + 20, 7, { cai: 1 })); J.aviso(P("A MÁQUINA PAROU! MAS... QUEM FEZ AQUELE TÚNEL ALI?", "THE MACHINE STOPPED! BUT... WHO DUG THAT TUNNEL OVER THERE?")); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est, t = this.t, [A, B] = this.A, d = this.dir;
    if (e === "espera") { if (j.x > A + 130 && j.x < B && j.chao && j.est !== "morto") { espera_(this, "fala"); this.antes = J.chefe; J.chefe = this; J.mapa.fera = this; J.trava = this.A.slice(); Som.musica("tensoh"); this.x = B + 150; for (const q of J.ents) if (q.inimigo && q !== this && !q.chefe && Math.abs(q.x - j.x) < 560) q.morto = true; } return; }
    if (e === "fim") { if (t % 20 === 0) J.fx(14, this.x - 30 * d, this.y - 110, { vy: -.8, vida: 40 }); return; } muniCai(this);
    if (e === "fala") { J.cena = true; J.foco = { x: B - 120, y: this.y - 70 }; if (t === 8) Som.fx("buzina"); this.vx = this.x > B - 84 ? -1.9 : 0; this.x += this.vx; this.an += .1; if (t % 20 === 0) Som.fx("motoral", .1); if (t === 60) J.aviso(P("\"SAI DO MEU BURACO! ESSE OURO É MEU!\"", "\"GET OUT OF MY HOLE! THAT GOLD IS MINE!\"")); if (t > 160) { J.cena = false; J.foco = null; espera_(this, "mira"); J.aviso(P("PULE A CONCHA! QUANDO ELA FICAR PRESA NO CHÃO, ATIRE.", "JUMP THE BUCKET! WHEN IT GETS STUCK IN THE GROUND, SHOOT.")); } return; }
    if (e === "mira") { const atras = Math.sign(dx) !== d; if (atras && t > 46) { this.dir = -d; this.t = 0; Som.fx("lataria", .3); return; } this.vx = atras ? 0 : a > 150 ? d * (a > 240 ? 1.9 : 1.1) * v : a < 84 ? -d * .8 * v : 0; this.anda_(); if (!atras && t > 62 / v && (a < 236 || t > 240)) { this.n++; espera_(this, ["esmaga", "varre", "esmaga", "joga"][this.n % 4]); Som.fx("motoral"); } return; }
    if (e === "esmaga") { const E = Math.round(46 / v); this.vx = t < E && a > 130 ? d * 1.2 : 0; this.anda_(); if (t === E) { const x = this.x + d * 98; J.trem(12); Ctl.vibra(160); Som.fx("estrondo"); Som.fx("lataria"); jorra(x, this.y - 6, 26, 4, TERRA_CR, { tam: 3, vida: 46 }); if (Math.abs(j.x - x) < 40 && j.y > this.y - 70) j.ferir(14, this.x, true); for (const s of [-1, 1]) J.novo(new Abalo(x + s * 22, this.y, s, { dano: 10, v: 2.5 * v, vida: 80 })); this.sm = (this.sm || 0) + 1; } if (t > E + 26) { if (this.sm % 2 === 0) { espera_(this, "presa"); J.aviso(P("A CONCHA PRENDEU! ATIRE AGORA!", "THE BUCKET IS STUCK! SHOOT NOW!")); } else espera_(this, "mira"); } return; }
    if (e === "varre") { const E = Math.round(40 / v); this.vx = 0; this.anda_(); if (t === E) { Som.fx("lanca"); Som.fx("lataria", .3); } if (t > E && t < E + 14) { const u = dx * d; if (u > 30 && u < 178 && j.y > this.y - 26) j.ferir(12, this.x, true); } if (t > E + 44) espera_(this, "mira"); return; }
    if (e === "joga") { const E = Math.round(44 / v); this.vx = 0; this.anda_(); if (t === E) { Som.fx("lanca"); Som.fx("pedra"); const n = 2 + J.dif; for (let i = 0; i < n; i++) { const p = J.novo(new PedraCr(this.x + d * 70, this.y - 130, lim(j.x + (i - (n - 1) / 2) * 74 + j.vx * 14, A + 14, B - 14), 54 + i * 7)); p.brinde = 1; } } if (t > E + 50) espera_(this, "mira"); return; }
    this.vx = 0; if (t % 30 === 0) { Som.fx("motoral", .1); cavaFx(this.x + d * 150, this.y, 4); } if (t > [170, 145, 125][J.dif]) { espera_(this, "mira"); jorra(this.x + d * 150, this.y - 8, 18, 3, TERRA_CR, { tam: 3, vida: 44 }); Som.fx("quebra", .3); }
  }
  anda_() { const [A, B] = this.A; this.x = lim(this.x + this.vx, A + 64, B - 64); this.an += Math.abs(this.vx) * .05; if (this.vx && this.t % 24 === 0) Som.fx("motoral", .1); if (this.vx && this.t % 8 === 0) J.fx(14, this.x - Math.sign(this.vx) * 50, this.y - 2, { vida: 16 }); const j = J.jog; if (Math.abs(this.vx) > .5 && Math.abs(j.x - this.x) < 56 && j.y > this.y - 40) j.ferir(8, this.x, true); }
  desenhar(c) { const e = this.est, t = this.t, v = vel_(); if (e === "espera") return; const q = e === "fim" ? 7 : e === "presa" ? 6 : e === "esmaga" ? (t < 46 / v ? 2 : 3) : e === "varre" ? (t < 40 / v ? 4 : t < 40 / v + 24 ? 5 : 4) : e === "joga" ? (t < 44 / v ? 2 : t < 44 / v + 20 ? 3 : 0) : Math.floor(this.an * 3) % 6 === 0 ? 1 : 0, x = this.x - c.x, y = this.y - c.y + 3, o = this.pisca > 3 ? { tinta: "#ffffff" } : {}; spr("escav", q, x, y - (this.vx ? this.t >> 2 & 1 : 0) + (e === "presa" ? (t & 4 ? 1 : 0) : 0), this.dir < 0, o); if (V.tinta) return; if (e === "esmaga" && t < 46 / v && J.t & 4) { const X = Math.round(x + this.dir * 98); V.c.fillStyle = "#ff5a34"; V.c.fillRect(X - 26, y - 4, 52, 2); txt("!", X, y - 26, "verm", 1, "c"); } if (e === "varre" && t < 40 / v && J.t & 4) txt("!", x + this.dir * 90, y - 40, "verm", 1, "c"); }
}

// ------------------------------------------------------------------ a crista vermelha passa por baixo do chão: aviso de quem mora ali
class PassaCr {
  constructor(x, y, o) { Object.assign(this, { x, y, X: x, dir: o.dir || 1, txt: o.txt, t: -1, largo: true, sempre: true }); }
  passo() {
    const j = J.jog; if (J.trava) { this.morto = true; return; } if (this.t < 0) { if (j.x < this.X || !j.chao || J.cena) return; this.t = 0; this.x = this.dir > 0 ? J.cam.x - 60 : J.cam.x + V.W + 60; Som.fx("talpa2", .2); if (this.txt) J.aviso(this.txt); return; }
    this.t++; if (this.t < 40) { if (this.t % 10 === 0) J.trem(3); return; } this.x += this.dir * 3.5 * vel_(); const p = J.mapa.piso(lim(this.x, 4, J.mapa.w * T - 4), this.y - 60, this.y + 90, false, true); if (p != null) this.y = p; if (this.t % 3 === 0) cavaFx(this.x, this.y, 1); if (this.t % 12 === 0) { J.trem(3); Som.fx("areia", .1); } if (Math.abs(j.x - this.x) < 17 + j.mw && j.y > this.y - 18 && j.y < this.y + 10) j.ferir(10, this.x - this.dir * 6, true); if (this.dir > 0 ? this.x > J.cam.x + V.W + 90 : this.x < J.cam.x - 90) { if (this.t > 80) this.morto = true; }
  }
  desenhar(c) { if (this.t < 40) return; monteCr(this.x - c.x, this.y - c.y, 30, 7, this.t >> 2); cristaCr(this.x - c.x, this.y - c.y, this.dir, 30); }
}

// ------------------------------------------------------------------ TALPASSAURO: corpo magro, crista vermelha com chifre na ponta e garra de toupeira
class PlacaCr { // chapa de ferro: ele bate a cabeça nela. A chapa pula e cai em outro lugar
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, pw: 38, pa: 9, dx: 0, dy: 0, plataforma: true, largo: true, sempre: true, t: 0, vao: o.vao, chapa: true }); }
  bate() { this.voa = 1; this.t = 0; this.atravessa = true; const [A, B] = J.trava || [this.x - 200, this.x + 200], L = J.ents.filter(e => e.chapa && e !== this).map(e => e.X1 || e.x), P_ = [.16, .36, .62, .84].map(k => A + (B - A) * k).filter(q => Math.abs(q - this.x) > 90 && L.every(l => Math.abs(l - q) > 110)); this.X0 = this.x; this.X1 = P_.length ? escolha(P_) : this.x; Som.fx("panela"); Som.fx("lataria"); }
  passo() { this.t++; if (!this.voa) return; const k = this.t / 56, x = this.x; this.x = this.X0 + (this.X1 - this.X0) * k; this.y = this.y0 - Math.sin(Math.min(1, k) * Math.PI) * 120; if (this.t >= 56) { this.x = this.X1; this.y = this.y0; this.voa = 0; this.X1 = 0; this.atravessa = false; Som.fx("panela"); J.trem(5); jorra(this.x, this.y - 4, 12, 2.6, TERRA_CR, { tam: 2, vida: 30 }); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_garimpo2", 3, x, y + 4, false, this.voa ? { giro: this.t * .224 * Math.sign(this.X1 - this.X0 || 1) } : null); }
}
class AfundaCr { // a escavadeira abandonada some no chão quando ele chega
  constructor(x, y) { Object.assign(this, { x, y, k: 0, largo: true, sempre: true, longe: true }); }
  passo() { const b = J.chefe; if (b && b.est === "entra" && b.t > 14) { this.k += 1.7; if (this.k > 150) this.morto = true; else if (b.t % 5 === 0) cavaFx(this.x + sorte(-60, 90), this.y, 3); } else if (b && b.est && !/espera|entra/.test(b.est)) this.morto = true; }
  desenhar(c) { const k = V.c, y = Math.round(this.y - c.y); k.save(); k.beginPath(); k.rect(0, 0, V.W, y + 3); k.clip(); spr("escav", 7, this.x - c.x, y + 3 + this.k, false, { giro: this.k * .003 }); k.restore(); if (this.k > 0) monteCr(this.x - c.x + 20, y, 96, 8, 3); }
}
// ------------------------------------------------------------------ o fim: ele só fica tonto. A alavanca abre a comporta, o rio enche a cratera e bicho de terra não nada
class CalhaCr { // a calha alta, no canto da arena, com a chapa que segura o rio
  constructor(x, y) { Object.assign(this, { x, y, longe: true, largo: true, sempre: true, t: 0 }); }
  passo() { this.t++; }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y, F = J.mapa.comporta, ab = F ? F.ab : 0; if (x < -160 || x > V.W + 160) return;
    spr("obj_garimpo2", 5, x - 6, y + 3); spr("obj_garimpo", 1, x, y - 104); if (ab > .3 && F) queda(x + 44, y - 168, 26, Math.max(6, F.n - this.y + 168), this.t, 5);
    spr("obj_garimpo2", 3, x + 58, y - 132 - ab * 46, false, { giro: Math.PI / 2 });
  }
}
function alavancaCr(x, y, k) { // k = 0 desligada (para a esquerda), 1 puxada
  const c = V.c, X = Math.round(x), Y = Math.round(y), g = -.62 + k * 1.24, r = (cor, a, b, w, h) => { c.fillStyle = cor; c.fillRect(a, b, w, h); }; r("#14100c", X - 12, Y - 12, 24, 13); r("#4a4c54", X - 11, Y - 11, 22, 11); r("#7c808c", X - 11, Y - 11, 22, 3); r("#2c2e34", X - 6, Y - 11, 12, 4); for (const d of [-9, 7]) r("#c8ccd4", X + d, Y - 5, 2, 2);
  const pt = s => [Math.round(X + Math.sin(g) * s), Math.round(Y - 9 - Math.cos(g) * s)]; for (let s = 0; s < 27; s++) { const [a, b] = pt(s); r("#14100c", a - 2, b - 1, 5, 3); } for (let s = 0; s < 27; s++) { const [a, b] = pt(s); r("#8a6a48", a - 1, b, 3, 1); r("#d8b888", a - 1, b, 1, 1); } const [a, b] = pt(29); r("#14100c", a - 5, b - 4, 11, 9); r("#14100c", a - 4, b - 5, 9, 11); r("#c02c1c", a - 4, b - 4, 9, 9); r("#f05c3c", a - 3, b - 4, 6, 4); r("#ffd8b0", a - 2, b - 3, 2, 2);
}
class ComportaCr { // o andaime com a alavanca: desce quando ele fica tonto e sobe com a água
  constructor(x, y, o) { Object.assign(this, { x, x0: x, base: y, y: y - 17 * T, topo: o.topo * T, n: y, pw: 40, pa: 9, dx: 0, dy: 0, ab: 0, est: 0, t: 0, raio: 34, plataforma: true, largo: true, sempre: true, id: "cheia" }); J.mapa.comporta = this; if (J.mapa.volto) { this.pronta(); J.solto = true; Mar.car = []; } }
  pronta() { this.est = 4; this.t = 0; this.ab = 1; this.n = this.topo + 16; this.y = this.topo; this.x = this.x0 + 2.5 * T; }
  ligar() { this.pronta(); } // só o robô de caminho usa
  desce() { this.est = 1; this.t = 0; Som.fx("corrente"); }
  sobe() { this.est = 5; this.t = 0; if (J.chefe) J.chefe.olho = .92; Som.fx("corrente"); }
  usar(j) {
    const b = J.chefe; if (this.est !== 2 || !b || b.est !== "zonzo") return false; this.est = 3; this.t = 0; J.cena = true; Som.fx("alavanca"); Som.fx("corrente"); Ctl.vibra(200); espera_(b, "cheia"); b.fun = 84; b.alto = 0;
    J.aviso(P("A COMPORTA ABRIU! O RIO VAI ENCHER A CRATERA!", "THE GATE IS OPEN! THE RIVER WILL FILL THE CRATER!")); return true;
  }
  passo() {
    const x = this.x, y = this.y, j = J.jog, b = J.chefe, alto = this.base - 17 * T, meio = this.base - 5 * T; this.t++;
    if (this.est === 1) { this.y = Math.min(meio, this.y + 3.4); if (this.t % 18 === 0) Som.fx("corrente", .1); if (this.y >= meio) { this.est = 2; this.t = 0; Som.fx("panela"); } }
    else if (this.est === 5) { this.y = Math.max(alto, this.y - 3.4); if (this.y <= alto) this.est = 0; }
    else if (this.est === 2) { const em = j.plat === this, p = J.mapa.parceiro; if (b) b.olho = em ? .76 : .92; if (em && p && p.falaT > 0) p.falaT = 0; if (Math.abs(j.x - this.x) < 34 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x - 2, y: this.y - 12 }; }
    else if (this.est === 3) this.enche(j, b);
    else if (this.est === 4 && !J.fimT && this.t % 110 === 0) Som.fx("onda", .15);
    this.dx = this.x - x; this.dy = this.y - y;
  }
  enche(j, b) {
    const t = this.t, A = J.trava ? J.trava[0] : this.x0 - 700; j.inv = Math.max(j.inv || 0, 10); if (Math.abs(j.x - this.x) > 22) j.x = aprox(j.x, this.x, 2);
    this.ab = lim((t - 18) / 34, 0, 1); if (t === 20) { Som.fx("estrondo"); J.trem(10); jorra(A + 118, this.base - 150, 30, 4, RESPINGO, { tam: 3, vida: 54 }); } if (t > 30 && t % 32 === 0) Som.fx("onda", .3); if (t > 30 && t < 380 && t % 10 === 0) J.trem(2.4);
    const a = lim((t - 60) / 320, 0, 1); this.n = this.base - (this.base - this.topo - 16) * a * a * (3 - 2 * a); if (t > 40 && t < 400 && t % 4 === 0) J.fx(12, A + 118 + sorte(-16, 16), this.n); const M = this.base - 5 * T; this.y = Math.min(M, this.n - 16); this.x = this.x0 + 2.5 * T * lim((M - this.y) / (6 * T), 0, 1);
    J.foco = t < 74 ? { x: A + 120, y: this.base - 92 } : { x: t < 270 ? b.x + 10 : this.x0 - 130, y: Math.min(this.base - 92, this.n - 34) };
    if (t === 470) b.dormiu(); if (t >= 470) { this.y = this.topo; J.foco = { x: b.x + 40, y: this.n - 34 }; } if (t >= 610) { this.est = 4; this.t = 0; J.cena = false; J.foco = null; SIT.rastro = []; J.ponto = [497 * T, this.n + 40]; J.mapa.lagoa.povoa(); const p = J.mapa.parceiro; if (p) p.diz(P("A BASE É FLUTUANTE, SUBIU COM A ÁGUA! PULA E SEGUE AS BOIAS.", "THE BASE FLOATS, IT ROSE WITH THE WATER! JUMP IN AND FOLLOW THE BUOYS."), 260); }
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y; if (x < -90 || x > V.W + 90 || y < -60) return; AndaimeCr.prototype.desenhar.call(this, c); alavancaCr(x + 14, y + 1, this.est === 3 ? lim(this.t / 10, 0, 1) : this.est === 4 ? 1 : 0); if (V.tinta || this.est !== 2) return;
    if (this.t >> 3 & 1) halo(x - 4, y - 33, 13, "#ff5a34"); if (Math.abs(J.jog.x - this.x) > 40 || Math.abs(J.jog.y - this.y) > 40) { txt(P("ALAVANCA", "LEVER"), x, y + 22, "ouro", 1, "c"); J.seta(x - 2, y - 54, true); }
  }
  chao(wx) { if (!this.g) { const m = J.mapa; this.g = []; for (let x = 411 * T; x <= 645 * T; x += 2) this.g.push(x < 490 * T ? this.base : x < 494 * T ? this.base - 5 * T : m.piso(x, this.base - 4 * T, m.h * T, false, true) || this.base); } return this.g[lim(Math.round((wx - 411 * T) / 2), 0, this.g.length - 1)]; }
  agua(cam, t) { // a água do rio por cima do que ficou no fundo
    if (this.n >= this.base - 1) return; const k = V.c, X = Math.round(cam.x), x0 = Math.max(0, 411 * T - X), x1 = Math.min(V.W, 645 * T - X), s = Math.round(this.n - cam.y); if (x1 <= x0 || s >= V.H) return; const L = this.est === 4 ? Math.min(1, this.t / 240) : 0, C = [[2, "rgba(10,62,74," + (.46 - L * .16).toFixed(3) + ")"], [42, "rgba(6,30,48," + (.3 - L * .16).toFixed(3) + ")"], [92, "rgba(4,16,34," + (.3 - L * .14).toFixed(3) + ")"]];
    const M = lim(490 * T - X, x0, x1), f = Math.min(V.H, Math.round(this.base - cam.y)); for (const [d, cor] of C) { k.fillStyle = cor; if (M > x0 && f > s + d) k.fillRect(x0, s + d, M - x0, f - s - d); if (x1 > M && V.H > s + d) k.fillRect(M, s + d, x1 - M, V.H - s - d); } if (M > x0 && f < V.H) { k.fillStyle = "rgba(8,34,52," + (.52 * lim((this.base - this.n) / 90, 0, 1)).toFixed(3) + ")"; k.fillRect(x0, f, M - x0, V.H - f); }
    if (J.mapa.nado) { k.save(); k.beginPath(); k.rect(x0, Math.max(0, s), x1 - x0, V.H); k.clip(); k.fillStyle = "rgba(206,255,236,.07)"; for (let i = 0; i < 6; i++) { const x = ((i * 97 - cam.x * .35 + Math.sin(t * .008 + i) * 16) % (V.W + 160) + V.W + 160) % (V.W + 160) - 80, w = 14 + i % 3 * 9; k.beginPath(); k.moveTo(x, s); k.lineTo(x + w, s); k.lineTo(x + w - 60, s + 230); k.lineTo(x - 80, s + 230); k.fill(); } k.restore(); for (const o of Mar.bol) { const x = Math.round(o.x - cam.x), y = Math.round(o.y - cam.y); k.fillStyle = "#d8fff0"; if (o.g) { k.fillRect(x + 1, y, 3, 1); k.fillRect(x + 1, y + 4, 3, 1); k.fillRect(x, y + 1, 1, 3); k.fillRect(x + 4, y + 1, 1, 3); } else k.fillRect(x, y, 2, 2); } }
    for (let x = x0; x < x1; x += 2) { const w = x + X, y = s + Math.round(Math.sin(w * .08 + t * .07) * 1.4 + Math.sin(w * .023 - t * .04) * 1.8); k.fillStyle = "#d8fff0"; k.fillRect(x, y, 2, 1); k.fillStyle = "#4aa492"; k.fillRect(x, y + 1, 2, 2); if (((w >> 1) * 7 + (t >> 4) * 3) % 29 === 0) k.fillRect(x, y + 8 + w * 5 % 21, 5, 1); }
  }
}
{ const ag = Cenario.prototype.agua; Cenario.prototype.agua = function (cam, t) { ag.call(this, cam, t); const F = J.mapa && J.mapa.comporta; if (F) F.agua(cam, t); }; const fr = Mar.frente; Mar.frente = function (cam, t) { if (!J.mapa.comporta) return fr.call(this, cam, t); }; }
﻿// ------------------------------------------------------------------ depois da enchente: nadar até a base
class LagoaCr { // troca quem anda por quem nada, e a escada da base faz o contrário. Também é a base
  constructor(x, y, o) { Object.assign(this, { x, y, lx: o.lx * T, t: 0, cd: 0, largo: true, sempre: true, troca: true, longe: true }); J.mapa.lagoa = this; J.mapa.trocaNado = 1; if (J.mapa.volto) this.povoa(); }
  passa(a, b) { for (const k of ["vida", "vidaMax", "muni", "arma", "dir", "inv", "falaS", "falaT", "p"]) if (a[k] !== undefined) b[k] = a[k]; b.seguro = a.seguro; J.jog = b; return b; }
  entra(j, n) { const m = J.mapa; m.nado = true; m.correntes = []; m.nivel = n / T; Object.assign(Mar, { m, bol: [], car: [], t: 0, sup: n }); const d = this.passa(j, new Mergulhador(j.quem, j.x, j.y - 4)); d.vx = j.vx; d.vy = lim(j.vy, 0, 2.6); J.fx(13, d.x, n); Som.fx("splash"); jorra(d.x, n, 10, 2.4, RESPINGO, { tam: 2, vida: 30 }); if (!this.foi) { this.foi = 1; J.aviso(P("ESSA ÁGUA É DO RIO, PODE NADAR! O PULO DÁ UM IMPULSO.", "THIS IS RIVER WATER, YOU CAN SWIM! JUMP GIVES YOU A BOOST.")); } }
  sai(j) { const h = this.passa(j, new Humano(j.quem, this.lx + 34, this.y)); h.dir = 1; h.seguro = [h.x, h.y]; J.mapa.nado = false; Mar.bol = []; J.fx(13, this.lx + 8, J.mapa.comporta.n); Som.fx("splash"); this.cd = 40; if (!this.chegou) { this.chegou = this.t; Som.fx("posto"); const p = J.mapa.parceiro; if (p) p.diz(P("CHEGAMOS! AVISA PELO RÁDIO QUE ACABOU!", "WE MADE IT! CALL IT IN ON THE RADIO!"), 220); } }
  povoa() {
    const n = J.mapa.comporta.n, R = J.mapa.comporta.base; for (let i = 0; i < 16; i++) J.novo(new PeixeLg(sorte(498, 616) * T, sorte(n + 34, R + 30), [0, 2, 0, 6, 8, 2][i % 6])); for (const x of [499, 521, 543, 570, 598, 614]) J.novo(new BoiaLg(x * T, n));
    for (const [x, x0, x1, y] of [[527, 516, 538, 78], [573, 565, 581, 74], [602, 595, 611, 104]]) if (J.dif > 0 || x !== 573) J.novo(new PoraqueLg(x * T, n + y, { x0, x1 })); J.novo(new RaloLg(556 * T, R + 6 * T)); J.novo(new IguanaLg(536 * T, n)); J.novo(new NaufragoCr(507 * T, n)); for (const [f, q, x, d, a] of [["lagoa", 7, 512, 26, 30], ["boia", 5, 505, 9, 14], ["boia", 6, 551, 5, 24], ["vila", 3, 563, 6, 18], ["boia", 5, 604, 9, 20], ["boia", 6, 609, 5, 16]]) J.novo(new DerivaLg(f, q, x * T, n + d, a));
  }
  passo() {
    this.t++; if (this.cd > 0) this.cd--; const F = J.mapa.comporta, j = J.jog; if (!F || F.est !== 4 || j.est === "morto") return; const m = J.mapa, n = F.n;
    if (J.fimT) { if (J.fimT === 8 || J.fimT === 30) Som.fx("ping"); if (J.fimT === 3) { J.aviso(P("GARIMPO FECHADO, FÓSSEIS SALVOS. MISSÃO CUMPRIDA!", "MINE CLOSED, FOSSILS SAVED. MISSION COMPLETE!")); const p = m.parceiro; if (p) p.falaT = 0; } return; }
    const e = (m.volto ? 494 : 442) * T + 14; if (j.x < e) { j.x = e; if (j.vx < 0) j.vx = 0; } const D = this.lx + (j.nada ? 40 : 14.4 * T); if (j.x > D) { j.x = D; if (j.vx > 0) j.vx = 0; } if (!j.nada) { if (j.y > n + 22 && j.x < this.lx + 14) this.entra(j, n); else if (j.chao && j.y < n && Math.abs(j.x - m.fim[0] * T) < 14) J.vencer(); } else if (this.cd <= 0 && j.est !== "dor" && Math.abs(j.x - this.lx - 4) < 22 && j.y - j.alt < n + 8) this.sai(j);
  }
  desenhar(c) {
    const F = J.mapa.comporta; if (!F || F.est < 3) return; const x = this.lx - c.x, b = Math.round(Math.sin(this.t * .03)), y = this.y - c.y + b; if (x > V.W + 40 || x < -460) return; spr("obj_lagoa", 4, x + 312, y + 32 - b * 2); spr("obj_lagoa", 0, x + 120, y + 79); spr("obj_lagoa", 6, x + 8, y + 52); spr("obj_lagoa", 3, x + 62, y + 3); spr("obj_lagoa", 1, x + 122, y + 6); spr("obj_lagoa", 2, x + 200, y + 3); if (V.tinta) return;
    halo(x + 134, y - 40, 26 + Math.sin(this.t * .06) * 2, "#ffc860"); halo(x + 200, y - 44, J.fimT ? 12 : 5 + (this.t >> 4 & 1) * 2, J.fimT ? "#8cff9c" : "#ff6a4a"); if (J.fimT) return; if (this.chegou) { txt(P("RÁDIO", "RADIO"), x + 192, y - 88, "ouro", 1, "c"); J.seta(Math.round(x + 192), Math.round(y - 66), true); } else if (J.jog.nada && this.t >> 4 & 1) { txt(P("SUBA AQUI", "CLIMB HERE"), x + 4, y - 40, "ouro", 1, "c"); J.seta(Math.round(x + 4), Math.round(y - 20), true); }
  }
}
class PeixeLg { // peixes do rio que vieram com a enchente
  constructor(x, y, q) { Object.assign(this, { x, y, q, dir: Math.random() < .5 ? -1 : 1, v: sorte(.5, 1), t: Math.random() * 60 | 0, largo: true }); }
  passo() { this.t++; const j = J.jog, F = J.mapa.comporta; if (Math.hypot(j.x - this.x, j.y - this.y) < 50) { this.susto = 50; this.dir = Math.sign(this.x - j.x) || 1; } if (this.susto > 0) this.susto--; this.x += this.dir * this.v * (this.susto ? 3.4 : 1); if (this.x < 496 * T) this.dir = 1; else if (this.x > 617 * T) this.dir = -1; this.y = lim(this.y, F.n + 26, F.chao(this.x) - 12); }
  desenhar(c) { sprAgua("peixesm", this.q + ((this.t >> (this.susto ? 2 : 3)) & 1), this.x - c.x, this.y + Math.sin(this.t * .05) * 3 - c.y, this.dir < 0, 3); }
}
class BoiaLg { // boia com luz: mostra o caminho da base
  constructor(x, y) { Object.assign(this, { x, y, t: x % 90, largo: true, longe: true }); }
  passo() { this.t++; if (Math.hypot(J.jog.x - this.x, J.jog.y - this.y - 10) < 26 && !(this.g > 0)) { this.g = 60; Som.fx("ping", .3); } if (this.g > 0) this.g--; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + Math.sin(this.t * .05) * 2; spr("obj_lagoa", 5, x, y + 20, false, { giro: Math.sin(this.t * .04) * .1 + (this.g > 0 ? Math.sin(this.g * .4) * .2 : 0) }); if (!V.tinta) halo(x, y - 9, 9 + Math.sin(this.t * .1) * 4, "#ffd070"); }
}
class DerivaLg { // tronco, tambor, tábua: boiam de um lado para o outro
  constructor(f, q, x, y, a) { Object.assign(this, { f, q, x, x0: x, y, a, t: Math.random() * 300 | 0, largo: true, longe: true }); }
  passo() { this.t++; this.x = this.x0 + Math.sin(this.t * .007) * this.a; }
  desenhar(c) { spr("obj_" + this.f, this.q, this.x - c.x, this.y - c.y + Math.sin(this.t * .045) * 2, false, { giro: Math.sin(this.t * .03) * .05 }); }
}
class IguanaLg { // a iguana mansa também veio nadando, com dois calangos de carona
  constructor(x, n) { Object.assign(this, { x, n, y: n + 34, t: 0, an: 0, fim: 611 * T, largo: true, sempre: true, longe: true }); }
  passo() { this.t++; const vai = this.x < this.fim; this.v = vai ? .62 : 0; this.x += this.v; this.an += this.v * .05; this.y = this.n + 34 + Math.sin(this.t * .04) * 2; if (vai && this.t % 26 === 0 && Math.abs(this.x - J.jog.x) < 300) J.fx(12, this.x + 70, this.n + 2); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -140 || x > V.W + 140) return; spr("iguana", this.v ? Math.floor(this.an * 2) & 3 : 11, x, y + 2, false); for (const [d, h] of [[-22, 58], [10, 60]]) spr("calango", this.v ? 4 : 11, x + d, y - h, false, { esc: .5 }); }
}
class PoraqueLg extends Bicho { // poraquê: enrola, brilha e solta o choque em volta. Quem sai do círculo não leva nada
  constructor(x, y, o) { super(x, y, 30, 16, [3, 4, 5][J.dif]); Object.assign(this, { x0: o.x0 * T, x1: o.x1 * T, y0: y, desc: 60, largo: true }); }
  zangar() { if (this.est === "ronda") this.desc = Math.min(this.desc, 30); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.desc > 0) this.desc--; const j = J.jog, dx = j.x - this.x, dy = j.y - this.y, L = Math.hypot(dx, dy), v = vel_(); if (this.dorme > 0 || this.tonto > 0) { if (this.dorme > 0) this.dorme--; else this.tonto--; nadarPara(this, 0, .3); if (this.dorme % 50 === 25) J.zzz(this.x, this.y - 20); this.est = "ronda"; this.desc = 90; return; }
    if (this.est === "arma") { if (this.t % 6 === 0) Mar.bolha(this.x + sorte(-20, 20), this.y - 14); if (this.t % 14 === 0) Som.fx("estalo", .1); if (this.t > 64 / v) { espera_(this, "solta"); Som.fx("choque"); } return; }
    if (this.est === "solta") { if (this.t < 14 && L < 58 && j.nada && j.ferir(12, this.x)) this.t = 14; if (this.t > 24) { espera_(this, "ronda"); this.desc = 200 / v; } return; }
    if (this.x < this.x0 ? this.dir < 0 : this.x > this.x1 && this.dir > 0) this.meiaVolta(); if (nadarPara(this, this.dir * .75, lim((this.y0 + Math.sin(this.t * .02) * 10 - this.y) * .03, -.7, .7))) this.meiaVolta(); this.an += .06; if (this.desc <= 0 && L < 104 && j.nada && j.est !== "morto") { espera_(this, "arma"); Som.fx("enguia", .5); if (!PoraqueLg.disse) { PoraqueLg.disse = 1; J.aviso(P("PORAQUÊ! SAIA DO CÍRCULO ANTES DO CHOQUE.", "ELECTRIC EEL! GET OUT OF THE CIRCLE BEFORE THE SHOCK.")); } }
  }
  desenhar(c) {
    const e = this.est, k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y) - 8; this.ponto("enguia", this.dorme > 0 || this.tonto > 0 ? 7 : e === "arma" || e === "solta" ? 6 : Math.floor(this.an * 2) & 3, { x: c.x, y: c.y - (e === "ronda" ? 0 : 14) }); if (V.tinta || e === "ronda") return;
    const cheio = e === "solta", f = cheio ? 1 : this.t / 64; for (let i = 0; i < 48; i++) { if (!cheio && (i + (this.t >> 3)) % 3 === 0) continue; const a = i / 48 * Math.PI * 2, r = 58; k.fillStyle = cheio ? "#ffffff" : i % 2 ? "#8ef0ff" : "#ffe070"; k.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), cheio ? 3 : 2, 2); }
    if (this.t % 4 < 2 || cheio) for (let i = 0; i < (cheio ? 9 : 2 + f * 4); i++) { let a = Math.random() * 6.28, r = 8; k.fillStyle = Math.random() < .5 ? "#ffffff" : "#8ef0ff"; const R = cheio ? 56 : 12 + f * 24; while (r < R) { k.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r), 3, 2); r += 4; a += sorte(-.22, .22); } } halo(x, y, cheio ? 40 : 10 + Math.round(f * 14), "#8ef0ff");
  }
}
class RaloLg { // a galeria velha engolindo água: puxa para baixo, para e recomeça
  constructor(x, y) { Object.assign(this, { x, y, t: 200, k: 0, largo: true, naFrente: true }); }
  passo() {
    this.t++; const j = J.jog, n = J.mapa.comporta.n, f = this.t % 480; this.k = aprox(this.k, f < 270 ? 1 : 0, .025); if (this.k > .3 && this.t % 6 === 0) Mar.bolha(this.x + sorte(-34, 34), sorte(n + 20, this.y - 30)); if (f === 1 && Math.abs(j.x - this.x) < 260) Som.fx("onda", .5); if (!j.nada || j.est === "morto" || J.fimT) return; const dx = this.x - j.x, a = Math.abs(dx);
    if (a < 190 && !RaloLg.disse) { RaloLg.disse = 1; J.aviso(P("REDEMOINHO! O TÚNEL ESTÁ ENGOLINDO ÁGUA. ESPERE PARAR OU PASSE POR CIMA.", "WHIRLPOOL! THE TUNNEL IS SWALLOWING WATER. WAIT FOR IT TO STOP OR PASS OVER IT.")); }
    if (a < 112 && this.k > .15) { const g = this.k * (1 - a / 130) * (j.imp > 14 ? .4 : 1) * (.55 + .6 * lim((j.y - n) / 150, 0, 1)); nadarPara(j, Math.sign(dx) * 1.25 * g, 1.2 * g); if (a < 24 && j.y > this.y - 40 && j.ferir(9, this.x)) { j.vy = -4.6; j.vx = (Math.sign(-dx) || 1) * 3; } }
  }
  desenhar(c) { if (this.k < .05 || V.tinta) return; const k = V.c, X = this.x - c.x, n = J.mapa.comporta.n - c.y + 6, Y = this.y - c.y - 14; for (let i = 0; i < 260; i++) { const f = i / 260, a = f * 40 + (i & 1) * Math.PI + this.t * .22, r = (5 + (1 - f) * (1 - f) * 44) * this.k; k.fillStyle = i % 7 === 0 ? "#ffffff" : i % 4 < 2 ? "#9ce8dc" : "#3c9c94"; k.globalAlpha = (Math.sin(a) > 0 ? .8 : .35) * this.k * (.5 + f * .5); k.fillRect(Math.round(X + Math.cos(a) * r), Math.round(n + (Y - n) * f + Math.sin(a) * r * .22), 3, 2); } k.globalAlpha = 1; }
}
class TorasLg { // toras presas na superfície: só passa por baixo
  constructor(x, y) { Object.assign(this, { x, y, t: 0, largo: true, longe: true }); }
  passo() { this.t++; const j = J.jog; if (j.nada && !this.disse && this.x - j.x < 120 && j.x < this.x) { this.disse = 1; J.aviso(P("TORAS PRESAS! MERGULHE POR BAIXO.", "LOG JAM! DIVE UNDER IT.")); } }
  desenhar(c) { const F = J.mapa.comporta; if (!F || F.est < 3) return; const x = this.x - c.x, y = this.y - c.y, s = i => Math.sin(this.t * .03 + i * 1.7) * 1.4; for (const [d, h, q, v] of [[-14, 62, 0, 0], [16, 50, 0, 1], [-20, 40, 0, 0], [18, 30, 0, 1], [0, 20, 0, 0]]) spr("obj_alaga", q, x + d, y + h + s(h), v); spr("obj_lagoa", 7, x - 2, y + 14 + s(2), false); if (!V.tinta && J.jog.nada && J.jog.x < this.x - 40 && J.jog.y < this.y + 84 && this.t & 16) J.seta(Math.round(x - 74), Math.round(y + 74), true); }
}
FERA.talpa = { mw: 44, alt: 104, res: 1e9, v: 1.35, cor: 4.1, dano: 14, cab: [112, 112], corpo: 132, vida: [74, 118, 128], couro: .74, voz: "talpa", voz2: "talpa2", nome: P("TALPASSAURO", "TALPASAURUS"), q: CHQ };
class TalpaCr extends Chefao {
  constructor(x, y) { super(x, y, "talpa", { caiu: P("BICHO DE TERRA NÃO NADA: ELE CANSOU, BOIOU E DORMIU. AGORA É NADAR ATÉ A BASE!", "DIGGERS CANNOT SWIM: IT GOT TIRED, FLOATED AND FELL ASLEEP. NOW SWIM TO THE BASE!") }); Object.assign(this, { largo: true, sempre: true, olho: .92, margem: 60, calma: 66, y0: y, alto: 0, fu: 0, rep: 0, lascas: LASCA_CR, fim: () => this.zonza(), avisoCorre: P("CHIFRE BAIXO: ELE VAI CORRER! SUBA NO CARRINHO OU NOS SACOS.", "HORN DOWN: IT IS GOING TO CHARGE! CLIMB THE CART OR THE SACKS.") }); }
  get vv() { return vel_() * (1 + this.furia * .09); }
  get E() { return Math.round([50, 42, 36][J.dif] - this.furia * 3); }
  get baixo() { const e = this.est, t = this.t; return /^(espera|entra|fundo)$/.test(e) || e === "estoura" && t < this.E || /cava|mergulha/.test(e) && t > 40 || e === "tocas" && !this.pop || e === "broca" && !this.voa; } // debaixo da terra: dardo não pega
  acorda() { J.mapa.fera = this; this.escondido = false; this.x = J.trava[1] - 60; this.dir = -1; espera_(this, "entra"); Som.fx("areia"); }
  partes() { const e = this.est, d = this.dir, y = this.y; if (this.baixo) return []; if (/galo|tocas/.test(e)) return [[this.x + d * 14, y, 34, 88]]; if (e === "estoura") return [[this.x, y, 44, 170]]; if (/pula|broca/.test(e)) return [[this.x, y + this.alto + 20, 74, 110]]; if (e === "corre") return [[this.x, y, 60, 96], [this.x + d * 104, y - 30, 40, 50]]; return super.partes(); }
  levar(t, f, d) { if (this.est === "cheia") return false; if (this.est === "zonzo") { this.pisca = 6; this.dor = 10; this.t = Math.max(60, this.t - 8); Som.fx("acerto"); if (!this.vZ) { this.vZ = 1; J.aviso(P("SÓ O DARDO NÃO SEGURA ELE! PUXE A ALAVANCA!", "DARTS ALONE CANNOT HOLD IT! PULL THE LEVER!")); } return true; } if (this.baixo) return false; if (/galo|preso|cansa/.test(this.est)) f *= 1.5; const c = this.chao, e0 = this.est0 = this.est; this.chao = false; const r = super.levar(t, f, d); this.chao = c; if (this.est === "tonta" && this.est !== e0) { this.voa = this.pop = this.sub = this.pronto_ = 0; this.alto = 0; if (/galo|tocas|estoura/.test(e0)) espera_(this, "galo"); } return r; }
  passo() {
    if (this.vd > 0 && this.est !== "espera") { muniCai(this); if (this.est !== "entra") { const j = J.jog; this.seco = j.muni[0] + j.muni[1] < 1 ? (this.seco || 0) + 1 : 0; if (this.seco > 200) { this.seco = 0; J.novo(new Item(lim(j.x - (Math.sign(this.x - j.x) || 1) * 34, J.trava[0] + 24, J.trava[1] - 24), J.cam.y + 10, 0, { cai: 1 })); } } }
    if (this.vd > 0 && this.est === "anda" && this.fu < this.furia) { this.fu = this.furia; this.vx = 0; this.dito = 0; espera_(this, "ruge"); Som.fx(this.f.voz); J.trem(8); this.aoRugir(); }
    if (this.boia) { this.t++; if (this.pisca > 0) this.pisca--; const F = J.mapa.comporta; this.fun = aprox(this.fun, 24, .8); this.x = this.X0 + Math.sin(this.t * .011) * 9; this.y = F.n + this.fun + Math.sin(this.t * .04) * 2.4; if (this.t % 60 === 30) J.zzz(this.x + this.dir * 70, this.y - 44); if (this.t % 50 === 0) J.fx(12, this.x + sorte(-90, 90), F.n); return; }
    super.passo();
  }
  zonza() { // a vida acabou, mas ele não dormiu: fica zonzo até a água chegar ou até acordar
    this.vd = .5; this.dorme = 0; J.solto = false; J.dormiram--; J.cena = false; J.foco = null; for (const e of J.ents) if (/^(Abalo|TerraoCr|PedraCr|FalsoCr)$/.test(e.constructor.name)) e.morto = true; if (/galo|tocas|estoura|broca/.test(this.est0 || "")) jorra(this.x, this.y - 10, 30, 3.8, TERRA_CR, { tam: 3, vida: 56 });
    this.voa = this.pop = this.sub = this.pronto_ = this.rep = 0; this.vx = 0; espera_(this, "zonzo"); J.trem(8); Ctl.vibra(220); J.mapa.comporta.desce(); J.aviso(P("ELE SÓ FICOU TONTO! SUBA PELO CARRINHO E PUXE A ALAVANCA DA COMPORTA!", "IT IS ONLY DIZZY! CLIMB THE CART AND PULL THE FLOODGATE LEVER!"));
    const p = J.mapa.parceiro; if (p && p.diz) p.diz(this.jaZ ? P("DE NOVO! CORRE PARA A ALAVANCA!", "AGAIN! RUN FOR THE LEVER!") : P("BAIXEI O ANDAIME! PUXA A ALAVANCA E INUNDA TUDO!", "I LOWERED THE SCAFFOLD! PULL THE LEVER AND FLOOD IT ALL!"), 230); this.jaZ = 1;
  }
  e_zonzo(dx, a, v, j) { // cambaleia para o meio, com estrelas na cabeça. Dardo segura um pouco mais, mas não derruba
    const F = J.mapa.comporta, [A, B] = J.trava, D = [1140, 930, 750][J.dif], X = lim(this.x, A + 170, A + (B - A) * .56), d = X - this.x; this.alto = aprox(this.alto, 0, 6); this.chao = false; this.y = this.y0; this.anda_ = Math.abs(d) > 3; this.x += Math.sign(d) * Math.min(Math.abs(d), .9); if (this.anda_) { this.dir = Math.sign(d); this.an += .05; } else if (this.t % 150 === 0) this.dir *= -1; if (this.t % 70 === 35) { J.trem(3); Som.fx("passo", .2); J.fx(14, this.x + sorte(-40, 40), this.y - 2); }
    if (j.plat === F) this.t = Math.min(this.t, D - 200); if (this.t === D - 190) { Som.fx("talpa2"); J.aviso(P("ELE ESTÁ ACORDANDO! CORRE PARA A ALAVANCA!", "IT IS WAKING UP! RUN FOR THE LEVER!")); }
    if (this.t > D) { this.vd = this.vidaMax * .14; F.sobe(); espera_(this, "ruge"); Som.fx("talpa"); J.trem(10); J.aviso(P("ELE ACORDOU! DEIXE ELE TONTO DE NOVO.", "IT WOKE UP! MAKE IT DIZZY AGAIN.")); J.novo(new Item(lim(j.x + 40, A + 30, B - 30), J.cam.y + 10, 0, { cai: 1 })); }
  }
  e_cheia() { // tenta cavar, a lama não deixa, nada cachorrinho e cansa
    const F = J.mapa.comporta, p = this.y0 - F.n, t = F.t, [A] = J.trava, X = A + 34.6 * T; this.vx = 0; this.chao = false; this.dir = t < 90 ? -1 : 1; if (t === 60) Som.fx("talpa2"); if (p < 96) { this.y = this.y0; if (p > 20 && this.t % 6 === 0) { for (let i = 0; i < 3; i++) J.fx(0, this.x + this.dir * 70 + sorte(-20, 20), F.n, { cor: escolha([...TERRA_CR, ...RESPINGO]), tam: 3, vx: sorte(-2, 2), vy: sorte(-4, -1.6), g: .2, vida: 34 }); } if (p > 20 && !this.vL) { this.vL = 1; Som.fx("areia"); J.aviso(P("ELE QUER CAVAR, MAS A TERRA VIROU LAMA!", "IT WANTS TO DIG, BUT THE DIRT TURNED TO MUD!")); } return; }
    this.nadou = 1; this.an += .11; this.x = aprox(this.x, X, 1.3); const canse = t > 372; this.fun = aprox(this.fun, canse ? 44 : 84, .8); this.y = Math.min(this.y0, F.n + this.fun + Math.sin(this.t * .09) * 2.6); if (this.t % 8 === 0) J.fx(12, this.x + sorte(-70, 100), F.n); if (this.t % 26 === 0) Som.fx("splash", .3); if (t === 300) Som.fx("talpa2");
  }
  dormiu() { this.vd = 0; this.est = "dormindo"; this.t = 0; this.dorme = 1e9; this.boia = 1; this.X0 = this.x; this.dir = 1; J.mapa.fera = this; J.solto = true; J.dormiram++; for (let i = 0; i < 4; i++) J.novo(new SonecaCr(this.x - 210 - i * 26, J.mapa.comporta.n + 8, i)); J.chefeCaiu(); }
  aoRugir() { const [A, B] = J.trava, x = lim(J.jog.x + (J.jog.x > (A + B) / 2 ? -80 : 80), A + 30, B - 30); J.novo(new Item(x, J.cam.y + 12, 7, { cai: 1 })); J.novo(new Item(lim(x + 40, A + 30, B - 30), J.cam.y + 6, 1, { cai: 1 })); this.ns = 0; J.aviso(this.furia === 1 ? P("AGORA SÃO DOIS MONTES! O DE VERDADE TEM A CRISTA VERMELHA.", "NOW THERE ARE TWO MOUNDS! THE REAL ONE HAS THE RED CREST.") : P("ELE ABRIU TOCAS NA ARENA INTEIRA! OLHE A TERRA TREMENDO.", "IT DUG HOLES ALL OVER! WATCH FOR THE SHAKING DIRT.")); }
  escolhe() { return [["cava", "unhada", "cisca"], ["cava", "atira", "cisca", "cava", "unhada"], ["tocas", "broca", "atira", "cava", "cisca"]][this.furia][(this.ns = (this.ns || 0) + 1, this.ns - 1) % [3, 5, 5][this.furia]]; } // conta própria: a rabada não pula a vez dos outros golpes

  e_entra() { // o chão treme, a escavadeira afunda, a crista dá a volta e ele estoura no meio
    const t = this.t, [A, B] = J.trava, X = A + (B - A) * .66, j = J.jog; J.cena = true; j.inv = Math.max(j.inv || 0, 10); this.vx = 0; this.alto = 0; J.foco = { x: t < 100 ? lim(this.x, A + 200, B - 200) : X - 30, y: this.y - 92 };
    if (t < 96) { if (t % 9 === 0) { J.trem(4); Som.fx("areia", .2); } if (t > 30) { this.x = aprox(this.x, X, 5); this.dir = -1; cavaFx(this.x, this.y, 1); } if (t === 20) J.aviso(P("O CHÃO ESTÁ ENGOLINDO A ESCAVADEIRA!", "THE GROUND IS SWALLOWING THE EXCAVATOR!")); return; }
    this.x = X; if (t === 100) { Som.fx("estrondo"); Som.fx("talpa"); J.trem(16); Ctl.vibra(320); jorra(this.x, this.y - 10, 50, 5.4, TERRA_CR.concat(OURO_CR), { tam: 4, vida: 80 }); } if (t >= 140 && t < 164) { const k = (t - 140) / 24; this.alto = -Math.sin(k * Math.PI) * 14; } if (t === 164) { J.trem(10); Som.fx("passo"); } if (t === 186) { Som.fx("talpa"); J.trem(12); Ctl.vibra(260); }
    if (t > 246) { J.cena = false; J.foco = null; this.alto = 0; espera_(this, "anda"); const p = J.mapa.parceiro; if (p && p.diz) p.diz(P("ISSO CAVOU O TÚNEL INTEIRO! PALEOTOCA, SÓ QUE COM O DONO DENTRO!", "THAT THING DUG THE WHOLE TUNNEL! A PALEOBURROW, WITH THE OWNER STILL INSIDE!"), 200); }
  }
  e_unhada(dx, a, v, j) { const t = this.t, E = Math.round(46 / v); this.vx = t > E - 6 && t < E + 3 ? this.dir * 3 : 0; if (t < E - 12) this.encara(dx, 40); this.grav(); if (t === 3) Som.fx("talpa2"); if (t === E) { const x = this.x + this.dir * 96; J.trem(11); Ctl.vibra(150); Som.fx("pedra"); Som.fx("lanca"); jorra(x, this.y - 8, 22, 3.8, TERRA_CR, { tam: 3, vida: 46 }); if (Math.abs(j.x - x) < 46 && j.y > this.y - 78) j.ferir(13, this.x, true); J.novo(new Abalo(x + this.dir * 30, this.y, this.dir, { dano: 10, v: 2.8 * v, vida: 100 })); for (let i = 0; i < 2 + this.furia; i++) J.novo(new TerraoCr(x, this.y - 14, this.dir * (1 + i * .9), -4.4 + i * .5)); } if (t > E + 40) espera_(this, "volta"); }
  e_corre(dx, a, v, j) { // chifre na frente; no fim da arena ele finca e fica preso
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 8 === 0) { J.fx(14, this.x - this.dir * 40, this.y - 2); J.trem(3); Som.fx("passo", .1); } const u = dx * this.dir; if (u > -50 && u < 150 && j.y > this.y - 40) j.ferir(this.f.dano, this.x, true);
    const L = 140; if (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L) { this.vx = 0; espera_(this, "preso"); J.trem(14); Ctl.vibra(220); Som.fx("pedra"); Som.fx("quebra"); jorra(this.x + this.dir * 140, this.y - 70, 26, 3.4, TERRA_CR.concat(LASCA_CR), { tam: 3, vida: 54 }); if (!this.vP) { this.vP = 1; J.aviso(P("O CHIFRE FINCOU NO BARRANCO! ATIRE!", "ITS HORN IS STUCK IN THE WALL! SHOOT!")); } }
  }
  e_preso() { this.vx = 0; this.grav(); if (this.t % 26 === 0) { J.trem(2); Som.fx("caixa", .2); cavaFx(this.x + this.dir * 140, this.y - 60, 3); } if (this.t > [180, 150, 128][J.dif]) { Som.fx("quebra"); jorra(this.x + this.dir * 140, this.y - 70, 14, 3, TERRA_CR, { tam: 3, vida: 44 }); espera_(this, "volta"); } }
  e_atira(dx, a, v, j) { const t = this.t, K = Math.round(26 / v), n = 2 + this.furia + (J.dif > 1 ? 1 : 0); this.vx = 0; this.encara(dx, 40); this.grav(); if (t === 2) Som.fx("talpa2"); const f = t - Math.round(30 / v); if (f >= 0 && f % K === 0 && f / K < n) { const x = this.x + this.dir * 84; this.jg = 12; Som.fx("pedra", .3); Som.fx("lanca"); cavaFx(x, this.y, 8); const [A, B] = J.trava; J.novo(new PedraCr(x, this.y - 30, lim(j.x + j.vx * 20 * (f / K % 2), A + 12, B - 12), 58)); } if (this.jg > 0) this.jg--; if (f > K * n + 34) espera_(this, "volta"); }
  e_cava(dx, a, v) { // ajeita as garras, joga terra para trás e mergulha
    const t = this.t; this.vx = 0; this.grav(); if (t < 40 && t % 5 === 0) { for (let i = 0; i < 3; i++) J.fx(0, this.x + this.dir * 80, this.y - 6, { cor: escolha(TERRA_CR), tam: 3, vx: -this.dir * sorte(1, 4), vy: sorte(-5, -2), g: .2, vida: 44 }); Som.fx("areia", .2); J.trem(2); } if (t === 41) { this.x += this.dir * 60; jorra(this.x, this.y - 6, 24, 3.6, TERRA_CR, { tam: 3, vida: 50 }); Som.fx("estrondo"); J.trem(8); }
    if (t > 80) { this.prox = 0; espera_(this, "fundo"); this.rep = this.furia > 1 ? 1 : this.furia; if (!this.vF) { this.vF = 1; const p = J.mapa.parceiro, s = P("OLHA A CRISTA! FICA EM CIMA DA CHAPA DE FERRO E SAI NA HORA!", "WATCH THE CREST! STAND ON THE STEEL PLATE, THEN JUMP OFF!"); J.aviso(s); if (p && p.diz) p.diz(s, 220); } if (this.furia > 0) J.novo(new FalsoCr(this)); }
  }
  e_fundo(dx, a, v, j) { // a crista persegue por cima do chão
    this.vx = aprox(this.vx, Math.sign(dx) * Math.min(3 * v, .6 + a * .05), .14); this.x = lim(this.x + this.vx, J.trava[0] + 30, J.trava[1] - 30); if (Math.abs(this.vx) > .4) this.dir = Math.sign(this.vx); if (this.t % 3 === 0) cavaFx(this.x, this.y, 1); if (this.t % 14 === 0) { J.trem(2); Som.fx("areia", .12); } if (this.t > 46 && a < 10 || this.t > 230) { this.vx = 0; espera_(this, "estoura"); Som.fx("talpa2", .2); }
  }
  e_estoura(dx, a, v, j) { // treme no lugar e sai de chifre para cima. Se tiver chapa em cima, ela ganha
    const t = this.t, E = this.E; this.vx = 0; this.chao = false; if (t < E) { if (t % 6 === 0) { J.trem(3); cavaFx(this.x, this.y, 3); } return; }
    if (t === E) { const p = J.ents.find(e => e.chapa && !e.voa && Math.abs(e.x - this.x) < 52); if (p) { p.bate(); J.trem(15); Ctl.vibra(300); if (j.plat === p) { j.vy = -6.4; j.plat = null; j.chao = false; j.impulso = true; } jorra(this.x, this.y - 12, 26, 3.6, FAISCA.concat(TERRA_CR), { tam: 2, vida: 44 }); espera_(this, "galo"); Som.fx("talpa2"); if (!this.vG) { this.vG = 1; J.aviso(P("BATEU A CABEÇA NA CHAPA! ATIRE AGORA!", "IT HIT ITS HEAD ON THE PLATE! SHOOT NOW!")); } return; }
      J.trem(14); Ctl.vibra(240); Som.fx("estrondo"); Som.fx("talpa", .3); jorra(this.x, this.y - 10, 40, 5, TERRA_CR, { tam: 4, vida: 66 }); if (this.furia > 0) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) J.novo(new TerraoCr(this.x, this.y - 40, s * (1.4 + i * 1.3), -4.6)); }
    if (t < E + 12 && a < 40 && j.y > this.y - 150) j.ferir(15, this.x, true); if (t > E + 34) { if (this.rep > 0) { this.rep--; jorra(this.x, this.y - 6, 18, 3, TERRA_CR, { tam: 3, vida: 44 }); Som.fx("areia"); espera_(this, "fundo"); this.t = 10; } else { this.X0 = this.x; const [A, B] = J.trava; this.dir = this.x > (A + B) / 2 ? -1 : 1; espera_(this, "pula"); } }
  }
  e_pula() { const t = this.t, k = t / 28, [A, B] = J.trava; this.chao = false; this.x = lim(this.X0 + this.dir * 76 * k, A + 60, B - 60); this.alto = -Math.sin(Math.min(1, k) * Math.PI) * 26; if (t >= 28) { this.alto = 0; J.trem(8); Som.fx("passo"); J.fx(14, this.x, this.y - 2); espera_(this, "cansa"); this.t = this.furia ? 24 : 0; } }
  e_galo() { this.vx = 0; this.chao = false; if (this.t % 40 === 20) cavaFx(this.x, this.y, 2); if (this.t > [220, 176, 150][J.dif]) { this.X0 = this.x; const [A, B] = J.trava; this.dir = this.x > (A + B) / 2 ? -1 : 1; jorra(this.x, this.y - 8, 24, 3.6, TERRA_CR, { tam: 3, vida: 50 }); Som.fx("areia"); espera_(this, "pula"); } }
  e_cansa() { this.vx = 0; this.grav(); if (this.t > [104, 86, 74][J.dif]) espera_(this, "anda"); }
  e_tocas(dx, a, v, j) { // cinco cabeçadas, cada uma de uma toca
    const [A, B] = J.trava, H = this.H = [.2, .5, .8].map(k => A + (B - A) * k), C = Math.round(76 / v), i = Math.floor(this.t / C), f = this.t % C, K = Math.round(C * .46); this.vx = 0; this.chao = false; if (this.sub !== 1) { this.sub = 1; jorra(this.x, this.y - 8, 24, 3.6, TERRA_CR, { tam: 3, vida: 50 }); Som.fx("areia"); }
    if (f === 1 || this.iT !== i) { this.iT = i; const o = H.slice().sort((p, q) => Math.abs(p - j.x) - Math.abs(q - j.x)); this.x = i % 3 === 2 ? o[1] : o[0]; this.dir = Math.sign(j.x - this.x) || 1; Som.fx("talpa2", .2); } if (f < K && f % 6 === 0) { cavaFx(this.x, this.y, 3); J.trem(2); } this.pop = f >= K && f < C - 6; if (f === K) { Som.fx("pedra", .2); jorra(this.x, this.y - 10, 16, 3, TERRA_CR, { tam: 3, vida: 40 }); } if (f > K + 3 && f < K + 14 && Math.abs(j.x - this.x - this.dir * 26) < 46 && j.y > this.y - 84) j.ferir(12, this.x, true); if (f < K - 8) this.dir = Math.sign(j.x - this.x) || this.dir;
    if (this.t >= C * 5) { this.sub = 0; this.pop = 0; espera_(this, "galo"); this.t = 60; }
  }
  e_broca(dx, a, v, j) { // sai de um lado, voa em arco e mergulha no outro
    const [A, B] = J.trava, E = Math.round(40 / v), N = 50; this.vx = 0; this.chao = false; if (this.sub !== 2) { this.sub = 2; this.nb = 0; jorra(this.x, this.y - 8, 24, 3.6, TERRA_CR, { tam: 3, vida: 50 }); Som.fx("areia"); this.x = j.x > (A + B) / 2 ? A + 70 : B - 70; } if (this.t === 1 || !this.pronto_) { this.pronto_ = 1; this.X0 = this.x; }
    if (this.t < E) { this.dir = Math.sign(j.x - this.x) || 1; if (this.t % 5 === 0) { cavaFx(this.x, this.y, 3); J.trem(2.4); } return; } if (this.t === E) { this.voa = 1; this.X1 = lim(j.x + j.vx * 26, A + 50, B - 50); if (Math.abs(this.X1 - this.X0) < 90) this.X1 = lim(this.X0 + this.dir * 120, A + 50, B - 50); this.dir = Math.sign(this.X1 - this.X0) || 1; Som.fx("talpa", .4); Som.fx("estrondo"); J.trem(9); jorra(this.x, this.y - 10, 26, 4.4, TERRA_CR, { tam: 3, vida: 56 }); }
    const k = (this.t - E) / N; if (k <= 1) { this.x = this.X0 + (this.X1 - this.X0) * k; this.alto = -Math.sin(k * Math.PI) * 88; if (Math.abs(j.x - this.x) < 50 && j.y - j.alt < this.y + this.alto + 14 && j.y > this.y + this.alto - 60) j.ferir(14, this.x, true); return; }
    if (this.voa) { this.voa = 0; this.alto = 0; J.trem(13); Ctl.vibra(220); Som.fx("estrondo"); jorra(this.x, this.y - 8, 34, 4.6, TERRA_CR, { tam: 4, vida: 60 }); for (const s of [-1, 1]) J.novo(new Abalo(this.x + s * 26, this.y, s, { dano: 10, v: 2.6 * v, vida: 84 })); this.nb++; } if (this.t > E + N + 26) { if (this.nb > 2) { this.sub = 0; this.pronto_ = 0; espera_(this, "galo"); this.t = 40; } else { this.pronto_ = 0; this.t = 0; } }
  }
  e_anda(dx, a, v, j) { super.e_anda(dx, a, v, j); if (/^(tocas|broca)$/.test(this.est)) { const n = this.est; this.prox = n; espera_(this, "mergulha"); } }
  e_mergulha(dx, a, v) { this.e_cava(dx, a, 1); if (this.est === "fundo") { for (const e of J.ents) if (e instanceof FalsoCr) e.morto = true; this.rep = 0; const n = this.guarda; espera_(this, n); } }
  quadro() {
    const e = this.est, t = this.t; if (this.vd <= 0) return t < 40 ? 18 : 19; if (e === "zonzo") return this.anda_ ? Math.floor(this.an * 1.5) & 7 : this.dor > 0 || t % 96 > 66 ? 16 : 17; if (e === "cheia") return !this.nadou ? J.mapa.comporta.n > this.y0 - 20 ? 8 : t & 8 ? 20 : 13 : J.mapa.comporta.t > 424 ? 18 : J.mapa.comporta.t > 372 ? 17 : Math.floor(this.an * 1.5) & 7; if (e === "corre") return Math.floor(this.an * 1.4) % 3 ? Math.floor(this.an * 1.5) & 7 : 27; if (e === "cisca") return t % 26 < 13 ? 27 : 20; if (e === "unhada") return t < 46 / vel_() / (1 + this.furia * .09) ? 13 : t < 46 / vel_() + 22 ? 14 : 8; if (e === "atira") return this.jg > 0 ? 14 : 20; if (e === "cansa") return this.dor > 0 ? 16 : 17; if (e === "preso") return this.dor > 0 ? 20 : 27; return super.quadro();
  }
  desenhar(c) {
    if (this.est === "espera") return; const k = V.c, e = this.est, t = this.t, x = this.x - c.x, y = Math.round(this.y - c.y), o = {}, E = this.E; if (this.pisca & 1) o.tinta = "#ffffff"; const corta = (q, dy, X, g) => { k.save(); k.beginPath(); k.rect(0, 0, V.W, y + 2); k.clip(); spr("talpa", q, x + (X || 0), y + 3 + Math.round(dy), this.dir < 0, g == null ? o : Object.assign({ giro: g }, o)); k.restore(); }, S = this.x | 0;
    if (this.vd <= 0) { spr("talpa", this.quadro(), x, y + 4, this.dir < 0, Object.assign({ giro: Math.sin(t * .04) * .02 }, o)); return; }
    if (e === "zonzo") { const w = Math.sin(t * .07); spr("talpa", this.quadro(), x + w * 4, y + 3 + this.alto, this.dir < 0, Object.assign({ giro: w * .035 }, o)); if (!V.tinta) for (let i = 0; i < 4; i++) { const g = t * .08 + i * 1.57; spr("fx", 5, x + this.dir * 72 + w * 6 + Math.cos(g) * 32, y - 148 + Math.sin(g) * 6, i & 1, { esc: .8 }); } return; }
    if (e === "cheia") return spr("talpa", this.quadro(), x + (this.nadou ? 0 : t & 2), y + 3, this.dir < 0, Object.assign({ giro: this.nadou ? Math.sin(t * .09) * .04 : 0 }, o));
    if (e === "entra") { if (t < 34) return; if (t < 96) { monteCr(x, y, 34, 9, t >> 2); return cristaCr(x, y, this.dir, 34); } if (t < 140) { corta(22, Math.max(0, 180 - (t - 99) * 18)); return monteCr(x, y + 2, 46, 13, S); } if (t < 164) { spr("talpa", 23, x, y + 3 + this.alto, this.dir < 0); return monteCr(x, y + 2, 46, 13, S); } return spr("talpa", t > 184 && t < 238 ? 9 : 8, x, y + 3, this.dir < 0); }
    if (e === "fundo") { monteCr(x, y, 34, 9, t >> 2); return cristaCr(x, y, this.dir, 32 + Math.sin(t * .2) * 3); }
    if (e === "estoura") { if (t < E) { const f = t / E; monteCr(x, y, 34 + f * 12, 9 + f * 12, t >> 1); cristaCr(x, y - f * 6, this.dir, 30, 1); if (!V.tinta && J.t & 4) txt("!", x, y - 58, "verm", 1, "c"); return; } corta(22, Math.max(0, 176 - (t - E + 1) * 30)); return monteCr(x, y + 2, 48, 15, S); }
    if (e === "pula") { monteCr(this.X0 - c.x, y + 2, 46, 13, S); return spr("talpa", 23, x, y + 3 + this.alto, this.dir < 0, o); }
    if (e === "galo") { corta(26, Math.max(0, 40 - t * 5) + Math.sin(t * .1) * 2); monteCr(x, y + 2, 40, 12, S); if (!V.tinta) for (let i = 0; i < 3; i++) { const g = t * .09 + i * 2.1; spr("fx", 5, x + this.dir * 24 + Math.cos(g) * 26, y - 92 + Math.sin(g) * 5, i & 1, { esc: .7 }); } return; }
    if (e === "cava" || e === "mergulha") { if (t < 41) return spr("talpa", 20, x + (t & 2 ? 1 : 0), y + 3, this.dir < 0, o); if (t < 78) corta(21, (t - 41) * 5.4); return monteCr(x, y + 2, 44, 12, S); }
    if (e === "tocas") { const C = Math.round(76 / this.vv), f = t % C, K = Math.round(C * .46); for (const h of this.H || []) spr("obj_garimpo2", 6, h - c.x + (h === this.x && f < K ? (J.t & 2 ? 1 : -1) : 0), y + 4); if (f < K) { if (!V.tinta && J.t & 4) txt("!", x, y - 44, "verm", 1, "c"); return; } const u = f - K, s = u < 6 ? 90 - u * 15 : u > C - K - 12 ? (u - (C - K - 12)) * 9 : 0; corta(u > 3 && u < 18 ? 25 : 24, s - 6, u > 3 && u < 14 ? this.dir * 10 : 0); monteCr(x, y + 4, 26, 8, S); return; }
    if (e === "broca") { if (!this.voa) { if (t < E * 2 && t < 60) { monteCr(x, y, 44, 14, t >> 1); if (!V.tinta && J.t & 4) txt("!", x, y - 50, "verm", 1, "c"); } else monteCr(x, y, 44, 12, S); return; } const kk = lim((t - Math.round(40 / this.vv)) / 50, 0, 1), X = Math.round(this.X1 - c.x); k.fillStyle = J.t & 4 ? "#ff5a34" : "#5c1c0c"; k.fillRect(X - 30, y - 1, 60, 2); monteCr(this.X0 - c.x, y + 2, 44, 12, S); return corta(23, this.alto + 10, 0, this.dir * (-.2 + kk * 1.5)); }
    const g = e === "preso" ? Math.sin(t * .5) * .012 : 0; spr("talpa", this.quadro(), x + (e === "preso" ? (t % 26 < 6 ? (t & 2 ? 2 : -2) : 0) : 0), y + 3, this.dir < 0, Object.assign({ giro: g }, o)); if (V.tinta) return; if (/cansa|preso/.test(e)) spr("fx", 5, x + this.dir * 100, y - 140 + Math.sin(t * .2) * 2, (J.t >> 3) & 1, { esc: .8 }); if (e === "unhada" && t < 46 / this.vv && J.t & 4) txt("!", x + this.dir * 96, y - 30, "verm", 1, "c");
  }
}
class FalsoCr { // monte de mentira: terra sem crista. Estoura só pedra
  constructor(b) { const [A, B] = J.trava, m = (A + B) / 2; Object.assign(this, { b, x: lim(2 * m - b.x, A + 40, B - 40), y: b.y, t: 0, largo: true, sempre: true, est: "anda" }); }
  passo() { this.t++; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx); if (this.est === "anda") { this.vx = aprox(this.vx || 0, Math.sign(dx) * 1.9, .1); this.x = lim(this.x + this.vx, J.trava ? J.trava[0] + 30 : 0, J.trava ? J.trava[1] - 30 : 1e9); if (this.t % 4 === 0) cavaFx(this.x, this.y, 1); if (this.t > 60 && a < 14 || this.t > 260) { this.est = "treme"; this.t = 0; } } else if (this.t > 34) { this.morto = true; Som.fx("pedra"); jorra(this.x, this.y - 6, 20, 3.4, TERRA_CR, { tam: 3, vida: 46 }); for (const s of [-1, 0, 1]) J.novo(new TerraoCr(this.x, this.y - 10, s * 1.5, -4.6 - Math.random(), 6)); if (Math.random() < .5) J.novo(new Item(this.x, this.y - 20, 0, { cai: 1 })); } }
  desenhar(c) { const f = this.est === "treme" ? this.t / 34 : 0; monteCr(this.x - c.x + (f ? (J.t & 2 ? 1 : -1) : 0), this.y - c.y, 32 + f * 10, 9 + f * 10, this.t >> 2); }
}
class SonecaCr { // calangos pequenos que vêm nadando e dormem em cima do chefão, que virou ilha
  constructor(x, y, i) { Object.assign(this, { x, y, y0: y, i, t: 0, an: i, dir: -1, largo: true, sempre: true, naFrente: true }); }
  passo() { this.t++; const b = J.mapa.fera; if (!b || this.t < 8 + this.i * 14) return; const X = b.x + (-60 + this.i * 34), d = X - this.x, n = J.mapa.comporta.n + 7, em = b.y - [46, 56, 58, 50][this.i]; if (this.pronto) { this.x = X; this.y = em; return; } if (Math.abs(d) > 3) { this.dir = Math.sign(d); this.x += this.dir * 2.8; this.an += .24; this.y = aprox(this.y, Math.abs(this.x - b.x) < 84 ? em : n + Math.sin(this.t * .12) * 1.5, 4); } else this.pronto = 1; }
  desenhar(c) { spr("calango", this.pronto ? 11 : Math.floor(this.an * 2) & 3, this.x - c.x, this.y - c.y + 2, this.dir < 0, { esc: .62 }); if (this.pronto && this.t % 90 === 30) J.zzz(this.x, this.y - 10); }
}
{ // tocas e broca precisam descer antes; guarda o nome do que vem depois do mergulho
  const an = TalpaCr.prototype.e_anda; TalpaCr.prototype.e_anda = function (...r) { an.apply(this, r); if (this.est === "mergulha") this.guarda = this.prox; };
}
{ const hud = J.hud; J.hud = function () { hud.call(this); if (!this.mapa.fosseis || this.fimT || this.cena) return; const x = V.W - (window.CELULAR ? 74 : 52); spr("obj_fosseis", 2, x, 28, false, { esc: .5 }); txt(CRAT.achados.size + "/" + CRAT.total, x + 14, 16, CRAT.achados.size >= CRAT.total ? "verde" : "ouro"); }; }

// ------------------------------------------------------------------ os mercenários: descem pelo cabo do guindaste e jogam dinamite. Um dardo manda a dinamite de volta
Object.assign(CAPA, { 13: { arma: 42, fim: 36, espera: 92, ve: 216 } });
class BumCr { // estouro de desenho: clarão, fumaça redonda e fuligem
  constructor(x, y) { Object.assign(this, { x, y, t: 0, naFrente: true, largo: true, sempre: true }); }
  passo() { if (++this.t > 44) this.morto = true; }
  desenhar(c) { if (V.tinta) return; const k = V.c, x = this.x - c.x, y = this.y - c.y, t = this.t; if (t < 9) { const r = 12 + t * 4; k.drawImage(bolaCr(r, t < 4 ? "#fff6c0" : "#ffb424"), Math.round(x - r), Math.round(y - 12 - r)); } for (let i = 0; i < 9; i++) { const a = i * .7 + 3.3, d = 8 + Math.min(34, t * 2.4) * (.6 + ruido1(i * 3.3) * .5), r = 5 + (i % 3) * 3; k.globalAlpha = Math.max(0, 1 - t / 44); k.drawImage(bolaCr(r, i % 2 ? "#4e4652" : "#2c2632"), Math.round(x + Math.cos(a) * d - r), Math.round(y - 14 + Math.sin(a) * d * .6 - t * .4 - r)); } k.globalAlpha = 1; }
}
class DinaCr { // o chão pisca onde ela vai estourar
  constructor(x, y, X, Y, dono) { const n = 46; Object.assign(this, { x, y, vx: lim((X - x) / n, -4, 4), vy: (Y - y) / n - .1 * n, t: 0, g: 0, pavio: Math.round(112 / DIFI[J.dif].vel), dono, mw: 9, alt: 18, proj: true, sempre: true, largo: true }); if (!DinaCr.disse) { DinaCr.disse = 1; J.aviso(P("DINAMITE! SAIA DE PERTO OU ATIRE NELA: VOLTA PARA O DONO!", "DYNAMITE! GET AWAY OR SHOOT IT: IT GOES BACK TO ITS OWNER!")); } }
  levar() { if (this.volta || this.t < 5) return false; const d = this.dono, n = 34, X = d && !d.morto ? d.x : this.x - Math.sign(this.vx || 1) * 110, Y = d && !d.morto ? d.y - 20 : this.y; this.volta = 1; this.vx = (X - this.x) / n; this.vy = (Y - this.y) / n - .1 * n; this.pavio = this.t + n; Som.fx("mola"); return true; }
  passo() {
    this.t++; this.vy += .2; this.g += this.vx * .09; const m = J.mapa; let nx = this.x + this.vx, ny = this.y + this.vy; if (m.cheio(nx, this.y - 4)) { this.vx *= -.4; nx = this.x; } const p = this.vy > 0 && !this.volta ? m.piso(nx, this.y - 1, ny, true, true) : null; if (p != null) { ny = p; this.vy *= -.36; this.vx *= .5; if (Math.abs(this.vy) < 1) { this.vy = 0; this.vx *= .7; } this.no = 1; } this.x = nx; this.y = ny; if (this.t % 24 === 0) Som.fx("mini", .2);
    if (this.t < this.pavio && this.y < m.h * T) return; this.morto = true; Som.fx("estrondo"); J.trem(8); J.novo(new BumCr(this.x, this.y)); const j = J.jog, perto = (e, r) => Math.abs(e.x - this.x) < r && Math.abs(e.y - (e.alt || 40) / 2 - this.y + 8) < r + 8; if (!this.volta && perto(j, 42)) j.ferir(12, this.x, true);
    for (const e of J.ents) if (e.humano && e.inimigo && !e.morto && !(e.dorme > 0) && e.cabo !== 1 && perto(e, 52)) { e.tonto = 170; e.sujo = 1; e.est = "ronda"; e.vy = -3.6; e.vx = Math.sign(e.x - this.x) * 1.4; e.chao = false; if (this.volta) Esp.soma(3); }
  }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), f = this.t / this.pavio; if (!V.tinta && !this.volta && (this.no || this.t > 30)) { const p = J.mapa.piso(this.x, this.y - 6, this.y + 90, true, true); if (p != null && this.t % (f > .7 ? 8 : 16) < (f > .7 ? 4 : 8)) { const Y = Math.round(p - c.y); k.fillStyle = "#ff5a34"; for (let i = -42; i < 42; i += 6) k.fillRect(x + i, Y - 1, 4, 2); } }
    k.save(); k.translate(x, y - 5); k.rotate(this.g); for (const [a, cor] of [[-5, "#a81c1c"], [-1, "#dc3424"], [3, "#8c1414"]]) { k.fillStyle = "#1c0c10"; k.fillRect(-8, a - 1, 16, 5); k.fillStyle = cor; k.fillRect(-7, a, 14, 3); } k.fillStyle = "#e8d8a0"; k.fillRect(-1, -5, 2, 11); k.fillRect(7, -2, 4, 1); k.restore(); if (!V.tinta) halo(x + Math.cos(this.g) * 12, y - 6 + Math.sin(this.g) * 12, 4 + (this.t & 3), "#ffd048"); }
}
class MercCr extends Capan {
  constructor(x, y, o) { super(x, y, Object.assign({ k: 13 }, o)); if (o.cabo) { this.cabo = 1; this.y0 = y; this.y = y - 420; this.perto = o.perto || 118; this.sempre = this.largo = true; } }
  get fora() { return this.cabo === 1 || super.fora; }
  levar(...a) { return this.cabo === 1 ? false : super.levar(...a); }
  passo() {
    const j = J.jog; if (this.cabo === 1) { if (Math.abs(j.x - this.x) < this.perto && Math.abs(j.y - this.y0) < 80) { this.cabo = 2; this.y = J.cam.y - 24; this.dir = Math.sign(j.x - this.x) || -1; Som.fx("rangeg"); Som.fx("guarda"); if (!MercCr.disse) { MercCr.disse = 1; J.aviso(P("MERCENÁRIOS! ESTÃO DESCENDO PELO CABO DO GUINDASTE!", "MERCENARIES! THEY ARE SLIDING DOWN THE CRANE CABLE!")); } } return; }
    if (this.sobe > 0) this.sobe--; if (this.cabo === 2) { if (this.dorme > 0 || this.tonto > 0) { this.cabo = 3; this.sobe = 40; } else { this.an += .1; if (this.pisca > 0) this.pisca--; this.y += 3.1; this.vx = this.vy = 0; if (this.y < this.y0) return; this.y = this.y0; this.cabo = 3; this.sobe = 40; this.agacha = 20; this.viu = true; this.susto = 0; this.est = "ronda"; this.chao = true; Som.fx("pouso"); for (const s of [-1, 1]) J.fx(14, this.x + s * 16, this.y - 1, { vx: s * 1.1, vida: 12, esc: .6 }); return; } }
    if (this.agacha > 0 && !(this.dorme > 0) && !(this.tonto > 0)) { this.agacha--; this.vx = 0; this.grav(); this.t = 0; return; } super.passo();
  }
  solta(dx, a, j) { Som.fx("lanca"); J.novo(new DinaCr(this.x + this.dir * 16, this.y - 38, j.x + j.vx * 12, j.y - 4, this)); }
  desenhar(c) { if (this.cabo === 1) return; if (this.cabo === 2 || this.sobe > 0) { const k = V.c, x = Math.round(this.x - c.x) + this.dir * 5, b = this.cabo === 2 ? this.y - c.y - 58 : (this.y0 - c.y - 56) * (this.sobe / 40) - 8; if (!V.tinta) for (let y = 0; y < b; y += 3) { k.fillStyle = "#1c1820"; k.fillRect(x - 1, y, 3, 3); k.fillStyle = "#8c8494"; k.fillRect(x, y, 1, 2); } if (this.cabo === 3 && !V.tinta) spr("obj_gancho", 0, x, b + 14, false, { esc: .45 }); } super.desenhar(c); }
  corpo(c) { const n = "mercx"; if (this.cabo === 2) return this.ponto(n, Math.floor(this.an) & 1, c); if (this.agacha > 0 && !(this.dorme > 0) && !(this.tonto > 0)) return this.ponto(n, 2, c); if (this.sujo && this.chao && this.tonto > 0) return this.ponto(n, 3, c); if (this.sujo && this.chao && this.dorme > 0) return this.ponto(n, 4, c); super.corpo(c); }
}
class PanicoCr { // a turma sai correndo aos gritos, sem brigar com ninguém
  constructor(x, y, o) { Object.assign(this, { x, y, o, sempre: true }); }
  passo() { const j = J.jog, o = this.o; if (j.x < this.x || Math.abs(j.y - this.y) > 90 || J.trava || (J.avisoT > 0 && j.x < this.x + 150)) return; this.morto = true; if (j.x > this.x + 220) return; const x = o.dir < 0 ? J.cam.x + V.W + 24 : J.cam.x - 24, p = J.mapa.piso(lim(x, 8, J.mapa.w * T - 8), this.y - 60, this.y + 200, true, true); for (let i = 0; i < 2; i++) J.novo(new Fujao(x - o.dir * i * 34, p == null ? this.y : p, { k: 13, dir: o.dir, d: i * 8, v: 2.9, fala: i ? null : T_(o.txt) })); }
  desenhar() { }
}
class NaufragoCr { // esse não sabe nadar: vai atrás da gente agarrado no barril
  constructor(x, y) { Object.assign(this, { x, y, x0: x, t: 0, largo: true, longe: true }); }
  passo() { this.t++; const j = J.jog, d = j.x - this.x; if (d > 30 && this.x < 578 * T) this.x += .5 + Math.min(.9, d * .002); if (Math.abs(d) < 120 && !(this.f > this.t)) { this.f = this.t + 420; this.k = this.k ? 2 : 1; Som.fx("guarda", 1); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + Math.sin(this.t * .06) * 3; spr("mercx", 6, x, y + 21, false, { giro: Math.sin(this.t * .05) * .12 }); if (!V.tinta && this.f - this.t > 250) txt(this.k === 1 ? P("SOCORRO! EU NÃO SEI NADAR!", "HELP! I CAN'T SWIM!") : P("ME LEVA! EU PAGO EM OURO!", "TAKE ME! I'LL PAY IN GOLD!"), lim(x, 116, V.W - 116), Math.max(40, y - 46), "ouro", 1, "c"); }
}

Object.assign(CRIAR, {
  merccr: e => new MercCr(e.X, e.Y, e), panicocr: e => jaPassou(e, () => new PanicoCr(e.X, e.Y, e)) || new Nada_(),
  achadocr: e => { CRAT.total = Math.max(CRAT.total, e.id + 1); return CRAT.achados.has(e.id) ? new Nada_() : new AchadoCr(e.X, e.Y, e); }, teiucr: e => new TeiuCr(e.X, e.Y, e), calangocr: e => new CalangoCr(e.X, e.Y, e), jatocr: e => new JatoCr(e.X, e.Y, e), cestocr: e => new CestoCr(e.X, e.Y, e), deslizacr: e => jaPassou(e, () => new DeslizaCr(e.X, e.Y, e)) || new Nada_(), lampcr: e => new LampCr(e.X, e.Y, e), balsacr: e => new BalsaCr(e.X, e.Y, e), andaimecr: e => new AndaimeCr(e.X, e.Y), escurocr: e => new EscuroCr(e.X, e.Y, e), barreiracr: e => new BarreiraCr(e.X, e.Y), henriquecr: e => new HenriqueCr(e.X, e.Y),
  escavcr: e => jaPassou(e, () => new EscavCr(e.X, e.Y, e)) || new Nada_(), passacr: e => jaPassou(e, () => new PassaCr(e.X, e.Y, e)) || new Nada_(), placacr: e => new PlacaCr(e.X, e.Y, e), afundacr: e => new AfundaCr(e.X, e.Y), lagoacr: e => new LagoaCr(e.X, e.Y, e), toraslg: e => new TorasLg(e.X, e.Y), calhacr: e => new CalhaCr(e.X, e.Y), climacr: () => new ClimaCr(), farolcr: e => new FarolCr(e.X, e.Y), comportacr: e => new ComportaCr(e.X, e.Y, e)
});

Object.assign(CONSTRUIR, {
  cratera() {
    MercCr.disse = DinaCr.disse = TeiuCr.disse = CalangoCr.disse = JatoCr.disse = JatoCr.viu = PoraqueLg.disse = RaloLg.disse = 0; if (!J.ponto) CRAT.achados = new Set(); CRAT.total = 0; const W = 645, H = 70, A = 18, B = 23, C = 29, D = 35, Q = 42, R = 50, L = [440, 490], X = [302, 346], m = new Mapa(W, H, "garimpo"); m.ini = [5, A]; m.fim = [632, R - 12]; m.cor = MERCURIO; const volto = J.ponto && J.ponto[0] > 492 * T; if (volto) { m.volto = 1; m.nado = true; m.nivel = R - 11; m.correntes = []; } /* quem perde a vida nadando volta com a cratera já cheia */ m.cacos = MADEIRA; m.quebra = "vila"; m.semPeixe = true; m.fosseis = 1;
    m.trechos = [{ x0: 0, x1: 58, terra: "garimpo", cen: "cratab", tom: TOM_CR[0] }, { x0: 58, x1: 150, terra: "garimpo", tom: TOM_CR[0], cen: "cratad", mescla: 160, p0: 58, p1: 362 }, { x0: 150, x1: 362, terra: "garimpo", tom: TOM_CR[0], cen: "cratap", p0: 58, p1: 362 }, { x0: 362, x1: 436, terra: "tunel", cen: "cratat" }, { x0: 436, x1: W, terra: "garimpo", cen: "cratan", tom: TOM_CR[1] }]; m.testa = { cheia: m => m.comporta.pronta() }; // o robô de caminho não luta: a água sobe de uma vez
    m.metas = [[24, A], [46, A], [70, B], [92, C], [108, C], [124, D], [152, Q], [172, Q], [196, Q], [212, Q], [232, Q], [262, Q], [284, Q], [320, Q], [354, Q], [382, R], [400, R], [420, R], [436, R], [482, R, "cheia"], [500, R - 8], [530, R - 7], [560, R - 7], [586, R - 2], [606, R - 8], [625, R - 12]];
    m.terreno([[0, A], [58, A]]).terreno([[58, B], [80, B], [86, C], [112, C]]).terreno([[112, D], [136, D], [150, Q], [242, Q]]).terreno([[257, Q], [362, Q], [378, R], [404, R]]).terreno([[411, R], [490, R]]).terreno([[490, R - 5], [494, R - 5]]).terreno([[494, R + 5], [508, R + 5], [512, R + 3], [532, R + 3], [538, R + 6], [564, R + 6], [568, R + 4], [581, R + 4], [587, R + 7], [600, R + 7], [608, R + 3], [W, R + 3]]); m.agua(242, 256, Q + 1).agua(404, 410, R + 1); m.terreno([[242, Q + 4], [257, Q + 4]]);
    const de = f => (n, x, y, q) => m.obj(n, x, y == null ? Q + .15 : y + .15, Object.assign({ f }, q)), ga = de("garimpo"), gb = de("garimpo2"), gg = de("gancho"), gd = de("derruba"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y == null ? Q : y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, diga = (x, a, b, y, r) => e("aviso", x, y == null ? Q : y, { raio: r || 40, txt: P(a, b) });
    const sacos = (x, y) => { ga(7, x, y); nada(x, y - 2, 4); }, carro = (x, y) => { gb(4, x, y); nada(x, y - 3, 4); }, fossil = (n, x, y) => { gb(n, x, y); nada(x, y - 3, 5); }, tabua = (x, y) => { nada(x, y, 5); e("andaimecr", x, y); };

    // 1. a beirada: a mata acaba e aparece o buraco
    diga(9, "A MATA ACABA DE REPENTE. OLHA O TAMANHO DESSE BURACO! É GARIMPO CLANDESTINO.", "THE FOREST ENDS ALL OF A SUDDEN. LOOK AT THE SIZE OF THAT HOLE! AN ILLEGAL GOLD MINE.", A); e("calmo", 15, A, { n: "zuni", x0: 8, x1: 24, dir: 1 }); ga(4, 25.8, A); e("compye", 26, A, { come: 1 }); e("compye", 27.4, A, { come: 1 }); sacos(32, A); it([[32, A - 2, 0]]); gd(6, 3.2, A); gd(0, 9.4, A); gd(3, 38.6, A); gd(2, 47.6, A); e("capan", 36.6, A, { k: 7, dir: -1 }); e("merccr", 45.4, A, { cabo: 1, dir: -1 }); e("lampcr", 44, A); e("araras", 30, A - 8);
    e("achadocr", 49, A, { id: 0 }); e("teiucr", 53, A, { dir: -1, raio: 2 }); e("posto", 56, A);

    // 2. os degraus: jato, cesto e barranco
    m.escada(58, A, B - 1); it([[63, B, 11]]); e("compye", 66, B, { come: 1 }); e("compye", 67.4, B, { come: 1 }); e("teiucr", 75, B, { dir: -1 }); e("guarda", 71.4, B - 3, { dir: -1, fixo: 1 }); it([[79, B, 16]]);
    e("jatocr", 109.4, C, { dir: -1, l: 14 }); sacos(97, C); e("cestocr", 90.4, C - 1, { y1: C - 7, per: 280 }); tabua(95, C - 7); it([[93.8, C - 7, 1], [96.4, C - 7, 11]]); e("calangocr", 101, C, { dir: -1 }); m.escada(112, C, D - 1); it([[111, C, 0]]);
    e("posto", 115, D); e("deslizacr", 122, D, { n: 4 }); e("capan", 131, D, { k: 8, dir: -1 }); ga(6, 134, D, { t: "obj" }); it([[127, D, 11], [143, D + 3, 16]]);

    // 3. o paredão dos fósseis: o Henrique
    e("posto", 154, Q); it([[155.4, Q, 0]]); e("calangocr", 162, Q, { dir: -1 }); e("lampcr", 169, Q); e("merccr", 171.4, Q, { cabo: 1, dir: -1 }); fossil(0, 175, Q); it([[175, Q - 3, 11]]); e("achadocr", 180, Q, { id: 1 }); gb(7, 188.6, Q); e("henriquecr", 186, Q); fossil(1, 193, Q); it([[192, Q - 3, 7], [194, Q - 3, 0]]); tabua(199, Q - 6); it([[199, Q - 6, 1]]); e("vesp", 201, Q, { dir: -1 }); e("barreiracr", 208, Q);
    diga(177, "OSSO NO BARRANCO, OSSO NO CHÃO... QUEM CAVOU ISSO NEM OLHOU PARA TRÁS.", "BONES IN THE WALL, BONES ON THE GROUND... WHOEVER DUG THIS NEVER LOOKED BACK.");

    // 4. as calhas e a poça de mercúrio
    e("merccr", 213.4, Q, { cabo: 1, dir: -1, perto: 84 }); ga(1, 219, Q); nada(219, Q - 3, 6); it([[219, Q - 3, 11]]); e("guarda", 220, Q - 3, { dir: -1, fixo: 1 }); e("teiucr", 226, Q, { dir: -1 }); ga(1, 230.6, Q); nada(230.6, Q - 3, 6); it([[230.6, Q - 3, 0]]); e("ypu", 235, Q, { dir: -1 }); diga(238, "ÁGUA COM MERCÚRIO: NÃO ENTRE! SUBA NAS COSTAS DA IGUANA, ELA LEVA A GENTE.", "WATER WITH MERCURY: STAY OUT! HOP ON THE IGUANA'S BACK, IT WILL TAKE US ACROSS."); e("balsacr", 246, Q + 2, { n: "iguana", x0: 244.6, x1: 254.2, dir: 1 });
    it([[249.5, Q - 5, 11]]); e("posto", 260, Q); it([[261.4, Q, 0]]); e("calmo", 270, Q, { n: "iguana", x0: 264, x1: 282, dir: 1 }); tabua(272, Q - 7); e("achadocr", 272, Q - 7, { id: 2 }); e("jatocr", 288, Q, { dir: -1, l: 12, fase: 60 }); e("vesp", 279, Q, { dir: -1 }); e("vesp", 281.4, Q, { dir: -1 }); ga(5, 291.6, Q); e("arizo", 294, Q, { dir: -1 }); e("posto", 298, Q); it([[299, Q, 7], [300, Q, 1]]);

    // 5. a escavadeira do dono do garimpo
    sacos(313, Q); carro(334, Q); it([[313, Q - 2, 0], [334, Q - 3, 0]]); e("escavcr", 342, Q, { x0: X[0], x1: X[1] }); e("achadocr", 351, Q, { id: 3 }); e("panicocr", 350, Q, { dir: 1, txt: P("PARA O TÚNEL! CORRE!", "INTO THE TUNNEL! RUN!") }); e("posto", 355, Q); it([[356.4, Q, 0], [357.6, Q, 7]]);

    // 6. a galeria: escuro, calango no teto e a crista passando por baixo
    for (const x of [366, 384, 396, 415, 429]) e("lampcr", x, x < 378 ? Q + 2 : R, { q: "escora" }); e("escurocr", 366, R, { x0: 364, x1: 438 }); diga(381, "ESTE TÚNEL NÃO FOI FEITO POR GENTE. REPARE NAS MARCAS DE GARRA.", "PEOPLE DID NOT DIG THIS TUNNEL. LOOK AT THE CLAW MARKS.", R); e("calangocr", 386, R - 5.8, { teto: 1 }); e("passacr", 389, R, { dir: 1, txt: P("TEM ALGUMA COISA PASSANDO POR BAIXO! PULE!", "SOMETHING IS MOVING UNDERGROUND! JUMP!") }); e("panicocr", 371, R, { dir: -1, txt: P("VOLTA! VOLTA! TEM BICHO!", "GO BACK! GO BACK! MONSTER!") }); e("calangocr", 395, R - 5.8, { teto: 1 }); e("calangocr", 398, R - 5.8, { teto: 1 }); it([[392, R, 11], [401, R, 0]]);
    e("quebra", 407.5, R, { w: 3 }); e("micrap", 407, R - 6); e("teiucr", 419, R, { dir: -1 }); e("calangocr", 416, R - 5.8, { teto: 1 }); e("passacr", 422, R, { dir: -1 }); e("achadocr", 426, R, { id: 4 }); e("calangocr", 430, R - 5.8, { teto: 1 }); e("posto", 434, R); it([[435.4, R, 0], [436.6, R, 1], [437.6, R, 7]]);

    // 7. o fundo da cratera
    e("climacr", 1, A); gd(2, 63, B); gd(4, 71.4, B + .6); nada(71.4, B - 3, 8); gd(5, 102, C); gd(1, 162.6, Q); gd(7, 183.4, Q); gd(2, 240.6, Q); gd(0, 266.8, Q); gg(6, 305.6, Q); gg(5, 324, Q); for (const [x, y] of [[52, A], [105.6, C], [256.6, Q], [360, Q]]) e("farolcr", x, y); diga(20, "ISSO TUDO ERA FLORESTA. OS GARIMPEIROS FUGIRAM, E A MATA CONTINUA CAINDO.", "ALL OF THIS WAS RAINFOREST. THE MINERS RAN AWAY, AND THE FOREST KEEPS FALLING.", A); diga(35, "OLHA O TAMANHO DESSES GUINDASTES. ESTÁ TUDO PARADO... E MESMO ASSIM ELES RANGEM.", "LOOK AT THE SIZE OF THOSE CRANES. NOBODY IS RUNNING THEM... AND THEY STILL CREAK.", A); e("lampcr", 438.6, R); e("calhacr", 443.6, R); e("comportacr", 485, R, { topo: R - 12 }); sacos(452, R); carro(478, R); it([[452, R - 2, 0], [478, R - 3, 1]]); e("placacr", 458.6, R, {}); e("placacr", 471, R, {}); e("afundacr", 466, R);
    if (!volto) e("arena", L[0], R, { x0: L[0], x1: L[1], aberta: 1, dentro: 100, musica: "chefetalpa", chefe: (x, y) => new TalpaCr(x, y) });

    // 8. o garimpo alagado: nadando até a base flutuante
    e("lagoacr", 620, R - 12, { lx: 620 }); ga(4, 502, R + 5); gb(4, 509.6, R + 5); ga(6, 519, R + 3); ga(1, 527, R + 3); gb(0, 545, R + 6); gb(5, 556, R + 6); ga(5, 566, R + 5.3); gb(2, 574, R + 4); gb(3, 578.6, R + 4); gb(1, 594, R + 7); ga(7, 601, R + 6.9); ga(0, 606, R + 5.3); gb(7, 614, R + 3);
    e("toraslg", 587.5, R - 11); m.bloco(584, R - 12, 7, 5); some(m, 584, R - 12, 7, 5); m.bloco(621, R - 12, 15, 3); some(m, 621, R - 12, 15, 3); it([[504, R - 3, 0], [523, R - 1, 7], [533, R - 9, 11], [549, R + 2, 1], [570, R - 2, 0], [587.5, R - 3, 7], [596, R + 3, 16], [609, R - 6, 11]]); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
