// Jurassic Finds 3, fase 7: a Caverna dos Ecos. Boca da caverna > galeria escura com tochas > vagonete > o morcego vermelho > o lago de dentro > o Bigornassauro, cego, que caça pelo som
"use strict";
const PEDRA_EC = ["#8c98a8", "#5c6878", "#c8d0dc", "#38424e"], LUZ_EC = ["#74ffd8", "#2cc8a4", "#d8fff4"], FOGO_EC = ["#ffb834", "#ff7a1c", "#ffe890"];

// ------------------------------------------------------------------ o som: tudo que faz barulho fica guardado aqui, e os bichos da caverna escutam
const ECO = { t: -999, x: 0, y: 0, isca: 0, escuro: 0, aneis: [] };
const barulho = (x, y, isca) => { if (!isca && ECO.isca && J.t - ECO.t < 110) return; Object.assign(ECO, { x, y, t: J.t, isca: isca || 0 }); ECO.aneis.push({ x, y: y - 20, t: 0, g: isca ? 1 : 0 }); if (ECO.aneis.length > 6) ECO.aneis.shift(); };
class OuvidoEc { // escuta o tiro e o tombo de quem joga, e desenha a onda do eco
  constructor(x, y) { Object.assign(this, { x, y, mt: 0, ch: true, vy: 0, sempre: true, largo: true, naFrente: true }); }
  passo() { const j = J.jog; if (j.miraT > this.mt) barulho(j.x, j.y); this.mt = j.miraT; if (j.chao && !this.ch && this.vy > 4.6) barulho(j.x, j.y); this.ch = j.chao; this.vy = j.vy; for (const a of ECO.aneis) a.t++; ECO.aneis = ECO.aneis.filter(a => a.t < 34); }
  desenhar(c) { if (V.tinta) return; const k = V.c, era = k.globalAlpha; for (const a of ECO.aneis) { k.globalAlpha = (a.g ? .6 : .26) * (1 - a.t / 34); anel(a.x - c.x, a.y - c.y, 10 + a.t * (a.g ? 3.4 : 2.2), a.g ? "#ffe890" : "#a8d8e8"); } k.globalAlpha = era; }
}

// ------------------------------------------------------------------ luz: escuridão, tochas e cogumelos que acendem
class EscuroEc extends EscuroCr { // no corredor é sempre escuro; na arena só quando alguém apaga as tochas
  constructor(x, y, o) { super(x, y, o); this.so = o.so; }
  passo() { super.passo(); if (this.so) { const x = J.jog.x, d = x > this.x0 && x < this.x1; this.f = aprox(this.f || 0, d && J.t < ECO.escuro ? 1 : 0, .05); this.k = this.f; } }
}
class TochaEc {
  constructor(x, y, o) { Object.assign(this, { x, y, ac: o && o.ac ? 1 : 0, t: x % 60, bloq: 0, longe: true, largo: true, sempre: true, tocha: true }); this.luz = this.ac ? [4, -60, 100] : null; }
  passo() { this.t++; const j = J.jog; if (!this.ac && J.t > this.bloq && Math.abs(j.x - this.x) < 16 + j.mw && Math.abs(j.y - this.y) < 44 && j.est !== "morto") { this.ac = 1; Som.fx("ventor", .2); Som.fx("estalo", .2); jorra(this.x + 4, this.y - 62, 12, 1.8, FOGO_EC, { tam: 2, g: -.03, vida: 28 }); } this.luz = this.ac ? [4, -60, 100 + Math.sin(this.t * .2) * 3] : null; }
  apaga() { if (!this.ac) return; this.ac = 0; this.bloq = J.t + 70; for (let i = 0; i < 4; i++) J.fx(14, this.x + 4, this.y - 62, { vy: -.5 - i * .1, vida: 40, esc: .5 }); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -80 || x > V.W + 80) return; const k = V.c, X = Math.round(x), Y = Math.round(y); k.fillStyle = "#140c0a"; k.fillRect(X - 9, Y - 50, 7, 53); k.fillStyle = "#5c3c24"; k.fillRect(X - 8, Y - 49, 5, 52); k.fillStyle = "#8c6038"; k.fillRect(X - 8, Y - 49, 2, 52); /* a tocha fica presa num mourão */ spr("obj_ecob", this.ac ? 0 : 1, x, y - 18); if (V.tinta) return; if (this.ac) halo(x + 4, y - 60, 17 + Math.sin(this.t * .24) * 2, "#ffb040"); else if (J.t & 16 && Math.abs(J.jog.x - this.x) < 90) halo(x + 4, y - 56, 5, "#ff8a3c"); }
}
class CogumEc { // o cogumelo guarda luz: encoste ou acerte um tiro que ele acende
  constructor(x, y, o) { Object.assign(this, { x, y, lit: o && o.ac ? 1e9 : 0, frio: 0, t: x % 90, longe: true, largo: true, sempre: true, cogum: true, vira: o && o.vira }); this.luz = null; }
  partes() { return [[this.x, this.y, 20, 66]]; }
  acende() { if (this.lit > 0 || this.frio > 0) return; this.lit = 540; Som.fx("ping"); jorra(this.x, this.y - 58, 10, 1.6, LUZ_EC, { tam: 2, g: -.02, vida: 34 }); }
  apaga(n) { if (this.lit > 1e8) return; this.lit = 0; this.frio = n || 60; }
  levar() { this.acende(); return false; }
  passo() { this.t++; const j = J.jog; if (this.lit > 0) this.lit--; else if (this.frio > 0) this.frio--; else if (Math.abs(j.x - this.x) < 12 + j.mw && Math.abs(j.y - this.y) < 60 && j.est !== "morto") this.acende(); this.luz = this.lit > 0 ? [0, -54, 88 + Math.sin(this.t * .06) * 4] : null; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -90 || x > V.W + 90) return; const l = this.lit > 0 && !(this.lit < 80 && this.lit & 8); spr("obj_ecos", l ? 3 : 4, x, y + 3, this.vira); if (l && !V.tinta) halo(x, y - 60, 24 + Math.sin(this.t * .06) * 3, "#74ffd8"); }
}

// ------------------------------------------------------------------ pedra que cai do teto e pedra baixa que obriga a abaixar
class EstalaEc {
  constructor(x, y, o) { Object.assign(this, { x, y, est: o && o.ja ? 1 : 0, ja: o && o.ja, k: (o && o.k) || 0, q: o && o.q, t: 0, vy: 0, largo: true, esc: .56 }); this.H = 40; }
  passo() {
    this.t++; const j = J.jog, m = J.mapa; if (this.est === 0) { if (Math.abs(j.x - this.x) < 38 && j.y > this.y && j.y - this.y < 230) { this.est = 1; this.t = 0; Som.fx("pedra", .3); } return; }
    if (this.est === 1) { if (this.t % 5 === 0) J.fx(0, this.x + sorte(-12, 12), this.y + 6, { cor: escolha(PEDRA_EC), tam: 2, vy: 1, g: .14, vida: 40 }); if (this.t > (this.ja ? 38 + this.k : 34) / vel_()) { this.est = 2; Som.fx("quebra", .2); } return; }
    this.vy = Math.min(6.6, this.vy + .3); this.y += this.vy; if (Math.abs(j.x - this.x) < 11 + j.mw && j.y > this.y + 6 && j.y - j.alt < this.y + this.H - 4 && j.est !== "morto") j.ferir(8, this.x);
    const p = m.piso(this.x, this.y + this.H - 12, this.y + this.H + 8, false, true); if (p != null || this.y > m.h * T) { this.morto = true; if (p != null) { Som.fx("pedra"); J.trem(3); jorra(this.x, p - 10, 14, 2.6, PEDRA_EC, { tam: 3, vida: 36 }); if (this.q != null) J.novo(new Item(this.x, p - 26, this.q, { cai: 1 })); } }
  }
  desenhar(c) { const x = this.x - c.x + (this.est === 1 && this.t & 2 ? 1 : 0), y = this.y - c.y; if (this.ja && this.est === 1 && !V.tinta && this.t & 4) { const p = J.mapa.piso(this.x, this.y + 40, this.y + 400, false, true); if (p != null) { V.c.fillStyle = "#ff5a34"; for (const s of [-12, -2, 8]) V.c.fillRect(Math.round(x + s), Math.round(p - c.y - 2), 6, 2); } } spr("obj_ecos", 1, x, y, false, { topo: true, esc: this.esc }); }
}
class BaixaEc { // estalactite no caminho do vagonete: abaixe
  constructor(x, y, o) { Object.assign(this, { x, y, h: (o && o.h) || 74, vira: o && o.vira, largo: true }); this.esc = this.h / 74; }
  passo() { const j = J.jog; if (Math.abs(j.x - this.x) < 9 + j.mw && j.y > this.y + 10 && j.y - j.alt < this.y + this.h - 6 && j.est !== "morto") j.ferir(8, this.x); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -80 || x > V.W + 120) return; spr("obj_ecos", 1, x, y, this.vira, { topo: true, esc: this.esc }); const d = this.x - J.jog.x; if (!V.tinta && d > 20 && d < 190 && J.t & 8 && J.jog.plat instanceof VagoEc) txt(P("ABAIXE", "DUCK"), x, y + this.h + 12, "verm", 1, "c"); }
}

// ------------------------------------------------------------------ Drepanosaurus: anda de cabeça para baixo, pendura-se pela cauda e passa a garra
class DrepaEc extends Bicho {
  constructor(x, y, o) { super(x, y + 44, 17, 40, 2.2); const r = ((o && o.raio) || 3) * T; Object.assign(this, { teto: 1, yt: y, x0: x - r, x1: x + r, folga: 0, n: 0, largo: true, dir: (o && o.dir) || -1 }); }
  partes() { const p = /pende|garra/.test(this.est); return this.teto ? [[this.x, this.yt + (p ? 86 : 48), 24, p ? 86 : 48]] : [[this.x, this.y, 26, 56]]; }
  grav() { if (this.teto) { this.vx = this.vy = 0; return; } super.grav(); }
  solta() { if (!this.teto) return; const c = this.dorme, z = this.tonto; this.teto = 0; this.y = this.yt + 62; this.vx = 0; this.vy = .5; this.chao = false; this.est = "cai"; this.t = 0; this.dorme = c; this.tonto = z; }
  levar(t, f, d) { const ok = super.levar(t, f, d); if (ok && this.teto && (this.fora || this.acum > 1.4)) this.solta(); return ok; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (this.teto) {
      if (e === "pende") { if (this.t < 12) this.dir = Math.sign(dx) || this.dir; if (this.t > 34 / v) { espera_(this, "garra"); Som.fx("lanca", .3); } return; }
      if (e === "garra") { if (this.t > 3 && this.t < 14 && Math.abs(j.x - this.x - this.dir * 16) < 26 + j.mw && j.y > this.yt + 30 && j.y - j.alt < this.yt + 90) j.ferir(9, this.x); if (this.t > 24) { if (++this.n > 2) { this.n = 0; this.solta(); Som.fx("drepa"); } else { espera_(this, "ronda"); this.folga = J.t + 70 / v; } } return; }
      this.est = "ronda"; this.x += this.dir * .6; this.an += .07; if (this.x < this.x0) this.dir = 1; else if (this.x > this.x1) this.dir = -1; if (a < 32 && j.y > this.yt + 40 && j.y - this.yt < 190 && J.t > this.folga && j.est !== "morto" && !J.calmos) { espera_(this, "pende"); Som.fx("drepa"); if (!DrepaEc.disse) { DrepaEc.disse = 1; J.aviso(P("OLHE PARA CIMA! O DREPANOSAURUS TEM UMA GARRA GIGANTE. ABAIXE!", "LOOK UP! THE DREPANOSAURUS HAS A GIANT CLAW. DUCK!")); } } return;
    }
    if (e === "cai") { this.grav(); if (this.chao) { espera_(this, "anda"); this.folga = J.t + 30; J.trem(2); } return; }
    if (e === "arranha") { this.vx = this.t < 10 ? 0 : this.t < 18 ? this.dir * 2 : 0; this.grav(); if (this.t === 14) { Som.fx("lanca", .3); if (Math.abs(j.x - this.x - this.dir * 28) < 24 + j.mw && j.y > this.y - 46 && j.y - j.alt < this.y - 6) j.ferir(9, this.x); } if (this.t > 38) { espera_(this, "anda"); this.folga = J.t + 60 / v; } return; }
    this.est = "anda"; if (this.isca(150)) return; this.encara(dx, 10); this.vx = a < 40 || a > 260 || this.parede || this.beira(this.dir, 6) ? 0 : this.dir * .95 * v; this.grav(); this.an += Math.abs(this.vx) * .08; if (a < 52 && Math.abs(j.y - this.y) < 44 && J.t > this.folga && this.chao && !J.calmos) espera_(this, "arranha");
  }
  desenhar(c) {
    const e = this.est, tn = this.pisca & 1 && this.pisca > 0 ? "#ffffff" : undefined; if (this.teto) { const q = e === "pende" ? 4 : e === "garra" ? 5 : Math.floor(this.an * 2) & 3; spr("drepa", q, this.x - c.x + (e === "pende" && this.t & 2 ? 1 : 0), this.yt - c.y - 1, this.dir < 0, { topo: true, tinta: tn }); return; }
    this.ponto("drepa", this.dorme > 0 ? 11 : this.tonto > 0 ? 10 : e === "cai" ? 6 : e === "arranha" ? (this.t < 12 ? 7 : 8) : Math.abs(this.vx) > .1 ? 7 + 2 * (Math.floor(this.an * 2) & 1) : 7, { x: c.x, y: c.y - 3 });
  }
}

// ------------------------------------------------------------------ Drepanônico: dorme pendurado pela garra da cauda. Tiro por perto acorda; pedra jogada longe leva ele embora
class DreponEc extends Bicho {
  constructor(x, y, o) { super(x, y + 80, 12, 42, 1.5); Object.assign(this, { teto: 1, yt: y, folga: 0, raio: (o && o.raio) || 58, largo: true, est: "sono", dir: (o && o.dir) || -1 }); }
  partes() { return this.teto ? [[this.x, this.yt + 86, 14, 84]] : [[this.x, this.y, 18, 46]]; }
  grav() { if (this.teto) { this.vx = this.vy = 0; return; } super.grav(); }
  levar(t, f, d) { const ok = super.levar(t, f, d); if (ok && this.teto) { this.teto = 0; this.y = this.yt + 76; this.vy = .4; this.vx = 0; this.chao = false; if (!this.fora) espera_(this, "salto"); } return ok; }
  passo() {
    if (this.base()) return; const j = J.jog, isca = ECO.isca && J.t - ECO.t < 130, X = isca ? ECO.x : j.x, dx = X - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (this.teto) {
      if (e === "acorda") { if (this.t > 30 / v) { espera_(this, "balanca"); this.dir = Math.sign(dx) || 1; } return; }
      if (e === "balanca") { if (this.t > 46 / v) { this.dir = Math.sign(dx) || this.dir; this.teto = 0; this.y = this.yt + 74; this.vy = -1; this.vx = lim(dx / 30, -3.2, 3.2); this.chao = false; espera_(this, "salto"); Som.fx("drepon"); } return; }
      this.est = "sono"; if (J.calmos || j.est === "morto") return; const ouviu = J.t - ECO.t < 3 && Math.abs(ECO.x - this.x) < (ECO.isca ? 260 : 150) && Math.abs(ECO.y - this.yt) < 190; if (ouviu || Math.abs(j.x - this.x) < this.raio && j.y > this.yt && j.y - this.yt < 190) { espera_(this, "acorda"); Som.fx("drepon", .4); if (!DreponEc.disse) { DreponEc.disse = 1; J.aviso(P("TIRO ACORDA OS BICHOS DAQUI! ESSES DORMEM PENDURADOS PELA CAUDA.", "GUNSHOTS WAKE THINGS UP HERE! THESE ONES SLEEP HANGING BY THE TAIL.")); } } return;
    }
    if (e === "salto") { this.grav(); this.an += .1; if (this.toca(13, 38) && j.ferir(7, this.x)) this.vx *= -.4; if (this.chao && this.t > 3) { espera_(this, Math.abs(j.x - this.x) < 26 ? "corre" : "preso"); if (this.est === "preso") { Som.fx("pedra", .3); jorra(this.x + this.dir * 22, this.y - 3, 6, 1.6, PEDRA_EC, { tam: 2, vida: 24 }); } this.folga = J.t + 80 / v; } return; }
    if (e === "preso") { this.vx = 0; this.grav(); if (this.t > [70, 54, 44][J.dif]) espera_(this, "corre"); return; }
    if (e === "arma") { this.vx = 0; this.encara(dx, 4); this.grav(); if (this.t > 18 / v) { this.vy = -3.9; this.vx = lim(dx / 28, -3.4, 3.4); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; this.y -= 2; espera_(this, "salto"); Som.fx("drepon", .5); } return; }
    this.est = "corre"; if (this.isca(150)) return; this.encara(dx, 10); this.vx = a < 20 || a > 210 || this.parede || this.beira(this.dir, 6) ? 0 : this.dir * 1.8 * v; this.grav(); this.an += Math.abs(this.vx) * .08; if (a < 96 && a > 24 && Math.abs(j.y - this.y) < 60 && J.t > this.folga && this.chao && !isca && !J.calmos) espera_(this, "arma");
  }
  desenhar(c) {
    const e = this.est, tn = this.pisca & 1 && this.pisca > 0 ? "#ffffff" : undefined; if (this.teto) { const q = e === "sono" ? 0 : e === "acorda" ? 1 : this.t >> 3 & 1 ? 2 : 3; spr("drepon", q, this.x - c.x, this.yt - c.y - 1, false, { topo: true, tinta: tn }); if (e === "sono" && this.t % 150 === 40) J.zzz(this.x, this.yt + 80); return; }
    this.ponto("drepon", this.dorme > 0 ? 11 : this.tonto > 0 ? 10 : e === "salto" ? 8 : e === "preso" ? 9 : e === "arma" ? 4 : Math.abs(this.vx) > .1 ? 4 + (Math.floor(this.an * 2) & 3) : 4, { x: c.x, y: c.y - 3 });
  }
}

// ------------------------------------------------------------------ Diplorraptor: Velociraptor com cabeça de bumerangue. Corre no seco e nada no lago
class DiploEc extends Bicho {
  constructor(x, y, o) { super(x, y, 19, 42, [2, 2.6, 3][J.dif]); Object.assign(this, { raioR: 66, folga: 0, cx: x, dir: (o && o.dir) || -1 }); }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "chama") { this.vx = 0; this.encara(dx, 6); this.grav(); if (this.t > 28 / v) espera_(this, "corre"); return; }
    if (e === "corre") {
      this.encara(dx, 14); this.vx = this.parede || this.beira(this.dir, 6) ? 0 : this.dir * 2.35 * v; this.grav(); this.an += Math.abs(this.vx) * .07; if (Math.sign(dx) === this.dir && this.chao && Math.abs(j.y - this.y) < 60) { if (a < 54) { espera_(this, "cabeca"); return; } if (a > 88 && a < 136 && J.t > this.folga) { espera_(this, "agacha"); return; } } if (this.t > 220 || a > 330 || Math.abs(this.x - this.cx) > 330) espera_(this, "ronda"); return;
    }
    if (e === "cabeca") { this.vx = this.t < 13 ? 0 : this.t < 20 ? this.dir * 2.6 : 0; if (this.beira(this.dir, 6)) this.vx = 0; this.grav(); if (this.t === 15) Som.fx("chute", .3); if (this.t > 14 && this.t < 21 && Math.abs(j.x - this.x - this.dir * 36) < 20 + j.mw && j.y > this.y - 40 && j.y - j.alt < this.y - 6) j.ferir(9, this.x); if (this.t > 44) { espera_(this, "volta"); } return; }
    if (e === "agacha") { this.vx = 0; this.grav(); if (this.t > 20 / v) { espera_(this, "bote"); this.vy = -3.9; this.vx = this.dir * 3.5; this.chao = false; this.y -= 2; Som.fx("diplor", .6); } return; }
    if (e === "bote") { this.grav(); if (this.toca(22, 36) && j.ferir(9, this.x)) this.vx *= -.3; if (this.chao && this.t > 4) { espera_(this, "volta"); this.folga = J.t + 120 / v; } return; }
    if (e === "volta") { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > 46 / v) espera_(this, "corre"); return; }
    if (this.isca(200)) return; if (this.ve(176, 54) && !J.calmos && Math.abs(this.x - this.cx) < 250) { espera_(this, "chama"); this.dir = Math.sign(dx) || 1; Som.fx("diplor"); if (!DiploEc.disse) { DiploEc.disse = 1; J.aviso(P("UM RAPTOR COM CABEÇA DE BUMERANGUE! ELE CORRE E NADA.", "A RAPTOR WITH A BOOMERANG HEAD! IT RUNS AND IT SWIMS.")); } return; } this.ronda(.8);
  }
  desenhar(c) { const e = this.est; this.ponto("diplor", this.dorme > 0 ? 14 : this.tonto > 0 ? 13 : e === "chama" ? 15 : e === "cabeca" ? (this.t < 13 ? 9 : 11) : e === "agacha" ? 9 : e === "bote" ? (this.vy < 0 ? 12 : 10) : e === "volta" ? 9 : Math.abs(this.vx) > .1 ? Math.floor(this.an * 2) & 3 : 8, { x: c.x, y: c.y - 3 }); }
}
class DiploAg extends NadaRc { // o mesmo bicho debaixo d'água
  constructor(x, y, o) { super(x, y, 24, 20, [1.8, 2.4, 2.8][J.dif], o); this.folga = 0; }
  partes() { return [[this.x, this.y + 4, 44, 28]]; }
  passo() {
    if (this.parado()) return; const j = J.jog, v = vel_(), dx = j.x - this.x, dy = j.y - 8 - (this.y - 10), casa = j.nada && j.x > this.x0 - 60 && j.x < this.x1 + 60 && this.perto(this.est === "ronda" ? 160 : 240, 120), outro = J.ents.some(e => e !== this && e instanceof DiploAg && /arma|bote/.test(e.est) && !e.fora);
    if (this.est === "bote") { nadarPara(this, this.vx, this.vy); this.an += .26; if (!this.pegou && Math.abs(j.x - this.x - this.dir * 24) < 26 + j.mw && Math.abs(dy) < 22 && j.ferir(9, this.x)) this.pegou = 1; if (this.t > 25) espera_(this, "volta"); return; }
    if (this.est === "arma") { this.encara(dx, 4); nadarPara(this, -this.dir * .4, lim(dy * .04, -.7, .7)); if (this.t > 30 / v) { const L = Math.hypot(dx, dy) || 1; espera_(this, "bote"); this.pegou = 0; this.dir = Math.sign(dx) || this.dir; this.vx = dx / L * 4.1 * v; this.vy = dy / L * 2.8 * v; Som.fx("nada"); Som.fx("diplor", .3); for (let i = 0; i < 4; i++) Mar.bolha(this.x - this.dir * 30, this.y - 8 + sorte(-6, 6)); } return; }
    if (this.est === "volta") { this.vx = aprox(this.vx, -Math.sign(dx) * 1.5, .1); this.vy = aprox(this.vy, dy > 0 ? -.7 : .7, .06); nadarPara(this, this.vx, this.vy); if (Math.abs(this.vx) > .3) this.dir = Math.sign(this.vx); this.an += .1; if (this.t > 70 / v) { espera_(this, casa ? "cerca" : "ronda"); } return; }
    if (this.est === "cerca") { if (!casa) return espera_(this, "ronda"); this.encara(dx, 10); const tx = j.x - Math.sign(dx) * 96; this.vx = aprox(this.vx, lim((tx - this.x) * .05, -1.9, 1.9) * v, .1); this.vy = aprox(this.vy, lim(dy * .04, -1.2, 1.2), .08); nadarPara(this, this.vx, this.vy); this.an += .06 + Math.abs(this.vx) * .04; if (this.t > 60 / v && !outro && Math.abs(dx) < 140 && Math.abs(dy) < 60) { espera_(this, "arma"); } return; }
    this.passeia(.85); if (casa && this.t > 20) espera_(this, "cerca");
  }
  desenhar(c) { const e = this.est; this.ponto("diplor", this.dorme > 0 ? 14 : this.tonto > 0 ? 13 : e === "bote" ? 10 : 4 + (Math.floor(this.an * 2) & 3), { x: c.x + (e === "arma" && J.t & 2 ? 1 : 0), y: c.y - 4 }); }
}
class PocoEc { // poço no chão: borbulha e o Diplorraptor pula de dentro
  constructor(x, y, o) { Object.assign(this, { x, y, est: 0, t: 0, vazio: o && o.vazio, longe: true, largo: true }); if (J.jog && J.jog.x > x + 80) this.est = 2; }
  passo() { this.t++; const j = J.jog, dx = j.x - this.x; if (this.est === 0) { if (Math.abs(dx) < 104 && Math.abs(j.y - this.y) < 60 && j.est !== "morto" && !J.calmos) { this.est = 1; this.t = 0; Som.fx("bolha"); } return; } if (this.est === 1) { if (this.t % 6 === 0) { J.fx(12, this.x + sorte(-18, 18), this.y - 36); Som.fx("bolha", .2); } if (this.t > 50 / vel_()) { this.est = 2; respinga(this.x, this.y - 36, 16, 3); Som.fx("splash"); const e = J.novo(new DiploEc(this.x, this.y - 34, { dir: Math.sign(dx) || -1 })); Object.assign(e, { est: "bote", t: 0, vy: -5.2, vx: lim(dx / 40, -2.6, 2.6), chao: false, folga: J.t + 160 }); Som.fx("diplor"); } } }
  desenhar(c) { spr("obj_ecos", 7, this.x - c.x, this.y - c.y + 4); }
}

// ------------------------------------------------------------------ o sino e as pedras: barulho longe da gente
class SinoEc { // atire no sino, ou bata nele com CIMA
  constructor(x, y) { Object.assign(this, { x, y, frio: 0, g: 0, longe: true, largo: true, sempre: true, sino: true }); }
  partes() { return [[this.x, this.y - 14, 15, 60]]; }
  toca() { if (this.frio > 0) return; this.frio = [420, 560, 640][J.dif]; this.g = 90; Som.fx("sino"); barulho(this.x, this.y, 2); }
  levar(t) { if (this.frio > 0) return false; this.toca(); return /dardo|raio/.test(t); }
  passo() { if (this.frio > 0) this.frio--; if (this.g > 0) this.g--; const j = J.jog; if (!this.frio && Math.abs(j.x - this.x) < 20 && Math.abs(j.y - this.y) < 24 && j.chao) { J.dicaUsar = { x: this.x, y: this.y - 92 }; if (Ctl.ap.cima) this.toca(); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -60 || x > V.W + 60) return; const k = V.c, X = Math.round(x), Y = Math.round(y); for (const [a, b, w, h] of [[-24, -84, 5, 87], [19, -84, 5, 87], [-29, -86, 58, 6]]) { k.fillStyle = "#140c0a"; k.fillRect(X + a - 1, Y + b - 1, w + 2, h + 1); k.fillStyle = "#5c3c24"; k.fillRect(X + a, Y + b, w, h); k.fillStyle = "#8c6038"; if (w > 9) k.fillRect(X + a, Y + b, w, 2); else k.fillRect(X + a, Y + b, 2, h); } spr("obj_ecob", 4, x + (this.g ? Math.sin(this.g * .5) * 3 * this.g / 90 : 0), y - 80, false, Object.assign({ topo: true }, this.g ? { giro: Math.sin(this.g * .5) * .16 * this.g / 90 } : {})); if (!V.tinta && !this.frio && J.t >> 4 & 1) halo(x, y - 52, 9, "#ffd870"); }
}
class PedraEc { // a pedra jogada: onde bate, faz barulho
  constructor(x, y, d) { Object.assign(this, { x, y, vx: d * 3.7, vy: -4.7, t: 0, n: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .2; const m = J.mapa; if (m.cheio(this.x + this.vx, this.y)) this.vx *= -.4; else this.x += this.vx; const p = this.vy > 0 ? m.piso(this.x, this.y - 1, this.y + this.vy, true, true) : null; if (p != null) { this.y = p; if (!this.n++) { barulho(this.x, this.y, 1); Som.fx("pedra"); jorra(this.x, this.y - 3, 8, 2, PEDRA_EC, { tam: 2, vida: 26 }); } this.vy *= -.4; this.vx *= .5; if (this.n > 3) this.morto = true; } else this.y += this.vy; if (this.t > 200) this.morto = true; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); k.fillStyle = "#14181e"; k.fillRect(x - 4, y - 8, 8, 8); k.fillStyle = "#8c98a8"; k.fillRect(x - 3, y - 7, 6, 5); k.fillStyle = "#c8d0dc"; k.fillRect(x - 2, y - 7, 3, 2); }
}
class PilhaEc { // pilha de pedras: CIMA joga uma para a frente
  constructor(x, y, o) { Object.assign(this, { x, y, frio: 0, K: (o && o.K) || 150, longe: true, largo: true, sempre: true, pilha: true }); }
  joga(j) { this.frio = this.K; J.novo(new PedraEc(j.x + j.dir * 10, j.y - 34, j.dir)); Som.fx("lanca", .4); }
  passo() { if (this.frio > 0) this.frio--; const j = J.jog; if (!this.frio && Math.abs(j.x - this.x) < 24 && Math.abs(j.y - this.y) < 24 && j.chao) { J.dicaUsar = { x: this.x, y: this.y - 48 }; if (Ctl.ap.cima) this.joga(j); } }
  desenhar(c) { spr("obj_ecob", 5, this.x - c.x, this.y - c.y + 3); if (!V.tinta && !this.frio && J.t >> 4 & 1) halo(this.x - c.x, this.y - c.y - 30, 6, "#d8e8ff"); }
}

// ------------------------------------------------------------------ o vagonete: sobe em cima da carga e ele vai pelo trilho, por cima do abismo
class TrilhoEc {
  constructor(x, y, o) { this.R = o.rota.map(([a, b]) => [a * T, b * T]); this.L = [0]; for (let i = 1; i < this.R.length; i++) this.L.push(this.L[i - 1] + Math.hypot(this.R[i][0] - this.R[i - 1][0], this.R[i][1] - this.R[i - 1][1])); Object.assign(this, { x, y, longe: true, largo: true, sempre: true }); this.tam = this.L[this.L.length - 1]; }
  em(s) { s = lim(s, 0, this.tam); let i = 1; while (i < this.L.length - 1 && s > this.L[i]) i++; const u = (s - this.L[i - 1]) / (this.L[i] - this.L[i - 1]), a = this.R[i - 1], b = this.R[i]; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; }
  yem(x) { for (let i = 1; i < this.R.length; i++) if (x <= this.R[i][0]) { const a = this.R[i - 1], b = this.R[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return this.R[this.R.length - 1][1]; }
  passo() { }
  desenhar(c) {
    if (V.tinta) return; const k = V.c, X0 = this.R[0][0], X1 = this.R[this.R.length - 1][0], a = Math.max(X0, Math.floor(c.x / 4) * 4), b = Math.min(X1, c.x + V.W); if (b <= a) return;
    for (let x = Math.ceil((a - 20) / 72) * 72; x < b + 20; x += 72) if (x > X0 + 40 && x < X1 - 40) { const y = this.yem(x) - c.y, s = Math.round(x - c.x); for (let i = 0; i < 12; i++) { const Y = Math.round(y + 6 + i * 18); if (Y > V.H) break; k.fillStyle = ["#6c4c30", "#60442c", "#543c26", "#463222", "#38281c", "#2c2018", "#221a16", "#1a1514", "#141112", "#100e10", "#0c0b0e", "#08080c"][i]; k.fillRect(s - 14 - i, Y, 5, 18); k.fillRect(s + 10 + i, Y, 5, 18); if (i % 3 === 1) k.fillRect(s - 14 - i, Y + 4, 28 + i * 2, 4); } }
    for (let x = a; x < b; x += 4) { const y = Math.round(this.yem(x) - c.y), s = Math.round(x - c.x); if (Math.floor(x / 4) % 4 === 0) { k.fillStyle = "#1c120c"; k.fillRect(s - 3, y + 1, 9, 6); k.fillStyle = "#7c5836"; k.fillRect(s - 2, y + 2, 7, 3); } k.fillStyle = "#20242c"; k.fillRect(s, y - 2, 4, 4); k.fillStyle = "#a8b4c4"; k.fillRect(s, y - 2, 4, 1); }
  }
}
class VagoEc { // plataforma que só anda com alguém em cima
  constructor(x, y, o) { this.tr = new TrilhoEc(x, y, o); this.H = 42; const [a, b] = this.tr.em(0); Object.assign(this, { x: a, y: b - this.H, s: 0, v: 0, est: 0, t: 0, g: 0, pw: 27, pa: 0, dx: 0, dy: 0, plataforma: true, troca: true, largo: true, sempre: true }); if (J.jog && J.jog.x > this.tr.R[this.tr.R.length - 1][0] + 60) { this.s = this.tr.tam; this.est = 2; } }
  passo() {
    const j = J.jog, em = j.plat === this, x = this.x, y = this.y, R = this.tr; this.t++; if (this.est === 0) { this.v = 0; if (em) { this.est = 1; this.t = this.fora = 0; Som.fx("trilho"); if (!VagoEc.disse) { VagoEc.disse = 1; J.aviso(P("SEGURA! PEDRA BAIXA? ABAIXE!", "HOLD ON! LOW ROCK? DUCK!")); } } }
    else if (this.est === 1) { this.v = aprox(this.v, 2.7, .035); this.s += this.v; if (this.t % 13 === 0) Som.fx("trilho", .1); if (this.t % 7 === 0) J.fx(0, this.x + sorte(-14, 14), this.y + this.H, { cor: escolha(FOGO_EC), tam: 1, vx: -1.4, vy: -.7, g: .1, vida: 14 }); this.fora = em ? 0 : (this.fora || 0) + 1; if (this.s >= R.tam) { this.s = R.tam; this.v = 0; this.est = 2; this.t = 0; Som.fx("lataria"); J.trem(5); } else if (this.fora > 100) this.est = 3; }
    else if (this.est === 2) { if (this.t > 60 && j.x < R.R[0][0] + 60 && !em) this.est = 3; }
    else { this.s = Math.max(0, this.s - 6); if (em) this.est = 1; if (this.s <= 0) { this.est = 0; this.t = 0; } }
    const [a, b, g] = R.em(this.s); this.x = a; this.y = b - this.H; this.g = aprox(this.g, g, .05); this.dx = this.x - x; this.dy = this.y - y;
    if (this.est === 1 && em) this.veio = 1; else if (this.est !== 1 || j.est !== "dor") this.veio = 0; if (this.veio && j.est === "dor" && Math.abs(j.x - this.x) < 90) j.x = lim(j.x + this.dx, this.x - 16, this.x + 16); // a pancada não arranca ninguém do carrinho
  }
  desenhar(c) { this.tr.desenhar(c); const x = this.x - c.x, y = this.y + this.H - c.y; if (x < -80 || x > V.W + 80) return; spr("obj_ecob", 2, x, y + 1, false, { giro: this.g }); if (this.est === 0 && !V.tinta && J.t & 16 && J.jog.x < this.x + 30 && J.jog.x > this.x - 200) J.seta(Math.round(x), Math.round(y - 62), true); }
}

// ------------------------------------------------------------------ lagoa de verdade: quem cai nela passa a nadar, e a margem faz o contrário. Vale para qualquer fase
class LagoaEc {
  constructor(x, y, o) { const m = J.mapa; Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, n: o.n * T, cor: o.cor || [[2, "rgba(10,72,84,.36)"], [46, "rgba(6,34,56,.26)"], [104, "rgba(4,18,38,.26)"]], risco: o.risco || ["#d8fff0", "#4aa492"], facho: o.facho, txt: o.txt, corr: o.corr || [], t: 0, cd: 0, largo: true, sempre: true, troca: true, longe: true }); m.trocaNado = 1; (m.lagoas = m.lagoas || []).push(this); }
  passa(a, b) { for (const k of ["vida", "vidaMax", "muni", "arma", "dir", "inv", "falaS", "falaT", "p"]) if (a[k] !== undefined) b[k] = a[k]; b.seguro = a.seguro; J.jog = b; return b; }
  liga() { const m = J.mapa; m.nado = true; m.correntes = this.corr; m.nivel = this.n / T; Object.assign(Mar, { m, car: [], sup: this.n }); }
  entra(j) { this.liga(); Mar.bol = []; Mar.t = 0; const d = this.passa(j, new Mergulhador(j.quem, j.x, Math.min(j.y, J.mapa.h * T - 8))); d.vx = j.vx * .7; d.vy = lim(j.vy, 0, 2.4); d.seguro = j.seguro; J.fx(13, d.x, this.n); Som.fx("splash"); jorra(d.x, this.n, 10, 2.4, RESPINGO, { tam: 2, vida: 30 }); if (this.txt && !this.foi) { this.foi = 1; J.aviso(this.txt); } }
  sai(j, x, y) { const h = this.passa(j, new Humano(j.quem, x, y)); h.seguro = [x, y]; h.vx = j.vx * .5; J.mapa.nado = false; Mar.bol = []; J.fx(13, j.x, this.n); Som.fx("splash"); this.cd = 14; }
  passo() {
    this.t++; if (this.cd > 0) this.cd--; const j = J.jog, m = J.mapa, n = this.n; if (j.est === "morto" || J.fimT) return; if (j.nada && m.nivel === n / T && (j.x < this.x0 - 6 || j.x > this.x1 + 6 || j.y < n - 30)) return this.sai(j, j.x, j.y); /* saiu da água por outro caminho */ if (j.x < this.x0 || j.x > this.x1) return;
    if (!j.nada) { if (this.cd > 0 || j.y < n + 22) return; if (!m.cheio(j.x, n + 50)) this.entra(j); return; }
    if (m.nivel !== n / T) this.liga(); const k = Ctl.k, d = k.dir - k.esq; if (this.cd > 0 || j.est === "dor" || j.y - j.alt > n + 12) return;
    const p = m.piso(j.x, n - 34, n + 34, true, true); if (p != null && p - n < 32) return this.sai(j, j.x, p); // praia: já dá pé
    if (d) { const X = j.x + d * (j.mw + 12), q = m.piso(X, n - 36, n + 12, true, true); if (q != null && !m.cheio(X, q - 20) && !m.cheio(X, q - 40)) { this.sai(j, X, q); J.jog.dir = d; } } // borda: empurre para o lado que sobe
  }
  agua(cam, t) {
    const k = V.c, m = J.mapa, X = Math.round(cam.x), a = Math.max(0, this.x0 - X), b = Math.min(V.W, this.x1 - X), s = Math.round(this.n - cam.y); if (b <= a || s >= V.H) return; const y0 = Math.max(0, s);
    for (const [d, cor] of this.cor) { const y = Math.max(0, s + d); if (y >= V.H) continue; const E = this.x0 - X, D = this.x1 - X, F = 40; k.fillStyle = cor; const i0 = Math.max(a, E + F), i1 = Math.min(b, D - F); if (i1 > i0) k.fillRect(i0, y, i1 - i0, V.H - y); const era = k.globalAlpha; for (let i = 0; i < F; i += 8) { k.globalAlpha = era * (i + 4) / F; if (E + i + 8 > 0 && E + i < V.W) k.fillRect(E + i, y, 8, V.H - y); if (D - i > 0 && D - i - 8 < V.W) k.fillRect(D - i - 8, y, 8, V.H - y); } k.globalAlpha = era; }
    if (this.facho) { k.save(); k.beginPath(); k.rect(a, y0, b - a, V.H - y0); k.clip(); k.fillStyle = this.facho; for (let i = 0; i < 6; i++) { const x = ((i * 97 - cam.x * .35 + Math.sin(t * .008 + i) * 16) % (V.W + 160) + V.W + 160) % (V.W + 160) - 80, w = 14 + i % 3 * 9; k.beginPath(); k.moveTo(x, s); k.lineTo(x + w, s); k.lineTo(x + w - 60, s + 260); k.lineTo(x - 80, s + 260); k.fill(); } k.restore(); }
    if (m.nado && m.nivel === this.n / T) for (const o of Mar.bol) { const x = Math.round(o.x - cam.x), y = Math.round(o.y - cam.y); k.fillStyle = "#d8fff0"; if (o.g) { k.fillRect(x + 1, y, 3, 1); k.fillRect(x + 1, y + 4, 3, 1); k.fillRect(x, y + 1, 1, 3); k.fillRect(x + 4, y + 1, 1, 3); } else k.fillRect(x, y, 2, 2); }
    if (s > -4) for (let x = a; x < b; x += 2) { const w = x + X; if (m.cheio(w, this.n + 3)) continue; const y = s + Math.round(Math.sin(w * .08 + t * .07) * 1.3 + Math.sin(w * .023 - t * .04) * 1.5); k.fillStyle = this.risco[0]; k.fillRect(x, y, 2, 1); k.fillStyle = this.risco[1]; k.fillRect(x, y + 1, 2, 2); }
  }
  desenhar() { }
}
{ const ag = Cenario.prototype.agua; Cenario.prototype.agua = function (cam, t) { ag.call(this, cam, t); const L = J.mapa && J.mapa.lagoas; if (L) for (const l of L) l.agua(cam, t); }; const fr = Mar.frente; Mar.frente = function (cam, t) { if (!J.mapa.lagoas) return fr.call(this, cam, t); }; }
class ArEc extends ArP { // fenda que solta bolha: encha o peito aqui
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (V.tinta || x < -20 || x > V.W + 20) return; k.fillStyle = "#0a1218"; k.fillRect(x - 11, y - 4, 22, 6); k.fillStyle = "#4c5a68"; k.fillRect(x - 13, y - 5, 5, 6); k.fillRect(x + 8, y - 6, 5, 7); k.fillStyle = "#8c98a8"; k.fillRect(x - 13, y - 5, 5, 1); k.fillRect(x + 8, y - 6, 5, 1); halo(x, y - 6, 8, "#74ffd8"); if (J.mapa.nado && J.jog.ar < 45 && J.t & 16) J.seta(x, y - 40, true); }
}

// ------------------------------------------------------------------ os moradores mansos
class VidaEc {
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k, x0: x, y0: y, t: x * 7 % 200 | 0, dir: x & 1 ? 1 : -1, est: 0, vy: 0, largo: true, longe: o.k !== "peixe" }); if (o.k === "fio") this.luz = [0, 20, 46]; }
  passo() {
    this.t++; const j = J.jog, a = Math.abs(j.x - this.x), b = Math.abs(j.y - this.y), k = this.k;
    if (k === "peixe") { if (Math.hypot(a, b) < 46 && !(this.susto > 0)) { this.susto = 50; this.dir = Math.sign(this.x - j.x) || 1; } if (this.susto > 0) this.susto--; const nx = this.x + this.dir * (this.susto ? 2 : .5); if (J.mapa.cheio(nx + this.dir * 14, this.y - 6) || !this.susto && Math.abs(nx - this.x0) > 70 && Math.sign(nx - this.x0) === this.dir) this.dir *= -1; else this.x = nx; this.y = this.y0 + Math.sin(this.t * .03) * 6; return; }
    if (k === "grilo") { if (this.est === 0 && a < 40 && b < 40 && this.t > 40) { this.est = 1; this.vy = -3.4; this.dir = Math.sign(this.x - j.x) || 1; } if (this.est) { this.vy += .22; this.x += this.dir * 1.6; this.y += this.vy; if (this.y >= this.y0) { this.y = this.y0; this.est = 0; this.t = 0; if (J.mapa.piso(this.x + this.dir * 40, this.y - 8, this.y + 8, true, true) == null) this.dir *= -1; } } return; }
    if (k === "morc") { if (this.est === 0) { if (a < 70 && b < 170) { this.est = 1; this.t = 0; this.dir = j.dir || 1; Som.fx("asa", .3); Som.fx("morceg", .1); } return; } this.x += this.dir * (1.9 + Math.sin(this.t * .1) * .6); this.y += Math.sin(this.t * .13 + this.x0) * 1.6 + (this.t < 24 ? 1.6 : -.35); if (this.t > 260) this.morto = true; return; }
    if (k === "shuv") { if (this.est === 0) { if (a < 118 && b < 60) { this.est = 1; this.t = 0; this.dir = Math.sign(this.x - j.x) || 1; Som.fx("compy", .2); } return; } this.x += this.dir * 3.1; if (J.mapa.cheio(this.x + this.dir * 14, this.y - 12) || J.mapa.piso(this.x + this.dir * 10, this.y - 10, this.y + 22, true, true) == null || this.t > 150) this.morto = true; else { const p = J.mapa.piso(this.x, this.y - 14, this.y + 24, true, true); if (p != null) this.y = p; } return; }
    if (k === "carang" || k === "salam") { if (this.t % 260 < 150) { this.x += this.dir * .25; if (Math.abs(this.x - this.x0) > 34) this.dir = Math.sign(this.x0 - this.x); } }
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y, t = this.t, k = this.k; if (x < -40 || x > V.W + 40) return; if (k === "peixe") return spr("fauna_cav", 4 + (t >> 3 & 1), x, y, this.dir < 0); if (k === "grilo") return spr("fauna_cav", this.est ? 13 : 12, x, y + 2, this.dir < 0); if (k === "morc") return this.est ? spr("fauna_cav", t >> 2 & 1 ? 1 : (t >> 3 & 1) * 2, x, y, this.dir < 0) : spr("fauna_cav", 3, x, y, false, { topo: true }); if (k === "shuv") return this.est ? spr("fauna_cav", 9, x, y + 3 - (t >> 2 & 1), this.dir < 0) : t % 160 < 130 ? spr("fauna_cav", 10 + (t % 160 > 120 ? 1 : 0), x, y - 18, false) : 0;
    if (k === "carang") return spr("fauna_cav", 15, x, y + 3, this.dir < 0); if (k === "salam") return spr("fauna_cav", 6 + (t >> 4 & 1), x, y + 3, this.dir < 0); if (k === "fio") { spr("fauna_cav", 14, x, y, false, { topo: true }); if (!V.tinta) halo(x, y + 26, 11 + Math.sin(t * .05) * 3, "#4ae8d8"); }
  }
}

// ------------------------------------------------------------------ luta do meio: o morcego vermelho gigante. Luz de cogumelo deixa ele tonto
class MorcegEc {
  constructor(x, y, o) { Object.assign(this, { x, y: o.yt * T + 50, y0: y, yt: o.yt * T, A: [o.x0 * T, o.x1 * T], t: 0, an: 0, est: "espera", dir: -1, vx: 0, vy: 0, seq: -1, raiva: 0, mw: 34, alt: 60, pisca: 0, dorme: 0, sempre: true, largo: true, grande: true, inimigo: true, olho: .8, nome: P("MORCEGO VERMELHO", "RED BAT"), vidaMax: [26, 54, 60][J.dif] }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || this.est === "espera"; } get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; } get noChao() { return /chao|tonto|dorme/.test(this.est); }
  vai(e) { this.est = e; this.t = 0; }
  partes() { if (this.fora || this.est === "abre") return []; return this.noChao ? [[this.x, this.y0, 48, 52]] : [[this.x, this.y + 34, 40, 66]]; }
  levar(t, f) {
    if (this.fora || this.est === "abre") return false; if (t === "flash" && !this.noChao) { this.ofusca(); return true; } const F = Math.min(f, 3) * (this.est === "tonto" ? 1.25 : this.est === "chao" ? 1 : .6); this.vd -= F; this.pisca = 6;
    if (this.vd <= 0) { this.vd = 0; this.dormiu(); } return true;
  }
  ofusca(g) { if (g) { g.apaga([320, 440, 500][J.dif]); } this.vai("cega"); this.vy = -1; Som.fx("morceg2"); Som.fx("ping"); jorra(this.x, this.y, 20, 3, LUZ_EC, { tam: 2, g: 0, vida: 34 }); if (!this.disse) { this.disse = 1; J.aviso(P("A LUZ DO COGUMELO CEGOU ELE! ATIRE!", "THE MUSHROOM LIGHT BLINDED IT! SHOOT!")); } }
  luz_() { return J.ents.find(e => e.cogum && e.lit > 0 && Math.abs(e.x - this.x) < 44 && Math.abs(e.y - 50 - this.y) < 84); }
  dormiu() { this.vai("cega"); this.fim = 1; J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; ECO.escuro = 0; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.dormiram++; for (const e of J.ents) if (e.tocha) { e.bloq = 0; } J.novo(new Item(this.x - 50, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + 50, J.cam.y + 10, 1, { cai: 1 })); J.novo(new Item(this.x + 74, J.cam.y + 4, 19, { cai: 1 })); J.aviso(P("O MORCEGÃO DORMIU! BONS SONHOS DE CABEÇA PARA CIMA.", "THE BIG BAT IS ASLEEP! SWEET DREAMS, RIGHT SIDE UP.")); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, t = this.t, e = this.est, [A, B] = this.A, y0 = this.y0, v = vel_() * (1 + this.furia * .08), dx = j.x - this.x, m = (A + B) / 2;
    if (e === "espera") { if (j.x < A + 130 || j.x > B || !j.chao || j.est === "morto" || Math.abs(j.y - y0) > 60) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const q of J.ents) if (q.inimigo && q !== this && !q.chefe && Math.abs(q.x - this.x) < 700) q.morto = true; J.cena = true; this.vai("abre"); return; }
    if (e === "abre") { J.foco = { x: this.x, y: this.yt + 90 }; if (t === 34) Som.fx("asa"); if (t === 62) { Som.fx("morceg2"); J.trem(9); Ctl.vibra(180); J.aviso(P("O DONO DA CAVERNA ACORDOU! ELE NÃO SUPORTA LUZ: ACENDA OS COGUMELOS.", "THE OWNER OF THE CAVE IS AWAKE! IT CANNOT STAND LIGHT: LIGHT THE MUSHROOMS.")); } if (t > 118) { J.cena = false; J.foco = null; this.vai("voa"); } return; }
    if (e === "dorme") { if (t % 60 === 30) J.zzz(this.x + 30, y0 - 40); return; }
    muniCai(this); if (!this.noChao && !this.fim) { this.an += .13; if (t % 22 === 0) Som.fx("asa", .3); }
    if (this.furia > this.raiva && !this.fim) { this.raiva = this.furia; J.novo(new Item(m + (j.x < m ? 90 : -90), J.cam.y + 10, this.furia === 1 ? 7 : 1, { cai: 1 })); }
    if (e === "cega") { this.vy = Math.min(6, this.vy + .25); this.y += this.vy; this.x = lim(this.x, A + 60, B - 60); if (this.y >= y0 - 22) { this.y = y0 - 40; J.trem(8); Som.fx("estrondo", .4); jorra(this.x, y0 - 4, 16, 2.6, PEDRA_EC, { tam: 3, vida: 36 }); this.vai(this.fim ? "dorme" : "tonto"); } return; }
    if (e === "tonto") { if (t > [220, 176, 150][J.dif]) { this.y = y0 - 60; this.vai("voa"); Som.fx("asa"); } return; }
    if (e === "chao") { if (t === 1) this.dir = Math.sign(dx) || 1; const K = Math.round(30 / v); if (t === K) { Som.fx("asa"); Som.fx("lanca", .3); if ((j.x - this.x) * this.dir > -20 && Math.abs(dx) < 78 + j.mw && j.y > y0 - 50) j.ferir(10, this.x, true); } if (t > K + [62, 48, 40][J.dif]) { this.y = y0 - 60; this.vai("voa"); } return; }
    const L = /voa|lado|rasa|desce|mira/.test(e) && this.luz_(); if (L) return this.ofusca(L);
    const segue = (X, Y, f) => { this.vx = aprox(this.vx, lim((X - this.x) * .06, -f, f), .2); this.vy = aprox(this.vy, lim((Y - this.y) * .07, -f, f), .22); this.x += this.vx; this.y += this.vy; if (Math.abs(this.vx) > .5) this.dir = Math.sign(this.vx); };
    if (e === "voa") { segue(lim(j.x + Math.sin(t * .035) * 120, A + 60, B - 60), y0 - 122 + Math.sin(t * .08) * 9, 2.8); if (t > [100, 74, 58][J.dif]) { this.seq++; const g = [["lado", "mira", "grito"], ["lado", "grito", "lado", "mira"], ["grito", "lado", "mira", "lado"]][this.furia]; this.vai(g[this.seq % g.length]); if (this.est === "lado") this.s = j.x < m ? 1 : -1; } return; }
    if (e === "lado") { segue(this.s > 0 ? B - 46 : A + 46, y0 - 100, 4.4); if (Math.abs(this.x - (this.s > 0 ? B - 46 : A + 46)) < 18 || t > 130) { this.dir = -this.s; if (!this.av) { this.av = J.t; Som.fx("morceg"); if (!this.disseR) { this.disseR = 1; J.aviso(P("RASANTE! ABAIXE, OU ESPERE ATRÁS DE UM COGUMELO ACESO.", "SWOOP! DUCK, OR WAIT BEHIND A GLOWING MUSHROOM.")); } } } if (this.av && J.t - this.av > 26 / v) { this.av = 0; this.dir = -this.s; this.vai("rasa"); Som.fx("ventania", .3); } return; }
    if (e === "rasa") { const u = Math.abs(this.x - (this.s > 0 ? B - 46 : A + 46)), F = Math.abs(this.x - (this.s > 0 ? A + 46 : B - 46)); this.x += this.dir * 4.5 * v; const Y = y0 - 54 - Math.max(0, 46 - u * .6) - Math.max(0, 46 - F * .5); this.y = aprox(this.y, Y, 4); if (Math.abs(j.x - this.x) < 44 + j.mw && j.y - j.alt < this.y + 22 && j.y > this.y - 20) j.ferir(10, this.x, true); if (this.dir > 0 ? this.x > B - 46 : this.x < A + 46) { this.vx = this.dir; this.vy = -1; this.vai("voa"); if (this.furia > 0 && !this.dupla) { this.dupla = 1; this.s = this.dir; this.vai("lado"); } else this.dupla = 0; } return; }
    if (e === "mira") { segue(j.x, y0 - 128, 3.6); this.alvoX = lim(this.x, A + 40, B - 40); if (t > 56 / v) { this.vai("desce"); this.x = this.alvoX; Som.fx("morceg"); } return; }
    if (e === "desce") { if (t < 14) return; this.y += 7; if (Math.abs(j.x - this.x) < 26 + j.mw && j.y > this.y - 30 && j.y - j.alt < this.y + 36) j.ferir(12, this.x, true); if (this.y >= y0 - 40) { this.y = y0 - 40; J.trem(6); Som.fx("pouso"); jorra(this.x, y0 - 3, 12, 2.4, PEDRA_EC, { tam: 2, vida: 30 }); this.vai("chao"); } return; }
    if (e === "grito") { segue(m, y0 - 124, 3); this.dir = Math.sign(dx) || 1; if (t === 30) { Som.fx("morceg2"); J.trem(9); Ctl.vibra(120); for (const q of J.ents) { if (q.tocha && q.x > A && q.x < B) q.apaga(); if (q.cogum && q.x > A && q.x < B) q.apaga(40); } ECO.escuro = J.t + 430; for (let i = 0; i < 3; i++) ECO.aneis.push({ x: this.x, y: this.y, t: -i * 7, g: 1 }); const N = 2 + this.furia; for (let i = 0; i < N; i++) J.novo(new EstalaEc(lim(j.x + (i - (N - 1) / 2) * 74 + sorte(-8, 8), A + 24, B - 24), this.yt, { ja: 1, k: i * 14 })); } if (t > 84) this.vai("voa"); }
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x, br = this.pisca & 1 && this.pisca > 0 ? "#ffffff" : undefined; if (x < -150 || x > V.W + 150) return; if (e === "espera" || e === "abre") { const q = e === "espera" ? (t % 220 > 150 ? 9 : 8) : t < 30 ? 9 : t < 58 ? 10 : 6; return spr("morceg", q === 6 ? 6 : q, x, this.yt - c.y - 1, false, { topo: true }); }
    if (this.noChao) { const q = e === "dorme" ? 31 : e === "tonto" ? (t < 10 ? 29 : 30) : t < 14 ? 27 : t < 44 ? 28 : 27; spr("morceg", q, x, this.y0 - c.y + 3, this.dir < 0, { tinta: br }); if (e === "tonto" && !V.tinta) for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + Math.cos(J.t * .08 + a) * 26, this.y0 - c.y - 62 + Math.sin(J.t * .08 + a) * 6, false, { esc: .6 }); return; }
    const q = e === "cega" ? 7 : e === "rasa" ? 4 : e === "desce" ? 5 : e === "grito" && t > 20 && t < 70 ? 6 : Math.floor(this.an) & 3; spr("morceg", q, x + (e === "lado" && this.av && J.t & 2 ? 1 : 0), this.y - c.y, this.dir < 0, { tinta: br });
    if (V.tinta) return; if (e === "lado" && this.av || e === "mira" && t & 4 || e === "desce" && t < 14) txt("!", x, this.y - c.y - 58, "verm", 2, "c"); if (e === "mira" || e === "desce") { V.c.fillStyle = "#ff5a34"; const X = Math.round((e === "mira" ? this.x : this.alvoX) - c.x), Y = Math.round(this.y0 - c.y - 2); if (t & 4) for (const s of [-22, -8, 6, 20]) V.c.fillRect(X + s - 4, Y, 9, 2); }
  }
}

// ------------------------------------------------------------------ chefão: o Bigornassauro. Não enxerga nada: vai atrás do último barulho
Object.assign(FERA, { bigor: { mw: 40, alt: 96, res: 1e9, v: 1.5, cor: 3.9, dano: 12, cab: [84, 86], corpo: 100, vida: [62, 96, 94], couro: .45, voz: "bigor", voz2: "bigor2", nome: P("BIGORNASSAURO", "ANVILSAURUS"), q: CHQ } });
class BigorEc extends Chefao {
  constructor(x, y, o) { super(x, y, "bigor", { caiu: P("O BIGORNASSAURO DORMIU! AGORA SÓ SE ESCUTA A ÁGUA PINGANDO.", "THE ANVILSAURUS IS ASLEEP! NOW ALL YOU HEAR IS DRIPPING WATER.") }); Object.assign(this, { y0: y, P: o.P.map(q => q * T), yt: o.yt * T, calma: 58, margem: 96, semCauda: 1, lascas: PEDRA_EC, largo: true, sempre: true, alvo: x, sabe: 0, olho: .8, seq: -1 }); }
  grav() { this.vy = Math.min(8, this.vy + .28); this.x += this.vx; this.y += this.vy; this.chao = this.y >= this.y0; if (this.chao) { this.y = this.y0; this.vy = 0; } }
  acorda() { this.escondido = false; this.x = this.P[1]; this.y = this.y0; this.dir = -1; espera_(this, "entra"); this.sabe = J.t; this.alvo = J.jog.x; }
  partes() { if (/entra|fundo/.test(this.est)) return []; const d = this.dir, b = /preso|garras/.test(this.est) ? 34 : /tonta|cansa/.test(this.est) ? 20 : 0; return [[this.x, this.y, 62, 88], [this.x + d * 84, this.y - 24 + b, 28, 62]]; }
  levar(t, f, d) { if (/preso|tonta/.test(this.est)) f = Math.min(f, 3) * .8; if (this.est === "preso") { this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") this.est = "preso"; return ok; } return super.levar(t, f, d); }
  aoRugir() { const m = (J.trava[0] + J.trava[1]) / 2, x = J.jog.x < m ? m + 110 : m - 110; if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item(x, J.cam.y + 16, 7, { cai: 1 })); J.novo(new Item(m, J.cam.y + 10, 0, { cai: 1 })); J.aviso(P("ELE RASPA A BIGORNA NO TETO: CUIDADO COM AS PEDRAS!", "HE SCRAPES HIS ANVIL ON THE CEILING: WATCH FOR FALLING ROCKS!")); } if (this.furia === 2 && !this.deu2) { this.deu2 = 1; J.novo(new Item(x, J.cam.y + 12, 1, { cai: 1 })); J.novo(new Item(m, J.cam.y + 4, 18, { cai: 1 })); J.novo(new Item(m + 40, J.cam.y + 4, 7, { cai: 1 })); } }
  ouve() { const j = J.jog; if (J.t - ECO.t <= 1) { this.alvo = ECO.x; this.sabe = J.t; if (ECO.isca) this.som = { x: ECO.x, k: ECO.isca, t: J.t }; } else if (!(ECO.isca && J.t - ECO.t < 110) && Math.abs(j.x - this.x) < 156 && (Math.abs(j.vx) > 1.2 && j.chao || Math.abs(j.x - this.x) < 46)) { this.alvo = j.x; this.sabe = J.t; } }
  passo() { if (this.vd > 0 && !/entra|espera/.test(this.est)) { muniCai(this); this.ouve(); } super.passo(); }
  escolhe(a) { const L = [["garras", "corta", "mergulha"], ["arranca", "garras", "raspa", "mergulha", "corta"], ["arranca", "grita", "mergulha", "garras", "raspa", "corta"]][this.furia], n = L[this.seq % L.length]; return a > 210 && /garras|corta/.test(n) ? (this.seq & 1 ? "arranca" : "mergulha") : n; }
  e_entra() { // sobe do poço do meio
    J.cena = true; J.foco = { x: this.P[1], y: this.y0 - 84 }; const t = this.t; this.vx = 0; if (t < 74) { if (t % 5 === 0) { J.fx(12, this.x + sorte(-22, 22), this.y0 + 2); Som.fx("bolha", .1); } if (t % 12 === 0) J.trem(3); return; } if (t === 74) { this.vy = -5.6; this.chao = false; this.y -= 2; this.molha(); Som.fx("bigor2"); } this.grav(); if (this.chao && t > 80) { this.urro = (this.urro || 0) + 1; if (this.urro === 1) { J.trem(10); Som.fx("estrondo", .4); } if (this.urro === 20) { Som.fx("bigor"); J.trem(10); Ctl.vibra(200); J.aviso(P("ELE É CEGO, MAS ESCUTA TUDO! TIRO CHAMA, SILÊNCIO ESCONDE.", "HE IS BLIND, BUT HE HEARS EVERYTHING! SHOTS CALL HIM, SILENCE HIDES YOU.")); } if (this.urro > 90) { J.cena = false; J.foco = null; this.sabe = J.t; espera_(this, "anda"); } }
  }
  q_entra() { return this.urro ? (this.urro > 18 && this.urro < 76 ? 9 : 8) : 21; }
  molha() { Som.fx("splash"); respinga(this.x, this.y0 + 4, 26, 4); for (const d of [-30, 0, 30]) J.fx(13, this.x + d, this.y0 + 4); J.trem(5); }
  e_anda(q, w, v) {
    const s = this.som; if (s && J.t - s.t < 170) { this.som = null; this.ido = s; espera_(this, "vaisom"); return; } const dx = this.alvo - this.x, a = Math.abs(dx), d = Math.sign(dx) || this.dir; if (J.t - this.sabe > [120, 96, 84][J.dif]) { espera_(this, "escuta"); return; }
    if (d !== this.dir && a > 24) { this.vx = 0; this.grav(); if (this.t > 16) { this.dir = d; this.t = 0; } return; } this.vx = a > 104 ? this.dir * this.f.v * v : 0; this.grav(); this.an += Math.abs(this.vx) * .055; const p = Math.floor(this.an * 1.5); if (p !== this.pas) { this.pas = p; if (p % 4 === 0) { Som.fx("passo", .2); J.trem(2); } }
    if (this.t > this.calma / v - this.furia * 10) { this.seq++; espera_(this, this.escolhe(a)); }
  }
  e_escuta(q, w, v) { this.vx = 0; this.grav(); if (J.t - this.sabe < 3 || this.som) { espera_(this, "anda"); return; } if (this.t === 20) Som.fx("bigor2", .3); if (this.t % 60 === 59) this.dir *= -1; if (!this.disse) { this.disse = 1; J.aviso(P("ELE PERDEU A GENTE! NEM RESPIRE.", "HE LOST US! DON'T EVEN BREATHE.")); } if (this.t > 170) { this.alvo = J.jog.x + sorte(-90, 90); this.sabe = J.t; espera_(this, "raspa"); } }
  q_escuta() { return this.t % 60 < 34 ? 8 : 23; }
  e_corta(q, w, v, j) { const K = Math.round(34 / v), t = this.t; this.vx = t < K && Math.abs(this.alvo - this.x) > 110 ? this.dir * 1.5 * v : 0; this.grav(); this.an += Math.abs(this.vx) * .055; if (t === 2) Som.fx("bigor2", .3); if (t === K) Som.fx("lanca"); if (t >= K && t < K + 9) { const d = (j.x - this.x) * this.dir; if (d > 0 && d < 142 + j.mw && j.y > this.y - 92 && j.y - j.alt < this.y - 31) j.ferir(11, this.x, true); } if (t > K + 22) espera_(this, "cansa"); }
  q_corta() { return this.t < Math.round(34 / (vel_() * (1 + this.furia * .09))) ? 10 : 15; }
  e_garras(q, w, v, j) { const K = Math.round((this.curta ? 26 : 44) / v), t = this.t; this.vx = t < K - 12 && Math.abs(this.alvo - this.x) > 104 ? this.dir * 1.7 * v : 0; this.grav(); if (t === 3) Som.fx("bigor2"); if (t === K) { this.pegou = 0; J.trem(9); Som.fx("pedra"); Som.fx("lanca"); const X = this.x + this.dir * 108; jorra(X, this.y - 4, 18, 3, PEDRA_EC, { tam: 3, vida: 40 }); const d = (j.x - this.x) * this.dir; if (d > 20 && d < 150 && j.y > this.y - 40) this.pegou = j.ferir(13, this.x, true) ? 1 : 0; J.novo(new Abalo(X, this.y, this.dir, { dano: 9, v: 2.6 * v, vida: 60 })); espera_(this, "preso"); if (this.curta || !this.pegou) this.t = this.curta ? -40 : 0; else this.t = 50; this.curta = 0; if (!this.disseP) { this.disseP = 1; J.aviso(P("AS GARRAS PRENDERAM NO CHÃO! ATIRE!", "HIS CLAWS ARE STUCK IN THE GROUND! SHOOT!")); } } }
  q_garras() { return this.t < 10 ? 10 : 13; }
  e_preso() { this.vx = 0; this.grav(); if (this.t % 26 === 0) { Som.fx("rangeg", .2); J.fx(14, this.x + this.dir * 100, this.y - 3); } if (this.t > [118, 92, 74][J.dif]) espera_(this, "anda"); }
  q_preso() { return this.dor > 0 && this.t & 4 ? 16 : 14; }
  e_arranca(q, w, v) { this.vx = 0; this.grav(); const dx = this.alvo - this.x; if (this.t === 1) this.dir = Math.sign(dx) || this.dir; if (this.t % 13 === 0) { J.fx(14, this.x - this.dir * 24, this.y - 2); Som.fx("caixa", .1); J.trem(1.5); } if (this.t > 50 / v) { this.fimX = this.alvo + this.dir * 90; espera_(this, "dispara"); Som.fx("bigor"); } }
  q_arranca() { return 10; }
  e_dispara(q, w, v, j) { this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 34, this.y - 2); J.trem(3); Som.fx("passo", .1); } if (Math.abs(j.x - this.x - this.dir * 30) < 72 + j.mw && j.y > this.y - 40) j.ferir(this.f.dano, this.x, true); const L = this.margem + 4, p = this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L; if (p) { espera_(this, "tonta"); this.t = 30; J.trem(12); Som.fx("pedra"); Som.fx("quebra"); jorra(this.x + this.dir * 100, this.y - 50, 20, 3, PEDRA_EC, { tam: 3, vida: 50 }); } else if ((this.x - this.fimX) * this.dir > 0 || this.t > 170) espera_(this, "cansa"); }
  q_dispara() { return Math.floor(this.an * 2) % 8; }
  e_mergulha(q, w, v, j) { if (this.t === 1) this.pz = this.P.slice().sort((p, r) => Math.abs(p - this.x) - Math.abs(r - this.x))[0]; const d = this.pz - this.x; if (this.pula) { this.vx = lim(d * .1, -2, 2); this.grav(); if (this.chao) { this.pula = 0; this.molha(); espera_(this, "fundo"); } return; } this.dir = Math.abs(d) > 6 ? Math.sign(d) : this.dir; this.vx = lim(d, -2.7 * v, 2.7 * v); this.grav(); this.an += Math.abs(this.vx) * .07; if (Math.abs(j.x - this.x - this.dir * 40) < 46 + j.mw && j.y > this.y - 40 && Math.abs(this.vx) > 1.5) j.ferir(8, this.x, true); if (Math.abs(d) < 30) { this.pula = 1; this.vy = -4; this.chao = false; this.y -= 2; Som.fx("bigor2", .4); } }
  q_mergulha() { return this.pula ? 21 : Math.floor(this.an * 2) % 8; }
  e_fundo(q, w, v) {
    const t = this.t, K = [96, 78, 66][J.dif]; this.vx = 0; this.y = this.y0; if (t < 40) { if (t % 8 === 0) J.fx(12, this.x + sorte(-16, 16), this.y0 + 2); return; } if (t === 40) { const L = this.P.slice().sort((p, r) => Math.abs(p - this.alvo) - Math.abs(r - this.alvo)); this.x = L[0]; Som.fx("bolha"); if (!this.disseM) { this.disseM = 1; J.aviso(P("ELE NADA POR BAIXO! SAIA DE PERTO DAS BOLHAS.", "HE SWIMS UNDERNEATH! STAY AWAY FROM THE BUBBLES.")); } }
    if (t % 4 === 0) { J.fx(12, this.x + sorte(-24, 24), this.y0 + 2); Som.fx("bolha", .1); } if (t % 10 === 0) J.trem(2); if (t > 40 + K) { const dx = this.alvo - this.x; this.dir = Math.sign(dx) || this.dir; espera_(this, "salta"); this.vy = -6.3; this.vx = lim(dx / 46, -2.5, 2.5); this.chao = false; this.y -= 2; this.molha(); Som.fx("bigor"); }
  }
  e_salta(q, w, v, j) { this.grav(); if (Math.abs(j.x - this.x - this.dir * 20) < 60 + j.mw && j.y > this.y - 80 && j.y - j.alt < this.y - 10) j.ferir(this.f.dano, this.x, true); if (this.chao && this.t > 6) { J.trem(11); Som.fx("estrondo", .4); Som.fx("passo"); this.vx = 0; for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 40, this.y, d, { dano: 9, v: 2.5 * v, vida: 80 })); espera_(this, "cansa"); this.t = -14; } }
  q_salta() { return 21; } q_fundo() { return 20; }
  e_raspa(q, w, v) { this.vx = 0; this.grav(); const t = this.t, N = 3 + this.furia; if (t === 6) Som.fx("bigor2"); if (t > 12 && t < 84) { if (t % 4 === 0) { J.fx(0, this.x + sorte(-30, 30), this.y - 122, { cor: escolha(FAISCA), tam: 2, vx: sorte(-2, 2), vy: sorte(0, 1.4), g: .16, vida: 24 }); } if (t % 16 === 0) { Som.fx("rangeg", .2); J.trem(3); } } if (t > 18 && (t - 18) % 17 === 0 && (t - 18) / 17 <= N) { const i = (t - 18) / 17, X = lim((i % 2 ? this.alvo : J.jog.x) + sorte(-1, 1) * (i < 2 ? 10 : 70), J.trava[0] + 24, J.trava[1] - 24); if (Math.abs(X - this.x) > 70 || i % 2) J.novo(new EstalaEc(X, this.yt, { ja: 1 })); } if (t > 110) espera_(this, "anda"); }
  q_raspa() { return 22; }
  e_grita() { this.vx = 0; this.grav(); if (this.t === 16) { Som.fx("bigor"); J.trem(11); Ctl.vibra(160); ECO.escuro = J.t + 480; for (const q of J.ents) if (q.tocha && q.x > J.trava[0] && q.x < J.trava[1]) q.apaga(); for (let i = 0; i < 3; i++) ECO.aneis.push({ x: this.x + this.dir * 80, y: this.y - 90, t: -i * 7, g: 1 }); if (!this.disseG) { this.disseG = 1; J.aviso(P("ELE APAGOU AS TOCHAS! ENCOSTE NELAS PARA ACENDER.", "HE BLEW OUT THE TORCHES! TOUCH THEM TO LIGHT THEM AGAIN.")); } } if (this.t > 66) espera_(this, "anda"); }
  q_grita() { return this.t < 12 ? 8 : 9; }
  e_vaisom(q, w, v, j) { const s = this.ido, dx = s.x - this.x, a = Math.abs(dx); this.dir = a > 20 ? Math.sign(dx) || this.dir : this.dir; this.vx = a > 100 ? this.dir * 2.7 * v : a < 84 ? -this.dir * 1.2 : 0; this.grav(); this.an += Math.abs(this.vx) * .07; if (this.t % 11 === 0 && this.vx) Som.fx("passo", .2); if (Math.abs(j.x - this.x - this.dir * 40) < 46 + j.mw && j.y > this.y - 40 && a > 120) j.ferir(8, this.x, true); if (!this.vx || this.t > 190 || this.x <= J.trava[0] + this.margem + 1 && this.dir < 0 || this.x >= J.trava[1] - this.margem - 1 && this.dir > 0) { if (s.k === 2) { espera_(this, "sinada"); } else { this.curta = 1; this.alvo = s.x; espera_(this, "garras"); } } }
  q_vaisom() { return this.vx ? Math.floor(this.an * 2) % 8 : 8; }
  e_sinada() { this.vx = 0; this.grav(); if (this.t === 16) { const S = J.ents.find(e => e.sino && Math.abs(e.x - this.ido.x) < 10); if (S) S.g = 90; Som.fx("sino"); Som.fx("lataria"); J.trem(10); jorra(this.ido.x, this.y - 44, 16, 3, FAISCA, { tam: 2, vida: 30 }); espera_(this, "tonta"); this.t = -30; if (!this.disseS) { this.disseS = 1; J.aviso(P("BATEU DE CABEÇA NO SINO! APROVEITE!", "HE HEADBUTTED THE BELL! NOW IS YOUR CHANCE!")); } } }
  q_sinada() { return this.t < 10 ? 10 : 11; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [66, 50, 42][J.dif]) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : this.t < 14 ? 12 : 8; }
  desenhar(c) { if (this.est === "espera" || this.escondido || this.est === "fundo" || this.est === "entra" && this.t < 74) return; super.desenhar(c); if (V.tinta) return; const x = this.x - c.x, y = this.y - c.y; if (this.est === "escuta" && J.t & 16) txt("?", x + this.dir * 80, y - 134, "ouro", 2, "c"); else if (/corta|garras|arranca/.test(this.est) && this.t < 34 && J.t & 4) txt("!", x + this.dir * 60, y - 138, "verm", 2, "c"); }
}

const jaFoiEc = (e, f) => jaPassou(e, f) || new Nada_();
Object.assign(CRIAR, {
  ouvidoec: e => new OuvidoEc(e.X, e.Y), escuroec: e => new EscuroEc(e.X, e.Y, e), tochaec: e => new TochaEc(e.X, e.Y, e), cogumec: e => new CogumEc(e.X, e.Y, e), estalaec: e => jaFoiEc(e, () => new EstalaEc(e.X, e.Y, e)), baixaec: e => new BaixaEc(e.X, e.Y, e), drepaec: e => new DrepaEc(e.X, e.Y, e), dreponec: e => new DreponEc(e.X, e.Y, e), diploec: e => new DiploEc(e.X, e.Y, e), diploag: e => new DiploAg(e.X, e.Y, e), pocoec: e => new PocoEc(e.X, e.Y, e), sinoec: e => new SinoEc(e.X, e.Y), pilhaec: e => new PilhaEc(e.X, e.Y, e), vagoec: e => new VagoEc(e.X, e.Y, e), lagoaec: e => new LagoaEc(e.X, e.Y, e), arec: e => new ArEc(e.X, e.Y, e), vidaec: e => new VidaEc(e.X, e.Y, e), morcegec: e => jaFoiEc(e, () => new MorcegEc(e.X, e.Y, e))
});

// ------------------------------------------------------------------ os fundos: olhos que piscam, revoada de morceguinhos e o vulto do morcegão
const olhosEc = LONGE_M([[120, 0, 1, 0], [310, 1, 1.2, 0], [540, 0, .9, 0], [690, 1, 1, 0], [930, 0, 1.2, 0], [1130, 1, 1, 0], [1390, 0, 1, 0], [1560, 1, .9, 0]], null, 96, (X, y, q, e, v, t, x) => { const f = (t + x * 5) % 340; if (f < 230) spr("fauna_cav", f % 90 > 82 ? 11 : 10, X, y + x % 44, false, { esc: e }); });
const revoaEc = LONGE_M([[200, 0, .7, -.8], [226, 1, .6, -.8], [252, 0, .8, -.8], [280, 1, .6, -.8], [306, 0, .7, -.8], [1000, 1, .7, .7], [1030, 0, .6, .7], [1062, 1, .8, .7]], "#5c5470", 62, (X, y, q, e, v, t, x) => spr("fauna_cav", [0, 1, 2, 1][t + x >> 2 & 3], X, y + Math.sin(t * .05 + x) * 14, v < 0, { esc: e }));
const vultoEc = LONGE_M([[900, 0, .5, -1.1]], "#3c2030", 70, (X, y, q, e, v, t, x) => spr("morceg", t >> 3 & 3, X, y + Math.sin(t * .02) * 18, v < 0, { esc: e }));
PECAS.ecos = ["meio2_ecos", [[2, 24, 65, 100]], [[72, 0, 50, 125]], [[128, 54, 76, 70]], [[206, 65, 80, 60]], [[291, 58, 42, 66]], [[339, 25, 127, 99]], [[470, 42, 78, 83]]];
{ const L = [["pano", "pano_ecos", { y: -28, vy: .05 }], ["faz", olhosEc], ["faz", vultoEc], ["faz", revoaEc], ["solta", "ecos", { v: .44, base: 168, vy: .5, vao: [90, 230] }]];
  Object.assign(CENARIOS, { ecos: { chao: 32, l: L }, ecosb: { chao: 41, l: L }, subcav: { chao: 56, l: [["pano", "pano_subcav", { y: -28, vy: .05 }]] }, lagocav: { chao: 44, l: [["pano", "pano_lagocav", { y: -28, vy: .05 }], ["faz", olhosEc]] } }); }

Object.assign(CONSTRUIR, {
  ecos() {
    DrepaEc.disse = DreponEc.disse = DiploEc.disse = VagoEc.disse = 0; Object.assign(ECO, { t: -999, isca: 0, escuro: 0, aneis: [] }); J.mamfi = null; const W = 556, H = 66, A = 30, B = 32, C = 34, D = 40, E = 43, F = 44, N = 45, LUTA = [476, 522], m = new Mapa(W, H, "ecos"); m.ini = [4, A]; m.fim = [546, F]; m.cor = ["#0c1420", "#2c5c6c", "#a8e8e0"]; m.cacos = PEDRA_EC; m.quebra = "ecos"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: 226, terra: "ecos", cen: "ecos" }, { x0: 226, x1: 300, terra: "ecos", cen: "ecosb", mescla: 100 }, { x0: 300, x1: 394, terra: "ecos", cen: "subcav", mescla: 80 }, { x0: 394, x1: 458, terra: "ecos", cen: "ecosb", mescla: 80 }, { x0: 458, x1: W, terra: "ecos", cen: "lagocav", mescla: 120 }];
    m.metas = [[22, A], [44, A], [62, A], [80, A], [104, B], [134, C], [152, C], [160, C], [226, D], [248, D], [280, D], [294, E], [306, 52], [326, 57], [347, 54], [370, 57], [386, 50], [398, E], [422, E], [446, E], [468, F], [546, F, "arena"]];
    const teto = (x0, x1, y) => m.bloco(x0, 0, x1 - x0, y);
    m.terreno([[0, A], [66, A]]).fosso(66, 74, A).terreno([[75, A], [84, A], [88, B], [116, B], [120, C], [163, C]]).fosso(163, 220, C + 4).terreno([[221, D], [286, D], [292, E], [299, E]]);
    m.terreno([[299, 54], [310, 54], [316, 60], [338, 60], [342, 58], [352, 58], [356, 60], [378, 60], [384, 54], [392, 54]]).terreno([[392, E], [426, E]]).fosso(426, 434, E).terreno([[435, E], [462, E], [464, F], [485, F]]).terreno([[485, F], [486, F + 1], [488, F + 1], [489, F], [497, F], [498, F + 1], [500, F + 1], [501, F], [509, F], [510, F + 1], [512, F + 1], [513, F], [W, F]]);
    for (const x of [485, 497, 509]) m.vau(x, x + 3, F, 1); for (const a of m.aguas) a.cor = ["#0c4854", "#1c7c84", "#b8fff0"];
    teto(12, 26, 19); teto(26, 38, 22); teto(38, 46, 20); teto(46, 58, 21); teto(58, 78, 19); teto(78, 92, 21); teto(92, 104, 24); teto(104, 112, 22); teto(112, 122, 21); teto(122, 134, 26); teto(134, 150, 25); teto(150, 176, 22); teto(176, 200, 26); teto(200, 226, 25); teto(226, 234, 30); teto(234, 282, 29); teto(282, 299, 33);
    teto(299, 318, 35); teto(318, 343, 50); teto(343, 351, 36); teto(351, 376, 50); teto(376, 396, 34); teto(396, 412, 34); teto(412, 424, 35); teto(424, 440, 32); teto(440, 452, 35); teto(452, 470, 33); teto(470, 530, 32); teto(530, 540, 34);

    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), g = de("ecob"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, laje = (x, y, w) => m.plat(x, y, w || 7, "ecos"), aviso = (x, y, raio, a, b) => e("aviso", x, y, { raio, txt: P(a, b) }), topo = (f, n, x, y, w, q) => { const h = altN("obj_" + f, n) / T, k = Math.max(1, Math.floor(h - .15)); m.obj(n, x, y + (h - k) + .1, Object.assign({ f }, q)); if (w) nada(x, y - k, w); return y - k; }, vida = l => { for (const [k, x, y] of l) e("vidaec", x, y, { k }); }, pende = l => { for (const [x, y] of l) o(1, x, y - .2, { topo: true }); };
    e("ouvidoec", 2, A);

    // 1. a boca da caverna
    aviso(6, A, 60, "ESCUTA SÓ... A CAVERNA REPETE TUDO QUE A GENTE FAZ.", "LISTEN... THIS CAVE REPEATS EVERYTHING WE DO."); o(0, 10, A + .1); vida([["grilo", 13, A], ["grilo", 21, A], ["morc", 28, 22], ["morc", 29.4, 22], ["morc", 31, 22], ["shuv", 52, A]]); e("cogumec", 17, A, { ac: 1 }); e("compyr", 19.6, A, { come: 1 }); e("compyr", 21, A, { come: 1 }); it([[15, A, 0], [24, A, 11]]); g(7, 25, A + .1);
    e("drepaec", 32, 22, { raio: 4 }); const c1 = topo("ecos", 5, 40, A, 3); it([[40, c1, 17]]); pende([[20, 19], [42, 20], [54, 21]]); e("dreponec", 49, 21, {}); it([[47, A, 0], [56, A, 11]]); o(0, 57, A + .1); e("posto", 61, A); e("quebra", 68.4, A - 1, { w: 4 }); e("quebra", 72.6, A - 1, { w: 4 }); it([[70.4, A - 5, 11]]);
    // 2. a galeria escura
    e("escuroec", 80, B, { x0: 78, x1: 156 }); aviso(77, A, 24, "AGORA FICOU ESCURO. ENCOSTE NAS TOCHAS E NOS COGUMELOS PARA ACENDER!", "NOW IT IS DARK. TOUCH THE TORCHES AND MUSHROOMS TO LIGHT THEM!"); e("tochaec", 80, A); e("cogumec", 90, B); e("tochaec", 100, B); e("cogumec", 109, B, { vira: 1 }); e("tochaec", 118.6, B + 1.3); e("cogumec", 127, C); e("tochaec", 137, C); e("cogumec", 146, C); e("tochaec", 153, C);
    it([[86, 31, 0], [95, B, 11], [106, B, 17], [114, B, 0], [130, C, 0], [142, C, 11]]); e("drepaec", 97, 24, { raio: 4 }); e("estalaec", 107, 22, { q: 11 }); e("dreponec", 111, 22, {}); e("diploec", 116, B, { dir: -1 }); e("posto", 121, C); e("drepaec", 128, 26, { raio: 4 }); e("estalaec", 135, 25, {}); e("estalaec", 139, 25, { q: 0 }); e("dreponec", 143, 25, {}); e("diploec", 150, C, { dir: -1 }); vida([["shuv", 93, B], ["shuv", 104, B], ["shuv", 133, C], ["salam", 112, B], ["fio", 94, 24], ["fio", 125, 26], ["fio", 131, 26], ["morc", 101, 24], ["morc", 103, 24]]); pende([[88, 21], [116, 21], [148, 25]]);
    // 3. o vagonete
    g(3, 156, C + .1); e("posto", 157.4, C); it([[159.6, C, 0]]); aviso(158, C, 24, "UM TRILHO DE MINA VELHO. SUBA EM CIMA DA CARGA DO VAGONETE!", "AN OLD MINE TRACK. CLIMB ON TOP OF THE CART'S LOAD!"); e("vagoec", 162, C, { rota: [[162, C], [174, C], [184, 39], [196, 39], [203, 35.5], [213, 35.5], [222, D]] });
    e("baixaec", 180, 26, { h: 91 }); e("baixaec", 191, 26, { h: 112, vira: 1 }); e("baixaec", 208, 25, { h: 72 }); it([[170, 28, 11], [186, 32, 0], [198.5, 31, 11], [213, 29, 17]]); vida([["morc", 184, 26], ["morc", 186, 26], ["morc", 203, 25], ["morc", 204.4, 25]]); pende([[166, 22], [172, 22], [218, 25]]);
    // 4. a casa do morcego
    e("posto", 229, D); it([[227, D, 7], [231, D, 0], [232.6, D, 4]]); o(6, 235, D + .1); e("escuroec", 258, D, { x0: 234, x1: 283, so: 1 }); for (const x of [238, 258, 278]) e("tochaec", x, D, { ac: 1 }); for (const [x, v] of [[245, 0], [265, 1], [272.6, 0]]) e("cogumec", x, D, { vira: v }); e("morcegec", 260, D, { x0: 234, x1: 282, yt: 29 }); o(6, 281, D + .1);
    // 5. o lago de dentro
    e("posto", 287, 40.5); it([[290, 42, 0], [294, E, 0]]); vida([["salam", 296, E]]); aviso(294, E, 26, "O CAMINHO CONTINUA POR BAIXO D'ÁGUA. PROCURE AS BOLHAS PARA RESPIRAR!", "THE PATH GOES ON UNDERWATER. LOOK FOR BUBBLES TO BREATHE!");
    e("lagoaec", 299, N, { x0: 297, x1: 394, n: N, facho: "rgba(190,255,236,.06)", txt: P("ÁGUA GELADA! O PULO DÁ UM IMPULSO.", "FREEZING WATER! JUMP GIVES YOU A BOOST.") });
    it([[306, 52, 11], [322, 56, 0], [331, 58, 17], [346.6, 48, 7], [347.4, 55, 11], [361, 55, 0], [372, 58, 19], [382, 50, 11]]); e("arec", 313, 57, { h: 8 }); e("arec", 334, 60, { h: 9 }); e("arec", 366, 60, { h: 9 }); e("diploag", 325, 56, { x0: 318, x1: 334 }); e("diploag", 347, 53, { x0: 343, x1: 352, dir: -1 }); e("diploag", 359, 56, { x0: 354, x1: 368, dir: -1 }); e("diploag", 375, 55, { x0: 369, x1: 384, dir: -1 }); e("posto", 347, 58);
    vida([["peixe", 304, 50], ["peixe", 309, 53], ["peixe", 320, 54], ["peixe", 337, 56], ["peixe", 350, 50], ["peixe", 356, 55], ["peixe", 371, 54], ["peixe", 387, 51], ["carang", 322, 60], ["carang", 360, 60], ["carang", 388, 54]]); o(0, 329, 60.2); o(0, 372, 60.2, { vira: 1 }); o(5, 318, 60.1); g(6, 354, 60.4); pende([[324, 50], [337, 50], [357, 50], [369, 50]]); g(2, 377, 60.4);
    // 6. poços, garras e pedras jogadas
    e("posto", 396, E); it([[398, E, 0], [401, E, 11]]); e("cogumec", 399.6, E); e("pilhaec", 403.4, E); aviso(402.6, E, 22, "PILHA DE PEDRAS: JOGUE UMA COM CIMA. O BARULHO LEVA OS BICHOS PARA LÁ!", "PILE OF STONES: THROW ONE WITH UP. THE NOISE DRAWS THE CREATURES AWAY!"); e("dreponec", 408.6, 34, { raio: 40 }); e("dreponec", 410.6, 34, { raio: 40 }); e("pocoec", 416, E); it([[414, E, 17], [420, E, 0]]); e("drepaec", 419, 35, { raio: 3 }); e("quebra", 428.6, E - 1, { w: 4 }); e("quebra", 432.6, E - 1, { w: 4 }); it([[430.6, E - 5, 11]]); e("diploec", 443, E, { dir: -1 }); e("pocoec", 448, E); e("estalaec", 440.6, 35, { q: 1 }); it([[437, E, 0], [451, E, 11]]); vida([["fio", 415, 35], ["fio", 445, 35], ["shuv", 438, E], ["grilo", 406, E], ["salam", 424, E]]); o(0, 422, E + .1); o(0, 453, E + .1, { vira: 1 });
    // o silêncio antes do chefão
    e("posto", 458, E); it([[456, E, 7], [460, E, 0], [465, F, 1], [467, F, 4], [469, F, 20]]); g(7, 461.6, E + .1); aviso(464, F, 26, "UM SINO, POÇOS FUNDOS E NENHUM BICHO POR PERTO. FALA BAIXO.", "A BELL, DEEP POOLS AND NOT A CREATURE IN SIGHT. KEEP IT DOWN."); o(6, 473, F + .1);
    // 7. o salão do Bigornassauro
    e("escuroec", 499, F, { x0: 474, x1: 524, so: 1 }); for (const x of [479, 493, 505, 519]) e("tochaec", x, F, { ac: 1 }); laje(478, F - 3, 6); laje(490, F - 3, 6); laje(514, F - 3, 6); e("sinoec", 516, F); e("pilhaec", 482, F, { K: 460 }); e("pilhaec", 504, F, { K: 460 });
    e("arena", LUTA[0], F, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefebigor", chefe: (x, y) => new BigorEc(x, y, { P: [487, 499, 511], yt: 32 }) }); o(6, 526, F + .1); vida([["fio", 532, 34], ["fio", 536, 34]]); e("cogumec", 530, F, { ac: 1 }); e("cogumec", 538, F, { ac: 1, vira: 1 }); o(0, 543, F + .1); e("saida", 546, F, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
