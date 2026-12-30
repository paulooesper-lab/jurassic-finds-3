// Jurassic Finds 3, fase 15: O CÉU. O avião verde do galpão contra os helicópteros, o cargueiro da jaula e as defesas do dirigível da General.
// A tela anda sozinha (o voo vem de voo.js). Ninguém se machuca: todo piloto salta de paraquedas
"use strict";
const LATA_C = ["#5c7a4c", "#8ca45c", "#e8a02c", "#d8d8c8"], FUMO_C = ["#5a5048", "#8c8478", "#b8b0a4"], FAISCA_C = ["#ffffff", "#ffd860", "#ff9c2c"], CHUTE_C = ["#ff5734", "#fff4dc", "#ffce34"], TEMP_C = 900, CHEFE_C = 1216;
const NUVEM_C = [[[11, 66, 74, 35]], [[84, 12, 180, 89], [264, 46, 54, 55]], [[263, 6, 86, 36]], [[349, 0, 126, 101], [320, 50, 29, 51]], [[480, 52, 130, 40], [610, 66, 34, 26]], [[608, 20, 74, 42]]];
PECAS.nuvlonge = ["meio2_ceu3", ...NUVEM_C]; PECAS.nuvperto = ["meio2_ceu3", ...NUVEM_C];
Object.assign(CENARIOS, {
  ceu3: { l: [["pano", "pano_ceu3", { y: -22 }], ["solta", "nuvlonge", { v: .22, base: 122, vy: 0, vao: [90, 260] }], ["faz", (C, cam, t) => marC(cam, t)], ["solta", "nuvperto", { v: .62, base: 292, vy: 0, vao: [30, 150] }]] },
  ceut: { l: [["pano", "pano_ceut", { y: -14 }], ["faz", (C, cam, t) => vorticeC(cam, t)], ["solta", "nuvroxa", { v: .3, base: 262, vy: 0, vao: [10, 90] }], ["solta", "nuvroxa2", { v: .8, base: 304, vy: 0, vao: [-20, 60] }]] }
});
function marC(cam, t) { // brilho correndo no mar, lá embaixo: dá a velocidade
  const k = V.c; for (let i = 0; i < 46; i++) { const f = ruido1(i * 3.3), y = 188 + f * f * 36, L = V.W + 60, x = ((ruido1(i * 7.7) * L - cam.x * (.25 + f * .5)) % L + L) % L - 30; if (Math.sin(t * .08 + i * 2) < -.2) continue; k.fillStyle = f > .6 ? "#d8f4ff" : "#6cb4e8"; k.fillRect(Math.round(x), Math.round(y), Math.round(3 + f * 12), 1); }
}
function vorticeC(cam, t) { // o céu roxo pulsa: a luz da fenda nunca fica parada
  const k = V.c, p = .5 + .5 * Math.sin(t * .045); k.save(); k.globalCompositeOperation = "lighter"; k.globalAlpha = .05 + p * .09; k.fillStyle = "#8c3cff"; k.fillRect(0, 0, V.W, 150); k.restore();
}
{ // nuvens de tempestade: as mesmas peças, escurecidas em roxo
  const T0 = {}; const roxa = () => { const im = IMT("meio2_ceu3"); if (!im || !im.width) return null; if (T0.im) return T0.im; const [a, k] = novaTela(im.width, im.height); k.drawImage(im, 0, 0); const d = k.getImageData ? k.getImageData(0, 0, im.width, im.height) : null; if (d && d.data) { const p = d.data; for (let i = 0; i < p.length; i += 4) { const g = (p[i] * .35 + p[i + 1] * .5 + p[i + 2] * .15) / 255, q = Math.round(g * 7) / 7; p[i] = 26 + q * q * 128; p[i + 1] = 16 + q * q * 82; p[i + 2] = 52 + q * 128; } k.putImageData(d, 0, 0); } return T0.im = a; };
  window.roxaC = roxa; const antes = pecas; pecas = function (n) { // eslint-disable-line no-func-assign
    if (!/^nuvroxa/.test(n)) return antes(n); if (FILA_P[n]) return FILA_P[n]; const im = roxa(); if (!im) return null;
    const P = NUVEM_C.map(R => { const x0 = Math.min(...R.map(r => r[0])), w = Math.max(...R.map(r => r[0] + r[2])) - x0, [a, k] = novaTela(w, im.height), [b, q] = novaTela(w, im.height); for (const [x, y, l, h] of R) k.drawImage(im, x, y, l, h, x - x0, y, l, h); q.translate(w, 0); q.scale(-1, 1); q.drawImage(a, 0, 0); return [a, b]; }); return FILA_P[n] = { P, h: im.height }; };
}
function nuvemC(q, x, y, esc, alfa, vira, roxo) { // uma nuvem solta, do tamanho que precisar
  const im = roxo ? roxaC() : IMT("meio2_ceu3"), R = NUVEM_C[((q % 6) + 6) % 6]; if (!im) return; const x0 = Math.min(...R.map(r => r[0])), x1 = Math.max(...R.map(r => r[0] + r[2])), y0 = Math.min(...R.map(r => r[1])), y1 = Math.max(...R.map(r => r[1] + r[3])), w = (x1 - x0) * esc, h = (y1 - y0) * esc; if (x + w / 2 < 0 || x - w / 2 > V.W) return;
  const k = V.c; k.save(); k.imageSmoothingEnabled = false; if (alfa != null) k.globalAlpha = alfa; k.translate(Math.round(x), Math.round(y)); if (vira) k.scale(-1, 1); for (const r of R) k.drawImage(im, r[0], r[1], r[2], r[3], Math.round(-w / 2 + (r[0] - x0) * esc), Math.round(-h / 2 + (r[1] - y0) * esc), Math.ceil(r[2] * esc), Math.ceil(r[3] * esc)); k.restore();
}
const telaC = (e, f) => e.rx > -(f || 0) && e.rx < V.W + (f || 0), vivoC = j => !/morto|plana/.test(j.est);
function estouroC(x, y, R) { J.novo(new BumC(x, y, R)); }
class BumC { // clarão e fumaça, só de enfeite: não acerta ninguém
  constructor(x, y, R) { Object.assign(this, { x, y, R: R || 26, t: 0, proj: true, sempre: true }); Som.fx("bomba3", .5); jorra(x, y, 10, 3, FAISCA_C, { tam: 2, vida: 30 }); }
  passo() { this.t++; this.x += J.jog.vs ? J.jog.vs * .6 : 0; if (this.t > 26) this.morto = true; }
  desenhar(c) { const t = this.t, q = t < 4 ? 8 : t < 11 ? 9 : t < 18 ? 10 : 11, e = this.R / 46 * (q === 8 ? 1 : .86 + t * .012); if (t < 9) halo(this.x - c.x, this.y - c.y, this.R + 14 - t * 3, "#ffb43c"); sprM("armas3", q, this.x - c.x, this.y - c.y - (q === 11 ? t - 16 : 0), false, { esc: e, alfa: q === 11 ? .75 : 1 }); }
}

// ------------------------------------------------------------------ o avião verde do galpão
const GIRO_T = 30;
class Aviao3 extends AviaoV {
  constructor(q, x, y) { super(q, x, y); Object.assign(this, { vs: 2, giraT: 0, giraR: 0, presa: 0, peso: 0, marca: 0, luzT: 0 }); }
  static painel(bx, by) {
    const c = V.c, j = J.jog, X = bx + 33, y = by + 27, w = 36, b = X + 51; caixa(bx, by, 26, 26, "#10203a"); if (window.ARTE.spr.armas3) sprM("armas3", 4 + (J.t >> 3 & 1), bx + 13, by + 13, false, { alfa: j.redeT > 0 ? .4 : 1 }); c.fillStyle = "#0c0c18"; c.fillRect(bx - 1, by + 27, 30, 9); if (j.forte > 0) txt(P("TRIPLO", "TRIPLE"), bx + 13, by + 28, "verm", 0, "c");
    const barra = (Y, n, v, cor) => { txt(n, X, Y, v >= 1 && J.t & 16 ? "ouro" : "azul"); c.fillStyle = "#000"; c.fillRect(b, Y - 1, w + 2, 8); c.fillStyle = v >= 1 ? cor : "#7a5a34"; c.fillRect(b + 1, Y, Math.ceil(w * lim(v, 0, 1)), 6); };
    barra(y, P("MÍSSIL", "MISSILE"), 1 - Math.max(0, j.redeT) / 190, "#ffd84c"); barra(y + 10, P("GIRO", "ROLL"), 1 - Math.max(0, j.giraR) / 62, "#74ceff");
  }
  ferir(d, x, f) { if (this.giraT > 0) return false; return super.ferir(d, x, f); }
  gira() { this.giraT = GIRO_T; this.giraR = 62; this.presa = 0; this.solta_ = 10; Som.fx("asa"); Som.fx("ventania", .12); for (let i = 0; i < 8; i++) J.fx(0, this.x + sorte(-40, 40), this.cy + sorte(-16, 16), { cor: "#ffffff", tam: 1, vx: -2, vida: 18 }); }
  passo(k, ap) {
    const m = J.mapa; for (const n of ["giraT", "giraR", "presa", "solta_"]) if (this[n] > 0) this[n]--;
    if (!vivoC(this)) { super.passo(k, ap); m.tempestade = this.x > TEMP_C * T; return; }
    this.t++; for (const n of ["inv", "rec", "miraT", "falaT", "redeT", "forte", "abalo"]) if (this[n] > 0) this[n]--; if (!J.mortoT) m.sx += this.vs; if (m.sx > m.w * T - V.W - 400 || (m.sx > (TEMP_C - 90) * T && m.sx < TEMP_C * T && J.miniC)) this.roda(1600); this.chao = false; this.firme = 0; m.tempestade = m.sx > (TEMP_C + 8) * T;
    if (J.fimT) return this.pousa(m);
    const dx = k.dir - k.esq, dy = k.baixo - k.cima, vm = 2.6 * (dx && dy ? .86 : 1) * (this.presa > 0 ? .45 : 1) * Math.max(.5, 1 - this.peso * .16) * (this.giraT > 0 ? 1.4 : 1); if (dy && dy !== this.dyA) { this.dyA = dy; this.bal++; }
    this.vx = aprox(this.vx, dx * vm * .92, .22); this.vy = aprox(this.vy, dy * vm, .24); this.rx = lim(this.rx + this.vx + (m.empX || 0), 50, V.W - 62); this.y = lim(this.y + this.vy + (m.empY || 0), Math.max(58, (m.tetoC || 0) + 24), 214); m.empX = m.empY = 0; this.x = m.sx + this.rx; J.cam.x = m.sx; this.peso = 0;
    if (ap.a && !(this.giraR > 0)) this.gira();
    if ((k.b || window.CELULAR) && this.rec <= 0 && !J.cena) { this.rec = this.forte > 0 ? 9 : 10; const a = lim(this.vy * .2, -.5, .5), N = (y, b) => J.novo(new Dardo(this.x + 40, this.cy + y, 9.6, a + b, this.forte > 0 ? 1 : 0)); N(4, 0); if (this.forte > 0) { N(-3, -1.1); N(9, 1.1); } Som.fx("dardo", .1); }
    if ((ap.c || ap.e) && !(this.redeT > 0) && !J.cena) { this.redeT = 190; Som.fx("lanca"); for (const s of [-1, 1]) J.novo(new MissilC(this.x + 14, this.cy + 6 + s * 7, 1, s * .3, this.vs)); }
    if (this.t % 34 === 0) Som.fx("turbina", .05); const v = this.vida / this.vidaMax; if (v < .5 && this.t % (v < .25 ? 4 : 10) === 0) J.fx(14, this.x - 12, this.cy - 6, { vx: -1.4, vy: -.5, vida: 30, esc: v < .25 ? 1 : .7 });
    if (dx > 0 && this.t % 2 === 0) J.fx(0, this.x - 14, this.cy + 16, { cor: escolha(["#74ceff", "#d8f4ff"]), tam: 2, vx: -1, vida: 12, g: 0 });
  }
  pousa(m) { // entra pela porta de carga do dirigível
    const b = J.chefe, p = b && b.porta ? b.porta() : [this.rx + 60, this.cy]; J.cam.x = m.sx; const f = J.fimT; if (f < 60) { this.rx += (p[0] - 74 - this.rx) * .05; this.y += (p[1] + 12 - this.y) * .05; } else { this.rx += (p[0] - this.rx) * .045; this.y += (p[1] + 12 - this.y) * .09; this.some = Math.min(1, (this.some || 0) + .012); } this.x = m.sx + this.rx;
  }
  desenhar(c) {
    if (this.inv > 0 && !(this.giraT > 0) && this.est === "livre" && !J.fimT && (this.inv >> 1) & 1) return; const x = this.x - c.x, y = this.cy - c.y + (this.abalo > 0 ? (this.abalo & 2 ? 2 : -2) : Math.sin(this.t * .07) * 1.2), v = this.vida / this.vidaMax, g = this.giraT, some = this.some || 0; if (some >= .96) return;
    const q = /plana|morto/.test(this.est) || v <= .25 ? 6 : g > 0 ? [3, 4, 3, 4, 0][Math.min(4, Math.floor((GIRO_T - g) / 7))] : this.t < 130 && m0C() ? 7 : this.vy < -1.3 ? 1 : this.vy > 1.3 ? 2 : this.vx > .8 ? 5 : 0, o = some ? { esc: 1 - some * .5 } : this.est === "morto" ? { giro: this.giro } : undefined; sprM("aviao3", q, x, y, false, o); if (V.tinta) return;
    if (!some && !g && /[01257]/.test(q)) this.piloto(x, y, q); if (some > .3) { V.c.fillStyle = `rgba(12,10,20,${(some - .3) * .8})`; }
    if (this.presa > 0) { const k = V.c; k.strokeStyle = "#e8dcc4"; k.lineWidth = 1; k.globalAlpha = this.presa < 20 && this.presa & 2 ? .3 : .85; k.beginPath(); for (let i = -40; i <= 40; i += 9) { k.moveTo(Math.round(x + i) + .5, Math.round(y - 15 + Math.abs(i) * .15)); k.lineTo(Math.round(x + i * .7) + .5, Math.round(y + 17 - Math.abs(i) * .15)); } for (let i = -12; i <= 14; i += 7) { k.moveTo(Math.round(x - 40), Math.round(y + i) + .5); k.lineTo(Math.round(x + 40), Math.round(y + i * .8) + .5); } k.stroke(); k.globalAlpha = 1; }
    if (this.est === "plana") { const w = 60; V.c.fillStyle = "#000"; V.c.fillRect(Math.round(x - 31), Math.round(y - 40), w + 2, 7); V.c.fillStyle = J.t & 4 ? "#ffd84c" : "#ff8a34"; V.c.fillRect(Math.round(x - 30), Math.round(y - 39), Math.round(w * this.pega / 9), 5); }
  }
  piloto(x, y, q) { // a cabeça de quem está jogando, dentro do vidro
    const n = J.quem, A = window.ARTE.spr[n], f = A && A[8], im = IMT(n); if (!f || !im) return; const k = V.c, X = Math.round(x + 17), Y = Math.round(y - 9 + (q === 1 ? -5 : q === 2 ? 4 : 0)); k.save(); k.beginPath(); k.rect(X, Y, 11, 8); k.clip(); if (CABECA[n] == null) Submarino.rosto(-999, -999, 1); k.globalAlpha = .92; k.drawImage(im, f[0] + (CABECA[n] == null ? f[4] : CABECA[n]) - 7, f[1], 14, 13, X, Y, 11, 10); k.globalAlpha = .28; k.fillStyle = "#ff9c2c"; k.fillRect(X, Y, 11, 8); k.restore();
  }
}
const m0C = () => J.mapa.sx < 26 * T && J.mapa.sx < J.mapa.w * T;
class MissilC extends Missil3 { // o míssil acompanha a tela que anda
  passo() { super.passo(); if (this.y < -20 || this.y > 240) this.morto = true; }
}

// ------------------------------------------------------------------ o que voa contra o avião
class TiroC { // bolinha de sonífero: laranja, com brilho, dá para ver de longe
  constructor(rx, y, vx, vy, o) { Object.assign(this, { rx, y, vx, vy, t: 0, r: 3, dano: 6, proj: true, sempre: true }, o); this.x = J.mapa.sx + rx; }
  pega(px, py, f) { const q = px - J.mapa.sx, s = (q - this.rx) / (this.vx || -.01); return s > -4 && s < 70 && Math.abs(py - (this.y + this.vy * s)) < 11 + (f || 0); }
  passo() { this.t++; this.rx += this.vx; this.y += this.vy; this.x = J.mapa.sx + this.rx; const j = J.jog; if (Math.abs(this.rx - j.rx) < 30 && Math.abs(this.y - j.cy) < 11 && vivoC(j) && !J.fimT) { if (j.giraT > 0) { this.vx = 5; this.vy = sorte(-2, 2); return; } if (j.ferir(this.dano, this.x)) this.morto = true; } if (!telaC(this, 40) || this.y < -30 || this.y > 250 || this.t > 400) this.morto = true; }
  desenhar(c) { const x = Math.round(this.rx), y = Math.round(this.y - c.y), k = V.c; if (!V.tinta) halo(x, y, 9, "#ff8c1a"); k.fillStyle = "#c83c10"; k.fillRect(x - 3, y - 2, 7, 5); k.fillStyle = "#ffb43c"; k.fillRect(x - 2, y - 2, 5, 4); k.fillStyle = "#fff4c0"; k.fillRect(x - 1, y - 1, 2, 2); }
}
class RedeC { // rede de verdade: abre no ar, prende e deixa o avião pesado até girar
  constructor(rx, y, vx, vy, o) { Object.assign(this, { rx, y, vx, vy, t: 0, r: 5, proj: true, sempre: true }, o); this.x = J.mapa.sx + rx; Som.fx("rede", .4); }
  pega(px, py, f) { const q = px - J.mapa.sx, s = (q - this.rx) / (this.vx || -.01); return s > -8 && s < 80 && Math.abs(py - (this.y + this.vy * s)) < 22 + (f || 0); }
  passo() { this.t++; this.r = Math.min(17, this.r + .3); this.rx += this.vx; this.y += this.vy; this.x = J.mapa.sx + this.rx; const j = J.jog; if (Math.abs(this.rx - j.rx) < 26 + this.r * .5 && Math.abs(this.y - j.cy) < 8 + this.r * .8 && vivoC(j) && !J.fimT && !(j.giraT > 0)) { if (j.ferir(5, this.x)) { j.presa = 110; this.morto = true; Som.fx("rede"); if (!RedeC.disse) { RedeC.disse = 1; J.aviso(P("REDE NA ASA! GIRE (BOTÃO DE PULO) PARA SE SOLTAR!", "NET ON THE WING! ROLL (JUMP BUTTON) TO GET FREE!")); } } } if (!telaC(this, 50) || this.y < -40 || this.y > 260) this.morto = true; }
  desenhar(c) { const k = V.c, x = this.rx, y = this.y - c.y, r = this.r, g = this.t * .05; k.strokeStyle = "#f0e4c8"; k.lineWidth = 1; k.beginPath(); for (let a = 0; a < 6; a++) { const A = g + a * Math.PI / 3; k.moveTo(Math.round(x), Math.round(y)); k.lineTo(Math.round(x + Math.cos(A) * r), Math.round(y + Math.sin(A) * r)); } for (const q of [.4, .72, 1]) for (let a = 0; a <= 6; a++) { const A = g + a * Math.PI / 3; k[a ? "lineTo" : "moveTo"](Math.round(x + Math.cos(A) * r * q), Math.round(y + Math.sin(A) * r * q)); } k.stroke(); k.fillStyle = "#8c5c2c"; for (let a = 0; a < 6; a++) { const A = g + a * Math.PI / 3; k.fillRect(Math.round(x + Math.cos(A) * r) - 1, Math.round(y + Math.sin(A) * r) - 1, 3, 3); } }
}
const CORTE_C = [[57, 18], [64, 19], [64, 17]], QUEIXA_C = [P("PEÇO DEMISSÃO!", "I QUIT!"), P("ESSE ERA NOVINHO!", "THAT ONE WAS NEW!"), P("DE NOVO, NÃO!", "NOT AGAIN!"), P("QUEM DEU ASA PRA ELES?", "WHO GAVE THEM WINGS?"), P("A GENERAL VAI ME MATAR!", "THE GENERAL WILL BE SO MAD!"), P("ERA MEU PRIMEIRO DIA!", "IT WAS MY FIRST DAY!")];
function pedacoC(q, r, x, y) { // desenha só uma parte de um quadro dos helicópteros (o piloto e o helicóptero vieram juntos)
  const f = window.ARTE.spr.helis3 && window.ARTE.spr.helis3[q], im = IMT("helis3"); if (!f || !im) return; V.c.drawImage(im, f[0] + r[0], f[1] + r[1], r[2], r[3], Math.round(x), Math.round(y), r[2], r[3]);
}
class ParaC { // o piloto, de paraquedas, reclamando
  constructor(rx, y, k) { Object.assign(this, { rx, y, k, t: Math.random() * 60 | 0, u: 0, sempre: true, largo: true }); this.x = J.mapa.sx + rx; ParaC.n = (ParaC.n || 0) + 1; if (ParaC.n % 3 === 1) this.fala = QUEIXA_C[(ParaC.n / 3 | 0) % QUEIXA_C.length]; Som.fx("gritom", .3); }
  passo() { this.t++; this.u++; this.y += .42; this.rx -= .75; this.x = J.mapa.sx + this.rx; if (this.y > 270 || this.rx < -60) this.morto = true; }
  desenhar(c) { const q = this.k * 4 + 3, f = window.ARTE.spr.helis3 && window.ARTE.spr.helis3[q], [a, b] = CORTE_C[this.k]; if (!f) return; const x = this.rx + Math.sin(this.t * .05) * 6, y = this.y - c.y; pedacoC(q, [a, b, f[2] - a, f[3] - b], x - (f[2] - a) / 2, y - 18); if (this.fala && this.u > 14 && this.u < 130 && !V.tinta) balao(x, y - 22, this.fala); }
}
const HELI_C = [{ res: 3, alt: 13, w: 25, v: 1.7 }, { res: 7, alt: 13, w: 34, v: 1.3 }, { res: 11, alt: 17, w: 36, v: 1.1 }];
class Heli3 { // k: 0 pretinho (ziguezague), 1 grafite (para e atira três), 2 verde (lança rede). tipo "tras": vem por trás; "reto": passa correndo
  constructor(o) { Object.assign(this, { k: 0, i: 0, y: 100, dorme: 0, inimigo: true, sempre: true, largo: true, dir: -1, est: "voa", q: 0 }, o); this.y0 = this.y; this.t = -(this.atraso || 0); const H = HELI_C[this.k]; this.res = H.res * [.85, 1, 1.25][J.dif]; this.rx = this.tipo === "tras" ? -60 : V.W + 60; if (this.tipo === "tras") this.dir = 1; if (this.tipo === "porta") { const p = J.chefe && J.chefe.porta ? J.chefe.porta() : [V.W, 90]; this.rx = p[0]; this.y = this.y0 = p[1]; } this.x = J.mapa.sx + this.rx; this.tiro = 40 + this.i * 34; }
  get fora() { return this.dorme > 0 || this.t < 0; }
  partes() { const H = HELI_C[this.k]; return this.fora || !telaC(this, 20) ? [] : [[this.x, this.y + H.alt, H.w, H.alt * 2]]; }
  pega(px, py, f) { const H = HELI_C[this.k]; return !this.fora && Math.abs(px - this.x) < H.w + 28 + (f || 0) && Math.abs(py - this.y) < H.alt + 10 + (f || 0); }
  levar(t, f) { if (this.fora) return false; this.pisca = 6; this.res -= t === "dardo" ? f : f + 1; if (this.res <= 0) this.cai(); else if (this.res < HELI_C[this.k].res * .5 && Math.random() < .3) J.fx(14, this.x, this.y - 10, { vx: -.6, vy: -.6, vida: 26, esc: .7 }); return true; }
  cai() { this.dorme = 1; this.vy = -.6; J.dormiram++; estouroC(this.x, this.y, 24); J.novo(new ParaC(this.rx + 14, this.y - 8, this.k)); if (this.da != null) J.novo(new KitC(this.rx - 10, this.y, this.da)); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, m = J.mapa, v = vel_(), k = this.k, t = this.t; if (t < 0) { this.x = m.sx + this.rx; return; }
    if (this.dorme > 0) { this.dorme++; this.vy = Math.min(2.4, this.vy + .06); this.y += this.vy; this.rx -= .9; this.x = m.sx + this.rx; if (this.dorme % 5 === 0) J.fx(14, this.x + 10, this.y - 12, { vy: -.6, vida: 34 }); if (this.y > 270) this.morto = true; return; }
    if (this.tipo === "porta" && t < 50) { this.rx += .3; this.y += .9; this.y0 = this.y; }
    else if (this.tipo === "tras") { this.rx += (this.rx < 30 ? 1.4 : 2.1) * v; this.y = this.y0 + Math.sin(t * .04 + this.i) * 14; }
    else if (this.tipo === "reto") { this.rx -= 3 * v; this.y += Math.sin(t * .08) * .4; }
    else if (k === 0) { const a = t * .042 + this.i * .8; this.rx -= 1.35 * v; this.y = this.y0 + Math.sin(a) * (this.amp || 32); if (telaC(this) && --this.tiro <= 0 && this.rx > j.rx + 70) { this.tiro = 130 / v; this.atira(j, 1); } }
    else { // para na frente, segue devagar e avisa antes de atirar
      const X = V.W - 58 - this.i * 40 - (k === 2 ? 8 : 0); if (t > (this.dura || 620)) { this.rx -= 2; this.y -= 1.2; } else this.rx += lim(X - this.rx, -HELI_C[k].v * 1.5, 1.4); this.y += lim(lim(j.cy + (this.dy || 0), 46, 196) - this.y, k === 1 ? -.62 * v : -.42 * v, k === 1 ? .62 * v : .42 * v);
      if (this.rx < V.W - 20 && t < (this.dura || 620)) { this.tiro--; if (this.tiro === 26) Som.fx("clique"); if (k === 1 ? this.tiro <= 0 && this.tiro % 10 === 0 : this.tiro === 0) this.atira(j, k === 1 ? 1 : 0); if (this.tiro <= (k === 1 ? -20 : 0)) this.tiro = Math.round((k === 1 ? 128 : 156) / v); }
    }
    this.x = m.sx + this.rx; if (this.pega(j.x, j.cy, -12) && !J.cena) { if (j.ferir(8, this.x) && k === 0) this.levar("choque", 9); } if (this.rx < -90 || this.rx > V.W + 260 || this.y < -60) this.morto = true;
  }
  atira(j, bala) { const x = this.rx - 28, y = this.y + (this.k === 2 ? 12 : 8), d = Math.hypot(j.rx - x, j.cy - y) || 1, v = vel_(); if (bala) { const s = (this.k ? 3.1 : 2.6) * v; J.novo(new TiroC(x, y, (j.rx - x) / d * s, lim((j.cy - y) / d, -.5, .5) * s)); Som.fx("dardo", .3); } else J.novo(new RedeC(x, y, -2.7 * v, lim((j.cy - y) / d, -.35, .35) * 2.7 * v)); J.fx(9, J.mapa.sx + x, y, { vida: 6, esc: .4 }); }
  desenhar(c) {
    if (this.t < 0) return; const k = this.k, x = this.rx, y = this.y - c.y + Math.sin(this.t * .11 + this.i) * 1.3; if (this.dorme) { const q = k * 4 + 3, f = window.ARTE.spr.helis3[q], [a, b] = CORTE_C[k], X = x - f[4], Y = y - f[5]; pedacoC(q, [0, 0, a, f[3]], X, Y); pedacoC(q, [a, 0, f[2] - a, b], X + a, Y); return; }
    const corre = this.tipo === "reto" || this.tipo === "tras" || (k && this.t < 40), q = k * 4 + (corre && this.t & 4 ? 2 : corre ? 2 : (this.t >> 1) & 1), o = this.pisca & 1 ? { tinta: "#ffffff" } : undefined; sprM("helis3", q, x, y, this.dir > 0, o); if (V.tinta) return; if (this.t & 1) { V.c.fillStyle = "rgba(230,240,255,.35)"; V.c.fillRect(Math.round(x - HELI_C[k].w), Math.round(y - [22, 20, 25][k]), HELI_C[k].w * 2, 1); }
    if (k && this.tiro > 0 && this.tiro < 26) { halo(x - 30, y + 9, 8 + (this.t & 3), k === 2 ? "#ffe48c" : "#ff8c1a"); if (this.t & 8) txt("!", x, y - 38, "verm", 1, "c"); }
  }
}
class HeliC { // solta o grupo quando a tela chega
  constructor(x, y, o) { Object.assign(this, { x, y, o, sempre: true }); }
  passo() { if (!noCeu(this)) return; const o = this.o, n = o.n || 1; for (let i = 0; i < n; i++) J.novo(new Heli3({ k: o.k || 0, tipo: o.tipo, i, y: this.y + (o.dy || 0) * i, atraso: i * (o.gap || 24), amp: o.amp, dura: o.dura, da: i === n - 1 ? o.da : null })); if (o.tipo === "tras" && !HeliC.disse) { HeliC.disse = 1; J.aviso(P("TEM MAIS VINDO POR TRÁS!", "MORE OF THEM COMING FROM BEHIND!")); } this.morto = true; }
  desenhar() { }
}
class KitC { // caixa de paraquedas: "kit" conserta, "forte" dá o tiro triplo
  constructor(rx, y, q) { Object.assign(this, { rx, y, q, t: 0, sempre: true, largo: true }); this.x = J.mapa.sx + rx; }
  passo() { this.t++; this.y += .3; this.rx -= .42; this.x = J.mapa.sx + this.rx + Math.sin(this.t * .05) * 4; const j = J.jog; if (Math.abs(j.x - this.x) < 44 && Math.abs(j.cy - this.y) < 26 && vivoC(j)) { this.morto = true; Som.fx("item"); jorra(this.x, this.y, 8, 2, FAISCA_C, { tam: 1, vida: 26 }); if (this.q === "forte") { j.forte = 720; J.aviso(P("TIRO TRIPLO!", "TRIPLE SHOT!")); } else { j.curar(36); J.aviso(P("CONSERTO RÁPIDO!", "QUICK FIX!")); } } if (this.y > 250 || this.rx < -40) this.morto = true; }
  desenhar(c) { const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), k = V.c, s = Math.round(Math.sin(this.t * .05) * 2); for (let r = 0; r < 9; r++) { const w = Math.round(Math.sqrt(81 - (8 - r) * (8 - r)) * 1.7); for (let i = -w; i < w; i++) { k.fillStyle = CHUTE_C[Math.floor((i + 40) / 5) % 3]; k.fillRect(x + i + s, y - 27 + r, 1, 1); } } k.fillStyle = "#3c2c1c"; for (let r = 0; r < 9; r++) { k.fillRect(Math.round(x + s - 14 + r * 1.1), y - 18 + r, 1, 1); k.fillRect(Math.round(x + s + 13 - r * 1.1), y - 18 + r, 1, 1); } if (this.q === "forte") spr("itens", 1, x, y + 8); else spr("itens", 7, x, y + 8); if (!V.tinta && J.t & 16) halo(x, y, 14, this.q === "forte" ? "#ff8c1a" : "#8cff8c"); }
}
class CaixaC { // cai de paraquedas onde o mapa manda
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q, sempre: true }); }
  passo() { if (!noCeu(this, 10)) return; const k = J.novo(new KitC(V.W + 10, this.y, this.q)); k.y = this.y - 60; this.morto = true; }
  desenhar() { }
}

// ------------------------------------------------------------------ bichos do céu
class YiC { // Yi qi: mergulha das nuvens e gruda na asa. Girando ele solta
  constructor(o) { Object.assign(this, { i: 0, y: 40, dorme: 0, inimigo: true, sempre: true, largo: true, est: "plana", dir: -1 }, o); this.t = -(this.atraso || 0); this.res = 1.6; this.rx = V.W + 30; this.x = J.mapa.sx + this.rx; }
  get fora() { return this.dorme > 0 || this.t < 0; }
  partes() { return this.fora || this.est === "gruda" ? [] : [[this.x, this.y + 10, 15, 20]]; }
  pega(px, py, f) { return !this.fora && this.est !== "gruda" && Math.abs(px - this.x) < 32 + (f || 0) && Math.abs(py - this.y) < 14 + (f || 0); }
  levar(t, f) { if (this.fora || this.est === "gruda") return false; this.res -= f; this.pisca = 6; if (this.res <= 0) { this.dorme = 1; this.vy = -1; J.dormiram++; Som.fx("yiqi", .4); jorra(this.x, this.y, 8, 2, ["#d85c3c", "#f0c08c", "#5c3424"], { tam: 1, vida: 26 }); if (this.da) J.novo(new KitC(this.rx, this.y, this.da)); } return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, m = J.mapa, v = vel_(), t = this.t; if (t < 0) { this.x = m.sx + this.rx; return; }
    if (this.dorme > 0) { this.dorme++; this.vy = Math.min(1.4, this.vy + .05); this.y += this.vy; this.rx -= .8; this.x = m.sx + this.rx; if (this.dorme === 26) J.zzz(this.x, this.y - 12); if (this.y > 260) this.morto = true; return; }
    if (this.est === "plana") { this.rx += lim(V.W - 60 - this.i * 38 - this.rx, -2.4, 2); this.y = this.y + lim(44 + this.i * 13 - this.y, -1, 1) + Math.sin(t * .1) * .5; if (t > 70 + this.i * 34) { this.est = "mergulha"; this.t = 0; const d = Math.hypot(j.rx - this.rx, j.cy - this.y) || 1; this.v = [(j.rx - this.rx) / d * 4.3 * v, (j.cy - this.y) / d * 4.3 * v]; Som.fx("yiqi", .5); } }
    else if (this.est === "mergulha") { if (t > 12) { this.rx += this.v[0]; this.y += this.v[1]; } if (this.pega(j.x, j.cy, -8) && vivoC(j)) { if (j.giraT > 0) this.voa(); else { this.est = "gruda"; this.t = 0; this.gx = lim(this.rx - j.rx, -22, 22); j.ferir(3, this.x); Som.fx("morde", .3); if (!YiC.disse) { YiC.disse = 1; J.aviso(P("O YI QI GRUDOU NA ASA! GIRE PARA ELE SOLTAR!", "THE YI QI GRABBED THE WING! ROLL TO SHAKE IT OFF!")); } } } if (this.rx < -50 || this.y > 250) this.morto = true; }
    else if (this.est === "gruda") { j.peso++; this.rx = j.rx + this.gx; this.y = j.cy - 9; if (t % 70 === 0) j.drenar(2); if (j.giraT > 0 && j.giraT < GIRO_T - 6 || !vivoC(j) || J.cena) this.voa(); }
    else { this.rx += this.v[0]; this.y += this.v[1]; this.v[1] -= .05; if (this.y < -30 || !telaC(this, 60)) this.morto = true; } this.x = m.sx + this.rx;
  }
  voa() { this.est = "foge"; this.t = 0; this.v = [sorte(-3, -1), -2.6]; this.tonto_ = 1; Som.fx("yiqi", .5); J.dormiram++; }
  desenhar(c) { if (this.t < 0) return; const e = this.est, q = this.dorme ? 10 : e === "mergulha" ? 11 : e === "gruda" ? 10 : 8 + ((this.t >> 3) & 1), o = this.pisca & 1 ? { tinta: "#ffffff" } : undefined; bichoC(q, this.rx, this.y - c.y + (e === "gruda" ? Math.sin(this.t * .5) : 0), e === "foge", o); if (e === "mergulha" && this.t < 12 && !V.tinta) txt("!", this.rx, this.y - 24, "verm", 1, "c"); }
}
function bichoC(q, x, y, vira, o) { if (window.ARTE.spr.faunac) sprM("faunac", q, x, y, vira, o); }
class YiSolta { // solta o bando
  constructor(x, y, o) { Object.assign(this, { x, y, o, sempre: true }); }
  passo() { if (!noCeu(this)) return; const o = this.o; for (let i = 0; i < (o.n || 3); i++) J.novo(new YiC({ i, y: this.y, atraso: i * 16, da: i === 0 ? o.da : null })); this.morto = true; }
  desenhar() { }
}
class BandoC { // Pterodaustros: não são inimigos. Voam em V, na frente, e mostram o caminho por onde não tem perigo
  constructor(x, y, o) { Object.assign(this, { x, y, o, t: 0, sempre: true, largo: true, naFrente: false, longe: !!o.longe }); }
  passo() { if (!this.on) { if (!noCeu(this)) return; this.on = 1; this.rx = this.o.tras ? -90 : V.W + 60; if (this.o.txt) J.aviso(this.o.txt); Som.fx("ptera", .2); } this.t++; const f = this.o.tras ? 1.15 : -1.1; this.rx += f; if (this.t % 200 === 90) Som.fx("ptera", .1); if (this.rx < -260 || this.rx > V.W + 260) this.morto = true; }
  desenhar(c) { if (!this.on) return; const n = this.o.n || 5, s = this.o.tras ? -1 : 1; for (let i = 0; i < n; i++) { const L = Math.ceil(i / 2), d = i & 1 ? 1 : -1, x = this.rx + L * 38 * s, y = this.y + d * L * 17 + Math.sin(this.t * .04 + i) * 3; bichoC((Math.floor(this.t / 9 + i * .7) & 3), x, y, !!this.o.tras, this.o.longe ? { esc: .5 } : { esc: .8 }); } }
}
class AnelC { // argola de luz: passar por dentro dá ponto; uma sequência inteira dá prêmio
  constructor(x, y, o) { Object.assign(this, { x, y, g: o.g, fim: o.fim, t: 0, sempre: true }); }
  passo() { this.t++; const j = J.jog, d = this.x - j.x; if (this.x < J.mapa.sx - 40) { this.morto = true; return; } if (!this.foi && d < 6) { this.foi = 1; if (Math.abs(j.cy - this.y) < 25 && vivoC(j)) { AnelC.n[this.g] = (AnelC.n[this.g] || 0) + 1; Som.fx("sino", .5); jorra(this.x, this.y, 12, 3, ["#fff4c0", "#ffd84c", "#8ce8ff"], { tam: 1, vida: 30 }); J.emblemas = (J.emblemas || 0) + 0; j.curar(4); if (this.fim) { if (AnelC.n[this.g] >= this.fim) { J.novo(new KitC(V.W * .7, 70, "forte")); J.aviso(P("TODAS AS ARGOLAS! OLHA O PRÊMIO!", "EVERY RING! HERE IS YOUR PRIZE!")); } } this.morto = true; } } }
  desenhar(c) { const x = this.x - c.x; if (x < -30 || x > V.W + 30) return; if (window.ARTE.spr.faunac) sprM("faunac", 15, x, this.y - c.y + Math.sin(this.t * .06) * 2, false, { alfa: this.foi ? .35 : 1 }); if (!V.tinta) halo(x, this.y - c.y, 18 + (this.t >> 3 & 3), "#ffd84c"); }
}
AnelC.n = {};

// ------------------------------------------------------------------ a tempestade do vórtex
class RaioC { // linha fina avisa, o raio roxo desce
  constructor(x, y, o) { Object.assign(this, { x, y, t: o.fase || 0, per: o.per || 150, largo: true, sempre: true }); }
  get fase() { return this.t % this.per; }
  pega(px, py, f) { const q = this.fase; return Math.abs(px - this.x) < 34 + (f || 0) && q > this.per - 64; }
  passo() { if (!noCeu(this, 60)) return; this.t++; const j = J.jog, q = this.fase, na = Math.abs(this.x - J.mapa.sx - V.W / 2) < V.W / 2 + 40; if (na && q === this.per - 60) Som.fx("choque", .3); if (na && q === this.per - 16) { Som.fx("trovao"); J.trem(5); this.z = Array.from({ length: 9 }, () => sorte(-9, 9)); } if (q > this.per - 16 && Math.abs(j.x - this.x) < 38) j.ferir(10, this.x, true); if (this.x < J.mapa.sx - 110) this.morto = true; }
  desenhar(c) { const x = Math.round(this.x - c.x), k = V.c, q = this.fase; if (x < -110 || x > V.W + 110) return; if (q > this.per - 60 && !V.tinta) { if (q > this.per - 16) { let a = 0; for (let i = 0; i < 9; i++) { const Y = 20 + i * 24, b = this.z ? this.z[i] : 0; for (const [cor, w] of [["#8c3cff", 8], ["#e0b8ff", 4], ["#ffffff", 2]]) { k.strokeStyle = cor; k.lineWidth = w; k.beginPath(); k.moveTo(x + a, Y); k.lineTo(x + b, Y + 25); k.stroke(); } a = b; } halo(x, 120, 60, "#b06cff"); } else if (J.t & 2) { k.fillStyle = "#ffe48c"; for (let Y = 36; Y < V.H; Y += 9) k.fillRect(x, Y, 1, 5); } } nuvemC(1, x, 12 + (q > this.per - 60 ? (J.t & 2) : 0), .62, 1, this.x & 1, true); }
}
class PuxaC { // o vórtex puxa: o vento muda de lado e as faíscas mostram para onde
  constructor(x, y, o) { Object.assign(this, { x, y, w: (o.w || 24) * T, d: o.d || 0, e: o.e || 0, largo: true, sempre: true }); }
  passo() { const j = J.jog, m = J.mapa, s = m.sx; if (s > this.x + this.w + 40) { this.morto = true; return; } if (s + V.W < this.x) return; if (j.x > this.x && j.x < this.x + this.w) { m.empY = this.d * 1.1; m.empX = this.e * 1.1; if (J.t % 60 === 0) Som.fx("ventania", .15); } if (J.t % 2 === 0) { const X = this.x + Math.random() * this.w; if (X > s && X < s + V.W) J.fx(0, X, sorte(10, 210), { cor: escolha(["#e0b8ff", "#b06cff", "#ffffff"]), tam: 1, vx: this.e * sorte(3, 5) - 1, vy: this.d * sorte(3.4, 5), vida: 34, g: 0 }); } }
  desenhar(c) { if (V.tinta || !this.d) return; for (let i = 24; i < this.w; i += 70) { const x = Math.round(this.x + i - c.x); if (x < -10 || x > V.W + 10) continue; const y = 112 + ((J.t * this.d * 1.4) % 40), k = V.c; k.fillStyle = xadrez(8, "#e0b8ff"); for (let r = 0; r < 8; r++) { const w = this.d > 0 ? 8 - r : r; k.fillRect(x - w, Math.round(y + r * 1.4), w * 2 + 1, 2); } } }
}
class BancoC { // banco de nuvem que esconde a troca do céu
  constructor(x, y, o) { Object.assign(this, { x, y, w: o.w || 190, roxo: o.roxo, proj: true, sempre: true, largo: true }); }
  passo() { if (this.x < J.mapa.sx - 460) this.morto = true; }
  desenhar(c) { const x = this.x - c.x; if (x < -460 || x > V.W + 460 || V.tinta) return; for (let i = 0; i < 40; i++) { const a = ruido1(i * 4.7) * 2 - 1, b = ruido1(i * 9.3 + 1); nuvemC([1, 3, 1, 4, 3][i % 5], x + a * this.w, -6 + b * 236, i < 24 ? 1.5 : 1.1, 1, i & 1, this.roxo && i % 3 !== 0); } }
}
class NuvC { constructor(x, y, o) { Object.assign(this, { x, y, q: o.q || 1, esc: o.esc || 1, roxo: o.roxo, proj: true, sempre: true, largo: true }); } passo() { if (noCeu(this, 160)) this.x -= 1.4; if (this.x < J.mapa.sx - 220) this.morto = true; } desenhar(c) { if (!V.tinta) nuvemC(this.q, this.x - c.x, this.y, this.esc, .82, this.y & 1, this.roxo); } }
class SombraC { // o dirigível passa longe, atrás das nuvens
  constructor(x, y, o) { Object.assign(this, { x, y, o, t: -1, fundao: true, largo: true, sempre: true }); }
  passo() { if (this.t < 0) { if (noCeu(this)) { this.t = 0; this.rx = V.W + 130; if (this.o.txt) J.aviso(this.o.txt); Som.fx("buzina", .3); } return; } this.t++; this.rx -= .75; if (this.t % 130 === 70) J.relamp = 20; if (this.rx < -180) this.morto = true; }
  desenhar(c) { if (this.t < 0) return; const luz = J.relamp > 4; spr("dirig3", 0, this.rx, this.y + 60 + Math.sin(this.t * .02) * 3, true, luz ? { esc: .34 } : { esc: .34, tinta: "#2c1c4c", alfa: .8 }); if (!luz && !V.tinta) for (const d of [-80, -30, 26, 74]) halo(this.rx + d, this.y + 48, 5 + (J.t >> 4 & 1), "#ffce34"); }
}

// ------------------------------------------------------------------ chefe de meio: o cargueiro da jaula
class CargC {
  constructor(x, y) { Object.assign(this, { x: J.mapa.sx + V.W + 160, y: 84, x0: x, rx: V.W + 150, cy: 84, t: 0, est: "espera", chefe: true, inimigo: true, sempre: true, largo: true, grande: true, seq: 0, vd: 96, vidaMax: 96, nome: P("CARGUEIRO DA JAULA", "CAGE LIFTER"), dir: -1, mw: 96, alt: 60 }); this.vd = this.vidaMax = [106, 140, 164][J.dif]; }
  get quebra() { return Math.min(3, 3 - Math.ceil(this.vd / this.vidaMax * 3)); }
  partes() { return /espera|entra|fim/.test(this.est) || this.rx > V.W + 70 ? [] : [[this.x, this.cy + 30, 92, 58], [this.x, this.cy + 72, 40, 34]]; }
  pega(px, py, f) { return !/espera|entra|fim/.test(this.est) && Math.abs(px - this.x) < 122 + (f || 0) && py > this.cy - 42 - (f || 0) && py < this.cy + (Math.abs(px - this.x) < 72 ? 84 : 42) + (f || 0); }
  levar(t, f) { if (/espera|entra|fim/.test(this.est)) return false; const a = this.quebra; this.vd = Math.max(0, this.vd - (this.est === "cansa" ? f * 1.3 : f)); this.pisca = 5; if (this.quebra > a) { estouroC(this.x + [70, 40, -60][a], this.cy - 26, 40); J.trem(9); Som.fx("estoura"); if (this.vd > 0) { J.aviso(a ? P("SÓ FALTA UMA HÉLICE!", "ONLY ONE ROTOR LEFT!") : P("UMA HÉLICE JÁ FOI!", "ONE ROTOR DOWN!")); J.novo(new KitC(V.W * .5, 40, a ? "forte" : "kit")); espera_(this, "cansa"); } } if (this.vd <= 0) this.derruba(); return true; }
  derruba() { espera_(this, "fim"); J.dormiram++; J.trem(14); Som.fx("estrondo"); for (const e of J.ents) if (e instanceof Heli3 && !e.fora) e.cai(); else if (e instanceof TiroC || e instanceof RedeC) e.morto = true; for (let i = 0; i < 3; i++) J.novo(new ParaC(this.rx - 60 + i * 50, this.cy - 30 - i * 14, i)); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, m = J.mapa, t = this.t, v = vel_(), e = this.est; J.chefe = J.chefe || this;
    if (e === "espera") { this.x = m.sx + 9999; if (j.x > this.x0 && vivoC(j)) { espera_(this, "entra"); J.miniC = this; J.chefe = this; Som.musica("tensoh"); J.cena = true; for (const o of J.ents) if (o.inimigo && !o.chefe) o.morto = true; J.aviso(P("GENERAL: DEVOLVAM O MEU AVIÃO! CARGUEIRO, ACABE COM ELES!", "GENERAL: GIVE ME BACK MY PLANE! CARGO LIFTER, FINISH THEM!")); } return; }
    if (e === "entra") { this.rx += lim(V.W - 104 - this.rx, -1.9, 1.9); this.cy = 84 + Math.sin(t * .04) * 4; if (t === 40) Som.fx("buzina"); if (t > 150) { J.cena = false; espera_(this, "anda"); } }
    else if (e === "anda") { this.rx += lim(V.W - 104 - this.rx, -2.2, 2.2); this.cy += lim(lim(j.cy - 24, 54, 124) - this.cy, -.7 * v, .7 * v); if (t > 74 / v) espera_(this, ["leque", "passa", "leque", "caixas", "passa"][this.seq++ % 5]); }
    else if (e === "leque") { this.cy += Math.sin(t * .05) * .3; const n = 2 + (this.quebra > 0) + (J.dif > 1); if (t === 6) Som.fx("clique"); if (t > 30 && (t - 31) % 34 === 0 && (t - 31) / 34 < n) { const K = (t - 31) / 34; for (let i = -2; i <= 2; i++) { if (i === (K % 2 ? 1 : -1)) continue; const a = i * .2 + (K % 2 ? .1 : -.1); J.novo(new TiroC(this.rx - 100, this.cy + 2, -2.9 * v * Math.cos(a), 2.9 * v * Math.sin(a))); } Som.fx("dardo"); } if (t > 40 + n * 34) espera_(this, "anda"); }
    else if (e === "caixas") { if (t === 4) Som.fx("alerta"); if (t % 24 === 14 && t < 92) J.novo(new Heli3({ k: 0, tipo: "reto", y: 60 + (t * 37 % 130) })); if (t > 130) espera_(this, "anda"); }
    else if (e === "passa") { // sobe ou desce e atravessa a tela com a jaula balançando
      if (t === 1) { this.alto = j.cy > 112; this.alvo = this.alto ? 150 : 14; Som.fx("motoral"); if (!this.disse) { this.disse = 1; J.aviso(P("ELE VAI ATRAVESSAR! SAIA DA ALTURA DELE!", "IT IS GOING TO SWEEP ACROSS! GET OUT OF ITS WAY!")); } } if (t < 62) { this.cy += (this.alvo - this.cy) * .07; return this.fixa(m); } if (t === 62) Som.fx("ventania", .4); this.rx -= 4.2 * v; if (this.rx < -140) { this.rx = V.W + 150; this.cy = 84; espera_(this, "cansa"); }
    }
    else if (e === "cansa") { this.rx += lim(V.W - 104 - this.rx, -3, 3); this.cy += lim(90 - this.cy, -1, 1) + Math.sin(t * .2) * .6; if (t % 6 === 0) J.fx(14, this.x + sorte(-70, 70), this.cy - 30, { vy: -.8, vx: -.8, vida: 34 }); if (t > 90) espera_(this, "anda"); }
    else if (e === "fim") { this.rx -= .3; this.cy += t < 90 ? .35 : 1.5; if (t % 14 === 0 && t < 200) estouroC(this.x + sorte(-80, 80), this.cy + sorte(-30, 20), 24); if (t === 84) { Som.fx("jaula"); J.novo(new AmigoC(this.rx, this.cy + 60)); } if (t === 96) J.aviso(P("A JAULA ABRIU! O QUETZALCOATLUS ESTÁ SOLTO!", "THE CAGE OPENED! THE QUETZALCOATLUS IS FREE!")); if (t === 230) { m.sai = 1; J.novo(new BancoC(m.sx + V.W + 330, 0, { w: 250 })); } if (t === 232) J.chefe = J.chefao; if (t > 520 || this.pulou) { if (!this.pulou) this.salta(m); } }
    this.fixa(m); if (!J.cena && e !== "fim" && this.pega(j.x, j.cy, -20) && vivoC(j)) j.ferir(10, this.x, true);
  }
  fixa(m) { this.x = m.sx + this.rx; if (this.quebra > 0 && this.t % 7 === 0) J.fx(14, this.x + 66, this.cy - 36, { vy: -.9, vx: -1, vida: 34 }); if (this.quebra > 1 && this.t % 5 === 0) J.fx(0, this.x + 40 + sorte(-20, 20), this.cy - 20, { cor: escolha(FAISCA_C), tam: 2, vy: -1, vida: 20 }); }
  salta(m) { // com a tela toda branca de nuvem, o mapa pula para o começo da tempestade
    this.pulou = 1; J.miniC = null; m.sai = 0; const j = J.jog, d = m.sx - (TEMP_C + 2) * T, longe = J.ents.filter(e => e.x > (TEMP_C + 4) * T && e !== this), xs = longe.map(e => e.x); j.roda(d); longe.forEach((e, i) => { e.x = xs[i]; }); // o que já estava montado na tempestade fica onde está
    Som.musica(J.musicaV = "ceut"); const p = J.ents.find(e => e instanceof MarcaV && e.fixo === "temp"); if (p) p.passo(); this.morto = true;
  }
  desenhar(c) { if (this.est === "espera") return; const q = this.vd <= 0 ? 3 : this.quebra >= 1 ? 2 : (this.t >> 1) & 1, o = this.pisca & 1 ? { tinta: "#ffffff" } : undefined, y = this.cy - c.y; if (y > 330) return; sprM("cargueiro3", q, this.rx, y, false, o); if (V.tinta) return; if (this.vd > 0 && this.t % 90 > 60 && !this.quebra) { const k = V.c; k.fillStyle = "#ffe048"; for (const d of [-14, 6]) { k.fillRect(Math.round(this.rx - 2 + d), Math.round(y + 54), 4, 2); k.fillStyle = "#ffe048"; } } if (this.est === "leque" && this.t < 30) halo(this.rx - 96, y + 2, 10 + (this.t & 3) * 2, "#ff8c1a"); if (this.est === "passa" && this.t < 62 && J.t & 8) txt("!", 18, lim(this.alvo, 34, 180), "verm", 2, "c"); }
}
class AmigoC { // o Quetzalcoatlus livre voa do lado e, de vez em quando, dá uma ombrada num inimigo
  constructor(rx, y) { Object.assign(this, { rx, y, t: 0, u: 0, sempre: true, largo: true, est: "chega" }); this.x = J.mapa.sx + rx; Som.fx("quetz"); AmigoC.vivo = this; }
  passo() {
    this.t++; this.u++; const j = J.jog, m = J.mapa; if (this.est === "chega") { this.rx += (44 - this.rx) * .02 - .6; this.y += lim(j.cy - 46 - this.y, -1.2, 1.2); if (this.rx < 60) { this.est = "segue"; this.u = 0; this.dir = 1; J.aviso(P("ELE VEIO JUNTO! ESTAMOS EM DOIS.", "IT IS FLYING WITH US! NOW WE ARE TWO.")); } }
    else if (this.est === "segue") { this.dir = 1; this.rx += lim(j.rx - 66 - this.rx, -1.6, 1.6); this.y += lim(lim(j.cy + (j.cy > 120 ? -48 : 44), 50, 206) - this.y, -1.1, 1.1); if (this.u > 420 && !J.cena && !J.fimT) { const a = J.ents.filter(e => e.inimigo && e.levar && !e.fora && !(e.vd <= 0) && e.partes && e.partes().length && e.x > j.x + 20 && e.x < m.sx + V.W - 10).sort((p, q) => p.x - q.x)[0]; if (a) { this.alvo = a; this.est = "ataca"; this.u = 0; Som.fx("quetz", .6); } } }
    else if (this.est === "ataca") { const a = this.alvo; if (!a || a.morto || a.fora || this.u > 90) { this.est = "segue"; this.u = 0; } else { const p = (a.partes() || [])[0] || [a.x, a.y, 10, 10], X = p[0] - m.sx, Y = p[1] - p[3] / 2, d = Math.hypot(X - this.rx, Y - this.y) || 1; this.rx += (X - this.rx) / d * 5.4; this.y += (Y - this.y) / d * 5.4; if (d < 18) { a.levar("chute", 6, 1); Som.fx("chute"); J.trem(4); jorra(this.x, this.y, 8, 3, FAISCA_C, { tam: 2, vida: 20 }); this.est = "segue"; this.u = 0; } } }
    if (J.fimT > 60) { this.rx += 2; this.y -= 1.2; } this.x = m.sx + this.rx;
  }
  desenhar(c) { const b = this.est === "ataca" ? 7 : 4 + (Math.floor(this.t / 9) & 3); bichoC(b, this.rx, this.y - c.y, this.est !== "chega"); }
}

// ------------------------------------------------------------------ chefão: as defesas do dirigível
class ArmaC { // cada peça presa embaixo do casco. n: "luz", "rede", "garra", "motor"
  constructor(b, n, px, h, vd, o) { Object.assign(this, { b, n, px, h, vd, vm: vd, t: 0, u: 0, inimigo: true, sempre: true, largo: true, est: "vive", ang: Math.PI, cabo: 0, atraso: 0 }, o); this.pos(); }
  pos() { this.rx = this.b.D + this.px; this.y = this.b.Y + this.h + 20 + this.cabo; this.x = J.mapa.sx + this.rx; }
  get viva() { return this.est !== "quebrada"; }
  partes() { return !this.viva || !this.b.luta || !telaC(this, 10) ? [] : [[this.x, this.y + 21, 23, 42]]; }
  pega(px, py, f) { const x = px - J.mapa.sx; if (!this.viva || !this.b.luta) return false; if (this.n === "garra" && /avisa|cai|fecha/.test(this.est)) return Math.abs(x - this.rx) < 52 + (f || 0); if (this.n === "luz" && this.b.luta) return this.dentro(x, py, 8 + (f || 0) * .3); return Math.abs(x - this.rx) < 46 + (f || 0) && py < this.y + 26 + (f || 0); }
  levar(t, f, d) { if (!this.viva || !this.b.luta || !telaC(this, 10)) return false; this.pisca = 5; this.vd -= f; this.b.soma(); if (this.vd <= 0) this.quebra(); return true; }
  quebra() { this.vd = 0; this.est = "quebrada"; this.u = 0; this.b.soma(); estouroC(this.x, this.y, 38); J.trem(8); Som.fx("estoura"); J.dormiram++; jorra(this.x, this.y, 16, 4, ["#8c5c3c", "#ffce34", "#5c4c44"], { tam: 3, vida: 44 }); }
  dentro(x, y, f) { const dx = x - this.rx, dy = y - this.y, d = Math.hypot(dx, dy); if (d < 12 || d > 330) return false; let a = Math.atan2(dy, dx) - this.ang; a = Math.atan2(Math.sin(a), Math.cos(a)); return Math.abs(a) < .17 + (f || 0) / d; }
  passo() {
    this.t++; this.u++; if (this.pisca > 0) this.pisca--; if (this.b.morto) { this.morto = true; return; } this.pos(); if (!this.viva) { if (this.t % 12 === 0 && telaC(this, 30)) J.fx(14, this.x + 6, this.y - 14, { vy: -.7, vx: -1, vida: 30, esc: .7 }); this.cabo = aprox(this.cabo, 0, 1); return; }
    if (!this.b.luta || J.cena) { this.u = Math.min(this.u, 0); return; } const j = J.jog, v = vel_(), m = J.mapa; this["f_" + this.n](j, v, m);
  }
  f_luz(j, v) { // varre o céu; ficar dentro da luz chama as redes
    this.ang = Math.PI * .76 + Math.sin(this.t * .014 * v + this.atraso) * .62; if (this.dentro(j.rx, j.cy) && vivoC(j) && !(j.giraT > 0)) { j.luzT = Math.min(60, (j.luzT || 0) + 2); if (j.luzT >= 60 / v && !(this.b.alarme > 0)) { this.b.alarme = 170; j.luzT = 0; Som.fx("alerta"); if (!this.b.disseL) { this.b.disseL = 1; J.aviso(P("A LUZ MARCOU VOCÊ! AS REDES VÊM MAIS RÁPIDO!", "THE LIGHT FOUND YOU! NETS WILL COME FASTER!")); } } } else if (j.luzT > 0) j.luzT--;
  }
  f_rede(j, v) { const per = (this.b.alarme > 0 ? 84 : 142) / v; if (this.u < 0) return; const q = this.u - this.atraso; if (q === Math.round(per - 32)) Som.fx("clique"); if (q >= per) { this.u = this.atraso = 0; this.rec = 14; const x = this.rx - 28, y = this.y, d = Math.hypot(j.rx - x, j.cy - y) || 1, s = 2.8 * v; const a = lim(Math.atan2(j.cy - y, x - j.rx), -.15, .9); J.novo(new RedeC(x, y + (a > .4 ? 10 : 0), -Math.cos(a) * s, Math.sin(a) * s)); J.fx(9, this.x - 28, y, { vida: 6, esc: .5 }); } this.prep = q > per - 32; if (this.rec > 0) this.rec--; this.baixo = j.cy > this.y + 40; }
  f_garra(j, v) {
    const e = this.est; if (e === "vive") { this.cabo = aprox(this.cabo, 0, 2.4); if (this.cabo < 3) this.px += lim(j.rx - this.rx, -1.15 * v, 1.15 * v); this.px = lim(this.px, this.de, this.ate); if (this.u > (120 + this.atraso) / v && this.cabo < 3) { this.est = "avisa"; this.u = 0; this.atraso = 0; Som.fx("corrente"); } }
    else if (e === "avisa") { if (this.u > 34 / v) { this.est = "cai"; this.u = 0; Som.fx("lanca", .5); } }
    else if (e === "cai") { this.cabo += 6.2 * v; if (this.y > 194) { this.est = "fecha"; this.u = 0; Som.fx("jaula", .6); } }
    else if (e === "fecha" && this.u > 26) { this.est = "vive"; this.u = 0; }
    if (/cai|fecha/.test(this.est) && Math.abs(j.rx - this.rx) < 40 && Math.abs(j.cy - this.y) < 24) j.ferir(9, this.x, true); else if (/cai|fecha/.test(this.est) && Math.abs(j.rx - this.rx) < 26 && j.cy < this.y) j.ferir(5, this.x);
  }
  f_motor(j, v, m) { const per = 250, q = (this.u + this.atraso) % per; this.sopra = q > 120; if (q === 96) Som.fx("turbina", .5); if (this.sopra) { if (Math.abs(j.cy - this.y) < 52 && j.rx < this.rx) m.empX = -1.7; if (this.u % 2 === 0) J.fx(0, this.x - 20, this.y + sorte(-34, 34), { cor: escolha(["#ffffff", "#d8ccec", "#a894cc"]), tam: 1, vx: -sorte(5, 8), vida: 44, g: 0 }); if (q === 170 || q === 215) J.novo(new TiroC(this.rx - 24, this.y + 4, -3.4 * v, lim((j.cy - this.y) * .012, -1, 1))); } }
  desenhar(c) {
    if (!telaC(this, 60)) return; const k = V.c, x = Math.round(this.rx), y = this.y - c.y, Y0 = this.b.Y - 6, topo = y - 20, o = this.pisca & 1 ? { tinta: "#ffffff" } : undefined; if (topo > Y0 + 2) { if (this.n === "garra") { for (let i = Y0; i < topo + 2; i += 4) { k.fillStyle = "#2c2420"; k.fillRect(x - 2, i, 4, 3); k.fillStyle = "#9c8c7c"; k.fillRect(x - 1, i, 2, 2); } } else { k.fillStyle = "#2c1c1c"; k.fillRect(x - 5, Y0, 11, topo - Y0 + 2); k.fillStyle = "#6c4440"; k.fillRect(x - 4, Y0, 8, topo - Y0 + 2); k.fillStyle = "#a87c5c"; k.fillRect(x - 3, Y0, 2, topo - Y0 + 2); } }
    const e = this.est, treme = e === "avisa" || this.prep ? (this.t & 2 ? 1 : -1) : 0; let q; if (this.n === "luz") { const g = this.ang / Math.PI; q = !this.viva ? 3 : g > .84 ? 0 : g > .64 ? 1 : 2; if (this.viva && !V.tinta && this.b.luta) this.facho(x, y); } else if (this.n === "rede") q = !this.viva ? 7 : this.rec > 6 ? 6 : this.baixo ? 5 : 4; else if (this.n === "garra") q = !this.viva || e === "fecha" ? 9 : 8; else q = this.viva ? 10 : 11;
    sprM("armasd", q, x + treme, y, false, o); if (V.tinta) return; if (this.n === "motor" && this.sopra) { k.fillStyle = "rgba(240,236,255,.35)"; k.fillRect(x - 24, Math.round(y - 20 + (this.t * 7 % 40)), 12, 2); } if (this.prep) halo(x - 24, y + 2, 9 + (this.t & 3), "#ffe48c"); if (e === "avisa" && this.t & 4) txt("!", x, 204, "verm", 2, "c"); if (this.n === "luz" && this.viva && J.jog.luzT > 6 && this.dentro(J.jog.rx, J.jog.cy)) { const w = 30; k.fillStyle = "#000"; k.fillRect(Math.round(J.jog.rx - 16), Math.round(J.jog.cy - 30), w + 2, 4); k.fillStyle = "#ffce34"; k.fillRect(Math.round(J.jog.rx - 15), Math.round(J.jog.cy - 29), Math.round(w * J.jog.luzT / 60), 2); }
  }
  facho(x, y) { const k = V.c, a = this.ang, L = 330, al = this.b.alarme > 0; k.save(); k.globalCompositeOperation = "lighter"; for (const [w, f] of [[.17, .10], [.1, .13]]) { k.globalAlpha = f + (al && J.t & 4 ? .08 : 0); k.fillStyle = al ? "#ff5c3c" : "#ffe48c"; k.beginPath(); k.moveTo(x + Math.cos(a) * 12, y + Math.sin(a) * 12); k.lineTo(x + Math.cos(a - w) * L, y + Math.sin(a - w) * L); k.lineTo(x + Math.cos(a + w) * L, y + Math.sin(a + w) * L); k.fill(); } k.restore(); halo(x + Math.cos(a) * 14, y + Math.sin(a) * 14, 12, al ? "#ff5c3c" : "#ffe48c"); }
}
class DirigC { // D = onde a cauda está na tela; Y = a altura do casco
  constructor(x) { Object.assign(this, { x: x + 9999, x0: x, y: 100, D: V.W + 60, Y: 60, t: 0, est: "espera", chefe: true, inimigo: true, sempre: true, largo: true, grande: true, et: -1, A: [], alarme: 0, nome: P("O DIRIGÍVEL DA GENERAL", "THE GENERAL'S AIRSHIP"), aberta: 0, longe: true }); const f = [.78, 1, 1.18][J.dif]; this.V = [[44, 56], [42, 42, 60], [50, 50, 38]].map(l => l.map(v => Math.round(v * f))); this.vidaMax = this.vd = this.V.flat().reduce((a, b) => a + b, 0); }
  porta() { return [this.D + 66, this.Y - 73]; }
  soma() { this.vd = this.A.reduce((s, a) => s + Math.max(0, a.vd), 0) + this.V.slice(this.et + 1).flat().reduce((a, b) => a + b, 0); }
  get luta() { return this.est === "luta"; }
  monta() { // arma as defesas da etapa
    const v = this.V[this.et], W = V.W, D = this.alvoD(), N = (n, x, h, i, o) => { const a = new ArmaC(this, n, x - D, h, v[i], o); this.A.push(a); J.novo(a); }; for (const a of this.A) if (!a.viva) a.morto = true; this.A = [];
    if (this.et === 0) { N("rede", W - 60, 2, 0, { atraso: 20 }); N("luz", W - 128, 34, 1); }
    if (this.et === 1) { N("garra", W * .3, 0, 0, { de: 60 - D, ate: W * .52 - D }); N("garra", W * .55, 0, 1, { de: W * .36 - D, ate: W - 130 - D, atraso: 70 }); N("motor", W - 52, 18, 2); }
    if (this.et === 2) { N("rede", W - 48, 34, 0, { atraso: 70 }); N("rede", W - 110, 0, 1); N("luz", W - 168, 14, 2, { atraso: 2 }); }
  }
  alvoD() { return [V.W - 236, V.W - 430, V.W - 226][this.et]; }
  passo() {
    this.t++; const j = J.jog, m = J.mapa, t = this.t, e = this.est; if (e === "espera") { this.x = m.sx + 9999; if (j.x > this.x0 && vivoC(j)) this.acorda(); return; } if (this.alarme > 0) this.alarme--; this.x = m.sx + this.D + 320; this.y = this.Y;
    if (e === "entra") { this.D += (V.W - 236 - this.D) * (t < 60 ? 0 : .02); this.Y += (92 - this.Y) * .02; if (t === 60) { Som.fx("buzina"); J.aviso(P("GENERAL: INVASORES! ACENDAM OS HOLOFOTES E DERRUBEM ESSE AVIÃO!", "GENERAL: INTRUDERS! LIGHT THEM UP AND BRING DOWN THAT PLANE!")); } if (t > 250) { J.cena = false; this.D = this.alvoD(); espera_(this, "luta"); J.aviso(P("QUEBRE AS DEFESAS PRESAS NO CASCO!", "BREAK THE DEFENSES UNDER THE HULL!")); } }
    else if (e === "luta") { this.D = this.alvoD() + Math.sin(t * .012) * 5; if (this.et === 2 && t % Math.round(330 / vel_()) === 150 && J.ents.filter(q => q instanceof Heli3 && !q.fora).length < 2) { J.novo(new Heli3({ k: J.dif && t > 700 ? 1 : 0, tipo: "porta", i: 0, dura: 420 })); this.aberta = 90; } if (this.A.length && this.A.every(a => !a.viva)) { if (this.et >= 2) this.cai(); else { espera_(this, "muda"); J.novo(new KitC(V.W * .55, 118, this.et ? "forte" : "kit")); Som.fx("buzina"); } } }
    else if (e === "muda") { if (t === 40) { this.et++; J.aviso(this.et === 1 ? P("PASSE POR BAIXO DO CASCO! CUIDADO COM AS GARRAS!", "FLY UNDER THE HULL! WATCH OUT FOR THE CLAWS!") : P("GENERAL: ABRAM O PORTÃO! SOLTEM OS HELICÓPTEROS!", "GENERAL: OPEN THE GATE! RELEASE THE HELICOPTERS!")); this.monta(); } if (t > 40) { const a = this.alvoD(); this.D += lim(a - this.D, -2, 2); if (Math.abs(a - this.D) < 1 && t > 100) espera_(this, "luta"); } }
    else if (e === "fim") { this.aberta = 60; this.D += (V.W - 250 - this.D) * .02; if (t % 16 === 0 && t < 120) estouroC(m.sx + this.D + sorte(120, 340), this.Y - sorte(0, 60), 26); if (t === 60) J.aviso(P("GENERAL: ALGUÉM FECHA ESSE PORTÃO! ...NINGUÉM?", "GENERAL: SOMEBODY CLOSE THAT GATE! ...ANYBODY?")); if (t === 170) { J.mapa.fimMax = 260; J.vencer(); } }
    if (this.aberta > 0 && e !== "fim") this.aberta--; this.p = aprox(this.p || 0, this.aberta > 0 ? 1 : 0, .04); this.Y = e === "entra" ? this.Y : 92 + Math.sin(t * .02) * 2; m.tetoC = this.est === "entra" ? 0 : this.Y; if (t % 90 === 0) Som.fx("turbina", .12);
  }
  acorda() { espera_(this, "entra"); J.chefe = this; this.et = 0; this.D = V.W + 60; this.Y = 40; J.cena = true; Som.musica("chefedirig"); J.musicaV = null; Som.jingle && 0; for (const o of J.ents) if ((o.inimigo && !o.chefe) || o instanceof SombraC) o.morto = true; this.monta(); }
  cai() { this.vd = 0; espera_(this, "fim"); J.dormiram++; J.trem(16); Som.fx("estrondo"); J.solto = true; if (J.chefeCaiu) J.chefeCaiu(); for (const e of J.ents) if (e instanceof Heli3 && !e.fora) e.cai(); else if (e instanceof TiroC || e instanceof RedeC) e.morto = true; }
  desenhar(c) {
    if (this.est === "espera") return; const x = this.D + 314, y = this.Y + 10 - c.y; spr("dirig3", 0, x, y, true); if (V.tinta) return; const k = V.c, [px, py] = this.porta(), w = 58, h = 46, X = Math.round(px - w / 2), Yp = Math.round(py - h / 2); // a porta de carga sobe e mostra a luz de dentro
    if (this.p > 0) { const a = Math.round(h * this.p); k.fillStyle = "#180c10"; k.fillRect(X, Yp + h - a, w, a); k.save(); k.beginPath(); k.rect(X, Yp + h - a, w, a); k.clip(); for (let i = 0; i < 6; i++) { k.fillStyle = ["#3c1c18", "#54281c", "#6c3420"][i % 3]; k.fillRect(X + i * 5, Yp + i * 4, w - i * 10, h - i * 4); } k.fillStyle = "#ffce6c"; for (const d of [12, 28, 44]) k.fillRect(X + d - 2, Yp + 8, 5, 3); k.fillStyle = "#c89030"; for (let i = 0; i < w; i += 8) k.fillRect(X + i, Yp + h - 4, 4, 2); k.restore(); halo(px, py, 24, "#ffb43c"); }
    if (J.t % 50 < 25) for (const d of [150, 300, 420]) halo(this.D + d, y - 26, 7, "#ffce34");
  }
}
class MarcaC extends MarcaV { constructor(x, f) { super(x); this.fixo = f; } passo() { const j = J.jog; if (this.on || j.x < this.x || !vivoC(j) || J.dif > 1) return; this.on = 1; j.segunda = 0; J.ponto = [this.x + 8, 112]; Som.fx("posto"); J.aviso(TX.posto); } }

{ // o avião desta fase entra no lugar do aviãozinho do segundo jogo
  const antes = J.comecar; J.comecar = function (id, ...r) { J.miniC = null; antes.call(this, id, ...r); if (this.mapa && this.mapa.voo3) { const v = this.jog, j = this.jog = new Aviao3(v.quem, this.ponto ? this.ponto[0] : this.mapa.ini[0] * T, 100); j.muni = v.muni; this.cam.x = this.mapa.sx; this.cam.y = 0; if (this.ponto && this.ponto[0] > TEMP_C * T) { J.musicaV = null; Som.musica("ceut"); J.novo(new AmigoC(20, 60)).est = "segue"; for (const e of this.ents) if (e instanceof CargC) e.morto = true; J.chefe = J.chefao; } } };
  const p = AviaoV.painel; AviaoV.painel = function (x, y) { return J.mapa.voo3 ? Aviao3.painel(x, y) : p.call(this, x, y); };
}
Object.assign(CRIAR, {
  helic: e => jaPassou(e, () => new HeliC(e.X, e.Y, e)) || new Nada_(), yic: e => jaPassou(e, () => new YiSolta(e.X, e.Y, e)) || new Nada_(), kitc: e => jaPassou(e, () => new CaixaC(e.X, e.Y, e)) || new Nada_(), bandoc: e => jaPassou(e, () => new BandoC(e.X, e.Y, e)) || new Nada_(), anelc: e => new AnelC(e.X, e.Y, e), raioc: e => new RaioC(e.X, e.Y, e), puxac: e => new PuxaC(e.X, e.Y, e), bancoc: e => new BancoC(e.X, e.Y, e), nuvc: e => new NuvC(e.X, e.Y, e), sombrac: e => jaPassou(e, () => new SombraC(e.X, e.Y, e)) || new Nada_(), cargc: e => new CargC(e.X, e.Y), marcac: e => new MarcaC(e.X, e.id), dirigc: e => J.chefao = new DirigC(e.X),
  dizc: e => jaPassou(e, () => ({ x: e.X, y: 0, sempre: true, passo() { if (J.jog.x > this.x) { J.aviso(e.txt); this.morto = true; } }, desenhar() { } })) || new Nada_()
});
Object.assign(CONSTRUIR, {
  ceu3() {
    HeliC.disse = RedeC.disse = YiC.disse = 0; ParaC.n = 0; AnelC.n = {}; const W = 3600, H = 14, m = new Mapa(W, H, "pista"); m.ini = [10, 6]; m.fim = [W - 10, 7]; m.voo = m.voo3 = true; m.semPeixe = true; m.cor = AGUA_NEGRA; m.cacos = LATA_C; m.quebra = "clande"; m.sx = 0; m.nevoaA = 0;
    m.trechos = [{ x0: 0, x1: TEMP_C, terra: "pista", cen: "ceu3", p0: 0, p1: 620 }, { x0: TEMP_C, x1: W, terra: "pista", cen: "ceut", p0: TEMP_C, p1: 1700 }]; m.metas = [[380, 7], [CHEFE_C, 7]];
    const e = (t, x, y, q) => m.ent(t, x, y, q), px = y => y / T, H3 = (x, y, k, n, o) => e("helic", x, px(y), Object.assign({ k, n }, o)), diga = (x, a, b) => e("dizc", x, 7, { txt: P(a, b) }), it = l => { for (const [x, y, q] of l) e("item", x, px(y), { q }); }, kit = (x, y, q) => e("kitc", x, px(y), { q: q || "kit" }), an = (g, l) => l.forEach(([x, y], i) => e("anelc", x, px(y), { g, fim: i === l.length - 1 ? l.length : 0 }));

    // 1. decolagem: a ilha inteira lá embaixo
    diga(13, "SETAS VOAM, TIRO ATIRA, PULO GIRA E ESCAPA. O MÍSSIL PROCURA SOZINHO!", "ARROWS FLY, SHOOT FIRES, JUMP ROLLS AND DODGES. THE MISSILE AIMS ITSELF!"); an(1, [[40, 110], [49, 92], [58, 80], [67, 92], [76, 116]]); e("bandoc", 50, px(66), { n: 5, longe: 1 });
    H3(82, 100, 0, 2, { gap: 40 }); H3(100, 70, 0, 3, { gap: 26, amp: 40 }); it([[96, 130, 11]]); e("nuvc", 104, px(170), { q: 3, esc: 1 }); H3(120, 150, 0, 3, { tipo: "reto", dy: -34, gap: 20 }); diga(136, "ESSE AÍ PARA E ATIRA DE TRÊS EM TRÊS. OLHE O BRILHO!", "THAT ONE STOPS AND FIRES THREE AT A TIME. WATCH THE GLOW!"); H3(140, 100, 1, 1); it([[150, 70, 11], [156, 160, 17]]); e("bandoc", 162, px(150), { n: 7, txt: P("PTERODAUSTROS! ELES SÓ ESTÃO DE PASSAGEM.", "PTERODAUSTRO! THEY ARE JUST PASSING BY.") });
    H3(182, 60, 0, 2, { dy: 90, gap: 14 }); an(2, [[196, 60], [204, 84], [212, 112], [220, 140], [228, 164], [236, 150]]); H3(206, 110, 1, 1, { da: "kit" });
    // 2. por cima do vulcão roxo
    e("marcac", 236, 0); diga(240, "O VERDE GORDO LANÇA REDE. GIRE PARA SE SOLTAR!", "THE FAT GREEN ONE FIRES NETS. ROLL TO BREAK FREE!"); H3(244, 110, 2, 1); it([[256, 80, 11]]); H3(262, 60, 0, 3, { tipo: "tras", dy: 40, gap: 30 }); kit(276, 90); H3(282, 90, 0, 4, { gap: 22, amp: 46 }); e("nuvc", 290, px(60), { q: 1, esc: .9 }); H3(300, 70, 1, 2, { dy: 80, gap: 30, da: "forte" }); an(3, [[318, 150], [326, 126], [334, 100], [342, 74], [350, 60]]); H3(330, 60, 0, 3, { tipo: "reto", dy: 40, gap: 26 }); it([[350, 100, 11]]); H3(344, 130, 2, 1, { da: "kit" });
    // 3. o cargueiro da jaula
    e("marcac", 372, 0); e("cargc", 384, 7);
    // 4. a tempestade do vórtex
    const S = TEMP_C; e("bancoc", S + 14, 0, { w: 250, roxo: 1 }); e("marcac", S + 12, 0, { id: "temp" }); diga(S + 24, "A TEMPESTADE DO VÓRTEX! A LINHA FINA AVISA ONDE O RAIO VAI CAIR.", "THE VORTEX STORM! THE THIN LINE SHOWS WHERE LIGHTNING WILL STRIKE.");
    e("raioc", S + 44, 0, { per: 150 }); e("raioc", S + 58, 0, { per: 150, fase: 75 }); an(4, [[S + 50, 120], [S + 60, 96], [S + 70, 120], [S + 80, 146], [S + 90, 120]]); e("yic", S + 74, px(30), { n: 3 }); e("raioc", S + 88, 0, { per: 140, fase: 30 }); H3(S + 100, 110, 1, 1); kit(S + 108, 80); e("puxac", S + 116, 7, { w: 26, d: 1 }); it([[S + 122, 70, 11], [S + 132, 60, 17]]); e("nuvc", S + 128, px(160), { q: 3, esc: 1, roxo: 1 }); H3(S + 138, 80, 0, 3, { gap: 24 });
    e("sombrac", S + 146, px(72), { txt: P("O QUE É AQUILO ATRÁS DAS NUVENS?", "WHAT IS THAT BEHIND THE CLOUDS?") }); e("marcac", S + 154, 0); e("raioc", S + 164, 0, { per: 130 }); e("raioc", S + 176, 0, { per: 130, fase: 44 }); e("raioc", S + 188, 0, { per: 130, fase: 88 }); H3(S + 184, 120, 2, 1, { da: "kit" }); e("yic", S + 200, px(30), { n: 4, da: "forte" }); e("puxac", S + 212, 7, { w: 26, d: -1 }); it([[S + 220, 170, 11], [S + 228, 180, 17]]); H3(S + 230, 70, 0, 4, { gap: 22, amp: 44 }); e("nuvc", S + 236, px(70), { q: 1, esc: 1, roxo: 1 }); H3(S + 250, 80, 1, 2, { dy: 70, gap: 40, dura: 420 }); e("raioc", S + 262, 0, { per: 140 }); kit(S + 268, 90); H3(S + 272, 150, 0, 3, { tipo: "tras", dy: -40, gap: 26 }); an(5, [[S + 276, 90], [S + 284, 110], [S + 292, 130], [S + 300, 110]]);
    // 5. o dirigível
    e("marcac", CHEFE_C - 12, 0); e("dirigc", CHEFE_C, 7); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
