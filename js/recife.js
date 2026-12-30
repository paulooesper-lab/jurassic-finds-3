// Fase 3, O RECIFE: Stethacanthus em dupla, Tullimonstrum que rouba o ar, Hallucigenia no chão, carona do Atopodentatus, o navio afundado e o Helicoprion
"use strict";
const ACO_R = ["#a85a34", "#6c3a28", "#d8a070", "#3c5c60"], OSSO_R = ["#fff6dc", "#e4d4a4", "#b09a68"], ALGA_R = ["#8cae2c", "#5c8424", "#c4d85c"], CORAL_R = ["#ff8c5c", "#ffd45c", "#e05c9c", "#a87cd8"];

// ------------------------------------------------------------------ base de quem nada: dorme afundando devagar, sem gravidade
class NadaRc extends Bicho {
  constructor(x, y, mw, alt, res, o) { super(x, y, mw, alt, res); this.o = o || {}; this.x0 = (this.o.x0 != null ? this.o.x0 : x / T - 6) * T; this.x1 = (this.o.x1 != null ? this.o.x1 : x / T + 6) * T; this.y0 = y; this.vx = this.vy = 0; if (this.o.dir) this.dir = this.o.dir; }
  parado() { // devolve true quando está fora de ação
    this.t++; if (this.pisca > 0) this.pisca--; if (this.acum > 0 && this.t % 60 === 0) this.acum = Math.max(0, this.acum - .12); if (this.redeT > 0) this.redeT--; if (!this.fora) return false;
    if (this.dorme > 0) { this.dorme--; if (this.dorme % 50 === 25) J.zzz(this.x, this.y - this.alt - 4); } else if (this.tonto > 0) this.tonto--; this.est = "ronda"; this.vx *= .92; nadarPara(this, this.vx, this.dorme > 0 ? .4 : .1); return true;
  }
  passeia(v, onda) { if (this.x < this.x0 ? this.dir < 0 : this.x > this.x1 && this.dir > 0) this.meiaVolta(); if (nadarPara(this, this.dir * v, lim((this.y0 + Math.sin(this.t * .025) * (onda || 8) - this.y) * .03, -.8, .8))) this.meiaVolta(); this.an += .05 + v * .03; }
  perto(d, dy) { const j = J.jog; return j.est !== "morto" && !J.fimT && !(j.carona && !j.carona.livre) && Math.abs(j.x - this.x) < d && Math.abs(j.y - this.y) < dy; }
}

// ------------------------------------------------------------------ Stethacanthus: um chama a atenção pela frente enquanto o outro dá a volta. Nunca atacam os dois juntos
class Stetha extends NadaRc {
  constructor(x, y, o) { super(x, y, 26, 26, 2, o); this.lado = this.o.lado || 1; this.espera = this.lado > 0 ? 70 : 118; if (this.o.fraco) this.espera += 40; }
  get mano() { return this._m || (this._m = J.ents.find(e => e !== this && e instanceof Stetha && e.o.par === this.o.par)); }
  partes() { return [[this.x, this.y + 2, 30, 34]]; }
  passo() {
    if (this.parado()) return; const j = J.jog, v = vel_(), dx = j.x - this.x, dy = j.y - 8 - (this.y - 13), m = this.mano, vez = !m || m.fora || !/arma|bote/.test(m.est), casa = j.x > this.x0 - 50 && j.x < this.x1 + 50 && this.perto(this.est === "ronda" ? 176 : 260, 130);
    if (this.est === "bote") { nadarPara(this, this.vx, this.vy); this.an += .3; if (!this.pegou && Math.abs(j.x - this.x - this.dir * 18) < 24 + j.mw && Math.abs(dy) < 24 && j.ferir(9, this.x)) { this.pegou = 1; Som.fx("morde", .7); } if (this.t > 26) espera_(this, "volta"); return; }
    if (this.est === "arma") { this.encara(dx, 4); nadarPara(this, -this.dir * .35, lim(dy * .04, -.7, .7)); if (this.t > (this.o.fraco ? 36 : 28) / v) { const L = Math.hypot(dx, dy) || 1; espera_(this, "bote"); this.pegou = 0; this.dir = Math.sign(dx) || this.dir; this.vx = dx / L * 4.3 * v; this.vy = dy / L * 2.8 * v; Som.fx("nada"); for (let i = 0; i < 4; i++) Mar.bolha(this.x - this.dir * 24, this.y - 10 + sorte(-6, 6)); } return; }
    if (this.est === "volta") { this.vx = aprox(this.vx, -Math.sign(dx) * 1.7, .12); this.vy = aprox(this.vy, dy > 0 ? -.8 : .8, .06); nadarPara(this, this.vx, this.vy); if (Math.abs(this.vx) > .3) this.dir = Math.sign(this.vx); this.an += .1; if (this.t > 62 / v) { espera_(this, casa ? "cerca" : "ronda"); this.lado *= -1; } return; }
    if (this.est === "cerca") {
      if (!casa) return espera_(this, "ronda"); if (m && !m.fora && m.est === "cerca" && m.lado === this.lado && this.o.lado < 0) this.lado = -m.lado; const tx = j.x + this.lado * 94, ty = j.y + 4 + Math.sin(this.t * .06 + this.lado) * 16; this.vx = aprox(this.vx, lim((tx - this.x) * .05, -2.2, 2.2) * v, .12); this.vy = aprox(this.vy, lim((ty - this.y) * .05, -1.5, 1.5), .1); if (nadarPara(this, this.vx, this.vy) && this.t > 50) this.lado *= -1; this.encara(dx, 12); this.an += .06 + Math.abs(this.vx) * .04;
      if (this.t > this.espera / v && vez && Math.abs(dx) < 150 && Math.abs(dy) < 70) { espera_(this, "arma"); this.espera = 80; Som.fx("stetha", .6); } return;
    }
    this.passeia(.8); if (casa && this.t > 20) { espera_(this, "cerca"); if (!Stetha.disse) { Stetha.disse = 1; J.aviso(P("ELES CAÇAM EM DUPLA! NÃO DEIXE NENHUM NAS SUAS COSTAS.", "THEY HUNT IN PAIRS! DON'T LET ONE GET BEHIND YOU.")); } }
  }
  desenhar(c) { const e = this.est, q = this.dorme > 0 ? 10 : this.tonto > 0 ? 9 : e === "arma" ? 5 : e === "bote" ? (this.pegou ? 7 : 6) : e === "volta" && this.t < 14 ? 11 : e === "ronda" && this.t % 330 > 290 ? 8 : Math.floor(this.an * 2) & 3; this.ponto("stetha", q, { x: c.x + (e === "arma" && J.t & 2 ? 1 : 0), y: c.y + 13 }); }
}

// ------------------------------------------------------------------ Tullimonstrum: mansinho até esticar a tromba. Rouba o ar do tanque
class Tulli extends NadaRc {
  constructor(x, y, o) { super(x, y, 16, 14, 1, o); this.desc = 40; }
  partes() { return [[this.x, this.y + 3, 22, 20]]; }
  passo() {
    if (this.parado()) return; if (this.desc > 0) this.desc--; const j = J.jog, dx = j.x - this.x, dy = j.y - 8 - (this.y - 7), v = vel_();
    if (this.est === "arma") { this.encara(dx, 4); nadarPara(this, 0, lim(dy * .05, -.6, .6)); if (this.t > 24 / v) { espera_(this, "suga"); Som.fx("gosma", .8); } return; }
    if (this.est === "suga") { if (this.t === 3 && Math.abs(dx - this.dir * 34) < 26 + j.mw && Math.abs(dy) < 20 && j.ferir(4, this.x)) { j.ar = Math.max(0, j.ar - [10, 15, 20][J.dif]); Som.fx("bolha"); for (let i = 0; i < 8; i++) Mar.bolha(j.x + sorte(-8, 8), j.y - 12 + sorte(-6, 6)); if (!Tulli.disse) { Tulli.disse = 1; J.aviso(P("O TULLIMONSTRUM ROUBOU SEU AR! PROCURE AS BOLHAS.", "THE TULLIMONSTRUM STOLE YOUR AIR! LOOK FOR BUBBLES.")); } } if (this.t > 26) { espera_(this, "ronda"); this.desc = 130; } return; }
    if (this.perto(120, 70) && this.desc <= 0) { this.encara(dx, 6); this.vx = aprox(this.vx, this.dir * (Math.abs(dx) > 48 ? 1.15 : 0) * v, .06); nadarPara(this, this.vx, lim(dy * .03, -.8, .8)); this.an += .08; if (Math.abs(dx) < 58 && Math.abs(dy) < 16) espera_(this, "arma"); return; } this.passeia(.45, 12);
  }
  desenhar(c) { const e = this.est, q = this.dorme > 0 ? 7 : this.tonto > 0 ? 6 : e === "arma" ? 4 : e === "suga" ? 5 : Math.floor(this.an * 2) & 3; this.ponto("tulli", q, { x: c.x + (e === "arma" && J.t & 2 ? 1 : 0), y: c.y + 7 }); }
}

// ------------------------------------------------------------------ Hallucigenia: anda no fundo. De perto levanta os espinhos e o dardo não entra; quando abaixa, entra
class Halluci extends Bicho {
  constructor(x, y, o) { super(x, y, 18, 18, 2); this.raioR = ((o && o.raio) || 3) * T; this.semBeira = true; }
  get invulneravel() { return this.est === "defesa" && this.t < 74; }
  passo() {
    if (this.base()) return; const j = J.jog, a = Math.abs(j.x - this.x); if (this.toca(16, 30, -2) && !(j.carona && !j.carona.livre)) j.ferir(this.est === "defesa" ? 9 : 6, this.x);
    if (this.est === "defesa") { this.vx = 0; this.grav(); if (this.t === 74 && !Halluci.disse && a < 150) { Halluci.disse = 1; J.aviso(P("HALLUCIGENIA! ATIRE QUANDO ELA ABAIXAR OS ESPINHOS.", "HALLUCIGENIA! SHOOT WHEN IT LOWERS ITS SPIKES.")); } if (this.t > 150) espera_(this, "ronda"); return; }
    this.ronda(.3); if (this.t > 30 && a < 84 && j.y > this.y - 110 && j.y < this.y + 20) { espera_(this, "defesa"); Som.fx("estalo", .4); }
  }
  desenhar(c) { const q = this.dorme > 0 ? 7 : this.tonto > 0 ? 6 : this.est === "defesa" && this.t < 74 ? 5 : this.est === "defesa" ? 4 : Math.floor(this.an * 3) & 3; this.ponto("halluci", q, c); }
}

// ------------------------------------------------------------------ ouriço: pode ficar no chão ou no teto
class Ourico { constructor(x, y, o) { Object.assign(this, { x, y, teto: o.teto, esc: o.esc || .8 }); } passo() { const j = J.jog, Y = this.y + (this.teto ? 18 : -18); if (Math.abs(j.x - this.x) < 18 + j.mw && Math.abs(j.y - 9 - Y) < 24 && !(j.carona && !j.carona.livre)) j.ferir(8, this.x); } desenhar(c) { spr("obj_recife2", 7, this.x - c.x, this.y - c.y + (this.teto ? -3 : 3), false, { esc: this.esc, giro: this.teto ? Math.PI : 0 }); } }

// ------------------------------------------------------------------ vida pequena: amonite, trilobita, estrela, escorpião-do-mar e água-viva. Só enfeite (a água-viva grande dá um choquinho)
class VidaR {
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k, ini: x, y0: y, t: Math.random() * 400 | 0, dir: Math.random() < .5 ? -1 : 1, foge: 0 }); }
  gira() { if (this.t - (this.tv || -99) < 45) return; this.tv = this.t; this.dir *= -1; }
  passo() {
    this.t++; const j = J.jog, d = Math.hypot(j.x - this.x, j.y - 8 - this.y); if (this.k === "amo") { if (d < 62 && this.foge <= 0) { this.foge = 90; this.dir = Math.sign(this.x - j.x) || 1; Mar.bolha(this.x, this.y); } if (this.foge > 0) this.foge--; const v = this.foge > 50 ? 1.6 : .22; if (J.mapa.cheio(this.x + this.dir * 16, this.y) || (!this.foge && Math.abs(this.x - this.ini) > 60 && Math.sign(this.x - this.ini) === this.dir)) this.gira(); else this.x += this.dir * v; this.y = this.y0 + Math.sin(this.t * .02) * 9; return; }
    if (this.k === "tri" || this.k === "esc") { if (d < 46) this.foge = 70; if (this.foge > 0) { this.foge--; if (this.k === "tri") return; } if (this.t % 200 < 120) { const nx = this.x + this.dir * (this.k === "esc" ? .4 : .22); if (Math.abs(nx - this.ini) > 40 && Math.sign(nx - this.ini) === this.dir || J.mapa.cheio(nx + this.dir * 8, this.y - 6) || !J.mapa.cheio(nx + this.dir * 8, this.y + 6)) this.gira(); else this.x = nx; } }
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = this.k; if (k === "amo") spr("fauna_recife", this.foge > 40 ? 1 : 0, x, y, this.dir < 0); else if (k === "tri") spr("fauna_recife", this.foge > 0 ? 3 : 2, x, y - 4, this.dir < 0); else if (k === "esc") spr("fauna_recife", 15, x, y - 5 + (this.t >> 3 & 1), this.dir < 0); else spr("fauna_recife", 14, x, y - 6); }
}
class MedusaR extends Medusa {
  constructor(x, y, o) { super(x, y, o); this.roxa = o && o.roxa; if (!this.roxa) { this.mw = 14; this.alt = 34; } }
  desenhar(c) { const p = Math.sin(this.t * .1), q = (this.roxa ? 6 : 4) + (this.t % 60 < 30 ? 0 : 1); spr("fauna_recife", q, this.x - c.x, this.y - c.y - 14, false, { esc: 1 + p * .05, giro: Math.sin(this.t * .03) * .14, alfa: this.dorme ? Math.max(0, .85 - this.dorme / 130) : .94 }); if (!this.dorme && !V.tinta && p > .6) halo(this.x - c.x, this.y - c.y - 20, 15, this.roxa ? "#b48cff" : "#ff9ace"); }
}

// ------------------------------------------------------------------ a mata de algas fecha o túnel. O Atopodentatus come e abre caminho
class AlgaR {
  constructor(x, y, o) { Object.assign(this, { x, y, h: (o.h || 10) * T, k: 0, t: x % 90, largo: true, naFrente: true }); }
  passo() { this.t++; if (this.k >= 1) return; const j = J.jog, d = j.x - this.x; if (j.carona && !j.carona.livre) return; if (Math.abs(d) < 17 + j.mw && j.y > this.y - this.h - 4 && j.y - j.alt < this.y + 4) { const s = Math.sign(d) || -1; j.x = this.x + s * (17 + j.mw); if (j.vx * s < 0) j.vx = 0; if (this.t - (this.av || -999) > 260) { this.av = this.t; J.aviso(P("ALGA DEMAIS PARA PASSAR! O ATOPODENTATUS COME ISSO.", "TOO MUCH KELP! THE ATOPODENTATUS EATS THIS STUFF.")); } } }
  desenhar(c) { if (this.k >= 1) return; const x = this.x - c.x, y = this.y - c.y, n = Math.ceil((this.h - 20) / 92), k = V.c, e = 1 - this.k * .85; for (let i = n - 1; i >= 0; i--) for (const d of [-13, 12]) { const s = Math.sin(this.t * .03 + i * 1.7 + d) * .05, Y = y + 4 - i * 92 + (i ? 14 : 0); k.save(); if (i) { k.beginPath(); k.rect(0, Math.max(0, Math.round(y - this.h - 30)), V.W, Math.max(0, Math.round(Y - 18 * e - Math.max(0, y - this.h - 30)))); k.clip(); } /* só a de baixo mostra a raiz */ spr("obj_recife", 7, x + d, Y, (d > 0) !== (i % 2 > 0), { esc: e, giro: s, alfa: this.k > .7 ? (1 - this.k) * 3.3 : 1 }); k.restore(); } }
}
class AtopoR extends CaronaB {
  constructor(x, y, o) { super(x, y, Object.assign({ pele: "atopo", sela: 16, v: 2.3 }, o)); }
  passo() {
    const j = J.jog; if (this.est === "leva" && j.est !== "morto") { const a = J.ents.find(e => e instanceof AlgaR && e.k < 1 && (e.x - this.x) * this.dir > 0 && Math.abs(e.x - this.x) < 74 && this.y > e.y - e.h - 20 && this.y < e.y + 40); this.pasta = a;
      if (a) { this.t++; this.an += .05; this.v = 0; a.k = Math.min(1, a.k + 1 / 74); if (this.t % 9 === 0) { Som.fx("palha", .5); jorra(this.x + this.dir * 62, this.y - 6, 4, 1.4, ALGA_R, { tam: 2, vida: 40, g: .02 }); } if (a.k >= 1) { this.feliz = 46; J.pontos++; Som.fx("atopo"); } j.x = this.x + this.dir * 4; j.y = this.y - this.sela; j.vx = j.vy = 0; if (j.miraT <= 0) j.dir = this.dir; return; } } else this.pasta = null;
    if (this.feliz > 0) this.feliz--; super.passo();
  }
  desenhar(c) { const e = this.est, q = this.pasta ? (this.t >> 3 & 1 ? 5 : 4) : this.feliz > 0 ? 6 : e === "espera" ? (this.t % 260 > 190 ? 5 : 4) : Math.floor(this.an * 1.4) & 3; spr("atopo", q, this.x - c.x, this.y - c.y + Math.sin(this.t * .06) * 2, this.dir < 0); if (e === "espera" && !J.jog.carona && J.t & 16) J.seta(Math.round(this.x - c.x), Math.round(this.y - c.y - 60), true); }
}

// ------------------------------------------------------------------ gigantes que passam: o Leedsichthys de verdade e a sombra do Helicoprion com a serra girando
const foraCasco = (c, f) => { const N = J.mapa.casco3, k = V.c; if (!N) return f(); const a = N.x0 * T - c.x, b = N.x1 * T - c.x; k.save(); k.beginPath(); if (a > 0) k.rect(0, 0, a, V.H); if (b < V.W) k.rect(Math.max(0, b), 0, V.W - Math.max(0, b), V.H); k.clip(); f(); k.restore(); }; // a sombra passa por fora do navio
class LeedsR {
  constructor(x, y, o) { Object.assign(this, { x, y, o, t: 0, on: 0, longe: !o.sombra, fundao: !!o.sombra, largo: true, sempre: true, dir: o.dir || -1 }); }
  passo() { const j = J.jog; if (!this.on) { if (Math.abs(j.x - this.x) > (this.o.raio || 5) * T || j.est === "morto") return; this.on = 1; this.X = J.cam.x + V.W / 2 - this.dir * (V.W / 2 + 230); Som.fx("leeds"); if (this.o.txt) J.aviso(this.o.txt); return; } this.t++; this.X += this.dir * (this.o.v || 1); if (this.t % 40 === 0 && this.t < 420) J.trem(1); if (this.t % 9 === 0) Mar.bolha(this.X - this.dir * 160, this.y + sorte(-20, 20)); if ((this.X - J.cam.x - V.W / 2) * this.dir > V.W / 2 + 280) this.morto = true; }
  desenhar(c) { if (!this.on) return; const y = this.o.sombra ? 96 + Math.sin(this.t * .02) * 8 : this.y - c.y + Math.sin(this.t * .02) * 7; if (this.o.sombra) V.tinta = "#0a4460"; foraCasco(c, () => spr("leeds", [0, 1, 2, 1][(this.t >> 5) & 3], this.X - c.x, y, this.dir < 0, { esc: this.o.sombra ? .46 : 1, alfa: this.o.sombra ? .5 : 1 })); if (this.o.sombra) V.tinta = null; }
}
class VultoH {
  constructor(x, y, o) { Object.assign(this, { x, y, o, t: 0, on: 0, fundao: true, sempre: true, dir: o.dir || -1 }); }
  passo() { const j = J.jog; if (!this.on) { if (Math.abs(j.x - this.x) > 5 * T || j.est === "morto") return; this.on = 1; this.px = this.dir > 0 ? -150 : V.W + 150; Som.fx("helic2"); if (this.o.txt) J.aviso(this.o.txt); return; } this.t++; this.px += this.dir * 1.8; if (this.t === 90) Som.fx("serra", .5); if (this.t > (V.W + 340) / 1.8) this.morto = true; }
  desenhar(c) { if (!this.on) return; V.tinta = "#04283c"; foraCasco(c, () => spr("helicop", this.t > 60 && this.t < 150 ? 11 : (this.t >> 3) & 7, this.px, 92 + Math.sin(this.t * .03) * 14, this.dir < 0, { esc: .62, alfa: .62 })); V.tinta = null; }
}

// ------------------------------------------------------------------ dentro do navio: bolsão de ar no teto e a serra que corta a parede por fora
class BolsaoR {
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, t: 0, largo: true, longe: true }); }
  passo() { this.t++; const j = J.jog; if (j.nada && j.est !== "morto" && j.x > this.x0 - 4 && j.x < this.x1 + 4 && j.y - j.alt < this.y + 9 && j.y > this.y - 20) { if (j.ar < 94) Som.fx("bolha", .12); j.ar = Math.min(100, j.ar + 1.8); } }
  desenhar(c) { const k = V.c, x0 = Math.round(this.x0 - c.x), w = this.x1 - this.x0, y = Math.round(this.y - c.y); if (V.tinta) return; k.fillStyle = "rgba(214,246,255,.32)"; k.fillRect(x0, y - 9, w, 11); for (let i = 0; i < w; i += 2) { const o = Math.round(Math.sin((i + this.x0) * .1 + this.t * .06) * 1.2); k.fillStyle = "#dff6ff"; k.fillRect(x0 + i, y + 2 + o, 2, 1); k.fillStyle = "#6cb8d8"; k.fillRect(x0 + i, y + 3 + o, 2, 1); } }
}
class CorteR { // risca a parede do fundo com faísca. Não machuca: é aviso do que vem por aí
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, t: 0, on: 0, longe: true, largo: true, sempre: true }); }
  passo() { const j = J.jog; if (!this.on) { if (Math.abs(j.x - this.x) > 40 || Math.abs(j.y - this.y) > 90) return; this.on = 1; this.X = this.x1; J.aviso(P("TEM ALGUMA COISA SERRANDO O CASCO POR FORA!", "SOMETHING IS SAWING THE HULL FROM OUTSIDE!")); return; } if (this.X <= this.x0) return; this.t++; this.X -= 3.4; if (this.t % 14 === 1) Som.fx("serra", .7); if (this.t % 6 === 0) J.trem(3); if (this.t % 2) jorra(this.X, this.yy(this.X), 2, 2.2, ["#ffee9c", "#ffb03c", "#ffffff"], { tam: 1, vida: 18, g: .05 }); if (this.X <= this.x0) { Som.fx("estrondo"); J.trem(9); jorra(this.X, this.y, 18, 2.6, ACO_R, { tam: 3, vida: 60, g: .04 }); } }
  yy(x) { return this.y - 24 + Math.sin(x * .021) * 16; }
  desenhar(c) { if (!this.on || V.tinta) return; const k = V.c; for (let x = Math.max(this.X, c.x - 4); x < Math.min(this.x1, c.x + V.W + 4); x += 4) { const X = Math.round(x - c.x), Y = Math.round(this.yy(x) - c.y), h = 3 + ((x >> 2) * 7 & 3); k.fillStyle = "#04141c"; k.fillRect(X, Y - h, 4, h * 2); k.fillStyle = "#e0a070"; k.fillRect(X, Y - h - 1, 4, 1); k.fillStyle = "rgba(120,220,240,.5)"; k.fillRect(X, Y, 4, 1); } if (this.X > this.x0) halo(this.X - c.x, this.yy(this.X) - c.y, 20, "#ffd45c"); }
}

// ------------------------------------------------------------------ Helicoprion. A chapa do navio não segura a serra; a corrente da âncora, sim
FERA.helicop = { nome: P("HELICOPRION", "HELICOPRION") };
class PlacaR { // pedaço do casco que divide a arena até ele chegar
  constructor(x, y, o) { Object.assign(this, { x, y, e: o.esc || .84, est: 0, t: 0, largo: true }); this.h = 190 * this.e; this.w = 34; }
  corta() { if (this.est) return; this.est = 1; this.t = 0; Som.fx("serra"); Som.fx("estrondo", .8); J.trem(8); jorra(this.x, this.y - this.h / 2, 22, 3, ACO_R, { tam: 3, vida: 60, g: .05 }); jorra(this.x, this.y - this.h / 2, 12, 3, ["#ffee9c", "#ffb03c"], { tam: 1, vida: 24, g: .02 }); }
  passo() { this.t++; if (this.est) { if (this.t > 150) this.morto = true; return; } const j = J.jog, d = j.x - this.x; if (Math.abs(d) < this.w + j.mw && j.y > this.y - this.h && j.y - j.alt < this.y) { const s = Math.sign(d) || -1; j.x = this.x + s * (this.w + j.mw); if (j.vx * s < 0) j.vx = 0; } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (!this.est) return spr("obj_recife2", 4, x, y, false, { esc: this.e }); const f = this.t, m = this.h / 2; for (const s of [-1, 1]) { k.save(); k.translate(Math.round(x + s * f * .35), Math.round(y - m + s * 2 + f * f * .012 + (s > 0 ? f * .3 : 0))); k.rotate(s * f * .006); k.beginPath(); if (s < 0) k.rect(-90, -m - 4, 180, m + 4); else k.rect(-90, 0, 180, m + 6); k.clip(); spr("obj_recife2", 4, 0, m, false, { esc: this.e, alfa: f > 110 ? (150 - f) / 40 : 1 }); k.restore(); } }
}
class CorrenteR { // corrente da âncora: se a serra morde, trava. Depois fica frouxa um tempo
  constructor(x, y, o) { Object.assign(this, { x, y, topo: o.topo * T, frouxa: 0, tr: 0, t: x, largo: true, longe: true, corrente: true }); }
  get pronta() { return this.frouxa <= 0; }
  passo() { this.t++; if (this.tr > 0) this.tr--; if (this.frouxa > 0 && --this.frouxa === 0) Som.fx("corrente", .5); }
  desenhar(c) { const x = this.x - c.x, s = this.tr > 0 ? (J.t & 2 ? 3 : -3) : this.frouxa > 0 ? Math.sin(this.t * .05) * 7 : Math.sin(this.t * .02) * 1.5; spr("obj_recife2", 1, x, this.y - c.y + 6, false, { giro: this.tr > 0 ? s * .02 : 0 }); let i = 0; for (let y = this.topo; y < this.y - 126; y += 184, i++) { const k = V.c, h = Math.min(200, this.y - 116 - y); k.save(); k.beginPath(); k.rect(0, Math.round(y - c.y), V.W, h); k.clip(); spr("obj_recife2", 0, x + s * (i ? 1 : .5), y - c.y, i & 1, { topo: true, alfa: this.frouxa > 0 ? .7 : 1 }); k.restore(); } if (!V.tinta && this.pronta && J.chefe && J.chefe.est === "mira" && J.t & 8) halo(x, lim(J.chefe.y - c.y, 20, V.H - 20), 18, "#ffd45c"); }
}
class SerraA { // disco de água cortante: vai, para e volta para a boca dele
  constructor(x, y, d, v, dy) { Object.assign(this, { x, y, vx: d * v, d, vy: dy || 0, t: 0, a: 0, proj: true }); Som.fx("serra", .7); }
  passo() { this.t++; const j = J.jog; this.vx -= this.d * .05; this.x += this.vx; if (this.t < 60) this.vy = aprox(this.vy, lim((j.y - 8 - this.y) * .02, -.9, .9), .03); this.y += this.vy; this.a += .34; if (Math.hypot(j.x - this.x, (j.y - 8 - this.y) * 1.1) < 24 && j.ferir(9, this.x)) this.toque = 1; if (this.t % 5 === 0) Mar.bolha(this.x + sorte(-12, 12), this.y + sorte(-12, 12)); if (this.t > 190 || J.mapa.cheio(this.x, this.y) || !J.chefe || J.chefe.vd <= 0) this.morto = true; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (V.tinta) return; k.save(); k.translate(x, y); k.rotate(this.a * this.d); for (let i = 0; i < 12; i++) { k.rotate(Math.PI / 6); k.fillStyle = "#083048"; k.fillRect(-4, -20, 8, 9); k.fillStyle = i & 1 ? "#ffffff" : "#c4f0ff"; k.fillRect(-3, -19, 5, 7); k.fillStyle = "#ffffff"; k.fillRect(-1, -22, 3, 4); } k.fillStyle = "rgba(90,200,240,.55)"; k.fillRect(-11, -11, 22, 22); k.fillStyle = "#e8fbff"; k.fillRect(-6, -6, 12, 3); k.fillRect(-6, -6, 3, 12); k.restore(); }
}
class ChapaR { // chapa que despenca do teto enquanto ele serra lá em cima
  constructor(x, y) { Object.assign(this, { x, y, t: 0, vy: .5, g: Math.random() * 6, s: Math.random() < .5 ? -1 : 1, proj: true }); }
  passo() { this.t++; this.vy = Math.min(2.1, this.vy + .035); this.y += this.vy; const j = J.jog; if (this.t % 9 === 0) Mar.bolha(this.x, this.y - 18); if (Math.abs(j.x - this.x) < 15 + j.mw && Math.abs(j.y - 8 - this.y) < 26 && j.ferir(9, this.x)) this.fim(); else if (J.mapa.cheio(this.x, this.y + 16) || this.t > 420) this.fim(); }
  fim() { this.morto = true; Som.fx("lataria", .5); jorra(this.x, this.y, 9, 1.6, ACO_R, { tam: 2, vida: 40, g: .04 }); }
  desenhar(c) { spr("obj_recife2", 4, this.x - c.x, this.y - c.y + 26 * Math.cos(this.g), false, { esc: .27, giro: Math.sin(this.t * .05 + this.g) * .5 * this.s }); }
}
class Helicop {
  constructor(x, y) { Object.assign(this, { x: x + 240, y, vx: 0, vy: 0, t: 0, an: 0, dir: -1, est: "espera", chefe: true, sempre: true, largo: true, grande: true, pisca: 0, dorme: 0, seq: 0, seg: 0, raiva: 0, mw: 100, alt: 60, nome: FERA.helicop.nome, caiu: P("A SERRA PAROU! ELE DORMIU. SUBA PARA A PRAIA!", "THE SAW STOPPED! IT IS ASLEEP. SWIM UP TO THE BEACH!"), vidaMax: [50, 78, 86][J.dif] }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || this.est === "espera"; } get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; }
  get fraco() { return /tonta|presa|desce/.test(this.est); }
  vai(e) { this.est = e; this.t = 0; }
  acorda() { this.x = J.trava[1] + 210; this.y = 27 * T; this.dir = -1; this.vai("entra"); Som.fx("helic"); }
  boca() { return this.x + this.dir * 112; }
  partes() { return this.est === "espera" ? [] : [[this.x, this.y + 34, 84, 66], [this.x + this.dir * 100, this.y + 36, 32, 66]]; }
  levar(t, f) {
    if (/espera|entra/.test(this.est) || this.vd <= 0) return false; if (/flash|rede/.test(t)) { if (this.cego > 0) return true; this.cego = 540; this.pisca = 8; this.vai("tonta"); return true; } this.vd -= Math.min(f, 3) * (this.fraco ? 1.5 : .45); this.pisca = 7; if (t !== "dardo") Som.fx("acerto"); if (!this.fraco && !this.disseF && this.vd < this.vidaMax * .93) { this.disseF = 1; J.aviso(P("O COURO É DURO! FAÇA A SERRA PRENDER NA CORRENTE.", "ITS HIDE IS TOUGH! GET THE SAW STUCK ON THE CHAIN.")); }
    if (this.vd <= 0) { this.vd = 0; this.solta(); this.vai("dorme"); this.dorme = 1e9; J.solto = true; J.dormiram++; Som.fx("helic"); J.cena = false; J.foco = null; J.chefeCaiu(); } return true;
  }
  solta() { if (this.cor) { this.cor.frouxa = [420, 480, 560][J.dif] + this.furia * 60; this.cor.tr = 0; this.cor = null; } }
  anda(tx, ty, v) { this.vx = aprox(this.vx, lim((tx - this.x) * .02, -v, v), .08); this.vy = aprox(this.vy, lim((ty - this.y) * .03, -1.5, 1.5), .08); this.x += this.vx; this.y += this.vy; this.an += .1 + Math.abs(this.vx) * .05; }
  morde(d) { const j = J.jog, Y = this.y + 8; if (Math.abs(j.x - this.boca()) < 36 && Math.abs(j.y - 8 - Y) < 34) return j.ferir(d, this.x, true); if (this.est === "bote" && Math.abs(j.x - this.x) < 90 && Math.abs(j.y - 8 - this.y) < 26) return j.ferir(Math.round(d * .6), this.x, true); return false; }
  bate() { J.trem(12); Som.fx("pedra"); Som.fx("estrondo"); Ctl.vibra(140); jorra(this.boca(), this.y, 24, 3, CORAL_R, { tam: 3, vida: 60, g: .05 }); const j = J.jog, A = J.trava; for (let i = 0; i < 1 + this.furia; i++) J.novo(new ChapaR(lim(j.x + sorte(-120, 120), A[0] + 60, A[1] - 60), 13 * T - i * 46)); }
  trava(c) { this.cor = c; c.tr = 9999; this.x = c.x - this.dir * 106; this.vx = 0; this.seg = 0; this.vai("presa"); J.trem(12); Ctl.vibra(160); Som.fx("corrente"); Som.fx("sino"); Som.fx("helic2"); jorra(c.x, this.y + 14, 20, 3, ["#ffee9c", "#ffb03c", "#ffffff"], { tam: 2, vida: 30, g: .03 }); if (!this.disse) { this.disse = 1; J.aviso(P("A SERRA TRAVOU NA CORRENTE! ATIRE AGORA!", "THE SAW IS JAMMED ON THE CHAIN! SHOOT NOW!")); } }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.cego > 0) this.cego--; const j = J.jog, t = this.t, e = this.est, F = this.furia, v = DIFI[J.dif].vel * (1 + F * .08), dx = j.x - this.x, A = J.trava, y1 = 38 * T, y0 = lim(j.y - 12, 16 * T, y1), kD = [.8, 1, 1.15][J.dif], bate = (d, forte) => j.ferir(Math.round(d * kD), this.x, forte);
    if (e === "espera") return; if (e !== "espera" && this.vd > 0 && A && J.t % 420 === 0 && j.muni[0] < 14 && !J.ents.some(q => q instanceof Afunda)) J.novo(new Afunda(lim(j.x + sorte(-90, 90), A[0] + 60, A[1] - 60), 13 * T, 0));
    if (e === "dorme") { if (!J.mapa.cheio(this.x, this.y + 40)) this.y += .45; if (t % 60 === 30) J.zzz(this.x + this.dir * 90, this.y - 44); return; } if (!A) return; const L = [A[0] + 150, A[1] - 150], cx = (A[0] + A[1]) / 2;
    if (F > this.raiva && !/presa|tonta|bote|alto|entra/.test(e)) { this.raiva = F; this.vai("urro"); Som.fx("helic"); J.trem(9); return; }
    if (e === "entra") { J.cena = true; J.foco = { x: Math.max(this.x - 40, cx) }; this.an += .16; const alvo = cx + 118; if (this.x > alvo) { this.x -= 2.8; for (const p of J.ents) if (p instanceof PlacaR && Math.abs(p.x - this.boca()) < 12) p.corta(); } else { this.urrou = (this.urrou || 0) + 1; if (this.urrou === 8) { for (const p of J.ents) if (p instanceof PlacaR) p.corta(); Som.fx("helic"); J.trem(12); } if (this.urrou > 88) { J.cena = false; J.foco = null; this.vai("ronda"); J.aviso(P("FIQUE ATRÁS DE UMA CORRENTE E ESPERE O BOTE!", "GET BEHIND A CHAIN AND WAIT FOR THE LUNGE!")); } } return; }
    if (e === "urro") { this.vx *= .9; this.x += this.vx; this.encara(dx); if (t > 50) this.vai("ronda"); return; }
    if (e === "ronda") {
      const lado = dx > 0 ? j.x - 224 : j.x + 224; this.anda(lim(lado, L[0], L[1]), y0, 1.9 * v); if (Math.abs(dx) > 40 || t > 50) this.encara(dx); if (Math.abs(dx) < 156 && Math.abs(j.y - 8 - this.y) < 46 && t > 34) return this.vai((dx * this.dir < 0) ? "cauda" : "bocada");
      if (t > (92 - F * 14) / v) { this.seq++; const n = [["mira", "mira", "disco"], ["mira", "disco", "mira", "alto"], ["mira", "disco", "alto", "mira"]][F]; this.vai(n[this.seq % n.length]); if (this.est === "mira") Som.fx("helic2"); } return;
    }
    if (e === "bocada") { this.vx *= .9; this.vy *= .9; this.x += this.vx; this.y += this.vy; if (t === Math.round(28 / v)) { Som.fx("morde"); this.x += this.dir * 14; this.morde(Math.round(11 * kD)); } if (t > 50) this.vai("volta"); return; }
    if (e === "cauda") { this.vx *= .9; this.x += this.vx; if (t === Math.round(26 / v)) { Som.fx("nada"); Som.fx("splash", .6); for (let i = 0; i < 12; i++) Mar.bolha(this.x - this.dir * (60 + i * 5), this.y + sorte(-30, 30)); if ((j.x - this.x) * this.dir < 30 && Math.abs(dx) < 170 && Math.abs(j.y - 8 - this.y) < 60 && bate(8, true)) j.vx = -this.dir * 5; } if (t > 46) this.vai("ronda"); return; }
    if (e === "volta") { this.anda(this.x - this.dir * 40, this.y, .8); if (t > 40 / v) this.vai("ronda"); return; }
    if (e === "mira") { if (t < 30) this.dir = Math.sign(dx) || this.dir; if (t < 36) this.y += lim((y0 - this.y) * .09, -2.6, 2.6); this.x -= this.dir * .5; this.x = lim(this.x, A[0] + 60, A[1] - 60); if (t % 12 === 6) Som.fx("serra", .5); if (t % 4 === 0) Mar.bolha(this.boca(), this.y + 14 + sorte(-10, 10)); if (t > 56 / v) { this.vai("bote"); this.pego = 0; this.vx = this.dir * 6.3 * v; Som.fx("helic"); Som.fx("serra"); } return; }
    if (e === "bote") {
      const antes = this.boca(); this.x += this.vx; this.an += .2; if (t % 3 === 0) Mar.bolha(this.x - this.dir * 60, this.y + sorte(-20, 20)); if (t % 10 === 0) Som.fx("serra", .6); const b = this.boca(), c = J.ents.find(q => q.corrente && q.pronta && (q.x - antes) * this.dir > 0 && (b - q.x) * this.dir >= 0); if (c) return this.trava(c);
      if (!this.pego && this.morde(Math.round(14 * kD))) { this.pego = 1; Som.fx("morde"); } const X = this.dir > 0 ? A[1] - 10 : A[0] + 10; if ((b - X) * this.dir >= 0) { this.x = X - this.dir * 112; this.vx = 0; this.bate(); if (F && this.seg < F && !this.pego) { this.seg++; this.vai("vira"); } else { this.seg = 0; this.vai("tonta"); this.curta = 1; } } return;
    }
    if (e === "vira") { if (t === 24) this.dir *= -1; if (t > 24 && t < 48) this.y += lim((y0 - this.y) * .09, -2.6, 2.6); if (t > 64 / v) { this.vai("bote"); this.pego = 0; this.vx = this.dir * 6.6 * v; Som.fx("helic"); } return; }
    if (e === "presa") { const c = this.cor; if (t % 24 === 0) { Som.fx("corrente", .5); J.trem(2); } this.x = c.x - this.dir * (106 + (t % 24 < 8 ? 4 : 0)); if (t > [230, 190, 160][J.dif]) { this.solta(); jorra(c.x, this.y + 10, 10, 2, ACO_R, { tam: 2, vida: 30, g: .04 }); this.vx = -this.dir * 2; this.vai("volta"); } return; }
    if (e === "tonta") { this.y = Math.min(this.y + .1, y1); if (t > (this.curta ? [84, 66, 54] : [150, 130, 110])[J.dif]) { this.curta = 0; this.vai("ronda"); } return; }
    if (e === "disco") { this.vx *= .9; this.vy *= .9; this.x += this.vx; if (t < 20) this.y += lim((y0 - this.y) * .06, -1.8, 1.8); if (t < 30) this.dir = Math.sign(dx) || this.dir; const n = F > 1 ? 2 : 1; for (let i = 0; i < n; i++) if (t === Math.round(38 / v) + i * 26) J.novo(new SerraA(this.boca(), this.y + 14, this.dir, 4.6 * Math.sqrt(v), (i ? -1 : 1) * (n > 1 ? .8 : 0))); if (t === 40 && !this.disseD) { this.disseD = 1; J.aviso(P("O DISCO VAI E VOLTA! DESVIE DUAS VEZES.", "THE DISC COMES BACK! DODGE IT TWICE.")); } if (t > 84 + n * 20) this.vai("ronda"); return; }
    if (e === "alto") { // sobe, serra o teto de um lado ao outro e derruba chapas
      if (t < 56) { this.dir = this.x < cx ? 1 : -1; this.anda(this.x < cx ? A[0] + 120 : A[1] - 120, 16.5 * T, 3); if (t === 55 && !this.disseA) { this.disseA = 1; J.aviso(P("ELE VAI SERRAR O TETO! DESVIE DAS CHAPAS.", "IT IS SAWING THE CEILING! DODGE THE PLATES.")); } this.y = aprox(this.y, 16.5 * T, 3.2); this.vy = 0; return; }
      this.x += this.dir * 3.5 * v; this.an += .2; if (t % 9 === 0) Som.fx("serra", .5); if (t % 5 === 0) { J.trem(2); jorra(this.boca(), 12.4 * T, 3, 2, ["#ffee9c", "#ffb03c"], { tam: 1, vida: 24, g: .05 }); } this.pp = (this.pp || 0) + 3.5 * v; if (this.pp > [120, 98, 86][J.dif]) { this.pp = 0; J.novo(new ChapaR(this.boca() - this.dir * 24, 13 * T)); }
      if (this.dir > 0 ? this.x > A[1] - 120 : this.x < A[0] + 120) { this.vai("desce"); J.aviso(P("ELE SE CANSOU! ATIRE!", "IT IS WORN OUT! SHOOT!")); } return;
    }
    if (e === "desce") { this.y = aprox(this.y, 27 * T, .9); this.dir = t < 6 ? Math.sign(dx) || this.dir : this.dir; if (t > [150, 125, 105][J.dif]) this.vai("ronda"); }
  }
  encara(dx) { if (Math.abs(dx) > 30) this.dir = Math.sign(dx); }
  desenhar(c) {
    const e = this.est, t = this.t; if (e === "espera") return; if (Math.abs(this.x - c.x - V.W / 2) > V.W / 2 + 150) { if (/mira|vira/.test(e) && J.t & 8) alertaKrono(this.x < c.x ? 1 : -1, this.y - c.y); return; }
    let q = Math.floor(this.an * 1.5) & 7; if (this.vd <= 0) q = t < 34 ? 18 : 19; else if (e === "tonta" || e === "desce") q = this.pisca ? 17 : 18; else if (e === "presa") q = this.pisca ? 17 : 16; else if (e === "mira") q = t < 14 ? 9 : 10; else if (e === "bote") q = this.pego ? 12 : 11; else if (e === "bocada") q = t < 20 ? 9 : t < 34 ? 12 : 8; else if (e === "volta") q = 8; else if (e === "cauda") q = t < 14 ? 14 : 15; else if (e === "vira") q = t < 40 ? 14 : 10; else if (e === "disco") q = t < 34 ? 10 : 9; else if (e === "alto") q = t < 56 ? q : 13; else if (e === "urro" || e === "entra" && this.urrou) q = 9; else if (e === "entra" && this.x < (J.trava ? J.trava[1] - 60 : 0)) q = 11;
    const o = {}; if (this.pisca & 1) o.tinta = "#fff"; const tr = (e === "mira" || e === "presa") && J.t & 2 ? 1 : 0; spr("helicop", q, this.x - c.x + tr, this.y - c.y + (this.vd > 0 ? Math.sin(J.t * .05) * 2 : 0), this.dir < 0, o); if (V.tinta) return;
    if (this.furia > 1 && this.vd > 0 && J.t & 16) halo(this.x + this.dir * 70 - c.x, this.y - c.y - 16, 12, "#ff5a34"); if (/tonta|presa|desce/.test(e)) for (const a of [0, 2.1, 4.2]) spr("fx", 5, this.x - c.x + this.dir * 84 + Math.cos(J.t * .08 + a) * 32, this.y - c.y - 48 + Math.sin(J.t * .08 + a) * 8, false, { esc: .7 });
  }
}

Object.assign(CRIAR, { stetha: e => new Stetha(e.X, e.Y, e), tulli: e => new Tulli(e.X, e.Y, e), halluci: e => new Halluci(e.X, e.Y, e), ourico: e => new Ourico(e.X, e.Y, e), vidar: e => new VidaR(e.X, e.Y, e), medusar: e => new MedusaR(e.X, e.Y, e), algar: e => new AlgaR(e.X, e.Y, e), atopo: e => new AtopoR(e.X, e.Y, e), leeds: e => new LeedsR(e.X, e.Y, e), vultoh: e => new VultoH(e.X, e.Y, e), bolsao: e => new BolsaoR(e.X, e.Y, e), corte: e => new CorteR(e.X, e.Y, e), placar: e => new PlacaR(e.X, e.Y, e), correnter: e => new CorrenteR(e.X, e.Y, e) });

PECAS.recife = ["meio2_recife", [[4, 18, 94, 113]], [[106, 35, 45, 96]], [[161, 59, 84, 72]], [[251, 19, 68, 112]], [[320, 74, 103, 57]], [[424, 0, 63, 131]], [[491, 17, 56, 114]]];
// ------------------------------------------------------------------ o fundo: o jardim de corais, que vai escurecendo até o navio afundado
{ const com = Mar.comecar, fu = Mar.fundo;
  Mar.comecar = function (m) { com.call(this, m); if (m.recife) this.car.forEach((c, i) => { c.q = [8, 10, 12, 10][i % 4]; }); };
  Mar.fundo = function (cam, t) {
    const m = this.m; if (!m.recife) return fu.call(this, cam, t); const c = V.c, s = Math.round(this.sup - cam.y); if (s > 0) { const im = IMT("pano_navios"); if (im) c.drawImage(im, panoX(im, cam, m, .5), s - 143); } if (s >= V.H) return;
    const p = lim(-s / Math.max(1, m.h * T - V.H - this.sup), 0, 1), y = Math.round(s > 0 ? s : -p * 32), A = IMT("pano_recife"), B = IMT("pano_naufragio"), [a, b] = m.troca, k = lim((cam.x + V.W / 2 - a * T) / ((b - a) * T), 0, 1); c.save(); c.beginPath(); c.rect(0, Math.max(0, s), V.W, V.H); c.clip();
    if (A && k < 1) c.drawImage(A, panoX(A, cam, m, 1, 0, b * T), y); if (B && k > 0) { c.globalAlpha = k; c.drawImage(B, panoX(B, cam, m, 1, a * T, m.w * T), y); c.globalAlpha = 1; } if (p > .35 && k < 1) { c.fillStyle = `rgba(0,14,44,${((p - .35) * .42 * (1 - k)).toFixed(2)})`; c.fillRect(0, 0, V.W, V.H); }
    const F = filaDe("recife", [30, 130], Math.ceil((m.w * T * .45 + 1000) / 500) * 500); if (F && k < 1) { c.globalAlpha = 1 - k; const d = Math.round(cam.x * .45), Y = Math.round((s > 0 ? s : 0) + 226 - p * 34 - FILA_P.recife.h); for (const [x, im] of F) { if (x - d > V.W) break; if (x - d + im.width > 0) c.drawImage(im, x - d, Y); } c.globalAlpha = 1; }
    for (const f of this.car) { if (Math.abs(f.x - cam.x - V.W / 2) > V.W / 2 + 60) continue; for (const [dx, dy, u] of f.l) sprAgua("fauna_recife", f.q + (((t + u) >> (f.susto ? 2 : 3)) & 1), f.x + dx - cam.x, f.y + dy + Math.sin((t + u) * .05) * 2 - cam.y, f.dir < 0, 3); }
    const N = m.casco3; if (N) { const x0 = Math.max(0, Math.round(N.x0 * T - cam.x)), x1 = Math.min(V.W, Math.round(N.x1 * T - cam.x)), y0 = Math.max(0, Math.round(N.y0 * T - cam.y)), y1 = Math.min(V.H, Math.round(N.y1 * T - cam.y)), im = tingida("pano_cargueiro", "#6fa4b4"); if (im && x1 > x0 && y1 > y0) { c.beginPath(); c.rect(x0, y0, x1 - x0, y1 - y0); c.clip(); c.drawImage(im, panoX(im, cam, m, 1, N.x0 * T, N.x1 * T), Math.round(-32 * lim((cam.y - N.y0 * T + 60) / ((N.y1 - N.y0) * T - V.H + 120), 0, 1))); c.fillStyle = "rgba(4,20,34,.34)"; c.fillRect(x0, y0, x1 - x0, y1 - y0); } } c.restore();
  };
}

Object.assign(CONSTRUIR, {
  recife() {
    Stetha.disse = Tulli.disse = Halluci.disse = 0; const W = 482, H = 54, m = new Mapa(W, H, "recife"); m.nado = m.recife = true; m.nivel = 8; m.ini = [9, 11]; m.fim = [471, 9]; m.correntes = []; m.troca = [236, 268]; m.cacos = CORAL_R; m.suave = 1; m.casco3 = { x0: 269, x1: 349, y0: 16, y1: 42 };
    m.trechos = [{ x0: 0, x1: 5, terra: "tabuas" }, { x0: 5, x1: 264, terra: "recife" }, { x0: 264, x1: 354, terra: "casco" }, { x0: 354, x1: 398, terra: "recife" }, { x0: 398, x1: 451, terra: "casco" }, { x0: 451, x1: W, terra: "recife" }];
    m.metas = [[20, 24], [36, 28], [54, 30], [70, 20], [84, 30], [96, 34], [110, 18], [124, 26], [134, 28], [192, 28], [204, 24], [224, 28], [252, 28], [262, 29], [280, 29], [312, 29], [326, 28], [338, 20], [352, 20], [364, 30], [378, 34], [390, 28], [402, 28], [450, 28], [458, 14], [469, 11]];
    // 1. o píer das docas e o recife raso
    m.bloco(0, 7, 5, 47).terreno([[5, 40], [13, 40], [20, 33], [39, 33], [47, 41], [62, 41]]);
    // 2. o jardim vertical: por cima, por baixo, por cima
    m.terreno([[62, 41], [100, 41], [102, 42], [128, 42]]).bloco(68, 24, 7, 18).bloco(90, 9, 8, 20).bloco(107, 23, 7, 19);
    // 3. o túnel das algas
    m.bloco(128, 9, 66, 12).terreno([[128, 42], [130, 42], [134, 38], [146, 38], [149, 35], [160, 35], [164, 39], [194, 39]]).bloco(150, 21, 9, 3).bloco(172, 21, 8, 5);
    // 4. o mar aberto e a correnteza
    m.terreno([[194, 39], [201, 46], [258, 46], [261, 43], [264, 43]]).bloco(212, 36, 5, 10).bloco(226, 9, 6, 11).bloco(240, 35, 5, 11); m.correntes.push({ x0: 219, x1: 256, y0: 20, y1: 34, vx: 1.5 });
    // 5. dentro do navio: entra pelo rombo, sobe no fundo do corredor e sai pelo convés
    m.terreno([[264, 42], [354, 42]]).bloco(264, 12, 90, 4).bloco(264, 15, 5, 11).bloco(264, 33, 5, 9).bloco(269, 24, 58, 2).bloco(284, 33, 65, 2).bloco(349, 24, 5, 18);
    // 6. a beira do abismo
    m.terreno([[354, 42], [358, 46], [390, 46], [394, 42], [396, 42]]).bloco(370, 9, 7, 17).bloco(384, 38, 5, 8);
    // 7. a luta, debaixo do casco emborcado, e a subida para a praia
    m.terreno([[396, 42], [451, 42]]).bloco(398, 8, 53, 4).terreno([[451, 42], [452, 42], [458, 36], [463, 36]]).bloco(463, 24, 4, 30).bloco(467, 14, 15, 40).bloco(473, 7, 9, 7);

    const o = (n, x, y, q) => m.obj(n, x, y, q), p = (n, x, y, q) => m.obj(n, x, y, Object.assign({ f: "recife2" }, q)), nv = (n, x, y, q) => m.obj(n, x, y, Object.assign({ f: "navios2" }, q)), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, c = (x, de) => m.chao(x, de || 22), aviso = (x, y, raio, pt, en) => e("aviso", x, y, { raio, ry: 260, txt: P(pt, en) }), dupla = (par, x, y, x0, x1, q) => { e("stetha", x, y, Object.assign({ par, x0, x1, lado: 1, dir: -1 }, q)); e("stetha", x + 4, y + 5, Object.assign({ par, x0, x1, lado: -1, dir: -1 }, q)); }, vida = l => { for (const [k, x, y] of l) e("vidar", x, y == null ? c(x) : y, { k }); };
    // corais: de trás, com o chão medido
    for (const [n, x, v] of [[4, 9], [0, 14], [1, 18.5], [5, 25], [3, 30], [0, 36, 1], [6, 41], [4, 46], [1, 51], [0, 56], [5, 61, 1], [3, 79], [4, 85], [1, 89], [5, 95], [0, 101], [3, 104.5], [4, 118], [0, 124, 1], [1, 130], [5, 138], [3, 143], [0, 156], [1, 163], [4, 170], [6, 182], [0, 188, 1], [5, 199], [4, 208], [1, 221], [0, 230], [3, 235], [4, 248, 1], [0, 255], [5, 261], [1, 358], [4, 367], [0, 379], [3, 393], [1, 456.6], [3, 464.6]]) o(n, x, c(x), v ? { vira: 1 } : null);
    p(5, 33, 33); p(2, 54, 41); p(3, 59, 41); p(5, 100, 41.6); p(6, 122, 42); p(3, 178, 39); p(2, 218.5, 46); p(1, 246.6, 46); p(5, 256, 46); p(3, 274, 42); p(6, 296, 42); p(3, 340, 33); p(3, 346, 42); p(2, 362, 46); p(1, 390, 45); for (const [x, y] of [[272, 16], [292, 16], [310, 16], [332, 16], [345, 16], [288, 26], [316, 26], [300, 35], [330, 35]]) nv(5, x, y, { topo: 1 }); nv(7, 306, 33); nv(1, 322, 42); nv(0, 290, 24, { vira: 1 }); nv(6, 278, 24); nv(4, 1.6, 7.1); nv(6, 4, 7.1); nv(3, 354.6, 32); o(4, 71.6, 24); o(0, 110, 23); o(3, 214, 36); o(1, 242, 35); o(5, 386.6, 38);
    for (const x of [22, 44, 82, 116, 136, 168, 192, 206, 238, 252, 360, 376, 458]) o(7, x, c(x) + 1, { frente: true, vira: x % 4 < 2 });

    m.obj(0, 479.6, 7, { f: "pant3" }); m.obj(4, 474.4, 7, { f: "pant3" });
    // 1.
    e("aviso", 9, 14, { raio: 60, ry: 200, txt: P("QUE ÁGUA LIMPA! O AR ACABA: RESPIRE NAS BOLHAS OU NA SUPERFÍCIE.", "SUCH CLEAR WATER! AIR RUNS OUT: BREATHE AT THE BUBBLES OR THE SURFACE.") }); it([[13, 18, 0], [18, 26, 11], [24, 30, 17], [33, 27, 0], [41, 30, 11]]); vida([["amo", 16, 22], ["tri", 28], ["est", 22], ["amo", 38, 24], ["tri", 44], ["esc", 58], ["amo", 60, 30]]); e("medusar", 27, 22, { raio: 3, roxa: 1 }); e("medusar", 33, 16, { raio: 3, roxa: 1 }); e("ar", 49.6, 41, { h: 10 }); e("tulli", 41, 26, { x0: 36, x1: 48 }); e("leeds", 30, 20, { sombra: 1, v: .9, txt: P("OLHA O TAMANHO DAQUELE PEIXE LÁ NO FUNDO!", "LOOK AT THE SIZE OF THAT FISH BACK THERE!") });
    dupla("a", 55, 27, 46, 64, { fraco: 1 }); it([[63, 38, 0], [64, 24, 11]]);
    // 2.
    e("halluci", 80, 41, { raio: 3 }); e("halluci", 72, 24, { raio: 1.6 }); it([[71, 15, 17], [78, 28, 11], [87, 39, 0], [94, 33, 11], [103, 38, 3], [110, 14, 1], [113, 20, 11], [118, 38, 7]]); vida([["tri", 84], ["amo", 80, 24], ["est", 98], ["amo", 118, 24], ["esc", 122], ["tri", 114.6]]); e("tulli", 84, 34, { x0: 77, x1: 90 }); e("tulli", 101, 31, { x0: 98, x1: 106 }); e("tulli", 103, 22, { x0: 99, x1: 106 }); e("ourico", 94, 29, { teto: 1 }); e("ourico", 91.4, 29, { teto: 1, esc: .7 }); e("ar", 98.6, 41.6, { h: 12 }); e("medusar", 116, 26, { raio: 4 }); e("medusar", 121, 20, { raio: 4, roxa: 1 }); e("medusar", 78, 18, { raio: 3 }); e("halluci", 119, 42, { raio: 2.4 }); e("posto", 126, 42);
    // 3.
    aviso(127, 30, 40, "O TÚNEL ESTÁ TOMADO DE ALGA. E AQUELE BICHO DE BOCA DE ASPIRADOR?", "THE TUNNEL IS FULL OF KELP. AND WHAT IS THAT VACUUM-MOUTHED CRITTER?"); e("atopo", 133, 31, { rota: [[139, 32], [147, 30], [156, 29], [164, 31], [170, 33], [181, 33], [187, 30], [195, 28], [201, 27]], txt: P("O ATOPODENTATUS É MANSO E ADORA ALGA. SEGURE FIRME!", "THE ATOPODENTATUS IS FRIENDLY AND LOVES KELP. HOLD ON!") }); e("algar", 144, 38, { h: 18 }); e("algar", 162.6, 37, { h: 17 }); e("algar", 185, 39, { h: 19 }); it([[149, 29, 11], [156, 27, 17], [168, 32, 11], [176, 34, 0], [191, 29, 11], [131, 25, 0], [139, 24, 7]]); vida([["amo", 150, 27], ["amo", 174, 30], ["tri", 157], ["tri", 176], ["amo", 190, 26]]); e("ar", 132, 39, { h: 9 }); e("halluci", 140.6, 38, { raio: 1.6 }); e("halluci", 175, 39, { raio: 3 });
    // 4.
    e("posto", 203, 45.4); e("leeds", 212, 29, { v: .85, txt: P("LEEDSICHTHYS! O MAIOR PEIXE QUE JÁ EXISTIU. ELE SÓ COME PLÂNCTON.", "LEEDSICHTHYS! THE LARGEST FISH THAT EVER LIVED. IT ONLY EATS PLANKTON.") }); dupla("b", 216, 26, 206, 226); e("ar", 210, 46, { h: 12 }); e("medusar", 224, 24, { raio: 4 }); e("medusar", 236, 28, { raio: 5 }); e("medusar", 249, 23, { raio: 4, roxa: 1 }); e("ourico", 229, 20, { teto: 1 }); e("ourico", 242.6, 35, {}); it([[206, 30, 0], [214, 33, 11], [222, 40, 7], [229, 24, 17], [234, 42, 1], [243, 29, 11], [253, 38, 0], [250, 14, 16]]); vida([["amo", 220, 36], ["esc", 233], ["tri", 250], ["amo", 246, 40]]); e("vultoh", 240, 30, { txt: P("AQUILO TEM UMA SERRA NO QUEIXO?", "DOES THAT THING HAVE A SAW IN ITS JAW?") }); dupla("c", 254, 30, 246, 263); e("ar", 260, 44.4, { h: 12 });
    // 5.
    e("posto", 267, 33); aviso(268, 29, 40, "UM NAVIO AFUNDADO. ENTRE PELO ROMBO!", "A SUNKEN SHIP. GO IN THROUGH THE HOLE!"); e("tulli", 280, 30, { x0: 273, x1: 288 }); e("halluci", 292, 33, { raio: 3 }); e("corte", 302, 31, { x0: 288, x1: 324 }); e("tulli", 314, 30, { x0: 306, x1: 322 }); e("halluci", 318, 33, { raio: 2.6 }); it([[284, 30, 0], [298, 30, 11], [310, 30, 17], [324, 31, 0], [336, 31, 11], [344, 31, 7], [272, 39, 0], [280, 40, 11], [292, 40, 18], [308, 40, 7], [328, 40, 9], [343, 40, 11], [320, 21, 11], [306, 21, 20], [288, 20, 11], [274, 21, 7], [338, 21, 0]]); e("tulli", 300, 39, { x0: 290, x1: 312 }); e("halluci", 334, 42, { raio: 3 }); e("halluci", 312, 24, { raio: 3 }); e("tulli", 298, 20, { x0: 284, x1: 310 }); e("bolsao", 280, 16.6, { x0: 272, x1: 290 }); e("bolsao", 337, 16.6, { x0: 329, x1: 347 }); e("bolsao", 306, 26.6, { x0: 301, x1: 311 }); e("bolsao", 336, 35.6, { x0: 330, x1: 342 }); vida([["est", 285, 33], ["tri", 298, 42], ["amo", 330, 38]]); dupla("d", 336, 28, 328, 347, { fraco: 1 });
    // 6.
    e("medusar", 360, 24, { raio: 5 }); e("medusar", 366, 34, { raio: 4, roxa: 1 }); e("ar", 365, 46, { h: 12 }); dupla("e", 378, 32, 364, 388); e("ourico", 373.6, 26, { teto: 1 }); it([[357, 26, 11], [362, 40, 0], [373, 36, 17], [380, 42, 1], [388, 34, 11], [392, 38, 0], [394, 30, 7], [383, 16, 19]]); vida([["amo", 372, 38], ["tri", 376], ["esc", 392]]); e("posto", 396, 42); aviso(394, 30, 40, "CORRENTES DE ÂNCORA. ISSO PODE SERVIR...", "ANCHOR CHAINS. THOSE MAY COME IN HANDY...");
    // 7.
    for (const y of [22.1, 32.1, 42]) e("placar", 424.6, y, { esc: .843 }); for (const x of [414, 435]) e("correnter", x, 42, { topo: 12 }); e("ar", 424.6, 42, { h: 14 }); e("ar", 403, 42, { h: 9 }); it([[409, 38, 0], [418, 24, 7], [440, 38, 7], [446, 30, 0], [430, 40, 1]]);
    e("arenab", 402, 30, { x0: 398, x1: 451, musica: "cheferecife", chefe: (x, y) => new Helicop(x, y) }); it([[456, 28, 11], [459, 22, 11]]); e("saida", 0, 0, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
