// Jurassic Finds 3, fase 6: a Cratera dos Insetos. Beirada com o Mononykus comedor de formiga > ninho do Gigantoraptor > descida nas libélulas > ninho de cera > a Arthropleura que tem medo de luz
"use strict";
const TERRA_I = ["#8c3c1c", "#5c2410", "#c86c3c", "#e8a860"], CERA_I = ["#ffb834", "#c87814", "#ffe08c", "#7c4410"], VAPOR_I = ["#ffffff", "#fff4b0", "#ffd45a"];

// ------------------------------------------------------------------ insetos
class FormI extends Bicho { // formiga gigante: levanta, avisa e corre mordendo. É a comida do Mononykus
  constructor(x, y, o) { super(x, y, 15, 24, .8); Object.assign(this, { raioR: 64, folga: 0, presa: 1, dir: (o && o.dir) || (Math.random() < .5 ? 1 : -1) }); }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "ergue") { this.vx = 0; this.encara(dx, 6); this.grav(); if (this.t > 26 / v) { espera_(this, "corre"); Som.fx("formig", .3); } return; }
    if (e === "corre") { this.vx = this.parede || this.beira(this.dir, 6) ? 0 : this.dir * 2.7 * v; this.grav(); this.an += .2; if (this.toca(17, 22) && j.ferir(7, this.x)) { espera_(this, "volta"); this.vx = -this.dir * 1.4; return; } if (this.t > 40 || !this.vx) espera_(this, "volta"); return; }
    if (e === "volta") { this.vx = aprox(this.vx, 0, .2); this.grav(); if (this.t > 50 / v) { espera_(this, "ronda"); this.folga = J.t + 60; } return; }
    if (this.isca(150)) return; if (J.t > this.folga && this.chao && this.ve(116, 40) && !J.calmos) { espera_(this, "ergue"); Som.fx("formig"); return; } this.ronda(.8);
  }
  desenhar(c) { const e = this.est, q = this.dorme > 0 ? 7 : this.tonto > 0 ? 6 : e === "ergue" ? 4 : e === "corre" && this.t > 26 ? 5 : Math.abs(this.vx) > .1 ? Math.floor(this.an * 3) & 3 : 0; this.ponto("formig", q, { x: c.x, y: c.y - 3 }); }
}
class JatoI { // o jato fervendo do besouro: passa na altura do peito. Abaixe
  constructor(b) { Object.assign(this, { b, x: b.x, y: b.y, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; const b = this.b, j = J.jog, d = b.dir; if (this.t > 30 || b.fora) { this.morto = true; return; } const L = Math.min(96, this.t * 8), X = b.x + d * 24, Y = b.y - 34; if (this.t % 2) J.fx(0, X, Y + sorte(-2, 2), { cor: escolha(VAPOR_I), tam: 3, vx: d * sorte(3, 5.4), vy: sorte(-.5, .3), g: -.01, vida: 22 }); const q = (j.x - X) * d; if (this.t > 5 && q > -6 && q < L + j.mw && j.y > Y - 6 && j.y - j.alt < Y + 7) j.ferir(8, b.x); }
  desenhar(c) { if (V.tinta) return; const d = this.b.dir, x = this.b.x + d * 24 - c.x, y = this.b.y - 34 - c.y, L = Math.min(96, this.t * 8), k = V.c; k.save(); k.globalAlpha = .55 * (1 - this.t / 36); k.fillStyle = "#fff8d0"; k.beginPath(); k.moveTo(x, y - 2); k.lineTo(x + d * L, y - 10); k.lineTo(x + d * L, y + 9); k.lineTo(x, y + 2); k.fill(); k.restore(); }
}
class BesouI extends Bicho { // besouro-bombardeiro: empina o traseiro e espirra vapor
  constructor(x, y, o) { super(x, y, 20, 32, 1.8); Object.assign(this, { raioR: 60, folga: 0, presa: 1, dir: (o && o.dir) || -1 }); }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, v = vel_(), e = this.est;
    if (e === "mira") { this.vx = 0; if (this.t < 14) this.encara(dx, 4); this.grav(); if (this.t === 16) Som.fx("ventor", .3); if (this.t % 7 === 0) J.fx(0, this.x + this.dir * 18, this.y - 36, { cor: "#ffffff", tam: 2, vy: -.8, vida: 18 }); if (this.t > 46 / v) { espera_(this, "jato"); J.novo(new JatoI(this)); Som.fx("corrente", .2); Som.fx("gosma"); } return; }
    if (e === "jato") { this.vx = this.parede || this.beira(-this.dir, 6) ? 0 : -this.dir * .5; this.grav(); if (this.t > 34) { espera_(this, "ronda"); this.folga = J.t + 110 / v; } return; }
    if (this.isca(130)) return; if (J.t > this.folga && this.chao && this.ve(124, 44) && !J.calmos) { this.encara(dx, 4); espera_(this, "mira"); if (!BesouI.disse) { BesouI.disse = 1; J.aviso(P("BESOURO-BOMBARDEIRO! ABAIXE QUANDO ELE EMPINAR.", "BOMBARDIER BEETLE! DUCK WHEN IT LIFTS ITS TAIL.")); } return; } this.ronda(.6);
  }
  desenhar(c) { const e = this.est; this.ponto("besour", this.dorme > 0 ? 7 : this.tonto > 0 ? 6 : e === "mira" ? 4 : e === "jato" ? 5 : Math.abs(this.vx) > .1 ? Math.floor(this.an * 3) & 3 : 0, { x: c.x, y: c.y - 3 }); }
}
class EscorI extends Bicho { // Pulmonoscorpius: fecha as pinças feito escudo. O ferrão crava no chão quando erra
  constructor(x, y, o) { super(x, y, 34, 56, 6); Object.assign(this, { raioR: 70, folga: 0, grande: true, dir: (o && o.dir) || -1 }); }
  levar(t, f, d) { if (!this.fora && /ronda|cerca/.test(this.est) && d && d !== this.dir && !/bomba|gas|flash|missil|raio/.test(t)) { this.escudo = 16; Som.fx("lataria", .3); J.fx(2, this.x + this.dir * 40, this.y - 34, { vida: 6, esc: .7 }); if (!EscorI.disse) { EscorI.disse = 1; J.aviso(P("AS PINÇAS SEGURAM O DARDO! ESPERE O FERRÃO CRAVAR NO CHÃO.", "ITS CLAWS BLOCK THE DARTS! WAIT FOR THE STINGER TO GET STUCK.")); } return false; } return super.levar(t, this.est === "preso" ? f * 1.6 : f, d); }
  passo() {
    if (this.escudo > 0) this.escudo--; if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "mira") { this.vx = 0; this.encara(dx, 8); this.grav(); if (this.t === 2) Som.fx("escorp"); if (this.t > 40 / v) { espera_(this, "ferra"); this.alvo = lim(a, 34, 74); } return; }
    if (e === "ferra") { this.vx = this.t < 8 ? this.dir * 1.6 : 0; this.grav(); if (this.t === 7) { Som.fx("lanca"); const X = this.x + this.dir * 56; if (Math.abs(j.x - X) < 22 + j.mw && j.y > this.y - 40) j.ferir(12, this.x, true); else { espera_(this, "preso"); J.trem(3); Som.fx("pedra", .3); jorra(X, this.y - 4, 10, 2, TERRA_I, { tam: 2, vida: 30 }); return; } } if (this.t > 30) { espera_(this, "ronda"); this.folga = J.t + 70; } return; }
    if (e === "preso") { this.vx = 0; this.grav(); if (this.t % 24 === 0) Som.fx("rangeg", .3); if (this.t > [130, 104, 84][J.dif]) { espera_(this, "ronda"); this.folga = J.t + 80; } return; }
    if (this.ve(210, 60) && !J.calmos) { this.est = "cerca"; this.encara(dx, 12); this.vx = a < 62 || this.parede || this.beira(this.dir, 8) || Math.abs(this.x + this.dir * 4 - this.ini) > 150 ? 0 : this.dir * .9 * v; this.grav(); this.an += Math.abs(this.vx) * .06; if (J.t > this.folga && a < 88 && this.chao) espera_(this, "mira"); return; } this.est = "ronda"; this.ronda(.6);
  }
  desenhar(c) { const e = this.est; this.ponto("escorp", this.dorme > 0 ? 10 : this.tonto > 0 ? 9 : e === "mira" ? 5 : e === "ferra" ? 6 : e === "preso" ? 11 : this.escudo > 0 ? 7 : Math.abs(this.vx) > .1 ? Math.floor(this.an * 3) & 3 : 4, { x: c.x + (e === "preso" ? Math.sin(this.t * .5) : 0), y: c.y - 3 }); }
}
class YiqiI extends Bicho { // Yi qi: o dinossauro com asa de morcego. Plana da ponta do cupinzeiro para cima da gente
  constructor(x, y, o) { super(x, y, 11, 30, .8); Object.assign(this, { est: "pousa", folga: 0, raioR: 60, dir: (o && o.dir) || -1 }); }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "pousa") { this.vx = 0; this.grav(); if (a < 190 && Math.abs(j.y - this.y) < 170 && j.est !== "morto" && !J.calmos) { this.dir = Math.sign(dx) || -1; espera_(this, "agacha"); Som.fx("yiqi"); } return; }
    if (e === "agacha") { this.vx = 0; this.dir = Math.sign(dx) || this.dir; this.grav(); if (this.t > 26 / v) { espera_(this, "plana"); this.vy = -3.2; this.vx = this.dir * 1.6; this.chao = false; this.y -= 2; Som.fx("asa"); } return; }
    if (e === "plana") { this.vy = Math.min(this.vy + .16, 1.7); this.vx = aprox(this.vx, this.dir * 2.9 * v, .1); this.mover(J.mapa, null); this.an += .1; if (this.toca(13, 28) && j.ferir(8, this.x)) this.vx *= -.4; if (this.chao || this.parede || this.t > 170) { espera_(this, "corre"); this.folga = J.t + 90 / v; } return; }
    if (e === "corre") { if (this.t === 1) this.dir = a < 60 ? -Math.sign(dx) || 1 : Math.sign(dx) || 1; this.vx = this.parede || this.beira(this.dir, 6) ? 0 : this.dir * 1.9; if (!this.vx) this.dir *= -1; this.grav(); this.an += .16; if (J.t > this.folga && this.chao && a < 200) { espera_(this, "agacha"); Som.fx("yiqi", .3); } if (a > 340) this.vx = 0; return; } this.est = "corre"; this.grav();
  }
  desenhar(c) { const e = this.est; this.ponto("yiqi", this.dorme > 0 ? 11 : this.tonto > 0 ? 10 : e === "pousa" ? 0 : e === "agacha" ? 1 : e === "plana" ? (this.vy < 0 ? 4 + (this.t >> 3 & 1) : 2 + (this.t >> 3 & 1)) : 8 + (Math.floor(this.an) & 1), { x: c.x, y: c.y - 2 }); }
}
class LibelI extends AbutreM { // libélula gigante: paira, mira e mergulha
  constructor(x, y, o) { super(x, y, o); this.vozA = "libel"; this.alt = 26; }
  desenhar(c) { const e = this.est, q = this.dorme > 0 ? 7 : this.tonto > 0 ? 6 : e === "mira" ? 4 : e === "rasa" ? 5 : this.t >> 1 & 3; this.ponto("libel", q, { x: c.x, y: c.y + (this.dorme > 0 ? 8 : 12) }); }
}
class LibelC extends Elevador { // a libélula mansa, maior ainda: leva a gente nas costas por cima do abismo
  constructor(x, y, o) { super(x, y, Object.assign({ w: 5, per: 420 }, o)); Object.assign(this, { dir: (o.dx || 1) < 0 ? -1 : 1, largo: true }); }
  passo() { super.passo(); if (Math.abs(this.dx) > .15) this.dir = Math.sign(this.dx); if (J.jog.plat === this) { if (this.t % 18 === 0) Som.fx("libel", .3); if (!LibelC.disse) { LibelC.disse = 1; J.aviso(P("ESSA É MANSA! ELA ATRAVESSA O ABISMO COM A GENTE NAS COSTAS.", "THIS ONE IS TAME! IT CARRIES US ACROSS THE ABYSS.")); } } }
  des(c) { const x = this.x - this.dir * 14 - c.x, y = this.y - c.y + 18 + Math.sin(this.t * .1); if (Math.abs(x - V.W / 2) > V.W / 2 + 90) return; spr("libel", this.t >> 1 & 3, x, y, this.dir < 0, { esc: 1.35 }); }
}
class MonoI extends MamfiM { // Mononykus: segue a gente e come formiga. A cada três, acha uma coisa cavando
  constructor(x, y, o) { super(x, y); Object.assign(this, { som: "monony", comeu: 0, fica: ((o && o.ate) || 1e6) * T, est: "espera" }); }
  passo() {
    const j = J.jog; if (this.est === "espera") { this.t++; if (Math.abs(j.x - this.x) < 90) { this.est = "segue"; this.feliz = 60; Som.fx("monony"); J.aviso(P("UM MONONYKUS! ELE COME INSETO. FIQUE PERTO DA GENTE, AMIGO!", "A MONONYKUS! IT EATS INSECTS. STAY CLOSE TO US, BUDDY!")); } return; }
    if (this.x > this.fica || j.x > this.fica + 90) { if (this.alvo == null) { this.alvo = Math.min(this.x, this.fica); this.tarefa = null; this.feliz = 90; J.aviso(P("O MONONYKUS NÃO DESCE MAIS. ALGUMA COISA LÁ EMBAIXO ASSUSTA ELE.", "THE MONONYKUS WILL NOT GO DEEPER. SOMETHING DOWN THERE SCARES IT.")); } if (Math.abs(j.x - this.x) > 420) return; }
    if (this.come > 0) { this.come--; this.t++; this.vx = 0; if (this.come === 0 && ++this.comeu % 3 === 0) { J.novo(new Item(this.x + this.dir * 20, this.y - 24, [0, 17, 7, 20][(this.comeu / 3 - 1) % 4], { cai: 1 })); Som.fx("mola", .2); } return; }
    const p = this.pr; if (p && (p.fora || p.morto || Math.abs(p.x - this.x) > 230)) { this.pr = null; this.tarefa = null; } if (!this.pr && this.alvo == null && this.t % 12 === 0) { const q = J.ents.filter(e => e.presa && !e.fora && Math.abs(e.x - this.x) < 170 && Math.abs(e.y - this.y) < 44 && Math.abs(e.x - j.x) < 220)[0]; if (q) { const s = Math.sign(q.x - this.x) || 1; this.pr = q; this.tarefa = { costas: () => q.x - s * 24 }; } }
    if (this.pr && Math.abs(this.pr.x - this.x) < 32 && Math.abs(this.pr.y - this.y) < 26) { this.dir = Math.sign(this.pr.x - this.x) || 1; this.pr.adormecer(900); this.pr = null; this.tarefa = null; this.come = 60; Som.fx("morde", .2); Som.fx("monony", .3); return; } super.passo();
  }
  desenhar(c) { const q = this.est === "dorme" ? 7 : this.come > 0 ? (this.come >> 3 & 1 ? 5 : 4) : this.feliz > 0 && this.chao ? 6 : !this.chao ? 6 : Math.abs(this.vx) > .25 ? Math.floor(this.an * 2) & 3 : 4; spr("monony", q, this.x - c.x, this.y - c.y + 3, this.dir < 0); }
}

// ------------------------------------------------------------------ coisas do ninho: mel que gruda, casulo que cai, toca de formiga, projetor velho
class MelI { constructor(x, y) { Object.assign(this, { x, y, t: 0, longe: true }); } passo() { this.t++; const j = J.jog; if (j.chao && Math.abs(j.x - this.x) < 34 && Math.abs(j.y - this.y) < 8) { J.lento = .5; if (Math.abs(j.vx) > .3 && this.t % 16 === 0) { Som.fx("gosma", .2); J.fx(0, j.x, j.y - 2, { cor: "#ffb834", tam: 2, vy: -1, g: .1, vida: 20 }); } } } desenhar(c) { spr("obj_colme", 7, this.x - c.x, this.y - c.y + 17); } }
class CasuI { // casulo pendurado: balança e despenca quando a gente passa embaixo
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, q: o.q, bicho: o.bicho, est: 0, t: x % 60 | 0, vy: 0, sempre: false, largo: true }); }
  passo() { this.t++; const j = J.jog, m = J.mapa; if (this.est === 0) { if (Math.abs(j.x - this.x) < 34 && j.y > this.y && j.y - this.y < 230) { this.est = 1; this.t = 0; Som.fx("corda"); } return; } if (this.est === 1) { if (this.t > 30) { this.est = 2; Som.fx("quebra", .2); } return; } this.vy = Math.min(7, this.vy + .3); this.y += this.vy; if (Math.abs(j.x - this.x) < 15 + j.mw && j.y > this.y + 20 && j.y - j.alt < this.y + 88) j.ferir(8, this.x); const p = m.piso(this.x, this.y + 70, this.y + 94, true, true); if (p != null) { this.morto = true; Som.fx("gosma"); Som.fx("pouso"); J.trem(3); jorra(this.x, p - 20, 20, 2.8, ["#f4ecd8", "#d8ccb0", "#ffffff"], { tam: 3, vida: 40 }); if (this.bicho) J.novo(new FormI(this.x, p, {})); if (this.q != null) J.novo(new Item(this.x, p - 30, this.q, { cai: 1 })); } if (this.y > m.h * T) this.morto = true; }
  desenhar(c) { const g = this.est === 0 ? Math.sin(this.t * .03) * .05 : this.est === 1 ? Math.sin(this.t * .9) * .12 : 0; spr("obj_colme", 4, this.x - c.x, this.y - c.y, false, { topo: true }); if (g && !V.tinta) { V.c.fillStyle = "#f4ecd8"; V.c.fillRect(Math.round(this.x - c.x + g * 60), Math.round(this.y - c.y - 14), 1, 16); } }
}
class TocaI { // toca de barro: enquanto a gente está perto, sai formiga (no máximo três)
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n || 3, t: 150, longe: true }); }
  passo() { const j = J.jog, a = Math.abs(j.x - this.x); if (!this.n || a > 240 || a < 40 || J.calmos) return; if (++this.t > 210 && J.ents.filter(e => e instanceof FormI && !e.fora && Math.abs(e.x - this.x) < 220).length < 2) { this.t = 0; this.n--; const f = J.novo(new FormI(this.x, this.y, { dir: Math.sign(j.x - this.x) || 1 })); f.est = "ergue"; f.t = 8; Som.fx("formig"); } }
  desenhar(c) { spr("obj_colme", 6, this.x - c.x, this.y - c.y + 4); }
}
class ProjI { // projetor dos exploradores: ligue com CIMA. A centopeia gigante odeia luz
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || 1, lig: 0, frio: 0, t: 0, L: 190, projI: true, largo: true, sempre: true }); }
  pega(x, y) { const q = (x - this.x) * this.dir; return this.lig > 0 && q > -20 && q < this.L && Math.abs(y - this.y) < 70; }
  passo() { this.t++; const j = J.jog; if (this.lig > 0) { if (--this.lig === 0) { this.frio = [240, 330, 380][J.dif]; Som.fx("estalo"); J.fx(14, this.x, this.y - 60, { vy: -.6, vida: 40 }); } } else if (this.frio > 0) { this.frio--; if (this.frio % 40 === 0) J.fx(14, this.x, this.y - 62, { vy: -.5, vida: 30, esc: .5 }); if (this.frio === 0) Som.fx("clique"); } else if (Math.abs(j.x - this.x) < 24 && Math.abs(j.y - this.y) < 24 && j.chao) { J.dicaUsar = { x: this.x, y: this.y - 78 }; if (Ctl.ap.cima) this.liga(); } }
  liga() { this.lig = 360; Som.fx("clique"); Som.fx("estalo", .2); if (!ProjI.disse) { ProjI.disse = 1; J.aviso(P("LUZ ACESA! INSETO QUE VIVE NO ESCURO NÃO AGUENTA ISSO.", "LIGHTS ON! A BUG THAT LIVES IN THE DARK CANNOT STAND IT.")); } }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y + 3, d = this.dir; if (this.lig > 0 && !V.tinta && !(this.lig < 60 && this.lig & 4)) { const k = V.c, X = x + d * 16, Y = y - 50, g = k.createLinearGradient ? k.createLinearGradient(X, 0, X + d * this.L, 0) : null; k.save(); if (g) { g.addColorStop(0, "rgba(255,248,200,.62)"); g.addColorStop(1, "rgba(255,240,170,0)"); k.fillStyle = g; } else k.fillStyle = "rgba(255,244,190,.3)"; k.globalCompositeOperation = "lighter"; k.beginPath(); k.moveTo(X, Y - 6); k.lineTo(X + d * this.L, Y - 34); k.lineTo(X + d * this.L, y + 2); k.lineTo(X, Y + 8); k.fill(); k.restore(); halo(X, Y, 20, "#fff4b0"); }
    spr("obj_colme", 5, x, y, d < 0); if (!V.tinta && !this.lig && !this.frio && J.t & 16) halo(x - d * 12, y - 60, 6, "#7aff9c");
  }
}

// ------------------------------------------------------------------ Gigantoraptor: protege o ninho. Nunca pisa nos ovos
Object.assign(FERA, { gigr: { mw: 24, alt: 118, res: 1e9, v: 2, cor: 4.3, dano: 11, cab: [46, 118], corpo: 72, vida: [36, 58, 62], couro: .8, voz: "gigr", voz2: "gigr2", nome: P("GIGANTORAPTOR", "GIGANTORAPTOR"), q: CHQ } });
class NinhoI { constructor(x, y) { Object.assign(this, { x, y: y - 48, Y: y, pw: 38, pa: 0, dx: 0, dy: 0, plataforma: true, largo: true, ninho: true }); } passo() { } desenhar(c) { spr("obj_inset", 7, this.x - c.x, this.Y - c.y + 5); } }
class GigrI extends QianzN {
  constructor(x, y, o) { super(x, y, o, "gigr"); Object.assign(this, { margem: 72, /* menor que o ponto onde a corrida acaba: com 90 ela corria para sempre na parede da esquerda */ lascas: TERRA_I, avisoCorre: P("ELA VAI CORRER! FIQUE ATRÁS DO NINHO: NOS OVOS ELA NÃO PISA.", "SHE IS GOING TO CHARGE! STAY BEHIND THE NEST: SHE WILL NOT STEP ON THE EGGS.") }); }
  levar(t, f, d) { if (/bicou/.test(this.est)) f *= 1.6; return super.levar(t, f, d); }
  aoEntrar() { J.aviso(P("GIGANTORAPTOR! E AQUELE NINHO ALI É DELA.", "GIGANTORAPTOR! AND THAT NEST OVER THERE IS HERS.")); }
  escolhe() { return [["bica", "cisca", "chute"], ["cisca", "leque", "bica", "chute"], ["leque", "cisca", "bica", "chute"]][this.furia][this.seq % (this.furia ? 4 : 3)]; }
  e_corre(dx, a, v, j) {
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .24; if (this.t % 7 === 0) { J.fx(14, this.x - this.dir * 24, this.y - 2); J.trem(2); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 16) < 40 + j.mw && j.y > this.y - 70) j.ferir(this.f.dano, this.x, true);
    const N = J.ents.find(e => e.ninho), L = this.f.corpo; if (N && Math.abs(N.x - this.x - this.dir * 92) < 30 && this.t > 3) { espera_(this, "tonta"); this.vx = this.dir * 1.2; J.trem(6); Som.fx("areia"); Som.fx("gigr2"); jorra(this.x + this.dir * 40, this.y - 6, 22, 3, TERRA_I, { tam: 3, vida: 40 }); if (!this.disse) { this.disse = 1; J.aviso(P("FREOU EM CIMA DO NINHO! ATIRE AGORA!", "SHE SLAMMED THE BRAKES BY THE NEST! SHOOT NOW!")); } return; }
    if (this.dir < 0 ? this.x <= J.trava[0] + L + 6 : this.x >= J.trava[1] - L - 6) { espera_(this, "cansa"); this.vx = -this.dir * .6; J.trem(3); }
  }
  e_chute(dx, a, v, j) { const k = Math.round(32 / v), t = this.t; this.vx = 0; if (t < k) { this.encara(dx, 8); this.vx = a > 90 ? this.dir * 1.4 : 0; this.an += .1; } this.grav(); if (t === k) { Som.fx("chute"); Som.fx("asa"); } if (t >= k && t < k + 12 && Math.sign(dx) === this.dir && a < 100 + j.mw && j.y - j.alt < this.y - 31 && j.y > this.y - 90) j.ferir(11, this.x, true); if (t > k + 34) espera_(this, "cansa"); }
  q_chute() { return this.t < Math.round(32 / (vel_() * (1 + this.furia * .09))) ? 8 : 14; }
  e_bica(dx, a, v, j) { const k = Math.round(38 / v), t = this.t; this.vx = 0; if (t < k - 8) { this.encara(dx, 8); this.vx = a > 78 ? this.dir * 1.7 : 0; this.an += .1; } this.grav(); if (t === 3) Som.fx("gigr2", .3); if (t === k) { const X = this.x + this.dir * 74; Som.fx("morde"); Som.fx("pedra", .2); J.trem(4); jorra(X, this.y - 4, 12, 2.4, TERRA_I, { tam: 2, vida: 34 }); if (Math.abs(j.x - X) < 28 + j.mw && j.y > this.y - 60) { j.ferir(12, this.x, true); espera_(this, "cansa"); } else { espera_(this, "bicou"); if (!GigrI.disse) { GigrI.disse = 1; J.aviso(P("O BICO FICOU PRESO NO CHÃO!", "HER BEAK IS STUCK IN THE GROUND!")); } } } }
  q_bica() { return this.t < Math.round(38 / (vel_() * (1 + this.furia * .09))) - 10 ? 9 : 10; }
  e_bicou() { this.vx = 0; this.grav(); if (this.t % 20 === 0) Som.fx("rangeg", .2); if (this.t > [110, 88, 72][J.dif]) espera_(this, "anda"); }
  q_bicou() { return 15; }
  e_leque(dx, a, v, j) { const t = this.t; this.vx = 0; if (t < 24) this.encara(dx, 8); this.grav(); if (t === 24) { Som.fx("ventania"); Som.fx("gigr"); } if (t > 24 && t < 84) { if (t % 2) J.fx(0, this.x + this.dir * sorte(30, 90), this.y - sorte(6, 110), { cor: escolha(["#e8e0d0", "#c86c3c", "#28304c"]), tam: 2, vx: this.dir * sorte(3, 5), vy: sorte(-.4, .4), g: 0, vida: 30 }); if (Math.sign(dx) === this.dir && a < 260 && j.est !== "morto" && !J.mapa.cheio(j.x + this.dir * (j.mw + 3), j.y - 12)) j.x = lim(j.x + this.dir * [1, 1.35, 1.6][J.dif], J.trava[0] + 8, J.trava[1] - 8); } if (t > 92) { espera_(this, "cisca"); this.dir = Math.sign(dx) || this.dir; } }
  q_leque() { return this.t < 14 ? 9 : 13; }
}

// ------------------------------------------------------------------ Arthropleura: a corrente de placas segue a cabeça por qualquer caminho, no chão ou na parede do fundo
class CentoI {
  constructor(esc, N) { Object.assign(this, { esc, N, S: Math.round(27.5 * esc), H: [], x: 0, y: 0, a: 0, l: 1, f: 0, an: 0, resto: 0, rota: [], boca: 0 }); }
  nasce(x, y, a, f) { Object.assign(this, { x, y, a, f: f || 0, l: Math.cos(a) < 0 ? -1 : 1, resto: 0, rota: [] }); this.H = []; for (let i = 0; i <= this.N * this.S; i++) this.H.push({ x: x - Math.cos(a) * i * 2, y: y - Math.sin(a) * i * 2, a, l: this.l, f: this.f }); }
  brota() { this.H = [{ x: this.x, y: this.y, a: this.a, l: this.l, f: this.f }]; } // sai desenrolando de um ponto só
  passa(v, curva) { // anda v pixels, virando para o próximo ponto da rota ou seguindo a curva dada
    this.an += v * .06; this.resto += v; while (this.resto >= 2) {
      this.resto -= 2; if (curva) { const d = Math.cos(this.a) < 0 ? -1 : 1, i = (curva(this.x + d) - curva(this.x - d)) / 2, n = Math.hypot(1, i); this.x += d * 2 / n; this.y = curva(this.x); this.a = Math.atan2(i * d, d); }
      else { const w = this.rota[0]; if (w) { this.f = w.f || 0; if (w.chao) { this.a = w.x < this.x ? Math.PI : 0; this.y = w.y; } else { let q = Math.atan2(w.y - this.y, w.x - this.x) - this.a; q = Math.atan2(Math.sin(q), Math.cos(q)); this.a += lim(q, -.075, .075); } if (w.chao ? Math.abs(w.x - this.x) < 4 : Math.hypot(w.x - this.x, w.y - this.y) < (w.r || 22)) { this.rota.shift(); if (w.fim) w.fim(); } } this.x += Math.cos(this.a) * 2; this.y += Math.sin(this.a) * 2; }
      const k = Math.cos(this.a); if (Math.abs(k) > .3) this.l = Math.sign(k); this.H.unshift({ x: this.x, y: this.y, a: this.a, l: this.l, f: this.f }); if (this.H.length > this.N * this.S + 1) this.H.length = this.N * this.S + 1;
    }
  }
  segs() { const r = []; for (let i = 0; i <= this.N; i++) { const p = this.H[i * this.S]; if (p) r.push(p); } return r; }
  toca(dano, alto) { const j = J.jog; if (j.est === "morto") return false; for (const p of this.segs()) if (!p.f && Math.abs(j.x - p.x) < 19 + j.mw * .5 && j.y > p.y - (alto || 40) && j.y - j.alt < p.y - 5) return j.ferir(dano, p.x, true); return false; }
  fora_(A, B) { const p = this.H[this.N * this.S]; return p && (p.x < A - 40 && this.x < A || p.x > B + 40 && this.x > B); }
  pinta(c, k) { // k: encolhe a corrente até a cabeça quando ela se enrola
    const im = IMT("arthro"), A = window.ARTE.spr.arthro, C = V.c, S = this.S * (k == null ? 1 : k), br = this.pisca > 0 && this.pisca & 1, era = V.tom; if (!A) return;
    for (let n = this.N * 2; n >= 0; n--) { const i = n / 2, p = this.H[Math.round(i * S)]; if (!p) continue; if (n & 1) { const u = this.H[Math.round((i - .5) * S)], w = this.H[Math.round((i + .5) * S)]; if (!u || !w || Math.cos(u.a - w.a) > .93) continue; } /* na curva fechada entra uma placa a mais, para não abrir vão */ const x = p.x - c.x, y = p.y - c.y; if (x < -60 || x > V.W + 60 || y < -70 || y > V.H + 70) continue; const q = i === 0 ? (this.boca || 0) : i === this.N ? 8 + (Math.floor(this.an + i) & 1) : 4 + (Math.floor(this.an + i * 1.6) & 3), f = A[q]; V.tom = p.f ? "#8c7868" : era; const m = V.tinta ? tinta("arthro", V.tinta) : br ? tinta("arthro", "#ffffff") : IMT("arthro"); if (!m) continue; C.save(); C.translate(Math.round(x), Math.round(y + 3)); C.rotate(p.l > 0 ? p.a : p.a - Math.PI); C.scale(p.l * this.esc * (p.f ? .92 : 1), this.esc * (p.f ? .92 : 1)); C.drawImage(m, f[0], f[1], f[2], f[3], -f[4], -f[5], f[2], f[3]); C.restore(); } V.tom = era;
  }
}
class PassaI extends CentoI { // corredor da fase: ela passa a toda por baixo. Suba nas vigas ou acenda a luz
  constructor(x, y, o) { super(.76, 9); Object.assign(this, { X0: o.x0 * T, X1: o.x1 * T, y0: y, est: 0, t: 0, n: 0, dir: o.dir || -1, largo: true, sempre: true }); this.x = x; this.y = y; }
  passo() {
    this.t++; const j = J.jog, A = this.X0, B = this.X1, dentro = j.x > A + 40 && j.x < B - 40 && Math.abs(j.y - this.y0) < 120, d = this.dir;
    if (this.est === 0) { if (dentro && j.est !== "morto") { this.est = 1; this.t = 0; Som.fx("arthro"); J.aviso(P("O CHÃO ESTÁ TREMENDO... SUBA NAS VIGAS DE CERA!", "THE GROUND IS SHAKING... CLIMB THE WAX BEAMS!")); } return; }
    if (this.est === 1) { if (this.t % 6 === 0) J.trem(3); if (this.t % 20 === 0) Som.fx("estrondo", .3); if (this.t % 3 === 0) J.fx(0, J.cam.x + sorte(0, V.W), J.cam.y + 4, { cor: escolha(TERRA_I), tam: 2, vy: 2, g: .1, vida: 60 }); if (this.t > [120, 96, 84][J.dif]) { this.est = 2; this.nasce(d < 0 ? Math.min(B + 60, J.cam.x + V.W + 90) : Math.max(A - 60, J.cam.x - 90), this.y0, d < 0 ? Math.PI : 0); this.fimX = d < 0 ? A - 640 : B + 640; this.rota = [{ x: this.fimX, y: this.y0, chao: 1 }]; } return; }
    if (this.est === 2) { this.passa([3.4, 4.1, 4.5][J.dif]); this.boca = this.t >> 4 & 1; if (this.t % 9 === 0) { J.trem(3); Som.fx("passinho", .1); } this.toca(12); const P_ = J.ents.find(e => e.projI && e.pega(this.x, this.y)); if (P_) { this.est = 3; this.t = 0; Som.fx("arthro2"); J.trem(6); J.pontos += 5; J.novo(new Item(this.x, this.y - 60, 1, { cai: 1 })); J.aviso(P("ELA SE ENROLOU COM MEDO DA LUZ! GUARDE ESSA IDEIA.", "SHE CURLED UP, AFRAID OF THE LIGHT! REMEMBER THAT.")); return; } if (this.H[this.N * this.S].x * d > (d < 0 ? -(A - 260) : B + 260) || this.t > 900) { this.est = 4; this.t = 0; this.n++; } return; }
    if (this.est === 3) { if (this.t < 26) return; this.gx = (this.gx || 0) + .1; this.x += d * Math.min(4.4, (this.t - 26) * .08); if (this.t === 27) Som.fx("rola"); if (Math.abs(this.x - j.x) > 520) this.morto = true; return; }
    if (this.est === 4 && this.t > 420) { if (this.n > 1) this.morto = true; else this.est = 0; }
  }
  desenhar(c) { if (this.est === 2) this.pinta(c); else if (this.est === 3) { if (this.t < 20) this.pinta(c, 1 - this.t / 20); else spr("arthro", 10, this.x - c.x, this.y0 - c.y + 3, this.dir < 0, { giro: (this.x - (this.xg == null ? (this.xg = this.x) : this.xg)) / 30, esc: this.esc }); } }
}
class Arthro extends CentoI {
  constructor(x, y) { super(.8, 8); Object.assign(this, { x, y, y0: y, t: 0, est: "espera", dir: -1, chefe: true, sempre: true, largo: true, grande: true, inimigo: true, longe: true, pisca: 0, dorme: 0, seq: -1, raiva: 0, mw: 34, alt: 50, nome: P("ARTHROPLEURA", "ARTHROPLEURA"), caiu: P("ENROLADA E ROLADA! BONS SONHOS, CENTOPEIA GIGANTE.", "ROLLED AND CONTROLLED! SWEET DREAMS, GIANT MILLIPEDE."), vidaMax: [36, 54, 60][J.dif] }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || this.est === "espera"; } get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; } get fraco() { return this.est === "aberta"; }
  vai(e) { this.est = e; this.t = 0; }
  acorda() { [this.A, this.B] = J.trava; const A = this.A, B = this.B, m = (A + B) / 2, y = this.y0; this.vai("entra"); this.nasce(B + 60, y - 150, Math.PI, 1); this.rota = [{ x: m + 110, y: y - 120, f: 1 }, { x: m, y: y - 176, f: 1 }, { x: m - 110, y: y - 110, f: 1 }, { x: A - 60, y: y - 150, f: 1 }, { x: A - 900, y: y - 150, f: 1 }]; Som.fx("arthro"); J.trem(8); }
  partes() { if (this.fora || this.est === "aviso") return []; if (/aberta|enrola|bola/.test(this.est)) return [[this.x, this.y, 32, 56]]; return this.segs().filter(p => !p.f && p.x > this.A - 10 && p.x < this.B + 10).map(p => [p.x, p.y, 24, 46]); }
  levar(t, f) {
    if (this.fora || /entra|aviso/.test(this.est)) return false; const e = this.est; if (t === "flash" && /corre|anda|bola|onda|crava|foge/.test(e)) { this.enrola(); return true; } const F = Math.min(f, 3) * (e === "aberta" ? 1.8 : /bola|enrola/.test(e) ? .15 : /crava|ergue/.test(e) ? .7 : .35); this.vd -= F; this.pisca = 6; if (F < 1) Som.fx("lataria", .3); if (F < .5 && !this.disseC && this.dc++ > 6) { this.disseC = 1; J.aviso(P("A COURAÇA SEGURA QUASE TUDO. ACENDA O PROJETOR!", "HER ARMOR STOPS ALMOST EVERYTHING. TURN ON THE PROJECTOR!")); }
    if (this.vd <= 0) { this.vd = 0; this.x = lim(this.x, this.A + 60, this.B - 60); this.y = this.y0; this.dir = this.x < (this.A + this.B) / 2 ? 1 : -1; this.vai("dormindo"); this.dorme = 1e9; Som.fx("arthro"); J.trem(10); J.solto = true; J.dormiram++; J.chefeCaiu(); } return true;
  }
  enrola() { this.y = this.y0; this.x = lim(this.x, this.A + 40, this.B - 40); this.vai("enrola"); Som.fx("arthro2"); J.trem(5); jorra(this.x, this.y - 20, 16, 2.4, TERRA_I, { tam: 2, vida: 34 }); }
  luz() { return J.ents.find(e => e.projI && e.pega(this.x, this.y)); }
  proxima() {
    this.seq++; const L = [["corre", "parede", "ergue"], ["bola", "parede", "corre", "ergue"], ["onda", "bola", "parede", "corre"]][this.furia]; this.gol = L[this.seq % L.length]; const j = J.jog; this.lado = this.gol === "parede" ? (this.seq & 1 ? 1 : -1) : j.x < (this.A + this.B) / 2 ? 1 : -1; this.dir = -this.lado; this.vai("aviso"); this.arcos = null;
    if (this.gol === "onda") { const n = 4, w = (this.B - this.A) / n; this.arcos = Array.from({ length: n }, (_, i) => this.A + w * (i + .5) + sorte(-14, 14)); if (!this.disseO) { this.disseO = 1; J.aviso(P("ELA VEM ONDULANDO! FIQUE EMBAIXO DE UM ARCO.", "SHE IS COMING IN WAVES! STAND UNDER AN ARCH.")); } }
  }
  curva(x) { let y = this.y0; for (const c of this.arcos) { const d = Math.abs(x - c); if (d < 78) y = Math.min(y, this.y0 - 92 * Math.cos(d / 78 * Math.PI / 2) ** 2); } return y; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.dc == null) this.dc = 0; const j = J.jog, t = this.t, e = this.est, F = this.furia, v = DIFI[J.dif].vel * (1 + F * .09), y0 = this.y0; if (e === "espera") return; const { A, B, dir: d } = this;
    if (e === "dormindo") { if (t > 56 && t < 56 + this.N * this.S) { if (t === 57) { this.a = d > 0 ? 0 : Math.PI; this.l = d; this.f = 0; this.brota(); } this.rota = [{ x: this.x + d * 90, y: y0, chao: 1 }]; this.passa(2); } if (t > 56) this.boca = 3; if (t % 64 === 40 && t < 900) J.zzz(this.x + d * 20, y0 - 50); return; }
    muniCai(this); if (!/aberta|enrola/.test(e) && t % 10 === 0 && this.H.length) Som.fx("passinho", .05);
    if (e === "entra") { J.cena = true; J.foco = { x: lim(this.x, A + V.W / 2, B - V.W / 2), y: y0 - 80 }; this.passa(5); if (t === 60) { Som.fx("arthro"); J.aviso(P("ARTHROPLEURA! A MAIOR CENTOPEIA QUE JÁ EXISTIU, E ESSA CRESCEU MAIS.", "ARTHROPLEURA! THE BIGGEST MILLIPEDE EVER, AND THIS ONE KEPT GROWING.")); } if (this.x < A - 50) { J.cena = false; J.foco = null; this.vai("pausa"); } return; }
    if (F > this.raiva && /pausa/.test(e)) { this.raiva = F; const m = (A + B) / 2; J.novo(new Item(m - 24, J.cam.y + 10, F === 1 ? 7 : 1, { cai: 1 })); J.novo(new Item(m + 24, J.cam.y + 8, F === 1 ? 4 : 7, { cai: 1 })); Som.fx("arthro"); J.trem(9); for (const x of [A + 150, B - 150]) if (F === 2) J.novo(new CasuI(x, y0 - 200, { bicho: 1 })); }
    if (e === "pausa") { this.H = []; if (t > [40, 20, 16][J.dif]) this.proxima(); return; }
    if (e === "aviso") {
      const K = Math.round([84, 66, 58][J.dif] / (1 + F * .06)), g = this.gol, X = this.lado > 0 ? B : A; if (t === 4) Som.fx("arthro", .1); if (t % 7 === 0) { J.trem(2); if (g !== "parede") J.fx(14, X - this.lado * sorte(4, 40), y0 - 3, { vx: -this.lado * .6 }); } if (t > K) {
        const ox = X + this.lado * 56, a = this.lado > 0 ? Math.PI : 0; this.boca = 0; if (g === "parede") { this.nasce(ox, y0 - 130, a, 1); this.vai("parede"); } else if (g === "bola") { this.x = ox; this.y = y0; this.H = []; this.q = 0; this.gx = 0; this.vai("bola"); Som.fx("rola"); } else { this.nasce(ox, y0, a); this.rota = [{ x: d < 0 ? A - 900 : B + 900, y: y0, chao: 1 }]; this.vai(g === "ergue" ? "anda" : g); }
      } return;
    }
    if (e === "corre" || e === "foge") { this.passa([3, 3.6, 3.9][J.dif] * (1 + F * .08) * (e === "foge" ? 1.3 : 1)); this.boca = t >> 4 & 1; if (t % 10 === 0) J.trem(2); this.toca(11); if ((e === "corre" || !this.livre && t > 14) && this.luz()) return this.enrola(); if (this.fora_(A, B) || t > 700) this.vai("pausa"); return; }
    if (e === "onda") { this.passa([3, 3.5, 3.8][J.dif], x => this.curva(x)); this.boca = 1; if (t % 10 === 0) J.trem(2); this.toca(11); if (this.y > y0 - 30 && this.luz()) return this.enrola(); if (this.fora_(A, B) || t > 700) this.vai("pausa"); return; }
    if (e === "anda") { this.passa(2.3 * v); this.boca = 0; this.toca(10); if (this.luz()) return this.enrola(); if (t > 40 && (j.x - this.x) * d < 168 || (this.x - (A + B) / 2) * d > 60) { this.vai("ergue"); Som.fx("arthro2"); } return; }
    if (e === "ergue") { this.boca = 1; if (t < 34 / v) return; if (!this.sobe) { this.sobe = 1; const X = this.x; this.alvoX = X + d * 132; this.rota = [{ x: X + d * 46, y: y0 - 84, r: 26 }, { x: X + d * 104, y: y0 - 92, r: 26 }, { x: X + d * 132, y: y0 - 4, r: 14 }]; } this.passa(4.4 * v); this.toca(12, 60); if (!this.rota.length || this.y > y0 - 6 && t > 40) { this.y = y0; this.a = d > 0 ? 0 : Math.PI; this.sobe = 0; J.trem(11); Som.fx("estrondo"); J.novo(new Abalo(this.x + d * 30, y0, d, { dano: 8, v: 2.6 * v, vida: 70 })); this.sai = d; this.vai("crava"); } return; }
    if (e === "parede") { const X = lim(j.x, A + 60, B - 60); this.boca = 0; if (!this.rota.length) this.rota = [{ x: X, y: y0 - 172, f: 1, r: 20 }]; this.rota[0].x = X; this.passa(4 * v); if (t > 50 && Math.abs(this.x - X) < 40 && this.y < y0 - 110 || t > 330) { this.alvoX = lim(j.x + j.vx * 8, A + 46, B - 46); this.vai("mira"); Som.fx("arthro2"); } return; }
    if (e === "mira") { this.boca = t >> 3 & 1; if (t > [50, 42, 36][J.dif]) { this.rota = [{ x: this.alvoX, y: y0 - 60, r: 30 }, { x: this.alvoX, y: y0 - 2, r: 16 }]; this.vai("mergulha"); Som.fx("lanca"); } return; }
    if (e === "mergulha") { this.boca = 1; this.passa(6.4); this.toca(12, 56); if (!this.rota.length || this.y > y0 - 12 || t > 90) { this.y = Math.min(this.y, y0 - 2); J.trem(8); Som.fx("morde"); Som.fx("estrondo", .3); jorra(this.x, y0 - 4, 14, 2.6, CERA_I, { tam: 2, vida: 36 }); this.sai = 0; this.vai("crava"); } return; }
    if (e === "crava") { this.boca = 2; if (this.y > y0 - 30 && this.luz()) { this.sobe = 0; return this.enrola(); } if (t > [64, 50, 42][J.dif]) { this.boca = 0; if (this.sai) { this.rota = [{ x: d < 0 ? A - 900 : B + 900, y: y0, chao: 1 }]; this.livre = 0; this.vai("foge"); } else { const s = -this.lado; this.rota = [{ x: this.x + s * 60, y: y0 - 70, r: 30 }, { x: this.x + s * 150, y: y0 - 150, f: 1, r: 30 }, { x: s < 0 ? A - 60 : B + 60, y: y0 - 130, f: 1, r: 40 }, { x: s < 0 ? A - 1200 : B + 1200, y: y0 - 130, f: 1 }]; this.vai("sobe"); } } return; }
    if (e === "sobe") { this.passa(6 * v); this.toca(8); if (this.fora_(A, B) || t > 700) this.vai("pausa"); return; }
    if (e === "bola") {
      const w = 2.7 * v, P_ = 150; this.x += d * w; this.gx += d * w / 30; this.q += w; const u = this.q % P_ / P_; this.y = y0 - Math.sin(u * Math.PI) * 78; if (u < w / P_ && t > 4) { J.trem(5); Som.fx("pouso"); jorra(this.x, y0 - 3, 6, 2, TERRA_I, { tam: 2, vida: 26 }); } if (acertou({ x: this.x, y: this.y - 28 }, 24, 26)) j.ferir(11, this.x, true); if (this.y > y0 - 34 && this.luz()) return this.enrola();
      const fim = d < 0 ? this.x < A + 40 : this.x > B - 40; if (fim && t > 60) { if (!this.volta) { this.volta = 1; this.dir *= -1; this.x = d < 0 ? A + 40 : B - 40; J.trem(8); Som.fx("estrondo"); } else { this.volta = 0; this.enrola(); this.t = 24; this.curta = 1; } } return;
    }
    if (e === "enrola") { if (t > 46) { this.volta = 0; this.vai("aberta"); Som.fx("arthro2"); if (!this.disseB) { this.disseB = 1; J.aviso(P("A BARRIGA ESTÁ DE FORA! ATIRE!", "HER BELLY IS SHOWING! SHOOT!")); } } return; }
    if (e === "aberta") { if (t > [230, 186, 160][J.dif] * (this.curta ? .55 : 1)) { this.curta = 0; this.dir = this.x < (A + B) / 2 ? -1 : 1; this.a = this.dir > 0 ? 0 : Math.PI; this.l = this.dir; this.f = 0; this.y = y0; this.brota(); this.rota = [{ x: this.dir < 0 ? A - 900 : B + 900, y: y0, chao: 1 }]; this.livre = 1; this.vai("foge"); } }
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x, y = this.y - c.y + 3, k = V.c; if (/espera|pausa/.test(e)) return; if (e === "dormindo" && t <= 56) return spr("arthro", t < 30 ? 11 : 10, x + (t < 30 ? J.t & 1 : 0), y, this.dir < 0, { esc: this.esc });
    if (e === "enrola") { if (t < 24 && this.H.length > 4) this.pinta(c, 1 - t / 24); else spr("arthro", 10, x + (J.t & 1), y, this.dir < 0, { esc: this.esc }); return; } if (e === "bola") return spr("arthro", 10, x, y, this.dir < 0, { giro: this.gx, esc: this.esc, tinta: this.pisca & 1 ? "#ffffff" : undefined });
    if (e === "aberta") { spr("arthro", 11, x, y, this.dir < 0, Object.assign({ esc: this.esc, giro: Math.sin(t * .12) * .06 }, this.pisca & 1 ? { tinta: "#ffffff" } : {})); if (!V.tinta) for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + Math.cos(J.t * .08 + a) * 26, y - 70 + Math.sin(J.t * .08 + a) * 6, false, { esc: .6 }); return; }
    if (e === "aviso") { if (V.tinta || t % 14 > 8) return; const X = this.lado > 0 ? Math.min(V.W - 14, this.B - c.x - 14) : Math.max(14, this.A - c.x + 14), Y = this.y0 - c.y - (this.gol === "parede" ? 130 : 26); txt("!", X, Y - 8, "verm", 2, "c"); k.fillStyle = "#ff5a34"; for (let i = 0; i < 3; i++) k.fillRect(Math.round(X - this.lado * (12 + i * 8)) - 2, Math.round(Y), 5, 2); if (this.arcos) { k.fillStyle = "#7aff9c"; for (const a of this.arcos) for (let i = -2; i < 3; i++) k.fillRect(Math.round(a - c.x + i * 9) - 2, Math.round(this.y0 - c.y - 2), 5, 2); } return; }
    this.pinta(c); if (e === "mira" && !V.tinta && t & 4) { const X = Math.round(this.alvoX - c.x), Y = Math.round(this.y0 - c.y); k.fillStyle = "#ff5a34"; for (const s of [-22, -8, 6, 20]) k.fillRect(X + s - 4, Y - 2, 9, 3); txt("!", X, Y - 60, "verm", 2, "c"); }
  }
}

const jaFoiI = (e, f) => jaPassou(e, f) || new Nada_();
Object.assign(CRIAR, {
  formi: e => new FormI(e.X, e.Y, e), besoui: e => new BesouI(e.X, e.Y, e), escori: e => new EscorI(e.X, e.Y, e), yiqii: e => new YiqiI(e.X, e.Y, e), libeli: e => new LibelI(e.X, e.Y, e), libelc: e => new LibelC(e.X, e.Y, e), monoi: e => new MonoI(e.X, e.Y, e), meli: e => new MelI(e.X, e.Y), casui: e => jaFoiI(e, () => new CasuI(e.X, e.Y, e)), tocai: e => new TocaI(e.X, e.Y, e), proji: e => new ProjI(e.X, e.Y, e), passai: e => jaFoiI(e, () => new PassaI(e.X, e.Y, e)), ninhoi: e => new NinhoI(e.X, e.Y), gigri: e => jaFoiI(e, () => new GigrI(e.X, e.Y, e))
});

// ------------------------------------------------------------------ os fundos: nuvem de libélulas, Sharovipteryx planando, besouro na parede e casulo que se mexe
const sharI = LONGE_M([[180, 0, 1.1, -.5], [640, 1, .9, .42], [1180, 0, 1.2, -.46]], "#d8a878", 74, (X, y, q, e, v, t, x) => spr("fauna_crat", 4 + ((t + x >> 4) & 1), X, y + Math.sin(t * .012 + x) * 26, v < 0, { esc: e, alfa: .92 }));
const enxameI = LONGE_M([[300, 0, .34, .24], [330, 1, .28, .24], [352, 0, .3, .24], [1000, 1, .34, -.2], [1036, 0, .3, -.2]], "#a87858", 58, (X, y, q, e, v, t, x) => spr("libel", t + x >> 1 & 3, X, y + Math.sin(t * .03 + x) * 12, v < 0, { esc: e, alfa: .85 }));
const subidaI = LONGE_M([[90, 0, 1, 0], [520, 1, 1, 0], [880, 0, 1, 0], [1420, 1, 1, 0]], "#a87048", 150, (X, y, q, e, v, t, x) => spr("fauna_crat", 2 + (t + x >> 3 & 1), X, y - (t * .16 + x) % 120, q === 1, { alfa: .85 }));
const casuloI = LONGE_M([[60, 0, 1.4, 0], [210, 1, 1.1, 0], [470, 0, 1.6, 0], [700, 1, 1.2, 0], [1100, 0, 1.4, 0], [1380, 1, 1.2, 0]], "#a07848", 64, (X, y, q, e, v, t, x) => spr("fauna_crat", (t + x * 3) % 260 < 34 ? t >> 2 & 1 : 0, X, y + x % 30, false, { esc: e, alfa: .9 }));
const vagaI = (C, cam, t) => { if (V.tinta) return; for (let i = 0; i < 9; i++) { const X = ((i * 173 - cam.x * .3 + Math.sin(t * .01 + i) * 40) % (V.W + 80) + V.W + 80) % (V.W + 80) - 40, Y = 40 + i * 47 % 110 + Math.sin(t * .017 + i * 2) * 16; if ((t + i * 40) % 150 < 100) { spr("fauna_crat", 12, X, Y, i & 1); halo(X, Y - 3, 9, "#e8ff5a"); } else spr("fauna_crat", 13, X, Y, i & 1); } };
PECAS.inset = ["meio2_inset", [[2, 2, 66, 143]], [[71, 62, 86, 83]], [[158, 0, 152, 145]], [[316, 8, 53, 137]], [[376, 96, 99, 49]], [[478, 62, 73, 83]]];
Object.assign(CENARIOS, {
  inset: { chao: 40, l: [["pano", "pano_inset", { y: -28, vy: .05 }], ["faz", enxameI], ["faz", subidaI], ["faz", sharI], ["solta", "inset", { v: .44, base: 168, vy: .5, vao: [90, 220] }]] },
  colme: { chao: 56, l: [["pano", "pano_colmeia", { y: -28, vy: .05 }], ["faz", casuloI], ["faz", vagaI], ["nevoa", "rgba(200,110,30,.10)"]] }
});

CENARIOS.insetb = { chao: 48, l: CENARIOS.inset.l }; // a mesma cratera, mais fundo
Object.assign(CENARIOS.inset, { chao: 36 });
Object.assign(CONSTRUIR, {
  insetos() {
    BesouI.disse = EscorI.disse = LibelC.disse = GigrI.disse = ProjI.disse = 0; J.mamfi = null; const W = 552, H = 76, A = 34, B = 38, C = 42, D = 48, E = 56, LUTA = [462, 506], m = new Mapa(W, H, "inset"); m.ini = [4, A]; m.fim = [542, E]; m.cor = ["#3c1408", "#a04c1c", "#ffc88c"]; m.cacos = LASCA; m.quebra = "inset"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: 192, terra: "inset", cen: "inset" }, { x0: 192, x1: 266, terra: "inset", cen: "insetb", mescla: 100 }, { x0: 266, x1: W, terra: "colme", cen: "colme", mescla: 120 }];
    m.metas = [[22, A], [40, 32], [60, A], [84, A], [108, B], [124, B], [168, B], [186, C], [206, 44], [232, D], [258, 50], [276, E], [304, E], [326, 53], [350, E], [372, 53], [394, E], [420, E], [440, E], [454, E], [542, E, "arena"]];
    m.terreno([[0, A], [26, A], [30, 32], [40, 32], [44, A], [64, A]]).fosso(64, 79, A).terreno([[80, A], [96, A], [104, B], [174, B], [182, C], [191, C]]).fosso(191, 201, C).terreno([[202, 44], [214, 44], [222, D], [237, D]]).fosso(237, 252, D).terreno([[253, 50], [264, 50], [276, E], [364, E]]).terreno([[364, 53], [380, 53]]).terreno([[380, E], [402, E]]).fosso(402, 414, E).terreno([[415, E], [W, E]]);

    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), h = de("colme"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, casca = (x, y, w) => m.plat(x, y, w || 7, "inset"), viga = (x, y, w) => m.plat(x, y, w || 7, "colme"), aviso = (x, y, raio, a, b) => e("aviso", x, y, { raio, txt: P(a, b) }), topo = (f, n, x, y, w, q) => { const g = altN("obj_" + f, n) / T, k = Math.max(1, Math.floor(g - .15)); m.obj(n, x, y + (g - k) + .1 + ((q && q.dy) || 0), Object.assign({ f }, q)); if (w) nada(x, y - k, w); return y - k; };

    // 1. a beirada, com o amigo comedor de formiga
    aviso(5, A, 60, "UMA CRATERA DO TAMANHO DE UMA CIDADE. E LÁ EMBAIXO ALGUMA COISA ZUMBE.", "A CRATER THE SIZE OF A CITY. AND SOMETHING IS BUZZING DOWN THERE."); o(0, 10, A + .3); o(4, 14, A + .1); it([[12, A, 0]]); e("monoi", 19, A, { ate: 258 }); e("formi", 27, 33, {}); e("formi", 34, 32, {}); const c1 = topo("inset", 5, 37, 32, 5, { dy: -.25 }); it([[37, c1, 17]]); const c2 = topo("inset", 1, 43, 33, 7); it([[42, c2, 11], [44, c2, 0]]); e("formi", 48, A, {}); e("besoui", 54, A, { dir: -1 }); o(6, 58, A + .1); it([[57, A, 0]]);
    // 2. o primeiro abismo, nas costas da libélula
    e("posto", 61, A); e("libelc", 67, A - 1, { dx: 9, per: 420 }); it([[71.6, A - 4, 11]]); e("posto", 82, A); e("libeli", 88, A - 7, {}); const c3 = topo("inset", 0, 92, A, 2); e("yiqii", 92, c3, {}); e("formi", 100, 36, {}); e("formi", 107, B, {}); it([[104, B, 0], [109, B, 17]]); o(4, 111, B + .1);
    // 3. a mãe do ninho
    e("posto", 115, B); it([[117, B, 7], [118.6, B, 0]]); aviso(116, B, 24, "PENA DESSE TAMANHO? SEI NÃO, ACHO QUE TEM ALGUÉM CHOCANDO OVO AQUI.", "A FEATHER THIS BIG? I THINK SOMEBODY IS HATCHING EGGS HERE."); e("ninhoi", 145, B); e("gigri", 162, B, { x0: 123, x1: 167 }); o(0, 171, B + .3);
    // 4. a descida em caracol
    e("posto", 173, B); it([[175, B, 0], [186, C, 0]]); e("besoui", 183, C, { dir: -1 }); const c4 = topo("inset", 5, 188, C, 5, { vira: 1, dy: -.25 }); it([[188, c4, 1]]); casca(192, 40, 4); e("quebra", 197.6, 39, { w: 4 }); it([[197.6, 36, 11]]); e("libeli", 206, 37, {}); o(6, 204, 44.1); const c5 = topo("inset", 0, 212, 44, 2); e("yiqii", 212, c5, { dir: -1 }); e("posto", 217, 45.5); e("escori", 230, D, { dir: -1 }); it([[224, D, 0], [235, D, 17]]); o(1, 226, D + .1);
    e("libelc", 240, D - 1, { dx: 9, per: 400, fase: 60 }); e("libeli", 250, 40, {}); it([[244.6, D - 4, 0]]); e("posto", 255, 50); o(0, 259, 50.3); it([[257, 50, 0], [262, 50, 2]]); aviso(261, 50, 24, "DAQUI PARA BAIXO É TUDO CERA. ISSO É UM NINHO, E A GENTE ESTÁ DENTRO.", "FROM HERE DOWN IT IS ALL WAX. THIS IS A NEST, AND WE ARE INSIDE IT.");
    // 5. o ninho de cera
    h(0, 279, E + .3); h(1, 283, E + .1); e("tocai", 288, E, { n: 3 }); e("meli", 295, E, {}); e("casui", 300, 43, { q: 0 }); m.oculto = m.oculto || []; h(2, 298, E + .1); it([[284, E, 0], [292, E, 11]]); e("besoui", 303, E, { dir: -1 }); h(0, 307, E + .3, { vira: 1 }); e("posto", 309, E);
    e("passai", 330, E, { x0: 312, x1: 362, dir: -1 }); viga(316, 53, 6); viga(325, 53, 6); viga(336, 53, 6); viga(347, 53, 6); e("proji", 322.6, E, { dir: 1 }); h(1, 333.6, E + .1); it([[328, 53, 0], [339, 53, 11], [350, 53, 17]]); e("meli", 344, E, {}); e("casui", 356, 43, { bicho: 1 }); h(0, 360, E + .3);
    e("posto", 367, 53); e("tocai", 377, 53, { n: 2 }); it([[370, 53, 0], [373, 53, 1]]); h(1, 383, E + .1); e("escori", 393, E, { dir: -1 }); it([[387, E, 0], [398, E, 20]]); h(2, 398.6, E + .1); e("casui", 385, 43, { bicho: 1 });
    e("quebra", 404.6, 55, { w: 4 }); viga(407, 53, 4); e("quebra", 412.4, 54, { w: 4 }); it([[409, 50, 11]]); e("posto", 417, E); e("besoui", 425, E, { dir: -1 }); e("formi", 428, E, {}); e("formi", 431, E, {}); e("casui", 434, 43, { q: 17 }); e("meli", 436, E, {}); h(0, 422, E + .3, { vira: 1 });
    // o silêncio antes da centopeia
    h(1, 441, E + .1); h(2, 444, E + .1); h(1, 456, E + .1); it([[442, E, 7], [445, E, 0], [447, E, 1], [449, E, 4], [451, E, 20]]); aviso(445, E, 26, "SUMIU TODO MUNDO. NEM FORMIGA TEM MAIS. DO QUE É QUE ELAS FUGIRAM?", "EVERYONE IS GONE. EVEN THE ANTS. WHAT DID THEY RUN FROM?"); e("posto", 453, E);
    // 6. a câmara da Arthropleura
    e("proji", 474, E, { dir: -1 }); e("proji", 494, E, { dir: 1 }); viga(466, 53, 6); viga(481, 53, 7); viga(497, 53, 6); e("arena", LUTA[0], E, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefearthro", chefe: (x, y) => new Arthro((LUTA[0] + LUTA[1]) / 2 * T, E * T) });
    h(0, 516, E + .3); h(1, 524, E + .1); h(1, 536, E + .1); e("saida", 542, E, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
