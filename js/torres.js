// Jurassic Finds 3, fase 9: o Hotel da Cachoeira. Atrás da água > saguão > torre da esquerda > ponte inteira > quartos da torre da direita > ponte rachada > poço do elevador > ponte caída > cassino, aquário e Macaco-Lagarto
"use strict";
Object.assign(CAPA, { 20: { arma: 48, fim: 40, espera: 110, ve: 185 }, 21: { arma: 40, fim: 34, espera: 150, ve: 180 } }); MULHER[21] = 1;
const VIDRO_T = ["#8fe8e0", "#3c9c9c", "#e0fffc", "#206068"], OURO_T = ["#ffd04c", "#b87818", "#fff0a8", "#7c1c2c"], AGUA_T = ["#e0fffc", "#a8e8f0", "#ffffff", "#68b8cc"];

// ------------------------------------------------------------------ o que os hóspedes e o macaco jogam
class MalaTo { // mala de rodinhas empurrada pelo corredor: pule
  constructor(x, y, d) { Object.assign(this, { x, y, d, v: 3.3 * Math.sqrt(vel_()), t: 0, proj: true }); Som.fx("trilho", .4); }
  passo() { this.t++; const m = J.mapa; if (!this.abriu) { this.x += this.d * this.v; const p = m.piso(this.x, this.y - 10, this.y + 14, true, true); if (p == null) { this.vy = (this.vy || 0) + .28; this.y += this.vy; } else { this.y = p; this.vy = 0; } if (this.t % 7 === 0) J.fx(14, this.x - this.d * 14, this.y - 2, { esc: .6 }); if (acertou(this, 13, 26) && J.jog.ferir(8, this.x, true) || m.cheio(this.x + this.d * 16, this.y - 12) || this.t > 120) { this.abriu = this.t; Som.fx("caixa"); jorra(this.x, this.y - 18, 12, 2.6, ["#4c7cd8", "#d84c58", "#f0f0e0", "#ffd04c"], { tam: 3, vida: 46 }); } } else if (this.t > this.abriu + 90) this.morto = true; if (this.y > m.h * T) this.morto = true; }
  desenhar(c) { if (this.abriu && this.t > this.abriu + 60 && this.t & 2) return; spr("coishp", this.abriu ? 1 : 0, this.x - c.x, this.y - c.y + 2 - (this.abriu ? 0 : this.t >> 2 & 1), this.d < 0); }
}
class CartaTo { // carta que faz curva no ar
  constructor(x, y, d, i) { Object.assign(this, { x, y, y0: y, d, i, t: 0, proj: true }); }
  passo() { this.t++; this.x += this.d * 2.7 * Math.sqrt(vel_()); this.y = this.y0 + Math.sin(this.t * .07 + this.i * 3.14) * 15; if (acertou(this, 5, 6) && J.jog.ferir(5, this.x)) this.morto = true; if (J.mapa.cheio(this.x, this.y) || this.t > 110) { this.morto = true; J.fx(0, this.x, this.y, { cor: "#f4e8c8", tam: 3, vy: -1, g: .1, vida: 20 }); } }
  desenhar(c) { spr("coish", 2, this.x - c.x, this.y - c.y + 7, false, { giro: this.t * .5 }); }
}
class FichaTo { // ficha do salão de jogos: sobe, cai e quica uma vez
  constructor(x, y, vx, vy, o) { Object.assign(this, { x, y, vx, vy, t: 0, dano: (o && o.dano) || 4, proj: true, colher: o && o.colher }); }
  passo() { this.t++; this.vy += .15; this.x += this.vx; this.y += this.vy; if (acertou(this, 5, 8) && J.jog.ferir(this.dano, this.x)) { this.morto = true; return; } const m = J.mapa; if (this.vy > 0 && m.piso(this.x, this.y - this.vy - 1, this.y + 4, true, true) != null) { if (this.quicou) { this.morto = true; J.fx(2, this.x, this.y - 2, { vida: 5 }); return; } this.quicou = 1; this.vy = -1.9; this.vx *= .6; Som.fx("clique", .2); } if (m.cheio(this.x, this.y - 6) && this.t > 6 || this.t > 200) this.morto = true; }
  desenhar(c) { const g = this.t >> 2 & 3; spr("coish", g === 1 || g === 3 ? 4 : 3, this.x - c.x, this.y - c.y + 7, g === 2, { giro: this.t * .12 }); }
}
class RoletaTo { // roda inteira, rolando pelo salão
  constructor(x, y, d) { Object.assign(this, { x, y, d, t: 0, vy: -2, v: 2.7 * Math.sqrt(vel_()), proj: true }); Som.fx("rola"); }
  passo() { this.t++; const m = J.mapa, p = m.piso(this.x, this.y - 12, this.y + 8 + Math.max(0, this.vy), true, true); this.vy += .28; this.y += this.vy; if (p != null && this.y >= p) { if (this.vy > 2.4) { Som.fx("caixa", .3); this.vy *= -.35; } else this.vy = 0; this.y = p; this.x += this.d * this.v; } else this.x += this.d * this.v * .7; if (acertou(this, 13, 34) && J.jog.ferir(8, this.x, true)) this.d = Math.sign(this.x - J.jog.x) || this.d; if (this.t % 26 === 0) Som.fx("rola", .2); const [a, b] = J.trava || [this.x - 300, this.x + 300]; if (this.x < a + 8 || this.x > b - 8 || this.t > 230 || m.cheio(this.x + this.d * 18, this.y - 20)) { this.morto = true; Som.fx("quebra", .4); jorra(this.x, this.y - 18, 14, 2.8, ["#8c3c1c", "#d82c2c", "#181414", "#ffd04c"], { tam: 3, vida: 40 }); } }
  desenhar(c) { spr("coish", 5, this.x - c.x, this.y - c.y + 2, false, { giro: this.d * this.t * .16 }); }
}
class MaqTo { // a máquina de moedas inteira, em arco, caindo na marca
  constructor(x, y, X, Y) { const n = 52; Object.assign(this, { x, y, X, Y, n, t: 0, vx: (X - x) / n, vy: (Y - y) / n - .22 * n / 2, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .22; this.x += this.vx; this.y += this.vy; if (this.t > 10 && acertou(this, 17, 50)) J.jog.ferir(12, this.x, true); if (this.t >= this.n) { this.morto = true; J.trem(12); Ctl.vibra(120); Som.fx("estrondo"); Som.fx("quebra"); jorra(this.x, this.Y - 20, 30, 4, OURO_T, { tam: 3, vida: 60 }); for (const d of [-1, 1]) J.novo(new FichaTo(this.x + d * 10, this.Y - 24, d * 1.5, -3.4)); } }
  desenhar(c) { if (!V.tinta && J.t & 4) { V.c.fillStyle = "#ff5a34"; for (const d of [-20, -8, 4, 16]) V.c.fillRect(Math.round(this.X - c.x) + d, Math.round(this.Y - c.y) - 2, 8, 2); } spr("obj_cassin", 0, this.x - c.x, this.y - c.y + 2, false, { giro: this.t * .12 * Math.sign(this.vx || 1) }); }
}

// ------------------------------------------------------------------ os mercenários hospedados: o do roupão empurra a mala, a de bordô lança cartas
class RoupaoTo extends Capan { constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 20 })); } solta() { J.novo(new MalaTo(this.x + this.dir * 28, this.y, this.dir)); } }
class CrupieTo extends Capan { constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 21 })); } solta() { Som.fx("lanca", .5); J.novo(new CartaTo(this.x + this.dir * 22, this.y - 38, this.dir, 0)); if (J.dif && this.par) J.novo(new CartaTo(this.x + this.dir * 14, this.y - 20, this.dir, 1)); this.par = !this.par; } }

// ------------------------------------------------------------------ macaquinho-lagarto: fica pendurado pela cauda e atira o que tiver na mão
class MacaqTo extends Bicho {
  constructor(x, y, o) { super(x, o && o.teto ? y + 44 : y, 10, 30, [.8, 1.2, 1.7][J.dif]); Object.assign(this, { teto: o && o.teto ? 1 : 0, yt: y, folga: 40 + (x % 60 | 0), casa: x, dir: (o && o.dir) || -1, largo: true, est: "calmo", cai: o && o.cai }); }
  partes() { return this.teto ? [[this.x, this.yt + 43, 17, 42]] : [[this.x, this.y, 17, 34]]; }
  grav() { if (this.teto) { this.vx = this.vy = 0; return; } super.grav(); }
  solta() { this.teto = 0; this.y = this.yt + 44; this.vy = 0; this.chao = false; }
  levar(t, f, d) { const ok = super.levar(t, f, d); if (ok) Som.fx("macaq", .5); if (ok && this.teto) { this.solta(); if (!this.fora) espera_(this, "foge"); } return ok; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est, perto = a < 190 && Math.abs(j.y - this.y) < 100 && j.est !== "morto" && !J.calmos; if (this.folga > 0) this.folga--;
    if (e === "mira") { this.vx = 0; if (this.t < 16) this.dir = Math.sign(dx) || this.dir; this.grav(); if (this.t > 34 / v) { const n = 38, x = this.x + this.dir * 12, y = this.teto ? this.yt + 32 : this.y - 26; J.novo(new FichaTo(x, y, lim((j.x - x) / n, -3.2, 3.2), (j.y - 20 - y) / n - .15 * n / 2)); Som.fx("lanca", .4); espera_(this, "joga"); } return; }
    if (e === "joga") { this.vx = 0; this.grav(); if (this.t > 20) { espera_(this, this.t % 3 ? "ri" : "calmo"); this.folga = [150, 112, 88][J.dif]; } return; }
    if (e === "ri") { this.vx = 0; this.grav(); if (this.t > 40) espera_(this, "calmo"); return; }
    if (e === "foge") { if (this.t === 1) this.dir = -Math.sign(dx) || 1; this.vx = this.chao && (this.beira(this.dir) || this.parede) ? 0 : this.dir * 2.3; this.grav(); this.an += .3; if (this.t > 46) { espera_(this, "calmo"); this.dir = Math.sign(dx) || 1; } return; }
    if (perto && this.folga <= 0 && (this.teto || a > 34)) { espera_(this, "mira"); if (Math.random() < .5) Som.fx("macaq", .4); if (!MacaqTo.disse) { MacaqTo.disse = 1; J.aviso(P("MACACOS-LAGARTO! ELES JOGAM O QUE TIVER NA MÃO.", "LIZARD MONKEYS! THEY THROW WHATEVER THEY CAN GRAB.")); } return; }
    this.vx = 0; if (!this.teto && perto && a < 40 && this.chao) return espera_(this, "foge"); if (perto) this.encara(dx, 8); this.grav();
  }
  desenhar(c) { const e = this.est, tn = this.pisca & 1 && this.pisca > 0 ? "#ffffff" : undefined; if (this.teto) return spr("macaq", e === "mira" ? 6 : e === "joga" ? 7 : 5, this.x - c.x, this.yt - c.y - 2, this.dir < 0, { topo: true, tinta: tn, giro: Math.sin(this.t * .05 + this.casa) * .08 }); this.ponto("macaq", this.dorme > 0 ? 14 : this.tonto > 0 ? 13 : !this.chao ? 8 : e === "mira" ? 11 : e === "joga" ? 9 : e === "ri" ? 10 : e === "foge" ? Math.floor(this.an * 2) & 3 : this.t % 220 > 150 ? 4 : 11, { x: c.x, y: c.y - 2 }); }
}

// ------------------------------------------------------------------ o lustre: balança, treme e cai. Quem estiver embaixo sofre, bicho ou gente
class LustreTo {
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, o: o || {}, est: "pende", t: x * 3 % 200 | 0, vy: 0, hp: 9, largo: true, sempre: true, corr: (o && o.corr) || 10 }); }
  get baixo() { return this.y + 83; }
  partes() { return this.est === "pende" && !this.o.chefe ? [[this.x, this.y + 80, 40, 52]] : []; }
  levar(t) { if (this.est !== "pende" || this.o.chefe || !/dardo|bomba|missil|raio|choque/.test(t)) return false; espera_(this, "cai"); Som.fx("corrente"); return true; }
  derruba() { espera_(this, "cai"); Som.fx("corrente"); Som.fx("vidro"); }
  passo() {
    this.t++; const j = J.jog, e = this.est;
    if (e === "pende") { if (!this.o.chefe && Math.abs(j.x - this.x) < 30 && j.y > this.y + 60 && j.y - this.y < 190 && j.est !== "morto" && !J.calmos) { espera_(this, "treme"); Som.fx("corrente"); if (!LustreTo.disse) { LustreTo.disse = 1; J.aviso(P("O LUSTRE ESTÁ SOLTO! CORRA, OU ATIRE NELE ANTES.", "THAT CHANDELIER IS LOOSE! RUN, OR SHOOT IT FIRST.")); } } return; }
    if (e === "treme") { if (this.t % 5 === 0) J.fx(0, this.x + sorte(-34, 34), this.baixo - 20, { cor: escolha(OURO_T), tam: 2, vy: 1, g: .1, vida: 26 }); if (this.t > 34 / vel_()) { espera_(this, "cai"); Som.fx("vidro", .4); } return; }
    if (e === "cai") { this.vy = Math.min(8, this.vy + .32); this.y += this.vy; if (Math.abs(j.x - this.x) < 34 + j.mw && this.baixo > j.y - j.alt && this.baixo - 60 < j.y && !this.pegou && !this.com && j.ferir(12, this.x, true)) this.pegou = 1; const p = J.mapa.piso(this.x, this.baixo - this.vy - 2, this.baixo + 2, false, true); if (p != null || this.baixo > (this.o.chao || 1e9) || this.t > 200) { this.chao = p == null ? this.o.chao || this.baixo : p; espera_(this, "caco"); J.trem(9); Ctl.vibra(80); Som.fx("vidro"); Som.fx("quebra"); jorra(this.x, this.chao - 10, 34, 4, VIDRO_T.concat(OURO_T), { tam: 3, vida: 54 }); if (!this.com) J.golpe(this.x, this.chao, 42, 40, "bomba", 3, 0); } return; }
    if (this.o.chefe && this.t > [520, 620, 740][J.dif]) { espera_(this, "desce"); this.vy = 0; this.y = this.y0 - 130; this.hp = 9; this.com = 0; this.pegou = 0; } if (e === "desce") { this.y = aprox(this.y, this.y0, 1.6); if (this.y === this.y0) { this.est = "pende"; Som.fx("corrente", .3); } }
  }
  desenhar(c) {
    const x = this.x - c.x, e = this.est, k = V.c; if (x < -70 || x > V.W + 70) return; if (e === "caco") { if (this.o.chefe && this.t > 480 && this.t & 2) return; return spr("coishp", 9, x, this.chao - c.y + 4); }
    const y = Math.round(this.y - c.y), tr = e === "treme" ? (this.t & 2 ? 1 : -1) : 0, g = e === "pende" ? Math.sin(this.t * .02 + this.x) * .025 : 0; if (e !== "cai") for (let i = 1; i < this.corr; i++) { k.fillStyle = i & 1 ? "#d8a838" : "#6c4c14"; k.fillRect(Math.round(x) - 1 + tr, y - i * 5, 2, 4); } if (!V.tinta && e !== "cai") halo(x, y + 60, 54 + Math.sin(this.t * .06) * 3, "#8c5c20"); spr("coishp", 8, x + tr, y, false, { topo: true, giro: g });
  }
}

// ------------------------------------------------------------------ camas, vidros, pontes e elevadores
class CamaTo { // cama de hotel: quem pula nela vai parar no andar de cima
  constructor(x, y) { Object.assign(this, { x, y, t: 0, mola: true, plataforma: true, pw: 30, pa: 20, dx: 0, dy: 0, largo: true }); }
  lanca(j) { Object.assign(j, { vy: -8.3, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 18; Som.fx("mola"); jorra(this.x, this.y - 22, 8, 1.8, ["#ffffff", "#e0e8f0"], { tam: 2, vida: 30 }); }
  passo() { if (this.t > 0) this.t--; const j = J.jog; if (j.plat === this) { if (j.cogu !== this.x && j.est !== "morto") this.lanca(j); } else if (j.cogu === this.x && (j.chao || /corda|escada|sobe/.test(j.est))) j.cogu = null; }
  desenhar(c) { const k = V.c, e = 1 + Math.sin(this.t / 18 * Math.PI) * .22; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y + 3)); k.scale(1 / Math.sqrt(e), e); spr("obj_torres", 6, 0, 0); k.restore(); }
}
const tiraTo = (c, q, x, y, w, alt) => { const A = window.ARTE.spr.obj_torres; V.tom = J.mapa.tom; if (A && A[q]) J.cen.tira(IMT("obj_torres"), A[q], x - c.x, y - c.y - 3, w, alt || 0); V.tom = null; };
class PainelTo extends Quebra { // vidro rachado: aguenta um passo, não dois
  passo() { const a = this.atravessa, t = this.t; super.passo(); if (!a && t === 0 && this.t === 1) Som.fx("vidro", .3); if (!a && this.atravessa) { Som.fx("vidro"); jorra(this.x, this.y, 16, 2.4, VIDRO_T, { tam: 3, vida: 46 }); } if (a && !this.atravessa) J.fx(14, this.x, this.y); }
  desenhar(c) { if (this.atravessa && this.t < -34) return; const tr = this.t > 0 ? (J.t & 2 ? 1 : -1) : 0; tiraTo(c, 2, this.x - this.pw + tr, this.y, this.pw * 2); }
}
class BalancoTo extends Elevador { // pedaço de ponte preso por dois cabos: vai e volta com o vento
  constructor(x, y, o) { super(x, y, o); Object.assign(this, { L: o.L || 118, amp: o.amp || .44, xc: x, yc: y - (o.L || 118), per: o.per || 220, t: o.fase || 0, largo: true }); this.poe(); }
  poe() { const a = Math.sin(this.t / this.per * Math.PI * 2) * this.amp; this.a = a; this.x = this.xc + Math.sin(a) * this.L; this.y = this.yc + Math.cos(a) * this.L; }
  passo() { const x = this.x, y = this.y; this.t++; this.poe(); this.dx = this.x - x; this.dy = this.y - y; }
  des(c) { const k = V.c, x = this.x - c.x, y = this.y - c.y, X = this.xc - c.x, Y = this.yc - c.y - 60; k.strokeStyle = "#2c3c44"; k.lineWidth = 2; for (const d of [-1, 1]) { k.beginPath(); k.moveTo(Math.round(x + d * (this.pw - 6)), Math.round(y)); k.lineTo(Math.round(X + d * (this.pw - 6)), Math.round(Y)); k.stroke(); } tiraTo(c, 2, this.x - this.pw, this.y, this.pw * 2); }
}
class GondTo extends Elevador { // a cesta do limpador de janelas
  des(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c, f = window.ARTE.spr.obj_torres; k.fillStyle = "#38444c"; for (const d of [-1, 1]) k.fillRect(Math.round(x + d * (this.pw - 5)) - 1, Math.round(y - 210), 2, 210); if (f && f[7]) spr("obj_torres", 7, x, y + 13); else { k.fillStyle = "#c8a030"; k.fillRect(Math.round(x - this.pw), Math.round(y), this.pw * 2, 8); } }
}
class CabineTo extends Elevador { // elevador panorâmico: piso, teto e vidro
  des(c) {
    const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), w = this.pw, k = V.c, h = 74; if (y < -20 || y > V.H + 90) return; k.fillStyle = "#30383c"; for (const d of [-6, 6]) k.fillRect(x + d, y - h - 260, 2, 260); k.save(); k.globalAlpha = .24; k.fillStyle = "#8fe8e0"; k.fillRect(x - w + 3, y - h, w * 2 - 6, h); k.globalAlpha = .5; k.fillStyle = "#ffffff"; for (let i = 0; i < 3; i++) k.fillRect(x - w + 10 + i * 5, y - h + 8 + i * 4, 2, 40); k.restore();
    for (const [cor, a, b] of [["#5c3c0c", 0, 8], ["#ffd86c", 0, 2], ["#c89030", 2, 4]]) { k.fillStyle = cor; k.fillRect(x - w, y + a, w * 2, b); k.fillRect(x - w, y - h - 6 + a, w * 2, b - (b > 6 ? 2 : 0)); } for (const d of [-w, w - 4]) { k.fillStyle = "#5c3c0c"; k.fillRect(x + d, y - h, 4, h); k.fillStyle = "#ffd86c"; k.fillRect(x + d + 1, y - h, 1, h); } k.fillStyle = Math.abs(this.dy) > .4 ? "#ffd04c" : "#58e878"; k.fillRect(x - 3, y - h - 4, 6, 2);
  }
}

class ChamaTo extends CabineTo { // elevador que obedece: vem para o andar de quem espera e sobe quando a pessoa entra
  constructor(x, y, o) { super(x, y, o); Object.assign(this, { per: 0, ya: y, yb: y + o.dy * T, vv: 0, n: 0, alvo: y, sempre: true }); this.and = [this.ya, this.yb, ...(o.mid || []).map(q => q * T)]; this.y = y; }
  passo() {
    const j = J.jog, em = j.plat === this, y = this.y; this.t++; if (em) { if (++this.n === 1) this.alvo = Math.abs(y - this.yb) < 3 ? this.ya : this.yb; } else { this.n = 0; if (Math.abs(j.x - this.x) < 230 && j.chao) this.alvo = this.and.slice().sort((a, b) => Math.abs(a - j.y) - Math.abs(b - j.y))[0]; }
    const d = this.alvo - y, w = em && this.n < 20 ? 0 : Math.sign(d) * Math.min(2.5, Math.abs(d) * .07 + .2); this.vv = aprox(this.vv, w, .14); if (Math.abs(d) <= Math.abs(this.vv) + .25) { if (this.y !== this.alvo && Math.abs(j.x - this.x) < 200) Som.fx("ping", .3); this.y = this.alvo; this.vv = 0; } else this.y += this.vv; this.dx = 0; this.dy = this.y - y;
  }
}

// ------------------------------------------------------------------ água e vento
class CortinaTo { // a cachoeira vista por trás: passa na frente de todo mundo, sem esconder ninguém
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, t: 0, proj: true, sempre: true, largo: true }); }
  passo() { this.t++; const j = J.jog; if (this.t % 150 === 1 && j.x > this.x0 - 100 && j.x < this.x1 + 100) Som.fx("ventania", .12); if (this.t % 7 === 0 && j.x > this.x0 && j.x < this.x1) J.fx(0, J.cam.x + sorte(0, V.W), j.y + sorte(-6, 10), { cor: escolha(AGUA_T), tam: 2, vy: -1.2, vx: sorte(-.6, .6), g: .06, vida: 28 }); }
  desenhar(c) {
    if (V.tinta) return; const k = V.c, a = Math.max(0, Math.floor((this.x0 - c.x) / 7)), b = Math.min(V.W / 7, (this.x1 - c.x) / 7); if (b <= a) return; k.save(); const o = Math.floor(c.x / 7);
    for (let i = a; i < b; i++) { const s = (i + o) * 37 % 101 / 101, w = 2 + (i + o) * 13 % 5; k.globalAlpha = .1 + s * .12; k.fillStyle = s > .5 ? "#e0fffc" : "#8cd8e8"; const X = Math.round(i * 7 - c.x % 7); k.fillRect(X, 0, w, V.H); k.globalAlpha = .34; k.fillStyle = "#ffffff"; for (let q = 0; q < 2; q++) k.fillRect(X, Math.round(((this.t * (4 + s * 3) + s * 400 + q * 130) % (V.H + 60)) - 40), 1 + (w > 4 ? 1 : 0), 18 + s * 22); } k.restore();
  }
}
class JorroTo { // um braço da cachoeira que entra pela fresta: não machuca, mas empurra
  constructor(x, y, o) { Object.assign(this, { x, y, h: (o.h || 9) * T, per: o.per || 210, t: o.fase || 0, f: o.f || -1, largo: true, naFrente: true }); }
  get on() { const q = this.t % this.per; return q > this.per - 84; }
  passo() { this.t++; const q = this.t % this.per, j = J.jog; if (q > this.per - 122 && q < this.per - 84 && q % 5 === 0) J.fx(0, this.x + sorte(-9, 9), this.y - this.h + 10, { cor: escolha(AGUA_T), tam: 2, vy: 2, g: .1, vida: 40 }); if (q === this.per - 83 && Math.abs(j.x - this.x) < 240) Som.fx("splash", .5); if (this.on) { if (this.t % 4 === 0) J.fx(13, this.x + sorte(-12, 12), this.y - 2, { esc: .8 }); if (Math.abs(j.x - this.x) < 15 + j.mw && j.y > this.y - this.h && j.y < this.y + 20 && j.est !== "morto") { J.lento = .55; if (!J.mapa.cheio(j.x + this.f * (j.mw + 4), j.y - 20)) j.x += this.f * 1.1; if (!j.chao) j.vy += .12; } } }
  desenhar(c) { if (V.tinta || !this.on) return; const q = this.t % this.per - (this.per - 84), k = V.c, x = Math.round(this.x - c.x), y0 = this.y - this.h - c.y, h = Math.min(this.h, q * 16), w = q > 72 ? (84 - q) * 1.2 : 14; if (x < -30 || x > V.W + 30) return; k.save(); for (let i = -w; i < w; i += 3) { const s = Math.abs(Math.sin(i * 12.9 + 4)); k.globalAlpha = .5 + s * .3; k.fillStyle = AGUA_T[(i + 99) % 4 | 0]; k.fillRect(x + i, y0, 3, h); k.fillStyle = "#ffffff"; k.globalAlpha = .8; k.fillRect(x + i, y0 + (this.t * 9 + s * 300) % Math.max(1, h), 1, 14); } k.restore(); }
}
class VentoTo { // rajada entre as torres: empurra para um lado e depois sossega
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, y0: y - 9 * T, y1: y + 5 * T, f: o.f || .7, per: o.per || 330, dura: o.dura || 110, t: o.fase || 0, sempre: true, largo: true, proj: true, vira: o.vira }); }
  passo() {
    const j = J.jog, dentro = j.x > this.x0 && j.x < this.x1 && j.y > this.y0 && j.y < this.y1; if (!dentro) { this.t = Math.min(this.t, this.per - this.dura - 60); return; } this.t++; const q = this.t % this.per, n = this.per - this.dura, F = this.vira && Math.floor(this.t / this.per) & 1 ? -this.f : this.f; this.F = F; this.k = q < n ? 0 : Math.min(1, (q - n) / 26, (this.per - q) / 20);
    if (q === n - 34) { Som.fx("ventania", .5); if (!VentoTo.disse) { VentoTo.disse = 1; J.aviso(P("LÁ VEM A RAJADA! ESPERE PASSAR ANTES DO PULO GRANDE.", "HERE COMES A GUST! LET IT PASS BEFORE A BIG JUMP.")); } }
    if (this.k > 0 && j.est !== "morto" && !/corda|sobe/.test(j.est) && !J.mapa.cheio(j.x + Math.sign(F) * (j.mw + 4), j.y - 20)) j.x += F * this.k * (j.agachado ? .3 : 1); if (q > n - 34 && this.t % 2 === 0) J.fx(0, F > 0 ? J.cam.x - 4 : J.cam.x + V.W + 4, J.cam.y + sorte(10, V.H - 20), { cor: escolha(AGUA_T), tam: 1 + (this.t & 1), vx: Math.sign(F) * sorte(5, 8), vy: sorte(.2, 1), g: 0, vida: 60 });
  }
  desenhar() { if (V.tinta || !(this.k > 0)) return; const k = V.c, s = Math.sign(this.F); k.save(); k.globalAlpha = .3 * this.k; k.fillStyle = "#ffffff"; for (let i = 0; i < 13; i++) { const y = (i * 53 + 11) % V.H, w = 40 + i * 29 % 60, x = ((this.t * (7 + i % 4) * s + i * 97) % (V.W + 120) + V.W + 120) % (V.W + 120) - 100; k.fillRect(Math.round(x), y, w, 1); } k.restore(); }
}

// ------------------------------------------------------------------ máquina dos fósseis: ↑ puxa a alavanca, uma vez só
class CacaTo {
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q, t: 0, est: 0, largo: true, longe: true }); }
  passo() { const j = J.jog, p = Math.abs(j.x - this.x) < 22 && Math.abs(j.y - this.y) < 14 && j.chao; if (this.est === 0) { if (p) { J.dicaUsar = { x: this.x, y: this.y - 74 }; if (Ctl.ap.cima) { this.est = 1; this.t = 0; Som.fx("metra", .4); } } return; } this.t++; if (this.est === 1) { if (this.t % 6 === 0) Som.fx("clique", .3); if (this.t > 54) { this.est = 2; this.t = 0; Som.fx(this.q === "c" ? "nao" : "caixinha"); jorra(this.x, this.y - 40, 18, 3, OURO_T, { tam: 2, vida: 50 }); if (this.q === "c") { J.aviso(P("TRÊS COMPYS NA MÁQUINA! E DOIS DELES SÃO DE VERDADE.", "THREE COMPYS ON THE MACHINE! AND TWO OF THEM ARE REAL.")); for (const d of [-1, 1]) { const e = J.novo(new CompyR(this.x + d * 14, this.y - 20, {})); e.vy = -3; e.vx = d * 1.4; } } else (Array.isArray(this.q) ? this.q : [this.q]).forEach((q, i) => J.novo(new Item(this.x + (i ? 18 * i : -16), this.y - 44, q, { cai: 1 }))); } } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -40 || x > V.W + 40) return; spr("obj_cassin", this.est === 2 ? 1 : 0, x + (this.est === 1 && this.t & 2 ? 1 : 0), y); if (V.tinta || this.est === 2) return; const n = J.t >> 3 & 3; for (let i = 0; i < 4; i++) { V.c.fillStyle = i === n ? "#fff0a8" : "#7c4c18"; V.c.fillRect(Math.round(x) - 9 + i * 6, Math.round(y) - 60, 2, 2); } halo(x, y - 40, 20 + (this.est ? 6 : 0), "#ffb84c"); }
}

// ------------------------------------------------------------------ bichos de enfeite do hotel
class VidaTo {
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k, x0: x, y0: y, t: x * 7 % 200 | 0, dir: x & 1 ? 1 : -1, est: 0, vy: 0, largo: true, longe: true }); }
  passo() {
    this.t++; const j = J.jog, a = Math.abs(j.x - this.x), b = Math.abs(j.y - this.y), k = this.k, t = this.t;
    if (k === "pousa" || k === "pas") { if (!this.est && a < 74 && b < 60) { this.est = 1; this.dir = Math.sign(this.x - j.x) || 1; Som.fx("asa", .3); } if (this.est) { this.x += this.dir * 2.4; this.y -= 1.2 + Math.sin(t * .2) * .4; if (Math.abs(this.x - this.x0) > 420) this.morto = true; } return; }
    if (k === "lag") { if (t % 260 < 60) { this.y += this.dir * .5; if (Math.abs(this.y - this.y0) > 22) this.dir = Math.sign(this.y0 - this.y); } return; } if (k === "cara") { this.x += .03 * this.dir; if (Math.abs(this.x - this.x0) > 30) this.dir *= -1; return; }
    const w = k === "ram" ? 150 : /laranja|lista|enguia/.test(k) ? 40 : 34, s = k === "ram" ? .008 : .014; this.x = this.x0 + Math.sin(t * s + this.x0) * w; this.y = this.y0 + Math.sin(t * .04) * (k === "mari" ? 14 : 8); this.dir = Math.cos(t * s + this.x0) > 0 ? 1 : -1;
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, t = this.t, k = this.k; if (x < -60 || x > V.W + 60) return; const q = k === "ram" || k === "pousa" && this.est ? [0, 1, 2, 1][t >> 3 & 3] : k === "pousa" ? 3 : k === "lag" ? 4 + (t % 260 < 60 ? t >> 3 & 1 : 0) : k === "mari" ? 6 + (t >> 2 & 1) : k === "laranja" ? 8 + (t >> 3 & 1) : k === "lista" ? 10 + (t >> 3 & 1) : k === "enguia" ? 12 : k === "pas" ? 13 : k === "cara" ? 14 : 15; if (/ram|pousa/.test(k) && q < 3 && !V.tinta) { V.c.fillStyle = "#a83c34"; V.c.fillRect(Math.round(x - this.dir * 14) - (this.dir > 0 ? 14 : 0), Math.round(y - 5), 14, 1); } spr("fauna_torres", q, x, y + 3, this.dir < 0); }
}

// ------------------------------------------------------------------ JAEKELOPTERUS, o escorpião-do-mar que ficou morando no aquário do salão
Object.assign(FERA, { jaek: { mw: 42, alt: 44, res: 1e9, v: 1, cor: 3.4, dano: 11, cab: [58, 34], corpo: 80, vida: [22, 36, 42], couro: .5, voz: "jaek", voz2: "jaek2", nome: P("JAEKELOPTERUS", "JAEKELOPTERUS"), q: CHQ },
  macl: { mw: 40, alt: 80, res: 1e9, v: 1.3, cor: 4.1, dano: 12, cab: [54, 62], corpo: 76, vida: [84, 94, 78], couro: .62, voz: "macl", voz2: "macl2", nome: P("MACACO-LAGARTO", "LIZARD APE"), q: CHQ } });
class JaekTo extends Chefao {
  constructor(x, y, o) { super(x, y, "jaek", { fim: b => b.dormiuT() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], y0: y, calma: 44, semCauda: 1, margem: 88, largo: true, sempre: true, lascas: AGUA_T, seq: -1 }); }
  get fora() { return this.vd <= 0; }
  grav() { this.vy = 0; this.x += this.vx; this.y = this.y0 + (this.fun || 0); this.chao = true; }
  partes() { return this.fun > 20 ? [] : [[this.x, this.y, 62, this.est === "cauda" ? 84 : 50], [this.x + this.dir * 66, this.y - 4, 28, this.est === "pinca" ? 70 : 34]]; }
  levar(t, f, d) { if (/espera|entra/.test(this.est) || this.fun > 20) return false; if (this.est === "presa" && this.vd > 0) { this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") this.est = "presa"; return ok; } return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && this.est !== "espera") muniCai(this); if (this.vd <= 0) this.fun = aprox(this.fun || 0, 0, 1); super.passo(); }
  e_espera(dx, a, v, j) { this.fun = 60; if (this.t % 90 === 0 && a < 500) { J.fx(12, this.x + sorte(-40, 40), this.y0 - 20); Som.fx("bolha", .2); } if (j.x < this.A[0] + 150 || j.x > this.A[1] || !j.chao || j.est === "morto" || Math.abs(j.y - this.y0) > 90) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 900) e.morto = true; this.escondido = false; this.x = this.A[1] - 190; this.dir = -1; espera_(this, "entra"); }
  e_entra() { J.cena = true; J.foco = { x: this.x - 30, y: this.y0 - 60 }; this.vx = 0; if (this.t < 50) { if (this.t % 6 === 0) { J.fx(12, this.x + sorte(-50, 50), this.y0 - 18); Som.fx("bolha", .3); } this.fun = 60; } else { if (this.t === 50) { Som.fx("splash"); Som.fx("jaek"); J.trem(9); Ctl.vibra(180); respinga(this.x, this.y0 - 20, 30, 4.5); J.aviso(P("JAEKELOPTERUS! UM ESCORPIÃO-DO-MAR DO TAMANHO DE UM CARRO.", "JAEKELOPTERUS! A SEA SCORPION AS BIG AS A CAR.")); } this.fun = aprox(this.fun, 0, 4); } this.grav(); if (this.t > 140) { J.cena = false; J.foco = null; espera_(this, "anda"); } }
  escolhe(a) { const n = [["pinca", "nada", "cauda"], ["nada", "pinca", "cauda", "pinca"], ["pinca", "nada", "cauda", "nada"]][this.furia], q = n[this.seq % n.length]; return q === "pinca" && a > 170 ? "nada" : q; }
  e_anda(dx, a, v) { const atras = Math.sign(dx) !== this.dir && a > 20; if (atras && this.t > 16) this.dir = Math.sign(dx) || 1; this.vx = !atras && a > 92 ? this.dir * this.f.v * v : 0; this.grav(); this.an += Math.abs(this.vx) * .05; if (this.t > this.calma / v && !atras) { this.seq++; espera_(this, this.escolhe(a)); } }
  e_pinca(dx, a, v, j) { const K = Math.round(36 / v), t = this.t; if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("jaek2"); } this.vx = t > K - 4 && t < K + 4 ? this.dir * 2 : 0; this.grav(); if (t === K) { Som.fx("morde"); respinga(this.x + this.dir * 80, this.y0 - 18, 10, 2.6); } if (t >= K && t < K + 6) { const q = (j.x - this.x) * this.dir; if (q > 16 && q < 106 + j.mw && j.y > this.y - 34) { if (j.ferir(this.f.dano, this.x, true)) this.pegou = 1; } } if (t > K + 8) { espera_(this, this.pegou ? "cansa" : "presa"); if (!this.pegou) { J.trem(6); Som.fx("pedra"); if (!this.disseP) { this.disseP = 1; J.aviso(P("A PINÇA ENTALOU NO PISO! AGORA!", "THE CLAW IS STUCK IN THE FLOOR! NOW!")); } } this.pegou = 0; } }
  e_presa() { this.vx = 0; this.grav(); if (this.t % 16 === 0) { J.fx(12, this.x + this.dir * 76, this.y0 - 18); Som.fx("rangeg", .1); } if (this.t > [120, 96, 78][J.dif]) espera_(this, "anda"); }
  e_cansa() { this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > [60, 46, 36][J.dif]) espera_(this, "anda"); }
  e_cauda(dx, a, v) { const K = Math.round(36 / v); this.vx = 0; this.grav(); if (this.t === 2) Som.fx("jaek2", .5); if (this.t === K) { J.trem(8); Som.fx("splash"); respinga(this.x - this.dir * 40, this.y0 - 18, 18, 3.4); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 50, this.y0, d, { dano: 8, v: 2.5 * v, vida: 58 })); } if (this.t > K + 18) espera_(this, "cansa"); }
  e_nada(dx, a, v, j) { const t = this.t, K = 40; if (t < K) { this.vx = 0; this.fun = aprox(this.fun || 0, 26, .9); this.grav(); if (t === 3) { Som.fx("jaek", .5); if (!this.disseN) { this.disseN = 1; J.aviso(P("ELE MERGULHOU! SUBA NA MESA OU PULE POR CIMA.", "HE DIVED! GET ON A TABLE OR JUMP OVER HIM.")); } } if (t === K - 1) this.dir = Math.sign(dx) || this.dir; return; } if (!this.sai) { this.vx = this.dir * this.f.cor * v; this.an += .25; this.grav(); if (t % 5 === 0) { J.fx(13, this.x + this.dir * 40, this.y0 - 14, { esc: .8 }); if (t % 15 === 0) Som.fx("nada", .4); } if (Math.abs(j.x - this.x - this.dir * 14) < 58 + j.mw && j.y > this.y0 - 22) j.ferir(this.f.dano, this.x, true); const L = this.margem; if (this.dir < 0 ? this.x <= J.trava[0] + L + 4 : this.x >= J.trava[1] - L - 4) { this.sai = 1; Som.fx("vidro", .5); J.trem(6); } } else { this.vx = 0; this.fun = aprox(this.fun, 0, 1.6); this.grav(); if (this.fun === 0) { this.sai = 0; espera_(this, "tonta"); this.t = 50; } } }
  aoRugir() { if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item((J.trava[0] + J.trava[1]) / 2, J.cam.y + 10, 0, { cai: 1 })); J.novo(new Item((J.trava[0] + J.trava[1]) / 2 + 30, J.cam.y + 4, 7, { cai: 1 })); } }
  quadro() { const e = this.est, K = Math.round(36 / vel_()); if (this.vd <= 0) return this.t < 26 ? 9 : 11; if (this.dor > 6) return 9; if (e === "tonta") return 10; if (e === "pinca") return this.t < K ? 6 : 7; if (e === "presa") return 7; if (e === "cauda") return this.t < K + 6 ? 8 : 4; if (e === "nada") return Math.floor(this.an * 2) & 3; if (e === "ruge" || e === "entra") return 6; return Math.abs(this.vx) > .1 ? 4 + (Math.floor(this.an * 3) & 1) : 4; }
  dormiuT() { J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new Item(this.x - this.dir * 60, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 40, J.cam.y + 10, 1, { cai: 1 })); J.aviso(P("DORMIU NO PRÓPRIO AQUÁRIO. NÃO BATA NO VIDRO.", "ASLEEP IN HIS OWN AQUARIUM. DO NOT TAP THE GLASS.")); }
  desenhar(c) { if (this.est === "espera" || this.escondido) return; if (this.fun > 0) { const k = V.c; k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.round(this.y0 - c.y) + 3); k.clip(); super.desenhar(c); k.restore(); } else super.desenhar(c); if (/pinca|cauda/.test(this.est) && this.t < 30 && J.t & 4 && !V.tinta) txt("!", this.x - c.x, this.y - c.y - 118, "verm", 2, "c"); }
}

// ------------------------------------------------------------------ MACACO-LAGARTO, o chefão: lustres, roletas, língua e uma cauda que briga sozinha
function semCauda() { // apaga a cauda listrada de cada quadro uma vez só e guarda como outra folha
  const A = window.ARTE.spr; if (A.maclags || typeof IM === "undefined" || !IM.maclag || !IM.maclag.width) return !!A.maclags; const i = IM.maclag, [cv, x] = novaTela(i.width, i.height); x.drawImage(i, 0, 0); let D; try { D = x.getImageData(0, 0, i.width, i.height); } catch (e) { return false; } if (!D || !D.data) return false; const p = D.data, W = i.width, am = (X, Y) => { const k = (Y * W + X) * 4; return p[k + 3] > 0 && p[k] > 130 && p[k + 1] > 92 && p[k + 2] < 110 && p[k] - p[k + 2] > 62 && p[k] - p[k + 1] < 84; };
  A.maclag.forEach((f, n) => { if (n > 28) return; const [fx, fy, w, h, ox] = f, lim_ = ox - (n > 19 && n < 27 ? 4 : 10), m = new Uint8Array(w * h); for (let Y = 0; Y < h; Y++) for (let X = 0; X < Math.min(w, lim_); X++) if (am(fx + X, fy + Y)) for (let b = -7; b <= 7; b++) for (let a = -7; a <= 7; a++) if (a * a + b * b < 52) { const u = X + a, v = Y + b; if (u >= 0 && v >= 0 && u < lim_ && v < h) m[v * w + u]++; } for (let q = 0; q < w * h; q++) if (m[q] > 3) p[((fy + (q / w | 0)) * W + fx + q % w) * 4 + 3] = 0;
    const s = new Uint8Array(w * h), op = q => p[((fy + (q / w | 0)) * W + fx + q % w) * 4 + 3] > 0; for (let q = 0; q < w * h; q++) if (!s[q] && op(q)) { const l = [q]; s[q] = 1; for (let i = 0; i < l.length; i++) for (const d of [-1, 1, -w, w]) { const r = l[i] + d; if (r >= 0 && r < w * h && !s[r] && op(r) && Math.abs(r % w - l[i] % w) < 2) { s[r] = 1; l.push(r); } } if (l.length < 90) for (const r of l) p[((fy + (r / w | 0)) * W + fx + r % w) * 4 + 3] = 0; } });
  x.putImageData(D, 0, 0); IM.maclags = cv; A.maclags = A.maclag; return true;
}
class CaudaTo extends Bicho { // a cauda solta: pula igual minhoca e chicoteia
  constructor(x, y) { super(x, y, 20, 26, [2, 3, 3.6][J.dif]); Object.assign(this, { largo: true, sempre: true, est: "pula", par: 1, semZ: true, dir: -1 }); this.vy = -5; this.chao = false; }
  passo() { if (J.chefe && J.chefe.vd <= 0 && !(this.dorme > 0)) this.adormecer(1e9); if (this.base()) return; const j = J.jog, dx = j.x - this.x, v = vel_(); this.grav(); if (this.chao) { this.vx = 0; if (this.t % 9 === 0) J.fx(14, this.x + sorte(-20, 20), this.y - 2, { esc: .5 }); if (this.t > 58 / v) { this.t = 0; this.dir = Math.sign(dx) || 1; this.vx = lim(dx / 34, -2.5, 2.5); this.vy = -4.4; this.chao = false; this.y -= 2; Som.fx("mola", .3); } } if (this.toca(22, 30) && j.ferir(6, this.x)) this.vx *= -.4; if (J.trava) this.x = lim(this.x, J.trava[0] + 30, J.trava[1] - 30); }
  desenhar(c) { this.ponto("maclag", this.fora || this.chao && this.t % 16 < 10 ? 30 : 31, { x: c.x, y: c.y - 2 }); }
}
class MacTo extends Chefao {
  constructor(x, y, o) { super(x, y, "macl", { caiu: P("O MACACO-LAGARTO DORMIU! A CASA PERDEU.", "THE LIZARD APE IS ASLEEP! THE HOUSE LOSES.") }); Object.assign(this, { n: "maclag", y0: y, B: o.B.map(q => q * T), yl: y - 196, calma: 50, margem: 70, semCauda: 1, lascas: OURO_T, largo: true, sempre: true, seq: -1, olho: .8, lus: null, L: null, avisoCorre: P("ELE VAI ATRAVESSAR O SALÃO! SUBA NA MESA E PULE POR CIMA!", "HE IS GOING TO CHARGE ACROSS THE HALL! GET ON A TABLE AND JUMP OVER!") }); }
  grav() { if (this.lus) { this.vx = this.vy = 0; this.x = this.lus.x; this.y = this.y0 - 34; this.chao = false; return; } this.vy = Math.min(9, this.vy + .3); this.x += this.vx; this.y += this.vy; this.chao = this.y >= this.y0; if (this.chao) { this.y = this.y0; this.vy = 0; } }
  acorda() { this.escondido = false; semCauda(); if (!this.L) this.L = this.B.map(x => J.novo(new LustreTo(x, this.yl, { chefe: this, chao: this.y0 }))); this.lus = this.L[1]; this.dir = -1; this.grav(); espera_(this, "entra"); }
  partes() { const e = this.est; if (e === "entra") return []; if (this.lus) return [[this.x, this.y + 14, 38, 118]]; return [[this.x, this.y, 46, 84], [this.x + this.dir * 48, this.y - 26, 24, 46]]; }
  levar(t, f, d) {
    if (this.lus && this.vd > 0 && this.est !== "entra") { const l = this.lus; l.hp -= /dardo/.test(t) ? Math.min(3, f) : 4; this.est = "pendura"; this.vd -= Math.min(f, 3) * .4; this.pisca = 7; Som.fx("corrente", .3); jorra(l.x, l.baixo - 30, 5, 2, OURO_T, { tam: 2, vida: 30 }); if (this.vd < 1) this.vd = 1; if (l.hp <= 0 || /flash|rede|bomba|missil/.test(t)) this.despenca(); return true; }
    if (this.est === "queda") return false; if (this.est === "tonta") f = Math.min(f, 3) * .7; return super.levar(t, f, d);
  }
  despenca() { const l = this.lus; if (!l) return; l.com = 1; l.derruba(); this.lus = null; this.vy = 0; this.vx = 0; espera_(this, "queda"); Som.fx("macl2"); if (!this.disseQ) { this.disseQ = 1; J.aviso(P("O LUSTRE CAIU COM ELE! AGORA!", "THE CHANDELIER CAME DOWN WITH HIM! NOW!")); } }
  passo() { if (this.vd > 0 && !/entra|espera/.test(this.est)) muniCai(this); if (this.lus && this.lus.est !== "pende" && this.est !== "queda") { this.lus = null; } if (this.vd <= 0) this.lus = null; super.passo(); }
  escolhe(a) { const L = [["lustre", "soco", "lingua", "maquina"], ["maquina", "cisca", "lingua", "lustre", "soco"], ["lustre", "soco", "maquina", "lingua", "cisca"]][this.furia], n = L[this.seq % L.length]; if (n === "lustre" && !this.L.some(l => l.est === "pende")) return "soco"; if (n === "lingua" && a > 190) return "maquina"; return n; }
  aoRugir() { const m = (J.trava[0] + J.trava[1]) / 2; if (this.furia >= 1 && !this.deu) { this.deu = 1; J.novo(new Item(m, J.cam.y + 10, 7, { cai: 1 })); J.novo(new Item(m + 40, J.cam.y + 4, 0, { cai: 1 })); } if (this.furia === 2 && !this.deu2) { this.deu2 = 1; J.novo(new Item(m - 40, J.cam.y + 10, 1, { cai: 1 })); J.novo(new Item(m - 80, J.cam.y + 4, 7, { cai: 1 })); } }
  e_entra() {
    J.cena = true; J.foco = { x: this.x, y: this.y0 - 90 }; if (this.lus) { this.grav(); if (this.t === 30) Som.fx("macl2"); if (this.t > 74) { this.lus = null; this.vy = 0; this.t = 80; } return; } this.vx = 0; this.grav(); if (this.chao && !this.pousou) { this.pousou = 1; this.t = 100; J.trem(13); Som.fx("estrondo"); Ctl.vibra(160); }
    if (this.pousou && this.t === 122) { Som.fx("macl"); J.trem(9); Ctl.vibra(220); J.aviso(P("UM MACACO-LAGARTO DESSE TAMANHO! QUANDO ELE SUBIR NO LUSTRE, DERRUBE OS DOIS.", "A LIZARD APE THAT BIG! WHEN HE CLIMBS A CHANDELIER, BRING THEM BOTH DOWN.")); } if (this.pousou && this.t % 10 === 0 && this.t > 122 && this.t < 180) Som.fx("tapa", .3); if (this.pousou && this.t > 196) { J.cena = false; J.foco = null; espera_(this, "anda"); }
  }
  q_entra() { return this.lus ? (this.t < 50 ? 20 : 22) : !this.pousou ? 23 : this.t < 116 ? 15 : this.t < 186 ? (this.t >> 3 & 1 ? 13 : 9) : 8; }
  e_anda(dx, a, v, j) { if (this.furia === 2 && !this.sem && this.chao) return espera_(this, "arranca"); super.e_anda(dx, a, v, j); }
  e_arranca() { this.vx = 0; this.grav(); if (this.t === 2) { this.dir = Math.sign(J.jog.x - this.x) || this.dir; Som.fx("macl2"); } if (this.t === 36) { this.sem = 1; if (semCauda()) this.n = "maclags"; Som.fx("estoura"); J.trem(6); jorra(this.x - this.dir * 40, this.y - 60, 16, 3, ["#ffd04c", "#181414"], { tam: 3, vida: 44 }); const q = J.novo(new CaudaTo(this.x - this.dir * 50, this.y - 40)); q.vx = -this.dir * 2; J.aviso(P("ELE SOLTOU A CAUDA! E A CAUDA AINDA QUER BRIGAR!", "HE DROPPED HIS TAIL! AND THE TAIL STILL WANTS TO FIGHT!")); } if (this.t > 90) espera_(this, "anda"); }
  q_arranca() { return this.t < 36 ? 9 : 29; }
  e_lustre(dx, a, v, j) { this.vx = 0; this.grav(); const l = this.alvoL || (this.alvoL = this.L.filter(q => q.est === "pende").sort((p, q) => Math.abs(Math.abs(p.x - j.x) - 130) - Math.abs(Math.abs(q.x - j.x) - 130))[0]); if (!l) { espera_(this, "soco"); return; } this.dir = Math.sign(l.x - this.x) || this.dir; if (this.t > 22 / v) { this.V = { x0: this.x, y0: this.y, X: l.x, Y: this.y0 - 34, n: 34, h: 50, l }; this.alvoL = null; espera_(this, "salto"); Som.fx("macl2", .5); } }
  q_lustre() { return 10; }
  e_salto() { const q = this.V, u = Math.min(1, this.t / q.n); this.x = q.x0 + (q.X - q.x0) * u; this.y = q.y0 + (q.Y - q.y0) * u - q.h * 4 * u * (1 - u); this.vx = this.vy = 0; this.chao = false; if (u >= 1) { if (q.l.est !== "pende") { espera_(this, "esmaga"); this.alvoX = this.x; return; } this.lus = q.l; this.lus.hp = [6, 8, 7][J.dif]; this.jogou = 0; espera_(this, "pendura"); Som.fx("corrente"); } }
  q_salto() { return this.t < 24 ? 23 : 21; }
  e_pendura(dx, a, v, j) {
    this.grav(); const K = Math.round([78, 68, 64][J.dif] / v), N = 3 + (this.furia ? 1 : 0); this.dir = Math.sign(dx) || this.dir; if (this.t === K) { this.t = 0; this.jogou++; const d = this.dir, x = this.x + d * 44, y = this.y - 74; Som.fx("lanca"); if (this.jogou > N) { this.lus = null; this.V = { x0: this.x, y0: this.y, X: lim(j.x, J.trava[0] + this.margem, J.trava[1] - this.margem), n: Math.round(46 / v) }; espera_(this, "esmaga"); Som.fx("macl"); return; } if (this.jogou % 2) J.novo(new RoletaTo(x, this.y0 - 60, d)); else for (const s of this.furia ? [-1, 0, 1] : [-.5, .5]) { const n = 44; J.novo(new FichaTo(x, y, lim((j.x + s * 50 - x) / n, -4, 4), (this.y0 - 20 - y) / n - .15 * n / 2)); } }
  }
  q_pendura() { const K = Math.round([78, 68, 64][J.dif] / (vel_() * (1 + this.furia * .09))); return this.dor > 0 ? 22 : this.t < 12 && this.jogou ? 21 : this.t > K - 22 ? 22 : 20; }
  e_esmaga(dx, a, v, j) { const q = this.V, u = Math.min(1, this.t / q.n); this.x = q.x0 + (q.X - q.x0) * u; this.y = q.y0 + (this.y0 - q.y0) * u - 46 * 4 * u * (1 - u); this.vx = this.vy = 0; if (u > .55 && Math.abs(j.x - this.x) < 44 + j.mw && j.y > this.y - 60 && j.y - j.alt < this.y) j.ferir(this.f.dano, this.x, true); if (u >= 1) { this.y = this.y0; this.chao = true; J.trem(12); Ctl.vibra(120); Som.fx("estrondo", .6); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 44, this.y0, d, { dano: 8, v: 2.4 * v, vida: 44 })); espera_(this, "cansa"); } }
  q_esmaga() { return 23; }
  e_queda() { this.vx = 0; this.vy = Math.min(8, this.vy + .32); this.y += this.vy; if (this.y >= this.y0) { this.y = this.y0; this.vy = 0; this.chao = true; J.trem(12); Ctl.vibra(160); espera_(this, "tonta"); this.t = [-60, -10, 0][J.dif]; this.costas = 1; } }
  q_queda() { return 28; }
  e_tonta(dx, a, v, j) { super.e_tonta(dx, a, v, j); if (this.est !== "tonta") this.costas = 0; }
  q_tonta() { return this.costas && this.t < 60 ? 28 : this.dor > 0 ? 16 : 17; }
  e_soco(dx, a, v, j) { const K = Math.round(38 / v); this.vx = 0; this.grav(); if (this.t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("macl2"); } if (this.t < K && this.t % 9 === 0) Som.fx("tapa", .3); if (this.t === K) { J.trem(11); Som.fx("estrondo", .6); Som.fx("pedra"); const q = (j.x - this.x) * this.dir; if (q > 0 && q < 92 + j.mw && j.y > this.y - 40) j.ferir(this.f.dano, this.x, true); for (const d of [-1, 1]) J.novo(new Abalo(this.x + this.dir * 50 + d * 30, this.y0, d, { dano: 8, v: 2.5 * v, vida: 62 })); } if (this.t > K + 24) espera_(this, "cansa"); }
  q_soco() { return this.t < Math.round(38 / (vel_() * (1 + this.furia * .09))) ? 13 : 15; }
  e_lingua(dx, a, v, j) { const K = Math.round(36 / v); this.vx = 0; this.grav(); if (this.t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("macl2", .6); if (!this.disseL) { this.disseL = 1; J.aviso(P("LÍNGUA DE CAMALEÃO! ABAIXE!", "CHAMELEON TONGUE! DUCK!")); } } if (this.t < K) { this.C = 0; return; } if (this.t === K) Som.fx("lanca"); const n = this.t - K; this.C = n < 11 ? 60 + n * 17 : Math.max(0, 230 - (n - 11) * 13); const q = (j.x - this.x) * this.dir, Y = this.y0 - 37; if (n < 14 && !this.pegou && q > 24 && q < this.C + 4 && j.y > Y && j.y - j.alt < Y - 2 && j.ferir(9, this.x, true)) this.pegou = 1; if (this.C <= 0) { this.pegou = 0; espera_(this, "cansa"); } }
  q_lingua() { return this.C > 0 ? 10 : 8; }
  e_maquina(dx, a, v, j) { const K = Math.round(56 / v); this.vx = 0; this.grav(); if (this.t < K - 14) this.dir = Math.sign(dx) || this.dir; if (this.t === 3) { Som.fx("metra", .5); Som.fx("macl2", .6); } if (this.t === K) { Som.fx("lanca"); J.novo(new MaqTo(this.x + this.dir * 14, this.y - 100, lim(j.x + (j.vx || 0) * 14, J.trava[0] + 24, J.trava[1] - 24), this.y0)); } if (this.t > K + 26) espera_(this, "cansa"); }
  q_maquina() { return this.t < Math.round(56 / (vel_() * (1 + this.furia * .09))) ? 26 : 14; }
  e_cansa() { this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > [62, 48, 38][J.dif]) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : 8; }
  toca(mx, topo, f) { return super.toca(mx, this.est === "corre" ? 44 : topo, f); }
  bateu() { this.chuvaDe(x => new FichaTo(x, J.cam.y + 4, 0, 1), 2 + this.furia); }
  desenhar(c) {
    const e = this.est; if (e === "espera" || this.escondido) return; if (V.tinta) return super.desenhar(c); const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y);
    if (e === "esmaga" && J.t & 4) { k.fillStyle = "#ff5a34"; for (let s = -44; s < 44; s += 18) k.fillRect(Math.round(this.V.X - c.x) + s, Math.round(this.y0 - c.y) - 2, 11, 2); }
    if (e === "lingua" && this.C > 30) { const w = Math.round(this.C - 26), Y = Math.round(this.y0 - c.y) - 38, X = x + this.dir * 26; for (const [cor, a, h] of [["#7c1c2c", -2, 6], ["#ff7c88", -1, 4], ["#ffb8b8", -1, 1]]) { k.fillStyle = cor; k.fillRect(this.dir > 0 ? X : X - w, Y + a, w, h); } k.fillStyle = "#7c1c2c"; k.fillRect(X + this.dir * w - 5, Y - 5, 10, 11); k.fillStyle = "#ff94a0"; k.fillRect(X + this.dir * w - 4, Y - 4, 8, 9); }
    super.desenhar(c); if (e === "maquina" && this.q_maquina() === 26) spr("obj_cassin", 0, x + this.dir * 4, y - 116 + (this.t < 14 ? (14 - this.t) * 5 : 0) + 4, false, { giro: 1.57 + Math.sin(this.t * .3) * .04 }); if (/soco|lingua|maquina|lustre/.test(e) && this.t < 32 && J.t & 4) txt("!", x + this.dir * 30, y - 134, "verm", 2, "c");
  }
}

// tira colunas inteiras do mapa pronto (para encurtar um corredor sem reescrever as contas): o que estava dentro do corte some, o resto encosta
function enxuga(m, cortes) {
  const W = m.w, f = x => { let r = x; for (const [a, b] of cortes) r -= Math.max(0, Math.min(x, b) - a); return r; }, dentro = x => cortes.some(([a, b]) => x > a && x < b), col = []; for (let x = 0; x < W; x++) if (!cortes.some(([a, b]) => x >= a && x < b)) col.push(x); const w = col.length;
  for (const n of ["g", "hl", "hr", "esc", "cip", "per"]) { const a = m[n], b = new Uint8Array(w * m.h); for (let y = 0; y < m.h; y++) for (let i = 0; i < w; i++) b[y * w + i] = a[y * W + col[i]]; m[n] = b; } m.w = w;
  const troca = o => { if ("x0" in o) { o.x0 = f(o.x0); o.x1 = f(o.x1); } if ("x" in o) o.x = f(o.x); return o; }; m.plats = m.plats.map(p => { const a = f(p.x), b = f(p.x + p.w); return Object.assign(p, { x: a, w: b - a }); }).filter(p => p.w > 0); m.aguas.forEach(troca);
  m.objs = m.objs.filter(o => !(o.t === "obj" && dentro(o.x))).map(troca); m.ents = m.ents.filter(o => !dentro(o.x)).map(troca); m.trechos.forEach(troca); m.metas.forEach(q => { q[0] = f(q[0]); }); m.ini[0] = f(m.ini[0]); m.fim[0] = f(m.fim[0]); m.dx = f; return m;
}

const jaFoiTo = (e, f) => jaPassou(e, f) || new Nada_();
Object.assign(CRIAR, {
  roupaoto: e => new RoupaoTo(e.X, e.Y, e), crupieto: e => new CrupieTo(e.X, e.Y, e), macaqto: e => new MacaqTo(e.X, e.Y, e), lustreto: e => new LustreTo(e.X, e.Y, e), camato: e => new CamaTo(e.X, e.Y), painelto: e => new PainelTo(e.X, e.Y, e), balancoto: e => new BalancoTo(e.X, e.Y, e), gondto: e => new GondTo(e.X, e.Y, e), cabineto: e => new CabineTo(e.X, e.Y, e), chamato: e => new ChamaTo(e.X, e.Y, e), cortinato: e => new CortinaTo(e.X, e.Y, e), jorroto: e => new JorroTo(e.X, e.Y, e), ventoto: e => new VentoTo(e.X, e.Y, e), cacato: e => new CacaTo(e.X, e.Y, e), vidato: e => new VidaTo(e.X, e.Y, e), jaekto: e => jaFoiTo(e, () => new JaekTo(e.X, e.Y, e))
});

// ------------------------------------------------------------------ os fundos
const voaTo = LONGE_M([[160, 0, 1, .7], [230, 0, .8, .7], [700, 0, 1, -.6], [1080, 0, .8, .8], [1150, 0, .7, .8], [1460, 0, 1, -.7]], null, 74, (X, y, q, e, v, t, x) => spr("fauna_torres", [0, 1, 2, 1][(t + x) >> 3 & 3], X, y + x % 46 + Math.sin(t * .03 + x) * 14, v < 0, { esc: e }));
PECAS.torres = ["meio2_torres", [[8, 0, 29, 129]], [[49, 6, 141, 123]], [[190, 6, 60, 123]], [[254, 84, 147, 45]], [[413, 39, 61, 90]], [[490, 20, 52, 109]]];
{ const solta = ["solta", "torres", { v: .5, base: 184, vy: .6, vao: [70, 200] }];
  Object.assign(CENARIOS, { torref: { chao: 40, l: [["pano", "pano_hotel", { y: -28, vy: 0 }], ["faz", voaTo], ["nevoa", "rgba(224,248,255,.12)"]] }, torreq: { chao: 44, l: [["pano", "pano_queda", { y: -28, vy: 0 }], ["nevoa", "rgba(168,224,240,.34)"]] }, torres: { chao: 34, l: [["pano", "pano_saguao", { y: -28, vy: 0 }], solta] }, torrep: { chao: 44, l: [["pano", "pano_ponte", { y: -28, vy: 0 }], ["faz", voaTo], ["nevoa", "rgba(255,240,216,.10)"]] }, torrec: { chao: 40, l: [["pano", "pano_cassino", { y: -28, vy: 0 }]] } }); }

Object.assign(CONSTRUIR, {
  torres() {
    MacaqTo.disse = LustreTo.disse = VentoTo.disse = 0; J.mamfi = null; const W = 452, H = 140, A = 130, B1 = 104, B2 = 83, B3 = 62, C = 48, LUTA = [378, 426], AQ = [306, 344], m = new Mapa(W, H, "torres"); m.ini = [4, A]; m.fim = [442, C]; m.cor = ["#143038", "#4c98a0", "#ffe0a8"]; m.cacos = VIDRO_T; m.quebra = "torres"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: 18, terra: "ecos", tom: "#b4d0d0", cen: "torref" }, { x0: 18, x1: 55, terra: "ecos", tom: "#8cb8c4", cen: "torreq", mescla: 60 }, { x0: 55, x1: 162, terra: "vidro", cen: "torres" }, { x0: 162, x1: 220, terra: "vidro", cen: "torrep", mescla: 24 }, { x0: 220, x1: 262, terra: "vidro", cen: "torres", mescla: 24 }, { x0: 262, x1: W, terra: "cassino", cen: "torrec", mescla: 40 }];
    m.metas = [[23, 126], [34, 125], [44, 126], [52, A], [90, A], [140, A], [153, A], [153, 118], [157, B1], [190, B1], [224, B1], [249.5, B1], [243, 97], [232, 97], [238, 90], [249.5, 90], [243, B2], [224, B2], [191, B2], [164, B2], [140, B2], [131.4, B2], [131.4, 76], [131.4, 69], [138, B3], [156, B3], [166, B3], [214, B3], [224, B3], [251, B3], [266, C], [300, C], [325, 50], [348, C], [372, C], [442, C, "arena"]];
    m.terreno([[0, A], [16, A], [20, 126], [27, 126]]).fosso(27, 30, 127).terreno([[31, 125], [37, 125]]).fosso(37, 40, 127).terreno([[41, 126], [48, 126], [52, A], [164, A]]);
    m.bloco(54, 98, 2, 25).bloco(56, 118, 62, 2).bloco(116, 40, 2, 78); // porta, laje do saguão e parede da esquerda
    m.bloco(160, B1, 2, 26).bloco(160, B2, 2, 15).bloco(160, B3, 2, 15).bloco(160, 38, 2, 18); m.bloco(118, 117, 32, 1).bloco(156, 117, 4, 1).bloco(118, B1, 32, 1).bloco(156, B1, 4, 1).bloco(118, B2, 42, 1).bloco(118, B3, 6, 1).bloco(134, B3, 26, 1).bloco(118, 38, 42, 2);
    m.bloco(220, B1, 44, H - B1).bloco(220, B2, 2, 15).bloco(220, B3, 2, 15).bloco(220, 30, 2, 26); m.bloco(222, 97, 25, 1).bloco(252, 97, 12, 1).bloco(222, 90, 7, 1).bloco(234, 90, 30, 1).bloco(222, B2, 25, 1).bloco(252, B2, 12, 1).bloco(222, B3, 42, 1).bloco(222, C, 33, 1).bloco(252, 26, 2, 22).bloco(261, C, 3, 1);
    m.terreno([[264, C], [306, C], [308, C + 2], [342, C + 2], [344, C], [W, C]]); m.vau(306, 343, C, 2); for (const a of m.aguas) a.cor = ["#103c6c", "#2c88b8", "#c8f8ff"];
    for (const y of [B1 + 9, B2 + 8, B3 + 8]) for (let l = y; l < (y === B1 + 9 ? H : y + 6); l++) for (let x = 162; x < 220; x++) if (!m.g[m.i(x, l)]) m.per[m.i(x, l)] = 2; // quem cai da ponte some na névoa da cachoeira e volta

    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), k = de("cassin"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, ponte = (x, y, w) => m.plat(x, y, w, "torres"), aviso = (x, y, raio, a, c) => e("aviso", x, y, { raio, txt: P(a, c) }), vida = l => { for (const [q, x, y] of l) e("vidato", x, y, { k: q }); };
    const sofa = (x, y) => { o(3, x, y + .1); nada(x, y - 1, 4); }, mesa = (x, y) => { k(2, x, y + .1); nada(x, y - 2, 5); }, planta = (x, y) => o(4, x, y + .1), carrinho = (x, y) => { o(5, x, y + .1); }, cama = (x, y) => e("camato", x, y);

    // 1. por trás da cachoeira
    aviso(7, A, 60, "UM HOTEL? AQUI? E QUEM É QUE SE HOSPEDA NUMA ILHA QUE NÃO EXISTE?", "A HOTEL? HERE? WHO CHECKS IN ON AN ISLAND THAT DOES NOT EXIST?"); it([[11, A, 0], [14, A, 11]]); vida([["ram", 9, 122], ["pousa", 15, A], ["libel", 6, 125]]); e("cortinato", 34, 126, { x0: 17, x1: 53 }); e("compyr", 22, 126, {}); e("jorroto", 24.6, 126, { fase: 40, f: -1 }); it([[25.6, 126, 11]]); m.plat(28, 125, 2, "ecos"); it([[34, 125, 0]]); e("compyr", 35.4, 125, {}); e("jorroto", 33, 125, { fase: 150, f: -1 }); m.plat(38, 125, 2, "ecos"); it([[39, 123, 11]]); e("compyr", 45, 126, {}); e("compyr", 47, 126, {}); e("jorroto", 46, 126, { fase: 90, f: -1 }); e("posto", 51, 129);
    // 2. o saguão
    o(0, 55.4, A + .1, { frente: true }); aviso(60, A, 44, "ABANDONADO NADA: OS MERCENÁRIOS ESTÃO HOSPEDADOS, E DE GRAÇA.", "ABANDONED? NO WAY: THE POACHERS ARE STAYING HERE, FOR FREE."); planta(58.6, A); sofa(63, A); it([[63, 128, 11], [66, A, 0]]); e("roupaoto", 76, A, { dir: -1 }); e("lustreto", 70, 120, {}); carrinho(81, A); vida([["mari", 70, 126], ["pas", 82, 127], ["lag", 73.4, 123], ["cara", 88, 125]]); e("macaqto", 86, 120, { teto: 1 }); sofa(90, A); it([[90, 128, 17], [93, A, 11]]); e("lustreto", 95, 120, {}); e("crupieto", 101, A, { dir: -1 }); planta(98, A); it([[97, A, 0]]);
    k(7, 106, A + .1); aviso(106, A, 30, "A PLACA DIZ: INAUGURADO EM 2071. DOIS MIL E SETENTA E UM?!", "THE PLAQUE SAYS: OPENED IN 2071. TWENTY SEVENTY-ONE?!"); it([[108, A, 11]]); e("compyr", 112, A, {}); e("compyr", 114, A, {}); e("macaqto", 111, 120, { teto: 1 });
    // 3. a torre da esquerda, por baixo: o elevador vai direto; o andar do meio e o canto de cima são para quem gosta de fuçar
    e("posto", 121, A); it([[123, A, 0], [125, A, 7]]); planta(127, A); e("compyr", 136, A, {}); e("compyr", 139, A, {}); e("lustreto", 131, 118, {}); it([[139, A, 11]]); sofa(144, A); it([[144, 128, 11]]); aviso(147, A, 24, "O ELEVADOR FUNCIONA. FICOU LIGADO ESSE TEMPO TODO...", "THE ELEVATOR STILL WORKS. IT HAS BEEN ON ALL THIS TIME..."); e("chamato", 153, A, { dy: -26, w: 5, mid: [117] }); planta(158.4, 117); it([[158, 117, 11]]);
    e("roupaoto", 137, 117, { dir: 1 }); it([[146, 117, 0], [141, 117, 11], [131, 117, 11]]); e("compyr", 131, 117, {}); carrinho(143, 117); e("macaqto", 134, B1 + 1, { teto: 1 }); planta(123, 117); it([[119.4, 117, 7], [121, 117, 20]]); vida([["lag", 121, 112], ["mari", 139, 110], ["lag", 148, 109]]);
    e("crupieto", 142, B1, { dir: 1 }); e("lustreto", 135, 94, { corr: 40 }); it([[131, B1, 18], [128, B1, 11], [147, B1, 11]]); sofa(145, B1); planta(126, B1); e("posto", 157, B1); it([[158.4, B1, 0]]);
    // 4. a ponte inteira
    ponte(162, B1, 58); aviso(163, B1, 24, "AINDA BEM QUE O VIDRO É GROSSO. NÃO OLHE PARA BAIXO.", "GOOD THING THE GLASS IS THICK. DO NOT LOOK DOWN."); e("ventoto", 191, B1, { x0: 168, x1: 215, f: -.8, per: 340, dura: 100, vira: 1 }); e("crupieto", 183, B1, { dir: -1, fixo: 1 }); e("velo", 209, B1, { dir: -1, fraco: 1 }); it([[174, B1, 11], [179, B1, 0], [191, B1, 11], [202, B1, 11], [214, B1, 7]]); vida([["ram", 178, 97], ["ram", 204, 98], ["pousa", 187, B1], ["pousa", 212, B1]]);
    // 5. os quartos da torre da direita: três camas, três andares
    e("posto", 224, B1); it([[227, B1, 0]]); aviso(228, B1, 26, "QUARTO COM VISTA. PULE NA CAMA PARA CHEGAR AO ANDAR DE CIMA!", "ROOM WITH A VIEW. JUMP ON THE BED TO REACH THE NEXT FLOOR!"); e("roupaoto", 240, B1, { dir: -1 }); planta(233, B1); it([[243, B1, 11]]); cama(249.5, B1); o(4, 259, B1 + .1); it([[258, B1, 19], [261, B1, 11]]); 
    e("compyr", 239, 97, {}); e("compyr", 236, 97, {}); it([[242, 97, 11], [225, 97, 0], [257, 97, 11]]); planta(260, 97); sofa(226, 97); cama(231.5, 97); vida([["lag", 243, 94], ["mari", 256, 93], ["lag", 238, 87], ["cara", 226, 86]]); e("velo", 244, 90, { dir: -1, fraco: 1 }); it([[238, 90, 11], [226, 90, 11], [258, 90, 7]]); cama(249.5, 90); planta(261, 90); carrinho(225, 90);
    it([[240, B2, 0], [236, B2, 11], [258, B2, 18]]); sofa(238, B2); planta(255.4, B2); e("lustreto", 235, 73, { corr: 40 }); e("posto", 225, B2);
    // 6. a ponte rachada, de volta para a esquerda
    aviso(221, B2, 24, "ESTA RACHOU! PASSE SEM PARAR.", "THIS ONE IS CRACKED! KEEP MOVING."); ponte(213, B2, 7); for (const x of [210.8, 206.6, 202.4, 198.2]) e("painelto", x, B2, { w: 4 }); ponte(187, B2, 9); for (const x of [184.8, 180.6, 176.4, 172.2]) e("painelto", x, B2, { w: 4 }); ponte(162, B2, 8); e("macaqto", 193, B2 - 9, { teto: 1 }); e("crupieto", 189, B2, { dir: 1, fixo: 1 }); e("ventoto", 191, B2, { x0: 168, x1: 213, f: .6, per: 400, dura: 90 }); it([[206.6, B2 - 1, 11], [198.2, B2 - 1, 11], [192, B2, 0], [180.6, B2 - 1, 11], [172.2, B2 - 1, 11], [165, B2, 11]]); vida([["ram", 204, 76], ["ram", 176, 77], ["pousa", 195, B2]]);
    // 7. o poço do elevador
    e("posto", 156, B2); it([[153, B2, 0], [151, B2, 7]]); planta(158.4, B2); sofa(147.4, B2); it([[147.4, B2 - 2, 11], [138, B2, 11]]); e("lustreto", 150, 73, { corr: 40 }); aviso(138, B2, 26, "DOIS ELEVADORES. SUBA NO QUE CHEGAR PRIMEIRO!", "TWO ELEVATORS. TAKE WHICHEVER COMES FIRST!"); e("cabineto", 126.6, B2, { dy: -21, per: 400, w: 4 }); e("cabineto", 131.4, B2, { dy: -21, per: 400, w: 4, fase: 200 }); it([[126.6, 74, 11], [131.4, 70, 11], [120.4, B3, 7], [122, B3, 11], [120, B2, 11]]); vida([["lag", 120, 78], ["lag", 137, 68], ["mari", 122, 58]]);
    e("compyr", 145, B3, {}); e("macaqto", 141, B3 - 9, { teto: 1 }); it([[138, B3, 11], [143, B3, 0], [154, B3, 11]]); carrinho(149, B3); e("posto", 157, B3);
    // 8. a ponte que caiu
    aviso(163, B3, 24, "CADÊ O RESTO DA PONTE?! VÁ DE PEDAÇO EM PEDAÇO.", "WHERE IS THE REST OF THE BRIDGE?! GO PIECE BY PIECE."); ponte(162, B3, 8); e("balancoto", 175.4, B3, { w: 5, L: 118, amp: .36, per: 250 }); e("gondto", 185, B3 - 1, { dx: 9, per: 300, w: 6 }); e("balancoto", 203.6, B3, { w: 5, L: 118, amp: .36, per: 250, fase: 120 }); ponte(210, B3, 10); e("ventoto", 191, B3, { x0: 171, x1: 209, f: .45, per: 430, dura: 80 }); e("macaqto", 189.6, B3 - 10, { teto: 1 }); it([[175.4, B3 - 3, 11], [185, B3 - 4, 11], [194, B3 - 4, 0], [203.6, B3 - 3, 11], [213, B3, 11]]); vida([["ram", 182, 55], ["ram", 200, 56], ["pousa", 214, B3], ["pousa", 217, B3]]);
    // 9. o último andar da torre da direita
    e("posto", 224, B3); it([[226, B3, 0], [228, B3, 7]]); planta(230, B3); e("roupaoto", 241, B3, { dir: -1 }); e("lustreto", 235, 51, {}); it([[238, B3, 11], [244, B3, 11], [250, B3, 1], [262.6, B3, 17]]); sofa(234.6, B3); aviso(249, B3, 24, "ÚLTIMO ANDAR: SALÃO DE JOGOS E AQUÁRIO.", "TOP FLOOR: GAME HALL AND AQUARIUM."); e("chamato", 258, B3, { dy: -14, w: 5 }); vida([["mari", 240, 56], ["lag", 246, 54], ["cara", 252, 53]]);
    // 10. o salão de jogos
    e("posto", 266, C); k(6, 269.6, C + .1); it([[268, C, 0]]); aviso(273, C, 30, "MÁQUINA DE FÓSSEIS? PUXE A ALAVANCA, É SÓ UMA VEZ.", "A FOSSIL MACHINE? PULL THE LEVER, JUST ONCE."); e("cacato", 274, C, { q: [18, 11] }); e("cacato", 277.4, C, { q: "c" }); e("crupieto", 286, C, { dir: -1 }); e("lustreto", 281, 36, {}); mesa(283, C); it([[283, C - 3, 17], [289, C, 11]]); e("macaqto", 291, 37, { teto: 1 }); mesa(294, C); it([[294, C - 3, 11], [297, C, 0]]); e("cacato", 301, C, { q: [0, 11, 20] }); vida([["mari", 281, 43], ["pas", 296, C], ["lag", 290, 42]]); e("posto", 304, C);
    // 11. o aquário quebrado
    aviso(306, C, 26, "O AQUÁRIO VAZOU. E O MORADOR CONTINUA AÍ DENTRO.", "THE AQUARIUM LEAKED. AND THE TENANT IS STILL IN THERE."); k(5, 309, C + 2.1); k(4, 325, C + 2.1); k(5, 341, C + 2.1); for (const x of [314, 325, 336]) { k(2, x, C + 2.1); ponte(Math.round(x - 2.5), C - 1, 5); } e("jaekto", 330, C + 2, { x0: AQ[0], x1: AQ[1] }); vida([["laranja", 312, 49.6], ["laranja", 320, 49.7], ["lista", 329, 49.6], ["enguia", 335, 49.8], ["lista", 339, 49.7]]); it([[314, C - 2, 11], [336, C - 2, 11]]);
    // 12. o corredor do bar
    e("posto", 347, C); it([[349, C, 0], [351, C, 7]]); k(6, 354, C + .1); e("macaqto", 358, 37, { teto: 1 }); k(3, 361, C + .1); nada(361, C - 2, 6); it([[361, C - 3, 19], [365, C, 11]]); e("compyr", 364, C, {}); e("compyr", 369, C, {}); e("lustreto", 356, 36, {}); e("cacato", 370, C, { q: [20, 0] }); e("posto", 373.4, C); it([[375, C, 1], [376.4, C, 0]]); vida([["mari", 366, 42]]);
    // 13. o salão grande
    for (const x of [380, 424]) k(1, x, C + .1); k(6, 394.6, C + .1); k(6, 409.4, C + .1); mesa(387, C); mesa(402, C); mesa(417, C); e("arena", LUTA[0], C, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefemacl", chefe: (x, y) => new MacTo(x, y, { B: [391, 402, 413].map(m.dx) }) }); planta(430, C); it([[432, C, 11]]); vida([["pousa", 436, C], ["pas", 439, C], ["mari", 433, 42]]); aviso(434, C, 30, "DAQUI DÁ PARA VER UMA MATA QUE BRILHA. CRISTAIS?", "FROM HERE YOU CAN SEE A FOREST THAT GLOWS. CRYSTALS?"); e("saida", 442, C, { invis: 1 }); return enxuga(m, [[82, 95], [136, 141], [163, 168], [214, 219], [240, 245], [286, 292], [350, 355], [365, 369]]);
  }
});
if (typeof module !== "undefined") module.exports = {};
