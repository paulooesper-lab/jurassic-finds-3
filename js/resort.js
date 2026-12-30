// Jurassic Finds 2, fase 8: o resort. Saguão e o ensaio de fotos > o estúdio (cada modelo ajuda uma vez) > o spa no lombo do coritossauro > a piscina no pôr do sol > o abelissauro branco
"use strict";
const AGUA_RESORT = ["#0c4a5c", "#28a8b4", "#e0fff4"], PALHA_R = ["#e8c074", "#b8843c", "#7a5224", "#f4dc9c"], PEDRA_R = ["#f0e4cc", "#c8b494", "#8a7a60", "#ffffff"], TECIDO_R = ["#ff7ac0", "#ffd84c", "#54d8c8", "#ffffff"], RESPINGO_R = ["#e0fff4", "#74e0e0", "#28a8b4"];

Object.assign(CENARIOS, {
  saguaor: { chao: 40, l: [["pano", "pano_saguao", { y: -31, vy: .1 }]] },
  estudior: { chao: 40, l: [["pano", "pano_estudio", { y: -31, vy: .1 }]] },
  spar: { chao: 40, l: [["pano", "pano_spa", { y: -31, vy: .1 }]] },
  piscinar: { chao: 40, l: [["pano", "pano_piscina", { y: -30, vy: .1 }], ["solta", "piscinam", { v: .5, base: 162, vy: .6, vao: [60, 170] }]] }
});
PECAS.piscinam = ["meio2_piscina", [[3, 0, 131, 66], [3, 66, 108, 22], [3, 88, 95, 74]], [[112, 66, 108, 96], [98, 120, 14, 42], [220, 120, 9, 42]], [[229, 76, 91, 86], [218, 88, 11, 30]], [[302, 35, 20, 20], [322, 40, 39, 122]], [[358, 0, 106, 58], [358, 58, 90, 104]], [[449, 58, 50, 104]]];

// ------------------------------------------------------------------ peças do resort
class ColunaR { // coluna de pedra clara com friso dourado, entre um ambiente e outro
  constructor(x, y) { Object.assign(this, { x, y, w: 36, largo: true, fundao: true }); } passo() { }
  desenhar(c) {
    const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), w = this.w, h = w >> 1; if (x < -h - 8 || x > V.W + h + 8) return; const C = ["#e8dcc4", "#f4ead4", "#fff8e8", "#f0e2c8", "#dcccb0", "#c4b294", "#a89678", "#8c7a5e"];
    k.fillStyle = "#4c4030"; k.fillRect(x - h - 2, 0, w + 4, y); for (let i = 0; i < w; i++) { k.fillStyle = C[Math.floor(i / w * 8)]; k.fillRect(x - h + i, 0, 1, y); }
    for (let i = 0; i < 26; i++) { const q = Math.floor(ruido1(i * 7.3 + this.x) * y), z = Math.floor(ruido1(i * 3.1) * (w - 9)); k.fillStyle = i & 1 ? "#d0c0a2" : "#fff8ea"; k.fillRect(x - h + z, q, 5 + (i % 4), 1); }
    for (const q of [y - 10, y - 128]) { k.fillStyle = "#5a3c10"; k.fillRect(x - h - 4, q, w + 8, 9); k.fillStyle = "#d8a83c"; k.fillRect(x - h - 3, q + 1, w + 6, 7); k.fillStyle = "#ffe48c"; k.fillRect(x - h - 3, q + 1, w + 6, 2); }
  }
}
class TreliR { // treliça de luz do estúdio: dá para andar em cima
  constructor(x, y, o) { Object.assign(this, { x, y, w: o.w * T, largo: true, longe: true }); } passo() { }
  desenhar(c) {
    const k = V.c, x = Math.round(this.x - this.w / 2 - c.x), y = Math.round(this.y - c.y), w = this.w; if (x > V.W + 8 || x + w < -8) return; k.fillStyle = "#1c1c28"; for (const q of [14, w - 16]) k.fillRect(x + q, 0, 2, y);
    k.fillStyle = "#14141e"; k.fillRect(x - 1, y - 1, w + 2, 13); k.fillStyle = "#8c94ac"; k.fillRect(x, y, w, 2); k.fillStyle = "#4c546c"; k.fillRect(x, y + 9, w, 2); for (let i = 0; i < w - 5; i += 10) for (let z = 0; z < 7; z++) { k.fillStyle = "#6c7490"; k.fillRect(x + i + (((i / 10) & 1) ? 9 - z : z + 1), y + 2 + z, 2, 1); }
    for (let i = 20, n = 0; i < w - 8; i += 40, n++) { const cor = ["#ffd880", "#ff74c0", "#74e8ff"][n % 3]; k.fillStyle = "#14141e"; k.fillRect(x + i - 4, y + 11, 9, 7); k.fillStyle = cor; k.fillRect(x + i - 3, y + 17, 7, 2); if (!V.tinta) halo(x + i, y + 20, 12, cor); }
  }
}
class VentoR { // ventilador de efeito embutido no palco: joga para cima
  constructor(x, y) { Object.assign(this, { x, y, t: 0, n: 0, mola: true, plataforma: true, pw: 24, pa: 6, dx: 0, dy: 0, largo: true }); }
  lanca(j) { Object.assign(j, { vy: -8.8, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 34; Som.fx("ventor"); jorra(this.x, this.y - 10, 6, 2.4, TECIDO_R, { tam: 2, vida: 40, g: -.02 }); if (!VentoR.disse) { VentoR.disse = 1; J.aviso(P("O VENTILADOR DE CABELO AO VENTO!", "THE HAIR-IN-THE-WIND FAN!")); } }
  passo() { this.n++; if (this.n % 6 === 0 && Math.abs(J.jog.x - this.x) < 230) J.fx(14, this.x + sorte(-16, 16), this.y - 8, { vy: -3, vida: 24, esc: .5 }); CaixaSurpresa.prototype.passo.call(this); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (x < -50 || x > V.W + 50) return; k.fillStyle = "#14141e"; k.fillRect(x - 27, y - 7, 54, 10); k.fillStyle = "#5c6480"; k.fillRect(x - 26, y - 6, 52, 2); k.fillStyle = "#2c3044"; k.fillRect(x - 24, y - 4, 48, 5); const a = this.n * (this.t > 0 ? .9 : .5); for (let i = 0; i < 4; i++) { const q = Math.cos(a + i * 1.571); k.fillStyle = q > 0 ? "#c8d0e4" : "#7c849c"; k.fillRect(x + Math.round(Math.min(0, q * 20)), y - 3 + (i & 1), Math.abs(Math.round(q * 20)), 2); } k.fillStyle = "#ffd84c"; k.fillRect(x - 27, y - 7, 5, 3); k.fillRect(x + 22, y - 7, 5, 3); }
}
class VidroR { // parede de vidro grosso: só o canto do coritossauro quebra
  constructor(x, y, o) { Object.assign(this, { x, y, h: (o && o.h) || 13, largo: true, sempre: true, longe: true, muro: true }); this.k = Math.round(x / T - .5); this.pôr(CHEIO); some(J.mapa, this.k, y / T - this.h, 1, this.h); }
  pôr(v) { for (let i = 1; i <= this.h; i++) J.mapa.pôr(this.k, this.y / T - i, v); }
  quebra() { if (this.foi) return; this.foi = 1; this.pôr(VAZIO); Som.fx("vidro"); Som.fx("quebra"); J.trem(9); Ctl.vibra(120); for (let i = 0; i < 34; i++) J.fx(0, this.x + sorte(-8, 8), this.y - sorte(6, 170), { cor: escolha(VIDRO_H), tam: 1 + (Math.random() * 4 | 0), vx: sorte(-2.4, 4.4), vy: sorte(-4, 1), g: .18, vida: 66 }); }
  passo() { const j = J.jog; if (!this.foi && !VidroR.disse && Math.abs(j.x - this.x) < 40 && Math.abs(j.y - this.y) < 60) { VidroR.disse = 1; J.aviso(P("VIDRO GROSSO! O CANTO DO CORITOSSAURO QUEBRA.", "THICK GLASS! THE CORYTHOSAURUS CAN SING IT TO PIECES.")); } }
  desenhar(c) {
    const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (x < -20 || x > V.W + 20) return; k.fillStyle = "#5a4020"; k.fillRect(x - 6, y - 4, 13, 5); k.fillStyle = "#d8a83c"; k.fillRect(x - 5, y - 4, 11, 2);
    if (this.foi) { for (let i = 0; i < 5; i++) { k.fillStyle = i & 1 ? "#c8fff4" : "#74d8c8"; const h = 4 + (i * 7 + this.k) % 12; k.fillRect(x - 5 + i * 2, y - 4 - h, 2, h); } return; } const tr = this.treme > 0 ? (J.t & 2) - 1 : 0; if (this.treme > 0) this.treme--;
    k.globalAlpha = .42; k.fillStyle = "#8ce8e0"; k.fillRect(x - 5 + tr, 0, 11, y - 4); k.globalAlpha = .8; k.fillStyle = "#e8fffa"; k.fillRect(x - 5 + tr, 0, 1, y - 4); k.fillStyle = "#4ca8a4"; k.fillRect(x + 5 + tr, 0, 1, y - 4); k.globalAlpha = .55; k.fillStyle = "#ffffff"; for (let q = y - 40; q > -20; q -= 58) for (let i = 0; i < 9; i++) k.fillRect(x - 4 + i + tr, q - i * 2, 1, 9); k.globalAlpha = 1;
  }
}
class BoiaR extends Vitoria { // boia de flamingo: aguenta um pouco e vai murchando
  constructor(x, y, o) { super(x, y, o); this.pw = 23; }
  passo() { const t = this.t; super.passo(); if (this.t === 2 && t < 2) Som.fx("mola", .2); }
  desenhar(c) { spr("obj_piscina", 3, this.x - c.x, this.y - c.y + 22 + Math.round(Math.sin(J.t * .05 + this.f) * 1.4), (this.f / T | 0) & 1); }
}
class GuardaR extends GuardaSol { // o guarda-sol grande da piscina também tem mola
  constructor(x, y) { super(x, y); this.pa = 78; this.pw = 34; }
  desenhar(c) { const k = V.c, a = this.t > 0 ? Math.sin(this.t * .7) * this.t * .006 : 0; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y + 3)); k.scale(1 + a, 1 - a); spr("obj_piscina", 1, 0, 0); k.restore(); }
}
class SorveteR { // carrinho de sorvete: um para você, e a notícia corre
  constructor(x, y) { Object.assign(this, { x, y, t: 0, foi: 0, raio: 34, largo: true, sempre: true, longe: true }); }
  usar() { if (this.foi) { Som.fx("nao"); return true; } this.foi = 1; this.t = 0; Som.fx("sino"); J.aviso(P("SORVETE DE CUPUAÇU! OLHA QUEM MAIS QUER...", "CUPUAÇU ICE CREAM! LOOK WHO ELSE WANTS SOME...")); for (const [d, q] of [[-14, 9], [16, 7]]) { const i = J.novo(new Item(this.x + d, this.y - 62, q, { cai: 1 })); i.vy = -3; i.vx = d * .05; } return true; }
  passo() { this.t++; const j = J.jog; if (!this.foi) { if (Math.abs(j.x - this.x) < 34 && Math.abs(j.y - this.y) < 40) J.dicaUsar = { x: this.x, y: this.y - 68 }; return; } if (this.t === 70 || this.t === 92 || this.t === 114) { const e = J.novo(new CompyE(J.cam.x + V.W + 10, this.y, {})); e.viu = true; e.dir = -1; Som.fx("compy"); } }
  desenhar(c) { spr("obj_piscina", 4, this.x - c.x, this.y - c.y + 2); }
}
const FALAS_R = { t: -1, l: [] }; // duas falas perto uma da outra não se atropelam: a segunda sobe
const falaR = (e, c, s, a) => { if (!s || V.tinta || J.avisoT > 0) return; const l = T_(s).split("/"), x = e.x - c.x, F = FALAS_R; if (F.t !== J.t) { F.t = J.t; F.l = []; } let y = e.y - c.y - (a || 66); for (const [X, Y] of F.l) if (Math.abs(X - x) < 200 && Math.abs(Y - y) < 12) y = Y - 13; F.l.push([x, y]); l.forEach((q, i) => txt(q, x, y - (l.length - 1 - i) * 9, "branco", 1, "c")); };

// ------------------------------------------------------------------ gente do ensaio
class EnsaioR { // as quatro modelos posando, o fotógrafo e a moça da luz: tudo dando certo
  constructor(x, y) { Object.assign(this, { x, y, t: 0, est: "posa", clar: 0, largo: true, sempre: true, longe: true }); }
  passo() {
    this.t++; if (this.clar > 0) this.clar--; const j = J.jog, perto = Math.abs(j.x - this.x) < 260; if (this.est === "posa") { if (this.t % 88 === 0 && perto) { this.clar = 9; Som.fx("clique"); } if (j.x > this.x - 60 && j.chao) { this.est = "troca"; this.t = 0; J.aviso(P("PERFEITO! AGORA TODO MUNDO PARA O CAMARIM!", "PERFECT! NOW EVERYBODY TO THE DRESSING ROOM!")); } return; }
    if (this.est === "troca" && this.t === 86) { this.est = "foi"; this.t = 0; J.clarao(16, "#ffffff"); Som.fx("clique"); for (let i = -3; i < 4; i++) J.fx(14, this.x + i * 30, this.y - 8, { vy: -.5 }); }
  }
  desenhar(c) {
    if (this.est === "foi") return; const x = this.x - c.x, y = this.y - c.y + 2; if (x < -240 || x > V.W + 240) return; const t = this.t; for (let i = 0; i < 4; i++) { const n = (J.t + i * 71) % 260, b = this.est === "troca" ? Math.round(Math.abs(Math.sin(J.t * .16 + i)) * 4) : 0; spr("modela", this.est === "troca" ? [1, 5, 7, 4][i] : n < 150 ? i : i + 4, x - 74 + i * 48, y - b, i === 3 && n < 150); }
    spr("equipe", 0, x + 142, y, true); spr("equipe", 5, x - 132, y); if (this.clar > 0 && !V.tinta) { halo(x + 126, y - 40, 10 + this.clar * 3, "#ffffff"); }
  }
}
const FALA_M = [P("OLHA PARA A LUZ, BICHÃO!", "SMILE FOR THE LIGHT, BIG GUY!"), P("MODO TUFÃO!", "HURRICANE MODE!"), P("FIXADOR EXTRAFORTE!", "EXTRA STRONG HOLD!"), P("TOMA, BASE MATE!", "TAKE THAT, MATTE FOUNDATION!")];
class ModelaR { // escondida no estúdio. Chegou bicho ou chegou você, ela sai e ajuda: refletor, secador, spray e mala de maquiagem
  constructor(x, y, o) { Object.assign(this, { x, y, i: o.i, dir: o.dir || 1, est: "esconde", t: 0, largo: true, sempre: true }); }
  passo() {
    this.t++; const j = J.jog, d = Math.abs(j.x - this.x), i = this.i; if (this.est === "esconde") { const e = J.ents.find(e => e.inimigo && e.levar && !e.fora && !e.chefe && Math.abs(e.x - this.x) < 120 && Math.abs(e.y - this.y) < 60); if (d < 210 && Math.abs(j.y - this.y) < 130 && (e || d < 34)) { this.est = "ajuda"; this.t = 0; this.dir = e ? Math.sign(e.x - this.x) || 1 : j.dir; Som.fx("gritom", .2); } return; }
    if (this.est === "ajuda") {
      const al = r => J.ents.filter(e => e.inimigo && e.levar && !e.fora && !e.chefe && (e.x - this.x) * this.dir > -46 && Math.abs(e.x - this.x) < r && Math.abs(e.y - this.y) < 90), t = this.t; if (t === 16) {
        if (i === 0) { Som.fx("clique"); J.clarao(8, "#ffffff"); for (const e of al(230)) e.levar("flash", 1, this.dir); } if (i === 1) Som.fx("ventor"); if (i === 2) { Som.fx("gas"); for (const e of al(130)) { e.levar("dardo", 9, 0); } } if (i === 3) { Som.fx("chute"); for (const e of al(90)) { e.levar("chute", 9, this.dir); e.vy = -4.6; e.vx = this.dir * 3.4; e.chao = false; } for (const [q, a] of [[7, 1.4], [1, 2.4]]) { const n = J.novo(new Item(this.x + this.dir * 20, this.y - 34, q, { cai: 1 })); n.vy = -3; n.vx = this.dir * a * .7; } jorra(this.x + this.dir * 20, this.y - 26, 16, 2.6, TECIDO_R, { tam: 2, vida: 44 }); }
      }
      if (i === 1 && t > 14 && t < 60) { for (const e of al(190)) { e.x += this.dir * 2.6; e.tonto = Math.max(e.tonto || 0, 60); if (J.mapa.cheio(e.x + this.dir * e.mw, e.y - 10)) e.x -= this.dir * 2.6; } if (t % 3 === 0) J.fx(14, this.x + this.dir * 26, this.y - 32 + sorte(-6, 6), { vx: this.dir * 5, vida: 30, esc: .7 }); } if (i === 2 && t > 14 && t < 46 && t % 2) J.fx(14, this.x + this.dir * (24 + t), this.y - 34 + sorte(-16, 16), { vx: this.dir * 1.6, vida: 40, esc: 1.1 });
      if (t > 96) { this.est = "corre"; this.t = 0; } return;
    } this.x += 3; const m = J.mapa, p = m.piso(lim(this.x, 3, m.w * T - 4), this.y - 20, this.y + 20, true, true); if (p != null) this.y = p; if (this.t % 9 === 0) Som.fx("passinho"); if (this.x > J.cam.x + V.W + 50 || this.t > 300) this.morto = true;
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y + 2, i = this.i; if (x < -60 || x > V.W + 60) return; if (this.est === "esconde") { spr("modelb", i, x + (this.t % 40 < 20 ? 0 : 1), y, this.dir < 0); if (Math.abs(J.jog.x - this.x) < 170) falaR(this, c, P("PSIU! AQUI!", "PSST! OVER HERE!"), 48); return; }
    if (this.est === "ajuda") { const t = this.t; if (i === 0 && t > 14 && t < 80 && !V.tinta) { const k = V.c; k.globalAlpha = .34 * (1 - t / 90); k.fillStyle = "#fff4c0"; k.beginPath(); k.moveTo(x + this.dir * 22, y - 34); k.lineTo(x + this.dir * 230, y - 96); k.lineTo(x + this.dir * 230, y + 2); k.closePath(); k.fill(); k.globalAlpha = 1; } spr("modelb", 4 + i, x + (t < 14 ? (t & 2) - 1 : 0), y, this.dir < 0); falaR(this, c, FALA_M[i], 62); return; } spr("modelb", 8 + i, x, y - Math.round(Math.abs(Math.sin(this.t * .3)) * 5));
  }
}
class FotoR { // o fotógrafo não para de clicar, nem com dinossauro do lado
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k || "pe", dir: o.dir || 1, fala: o.fala, t: x % 60 | 0, clar: 0, largo: true, sempre: true, longe: true }); }
  passo() {
    this.t++; if (this.clar > 0) this.clar--; const j = J.jog, d = Math.abs(j.x - this.x); if (this.t % (this.k === "corre" ? 34 : 74) === 0 && d < 250) { this.clar = 9; Som.fx("clique"); for (const e of J.ents) if (e.inimigo && e.levar && !e.fora && !e.chefe && (e.x - this.x) * (this.k === "corre" ? -1 : this.dir) > 0 && Math.abs(e.x - this.x) < 100 && Math.abs(e.y - this.y) < 50) e.levar("flash", 1, 0); }
    if (this.k === "pe" && J.ents.some(e => e.inimigo && !e.fora && !e.chefe && Math.abs(e.x - this.x) < 40 && Math.abs(e.y - this.y) < 40)) { this.k = "corre"; this.t = 1; Som.fx("guarda"); } if (this.k !== "corre") return; this.x += 2.8; const m = J.mapa, p = m.piso(lim(this.x, 3, m.w * T - 4), this.y - 20, this.y + 20, true, true); if (p != null) this.y = p; if (this.x > J.cam.x + V.W + 60 || this.t > 340) this.morto = true;
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 2, q = this.k === "corre" ? 1 : this.k === "deita" ? 2 : 0; if (x < -60 || x > V.W + 60) return; spr("equipe", q, x, y - (q === 1 ? Math.round(Math.abs(Math.sin(this.t * .3)) * 4) : 0), q === 1 ? false : this.dir < 0); if (this.clar > 0 && !V.tinta) halo(x + (q === 1 ? -14 : this.dir * (q ? 24 : 16)), y - (q === 2 ? 12 : 40), 8 + this.clar * 3, "#ffffff"); if (Math.abs(J.jog.x - this.x) < 90) falaR(this, c, this.fala, q === 2 ? 34 : 66); }
}
class GenteR { // equipe: fica parada até você chegar e sai correndo. q: quadro parado, f: quadro correndo, item: o que deixa cair
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q, f: o.f, dir: o.dir || 1, fala: o.fala, item: o.item, raioG: (o.r || 5) * T, t: 0, est: "para", largo: true, sempre: true, longe: true }); }
  passo() { this.t++; const j = J.jog; if (this.est === "para") { if (this.f != null && Math.abs(j.x - this.x) < this.raioG && Math.abs(j.y - this.y) < 80) { this.est = "vai"; this.t = 0; Som.fx("guarda", .3); if (this.item != null) { const i = J.novo(new Item(this.x, this.y - 40, this.item, { cai: 1 })); i.vy = -2.6; } } return; } if (this.t < 24) return; this.x += this.dir * 2.7; const m = J.mapa, p = m.piso(lim(this.x, 3, m.w * T - 4), this.y - 20, this.y + 20, true, true); if (p != null) this.y = p; if (Math.abs(this.x - J.cam.x - V.W / 2) > V.W / 2 + 60 || this.t > 320) this.morto = true; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 2; if (x < -60 || x > V.W + 60) return; const v = this.est === "vai" && this.t >= 24; spr("equipe", v ? this.f : this.q, x, y - (v ? Math.round(Math.abs(Math.sin(this.t * .3)) * 4) : 0), this.dir < 0); if (Math.abs(J.jog.x - this.x) < 110) falaR(this, c, this.fala, this.q === 6 ? 46 : 66); }
}
class SustoR { // lá no fundo: o abelissauro atrás do fotógrafo
  constructor(x, y) { Object.assign(this, { x, y, t: -1, largo: true, sempre: true, fundao: true }); }
  passo() { if (this.t < 0) { if (J.jog.x > this.x) { this.t = 0; Som.fx("abelb"); J.aviso(P("QUE BICHO É AQUELE ATRÁS DO FOTÓGRAFO?", "WHAT IS THAT THING CHASING THE PHOTOGRAPHER?")); } return; } this.t++; if (this.t % 12 === 0) { Som.fx("passo", .2); J.trem(2); } if (this.t % 40 === 20) Som.fx("clique"); if (this.t > 330) this.morto = true; }
  desenhar(c) { if (this.t < 0) return; const x = -150 + this.t * 2.3, y = this.y - c.y - 5; spr("equipe", 1, x + 142, y - Math.abs(Math.sin(this.t * .3)) * 3, false, { esc: .8 }); spr("abelb", Math.floor(this.t * .2) & 7, x, y, false, { esc: .74 }); }
}

// ------------------------------------------------------------------ o coritossauro: ajoelha, leva a gente e canta para quebrar vidro
class CoriR {
  constructor(x, y, o) { const L = lomboDe("coritor"); Object.assign(this, { cx: x, y, x1: o.x1 * T, L, D: lomboDe("coritor_j"), a: L[0][0], b: L[L.length - 1][0], est: "ajoelha", k: 0, t: 0, an: 0, v: 0, dir: 1, dx: 0, dy: 0, pa: 76, plataforma: true, largo: true, sempre: true, longe: true }); this.pw = (this.b - this.a) / 2; this.x = x + (this.a + this.b) / 2; }
  levar(t) { return t === "dardo" ? false : false; }
  passo() {
    this.t++; const j = J.jog, ox = this.cx, op = this.pa, em = j.plat === this, e = this.est, t = this.t; if (e === "ajoelha") { this.k = aprox(this.k, 0, .04); if (!this.disse && Math.abs(j.x - this.cx) < 170) { this.disse = 1; Som.fx("coriton"); J.aviso(P("UM CORITOSSAURO MANSO! SUBA NAS COSTAS DELE.", "A GENTLE CORYTHOSAURUS! CLIMB ON ITS BACK.")); } if (!this.fim && ((em && t > 16) || j.x > this.cx + 170)) { espera_(this, "levanta"); Som.fx("corito"); } }
    else if (e === "levanta") { this.k = Math.min(1, this.k + .035); if (this.k >= 1) espera_(this, "anda"); }
    else if (e === "anda") {
      const g = J.ents.find(q => q instanceof VidroR && !q.foi && q.x > this.cx); if (g && g.x - this.cx < 164) { this.v = aprox(this.v, 0, .1); if (this.v <= 0 && Math.abs(j.x - this.cx) < 260) { espera_(this, "canta"); this.g = g; if (!this.disse2) { this.disse2 = 1; J.aviso(P("ELE VAI CANTAR! TAPE OS OUVIDOS!", "IT IS GOING TO SING! COVER YOUR EARS!")); } } } else this.v = aprox(this.v, em || j.x > this.cx - 20 ? 1.75 : 0, .06);
      this.cx += this.v; this.an += this.v * .05; const p = Math.floor(this.an * 2); if (p !== this.pas) { this.pas = p; if (p % 2 === 0 && this.v > .4) { Som.fx("passo", .2); J.trem(1.6); } } if (this.v > .6) atropela(this.cx + 100, this.y, 1, 40); if (this.cx >= this.x1) { this.fim = 1; espera_(this, "ajoelha"); J.aviso(P("FIM DA CARONA. VALEU, AMIGO!", "END OF THE RIDE. THANKS, BUDDY!")); }
    }
    else if (e === "canta") { if (t === 22) { Som.fx("cantor"); J.trem(5); Ctl.vibra(180); } if (t > 22 && t < 70) { this.g.treme = 4; if (t % 6 === 0) J.trem(2.5); } if (t === 62) { this.g.quebra(); for (const q of J.ents) if (q.inimigo && q.levar && !q.fora && !q.chefe && Math.abs(q.x - this.cx) < 330) q.levar("flash", 1, 1); } if (t > 84) espera_(this, "anda"); }
    this.x = this.cx + (this.a + this.b) / 2; this.dx = this.cx - ox; const d = j.x - this.cx; this.pa = perfil(this.D, d) * (1 - this.k) + perfil(this.L, d) * this.k; this.dy = e === "levanta" || e === "ajoelha" ? op - this.pa : 0;
  }
  desenhar(c) {
    const x = this.cx - c.x, y = this.y - c.y + 3, e = this.est; if (x < -170 || x > V.W + 170) return; let q; if (e === "ajoelha") q = this.k > .4 ? 4 : this.fim && this.t > 200 ? (this.t % 500 < 120 ? 6 : 11) : 6; else if (e === "levanta") q = this.k > .5 ? 4 : 6; else if (e === "canta") q = this.t > 16 && this.t < 76 ? 5 : 4; else q = this.v > .1 ? Math.floor(this.an * 2) & 3 : this.t % 200 > 140 ? 7 : 4; spr("coritor", q, x, y);
    if (e === "canta" && this.t > 22 && this.t < 70 && !V.tinta) for (let i = 0; i < 3; i++) { const r = ((this.t - 22) * 3 + i * 26) % 80; V.c.globalAlpha = 1 - r / 86; anel(x + 100 + r * .7, y - 138, 6 + r * .6, i & 1 ? "#ff9a8a" : "#fff4d0"); V.c.globalAlpha = 1; }
  }
}

// ------------------------------------------------------------------ o que o chefe faz voar
class OndaP { // onda da piscina varrendo o piso. leva: espreguiçadeira de carona
  constructor(x, y, dir, o) { Object.assign(this, { x, y, dir, v: o.v || 2.6, h: o.h || 24, dano: o.dano || 9, leva: o.leva, t: 0, proj: true, largo: true, sempre: true }); }
  passo() { this.t++; this.x += this.dir * this.v; if (this.t % 4 === 0) J.fx(12, this.x + sorte(-8, 8), this.y - this.h * .7, { esc: .7, vida: 14 }); if (this.t % 24 === 1) Som.fx("splash", .1); const j = J.jog; if (!this.foi && this.t > 6 && Math.abs(j.x - this.x) < 13 + j.mw && j.y > this.y - this.h * .72) { this.foi = 1; j.ferir(this.dano, this.x - this.dir * 8, true); } if (!J.trava || this.x > J.trava[1] - 6 || this.x < J.trava[0] || this.t > 400) { this.morto = true; Som.fx("splash", .2); jorra(this.x, this.y - 14, 12, 2.6, RESPINGO_R, { tam: 2, vida: 34 }); } }
  desenhar(c) { // frente quase em pé, crista enrolando com espuma e costas compridas
    const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y) + 1, H = this.h * Math.min(1, this.t / 12); if (x < -60 || x > V.W + 60) return; if (this.leva) spr("obj_piscina", 0, x + this.dir * 2, y - H * .72 + Math.sin(this.t * .2) * 2, this.dir > 0, { giro: Math.sin(this.t * .14) * .25 }); for (let q = -64; q <= 16; q += 2) { const i = q * this.dir, h = Math.round(H * (q > 2 ? Math.max(0, 1 - ((q - 2) / 14) ** 2) ** .5 : Math.exp(-((q / 30) ** 2))) + Math.sin(q * .3 + this.t * .3) * 1.2); if (h < 2) continue; const a = this.dir > 0 ? x + i : x + i - 1; k.fillStyle = "#0c5a74"; k.fillRect(a, y - h, 2, h); k.fillStyle = "#1c7c94"; k.fillRect(a, y - h, 2, Math.min(h, Math.round(h * .6))); k.fillStyle = "#38b4c0"; k.fillRect(a, y - h, 2, Math.min(h, Math.round(h * .3))); k.fillStyle = "#e0fff4"; k.fillRect(a, y - h - 1, 2, q > -12 ? 4 : 1); if (q > 4 && (q + (this.t >> 1)) % 6 < 2) k.fillRect(a, y - Math.round(h * .5), 2, 2); } for (let i = 0; i < 6; i++) { k.fillStyle = i & 1 ? "#ffffff" : "#a8f0ec"; k.fillRect(x + this.dir * (10 + (i * 5 + this.t) % 12), Math.round(y - H * (.5 + (i % 3) * .2) - (this.t * 2 + i * 5) % 8), 2, 2); } }
}
class GotaR { // cuspe de água da piscina
  constructor(x, y, vx, vy, so) { Object.assign(this, { x, y, vx, vy, so, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .16; this.x += this.vx; this.y += this.vy; const j = J.jog; if (!this.so && acertou(this, 6, 10) && j.ferir(6, this.x)) return this.fim(); const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, false, true) : null; if (p != null || this.t > 200) { if (p != null) this.y = p; this.fim(); } }
  fim() { this.morto = true; J.fx(12, this.x, this.y - 2, { esc: .7, vida: 14 }); if (this.t % 2) Som.fx("splash", .3); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), r = this.so ? 2 : 5; for (let i = -r; i <= r; i++) { const w = Math.round(Math.sqrt(r * r - i * i + r)); k.fillStyle = "#0c5a74"; k.fillRect(x - w - 1, y + i, w * 2 + 2, 1); k.fillStyle = i < 0 ? "#74e0e4" : "#38a8b8"; k.fillRect(x - w, y + i, w * 2, 1); } k.fillStyle = "#ffffff"; k.fillRect(x - (r >> 1), y - (r >> 1) - 1, Math.max(1, r >> 1), Math.max(1, r >> 1)); }
}
class BoiaPR { // a boia de flamingo arremessada: quica. Um dardo estoura
  constructor(x, y, vx) { Object.assign(this, { x, y, vx, vy: -3.6, t: 0, g: 0, mw: 18, alt: 32, proj: true, sempre: true, inimigo: false }); }
  levar() { if (this.morto) return false; this.morto = true; Som.fx("estoura"); jorra(this.x, this.y - 14, 16, 3, ["#ff7ac0", "#ffb4dc", "#d83c94"], { tam: 3, vida: 40 }); return true; }
  passo() { this.t++; this.vy += .15; this.x += this.vx; this.y += this.vy; this.g += this.vx * .05; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, false, true) : null; if (p != null) { this.y = p; this.vy = -4.5; Som.fx("mola", .2); } const j = J.jog; if (acertou({ x: this.x, y: this.y - 4 }, 13, 26) && j.ferir(8, this.x, true)) return this.levar(); if (!J.trava || this.x > J.trava[1] - 10 || this.t > 460) this.levar(); }
  desenhar(c) { spr("obj_piscina", 3, this.x - c.x, this.y - c.y - 1, this.vx < 0, { giro: this.g * .7 }); }
}
class BarR { // o bar de palha da piscina. Depois da batida sobra o balcão
  constructor(x, y) { Object.assign(this, { x, y, largo: true, sempre: true, longe: true }); J.mapa.barR = this; } passo() { }
  quebra() { if (this.foi) return; this.foi = 1; Som.fx("quebra"); Som.fx("estrondo"); J.trem(14); Ctl.vibra(240); jorra(this.x, this.y - 80, 40, 4.6, PALHA_R, { tam: 3, vida: 70 }); }
  desenhar(c) { const f = window.ARTE.spr.obj_piscina[2], im = IMT("obj_piscina"), k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y) + 2; if (x < -80 || x > V.W + 80 || !im) return; if (!this.foi) return spr("obj_piscina", 2, x, y); const h = Math.round(f[3] * .4); k.drawImage(im, f[0], f[1] + f[3] - h, f[2], h, x - f[4], y - h, f[2], h); }
}
class ChapeuR { // o teto de palha cai da cabeça dele e vai parar no chão
  constructor(x, y) { Object.assign(this, { x, y, vy: -3.4, g: 0, sempre: true, largo: true }); }
  passo() { if (this.ok) return; this.vy += .16; this.y += this.vy; this.x += .7; this.g += .03; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, true, true) : null; if (p != null) { this.y = p; if (this.vy > 2) { this.vy = -1.8; Som.fx("papel"); jorra(this.x, this.y - 6, 8, 2, PALHA_R, { tam: 2, vida: 34 }); } else { this.ok = 1; this.g = 0; } } }
  desenhar(c) { const f = window.ARTE.spr.obj_piscina[2], im = IMT("obj_piscina"), k = V.c, h = Math.round(f[3] * .46); if (!im) return; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y + 2)); k.rotate(this.ok ? 0 : Math.sin(this.g * 4) * .3); k.drawImage(im, f[0], f[1], f[2], h, -f[4], -h, f[2], h); k.restore(); }
}
class FestaR { // no final elas agradecem com pose de heroína... e aí olham para baixo
  constructor(x, y) { Object.assign(this, { x, y, t: 0, on: 0, X: [0, 0, 0, 0], largo: true, sempre: true }); }
  passo() { if (!this.on) { if (J.solto) { this.on = 1; this.t = -70; this.X = [0, 1, 2, 3].map(i => J.cam.x - 40 - i * 34); this.alvo = lim(J.jog.x - 10, J.cam.x + 90, J.cam.x + V.W - 90); } return; } this.t++; if (this.t < 0) return; const t = this.t; for (let i = 0; i < 4; i++) { const a = this.alvo + (i - 1.5) * 44; if (t < 330) this.X[3 - i] = Math.min(a, this.X[3 - i] + 3.4); else this.X[3 - i] += 3.4; } if (t % 9 === 0 && (t < 100 || t > 330)) Som.fx("passinho"); if (t % 46 === 20 && t > 90) { Som.fx("clique"); this.cl = 9; } if (this.cl > 0) this.cl--; if (t === 250) Som.fx("gritom"); if (t > 520) this.morto = true; }
  desenhar(c) { if (!this.on || this.t < 0) return; const y = this.y - c.y + 2, t = this.t, corre = t < 330 ? 1 : 0; for (let i = 0; i < 4; i++) { const a = this.alvo + (3 - i - 1.5) * 44, anda = t >= 330 || this.X[i] < a - 1; spr("modelb", anda ? 8 + i : 4 + i, this.X[i] - c.x, y - (anda ? Math.round(Math.abs(Math.sin(t * .3 + i)) * 5) : t > 235 ? (t & 2) >> 1 : 0)); } const f = { x: this.alvo, y: this.y }; if (t > 110 && t < 232) falaR(f, c, P("OBRIGADA! VOCÊ SALVOU O ENSAIO!", "THANK YOU! YOU SAVED THE SHOOT!"), 70); else if (t >= 236 && t < 330) falaR(f, c, P("ESPERA... A GENTE ESTÁ DE BOBE E PANTUFA?!", "WAIT... ARE WE IN CURLERS AND SLIPPERS?!"), 70); if (t > 90) { const X = t < 330 ? this.alvo + 130 : this.alvo + 130 + (t - 330) * 2.9; spr("equipe", t < 330 ? 0 : 1, X - c.x, y, t < 330); if (this.cl > 0 && !V.tinta) halo(X - c.x - 16, y - 40, 8 + this.cl * 3, "#ffffff"); } }
}

// ------------------------------------------------------------------ o abelissauro branco: corre reto, escorrega, cai na piscina e acaba de chapéu
FERA.abelb = { mw: 44, alt: 116, res: 1e9, v: 1.35, cor: 4.2, dano: 12, cab: [104, 96], corpo: 128, vida: [64, 88, 94], couro: .72, voz: "abelb", voz2: "abelb2", nome: P("ABELISSAURO BRANCO", "WHITE ABELISAURUS"), q: CHQ };
class AbelR extends Chefao {
  constructor(x, y) { super(x, y, "abelb", { caiu: P("O ABELISSAURO DEITOU NA BEIRA DA PISCINA E ROCOU!", "THE ABELISAURUS LAY DOWN BY THE POOL AND STARTED SNORING!") }); Object.assign(this, { largo: true, calma: 70, margem: 40, pi: 0, vez: 0, lascas: PEDRA_R, avisoCorre: P("ELE CORRE RETO E NÃO SABE FREAR! E O PISO ESTÁ MOLHADO...", "IT CHARGES IN A STRAIGHT LINE AND CANNOT STOP! AND THE FLOOR IS WET...") }); }
  get pr() { return J.mapa.piscR[1] * T; } get pc() { return (J.mapa.piscR[0] + J.mapa.piscR[1]) / 2 * T; } get A0() { return this.pr + 86; } get A1() { return J.trava ? J.trava[1] - 92 : this.x; }
  partes() { const e = this.est; if (/escorr/.test(e)) return [[this.x, this.y, 112, 56]]; if (this.chap) return [[this.x, this.y, 60, 108], [this.x + this.dir * 84, this.y - 44, 52, 90]]; return super.partes(); }
  levar(t, f, d) { if (/entra|pulap|saip/.test(this.est)) return false; if (/escorr|respira|tontoh/.test(this.est)) f *= 1.45; return super.levar(t, f, d); }
  passo() {
    if (this.vd > 0 && this.est !== "espera") muniCai(this); if (this.vd <= 0 && !this.limpou) { this.limpou = 1; J.cena = false; J.foco = null; for (const e of J.ents) if (/^(OndaP|GotaR|BoiaPR|Abalo|CocoV)$/.test(e.constructor.name)) e.morto = true; if (this.chap) J.novo(new ChapeuR(this.x + this.dir * 80, this.y - 120)); } super.passo();
    if (this.vd > 0 && J.trava && !/espera|entra|pulap|saip/.test(this.est)) this.x = this.pi ? lim(this.x, this.pc - 26, this.pc + 20) : lim(this.x, this.A0, this.A1); if (this.pi && this.vd > 0 && this.est !== "saip") { const L = this.x + 420; if (!this.tv) this.tv = J.trava[1]; J.trava[1] = Math.max(L, Math.min(J.trava[1], J.jog.x + 12)); J.foco = { x: Math.max(this.x + V.W / 2 + 24, J.jog.x - V.W / 2 + 26), y: J.mapa.deck * T - 40 }; } if (this.pi && Math.abs(J.jog.x - this.x) < 74 && J.jog.y > this.y - 60 && this.vd > 0) J.jog.ferir(8, this.x, true);
  }
  aoEntrar() { J.aviso(P("ELE NÃO FOI CONVIDADO PARA O ENSAIO!", "NOBODY INVITED THIS ONE TO THE PHOTO SHOOT!")); }
  aoRugir() { const A = this.pr + 40, B = J.trava[1] - 40, x = lim(J.jog.x + (J.jog.x > (A + B) / 2 ? -80 : 80), A, B); J.novo(new Item(x, J.cam.y + 12, 7, { cai: 1 })); J.novo(new Item(lim(x + 40, A, B), J.cam.y + 6, this.furia > 1 ? 1 : 0, { cai: 1 })); }
  escolhe() { return ["cisca", "pisa", "cisca"][this.seq % 3]; }
  e_ruge() { const t = this.t; this.vx = 0; this.grav(); if (t < 40 && t % 7 === 0) J.trem(4); if (t > 56) espera_(this, this.pi ? (this.furia > 1 ? "saip" : "anda") : this.furia > 0 && !this.foi ? "pulap" : "anda"); }
  e_anda(dx, a, v, j) {
    if (this.pi) return this.nada(dx, a, v); if (this.furia > 0 && !this.foi) return espera_(this, "pulap"); if (this.chap) return espera_(this, "cego"); super.e_anda(dx, a, v, j);
  }
  bateDe(dx, a, n) { const j = J.jog, d = dx - this.dir * 24; if (Math.abs(d) < 82 + j.mw && j.y > this.y - 28) return j.ferir(n, this.x + (d > 0 ? -30 : 30), true); }
  e_corre(dx, a, v) { // corre reto; se passar na poça, escorrega de barriga
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(3); Som.fx("passo", .1); } this.bateDe(dx, a, this.f.dano); const f = this.x + this.dir * 20; if (this.t > 12 && J.mapa.pisoM.some(p => f > p[0] * T && f < p[1] * T)) { espera_(this, "escorr"); Som.fx("abelb2"); return; }
    if (this.dir < 0 ? this.x <= this.A0 + 2 : this.x >= this.A1 - 2) { espera_(this, "tonta"); this.t = 30; J.trem(9); Som.fx("caixa"); this.vx = -this.dir; }
  }
  e_escorr(dx, a) { const t = this.t; if (t === 1) { Som.fx("ventor"); J.trem(6); jorra(this.x, this.y - 6, 18, 3.4, RESPINGO_R, { tam: 3, vida: 40 }); if (!this.disse) { this.disse = 1; J.aviso(P("ESCORREGOU! ATIRE AGORA!", "IT SLIPPED! SHOOT NOW!")); } } this.vx = aprox(this.vx, 0, .06); this.grav(); if (Math.abs(this.vx) > .9) { if (t % 3 === 0) J.fx(12, this.x + this.dir * 90, this.y - 3, { vida: 14 }); if (Math.abs(dx - this.dir * 20) < 112 && J.jog.y > this.y - 28) J.jog.ferir(9, this.x, true); } if (t > [142, 126, 112][J.dif]) espera_(this, "volta"); }
  e_pulap() { // corre para a esquerda, escorrega e cai na piscina
    const t = this.t; J.cena = true; J.foco = { x: this.x - 30, y: this.y - 60 }; J.jog.inv = Math.max(J.jog.inv || 0, 50); if (t < 34) { this.vx = 0; this.dir = -1; this.grav(); if (t % 11 === 0) { J.fx(14, this.x + 24, this.y - 2); Som.fx("caixa", .1); } return; } if (t === 34) { Som.fx("abelb"); this.foi = 1; }
    if (!this.voou) { this.vx = -5; this.an += .24; this.grav(); if (this.t % 8 === 0) { J.trem(3); Som.fx("passo", .1); } if (this.x < this.pr + 74) { this.voou = 1; this.vy = -5.2; this.y -= 2; this.chao = false; Som.fx("abelb2"); } return; }
    this.vx = this.x > this.pc ? -4.4 : 0; this.grav(); if (this.chao && this.y > J.mapa.deck * T + 10) { this.pi = 1; this.dir = 1; this.x = this.pc; Som.fx("splash"); Som.fx("estrondo"); J.trem(15); Ctl.vibra(260); jorra(this.x, this.y - 30, 46, 6, RESPINGO_R, { tam: 4, vida: 74 }); for (let i = -4; i < 5; i++) J.fx(13, this.x + i * 20, this.y - 26); J.cena = false; J.foco = null; J.novo(new OndaP(this.pr + 6, J.mapa.deck * T, 1, { h: 24, v: 2.5 })); espera_(this, "respira"); J.aviso(P("CAIU NA PISCINA! PULE AS ONDAS.", "IT FELL IN THE POOL! JUMP OVER THE WAVES.")); }
  }
  nada(dx, a, v) { // dentro d'água: escolhe o próximo golpe
    this.encara(dx, 0); this.vx = 0; this.grav(); if (this.furia > 1) return espera_(this, "saip"); if (this.t > 44 / v) { const L = ["onda", "cospe", "boias", "ondao", "onda", "cospe"], n = L[this.vez++ % L.length]; this.dir = 1; espera_(this, a < 150 && dx > 0 && this.vez % 3 === 0 ? "morde" : n); Som.fx("abelb2", .2); }
  }
  e_onda(dx, a, v) { const t = this.t, E = Math.round(36 / v), O = () => { J.novo(new OndaP(this.pr + 4, J.mapa.deck * T, 1, { h: 24, v: 2.7 * v })); J.trem(8); Som.fx("splash"); for (let i = 0; i < 5; i++) J.fx(13, this.x + sorte(0, 90), this.y - 26); }; this.vx = 0; this.grav(); if (t === E) O(); if (J.dif && t === E + 48) O(); if (t > E + (J.dif ? 84 : 50)) espera_(this, "respira"); }
  e_ondao(dx, a, v) { const t = this.t, E = Math.round(66 / v); this.vx = 0; this.grav(); if (t === 4) J.aviso(P("ONDA GRANDE! SUBA EM ALGUMA COISA!", "BIG WAVE! CLIMB ONTO SOMETHING!")); if (t === E) { J.novo(new OndaP(this.pr + 4, J.mapa.deck * T, 1, { h: 40, v: 2.3 * v, dano: 12, leva: 1 })); J.trem(13); Som.fx("splash"); Som.fx("estrondo"); jorra(this.x + 60, this.y - 34, 30, 5, RESPINGO_R, { tam: 4, vida: 60 }); } if (t > E + 60) espera_(this, "respira"); }
  e_cospe(dx, a, v) { const t = this.t, n = 4 + J.dif; this.vx = 0; this.grav(); if (t === 6) Som.fx("bolha"); if (t >= 30 && (t - 30) % 13 === 0 && (t - 30) / 13 < n) { const i = (t - 30) / 13, X = this.x + 104, Y = this.y - 118, q = J.jog.x + [0, 70, -64, 26, -30, 90][i], tt = 62; J.novo(new GotaR(X, Y, (q - X) / tt, (J.mapa.deck * T - Y) / tt - .08 * tt)); Som.fx("lanca", .1); } if (t > 30 + n * 13 + 24) espera_(this, "respira"); }
  e_boias(dx, a, v) { const t = this.t; this.vx = 0; this.grav(); if (t === 26 || (J.dif && t === 66)) { J.novo(new BoiaPR(this.pr - 10, J.mapa.deck * T - 40, (t === 26 ? 2.1 : 2.8) * v)); Som.fx("lanca"); if (!this.disse3) { this.disse3 = 1; J.aviso(P("FLAMINGO VOADOR! UM DARDO ESTOURA A BOIA.", "FLYING FLAMINGO! A DART WILL POP IT.")); } } if (t > 100) espera_(this, "respira"); }
  e_respira() { this.vx = 0; this.grav(); if (this.t > [84, 70, 60][J.dif]) espera_(this, "anda"); }
  e_saip() { // sai, se sacode e enfia a cabeça no telhado do bar
    const t = this.t, b = J.mapa.barR; J.cena = true; J.foco = { x: this.x + 30, y: J.mapa.deck * T - 70 }; J.jog.inv = Math.max(J.jog.inv || 0, 50); this.dir = 1; if (this.tv) { J.trava[1] = this.tv; this.tv = 0; } if (t === 1) this.f2 = 0; if (this.f2 === 0) { this.vx = 0; this.grav(); if (t > 24 && t < 70 && t % 3 === 0) J.novo(new GotaR(this.x + sorte(-60, 90), this.y - sorte(60, 110), sorte(-3, 3), -3 - Math.random() * 2, 1)); if (t > 82) { this.f2 = 1; this.vy = -7.6; this.y -= 2; this.chao = false; Som.fx("abelb"); } return; }
    if (this.f2 === 1) { this.vx = this.x < this.pr + 60 ? 4 : 1; this.grav(); if (this.chao && this.x > this.pr + 20) { this.f2 = 2; this.pi = 0; J.trem(8); Som.fx("passo"); } return; } if (this.f2 === 2) { this.vx = 4.8; this.an += .22; this.grav(); if (t % 9 === 0) { J.trem(3); Som.fx("passo", .1); } if (this.x > b.x - 74) { b.quebra(); this.chap = 1; this.f2 = 3; this.t = 200; this.vx = 0; } return; }
    this.vx = 0; this.grav(); if (this.t > 262) { J.cena = false; J.foco = null; this.vez = 0; this.dir = -1; espera_(this, "cego"); J.aviso(P("ELE VIROU UM GUARDA-SOL! CORRE SEM ENXERGAR: FIQUE NO ALTO!", "IT TURNED INTO A PARASOL! IT RUNS BLIND: STAY UP HIGH!")); }
  }
  e_cego(dx, a, v) { const t = this.t; if (t < 34 / v) { this.vx = 0; this.grav(); if (t === 2) this.dir = this.x > (this.A0 + this.A1) / 2 ? -1 : 1; if (t % 10 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); Som.fx("caixa", .2); } return; } this.vx = this.dir * 3.9 * v; this.an += .22; this.grav(); if (t % 9 === 0) { J.trem(3); Som.fx("passo", .1); jorra(this.x + this.dir * 84, this.y - 104, 2, 1.4, PALHA_R, { tam: 2, vida: 40 }); } this.bateDe(dx, a, this.f.dano); if (this.dir < 0 ? this.x <= this.A0 + 3 : this.x >= this.A1 - 3) { this.vez++; J.trem(11); Som.fx("caixa"); Som.fx("quebra", .2); jorra(this.x + this.dir * 100, this.y - 100, 14, 3, PALHA_R, { tam: 3, vida: 46 }); for (let i = 0; i < 1 + J.dif; i++) J.novo(new CocoV(this.x + this.dir * 70, this.y - 126, -this.dir * (1.3 + i * 1.1), -3 - i * .4)); if (this.vez >= (J.dif > 1 ? 3 : 2)) { this.vez = 0; espera_(this, "tontoh"); } else { this.dir *= -1; this.t = Math.round(14 / v); } } }
  e_tontoh() { this.vx = 0; this.grav(); if (this.t === 4 && !this.disse4) { this.disse4 = 1; J.aviso(P("TONTO DE TANTO BATER NA PAREDE. É AGORA!", "DIZZY FROM HITTING THE WALLS. NOW!")); } if (this.t > [150, 132, 116][J.dif]) espera_(this, "cego"); }
  quadro() {
    const e = this.est, t = this.t; if (this.vd <= 0) return t < 30 ? 18 : 19; if (this.chap) return 20; if (e === "escorr") return 21; if (e === "pulap") return t < 34 ? 10 : this.voou ? 21 : Math.floor(this.an * 1.5) & 7; if (e === "saip") return this.f2 === 0 ? (t > 20 ? 23 : 22) : this.f2 === 1 ? 11 : Math.floor(this.an * 1.5) & 7; if (this.pi) { if (this.dor > 0 && /respira|anda/.test(e)) return 16; if (e === "respira" || e === "anda") return 22; if (e === "tonta") return 17; if (e === "ruge") return 9; const E = (e === "ondao" ? 66 : 36) / vel_(); if (/onda/.test(e)) return t < E ? 13 : t < E + 24 ? 14 : J.dif && e === "onda" && t < E + 47 ? 13 : 14; if (e === "cospe") return t < 24 ? 10 : 9; if (e === "boias") return t % 40 < 20 ? 10 : 15; } return super.quadro();
  }
  desenhar(c) {
    if (this.est === "espera") return; const o = {}; if (this.pisca & 1) o.tinta = "#ffffff"; const e = this.est, x = this.x - c.x, y = this.y - c.y + 3; let b = 0; if (this.chap && this.vd > 0) { b = e === "cego" && Math.abs(this.vx) > .3 ? Math.round(Math.abs(Math.sin(this.an * 1.6)) * 7) : Math.round(Math.sin(this.t * .12)); o.giro = e === "cego" ? Math.sin(this.an * 1.6) * .05 : Math.sin(this.t * .09) * .05; } spr("abelb", this.quadro(), x, y - b, this.dir < 0, o); if (/^tonta$|tontoh|escorr/.test(e) && !V.tinta && (e !== "escorr" || this.t > 50)) spr("fx", 5, x + this.dir * 96, y - (e === "escorr" ? 86 : 150) + Math.sin(this.t * .2) * 2, (J.t >> 3) & 1, { esc: .8 }); if (e === "ondao" && !V.tinta && J.t & 4) txt("!", x + 40, y - 160, "verm", 1, "c");
  }
}
class PisoMR { // poça brilhante no piso: é onde ele escorrega
  constructor(x, y, o) { Object.assign(this, { x, y, w: o.w * T, largo: true, longe: true }); } passo() { }
  desenhar(c) { const k = V.c, x = Math.round(this.x - this.w / 2 - c.x), y = Math.round(this.y - c.y); if (x > V.W + 8 || x + this.w < -8) return; k.globalAlpha = .75; for (let i = 0; i < 5; i++) { const d = [6, 2, 0, 3, 10][i]; k.fillStyle = ["#e0fff4", "#74d8dc", "#38a8b8", "#2c8ca4", "#1c6c88"][i]; k.fillRect(x + d, y + i - 1, this.w - d * 2, 1); } k.globalAlpha = 1; k.fillStyle = "#ffffff"; const s = (J.t >> 2) % (this.w - 24); k.fillRect(x + 10 + s, y, 6, 1); k.fillStyle = "#5a4a0c"; k.fillRect(x + this.w - 3, y - 17, 11, 18); k.fillStyle = "#ffd84c"; k.fillRect(x + this.w - 2, y - 16, 9, 16); k.fillStyle = "#1c1c24"; k.fillRect(x + this.w + 2, y - 13, 2, 6); k.fillRect(x + this.w + 2, y - 5, 2, 2); }
}

Object.assign(CRIAR, {
  colunar: e => new ColunaR(e.X, e.Y), trelir: e => new TreliR(e.X, e.Y, e), ventor: e => new VentoR(e.X, e.Y), vidror: e => new VidroR(e.X, e.Y, e), boiar: e => new BoiaR(e.X, e.Y, e), guardar: e => new GuardaR(e.X, e.Y), sorveter: e => new SorveteR(e.X, e.Y), modelar: e => new ModelaR(e.X, e.Y, e), fotor: e => new FotoR(e.X, e.Y, e), genter: e => new GenteR(e.X, e.Y, e), corir: e => jaPassou(e, () => new CoriR(e.X, e.Y, e)) || new CoriR(e.x1 * T, e.Y, e), barr: e => new BarR(e.X, e.Y), festar: e => new FestaR(e.X, e.Y), pisomr: e => new PisoMR(e.X, e.Y, e),
  ensaior: e => jaPassou(e, () => new EnsaioR(e.X, e.Y)) || new Nada_(), sustor: e => jaPassou(e, () => new SustoR(e.X, e.Y)) || new Nada_(),
  invador: e => jaPassou(e, () => new Chama(e.X, () => { // o vidro do saguão explode e eles entram
    const c = J.cam, y = e.Y; Som.fx("vidro"); Som.fx("quebra"); Som.fx("vesp"); J.trem(14); Ctl.vibra(260); J.clarao(10, "#ffffff"); for (let i = 0; i < 40; i++) J.fx(0, c.x + sorte(120, V.W), c.y + sorte(0, 90), { cor: escolha(VIDRO_H), tam: 1 + (Math.random() * 4 | 0), vx: sorte(-3, 2), vy: sorte(-1, 3), g: .16, vida: 80 }); for (const [d, k] of [[150, 1], [190, 1], [230, 0]]) { const q = J.novo(k ? new CompyE(e.X + d, y - 110, {}) : new Vesp(e.X + d, y - 120, { dir: -1 })); q.chao = false; q.vx = -1; q.viu = true; } J.aviso(P("O VIDRO DO SAGUÃO! ELES ENTRARAM NO HOTEL!", "THE LOBBY GLASS! THEY ARE IN THE HOTEL!")); return new Nada_(); })) || new Nada_()
});

Object.assign(CONSTRUIR, {
  resort() {
    VentoR.disse = VidroR.disse = 0; const W = 418, H = 60, Q = 40, L = [346, 396], m = new Mapa(W, H, "resort"); m.deck = Q; m.ini = [6, Q]; m.fim = [405, Q]; m.cor = AGUA_RESORT; m.cacos = PEDRA_R; m.quebra = "vila"; m.semPeixe = true; m.piscR = [346, 358]; m.pisoM = [[362, 366], [381, 386]];
    const dy = Q * T; m.trechos = [{ x0: 0, x1: 92, terra: "resort", cen: "saguaor", dy }, { x0: 92, x1: 184, terra: "resort", cen: "estudior", dy }, { x0: 184, x1: 284, terra: "resort", cen: "spar", dy }, { x0: 284, x1: W, terra: "deck", cen: "piscinar", dy }];
    m.metas = [[20, Q], [40, Q], [56, Q], [70, Q], [88, Q], [108, Q], [128, Q], [148, Q], [172, Q], [186, Q], [206, Q], [272, Q], [290, Q], [304, Q], [322, Q], [342, Q], [402, Q, "arena"]];
    m.terreno([[0, Q], [58, Q]]).terreno([[64, Q], [132, Q]]).terreno([[142, Q], [306, Q]]).terreno([[318, Q], [331, Q]]).terreno([[339, Q], [346, Q]]).terreno([[346, Q + 2], [358, Q + 2]]).terreno([[358, Q], [W, Q]]);
    m.agua(58, 63, Q + 1).agua(132, 141, Q + 1).agua(306, 317, Q + 1).agua(331, 338, Q + 1); m.vau(346, 357, Q, 2);
    const de = f => (n, x, y, q) => m.obj(n, x, y == null ? Q + .15 : y, Object.assign({ f }, q)), re = de("resort"), es = de("estudio"), pi = de("piscina"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y == null ? Q : y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, diga = (x, a, b, r) => e("aviso", x, Q, { raio: r || 40, txt: P(a, b) }), tre = (x, y, n) => { nada(x, y, n); e("trelir", x, y, { w: n }); };
    const sofa = x => { re(1, x); nada(x, Q - 2, 5); }, mesa = x => { re(4, x); nada(x, Q - 2, 4); }, maca = x => { re(5, x); nada(x, Q - 2, 4); }, caixa = x => { es(6, x, Q + .1); nada(x, Q - 2, 2); }, espre = (x, v) => pi(0, x, Q + .1, { vira: v });
    for (const x of [92, 184, 284]) e("colunar", x);

    // 1. o saguão e o ensaio
    diga(9, "UM RESORT DE LUXO NO MEIO DA FLORESTA. HOJE TEM ENSAIO DE FOTOS. QUE DIA TRANQUILO!", "A LUXURY RESORT DEEP IN THE FOREST. TODAY THERE IS A PHOTO SHOOT. WHAT A PEACEFUL DAY!"); re(0, 13); re(2, 18); sofa(22.5); es(1, 26.6, Q + .1); e("ensaior", 34); es(2, 44, Q + .1); re(2, 47); it([[22.5, Q - 2, 0]]); e("genter", 16.6, Q, { q: 7, f: 7, dir: 1, item: 9, r: 4, fala: P("COM LICENÇA! SUCO DE CUPUAÇU!", "EXCUSE ME! CUPUAÇU JUICE!") });
    e("invador", 45); mesa(53); it([[53, Q - 2, 7], [61, Q - 3, 11]]); e("quebra", 61, Q, { w: 2 }); e("micrap", 60, Q - 7); e("compye", 66, Q); e("compye", 67.6, Q); re(2, 65); e("carroh", 70, Q, { x1: 87 }); e("compye", 76, Q); e("compye", 78, Q); e("vesp", 82, Q, { dir: -1 }); it([[77, Q - 2.6, 11], [83, Q - 2.6, 0]]); e("genter", 73, Q, { q: 6, fala: P("A RECEPÇÃO ESTÁ/FECHADA. MUITO FECHADA.", "THE FRONT DESK IS/CLOSED. VERY CLOSED.") });

    // 2. o estúdio: as modelos se esconderam no meio da troca de roupa
    e("posto", 94.4); it([[95.6, Q, 0]]); diga(97, "O ESTÚDIO! AS MODELOS ESTÃO ESCONDIDAS. QUEM CHEGA PERTO GANHA AJUDA.", "THE STUDIO! THE MODELS ARE HIDING. GET CLOSE AND THEY WILL HELP."); es(3, 98.4); e("genter", 101, Q, { q: 3, f: 4, dir: 1, r: 4, fala: P("MINHA PALETA NOVA!", "MY BRAND NEW PALETTE!") }); es(4, 104.4); e("modelar", 106, Q, { i: 0 }); es(1, 109, Q + .1); e("compye", 111, Q); e("compye", 112.4, Q); e("vesp", 114.6, Q, { dir: -1 });
    caixa(117.4); tre(122, Q - 5, 9); e("ventor", 115.6); it([[119.4, Q - 5, 1], [121.6, Q - 5, 16], [124.6, Q - 5, 11]]); e("micrap", 123, Q - 10); es(0, 120.6, Q + .1); es(5, 123, Q + .1); e("modelar", 126, Q, { i: 1 }); es(7, 127.6, Q + .1); e("ypu", 130, Q, { dir: -1 });
    diga(130, "A CACHOEIRA É DE MENTIRA, MAS A ÁGUA É FUNDA DE VERDADE!", "THE WATERFALL IS FAKE, BUT THE WATER IS REALLY DEEP!", 26); for (const x of [134.4, 137.2, 140]) e("quebra", x, Q, { w: 2 }); it([[134.4, Q - 2.6, 11], [137.2, Q - 2.6, 0]]); e("micrap", 138, Q - 8); es(2, 143.6, Q + .1); e("fotor", 146.4, Q, { k: "pe", dir: 1, fala: P("ISSO! MOSTRA OS DENTES! LINDO!", "YES! SHOW ME THOSE TEETH! GORGEOUS!") }); e("compye", 152, Q); e("compye", 153.4, Q); e("vesp", 156, Q, { dir: -1 });
    es(4, 148.6); e("modelar", 150, Q, { i: 2 }); caixa(158); tre(161, Q - 4, 7); it([[159, Q - 4, 0], [163, Q - 4, 7]]); es(3, 162.6); e("modelar", 164.4, Q, { i: 3 }); caixa(168); caixa(170.2); e("arizo", 172, Q, { espia: 7 }); es(4, 173.6); it([[178, Q, 0], [176, Q, 11]]); e("genter", 177, Q, { q: 5, f: 5, dir: 1, r: 3, fala: P("ESSA LÂMPADA CUSTOU CARO!", "THIS LAMP WAS EXPENSIVE!") });

    // 3. o spa e a carona
    e("posto", 187); it([[188.4, Q, 7]]); diga(189, "O SPA. MÚSICA CALMA, VAPOR E UM HÓSPEDE DE NOVE METROS.", "THE SPA. SOFT MUSIC, STEAM AND A NINE-METER GUEST."); maca(192); e("vapor", 196, Q, { per: 170, h: 4 }); re(6, 199); e("compye", 199, Q); e("vapor", 202, Q, { per: 170, h: 4, fase: 85 }); it([[192, Q - 2, 0], [199, Q - 3.4, 11]]); re(2, 204);
    maca(209); it([[209, Q - 2, 16]]); e("corir", 215, Q, { x1: 270 }); for (const x of [231, 248, 264]) e("vidror", x + .5, Q); for (const x of [223.6, 225, 226.6, 240, 241.6]) e("compye", x, Q); e("vesp", 237, Q, { dir: -1 }); e("ypu", 244, Q, { dir: -1 }); e("vesp", 254, Q, { dir: -1 }); e("ypu", 258, Q, { dir: -1 }); for (const x of [222, 240, 256]) e("micrap", x, Q - 11); it([[222, Q - 8.4, 11], [226, Q - 8.4, 11], [237, Q - 8.4, 0], [243, Q - 8.4, 17], [254, Q - 8.4, 11], [259, Q - 8.4, 1]]); re(6, 236); re(2, 251); re(7, 246);
    e("fotor", 257, Q, { k: "deita", dir: -1, fala: P("FICA ASSIM! NÃO SE MEXE!", "HOLD IT RIGHT THERE!") }); e("posto", 277); it([[278.4, Q, 0]]); re(7, 281);

    // 4. a piscina no pôr do sol
    e("sustor", 287, Q); e("sorveter", 293); espre(297.4); espre(301, 1); e("guardar", 303.4); pi(6, 298.6, Q + .4); nada(298.6, Q - 2, 7); it([[298.6, Q - 2, 0], [303.4, Q - 8, 1], [301, Q - 8.6, 11]]); e("vesp", 304, Q, { dir: -1 });
    for (const x of [308.4, 312, 315.6]) e("boiar", x, Q); e("micrap", 311, Q - 8); it([[308.4, Q - 2.4, 11], [315.6, Q - 2.4, 17]]); e("ypu", 324, Q, { dir: -1 }); e("compye", 327, Q); e("compye", 328, Q); pi(5, 321, Q + .1); nada(321, Q - 3, 2); it([[321, Q - 3, 7]]); espre(326); for (const x of [333, 336.6]) e("boiar", x, Q); e("micrap", 335, Q - 8); it([[334.8, Q - 3, 0]]);
    e("posto", 340.4); it([[341.8, Q, 7], [343, Q, 0], [344.2, Q, 1]]); diga(341, "A PISCINA DE BORDA INFINITA. DÁ PÉ! ATRAVESSE.", "THE INFINITY POOL. IT IS SHALLOW! WADE ACROSS.");

    // 5. a beira da piscina
    pi(6, 371, Q + .4); nada(371, Q - 2, 7); pi(5, 377.4, Q + .1); nada(377.4, Q - 3, 2); espre(360.2); espre(388, 1); e("pisomr", 364, Q, { w: 4 }); e("pisomr", 383.5, Q, { w: 5 }); e("barr", 392); it([[371, Q - 2, 0], [377.4, Q - 3, 1]]); e("festar", 380); e("fotor", 400, Q, { k: "deita", dir: -1 });
    e("arena", L[0], Q, { x0: L[0], x1: L[1], aberta: 1, dentro: 214, musica: "chefeabel", chefe: (x, y) => new AbelR(x, y) }); e("saida", 405, Q, { trava: 1, invis: 1 }); re(2, 403);
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
