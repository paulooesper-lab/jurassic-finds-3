"use strict";
// Fase 16: dentro do dirigível. Porão, caldeiras, Lokiceratops, jaulas, balões, ponte de comando e o Tiranquilóptero
Object.assign(CAPA, { 30: { arma: 44, fim: 58, espera: 120, ve: 190 }, 31: { arma: 44, fim: 34, espera: 135, ve: 200 } }); MULHER[30] = 1; Object.assign(PLAT_Q, { dirig: 1 }); Object.assign(SOBRA, { dirig: 2 });
const FERRO_D = ["#c8502c", "#7c2418", "#9ca4ac", "#3c4048"], RAIO_D = ["#ffffff", "#bce8ff", "#5ca8ff"], GOSMA_D = ["#c8ff7c", "#5cd84c", "#1c7c34"], FUMO_D = ["#ff6c5c", "#c82c2c", "#7c1418"], AREIA_D = ["#e8d09c", "#b8945c", "#806038"];

// ------------------------------------------------------------------ mercenários
class BastDg extends Capan { // dois bastões de choque: um vai e volta voando, de perto ela bate com os dois
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 30 })); }
  solta(dx, a, j) { const d = this.dir; if (a < 58) { Som.fx("choque", .5); J.fx(9, this.x + d * 34, this.y - 36, { vida: 8 }); if (Math.sign(dx) === d && Math.abs(j.y - this.y) < 40) j.ferir(9, this.x, true); return; } Som.fx("lanca", .6); J.novo(new BumeDg(this.x + d * 24, this.y - 37, d, this)); if (!BastDg.disse) { BastDg.disse = 1; J.aviso(P("O BASTÃO VAI E VOLTA! ABAIXE NAS DUAS.", "THE BATON COMES BACK! DUCK BOTH TIMES.")); } }
}
class BumeDg { // bastão bumerangue
  constructor(x, y, d, dono) { Object.assign(this, { x, y, d, dono, vx: d * 4 * Math.sqrt(vel_()), t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vx -= this.d * .062; this.x += this.vx; if (this.t % 4 === 0) fagulha(this.x, this.y, 1, 1.4, RAIO_D); if (this.t % 16 === 0) Som.fx("choque", .07); if (acertou(this, 9, 6) && J.jog.ferir(7, this.x)) this.morto = true; if (this.t > 20 && (this.x - this.dono.x) * this.d < 14 || this.t > 170) this.morto = true; if (J.mapa.cheio(this.x, this.y) && this.vx * this.d > 0) this.vx *= -1; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (!V.tinta) halo(x, y, 13, "#7cc4ff"); sprM("coisdp", 2, x, y, false, { giro: this.t * .42 * this.d }); }
}
class FumaDg extends Capan { constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 31 })); } solta(dx, a) { Som.fx("lanca", .6); J.novo(new GranDg(this.x + this.dir * 16, this.y - 46, this.dir * lim(a / 50, 1.2, 3.4), -3.1)); if (!FumaDg.disse) { FumaDg.disse = 1; J.aviso(P("FUMAÇA VERMELHA! SAIA DE DENTRO DELA.", "RED SMOKE! GET OUT OF IT.")); } } }
class GranDg { // lata de fumaça: quica, chia e abre
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, no: 0, proj: true, sempre: true }); }
  passo() { this.t++; if (this.no) { if (this.t % 4 === 0) J.fx(0, this.x, this.y - 10, { cor: escolha(FUMO_D), tam: 3, vy: -1, g: -.02, vida: 24 }); if (this.t > this.no + 26) { this.morto = true; Som.fx("gas"); J.novo(new FumoDg(this.x, this.y + 6)); } return; } this.vy += .16; this.x += this.vx; this.y += this.vy; if (J.mapa.cheio(this.x + Math.sign(this.vx) * 6, this.y - 4)) this.vx *= -.5; if (acertou(this, 8, 8) && J.jog.ferir(4, this.x)) { this.vx *= -.4; this.vy = -1; } const p = J.mapa.piso(this.x, this.y - Math.max(4, this.vy) - 2, this.y + 8, true, true); if (p != null && this.vy > 0) { this.y = p - 7; Som.fx("lataria", .25); if (this.vy > 1.6) { this.vy *= -.45; this.vx *= .6; } else this.no = this.t; } if (this.t > 240) this.morto = true; }
  desenhar(c) { sprM("coisdp", 0, this.x - c.x, this.y - c.y, false, { giro: this.no ? 0 : this.t * .22 }); }
}
class FumoDg { // nuvem vermelha: tosse, anda devagar e perde fôlego
  constructor(x, y) { Object.assign(this, { x, y, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; const j = J.jog; if (this.t > 200) this.morto = true; if (this.t > 14 && this.t < 180 && Math.abs(j.x - this.x) < 34 && Math.abs(j.y - this.y) < 34) { if (this.t % 24 === 0) j.drenar(3); if (this.t % 70 === 20) Som.fx("tapa", .15); } }
  desenhar(c) { if (V.tinta) return; const k = Math.min(1, this.t / 24), f = this.t > 160 ? Math.max(0, 1 - (this.t - 160) / 40) : 1; for (let i = 0; i < 4; i++) sprM("coisdp", 1, this.x - c.x + (i - 1.5) * 17 * k + Math.sin(this.t * .03 + i) * 4, this.y - c.y - 18 - (i & 1) * 13 * k - this.t * .03, i & 1, { esc: .4 + k * .55, alfa: .66 * f }); }
}

// ------------------------------------------------------------------ Duonychus: come folha, mas detesta visita
class DuonyDg extends Bicho {
  constructor(x, y, o) { super(x, y, 15, 60, [2.6, 3.7, 4.7][J.dif]); Object.assign(this, { est: "ronda", dir: (o && o.dir) || -1, raioR: ((o && o.r) || 3) * T, grande: true, largo: true }); }
  partes() { return this.fora ? [] : [[this.x, this.y, 20, 62]]; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est, t = this.t, d = this.dir;
    if (e === "ergue") { this.vx = 0; this.grav(); this.encara(dx, 6); if (t === 2) { Som.fx("duony"); if (!DuonyDg.disse) { DuonyDg.disse = 1; J.aviso(P("DUONYCHUS! GARRA NO ALTO, ABAIXE. GARRA RASTEIRA, PULE.", "DUONYCHUS! HIGH CLAWS, DUCK. LOW CLAWS, JUMP.")); } } if (t > 38 / v) espera_(this, "alta"); return; }
    if (e === "alta" || e === "baixa") { const n = Math.round(e === "alta" ? 30 : 34); this.vx = t < 14 && !this.beira(d, 14) ? d * 1.5 * v : 0; this.grav(); if (t === 6) Som.fx("lanca", .5); const q = dx * d; if (t > 6 && t < 18 && q > -12 && q < 50 + j.mw && Math.abs(j.y - this.y) < 60) { if (e === "alta" ? j.y - j.alt < this.y - 31 : j.y > this.y - 22) j.ferir(8, this.x, true); } if (t > n) espera_(this, e === "alta" ? "meio" : "cansa"); return; }
    if (e === "meio") { this.vx = 0; this.grav(); this.encara(dx, 6); if (t > 26 / v) espera_(this, "baixa"); return; }
    if (e === "cansa") { this.vx = 0; this.grav(); if (t > 78 / v) espera_(this, "ronda"); return; }
    if (this.ve(120, 70) && a < 96) { espera_(this, "ergue"); return; } this.ronda(.6);
  }
  desenhar(c) { const e = this.est, t = this.t; let q; if (this.caido || this.dorme > 0) q = this.chao ? 11 : 10; else if (this.tonto > 0) q = 10; else if (e === "ergue") q = t < 12 ? 4 : 5; else if (e === "alta") q = t < 6 ? 5 : t < 20 ? 8 : 6; else if (e === "meio") q = 6; else if (e === "baixa") q = t < 6 ? 6 : t < 20 ? 7 : 6; else if (e === "cansa") q = 9; else q = Math.abs(this.vx) > .05 ? Math.floor(this.an * 2) & 3 : 4; this.ponto("duony", q, c); }
}

// ------------------------------------------------------------------ o navio que voa: vapor, válvula, saco de areia, balão, rombo no casco
class VaporDg { // chia, avisa e sobe
  constructor(x, y, o) { Object.assign(this, { x, y, h: (o.h || 4) * T, per: o.per || 180, lig: o.lig || 62, t: o.fase || 0, id: o.id, sempre: true, largo: true, naFrente: true }); }
  get off() { return this.id && J.valvDg && J.valvDg[this.id]; }
  passo() { if (this.off) { this.on = 0; return; } this.t++; const q = this.t % this.per, j = J.jog, n = this.per - this.lig; this.on = q >= n; if (q === n && pertoH(this)) Som.fx("gas", .3); if (q > n - 34 && q < n && q % 5 === 0) J.fx(0, this.x + sorte(-4, 4), this.y - 4, { cor: "#d8dce8", tam: 2, vy: -1.4, g: -.01, vida: 20 }); if (this.on && q > n + 4 && Math.abs(j.x - this.x) < 9 + j.mw && j.y > this.y - this.h + 8 && j.y < this.y + 12) j.ferir(7, this.x, true); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -40 || x > V.W + 40) return; if (!V.tinta) { k.fillStyle = "#14100c"; k.fillRect(Math.round(x) - 11, Math.round(y) - 1, 22, 4); k.fillStyle = "#a8702c"; for (let i = -10; i < 10; i += 5) k.fillRect(Math.round(x) + i, Math.round(y) - 1, 3, 2); } if (!this.on || V.tinta) return; const q = this.t % this.per - (this.per - this.lig), e = Math.min(1, q / 7, (this.lig - q) / 10); if (e <= 0) return; spr("coisd", 7, x + Math.sin(this.t * .7), y, !!(this.t & 8), { esc: e * this.h / 58, alfa: .88 }); }
}
class ValvDg { // roda de ferro na parede: fecha o vapor
  constructor(x, y, o) { Object.assign(this, { x, y, id: o.id, raio: 24, t: 0, g: 0, longe: true, largo: true }); if (J.jog && J.jog.x > x + 200) this.foi = 1; }
  usar() { if (this.foi) return false; this.foi = 1; (J.valvDg = J.valvDg || {})[this.id] = 1; Som.fx("alavanca"); Som.fx("rangeg", .5); J.pontos += 5; J.aviso(P("VAPOR FECHADO!", "STEAM IS OFF!")); return true; }
  passo() { const j = J.jog; if (this.foi) { if (this.g < 9) this.g += .16; return; } if (Math.abs(j.x - this.x) < 24 && Math.abs(j.y - this.y) < 30) J.dicaUsar = { x: this.x, y: this.y - 54 }; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y - 32, k = V.c; if (!V.tinta) { k.fillStyle = "#1c1414"; k.fillRect(Math.round(x) - 4, Math.round(y), 8, 34); k.fillStyle = "#8c5c2c"; k.fillRect(Math.round(x) - 3, Math.round(y), 3, 34); } sprM("coisdp", 6, x, y, false, { giro: this.g }); if (!this.foi && !V.tinta && J.t & 16) halo(x, y, 16, "#ff6c4c"); }
}
class SacoDg { // saco de areia pendurado: balança quando alguém passa, e despenca
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, est: "pende", t: x % 60 | 0, vy: 0, a: 0, largo: true, sempre: !!(o && o.ja), proj: true }); if (o && o.ja) { this.est = "treme"; this.t = -(o.d || 0); } }
  partes() { return this.est === "pende" ? [[this.x, this.y, 12, 34]] : []; }
  levar() { if (this.est !== "pende") return false; this.est = "cai"; this.t = 0; Som.fx("corda"); return true; }
  passo() {
    this.t++; const j = J.jog, e = this.est; if (e === "pende") { if (Math.abs(j.x + j.vx * 14 - this.x) < 20 && j.y > this.y && j.y < this.y + 190) { this.est = "treme"; this.t = 0; Som.fx("corda", .6); } return; }
    if (e === "treme") { if (this.t > 26) { this.est = "cai"; this.t = 0; } return; }
    if (e === "cai") { const ya = this.y; this.vy = Math.min(6.4, this.vy + .3); this.y += this.vy; const p = J.mapa.piso(this.x, ya - 2, this.y + 1, true, true); if (acertou({ x: this.x, y: this.y - 14 }, 12, 14) && j.ferir(8, this.x, true)) return this.abre(); J.golpe(this.x, this.y, 13, 20, "chute", 5, 1); if (p != null && this.t > 4) { this.y = p; this.abre(); } else if (this.y > J.mapa.h * T) this.morto = true; }
  }
  abre() { this.morto = true; Som.fx("areia"); Som.fx("caixa", .4); J.trem(3); jorra(this.x, this.y - 10, 22, 3, AREIA_D, { tam: 3, vida: 50 }); J.novo(new MonteDg(this.x, this.y)); }
  desenhar(c) { const s = this.est === "treme" && this.t > 0 ? (J.t & 2 ? 2 : -2) : 0, x = this.x - c.x + s, y = this.y - c.y; if (x < -30 || x > V.W + 30) return; if (this.est !== "cai" && !V.tinta) { V.c.fillStyle = "#6c5430"; V.c.fillRect(Math.round(x), Math.round(this.y0 - c.y) - 210, 2, 176); } if (this.est === "cai" && !V.tinta) { const p = J.mapa.piso(this.x, this.y, this.y + 220, true, true); if (p != null) { V.c.fillStyle = "rgba(8,4,8,.5)"; V.c.fillRect(Math.round(x) - 11, Math.round(p - c.y) - 2, 22, 3); } } spr("coisd", 9, x, y, false, this.est === "pende" ? { giro: Math.sin(this.t * .03) * .05 } : undefined); }
}
class MonteDg { constructor(x, y) { Object.assign(this, { x, y, t: 0, longe: true }); } passo() { if (++this.t > 400) this.morto = true; } desenhar(c) { if (V.tinta || this.t > 370 && this.t & 2) return; const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); for (let i = 0; i < 6; i++) { k.fillStyle = AREIA_D[i < 2 ? 0 : i < 4 ? 1 : 2]; k.fillRect(x - 4 - i * 3, y - 6 + i, 8 + i * 6, 1); } } }
class BalaoDg extends Elevador { // fardo de balão pendurado no trilho: sobe e desce
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -80 || x > V.W + 80) return; if (!V.tinta) for (let i = Math.round(y) - 36; i > -8; i -= 5) { k.fillStyle = i / 5 & 1 ? "#8c6c3c" : "#c8a060"; k.fillRect(Math.round(x), i - 5, 2, 5); } spr("obj_dirig", 5, x, y + 61); }
}
class CeuDg { // rombo no casco: a tempestade passando lá embaixo
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, t: 0, longe: true, largo: true, sempre: true }); }
  passo() { this.t++; const j = J.jog; if (this.t % 90 === 0 && j.x > this.x0 - 160 && j.x < this.x1 + 160) Som.fx("ventania", .14); if (this.t % 3 === 0 && j.x > this.x0 - 200 && j.x < this.x1 + 200) J.fx(0, sorte(this.x0, this.x1), this.y + sorte(10, 60), { cor: "#a88cff", tam: 2, vx: -2.4, vy: -1.6, g: 0, vida: 26 }); }
  desenhar(c) {
    if (V.tinta) return; const k = V.c, a = Math.max(0, Math.round(this.x0 - c.x)), b = Math.min(V.W, Math.round(this.x1 - c.x)), y = Math.round(this.y - c.y); if (b <= a || y > V.H) return; k.save(); k.beginPath(); k.rect(a, y, b - a, V.H - y); k.clip(); const g = ["#241048", "#2c1458", "#3a1c70", "#4c2888", "#5c34a0"]; for (let i = 0; i < 5; i++) { k.fillStyle = g[i]; k.fillRect(a, y + i * 16, b - a, i > 3 ? 200 : 16); }
    if ((this.t % 210) < 6) { k.fillStyle = "rgba(220,200,255,.35)"; k.fillRect(a, y, b - a, 200); } for (let i = 0; i < 7; i++) { const X = ((i * 97 - this.t * (1.4 + i % 3 * .7)) % 620 + 620) % 620 - 90; nuvemC(i % 2, X, y + 20 + i * 11 % 46, .7 + i % 3 * .25, .8, i & 1, true); } k.restore();
    k.fillStyle = "#0c0608"; for (let i = 0; i < 9; i++) { k.fillRect(Math.round(this.x0 - c.x) + i * 3, y - 1, 3, 14 - i * 11 % 12); k.fillRect(Math.round(this.x1 - c.x) - 3 - i * 3, y - 1, 3, 12 - i * 7 % 11); }
  }
}
class LampDg { // giroflex vermelho de alarme
  constructor(x, y, o) { Object.assign(this, { x, y, t: x | 0, longe: true, largo: true, sempre: false, som: o && o.som }); }
  passo() { this.t++; if (this.som && this.t % 150 === 0 && Math.abs(J.jog.x - this.x) < 220) Som.fx("alerta", .12); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, l = (this.t >> 4) % 3 === 0; if (x < -30 || x > V.W + 30) return; spr("coisd", l ? 4 : 5, x, y); if (l && !V.tinta) halo(x, y - 14, 26, "#ff3c24"); }
}
class NaveDg { constructor(x, y) { Object.assign(this, { x, y, t: 0, longe: true, largo: true }); } passo() { this.t++; if (this.t % 40 === 0) J.fx(14, this.x - 40, this.y - 16, { vy: -.6, vida: 40, esc: .6 }); } desenhar(c) { spr("naved", 7, this.x - c.x, this.y - c.y + 2); } } // o avião verde, estacionado

// ------------------------------------------------------------------ os bichos presos
class LokiDg extends KosmoHg { // acorrentado; solto, arromba escotilha com o escudo
  constructor(x, y, o) { super(x, y, o); this.s1 = "loki"; this.s2 = "loki2"; }
  usar() { if (this.est) return false; this.est = 1; this.t = 0; this.atravessa = false; Som.fx("corrente"); Som.fx("loki"); J.trem(4); J.pontos += 10; for (const d of [-40, 40]) jorra(this.x + d, this.y - 20, 8, 3, ACO_H, { tam: 2, vida: 34 }); J.aviso(P("LOKICERATOPS SOLTO! SUBA NELE: ESCOTILHA NENHUMA SEGURA ESSE ESCUDO.", "LOKICERATOPS IS FREE! CLIMB ON: NO HATCH CAN STOP THAT FRILL.")); return true; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -110 || x > V.W + 110) return; spr("lokic", this.est === 0 ? (this.t % 200 > 150 ? 10 : 8) : this.est === 4 ? (this.t < 100 ? 10 : 8) : this.dx ? Math.floor(this.an * 1.6) & 7 : this.est === 2 ? 9 : 8, x, y, this.est === 3); if (!this.est && !V.tinta) for (const [ax, bx] of [[34, 62], [-24, -56]]) for (let i = 0; i <= 9; i++) { const f = i / 9; V.c.fillStyle = i & 1 ? "#a8b0b8" : "#4c545c"; V.c.fillRect(Math.round(x + ax + (bx - ax) * f), Math.round(y - 44 * (1 - f) + Math.sin(f * 3.1) * 8) - 3, 4, 3); } if (this.est === 1 && !this.v && !V.tinta && J.t & 16) J.seta(Math.round(x - 6), Math.round(y - 100), true); }
}
class EscoDg extends PortaHg { // escotilha redonda de submarino
  constructor(x, y, o) { super(x, y, o); this.cor = FERRO_D; }
  partes() { return this.foi ? [] : [[this.x, this.y, 28, 86]]; }
  desenhar(c) { if (this.foi) return; const x = this.x - c.x + (this.tr ? (J.t & 2 ? 1 : -1) : 0), y = this.y - c.y + 3, k = V.c; if (!V.tinta) { k.fillStyle = "#180c0c"; k.fillRect(Math.round(x) - 31, Math.round(y) - 190, 62, 112); k.fillStyle = "#4c1814"; k.fillRect(Math.round(x) - 28, Math.round(y) - 190, 56, 110); k.fillStyle = "#7c2c1c"; for (let i = 0; i < 6; i++) k.fillRect(Math.round(x) - 28, Math.round(y) - 184 + i * 18, 56, 2); } spr("obj_dirig", 0, x, y); if (V.tinta) return; const n = Math.floor((1 - this.hp / this.H) * 6); for (let i = 0; i < n; i++) { const a = Math.round(x - 20 + i * 29 % 40), b = Math.round(y - 70 + i * 37 % 60); k.fillStyle = "#100808"; k.fillRect(a, b, 7, 4); k.fillStyle = "#c8a878"; k.fillRect(a, b + 4, 7, 1); } }
}
class GaiolaDg { // filhote de Quetzalcoatlus preso: o adulto é aquele que ajudou no céu
  constructor(x, y, o) { Object.assign(this, { x, y, est: 0, t: x % 90 | 0, raio: 40, fala: 0, largo: true, longe: true }); if (J.jog && J.jog.x > x + 90) this.est = 2; }
  usar() { if (this.est) return false; this.abre(); return true; }
  partes() { return this.est ? [] : [[this.x, this.y, 40, 74]]; }
  levar() { if (this.est) return false; this.abre(); return true; }
  abre() { this.est = 1; this.t = 0; J.filhDg = (J.filhDg || 0) + 1; J.pontos += 15; Som.fx("jaula"); Som.fx("quetz", .4); J.trem(3); jorra(this.x, this.y - 40, 12, 2.6, METAL_H, { tam: 2, vida: 30 }); J.novo(new FilhoDg(this.x, this.y - 40)); if (J.filhDg === 3) { J.novo(new Item(this.x, this.y - 90, 7, { cai: 1 })); J.aviso(P("TODOS OS FILHOTES SOLTOS! A MÃE VAI GOSTAR DE SABER.", "ALL THE CHICKS ARE FREE! THEIR MOTHER WILL BE GLAD.")); } else if (J.filhDg === 1) J.aviso(P("UM FILHOTE DE QUETZALCOATLUS! TEM MAIS DOIS PRESOS.", "A QUETZALCOATLUS CHICK! THERE ARE TWO MORE.")); }
  passo() { this.t++; const j = J.jog; if (this.est) return; if (Math.abs(j.x - this.x) < 40 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 100 }; if (this.t % 200 === 60 && Math.abs(j.x - this.x) < 200) { this.fala = 70; Som.fx("quetz", .12); } if (this.fala > 0) this.fala--; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -70 || x > V.W + 70) return; spr("obj_dirig", this.est ? 4 : 3, x, y); if (!this.est) { bichoC(4 + (this.t >> 3 & 3), x + 2, y - 42, J.jog.x > this.x, { esc: .42 }); if (!V.tinta) for (let i = -30; i <= 30; i += 10) { V.c.fillStyle = "#14100e"; V.c.fillRect(Math.round(x) + i - 1, Math.round(y) - 66, 3, 48); V.c.fillStyle = "#6c6860"; V.c.fillRect(Math.round(x) + i - 1, Math.round(y) - 66, 1, 48); } } if (this.fala > 0 && !V.tinta) balao(x, y - 92, P("PIU!", "PEEP!")); }
}
class FilhoDg { // dá uma volta em cima da turma e some
  constructor(x, y) { Object.assign(this, { x, y, t: 0, a: 0, naFrente: true, sempre: true, largo: true }); }
  passo() { this.t++; const j = J.jog, X = this.t < 260 ? j.x + Math.cos(this.t * .05) * 50 : this.x + 6, Y = this.t < 260 ? j.y - 78 + Math.sin(this.t * .1) * 10 : this.y - 4; this.dx = X - this.x; this.x += lim(X - this.x, -4, 4); this.y += lim(Y - this.y, -3, 3); if (this.t % 80 === 30) Som.fx("quetz", .1); if (this.t > 340) this.morto = true; }
  desenhar(c) { bichoC(4 + (this.t >> 2 & 3), this.x - c.x, this.y - c.y, this.dx > 0, { esc: .42 }); }
}

// ------------------------------------------------------------------ a General, agora a pé
Object.assign(FERA, {
  genedg: { mw: 9, alt: 44, res: 1e9, v: 1.25, cor: 5, dano: 9, cab: [16, 40], corpo: 22, vida: [30, 46, 48], couro: .62, voz: "choque", voz2: "choque", nome: P("A GENERAL", "THE GENERAL"), q: CHQ },
  tiranq: { mw: 40, alt: 78, res: 1e9, v: 1.15, cor: 4.3, dano: 12, cab: [88, 76], corpo: 112, vida: [100, 148, 146], couro: .55, voz: "tirq", voz2: "tirq2", nome: P("TIRANQUILÓPTERO", "TYRANKYLOPTERUS"), q: CHQ }
});
class GeneDg extends Chefao {
  constructor(x, y, o) { super(x, y, "genedg", { fim: b => b.foge_() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], y0: y, calma: 44, semCauda: 1, margem: 22, largo: true, sempre: true, seq: -1, falaT: 0, folha: "general2", est: "espera" }); }
  get fora() { return this.vd <= 0; } get furia() { return this.vd < this.vidaMax * .45 ? 1 : 0; }
  diz(s) { this.fala = s; this.falaT = 120; }
  partes() { return /espera|entra/.test(this.est) || this.vd <= 0 ? [] : [[this.x, this.y, 13, this.est === "cansa" ? 36 : 46]]; }
  levar(t, f, d) {
    if (/espera|entra/.test(this.est)) return false; if (/flash|rede/.test(t) && this.vd > 0) { if (this.cego > J.t) return true; this.cego = J.t + 420; Som.fx("gritom", .5); espera_(this, "cansa"); return true; }
    if (this.est === "guarda" && this.vd > 0 && !/bomba|missil|fogo/.test(t)) { Som.fx("choque", .3); fagulha(this.x + this.dir * 16, this.y - 34, 6, 2.6, RAIO_D); if (J.t - (this.vol || 0) > 22) { this.vol = J.t; J.novo(new VoltaDg(this.x + this.dir * 18, this.y - 37, this.dir)); } return true; }
    if (this.est === "cansa" && this.vd > 0) { const T0 = this.t; this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") { this.est = "cansa"; this.t = T0; } return ok; } return super.levar(t, f, d);
  }
  passo() { if (this.falaT > 0) this.falaT--; if (this.vd > 0 && this.est !== "espera") muniCai(this); super.passo(); }
  e_espera(dx, a, v, j) { this.escondido = true; if (j.x < this.A[0] + 130 || j.x > this.A[1] || !j.chao || j.est === "morto" || Math.abs(j.y - this.y0) > 90) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && e.x > this.A[0] - 260 && e.x < this.A[1] + 60) e.morto = true; this.escondido = false; this.x = this.A[1] + 50; this.dir = -1; espera_(this, "entra"); }
  aoEntrar() { this.diz(P("VOCÊS DE NOVO?!", "YOU AGAIN?!")); J.aviso(P("A GENERAL, SEM ROBÔ E COM DOIS BASTÕES. CUIDADO: ELA DEVOLVE TIRO.", "THE GENERAL, NO ROBOT, TWO BATONS. CAREFUL: SHE SENDS SHOTS BACK.")); }
  e_ruge(dx) { if (this.t === 1) { this.diz(P("CHEGA DE BRINCADEIRA!", "ENOUGH PLAYING!")); J.novo(new Item((this.A[0] + this.A[1]) / 2, J.cam.y + 10, 0, { cai: 1 })); } this.vx = 0; this.encara(dx); this.grav(); if (this.t > 50) espera_(this, "fumo"); } q_ruge() { return 7; }
  e_morde() { this.seq++; espera_(this, this.escolhe(60)); }
  escolhe() { const L = [["avanca", "giro", "guarda", "salto"], ["salto", "avanca", "guarda", "giro", "fumo"]][this.furia]; return L[this.seq % L.length]; }
  e_avanca(dx, a, v, j) { const K = Math.round(34 / v), t = this.t; this.grav(); if (t < K) { this.vx = 0; this.encara(dx, 6); if (t % 6 === 0) fagulha(this.x + this.dir * 14, this.y - 8, 2, 1.4, RAIO_D); if (t === 2 && !this.d1) { this.d1 = 1; J.aviso(P("BASTÃO BAIXO: ELA VAI CORRER. PULE!", "LOW BATON: SHE IS GOING TO DASH. JUMP!")); } return; } if (t === K) Som.fx("lanca"); this.vx = this.dir * 4.8 * v; if (t % 3 === 0) J.fx(14, this.x - this.dir * 12, this.y - 2, { esc: .5 }); if (!this.pg && Math.abs(dx - this.dir * 10) < 20 + j.mw && j.y > this.y - 30 && j.ferir(9, this.x, true)) this.pg = 1; if (t > K + 40 || this.dir < 0 ? this.x <= this.A[0] + 26 || t > K + 40 : this.x >= this.A[1] - 26) { this.pg = 0; espera_(this, "cansa"); } } q_avanca() { return this.t < 34 / vel_() ? 4 : 1; }
  e_giro(dx, a, v, j) { const K = Math.round(32 / v), t = this.t; this.grav(); if (t < K) { this.vx = 0; this.encara(dx, 6); if (t === 2 && !this.d2) { this.d2 = 1; J.aviso(P("BASTÕES CRUZADOS: LÁ VEM O GIRO. ABAIXE!", "CROSSED BATONS: HERE COMES THE SPIN. DUCK!")); } return; } if (t % 12 === 0) Som.fx("choque", .25); this.vx = lim(dx / 20, -2.2, 2.2) * v; if (t % 3 === 0) fagulha(this.x + (t % 2 ? 26 : -26), this.y - 38, 1, 1.4, RAIO_D); if (a < 27 + j.mw && Math.abs(j.y - this.y) < 50 && j.y - j.alt < this.y - 31) j.ferir(8, this.x, true); if (t > K + 72) espera_(this, "cansa"); } q_giro() { return this.t < 32 / vel_() ? 5 : 2; }
  e_salto(dx, a, v, j) { const K = Math.round(28 / v), t = this.t; if (t < K) { this.vx = 0; this.grav(); this.encara(dx, 6); return; } if (t === K) { this.vy = -6.6; this.y -= 2; this.chao = false; this.vx = lim(dx / 46, -4.4, 4.4); Som.fx("pulo"); } this.grav(); if (this.chao && t > K + 6) { J.trem(8); Som.fx("choque"); Som.fx("trovao", .4); J.fx(9, this.x, this.y - 10, { vida: 10 }); if (Math.abs(j.x - this.x) < 22 && j.y > this.y - 30) j.ferir(9, this.x, true); for (const d of [-1, 1]) J.novo(new OndaDg(this.x + d * 14, this.y, d)); if (!this.d3) { this.d3 = 1; J.aviso(P("ONDA DE CHOQUE NO CHÃO: PULE!", "SHOCK WAVE ON THE FLOOR: JUMP!")); } espera_(this, "pousa"); } } q_salto() { return this.t < 28 / vel_() ? 4 : 3; }
  e_pousa() { this.vx = 0; this.grav(); if (this.t > 34) espera_(this, "cansa"); } q_pousa() { return 4; }
  e_guarda(dx) { this.encara(dx, 6); this.vx = 0; this.grav(); if (this.t === 3) { Som.fx("choque", .3); if (!this.d4) { this.d4 = 1; J.aviso(P("ELA ESTÁ DEVOLVENDO OS TIROS! ESPERE.", "SHE IS SENDING SHOTS BACK! WAIT.")); } } if (this.t > 86) espera_(this, "avanca"); } q_guarda() { return 5; }
  e_fumo(dx, a, v, j) { this.vx = 0; this.encara(dx, 6); this.grav(); if (this.t === 10) { Som.fx("apitob"); this.diz(P("FUMAÇA!", "SMOKE!")); } if (this.t === 30) for (const d of [-60, 46]) J.novo(new GranDg(lim(j.x + d, J.trava[0] + 20, J.trava[1] - 20), J.cam.y - 6, 0, 1)); if (this.t > 70) espera_(this, "anda"); } q_fumo() { return 6; }
  e_cansa() { this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > [104, 86, 74][J.dif]) espera_(this, "anda"); } q_cansa() { return this.dor > 0 ? 8 : 9; }
  e_tonta() { espera_(this, "cansa"); }
  quadro() { if (this.vd <= 0) return 9; const g = this["q_" + this.est]; return g ? g.call(this) : this.dor > 0 ? 8 : this.est === "entra" && !this.vx ? 7 : 0; }
  desenhar(c) { if (this.escondido || this.est === "espera") return; const x = this.x - c.x, y = this.y - c.y + 1, anda = Math.abs(this.vx) > .1 && /anda|entra/.test(this.est), q = this.quadro(); spr(anda ? "general" : "general2", anda ? Math.floor(this.an * 2.6) & 7 : q, x, y, this.est === "giro" && this.t & 4 ? this.dir > 0 : this.dir < 0, this.pisca & 1 ? { tinta: "#ffffff" } : undefined); if (V.tinta) return; if (this.est === "giro" && this.t > 30) sprM("coisdp", 3, x, y - 34, false, { esc: 1 + (this.t & 2) * .1, alfa: .6 }); if (/guarda/.test(this.est)) halo(x + this.dir * 12, y - 36, 15, "#7cc4ff"); if (this.est === "cansa" && this.vd > 0) J.fx && this.t % 26 === 0 && J.fx(5, this.x, this.y - 50, { vida: 26 }); if (this.falaT > 0 && this.vd > 0) balao(x, y - 62, this.fala); }
  foge_() { J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; this.morto = true; for (const e of J.ents) if (e instanceof GranDg || e instanceof FumoDg || e instanceof OndaDg || e instanceof VoltaDg) e.morto = true; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new SobeDg(this.x, this.y, this.dir)); J.novo(new Item(this.x - 60, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + 50, J.cam.y + 10, 1, { cai: 1 })); }
}
class SobeDg { // ela puxa a alavanca e some pela corda
  constructor(x, y, d) { Object.assign(this, { x, y, d, t: 0, naFrente: true, sempre: true, largo: true }); }
  passo() { this.t++; if (this.t === 40) { Som.fx("corda"); J.trem(6); } if (this.t === 90) { Som.fx("tirq", .6); J.trem(10); J.aviso(P("ALGUMA COISA ENORME SAIU DE DENTRO DO TANQUE VERDE...", "SOMETHING HUGE JUST CAME OUT OF THE GREEN TANK...")); } if (this.t > 40) this.y -= 2.4; if (this.y < J.cam.y - 80) this.morto = true; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.t > 26 && !V.tinta) { V.c.fillStyle = "#c8a060"; V.c.fillRect(Math.round(x), -4, 2, Math.max(0, Math.round(y) - 40)); } spr("general2", this.t < 26 ? 6 : 11, x, y, this.d < 0); if (!V.tinta) balao(x, Math.max(20, y - 62), P("ENTÃO CONHEÇAM O MEU BICHO NOVO!", "THEN MEET MY NEW PET!")); }
}
class VoltaDg { constructor(x, y, d) { Object.assign(this, { x, y, d, t: 0, proj: true }); Som.fx("lanca", .3); } passo() { this.t++; this.x += this.d * 3.2 * Math.sqrt(vel_()); if (this.t % 4 === 0) fagulha(this.x, this.y, 1, 1, RAIO_D); if (acertou(this, 7, 5) && J.jog.ferir(5, this.x) || J.mapa.cheio(this.x, this.y) || this.t > 110) this.morto = true; } desenhar(c) { if (V.tinta) return; const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); halo(x, y, 11, "#7cc4ff"); V.c.fillStyle = "#ffffff"; V.c.fillRect(x - 5, y - 1, 10, 3); V.c.fillStyle = "#7cc4ff"; V.c.fillRect(x - 7 * this.d, y, 5, 1); } }
class OndaDg { // onda elétrica rente ao chão
  constructor(x, y, d) { Object.assign(this, { x, y, d, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.x += this.d * 2.7 * Math.sqrt(vel_()); if (acertou({ x: this.x, y: this.y - 8 }, 8, 9) && J.jog.ferir(7, this.x) || J.trava && (this.x < J.trava[0] || this.x > J.trava[1]) || this.t > 80) this.morto = true; }
  desenhar(c) { if (V.tinta) return; const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), k = V.c; halo(x, y - 8, 13, "#7cc4ff"); for (let i = 0; i < 3; i++) { let X = x + (i - 1) * 5, Y = y; for (let q = 0; q < 5; q++) { k.fillStyle = q & 1 ? "#ffffff" : "#7cc4ff"; k.fillRect(X, Y - 4, 2, 4); X += ruido1(i * 9 + q * 5 + this.t) > .5 ? 2 : -2; Y -= 4; } } }
}

// ------------------------------------------------------------------ o Tiranquilóptero: a clava quebra o chão, as asas atravessam o porão e o dirigível começa a cair
class TirqDg extends Chefao {
  constructor(x, y, o) { super(x, y, "tiranq", { caiu: P("O TIRANQUILÓPTERO DORMIU! E O DIRIGÍVEL VAI POUSAR SOZINHO, QUER QUEIRA QUER NÃO.", "THE TYRANKYLOPTERUS IS ASLEEP! AND THE AIRSHIP IS LANDING, LIKE IT OR NOT.") }); Object.assign(this, { y0: y, calma: 46, margem: 84, semCauda: 1, lascas: FERRO_D, largo: true, sempre: true, seq: -1, olho: .8, cai: 0, avisoCorre: P("ELE VAI CORRER! SUBA NA PASSARELA DE CIMA.", "HE IS GOING TO CHARGE! GET ON THE HIGH WALKWAY.") }); }
  acorda() { super.acorda(); this.turb = J.ents.find(e => e instanceof TurbHv && e.manual); }
  get ar() { return /sobe|passa|segue|desce|cai$/.test(this.est); }
  partes() { const e = this.est, d = this.dir; if (e === "entra") return []; return this.ar ? [[this.x, this.y, 70, 54], [this.x + d * 80, this.y - 24, 30, 40]] : [[this.x, this.y, 48, 78], [this.x + d * 84, this.y - (/tonta|cansa|dorm/.test(e) ? 18 : 46), 26, 46], [this.x - d * 74, this.y - 36, 34, 32]]; }
  levar(t, f, d) { if (this.ar && /flash|rede/.test(t) && this.vd > 0) { if (this.cego > J.t) return true; this.cego = J.t + 400; this.vy = 2; espera_(this, "cai"); return true; } if (this.est === "cansa" && this.vd > 0 && !/flash|rede/.test(t)) { const T0 = this.t; this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") { this.est = "cansa"; this.t = T0; } return ok; } const ok = super.levar(t, f, d); if (this.vd <= 0) { this.margem = 84; } return ok; }
  passo() {
    if (this.vd > 0 && !/entra/.test(this.est)) muniCai(this);
    if (this.vd <= 0 && this.y < this.y0) { this.vy = Math.min(7, (this.vy || 0) + .3); this.y = Math.min(this.y0, this.y + this.vy); if (this.y >= this.y0) { J.trem(12); Som.fx("estrondo"); } }
    if (this.vd > 0 && this.cai) { this.cai++; if (this.cai % 34 === 0) J.trem(1.6); if (this.cai % 400 === 120 && this.turb) { const l = this.lad = -(this.lad || -1); this.turb.aciona(l); this.fila = [this.cai + 40, this.cai + 96].map(t => [t, l]); if (this.cai < 200) J.aviso(P("O DIRIGÍVEL ESTÁ INCLINANDO! OLHA OS FARDOS!", "THE AIRSHIP IS TILTING! WATCH THE BALES!")); } if (this.fila) this.fila = this.fila.filter(([t, l]) => { if (this.cai < t) return true; J.novo(new FardoDg(l > 0 ? J.trava[0] + 12 : J.trava[1] - 12, this.y0, l)); return false; }); }
    super.passo();
  }
  aoEntrar() { J.aviso(P("CABEÇA DE TIRANOSSAURO, CLAVA DE ANQUILOSSAURO, ASA DE PTEROSSAURO. QUEM TEVE ESSA IDEIA?", "TYRANNOSAUR HEAD, ANKYLOSAUR CLUB, PTEROSAUR WINGS. WHOSE IDEA WAS THIS?")); }
  aoRugir() { const m = (J.trava[0] + J.trava[1]) / 2; if (this.furia >= 1 && !this.deu) { this.deu = 1; J.novo(new Item(m, J.cam.y + 40, 7, { cai: 1 })); J.novo(new Item(m + 40, J.cam.y + 40, 0, { cai: 1 })); } if (this.furia === 2 && !this.deu2) { this.deu2 = 1; this.cai = 1; Som.fx("alerta"); J.trem(14); J.aviso(P("ELE FUROU OS BALÕES! O DIRIGÍVEL ESTÁ CAINDO!", "HE POPPED THE BALLOONS! THE AIRSHIP IS GOING DOWN!")); J.novo(new Item(m - 40, J.cam.y + 40, 1, { cai: 1 })); J.novo(new Item(m - 80, J.cam.y + 40, 7, { cai: 1 })); } }
  escolhe() { const L = [["clava", "cisca", "osso"], ["voa", "clava", "cisca", "osso", "clava"], ["mergulho", "clava", "voa", "cisca", "osso"]][this.furia]; return L[this.seq % L.length]; }
  // a clava
  e_clava(dx, a, v, j) { const k = Math.round(46 / v), t = this.t; if (t < k - 14) { this.encara(dx, 10); this.vx = a > 120 ? this.dir * 1.5 : 0; this.an += .06; } else this.vx = 0; this.grav(); if (t === 3) Som.fx("tirq2", .6); if (t === k) { const X = this.x + this.dir * 52; J.trem(14); Ctl.vibra(180); Som.fx("estrondo"); Som.fx("lataria"); if (Math.abs(j.x - X) < 44 + j.mw && j.y > this.y - 62 && j.ferir(13, this.x, true)) j.vy = -4.4; for (const d of [-1, 1]) J.novo(new Abalo(X + d * 26, this.y, d, { v: 2.5, vida: 74, dano: 8 })); J.novo(new FuroDg(X, this.y0)); if (!this.d1) { this.d1 = 1; J.aviso(P("A CLAVA FUROU O CHÃO! O VENTO DO BURACO JOGA A GENTE PARA CIMA.", "THE CLUB PUNCHED THROUGH THE FLOOR! THE WIND IN THE HOLE THROWS YOU UP.")); } } if (t > k + 40) { if (this.furia && !this.rep) { this.rep = 1; this.dir = Math.sign(dx) || 1; this.t = Math.round(14 / v); } else { this.rep = 0; espera_(this, "cansa"); } } }
  q_clava() { const k = Math.round(46 / (vel_() * (1 + this.furia * .09))); return this.t < k - 14 && this.vx ? Math.floor(this.an * 1.5) & 7 : this.t < k ? 13 : this.t < k + 24 ? 14 : 12; }
  // os ossos das costas
  e_osso(dx, a, v, j) { const k = Math.round(38 / v), t = this.t, n = 4 + this.furia; this.vx = 0; this.encara(dx, 10); this.grav(); if (t === 3) { Som.fx("tirq", .6); if (!this.d2) { this.d2 = 1; J.aviso(P("OS ESPINHOS DAS COSTAS ESTÃO VOANDO! FIQUE NO ESPAÇO ENTRE ELES.", "THE SPIKES ON HIS BACK ARE FLYING! STAND IN THE GAPS.")); } } for (let i = 0; i < n; i++) if (t === k + i * 9) { Som.fx("lanca", .4); J.novo(new OssoDg(this.x + sorte(-40, 40), this.y - 82, lim(j.x + (i - (n - 1) / 2) * 62 + sorte(-8, 8), J.trava[0] + 14, J.trava[1] - 14), this.y0)); } if (t > k + n * 9 + 34) espera_(this, "cansa"); } q_osso() { return this.t < 30 ? 10 : (this.t >> 2) & 1 ? 16 : 9; }
  // o voo de um lado ao outro
  e_voa(dx, a, v, j) { this.vx = 0; this.grav(); if (this.t === 4) Som.fx("tirq"); if (this.t > 36 / v) { this.modo = "voa"; this.nv = 0; espera_(this, "sobe"); Som.fx("asa"); } } q_voa() { return this.t < 16 ? 10 : 15; }
  e_mergulho(dx, a, v, j) { this.vx = 0; this.grav(); if (this.t === 4) Som.fx("tirq"); if (this.t > 30 / v) { this.modo = "mergulha"; this.nv = 0; espera_(this, "sobe"); Som.fx("asa"); } } q_mergulho() { return this.t < 14 ? 10 : 15; }
  e_sobe(dx, a, v, j) { const A = J.trava, m = this.modo === "mergulha", t = this.t; this.chao = false; this.y = Math.max(this.y0 - 128, this.y - 2.9); if (t % 18 === 0) Som.fx("asa", .5); if (m) { this.dir = Math.sign(dx) || 1; this.x += lim(dx, -2.6, 2.6) * v; if (t > 50) espera_(this, "segue"); return; } this.margem = -150; const s = this.lado = this.lado && t > 1 ? this.lado : this.x < (A[0] + A[1]) / 2 ? -1 : 1; this.dir = s; this.x += s * Math.min(5, t * .12); if (this.x < A[0] - 120 || this.x > A[1] + 120) espera_(this, "passa"); }
  q_sobe() { return [20, 21, 22, 21][(this.t >> 3) & 3]; }
  e_passa(dx, a, v, j) { // baixo: abaixe. Alto: saia de baixo dos espinhos
    const A = J.trava, K = Math.round(52 / v), t = this.t, s = this.lado; if (t === 1) { this.alto = (this.nv + (this.furia > 1 ? 1 : 0)) % 2; this.dir = -s; this.x = s < 0 ? A[0] - 130 : A[1] + 130; this.y = this.y0 - (this.alto ? 108 : 33); this.k = 0; if (!this.alto && !this.d3) { this.d3 = 1; J.aviso(P("ELE VAI PASSAR RASPANDO! DESÇA DA PASSARELA E ABAIXE.", "HE IS COMING IN LOW! GET OFF THE WALKWAY AND DUCK.")); } } if (t < K) { if (t % 16 === 1) Som.fx("alerta", .16); return; } if (t === K) Som.fx("tirq2"); this.x += this.dir * 4.7 * v; this.y += Math.sin(t * .2) * .3; if (t % 22 === 0) Som.fx("asa", .4); J.trem(.8);
    if (this.alto) { const q = Math.floor((s < 0 ? this.x - A[0] : A[1] - this.x) / 96); if (q > this.k && q < 6) { this.k = q; J.novo(new OssoDg(this.x, this.y - 6, this.x + this.dir * 14, this.y0, 1)); } if (Math.abs(j.x - this.x) < 80 + j.mw && j.y - j.alt < this.y - 4 && j.y > this.y - 50) j.ferir(11, this.x, true); } else if (Math.abs(dx) < 88 + j.mw && j.y - j.alt < this.y - 3 && j.y > this.y - 56) j.ferir(12, this.x, true);
    if (s < 0 ? this.x > A[1] + 130 : this.x < A[0] - 130) { this.lado = -s; if (++this.nv < 2 + (this.furia > 1 ? 1 : 0)) espera_(this, "passa"); else espera_(this, "desce"); }
  } q_passa() { return this.t % 40 < 26 ? 23 : 21; }
  e_desce(dx, a, v) { const A = J.trava, s = this.lado, X = s < 0 ? A[0] + 96 : A[1] - 96; if (this.t === 1) { this.dir = -s; this.x = s < 0 ? A[0] - 120 : A[1] + 120; this.y = this.y0 - 90; } this.x += lim(X - this.x, -3.6, 3.6); if (Math.abs(X - this.x) < 60) this.y = Math.min(this.y0, this.y + 2.2); if (this.t % 16 === 0) Som.fx("asa", .4); if (this.y >= this.y0 && Math.abs(X - this.x) < 2) this.pousou(); } q_desce() { return this.y > this.y0 - 40 ? 20 : 21; }
  pousou() { this.y = this.y0; this.vy = 0; this.vx = 0; this.chao = true; this.margem = 84; J.trem(8); Som.fx("passo"); J.fx(14, this.x, this.y - 2); espera_(this, "cansa"); this.ab = 1; }
  // o mergulho
  e_segue(dx, a, v, j) { const K = Math.round(56 / v); this.y = this.y0 - 128 + Math.sin(this.t * .2) * 3; this.dir = Math.sign(dx) || 1; if (this.t < K - 14) this.x += lim(dx, -2.7, 2.7) * v; if (this.t % 16 === 0) Som.fx("asa", .4); if (this.t === 2 && !this.d4) { this.d4 = 1; J.aviso(P("A SOMBRA ESTÁ SEGUINDO VOCÊ! CORRA QUANDO ELA PARAR.", "THE SHADOW IS FOLLOWING YOU! RUN WHEN IT STOPS.")); } if (this.t > K) { this.vy = 3; Som.fx("tirq2"); espera_(this, "cai"); } } q_segue() { return [20, 21, 22, 21][(this.t >> 2) & 3]; }
  e_cai(dx, a, v, j) { this.vy = Math.min(8.5, (this.vy || 0) + .5); this.y += this.vy; if (this.y < this.y0) return; this.y = this.y0; this.vy = 0; this.chao = true; J.trem(14); Ctl.vibra(180); Som.fx("estrondo"); if (a < 76 + j.mw && j.y > this.y - 60 && j.ferir(12, this.x, true)) j.vy = -4; for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 60, this.y, d, { v: 2.4, vida: 50, dano: 7 })); if (this.modo === "mergulha" && ++this.nv < 2) { espera_(this, "sobe"); Som.fx("asa"); } else this.pousou(); } q_cai() { return 24; }
  bateu() { this.t = [0, 20, 40][J.dif]; J.novo(new SacoDg(lim(J.jog.x, J.trava[0] + 20, J.trava[1] - 20), J.cam.y + 20, { ja: 1, d: 20 })); }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > (this.ab ? [104, 86, 72] : [68, 54, 44])[J.dif]) { this.ab = 0; espera_(this, "anda"); } } q_cansa() { return this.dor > 0 ? 16 : this.ab ? (this.t < 20 ? 25 : 17) : 12; }
  desenhar(c) {
    const e = this.est, k = V.c; if (!V.tinta && this.vd > 0) { const y0 = Math.round(this.y0 - c.y); if (e === "passa" && this.t < 52 / vel_() && this.t & 8) { const y = Math.round(this.y - c.y) - 26, d = -this.lado, x = d > 0 ? 14 : V.W - 14; txt("!", x, y - 6, "verm", 2, "c"); k.fillStyle = "#ff5a34"; for (let i = 0; i < 9; i++) k.fillRect(Math.round(x + d * (14 + i * 14)) - 4, y, 8, 2); } if (/segue|cai/.test(e)) { k.fillStyle = J.t & 4 ? "rgba(255,90,52,.6)" : "rgba(8,4,12,.55)"; const w = e === "cai" ? 74 : 40 + Math.min(34, this.t); k.fillRect(Math.round(this.x - c.x) - w, y0 - 2, w * 2, 3); } }
    super.desenhar(c); if (this.cai && this.vd > 0 && !V.tinta && (this.cai >> 5) % 3 === 0) { k.fillStyle = "rgba(255,40,20,.09)"; k.fillRect(0, 0, V.W, V.H); }
  }
}
class OssoDg { // espinho de osso: sobe, cai no lugar marcado e fica fincado
  constructor(x, y, X, chao, solto) { Object.assign(this, { x, y, X, chao, t: 0, proj: true, sempre: true }); const n = solto ? 34 : 58; this.vx = (X - x) / n; this.g = .2; this.vy = solto ? 0 : (chao - 6 - y - .5 * .2 * n * n) / n; }
  passo() { this.t++; if (this.no) { if (this.t > this.no + 26) this.morto = true; return; } this.vy += this.g; this.x += this.vx; this.y += this.vy; if (acertou(this, 7, 9) && J.jog.ferir(7, this.x)) { this.morto = true; return; } if (this.y > this.chao - 6) { this.y = this.chao - 6; this.no = this.t; Som.fx("clique", .3); jorra(this.x, this.chao - 3, 5, 1.8, FERRO_D, { tam: 2, vida: 22 }); } }
  desenhar(c) { if (V.tinta || this.no && this.t > this.no + 16 && this.t & 2) return; const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (!this.no) { k.fillStyle = J.t & 4 ? "#ff5a34" : "#180c0c"; k.fillRect(Math.round(this.X - c.x) - 8, Math.round(this.chao - c.y) - 2, 16, 2); } for (let i = 0; i < 12; i++) { const w = Math.max(1, 5 - (i >> 1)); k.fillStyle = "#241c18"; k.fillRect(x - w - 1, y - 6 + i, w * 2 + 2, 1); k.fillStyle = i & 1 ? "#e8dcc0" : "#fff8e4"; k.fillRect(x - w, y - 6 + i, w * 2, 1); k.fillStyle = "#a89474"; k.fillRect(x + w - 1, y - 6 + i, 1, 1); } }
}
class FuroDg { // rombo da clava: o vento joga para cima
  constructor(x, y) { Object.assign(this, { x, y, t: 0, longe: false, sempre: true, naFrente: false }); const v = J.ents.filter(e => e instanceof FuroDg && !e.morto); if (v.length > 2) v[0].t = Math.max(v[0].t, 280); jorra(x, y - 6, 24, 4, FERRO_D, { tam: 3, vida: 50 }); }
  passo() { this.t++; const j = J.jog; if (this.t > 24 && this.t < 280) { if (this.t % 4 === 0) J.fx(0, this.x + sorte(-14, 14), this.y - 2, { cor: escolha(["#c8b4ff", "#8c6cf0", "#ffffff"]), tam: 2, vy: -sorte(2, 4), g: 0, vida: 22 }); if (Math.abs(j.x - this.x) < 15 && j.y > this.y - 4 && j.chao && !j.plat && j.est !== "morto") { j.ferir(6, this.x); j.vy = -6.4; j.chao = false; Som.fx("ventania", .5); } } if (this.t > 310) this.morto = true; }
  desenhar(c) { if (V.tinta) return; const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), w = Math.round(20 * Math.min(1, this.t / 5, (310 - this.t) / 24)); if (w < 2) return; k.fillStyle = "#0c0608"; k.fillRect(x - w - 3, y - 2, w * 2 + 6, 9); k.fillStyle = "#3a1c70"; k.fillRect(x - w, y, w * 2, 6); k.fillStyle = "#8c6cf0"; k.fillRect(x - w + 4, y + 2, w * 2 - 8, 3); k.fillStyle = "#e8dcff"; k.fillRect(x - (w >> 1) + (this.t * 3 % Math.max(1, w)), y + 3, 6, 1); for (let i = -w; i < w; i += 6) { k.fillStyle = i / 6 & 1 ? "#7c2c1c" : "#b0a898"; k.fillRect(x + i, y - 3 - (i * 7 & 3), 4, 4); } if (this.t < 280) halo(x, y, 18, "#8c6cf0"); }
}
class FardoDg extends MalaTo { // fardo vermelho escorregando no chão inclinado: pule
  desenhar(c) { if (this.abriu && this.t > this.abriu + 60 && this.t & 2) return; if (this.abriu) { spr("coisd", 10, this.x - c.x, this.y - c.y + 2, true, { alfa: .8 }); return; } spr("coisd", 10, this.x - c.x, this.y - c.y + 2 - (this.t >> 2 & 1), this.d < 0, { esc: 1.2 }); }
}

const jaFoiDg = jaFoiHg;
Object.assign(CRIAR, {
  bastdg: e => new BastDg(e.X, e.Y, e), fumadg: e => new FumaDg(e.X, e.Y, e), duonydg: e => new DuonyDg(e.X, e.Y, e), vapordg: e => new VaporDg(e.X, e.Y, e), valvdg: e => new ValvDg(e.X, e.Y, e), sacodg: e => new SacoDg(e.X, e.Y, e), balaodg: e => new BalaoDg(e.X, e.Y, e), ceudg: e => new CeuDg(e.X, e.Y, e), lampdg: e => new LampDg(e.X, e.Y, e), navedg: e => new NaveDg(e.X, e.Y),
  lokidg: e => new LokiDg(e.X, e.Y, e), escodg: e => new EscoDg(e.X, e.Y, e), gaioladg: e => new GaiolaDg(e.X, e.Y, e), genedg: e => jaFoiDg(e, () => new GeneDg(e.X, e.Y, e))
});

// ------------------------------------------------------------------ os fundos
PECAS.dirig = ["meio2_dirig", [[3, 0, 93, 115]], [[106, 31, 74, 84]], [[192, 3, 64, 112]], [[265, 25, 90, 90]], [[365, 33, 100, 82]], [[475, 15, 73, 100]]];
// luz por cima do fundo: tanque verde pulsando, lampião vermelho, relâmpago e pterossauro passando do lado de fora das janelas
const panDg = (n, C, cam, sobe, k, y, vy) => { const im = IMT(n); return im ? [panoX(im, cam, C.m, k, C.pa, C.pb), Math.min(0, Math.round(y + sobe * vy))] : null; };
const luzPo = nome => (C, cam, t, sobe) => { const p = panDg(nome, C, cam, sobe, 1, -28, .04); if (!p || V.tinta) return; const [px, py] = p, v = nome === "pano_poraoe"; const X = x => px + (v ? 768 - x : x); halo(X(140), py + 118, 60 + Math.sin(t * .05) * 8, "#4cff5c"); for (const x of [249, 541]) if ((t + x >> 5) % 2 === 0) halo(X(x), py + 86, 22, "#ff3c24"); janDg(X(v ? 722 : 570), py + 62, 152, 128, t, cam); };
const luzCo = (C, cam, t, sobe) => { const p = panDg("pano_conves", C, cam, sobe, 1, -28, .04); if (!p || V.tinta) return; const [px, py] = p; for (const [x, w] of [[236, 70], [322, 66], [408, 76], [500, 44]]) janDg(px + x, py + 100, w, 68, t, cam, x); for (const [x, y] of [[289, 74], [492, 82]]) halo(px + x, py + y, 24, "#ffd08c"); halo(px + 672, py + 118, 40 + Math.sin(t * .08) * 4, "#5cffc8"); };
function janDg(x, y, w, h, t, cam, s) { if (x > V.W || x + w < 0) return; const k = V.c; k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip(); const era = V.tom; V.tom = "#5c4c8c"; for (let i = 0; i < 3; i++) { const X = ((t * (.5 + i * .17) + i * 330 + 60) % 1100) - 160; bichoC([4, 8, 0][i] + (t >> 3 & 3), Math.round(X), Math.round(y + 26 + i * 20 + Math.sin(t * .03 + i) * 8), i < 2, { esc: [.62, .8, .7][i] }); } V.tom = era; if (t % 260 < 5 || t % 260 > 9 && t % 260 < 13) { k.fillStyle = "rgba(224,208,255,.4)"; k.fillRect(x, y, w, h); } k.restore(); }
{ const solta = ["solta", "dirig", { v: .5, base: 158, vy: .85, vao: [120, 280] }];
  Object.assign(CENARIOS, { dgpou: { chao: 60, l: [["pano", "pano_poraoe", { y: -28, vy: .04 }], ["faz", luzPo("pano_poraoe")], solta, ["nevoa", "rgba(20,6,18,.36)"]] }, dgcon: { chao: 58, l: [["pano", "pano_conves", { y: -28, vy: .04 }], ["faz", luzCo], ["nevoa", "rgba(24,8,20,.2)"]] }, dgpor: { chao: 60, l: [["pano", "pano_poraod", { y: -28, vy: .04 }], ["faz", luzPo("pano_poraod")], ["nevoa", "rgba(40,8,12,.2)"]] } }); }

Object.assign(CONSTRUIR, {
  dirig() {
    BastDg.disse = FumaDg.disse = DuonyDg.disse = 0; J.valvDg = {}; J.filhDg = 0; const W = 440, H = 84, G = 60, D = 56, GE = [296, 324], LUTA = [385, 417], m = new Mapa(W, H, "dirig"); m.ini = [5, G]; m.fim = [433, G]; m.cor = ["#1c1012", "#8c2c1c", "#d8a048"]; m.cacos = FERRO_D; m.quebra = "dirig"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: 236, terra: "dirig", cen: "dgpou" }, { x0: 236, x1: 332, terra: "dirig", cen: "dgcon", mescla: 60 }, { x0: 332, x1: W, terra: "dirig", cen: "dgpor", mescla: 60 }];
    m.metas = [[17, G], [34, G], [50, G], [64, G], [76, G], [92, G], [108, G], [128, G], [147, G], [197, D], [214, D], [230, D], [244, D], [259, D], [279, G], [294, G], [310, G], [330, G], [350, G], [368, G], [382, G], [433, G, "arena"]];
    m.terreno([[0, G], [113, G]]).terreno([[122, G], [150, G], [153, 63], [184, 63], [187, G], [188, G], [196, D], [240, D]]).terreno([[277, G], [W, G]]); m.agua(150, 186, G + 1); for (const a of m.aguas) a.cor = ["#0c3c1c", "#2c9c3c", "#c8ff8c"];
    const morte = (x0, x1, y0, y1) => { for (let x = x0; x < x1; x++) for (let y = y0; y <= y1; y++) if (!m.g[m.i(x, y)]) m.per[m.i(x, y)] = 2; }; morte(113, 122, 70, 71); morte(240, 277, 70, 71);
    const o = (n, x, y, q) => m.obj(n, x, y, q), b = (n, x, y, q) => m.obj(n, x, y, Object.assign({ f: "galpm" }, q)), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, aviso = (x, y, raio, a, c) => e("aviso", x, y, { raio, txt: P(a, c) });
    const cont = (x, y) => { b(0, x, y + .1); nada(x, y - 3, 6); }, banca = (x, y) => { b(4, x, y + .1); nada(x, y - 2, 4); }, pass = (x, y, n) => m.plat(x, y, n, "dirig"), vapor = (x, y, per, fase, id, h) => e("vapordg", x, y, { per, fase, id, h }), saco = (x, y) => e("sacodg", x, y - 7.6, {});

    // 1. o porão onde o avião pousou
    e("navedg", 9.5, G); aviso(6, G, 50, "O AVIÃO FICOU SEM RODA, MAS ENTROU. AGORA É ACHAR A GENERAL.", "THE PLANE LOST A WHEEL, BUT IT MADE IT IN. NOW LET'S FIND THE GENERAL."); it([[13, G, 11], [15, G, 0]]); cont(20, G); it([[20, 57, 11]]); e("bastdg", 29, G, { dir: -1 }); pass(24, 54, 8); it([[26, 54, 11], [29, 54, 11]]); saco(35, G); e("lampdg", 33, G - 6.4, {}); banca(39, G); it([[39, 58, 11]]); e("fumadg", 44, G, { dir: -1 }); it([[47, G, 11]]); saco(49, G); e("duonydg", 56, G, { dir: -1 }); it([[52, G, 0], [60, G, 11]]);
    // 2. as caldeiras
    e("posto", 64, G); o(2, 69.5, G + .1); nada(69.5, G - 3, 3); e("valvdg", 74, G, { id: "a" }); aviso(73, G, 20, "A RODA DE FERRO FECHA O VAPOR. APERTE PARA CIMA!", "THE IRON WHEEL SHUTS THE STEAM. PRESS UP!"); vapor(78, G, 170, 0, "a"); vapor(82, G, 170, 60, "a"); vapor(86, G, 170, 120, "a"); it([[80, G, 11], [84, G, 11]]); pass(79, 54, 8); it([[81, 54, 11], [84, 54, 19]]); pass(75, 57, 3); e("bastdg", 93, G, { dir: -1 }); o(2, 98, G + .1); vapor(101, G, 190, 40, 0); e("fumadg", 107, G, { dir: -1 }); vapor(110, G, 190, 130, 0); it([[96, G, 11], [104, G, 11]]);
    e("ceudg", 113, G, { x0: 113, x1: 122 }); e("quebra", 117.5, G, { w: 4 }); it([[117.5, 57, 11]]); aviso(111, G, 16, "UM ROMBO NO CASCO! LÁ EMBAIXO É SÓ TEMPESTADE.", "A HOLE IN THE HULL! NOTHING BUT STORM DOWN THERE.");
    // 3. o Lokiceratops
    e("posto", 126, G); it([[124, G, 11]]); aviso(129, G, 24, "UM LOKICERATOPS ACORRENTADO! APERTE PARA CIMA E SOLTE.", "A CHAINED LOKICERATOPS! PRESS UP TO SET IT FREE."); e("lokidg", 136, G, { sai: 146, ate: 188 }); e("escodg", 159, 63, {}); e("escodg", 169, 63, {}); e("escodg", 179, 63, {}); for (const x of [154, 164, 174, 184]) it([[x, 55, 11]]); banca(141.5, G); it([[141.5, 58, 11]]); aviso(148, G, 12, "UMA PISCINA DE GOSMA VERDE. MELHOR NÃO PISAR NISSO.", "A POOL OF GREEN GOO. BETTER NOT STEP IN IT.");
    // 4. as jaulas
    e("posto", 198, D); it([[196.6, D, 0]]); e("gaioladg", 205, D, {}); aviso(202, D, 18, "FILHOTES! SÃO DO QUETZALCOATLUS QUE AJUDOU A GENTE LÁ FORA.", "CHICKS! THEY BELONG TO THE QUETZALCOATLUS THAT HELPED US OUT THERE."); e("velo", 213, D, { dir: -1, fraco: 1 }); cont(217, D); it([[217, 53, 11], [210, D, 11]]); pass(221, 50, 9); e("gaioladg", 226.4, 50, {}); it([[223, 50, 1]]); e("fumadg", 223, D, { dir: -1 }); e("compyr", 230, D, {}); e("compyr", 232.6, D, {}); saco(228, D); it([[227, D, 11], [233, D, 11]]);
    // 5. a sala dos balões
    e("posto", 236, D); it([[238, D, 0]]); e("ceudg", 240, 62, { x0: 240, x1: 277 }); aviso(237, D, 16, "OS FARDOS DE BALÃO SOBEM E DESCEM. ESPERE A RAJADA PASSAR.", "THE BALLOON BALES GO UP AND DOWN. LET THE GUSTS PASS."); e("balaodg", 244, D + 2, { dy: -5, w: 5, per: 200 }); e("balaodg", 249, D - 2, { dx: 4, w: 5, per: 210 }); it([[244, 50, 11], [251, 50, 11]]); pass(256, D, 8); e("bastdg", 261, D, { dir: -1 }); it([[258, D, 11]]); pass(257, 50, 6); e("balaodg", 267, D - 2, { dy: 5, w: 5, per: 190 }); e("balaodg", 272.6, G - 2, { dy: -4, w: 5, per: 220, fase: 60 }); it([[267, 50, 11], [272.6, 52, 11]]); e("gaioladg", 260, 50, {}); e("ventoto", 240, D, { x0: 241, x1: 276, f: .45, per: 380, dura: 90, vira: 1 });
    // 6. a General na ponte
    e("posto", 283, G); it([[281, G, 11], [286, G, 0], [289, G, 7], [291, G, 11]]); o(6, 327, G + .1); aviso(288, G, 24, "A PONTE DE COMANDO. E ALGUÉM ESTÁ BATENDO O PÉ DE IMPACIÊNCIA.", "THE BRIDGE. AND SOMEBODY IS TAPPING HER FOOT."); e("genedg", 310, G, { x0: GE[0], x1: GE[1] });
    // 7. o corredor do alarme
    e("posto", 330, G); it([[328, G, 11]]); for (const x of [336, 350, 364, 378]) e("lampdg", x, G - 6.4, { som: x === 350 }); e("turbhv", 333, G, { x0: 333, x1: 378, per: 600 }); e("bastdg", 341, G, { dir: -1 }); vapor(345, G, 170, 0, 0); banca(348, G); it([[348, 58, 11], [343, G, 11]]); e("fumadg", 353, G, { dir: -1 }); pass(351, 54, 7); it([[353, 54, 18], [356, 54, 11]]); saco(358, G); e("velo", 361, G, { dir: -1, fraco: 1 }); e("duonydg", 369, G, { dir: -1 }); vapor(365, G, 180, 90, 0); it([[363, G, 11], [373, G, 11]]);
    // 8. o Tiranquilóptero
    e("posto", 379, G); it([[376, G, 0], [380.6, G, 1], [382.4, G, 7]]); aviso(376, G, 20, "ESSE TANQUE FOI QUEBRADO DE DENTRO PARA FORA.", "THAT TANK WAS BROKEN FROM THE INSIDE."); pass(388, G - 3, 4); pass(392, G - 5, 6); pass(404, G - 5, 6); pass(410, G - 3, 4); e("turbhv", 385, G, { x0: LUTA[0], x1: LUTA[1], manual: 1, per: 620 }); e("arena", LUTA[0], G, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefetirq", chefe: (x, y) => new TirqDg(x, y, {}) });
    it([[421, G, 11], [424, G, 11]]); aviso(424, G, 40, "SEIS PARAQUEDAS NA PAREDE E UM VULCÃO ROXO LÁ EMBAIXO. ADIVINHA!", "SIX PARACHUTES ON THE WALL AND A VIOLET VOLCANO BELOW. TAKE A GUESS!"); for (const x of [427, 428.8]) e("fardodg", x, G, {}); e("saida", 433, G, { invis: 1 }); return m;
  }
});
CRIAR.fardodg = e => ({ x: e.X, y: e.Y, longe: true, passo() { }, desenhar(c) { spr("coisd", 10, this.x - c.x, this.y - c.y + 2, false, { esc: 1.3 }); } });
if (typeof module !== "undefined") module.exports = {};
