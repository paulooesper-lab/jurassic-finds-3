// Jurassic Finds 2, fase 2: o barco grande. Convés de carga > porão > casa de máquinas > cozinha e camarotes > convés das redes > bar do terraço > proa, com a Megalania
"use strict";
const MULHER = { 5: 1, 6: 1, 9: 1 }; // contrabandistas mulheres: grito próprio
const LATA = ["#2c5c3c", "#4a8a5c", "#1c3c28", "#9aa8a0"], PALHA = ["#e0c070", "#b08838", "#fff0b0", "#8a5a30"], BRANCA = ["#ffffff", "#dce8f0", "#b4c8d8"];

// ------------------------------------------------------------------ o rio passando: noite com Manaus ao longe, e a madrugada chegando no terraço
const AMANHECE = [296, 356], claridade = cam => lim((cam.x + V.W / 2 - AMANHECE[0] * T) / ((AMANHECE[1] - AMANHECE[0]) * T), 0, 1);
const MARGEM = { P: [[5, 63], [72, 198], [271, 63], [336, 48], [386, 61]], im: {}, fila: null, L: 0 };
function margemDe(cor) { // os grupos de mata recortados, já na cor da hora
  if (MARGEM.im[cor]) return MARGEM.im[cor]; const s = tingida("meio2_margem", cor); if (!s) return null; return MARGEM.im[cor] = MARGEM.P.map(([x, w]) => { const [c, k] = novaTela(w, s.height); k.drawImage(s, x, 0, w, s.height, 0, 0, w, s.height); return c; });
}
function filaMargem() { if (MARGEM.fila) return MARGEM.fila; const l = []; let x = 0, u = -1, v = -1; for (let i = 0; i < 12; i++) { const op = [0, 1, 2, 3, 4].filter(j => j !== u && j !== v), j = op[Math.floor(ruido1(i * 7.3 + 4.1) * op.length) % op.length]; l.push([x, j]); x += MARGEM.P[j][1] + 50 + Math.round(ruido1(i * 3.9 + 1.7) * 210); v = u; u = j; } MARGEM.L = x; return MARGEM.fila = l; }
function ceuBarco(C, cam, t, sobe) {
  const c = V.c, f = claridade(cam), y0 = Math.round(112 + lim(sobe * .12, -16, 30) + Math.sin(t * .013) * 1.6), pan = (n, a, b, h, k) => { const im = IM[n]; if (!im) return; const x = panoX(im, cam, C.m, 1, a * T, b * T); c.drawImage(im, x, y0 - h); Fenda.luz(n, x, y0 - h, t, k); };
  if (f < 1) { pan("pano_noite", 0, 352, 157, 1 - f); if (y0 + 99 < V.H) { c.fillStyle = "#04061c"; c.fillRect(0, y0 + 98, V.W, V.H); } } if (f > 0) { c.globalAlpha = f; pan("pano_aurora", 288, 448, 163, f); c.globalAlpha = f; if (y0 + 93 < V.H) { c.fillStyle = "#30303c"; c.fillRect(0, y0 + 92, V.W, V.H); } c.globalAlpha = 1; }
  if (cam.x > 120 * T) { // longe da cidade, a margem passa devagar, com o reflexo na água
    const l = filaMargem(), L = MARGEM.L, d = (cam.x * .26 + t * .4) % L, yb = y0 + 9, N = f < 1 ? margemDe("#3a4c84") : null, A = f > 0 ? margemDe("#c4a4a0") : null; if (N || A) for (const [x, j] of l) { let X = Math.round(x - d); if (X < -210) X += L; if (X > V.W) continue; for (const [P, a] of [[N, 1], [A, N ? f : 1]]) { if (!P) continue; const im = P[j]; c.globalAlpha = a; c.drawImage(im, X, yb - im.height); c.globalAlpha = a * .3; c.save(); c.translate(X, yb); c.scale(1, -.3); c.drawImage(im, 0, -im.height); c.restore(); c.globalAlpha = 1; } }
  }
  const K = f < .5 ? ["#2c4c9c", "#7ca0e0"] : ["#a8604c", "#ffcf94"]; for (let i = 0; i < 9; i++) { const y = y0 + 12 + i * 4 + (i * i >> 1), pas = 46 + i * 17, d = cam.x * (.3 + i * .05) + t * (.7 + i * .32); for (let x = -((d + i * 31) % pas); x < V.W; x += pas) { const s = ruido1(Math.floor((x + d) / pas) * 3.1 + i * 9.7); if (s < .4) continue; c.fillStyle = K[s > .8 ? 1 : 0]; c.fillRect(Math.round(x + s * 20), y, Math.round(5 + i * 2.6 * s), 1); } }
}
Object.assign(CENARIOS, { rionoite: { chao: 40, l: [["faz", ceuBarco]] }, porao: { chao: 50, l: [["pano", "pano_porao", { y: -22, vy: .1 }], ["solta", "poraob", { v: .45, base: 158, vy: .6, vao: [36, 130] }]] } });
PECAS.poraob = ["meio2_porao", [[0, 0, 75, 116]], [[76, 0, 58, 116]], [[135, 0, 60, 116]], [[197, 0, 96, 116]], [[295, 0, 64, 116]], [[362, 0, 69, 116]], [[431, 0, 71, 116]]];
ESCURAS.barco = 1;

// ------------------------------------------------------------------ banzeiro: a tela toda inclina em degraus, como nos consoles antigos
const Inclina = {
  a: 0, alvo: 0, ult: -99, T: null, zera() { this.a = this.alvo = 0; this.ult = -99; }, manda(v) { this.alvo = v; this.ult = J.t; },
  passo() { const j = J.jog; if (J.t - this.ult > 2) this.alvo = 0; this.a = aprox(this.a, this.alvo, .28); if (Math.abs(this.a) > 3 && j.chao && !j.plat && !J.cena && !/morto|corda|escada/.test(j.est)) { const d = Math.sign(this.a), n = j.x + this.a * .045, m = J.mapa; if (!m.cheio(n + d * j.mw, j.y - 10) && !m.cheio(n + d * j.mw, j.y - 34)) j.x = n; } },
  pinta() { const cv = V.cv, W = V.W, H = V.H, c = V.c, a = this.a; if (Math.abs(a) < .5 || !cv || !cv.width) return; if (!this.T || this.T[0].width !== W) this.T = novaTela(W, H); const [b, k] = this.T; k.drawImage(cv, 0, 0); const dy = x => Math.round((x + .5 - W / 2) / (W / 2) * a); for (let x = 0; x < W;) { let w = 1; const d = dy(x); while (x + w < W && dy(x + w) === d) w++; if (d) { c.drawImage(b, x, 0, w, H, x, d, w, H); if (d > 0) c.drawImage(b, x, 0, w, 1, x, 0, w, d); else c.drawImage(b, x, H - 1, w, 1, x, H + d, w, -d); } x += w; } }
};
{ const hud = J.hud, com = J.comecar; J.hud = function () { Inclina.pinta(); return hud.call(this); }; J.comecar = function (...r) { Inclina.zera(); return com.apply(this, r); }; }
class Casco { constructor() { Object.assign(this, { x: 0, y: 0, sempre: true, fundao: true }); } passo() { Inclina.passo(); } desenhar() { } }
class Banzeiro { // onda de outro barco: o porão inclina e os tambores soltos descem rolando
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, t: 170, dir: -1, n: 0, sempre: true, largo: true }); }
  passo() {
    const j = J.jog; if (j.x < this.x0 || j.x > this.x1 || j.est === "morto") { this.t = Math.min(this.t, 210); if (this.t < 170) this.t = 170; return; } this.t++; if (this.t === 200) { this.dir = -this.dir; this.n++; Som.fx("apitob"); if (this.n < 4) J.aviso(P("BANZEIRO! O BARCO VAI INCLINAR. PULE OS TAMBORES!", "BIG WAVE! THE BOAT WILL TILT. JUMP THE DRUMS!")); }
    if (this.t > 236 && this.t < 420) Inclina.manda(this.dir * 11); if (this.t === 262 || this.t === 322 || (this.t === 376 && J.dif > 0)) { const a = this.dir > 0 ? Math.max(this.x0, j.x - 260) : Math.min(this.x1, j.x + 260); J.novo(new Tambor(a, this.y, this.dir)); } if (this.t > 470) this.t = 0;
  }
  desenhar() { }
}
class Tambor {
  constructor(x, y, dir) { Object.assign(this, { x, y, dir, vy: 0, g: 0, t: 0, v: 2.1, proj: true, sempre: true, mw: 13, alt: 26 }); }
  levar(t, f, d) { if (!/chute|mordida/.test(t)) return false; this.estoura(); return true; }
  estoura() { this.morto = true; Som.fx("lataria"); jorra(this.x, this.y - 12, 12, 3, ["#5a6470", "#8a98a4", "#2c343c"], { tam: 3, vida: 40 }); }
  passo() { this.t++; const m = J.mapa, j = J.jog; this.vy = Math.min(6, this.vy + .3); this.x += this.dir * this.v; this.g += this.dir * this.v / 13; const p = m.piso(lim(this.x, 2, m.w * T - 3), this.y - 14, this.y + this.vy + 4, true, true); if (p != null) { this.y = p; this.vy = 0; } else this.y += this.vy; if (this.t % 24 === 0) Som.fx("rola", .2); if (m.cheio(this.x + this.dir * 13, this.y - 12) || this.t > 330 || (p == null && this.y > (m.h - 2) * T)) return this.estoura(); if (Math.abs(j.x - this.x) < 9 + j.mw && j.y > this.y - 22 && j.y - j.alt < this.y - 2 && j.ferir(7, this.x, true)) this.estoura(); }
  desenhar(c) { spr("trecos", 6, this.x - c.x, this.y - c.y + 1, false, { giro: this.g }); }
}

// ------------------------------------------------------------------ o que faz parecer barco: grade, redes, camarotes, escadas, lâmpadas
const REDES_P = [[13, 133], [146, 105], [251, 76], [327, 130], [457, 70]];
class Conves {
  constructor(x, y, o) { Object.assign(this, { x: (o.x0 + o.x1) * T / 2, y, x0: o.x0 * T, x1: o.x1 * T, k: o.k || "grade", fundao: true, largo: true, sempre: true }); if (this.k === "redes") { const l = []; let a = this.x0, u = -1, v = -1; for (let i = 0; a < this.x1; i++) { const op = [0, 1, 2, 3, 4].filter(q => q !== u && q !== v), q = op[Math.floor(ruido1(i * 5.7 + 2.2) * op.length) % op.length]; l.push([a, q]); a += REDES_P[q][1]; v = u; u = q; } this.l = l; } }
  passo() { }
  desenhar(cam) {
    const k = V.c, a = Math.max(0, Math.round(this.x0 - cam.x)), b = Math.min(V.W, Math.round(this.x1 - cam.x)), y = Math.round(this.y - cam.y); if (b <= a || y < -10 || y > V.H + 200) return;
    if (this.k === "redes") { const im = sombra("meio2_redes"); if (!im) return; for (const [wx, q] of this.l) { const X = Math.round(wx - cam.x), [sx, w] = REDES_P[q], l = Math.min(w, Math.round(this.x1 - wx)); if (X > V.W || X + l < 0) continue; k.drawImage(im, sx, 0, l, im.height, X, y + 2 - im.height, l, im.height); } return; }
    if (this.k === "parede") { // parede de tábuas verde-água, com escotilhas mostrando o rio
      const h = 130; k.fillStyle = "#4e7c7c"; k.fillRect(a, y - h, b - a, h); for (let x = this.x0; x < this.x1; x += 14) { const X = Math.round(x - cam.x); if (X < -2 || X > V.W) continue; k.fillStyle = "#3c6264"; k.fillRect(X, y - h, 1, h); k.fillStyle = "#6a9c98"; k.fillRect(X + 1, y - h, 1, h); } k.fillStyle = "#d8d4c0"; k.fillRect(a, y - 11, b - a, 11); k.fillStyle = "#9c9880"; k.fillRect(a, y - 12, b - a, 1); k.fillStyle = "#2c60b0"; k.fillRect(a, y - 54, b - a, 4); k.fillStyle = "#1c3c74"; k.fillRect(a, y - 50, b - a, 1); k.fillStyle = "rgba(8,12,30,.32)"; k.fillRect(a, y - h, b - a, 14);
      for (let x = this.x0 + 66, i = 0; x < this.x1 - 20; x += 122, i++) { const X = Math.round(x - cam.x), Y = y - 84; if (X < -20 || X > V.W + 20) continue; for (const [r, cor] of [[15, "#2c2010"], [14, "#c8903c"], [12, "#f0c870"], [11, "#1c2858"]]) { k.fillStyle = cor; for (let q = -r; q <= r; q++) { const w = Math.round(Math.sqrt(r * r - q * q)); k.fillRect(X - w, Y + q, w * 2, 1); } } k.fillStyle = "#0c1434"; for (let q = -11; q < 11; q += 2) { const w = Math.sqrt(121 - q * q), v = 5 + Math.round(ruido1(Math.floor((x + q + J.t * .4) / 5)) * 7); if (Math.abs(q) < 10) k.fillRect(X + q, Y + 6 - v, 2, Math.max(1, Math.min(v, v + w - 8))); } k.fillStyle = "#5878c0"; k.fillRect(X - 7, Y + 7, 14, 1); k.fillStyle = "#a8c0f0"; k.fillRect(X - 6, Y - 6, 3, 2); } return;
    }
    const C = ["#182848", "#8494b0", "#ced8e6", "#2f6cc0"]; for (const [h, e, cor, luz] of [[8, 2, C[1], C[2]], [16, 2, C[1], C[2]], [26, 3, C[3], "#74a8f0"]]) { k.fillStyle = C[0]; k.fillRect(a, y - h - 1, b - a, e + 2); k.fillStyle = cor; k.fillRect(a, y - h, b - a, e); k.fillStyle = luz; k.fillRect(a, y - h, b - a, 1); } for (let x = this.x0 + 4; x < this.x1; x += 46) { const X = Math.round(x - cam.x); if (X < -6 || X > V.W) continue; k.fillStyle = C[0]; k.fillRect(X - 1, y - 27, 6, 28); k.fillStyle = C[1]; k.fillRect(X, y - 26, 4, 27); k.fillStyle = C[2]; k.fillRect(X + 1, y - 26, 1, 27); }
  }
}
class DivisaB { // a parede de aço entre um ambiente e outro, com a borda da porta
  constructor(x, y) { Object.assign(this, { x, y, fundao: true, largo: true }); }
  passo() { }
  desenhar(c) { const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y) + 6, k = V.c; if (x < -40 || x > V.W + 40) return; for (const [a, w, cor] of [[-13, 26, "#141c30"], [-12, 24, "#8c98ac"], [-10, 8, "#d4dce8"], [-9, 2, "#ffffff"], [6, 4, "#5c6880"]]) { k.fillStyle = cor; k.fillRect(x + a, 0, w, y); } k.fillStyle = "#2c60b0"; k.fillRect(x - 12, y - 26, 24, 20); k.fillStyle = "#4c88dc"; k.fillRect(x - 12, y - 26, 24, 2); for (let q = -((c.y | 0) % 22); q < y - 30; q += 22) { k.fillStyle = "#3c4458"; k.fillRect(x - 6, q, 2, 2); k.fillRect(x + 3, q, 2, 2); } }
}
class Quina { // canto de aço onde uma parte do barco encosta na outra
  constructor(x, y) { Object.assign(this, { x, y, largo: true, sempre: true }); }
  passo() { }
  desenhar(c) { const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y) + 13, k = V.c; if (x < -10 || x > V.W + 10 || y > V.H) return; for (const [a, w, cor] of [[-4, 8, "#141c30"], [-3, 6, "#9ca4b0"], [-3, 2, "#e4e8ee"], [1, 2, "#6c7484"]]) { k.fillStyle = cor; k.fillRect(x + a, y, w, V.H - y); } for (let q = y + 8; q < V.H; q += 18) { k.fillStyle = "#3c4458"; k.fillRect(x - 1, q, 2, 2); } }
}
class Degraus { // escada de bordo por cima da rampa: degrau azul com beirada amarela e corrimão
  constructor(x, y, o) { Object.assign(this, { x, y, X1: o.ate[0] * T, Y1: o.ate[1] * T, largo: true, sempre: true }); }
  passo() { }
  desenhar(c) {
    const k = V.c, n = Math.round((this.X1 - this.x) / 8), dy = (this.Y1 - this.y) / n; if (this.X1 - c.x < -20 || this.x - c.x > V.W + 20) return; const X = i => Math.round(this.x + i * 8 - c.x), Y = i => Math.round(this.y + i * dy - c.y);
    for (let i = 0; i <= n; i += 4) { k.fillStyle = "#101c38"; k.fillRect(X(i) - 1, Y(i) - 31, 4, 32); k.fillStyle = "#74a4ec"; k.fillRect(X(i), Y(i) - 30, 2, 31); } for (let i = 0; i < n; i++) { const y = Math.round((Y(i) + Y(i + 1)) / 2) - 30; k.fillStyle = "#101c38"; k.fillRect(X(i), y - 4, 8, 11); k.fillStyle = "#2f6cc0"; k.fillRect(X(i), y - 2, 8, 6); k.fillStyle = "#8cbcff"; k.fillRect(X(i), y - 2, 8, 1); }
    for (let i = 0; i < n; i++) { const y = Math.round((Y(i) + Y(i + 1)) / 2); k.fillStyle = "#0c1830"; k.fillRect(X(i), y - 1, 8, 13); k.fillStyle = "#1f4c94"; k.fillRect(X(i), y, 8, 11); k.fillStyle = "#3f80d8"; k.fillRect(X(i), y, 8, 3); k.fillStyle = "#ffd048"; k.fillRect(X(i), y, 8, 1); }
  }
}
class LampB { // lâmpada de gaiola balançando com o barco, com mariposas
  constructor(x, y) { Object.assign(this, { x, y, t: x % 97, longe: true, largo: true, sempre: true }); }
  passo() { this.t++; }
  desenhar(c) { const g = Math.sin(this.t * .03) * .1 - Inclina.a * .022, x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -60 || x > V.W + 60) return; const X = x + Math.sin(g) * 26, Y = y + 34; k.fillStyle = "#141820"; for (let i = 0; i < 12; i++) k.fillRect(Math.round(x + (X - x) * i / 34), Math.round(y - 12 + i), 1, 1); halo(X, Y - 11, 22, "#ffd880"); spr("trecos", 4, X, Y, false, { giro: -g }); for (let i = 0; i < 2; i++) { const a = this.t * (.05 + i * .017) + i * 2.4; if (Math.sin(this.t * .5 + i) > -.4) spr("bichosb", 7, X + Math.cos(a) * (14 + i * 7), Y - 6 + Math.sin(a * 1.7) * 10, false, { giro: a, esc: .8 }); } }
}
class MotorD { // o motor a diesel, tremendo e soltando fumaça
  constructor(x, y) { Object.assign(this, { x, y, t: 0, fundao: true, largo: true }); }
  passo() { this.t++; const d = Math.abs(J.jog.x - this.x); if (d < 260 && this.t % 16 === 0) Som.fx("popopo", .1); if (this.t % 34 === 0 && d < 260) J.fx(14, this.x - 28, this.y - 62, { vy: -.7, vida: 30, esc: .8 }); }
  desenhar(c) { spr("obj_porao", 2, this.x - c.x, this.y - c.y + 3 - ((this.t >> 2) & 1)); }
}
class Balsa { // prancha pendurada em correntes, indo e voltando por cima da água do porão
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, t: 0, amp: (o.amp || 2) * T, per: o.per || 150, pw: 52, pa: 0, dx: 0, dy: 0, plataforma: true, largo: true }); }
  passo() { this.t++; const x = this.x; this.x = this.x0 + Math.sin(this.t / this.per * Math.PI * 2) * this.amp; this.dx = this.x - x; if (this.t % 70 === 0 && Math.abs(J.jog.x - this.x) < 200) Som.fx("corrente", .1); }
  desenhar(c) { const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), k = V.c; if (x < -80 || x > V.W + 80) return; for (const d of [-50, 49]) for (let q = y - 40; q > -8; q -= 5) { k.fillStyle = "#1c1410"; k.fillRect(x + d - 1, q - 4, 3, 5); k.fillStyle = q % 2 ? "#8a7460" : "#5c4c40"; k.fillRect(x + d, q - 3, 1, 3); } spr("obj_porao", 3, x, y + 11); }
}
class Penduro { // rede de carga balançando no teto do porão
  constructor(x, y) { Object.assign(this, { x, y, t: x % 80, longe: true, largo: true, sempre: true }); }
  passo() { this.t++; }
  desenhar(c) { const g = Math.sin(this.t * .024) * .07 - Inclina.a * .018, x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -60 || x > V.W + 60) return; k.fillStyle = "#1c140c"; for (let i = 0; i < 90; i += 2) k.fillRect(Math.round(x - g * 60 + g * 60 * i / 90 - 1), Math.round(y - 66 - 90 + i), 3, 2); k.fillStyle = "#b08c50"; for (let i = 0; i < 90; i += 4) k.fillRect(Math.round(x - g * 60 + g * 60 * i / 90), Math.round(y - 66 - 90 + i), 1, 2); spr("obj_porao", 5, x, y, false, { giro: -g }); }
}

// ------------------------------------------------------------------ bichinhos do rio
class Boto { // boto-cor-de-rosa pulando atrás da grade
  constructor(x, y, o) { Object.assign(this, { x: o.x0 * T, y, x0: o.x0 * T, x1: o.x1 * T, s: y - (o.h || 34), t: 60, on: 0, fundao: true, largo: true, sempre: true }); }
  passo() { this.t++; const c = J.cam; if (!this.on) { if (this.t > 280 && c.x + V.W > this.x0 && c.x < this.x1) { this.on = 1; this.t = 0; this.x = lim(c.x + sorte(80, V.W - 60), this.x0 + 40, this.x1 - 40); } return; } this.x -= .5; if (this.t > 52) { this.on = 0; this.t = Math.random() * 120 | 0; } }
  desenhar(c) { if (!this.on) return; const k = V.c, x = this.x + this.t * .9 - c.x, s = Math.round(this.s - c.y), f = this.t / 52, y = s + 16 - Math.sin(f * Math.PI) * 34; k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, s)); k.clip(); spr("bichosb", f < .34 ? 0 : f < .62 ? 1 : 2, x, y, false, { esc: .62 }); k.restore(); k.fillStyle = "#d8e8ff"; if (this.t < 14 || this.t > 40) for (let i = 0; i < 7; i++) k.fillRect(Math.round(x - 14 + i * 5), s - 2 - ((i * 5 + this.t) % 7), 2, 2); k.fillRect(Math.round(x - 16), s, 32, 1); }
}
class Soco { // socó-dorminhoco na grade: vai embora quando a gente chega
  constructor(x, y) { Object.assign(this, { x, y, t: x % 60, dir: -1, largo: true }); }
  passo() { this.t++; const j = J.jog; if (!this.voa) { if (Math.abs(j.x - this.x) < 76) { this.voa = 1; this.t = 0; this.dir = this.x > j.x ? 1 : -1; Som.fx("garcab", .5); } return; } this.x += this.dir * 1.8; this.y -= this.t < 40 ? 1.5 : .8; if (this.t > 300) this.morto = true; }
  desenhar(c) { spr("bichosb", this.voa ? (this.t % 18 < 9 ? 5 : 6) : 4, this.x - c.x, this.y - c.y, this.dir < 0); }
}
class Perereca { constructor(x, y) { Object.assign(this, { x, y, y0: y, t: x % 50, vy: 0, dir: 1 }); } passo() { this.t++; const j = J.jog; if (this.y < this.y0 || this.vy < 0) { this.vy += .2; this.y = Math.min(this.y0, this.y + this.vy); this.x += this.dir * 1.6; if (this.y >= this.y0) this.vy = 0; return; } if (Math.abs(j.x - this.x) < 44 && this.t > 24) { this.dir = Math.sign(this.x - j.x) || 1; this.vy = -3; this.t = 0; Som.fx("bolha", .4); const p = J.mapa.piso(lim(this.x + this.dir * 46, 4, J.mapa.w * T - 4), this.y - 6, this.y + 6, true, false); if (p == null) this.dir *= -1; } } desenhar(c) { spr("bichosb", this.y < this.y0 ? 11 : 10, this.x - c.x, this.y - c.y + 1, this.dir < 0); } }
class Lagartixa { constructor(x, y) { Object.assign(this, { x, y, x0: x, t: x % 90, dir: 1, fundao: true, largo: true }); } passo() { this.t++; if (this.t % 150 < 26) { this.x += this.dir * .9; if (Math.abs(this.x - this.x0) > 34) this.dir = Math.sign(this.x0 - this.x); } } desenhar(c) { spr("bichosb", this.t % 150 < 26 && this.t & 4 ? 9 : 8, this.x - c.x, this.y - c.y, this.dir < 0); } }

// ------------------------------------------------------------------ os contrabandistas: ninguém de farda, cada um com o que tem na mão
const acertou = (p, rx, h) => { const j = J.jog; return j.est !== "morto" && Math.abs(j.x - p.x) < rx + j.mw && p.y > j.y - j.alt - 2 && p.y - h < j.y; };
class Semente { // semente de tucumã no estilingue
  constructor(x, y, vx) { Object.assign(this, { x, y, vx, vy: -.3, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .016; this.x += this.vx; this.y += this.vy; if (J.mapa.cheio(this.x, this.y) || this.t > 90) { this.morto = true; J.fx(9, this.x, this.y, { vida: 6, esc: .4 }); return; } if (acertou(this, 3, 4) && J.jog.ferir(7, this.x)) { this.morto = true; Som.fx("acerto"); } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); k.fillStyle = "#fff0c0"; k.fillRect(x - 3, y - 4, 7, 6); k.fillStyle = "#6a3010"; k.fillRect(x - 2, y - 3, 5, 4); k.fillStyle = "#f0a040"; k.fillRect(x - 1, y - 3, 2, 1); }
}
class CaixaV { // caixote arremessado. cauda: foi a Megalania que jogou
  constructor(x, y, vx, vy, d) { Object.assign(this, { x, y, vx, vy, d: d || 9, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .17; this.x += this.vx; this.y += this.vy; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, this.t > 16, true) : null, b = acertou(this, 9, 15) && J.jog.ferir(this.d, this.x, true); if (p != null || b || J.mapa.cheio(this.x, this.y - 8) || this.t > 200) { this.morto = true; Som.fx("quebra"); jorra(this.x, this.y - 6, 12, 3, PALHA, { tam: 3, vida: 40 }); } }
  desenhar(c) { spr("trecos", 0, this.x - c.x, this.y - c.y, false, { giro: this.t * .16 * (Math.sign(this.vx) || 1) }); }
}
class CocoV { // coco verde: quica uma vez
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, q: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .16; this.x += this.vx; this.y += this.vy; if (acertou(this, 5, 10) && J.jog.ferir(7, this.x)) this.q = 9; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, this.t > 12, true) : null; if (p != null) { this.y = p; this.vy = -2.6; this.q++; Som.fx("osso", .1); } if (this.q > 1 || J.mapa.cheio(this.x, this.y - 6) || this.t > 200) { this.morto = true; Som.fx("osso"); jorra(this.x, this.y - 5, 10, 2.4, ["#57ac34", "#ffffff", "#ceffce"], { tam: 2, vida: 34 }); } }
  desenhar(c) { spr("trecos", 1, this.x - c.x, this.y - c.y, false, { giro: this.t * .2 * (Math.sign(this.vx) || 1) }); }
}
class RedeT extends RedeV { desenhar(c) { spr("trecos", 2, this.x - c.x, this.y - c.y + 14, this.vx < 0, { esc: lim(.35 + this.t * .035, 0, 1), giro: Math.sin(this.t * .12) * .16 }); } } // tarrafa de pescador
class EspumaV { // jato do extintor: empurra para trás
  constructor(x, y, dir) { Object.assign(this, { x, y, dir, vx: dir * sorte(2.8, 3.6), vy: sorte(-.5, .3), t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vx *= .965; this.vy += .012; this.x += this.vx; this.y += this.vy; if (this.t > 40 || J.mapa.cheio(this.x, this.y)) this.morto = true; const j = J.jog; if (acertou(this, 8, 14)) { const n = j.x + this.dir * 1.6; if (!J.mapa.cheio(n + this.dir * j.mw, j.y - 12)) j.x = n; if (j.inv <= 0 && j.ferir(5, this.x)) this.morto = true; } }
  desenhar(c) { spr("trecos", 3, this.x - c.x, this.y - c.y + 8, this.dir < 0, { esc: .35 + this.t * .02, alfa: this.t > 26 ? .55 : .9 }); }
}
class Chinelo { constructor(x, y, d) { Object.assign(this, { x, y, vx: d * sorte(.6, 1.6), vy: -sorte(3, 4.4), t: 0, g: 0, naFrente: true }); } passo() { this.t++; if (this.t > 220) this.morto = true; if (this.no) return; this.vy += .2; this.g += .3; this.x += this.vx; this.y += this.vy; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, true, true) : null; if (p != null) { this.y = p; this.no = 1; this.g = 0; } } desenhar(c) { if (this.t > 190 && this.t & 2) return; spr("trecos", 7, this.x - c.x, this.y - c.y + 1, this.vx < 0, { giro: this.g }); } }
const CAPA = { // arma: quadros de preparo; fim: volta; espera: entre um golpe e outro; ve: alcance
  1: { arma: 40, fim: 26, espera: 46, ve: 230 }, 2: { arma: 44, fim: 30, espera: 60, ve: 210 }, 3: { arma: 19, fim: 32, espera: 8, ve: 190, perto: 46 }, 4: { arma: 42, fim: 26, espera: 62, ve: 190 }, 5: { arma: 36, fim: 24, espera: 50, ve: 220 }, 6: { arma: 32, fim: 58, espera: 56, ve: 180, perto: 106 }
};
class Capan extends Guarda {
  constructor(x, y, o) { super(x, y, o || {}); this.k = o.k || 1; this.K = CAPA[this.k]; this.n = "capa" + this.k; if (this.k === 2) this.res = 3; this.risco = "#0a0e1c"; }
  adormecer(n) { const j = this.jaDormiu; super.adormecer(n); if (!j) J.novo(new Chinelo(this.x, this.y - 16, -this.dir)); }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = DIFI[J.dif].vel, K = this.K;
    if (this.est === "mira") { this.vx = 0; this.grav(); if (this.t < K.arma * .5) this.encara(dx); const s = Math.round(K.arma / v); if (this.t === s) this.solta(dx, a, j); if (this.k === 6 && this.t > s && this.t < s + 38 && this.t % 4 === 0) J.novo(new EspumaV(this.x + this.dir * 24, this.y - 29, this.dir)); if (this.t > s + K.fim / v) { this.est = "ronda"; this.t = 0; } return; }
    if (this.est === "foge") { this.vx = this.dir * 2.4; this.grav(); this.an += .2; if (this.t > 60 || this.parede || this.beira(this.dir)) { this.est = "ronda"; this.t = 0; } return; }
    if (this.ve(this.viu ? K.ve + 40 : K.ve - 20, 80) && (this.viu || Math.sign(dx) === this.dir || a < 50)) {
      if (!this.viu) { this.viu = true; this.susto = 26; Som.fx(MULHER[this.k] ? "gritom" : "guarda"); this.vy = -1.5; } if (this.susto > 0) { this.susto--; this.vx = 0; this.encara(dx); this.grav(); return; }
      if (K.perto && a > K.perto) { this.encara(dx); this.vx = this.chao && (this.beira(this.dir) || this.parede) ? 0 : this.dir * (this.k === 3 ? 2 : 1.3) * v; this.grav(); this.an += Math.abs(this.vx) * .05; return; }
      if (!K.perto && a < 40 && Math.random() < .02) { this.est = "foge"; this.t = 0; this.dir = -Math.sign(dx) || 1; return; } if (this.t > K.espera) { this.est = "mira"; this.t = 0; this.vx = 0; return; } this.vx = 0; this.encara(dx); this.grav(); return;
    }
    if (this.fixo) { this.vx = 0; this.grav(); } else this.ronda(.8);
  }
  solta(dx, a, j) {
    const d = this.dir, x = this.x + d * 18, y = this.y - 34; if (this.k === 1) { Som.fx("estilingue"); J.novo(new Semente(x, y, d * 4.4)); } else if (this.k === 2) { Som.fx("lanca"); J.novo(new CaixaV(x, y - 14, d * lim(a / 48, 1, 3.6), -4)); } else if (this.k === 4) { Som.fx("rede"); J.novo(new RedeT(x, y, d * 3.8, -1.1, false)); } else if (this.k === 5) { Som.fx("lanca"); J.novo(new CocoV(x, y - 4, d * lim(a / 44, 1.2, 3.8), -3.4)); } else if (this.k === 6) Som.fx("gas");
    else { Som.fx("lanca"); if (Math.sign(dx) === d && a < 62 && Math.abs(j.y - this.y) < 40 && j.ferir(10, this.x, true)) Som.fx("acerto"); }
  }
  corpo(c) { let q; const s = Math.round(this.K.arma / DIFI[J.dif].vel); if (this.caido || this.dorme > 0) q = this.chao ? 14 : 13; else if (this.tonto > 0) q = this.chao ? 12 : 13; else if (this.est === "mira") q = this.t < s ? 9 : this.t < s + (this.k === 6 ? 40 : 16) ? 10 : 8; else if (this.est === "foge") q = 15; else if (this.susto > 0) q = this.susto > 13 ? 12 : 11; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2.4) % 8 : 8; this.ponto(this.n, q, c); }
}
class Fujao { // sai correndo de braços para cima
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k, dir: o.dir || -1, t: -(o.d || 0), v: o.v || 2.7, fala: o.fala, largo: true, sempre: true }); }
  passo() { if (++this.t < 0) return; if (this.t === 1) Som.fx(MULHER[this.k] ? "gritom" : "guarda"); this.x += this.dir * this.v; const m = J.mapa, p = m.piso(lim(this.x, 3, m.w * T - 4), this.y - 20, this.y + 24, true, true); if (p != null) this.y = p; if (this.t % 9 === 0) Som.fx("passinho"); if (this.t > 260 || this.x < 10) this.morto = true; }
  desenhar(c) { if (this.t < 0) return; spr("capa" + this.k, 15, this.x - c.x, this.y - c.y + 2 - Math.abs(Math.sin(this.t * .3)) * 4, this.dir < 0); if (this.fala && this.t < 110) txt(this.fala, this.x - c.x, this.y - c.y - 74, "ouro", 1, "c"); }
}

// ------------------------------------------------------------------ redes, camarotes, som e contêiner
class RedeM { // rede de dormir: joga para cima. dono: tem contrabandista dormindo dentro
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, n: 0, dono: o && o.dono, mola: true, plataforma: true, pw: 36, pa: 34, dx: 0, dy: 0, largo: true }); }
  lanca(j) { Object.assign(j, { vy: -7.6, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 34; Som.fx("mola"); }
  passo() {
    this.n++; const j = J.jog, d = Math.abs(j.x - this.x); if (this.dono && Math.abs(j.y - this.y) < 90) { if (this.n % 80 === 20 && d < 260) { J.zzz(this.x + 6, this.y - 60); Som.fx("ronco", .5); } if (d < 54 && !this.cai) { this.cai = 1; } if (this.cai && ++this.cai > 16) { const k = this.dono, dir = j.x < this.x ? 1 : -1; this.dono = 0; this.t = 40; const e = J.novo(new Capan(this.x + dir * 10, this.y - 40, { k, dir: -dir })); e.vy = -3; e.vx = dir * 1.5; e.chao = false; e.tonto = 78; e.viu = true; Som.fx(MULHER[k] ? "gritom" : "guarda"); Som.fx("mola"); if (!RedeM.disse) { RedeM.disse = 1; J.aviso(P("ELE CAIU DA REDE! AS REDES VAZIAS JOGAM VOCÊ PARA CIMA.", "HE FELL OUT OF THE HAMMOCK! EMPTY HAMMOCKS BOUNCE YOU UP.")); } } } CaixaSurpresa.prototype.passo.call(this);
  }
  desenhar(c) { const k = V.c, tr = this.cai && this.dono ? Math.sin(this.n * 1.6) * .05 : 0, a = this.t > 0 ? Math.sin(this.t * .7) * this.t * .005 : Math.sin(this.n * .035) * .006; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y + 2)); k.scale(1 + tr, 1 - a); spr("obj_redes", this.dono ? 1 : 0, 0, 0); k.restore(); }
}
class PortaC { // camarote: a porta treme e arrebenta
  constructor(x, y, o) { Object.assign(this, { x, y, o, est: 0, t: 0, fundao: true, largo: true, sempre: true }); }
  passo() { const j = J.jog, X = this.x - 16; if (this.est === 0) { if (Math.abs(j.x - X) < (this.o.d || 74) && Math.abs(j.y - this.y) < 60) { this.est = 1; this.t = 0; } return; } this.t++; if (this.est === 1) { if (this.t % 14 === 1) { Som.fx("caixa"); J.trem(2); } if (this.t > (this.o.k ? 34 : 46)) { this.est = 2; Som.fx("quebra"); J.trem(6); jorra(X, this.y - 34, 22, 3.6, ["#2f6cc0", "#74a4ec", "#d8b078", "#5a3a20"], { tam: 3, vida: 50 }); const d = Math.sign(j.x - X) || -1; if (this.o.k) J.novo(new Fujao(X, this.y, { k: this.o.k, dir: d, fala: P("SOCORRO!", "HELP!") })); else { const e = J.novo(new Vesp(X, this.y, { dir: d, fraco: this.o.fraco })); e.viu = true; e.ruge = 18; e.vy = -3; e.vx = d * 1.6; e.chao = false; Som.fx("vesp"); } } } }
  desenhar(c) { spr("obj_redes", this.est === 2 ? 5 : 4, this.x - c.x + (this.est === 1 ? ((this.t >> 1) & 1) * 2 - 1 : 0), this.y - c.y + 3); }
}
class SomB { // paredão de som: o grave deixa todo mundo tonto
  constructor(x, y) { Object.assign(this, { x, y, t: 0, carga: 0, raio: 42, fundao: true, largo: true, sempre: true }); }
  usar() { if (this.carga > 0) { Som.fx("nao"); return true; } this.carga = 540; this.t = 70; Som.fx("alavanca"); Som.fx("grave"); J.trem(9); Ctl.vibra(200); let n = 0; for (const e of J.ents) if (e.inimigo && !e.chefe && e.levar && !e.morto && Math.abs(e.x - this.x) < 330 && Math.abs(e.y - this.y) < 140 && e.levar("flash", 1, 1)) n++; J.aviso(n ? P("O GRAVE DERRUBOU TODO MUNDO! AGORA É COM VOCÊ!", "THE BASS KNOCKED THEM SILLY! YOUR TURN!") : P("ESSE SOM É ALTO MESMO!", "THAT IS ONE LOUD SOUND SYSTEM!")); return true; }
  passo() { if (this.carga > 0) this.carga--; if (this.t > 0) { this.t--; if (this.t % 18 === 0) { Som.fx("grave", .1); J.trem(4); } } const j = J.jog, d = Math.abs(j.x - this.x); if (!this.carga && d < 42 && Math.abs(j.y - this.y) < 34) { J.dicaUsar = { x: this.x, y: this.y - 52 }; if (!this.disse) { this.disse = 1; J.aviso(P("APERTE PARA CIMA E LIGUE O PAREDÃO DE SOM!", "PRESS UP TO TURN ON THE SOUND SYSTEM!")); } } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -120 || x > V.W + 120) return; spr("obj_teto", 1, x, y + (this.t & 4 ? -1 : 0)); if (this.t > 0) { const k = V.c, r = (70 - this.t) * 5 % 170; k.strokeStyle = "#ffe48c"; k.globalAlpha = .7; k.lineWidth = 2; for (const q of [r, r + 60]) { k.beginPath(); k.arc(Math.round(x), Math.round(y - 40), 20 + q, 0, 7); k.stroke(); } k.globalAlpha = 1; } else if (!this.carga && !V.tinta) { if ((J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) > 46) txt(P("LIGUE O SOM!", "PLAY IT LOUD!"), x, y - 104, "ouro", 1, "c"); halo(x - 34 + ((J.t >> 4) % 5) * 17, y - 76, 9, "#fff0a0"); } }
}
const CONTE_Y = [3, 12, 16];
class Conte { // o contêiner: primeiro no porão, só batendo por dentro; depois na proa, abrindo
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q || 0, proa: o.proa, t: 0, bate_: 0, n: 0, fundao: true, largo: true, sempre: true }); }
  bate(f) { this.bate_ = 16; this.n++; Som.fx("lataria"); J.trem(f || 5); if (!this.proa && this.n === 2) { this.q = 1; jorra(this.x - 20, this.y - 90, 18, 3, LATA, { tam: 3, vida: 46 }); } }
  abre() { this.q = 2; Som.fx("quebra"); Som.fx("lataria"); Som.fx("corrente"); J.trem(14); Ctl.vibra(240); J.novo(new PortaV(this.x - 74, this.y - 40)); jorra(this.x - 70, this.y - 46, 34, 4.6, LATA, { tam: 3, vida: 60 }); }
  passo() { this.t++; if (this.bate_ > 0) this.bate_--; if (this.proa) { if (this.q < 2 && !J.trava && Math.abs(J.jog.x - this.x) < 620 && this.t % 200 === 0) { this.bate_ = 10; Som.fx("lataria", .5); } return; } const j = J.jog; if (Math.abs(j.x - this.x) < 190 && this.t > 100) { this.t = 0; this.bate(this.n ? 5 : 8); if (this.n === 1) J.aviso(P("TEM ALGUMA COISA ENORME AÍ DENTRO...", "THERE IS SOMETHING HUGE IN THERE...")); if (this.n === 2) J.aviso(P("AINDA BEM QUE A PORTA ESTÁ ACORRENTADA.", "GOOD THING THE DOOR IS CHAINED.")); } }
  desenhar(c) { const b = this.bate_ > 0 ? (this.bate_ & 2 ? 2 : -2) : 0; if (this.proa) { V.c.fillStyle = "#0c1810"; V.c.fillRect(Math.round(this.x - c.x - 34), Math.round(this.y - c.y - 16), 126, 16); } spr("obj_conte", this.q, this.x - c.x + b, this.y - c.y + CONTE_Y[this.q] - (this.bate_ > 12 ? 2 : 0)); }
}
class Voadeira { // a canoa a motor encosta quando a chefe dorme
  constructor(x, y) { Object.assign(this, { x, y, d: 300, t: 0, fundao: true, largo: true, sempre: true }); }
  passo() { this.t++; if (!J.solto) return; if (this.d > 0) { this.d = Math.max(0, this.d - Math.max(.4, this.d * .022)); if (this.t % 12 === 0) Som.fx("popopo", .1); } }
  desenhar(c) { if (!J.solto) return; spr("obj_porto", 1, this.x - this.d - c.x, this.y - c.y - 1 + Math.sin(this.t * .06) * 1.4); }
}
class PortaV { constructor(x, y) { Object.assign(this, { x, y, vx: -3.6, vy: -5, g: 0, t: 0, naFrente: true, largo: true, sempre: true }); } passo() { this.t++; if (this.no) return; this.vy += .2; this.x += this.vx; this.y += this.vy; this.g -= .13; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, false, true) : null; if (p != null) { this.y = p; if (this.vy > 2.4) { this.vy = -1.8; Som.fx("lataria"); J.trem(4); } else { this.no = 1; this.g = 0; } } } desenhar(c) { if (this.no && this.t > 300) { if (this.t > 340) this.morto = true; if (this.t & 2) return; } spr("obj_conte", 3, this.x - c.x, this.y - c.y + 3, false, this.g ? { giro: this.g } : null); } }

// ------------------------------------------------------------------ Arizonassauro: parente dos jacarés, com vela nas costas
FERA.arizo = { mw: 26, alt: 44, res: 6, v: 1.4, cor: 3.1, dano: 11, cab: [48, 40], salta: 1, corre: 1, voz: "arizo", nome: P("ARIZONASSAURO", "ARIZONASAURUS") };
class Arizo extends Fera {
  constructor(x, y, o) { super(x, y, { n: "arizo", dir: o.dir || -1, visao: 12, raio: 5 }); if (o.espia) { espera_(this, "espia"); this.gat = o.espia * T; } }
  get fundao() { return this.est === "espia"; } get invulneravel() { return this.est === "espia"; }
  passo() {
    const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), e = this.est;
    if (e === "espia") { this.t++; if (!this.vem) { if (a < this.gat && Math.abs(j.y - this.y) < 100) { this.vem = 1; this.t = 0; J.aviso(P("TEM UMA VELA SAINDO DE TRÁS DAQUELAS CAIXAS...", "THERE IS A SAIL STICKING OUT BEHIND THOSE CRATES...")); Som.fx("arizo2"); } return; } if (this.t > 64 || a < 60) { this.dir = Math.sign(dx) || -1; espera_(this, "ruge"); this.vy = -3.4; this.chao = false; Som.fx("arizo"); J.trem(5); jorra(this.x, this.y - 30, 20, 3.4, PALHA, { tam: 3, vida: 46 }); } return; }
    if (e === "chicote") { if (this.base()) return; this.vx = 0; this.grav(); if (this.t === 13) { Som.fx("lanca"); J.fx(14, this.x + Math.sign(dx) * 44, this.y - 4); if (a < 82 && j.y > this.y - 26) j.ferir(11, this.x, true); } if (this.t > 34) espera_(this, "volta"); return; }
    if (e === "anda" && !this.fora && this.t > 3 && this.t < 14 && Math.sign(dx) !== this.dir && a < 80 && a > 12 && Math.abs(j.y - this.y) < 30) { espera_(this, "chicote"); return; } super.passo();
  }
  quadro() { const e = this.est, t = this.t; if (this.dorme > 0) return 18; if (this.tonto > 0 || e === "tonta") return 17; if (e === "espia") return this.vem ? 19 : 8; if (this.pisca > 3) return 16; if (e === "ruge") return t < 44 ? 9 : 8; if (e === "agacha") return 10; if (e === "bote") return 13; if (e === "cisca") return t % 13 < 7 ? 10 : 8; if (e === "morde") return t < 13 ? 10 : t < 24 ? 11 : 12; if (e === "volta") return t < 12 ? 15 : 8; if (e === "chicote") return t < 10 ? 10 : 14; if (e === "corre") return 4 + Math.floor(this.an * 1.5) % 4; return Math.abs(this.vx) > .15 ? Math.floor(this.an * 1.9) % 4 : 8; }
}

// ------------------------------------------------------------------ Megalania, a chefe: o maior lagarto que já existiu
FERA.mega = { mw: 50, alt: 48, res: 1e9, v: 1.3, cor: 3.5, dano: 11, cab: [88, 30], corpo: 104, vida: [78, 92, 88], couro: .75, voz: "mega", voz2: "mega2", nome: P("MEGALANIA", "MEGALANIA"), q: CHQ };
class Mega extends Chefao {
  constructor(x, y) { super(x, y, "mega", { caiu: P("A MEGALANIA DORMIU! A VOADEIRA ESTÁ ESPERANDO DO LADO DO BARCO.", "MEGALANIA IS ASLEEP! THE SPEEDBOAT IS WAITING ALONGSIDE.") }); Object.assign(this, { largo: true, canto: 0, seq: 0, calma: 70, y0: y, fuV: 0, lascas: LATA, avisoCorre: P("ELA VAI INVESTIR! SUBA NAS CAIXAS!", "SHE IS GOING TO CHARGE! CLIMB THE CRATES!") }); }
  get C() { return J.mapa.conte * T; }
  acorda() { this.escondido = true; this.x = this.C + 74; this.dir = -1; this.y = this.y0; espera_(this, "entra"); this.cx = J.ents.find(e => e instanceof Conte && e.proa); }
  levar(t, f, d) { if (this.est === "sobe" && /flash|rede/.test(t)) return false; return super.levar(t, f, d); }
  partes() { if (this.est === "sobe" && this.k === 1) return [[this.x, this.y + 20, 60, 90]]; return super.partes(); }
  passo() {
    if (this.vd > 0 && !/entra|espera/.test(this.est)) muniCai(this); const f = this.furia; if (this.vd <= 0 && this.y < this.y0 - 1) { this.t++; if (this.pisca > 0) this.pisca--; this.y = Math.min(this.y0, this.y + 3.4); if (this.x > this.C - 106) this.x -= 4; this.vx = this.vy = 0; if (this.y >= this.y0) J.trem(8); return; }
    if (this.vd <= 0 && this.x > this.C - 104) this.x -= 2; if (this.vd > 0 && f > this.fuV && this.est === "anda") { espera_(this, "ruge"); Som.fx(this.f.voz); this.aoRugir(); }
    if (this.vd > 0 && f === 2 && !/entra/.test(this.est)) { this.ba = (this.ba || 0) + 1; const q = this.ba % 460; if (q === 40) { this.bd = -(this.bd || 1); Som.fx("apitob"); if (this.ba < 900) J.aviso(P("O BARCO ESTÁ ADERNANDO! SEGURE FIRME!", "THE BOAT IS TILTING! HOLD ON!")); } if (q > 76 && q < 270) Inclina.manda(this.bd * 13); if (q === 110 && J.trava) J.novo(new Tambor(this.bd > 0 ? J.trava[0] + 16 : this.C - 16, this.y0, this.bd)); }
    if (this.vd > 0 && J.trava && this.est === "anda" && this.t <= 1) { const j = J.jog, perto = Math.abs(j.x - this.x) < 150 && (j.x > this.C - 80 || j.x < J.trava[0] + 80); this.canto = perto ? this.canto + 1 : 0; if (this.canto > 2) { this.canto = 0; espera_(this, "sobe"); } } // quem ficou encurralado ganha espaço: ela sai de cima e vai para o contêiner
    super.passo(); if (this.vd > 0 && !/entra|sobe/.test(this.est)) { const m = this.C - (this.dir > 0 ? 96 : 62); if (this.x > m) this.x = Math.max(m, this.x - 4); }
  }
  aoRugir() { this.fuV = this.furia; const [a, b] = J.trava || [this.x - 200, this.x + 200], m = (a + b) / 2; J.novo(new Item(J.jog.x < m ? m + 60 : m - 60, J.cam.y + 16, 7, { cai: 1 })); J.novo(new Item(m, J.cam.y + 8, 0, { cai: 1 })); }
  escolhe(a) { if (J.jog.y < this.y0 - 36 && a < 130 && this.seq % 3 === 0) return "pisa"; return [["lingua", "cisca", "pisa", "varre", "cisca"], ["sobe", "lingua", "cisca", "baba", "pisa", "varre"], ["sobe", "cisca", "baba", "lingua", "varre", "cisca"]][this.furia][this.seq % [5, 6, 6][this.furia]]; }
  e_entra(dx, a, v, j) { // três pancadas, os contrabandistas fogem, a porta voa e ela se espreme para fora
    const t = this.t, C = this.C, q = this.cx; J.cena = true; J.foco = { x: C - 70, y: this.y0 - 66 }; this.vx = this.vy = 0; if (t === 26 || t === 62 || t === 96) q && q.bate(9); if (t === 60) { J.novo(new Fujao(C - 40, this.y0, { k: 2, dir: -1, fala: P("ELA VAI SAIR!", "SHE IS COMING OUT!") })); J.novo(new Fujao(C - 26, this.y0, { k: 6, dir: -1, d: 16 })); }
    if (t === 118) { q && q.abre(); this.escondido = false; } if (t < 132) return; if (this.x > C - 118) { this.x -= this.x > C - 20 ? 1.3 : 1.9; this.an += .09; if (t % 22 === 0) { Som.fx("passo", .1); J.trem(3); } return; } this.urro = (this.urro || 0) + 1; if (this.urro === 10) { Som.fx("mega"); J.trem(10); Ctl.vibra(200); J.aviso(P("A MEGALANIA ESTÁ SOLTA! SETE METROS DE LAGARTO!", "MEGALANIA IS LOOSE! SEVEN METERS OF LIZARD!")); } if (this.urro > 80) { J.cena = false; J.foco = null; espera_(this, "anda"); }
  }
  q_entra() { return this.urro > 9 && this.urro < 70 ? 9 : this.urro ? 8 : this.x > this.C - 46 ? 23 : Math.floor(this.an * 1.4) % 4; }
  e_morde(dx, a, v, j) { if (this.t === 1 && j.y < this.y0 - 36) return espera_(this, "pisa"); super.e_morde(dx, a, v, j); }
  e_lingua(dx, a, v, j) { // a língua comprida prova o ar; depois vem o bote
    const E = Math.round(40 / v), t = this.t; if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("cospe"); if (!this.disse) { this.disse = 1; J.aviso(P("QUANDO A LÍNGUA APARECER, SAIA DA FRENTE!", "WHEN THE TONGUE COMES OUT, GET OUT OF THE WAY!")); } } if (t < E) { this.vx = 0; this.grav(); return; } if (t === E) Som.fx("mega2"); this.vx = t < E + 20 ? this.dir * 5.2 * v : aprox(this.vx, 0, .5); this.grav(); if (t < E + 22 && !this.furou && (j.x - this.x) * this.dir > 20 && a < 122 && j.y > this.y - 40 && j.ferir(11, this.x, true)) { this.furou = 1; Som.fx("morde"); } if (t === E + 20) Som.fx("morde"); if (t > E + 64) { this.furou = 0; espera_(this, "anda"); }
  }
  q_lingua() { const E = Math.round(40 / (vel_() * (1 + this.furia * .09))); return this.t < E ? 20 : this.t < E + 22 ? 11 : 12; }
  e_pisa(dx, a, v, j) { if (this.t === 1) this.dir = Math.sign(dx) || this.dir; if (this.t > 26 && this.t < 40 && !this.furou && (j.x - this.x) * this.dir > -20 && (j.x - this.x) * this.dir < 104 && j.y > this.y - 128) this.furou = j.ferir(10, this.x, true); if (this.t > 58) this.furou = 0; super.e_pisa(dx, a, v, j); }
  e_corre(dx, a, v, j) {
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 60, this.y - 2); J.trem(3); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 34) < 64 && j.y > this.y - 30) j.ferir(11, this.x, true);
    const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= this.C - 98) { espera_(this, "tonta"); this.vx = -this.dir * 1.5; J.trem(12); Som.fx("lataria"); Som.fx("quebra"); if (this.dir > 0 && this.cx) this.cx.bate(10); jorra(this.x + this.dir * (L - 8), this.y - 40, 20, 3, this.dir > 0 ? LATA : BRANCA, { tam: 3, vida: 50 }); if (!this.disse2) { this.disse2 = 1; J.aviso(P("BATEU A CABEÇA! ATIRE AGORA!", "SHE BUMPED HER HEAD! SHOOT NOW!")); } }
  }
  q_corre() { return 4 + Math.floor(this.an * 1.5) % 4; }
  q_anda() { return Math.abs(this.vx) > .15 ? Math.floor(this.an * 1.7) % 4 : 8; }
  e_varre(dx, a, v) { // vira de costas e a cauda arremessa caixotes
    const t = this.t; this.vx = 0; this.grav(); if (t === 1) { this.dir = -(Math.sign(dx) || 1); Som.fx("mega2"); } if (t === 32) { Som.fx("lanca"); J.trem(5); const d = -this.dir, n = this.furia ? 3 : 2; for (let i = 0; i < n; i++) J.novo(new CaixaV(this.x + d * 78, this.y - 26, d * lim(a / 58, 1, 5) * (.72 + i * .32), -4.6 - i * .5, 9)); if (a < 118 && Math.sign(J.jog.x - this.x) === d && J.jog.y > this.y - 30) J.jog.ferir(9, this.x, true); } if (t > 62) espera_(this, "volta");
  }
  q_varre() { return this.t < 28 ? 10 : 15; }
  e_baba(dx, a, v) { const t = this.t, n = this.furia > 1 ? 4 : 3; this.vx = 0; this.grav(); if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("mega"); if (!this.disse3) { this.disse3 = 1; J.aviso(P("A BABA É VENENOSA! NÃO PISE NAS POÇAS!", "HER DROOL IS VENOMOUS! STAY OUT OF THE PUDDLES!")); } } if (t >= 30 && (t - 30) % 9 === 0 && (t - 30) / 9 < n) { const i = (t - 30) / 9; Som.fx("cospe"); J.novo(new Gosma(this.x + this.dir * 84, this.y - 74, this.dir * lim(a / 56, 1, 4.4) * (.6 + i * .34), -3.6)); } if (t > 84) espera_(this, "volta"); }
  q_baba() { return this.t < 70 ? 9 : 8; }
  e_sobe(dx, a, v, j) { // corre, escala o contêiner e pula em cima da sombra
    const C = this.C, t = this.t, H = 100; this.chao = false; if (!this.k) { this.dir = 1; this.vx = 0; this.vy = 0; this.y = this.y0; this.x += 3.3 * v; this.an += .2; if (t % 9 === 0) { J.trem(2); Som.fx("passo", .1); } if (t > 14 && Math.abs(dx - 34) < 60 && j.y > this.y - 30) j.ferir(9, this.x, true); if (this.x >= C - 74) { this.k = 1; this.t = 0; Som.fx("lataria"); if (!this.disse4) { this.disse4 = 1; J.aviso(P("ELA VAI PULAR LÁ DE CIMA! SAIA DA SOMBRA!", "SHE WILL JUMP FROM UP THERE! LEAVE THE SHADOW!")); } } return; }
    if (this.k === 1) { const f = Math.min(1, t / (40 / v)); this.x = C - 74 + f * 130; this.y = this.y0 - H * f; if (t % 10 === 0) { Som.fx("pedra", .1); J.fx(14, this.x + 60, this.y - 40); } if (f >= 1) { this.k = 2; this.t = 0; this.dir = -1; this.mira = lim(j.x, J.trava[0] + 90, C - 110); Som.fx("mega"); } return; }
    if (this.k === 2) { if (t < 44 / v) this.mira = lim(this.mira + (j.x + j.vx * 8 - this.mira) * .11, J.trava[0] + 90, C - 110); if (t > 60 / v) { this.k = 3; this.t = 0; this.xa = this.x; Som.fx("mega2"); Som.fx("lanca"); } return; }
    const f = Math.min(1, t / (38 / v)); this.x = this.xa + (this.mira - this.xa) * f; this.y = this.y0 - H * (1 - f) - Math.sin(f * Math.PI) * 54; if (f < 1) return; this.y = this.y0; this.k = 0; this.mira = null; this.chao = true; J.trem(14); Ctl.vibra(180); Som.fx("estrondo"); for (const d of [-1, 1]) { J.novo(new Abalo(this.x + d * 60, this.y0, d, { dano: 8, v: 2.5 * v })); J.fx(14, this.x + d * 50, this.y0 - 4); } if (Math.abs(j.x - this.x) < 78 && j.y > this.y0 - 70) j.ferir(12, this.x, true); espera_(this, "tonta"); this.t = 40;
  }
  q_sobe() { return !this.k ? 4 + Math.floor(this.an * 1.5) % 4 : this.k === 1 ? 21 : this.k === 2 ? (this.t < 24 ? 9 : 10) : 22; }
  desenhar(c) {
    if (this.escondido) return; if (this.mira != null && this.est === "sobe" && !V.tinta) { const k = V.c, x = this.mira - c.x, w = 34 + Math.min(44, this.t * 1.4); k.fillStyle = xadrez(10, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.y0 - c.y - 3), Math.round(w * 2), 6); if (J.t & 8) txt("!", x, this.y0 - c.y - 26, "verm", 2, "c"); }
    if (this.est === "entra" && this.x > this.C - 130) { const k = V.c; k.save(); k.beginPath(); k.rect(0, 0, Math.round(this.C + 46 - c.x), V.H); k.clip(); super.desenhar(c); k.restore(); return; } if (this.est === "sobe" && this.k === 1) return super.desenhar({ x: c.x, y: c.y - 20 }); super.desenhar(c);
  }
}

Object.assign(CRIAR, {
  casco: () => new Casco(), banzeiro: e => new Banzeiro(e.X, e.Y, e), conves: e => new Conves(e.X, e.Y, e), divisab: e => new DivisaB(e.X, e.Y), quina: e => new Quina(e.X, e.Y), degraus: e => new Degraus(e.X, e.Y, e), lampb: e => new LampB(e.X, e.Y), motord: e => new MotorD(e.X, e.Y), balsa: e => new Balsa(e.X, e.Y, e), penduro: e => new Penduro(e.X, e.Y),
  boto: e => new Boto(e.X, e.Y, e), soco: e => new Soco(e.X, e.Y), perereca: e => new Perereca(e.X, e.Y), lagartixa: e => new Lagartixa(e.X, e.Y), capan: e => new Capan(e.X, e.Y, e), redem: e => new RedeM(e.X, e.Y, e), portac: e => new PortaC(e.X, e.Y, e), somb: e => new SomB(e.X, e.Y), conte: e => new Conte(e.X, e.Y, e), arizo: e => new Arizo(e.X, e.Y, e), voadeira: e => new Voadeira(e.X, e.Y)
});

Object.assign(CONSTRUIR, {
  barco() {
    if (typeof IM !== "undefined" && IM.enguiat) IM.enguia = IM.enguiat; RedeM.disse = 0;
    const W = 448, H = 60, Q = 44, B = 50, C = 40, S = 30, N = 40, LUTA = [388, 436], m = new Mapa(W, H, "porao"); m.barco = 1; m.conte = 428; m.ini = [4, Q]; m.fim = [427, N]; m.cor = ["#0c1c1c", "#2c6458", "#a8e0c8"]; m.cacos = MADEIRA;
    const casco = (x0, x1, y) => ({ x0, x1, terra: "conves", cen: "rionoite", dy: y * T, liso: 1 }); m.trechos = [casco(0, 80, Q), { x0: 80, x1: 176, terra: "porao", cen: "porao", dy: B * T }, casco(176, 276, C), casco(276, 354, S), casco(354, 448, N)];
    m.metas = [[24, Q], [52, Q], [73, Q], [84, B], [94, B - 6], [104, B], [116, B], [124, B], [150, B], [170, B], [183, C], [198, C], [219, C], [246, C], [262, C], [275, C], [288, S], [313, S], [342, S], [356, N], [384, N], [426, N, "arena"]];
    m.terreno([[0, Q], [74, Q], [80, B], [112, B]]).terreno([[120, B], [172, B], [182, C], [276, C], [286, S], [344, S], [354, N], [W, N]]).agua(112, 119, B + 1); m.bloco(186, C - 10, 80, 2);
    const de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), po = de("porao"), re = de("redes"), te = de("teto"), co = de("conte"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, lamp = (y, ...l) => { for (const x of l) e("lampb", x, y); };
    const banana = (x, y) => { po(0, x, y); nada(x, y - 3, 3); }, sacos = (x, y) => { po(1, x, y); nada(x, y - 3, 3); }, tambor = (x, y) => { po(6, x, y); nada(x, y - 2, 2); }, caixa = (x, y) => { co(4, x, y); nada(x, y - 2, 3); }, pilha = (x, y) => { co(6, x, y); nada(x, y - 3, 4); }, prancha = (x, y, w) => m.plat(x, y, w, "porao"), viga = (x, y, w) => m.plat(x, y, w, "redes"), toldo = (x, y, w) => m.plat(x, y, w, "teto");
    e("casco", 0, 0); e("conves", 0, Q, { x0: 0, x1: 74 }); e("divisab", 80, B); e("divisab", 176, C + 6); e("quina", 276, C); e("quina", 354, N); e("conves", 0, C, { x0: 186, x1: 216, k: "parede" }); e("conves", 0, C, { x0: 216, x1: 266, k: "redes" }); e("conves", 0, C, { x0: 266, x1: 276 }); e("conves", 0, S, { x0: 286, x1: 344 }); e("conves", 0, N, { x0: 354, x1: 448 });
    e("degraus", 74, Q, { ate: [80, B] }); e("degraus", 172, B, { ate: [182, C] }); e("degraus", 276, C, { ate: [286, S] }); e("degraus", 344, S, { ate: [354, N] });

    // 1. o convés de carga, saindo de Manaus à noite
    e("boto", 0, Q, { x0: 0, x1: 74 }); te(6, 5, Q); banana(12, Q); tambor(16.2, Q); toldo(20, Q - 3, 8); sacos(32, Q); prancha(36, Q - 3, 7); prancha(43, Q - 6, 6); caixa(46.6, Q); co(7, 53, Q); te(6, 41, Q); po(7, 61.6, Q); banana(66, Q); tambor(70.4, Q); lamp(Q - 3.7, 21.6, 26.4);
    e("aviso", 6, Q, { raio: 40, txt: P("O BARCO JÁ SAIU! ACHE O QUE OS CONTRABANDISTAS ESTÃO LEVANDO.", "THE BOAT HAS LEFT! FIND OUT WHAT THE SMUGGLERS ARE CARRYING.") });
    for (const [x, y, c] of [[11.4, Q - 3, 1], [13, Q - 3, 1], [18.6, Q, 0], [46, Q - 2, 1], [65.4, Q - 3, 1]]) e("compye", x, y, { come: c }); e("capan", 27, Q, { k: 1, dir: -1 }); e("capan", 39.5, Q, { k: 2, dir: -1 }); e("capan", 57, Q, { k: 4, dir: -1 }); e("soco", 31, Q - 1.7); e("soco", 50, Q - 1.7); e("perereca", 34.6, Q);
    it([[12, Q - 3, 11], [22, Q - 3, 17], [26, Q - 3, 0], [38, Q - 3, 0], [45, Q - 6, 11], [47.6, Q - 6, 16], [32, Q - 3, 9], [61.6, Q, 7], [66.6, Q - 3, 1]]); e("posto", 60, Q);

    // 2. o porão: o contêiner batendo, a enguia na água do fundo, o banzeiro
    lamp(B - 8.4, 84, 103, 124, 142, 154, 168); e("posto", 84, B); pilha(86, B); e("conte", 94, B, {}); solido(m, 88, B - 6, 12, 6); caixa(102, B); for (const x of [90, 93, 97]) e("compye", x, B - 6, {}); it([[86, B - 3, 0], [92, B - 6, 17], [98, B - 6, 11]]); e("lagartixa", 104, B - 5);
    e("capan", 107, B, { k: 3, dir: -1 }); e("ypu", 110, B, { come: 1, dir: 1, casa: 10 }); e("balsa", 116, B, { amp: 1.4, per: 220 }); e("espreita", 116, B + 1, { n: "enguia", x0: 112, x1: 119, fundo: 40, per: .7 }); it([[116, B - 3, 17], [122, B, 0]]); e("perereca", 121, B);
    e("posto", 123, B); e("banzeiro", 137, B, { x0: 124, x1: 150 }); prancha(127, B - 3, 6); prancha(133, B - 6, 6); prancha(139, B - 3, 6); e("capan", 145, B, { k: 2, dir: -1 }); po(7, 131, B); e("penduro", 148, B - 4.2); it([[129, B - 3, 0], [135, B - 6, 11], [137, B - 6, 16], [142, B - 3, 17]]);
    e("posto", 151, B); it([[152, B, 7]]); caixa(154.4, B); e("motord", 158.6, B); nada(158.6, B - 4, 4); e("vapor", 163, B, { h: 4, per: 190, fase: 0 }); e("vapor", 166, B, { h: 4, per: 190, fase: 95 }); tambor(164.5, B); e("capan", 168.6, B, { k: 3, dir: -1 }); e("ypu", 161, B, { dir: -1, casa: 9, fraco: 1 }); it([[158.6, B - 4, 1], [170, B, 0]]); e("lagartixa", 160, B - 6);

    // 3. a cozinha, os camarotes e o convés das redes
    lamp(C - 7.9, 194, 201.8, 222, 240, 256); e("posto", 185, C); re(6, 191, C); nada(191, C - 2, 4); re(7, 196.6, C); for (const [x, c] of [[190.2, 1], [191.6, 1], [193, 1]]) e("compye", x, C - 2, { come: c }); it([[191, C - 3, 9], [196.6, C, 0]]); e("capan", 200, C, { k: 5, dir: -1 });
    e("portac", 205, C, { d: 60 }); e("portac", 211.6, C, { k: 2, d: 66 }); nada(205, C - 5, 5); nada(211.6, C - 5, 5); it([[213, C, 17]]);
    e("redem", 221, C, {}); viga(224, C - 4, 6); e("redem", 233, C, { dono: 1 }); viga(236, C - 4, 6); e("redem", 245, C, { dono: 4 }); for (const x of [226, 239]) e("micrap", x, C - 5.4); it([[226.6, C - 4, 11], [228.4, C - 4, 17], [238, C - 4, 0], [240, C - 4, 1], [205, C - 5, 16]]); e("capan", 241, C, { k: 6, dir: -1 }); e("soco", 230, C - 1.7);
    e("posto", 250, C); pilha(257.4, C); pilha(261.4, C); e("arizo", 259.4, C, { espia: 7 }); it([[252, C, 7], [268, C, 0], [257.4, C - 3, 0], [261.4, C - 3, 17]]); e("boto", 0, C, { x0: 216, x1: 276 });

    // 4. o bar do terraço, com o paredão de som, enquanto amanhece
    e("posto", 288, S); te(0, 294, S); nada(294, S - 2, 4); te(2, 299.4, S); toldo(301, S - 3, 8); te(7, 312, S); it([[294, S - 2, 9], [303, S - 3, 0], [306.6, S - 3, 17]]); e("capan", 297.4, S, { k: 5, dir: -1 }); e("soco", 291, S - 1.7);
    e("somb", 317, S); nada(317, S - 5, 5); it([[317, S - 5, 11]]); e("capan", 322, S, { k: 6, dir: -1 }); e("capan", 328, S, { k: 3, dir: -1 }); te(5, 331, S); toldo(324, S - 3, 6); it([[326, S - 3, 1]]); e("arizo", 338.6, S, { dir: -1 }); te(4, 340, S); te(2, 335, S); it([[343, S, 7]]); e("boto", 0, S, { x0: 286, x1: 344, h: 30 });

    // 5. a proa: respiro, e o contêiner já está lá
    e("posto", 357, N); e("aviso", 360, N, { raio: 40, txt: P("LEVARAM O CONTÊINER PARA A PROA! E ELE NÃO PARA DE TREMER...", "THEY MOVED THE CONTAINER TO THE BOW! AND IT WILL NOT STOP SHAKING...") }); it([[361, N, 9], [363, N, 0]]); banana(367, N); co(7, 372, N); caixa(378, N); e("capan", 370, N, { k: 4, dir: -1 }); e("soco", 365, N - 1.7); e("compye", 366.6, N - 3, { come: 1 }); e("posto", 383, N); it([[367.6, N - 3, 11], [378, N - 2, 2], [384.4, N, 7], [385.6, N, 0]]); e("boto", 0, N, { x0: 354, x1: 428 });
    // 6. a chefe
    te(6, 390.4, N); pilha(396, N); toldo(404, N - 3, 7); pilha(417, N); it([[396, N - 3, 0], [407.6, N - 3, 1], [417, N - 3, 0]]); e("voadeira", 423.4, N); e("conte", 434, N, { q: 1, proa: 1 }); solido(m, 428, 8, 12, N - 8); e("arena", LUTA[0], N, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefebarco", chefe: (x, y) => new Mega(x, y) }); e("saida", 0, 0, { trava: 1, invis: 1 });
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
