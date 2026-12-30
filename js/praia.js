// Jurassic Finds, fase 4: a praia do Rio virando selva. Viatura atolada, manada de Lambeossauros, Braquiossauro preto de balsa, píer com tábua podre e o mutante que cava na areia
"use strict";
PLAT_Q.pedra = 2; SOBRA.pedra = 20;
const AREIA = ["#ffd884", "#e8b45c", "#b4803c", "#fff0b8"], GOSMA = ["#b4ff57", "#57ac34", "#ceff90", "#2c5a1c"];

class Siri { // siris: correm de lado quando alguém chega perto. Só enfeite
  constructor(x, y) { Object.assign(this, { x, y, casa: x, t: Math.random() * 90 | 0, vx: 0 }); }
  passo() { this.t++; const d = J.jog.x - this.x; if (Math.abs(d) < 54 && Math.abs(J.jog.y - this.y) < 40) this.vx = -Math.sign(d) * 1.5; else if (this.t % 90 === 0) this.vx = Math.random() < .5 ? sorte(-.7, .7) : 0; if (Math.abs(this.x + this.vx - this.casa) > 70) this.vx *= -.5; const x = this.x + this.vx, p = J.mapa.piso(x, this.y - 10, this.y + 10, false, true); if (p != null && !J.mapa.cheio(x, p - 5)) { this.x = x; this.y = p; } else this.vx = 0; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), p = this.vx && this.t >> 2 & 1, g = this.t % 120 > 96 ? 2 : 0; k.fillStyle = "#3a0808"; k.fillRect(x - 5, y - 6, 11, 5); k.fillStyle = "#ce3414"; k.fillRect(x - 4, y - 6, 9, 4); k.fillStyle = "#ff7434"; k.fillRect(x - 3, y - 6, 6, 1); k.fillStyle = "#ce3414"; for (const d of [-1, 1]) { k.fillRect(x + (d > 0 ? 5 : -6), y - 8 - g, 2, 4 + g); k.fillRect(x + (d > 0 ? 5 : -7), y - 9 - g, 3, 2); k.fillRect(x + d * 4, y - 2 - (p ? 1 : 0), 1, 3); k.fillRect(x + d * 2, y - 2 + (p ? 0 : -1), 1, 3); } k.fillStyle = "#ffffff"; k.fillRect(x - 2, y - 8, 1, 2); k.fillRect(x + 2, y - 8, 1, 2); }
}
class Viatura { // carro da polícia atolado: pule por cima. A luz ainda gira
  constructor(x, y) { Object.assign(this, { x, y, t: 0, largo: true }); }
  passo() { this.t++; const d = Math.abs(J.jog.x - this.x); if (d < 190 && this.t % 210 === 20) Som.fx("sirenep", 1); if (d < 110 && !this.disse) { this.disse = 1; J.aviso(P("ATÉ A VIATURA ATOLOU! PULE POR CIMA!", "EVEN THE POLICE CAR GOT STUCK! JUMP OVER IT!")); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_praia", 0, x, y + 4); if (V.tinta) return; const f = this.t >> 3 & 1; halo(x - 10 + f * 8, y - 52, 20, f ? "#3474ff" : "#ff3434"); if (this.t % 24 < 12) halo(x - 6, y - 50, 9, "#ffffff"); }
}
class GuardaSol { // guarda-sol que joga para cima
  constructor(x, y) { Object.assign(this, { x, y, t: 0, mola: true, plataforma: true, pw: 24, pa: 52, dx: 0, dy: 0, largo: true }); }
  lanca(j) { Object.assign(j, { vy: -8.3, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 34; Som.fx("mola"); }
  passo() { CaixaSurpresa.prototype.passo.call(this); }
  desenhar(c) { const k = V.c, a = this.t > 0 ? Math.sin(this.t * .7) * this.t * .008 : 0; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y + 3)); k.scale(1 + a, 1 - a); spr("obj_praia", 2, 0, 0); k.restore(); }
}
class Coco { // o coqueiro solta um coco em quem passa. Um deles tem prêmio
  constructor(x, y, o) { Object.assign(this, { x, y: y - (o.h || 118), fim: y, y0: y - (o.h || 118), est: 0, t: 0, vy: 0, premio: o.premio, proj: true }); }
  passo() {
    const j = J.jog; if (this.est === 0) { if (Math.abs(j.x + j.vx * 14 - this.x) < 22 && j.y > this.y0 && j.y - this.fim < 30) { this.est = 1; this.t = 0; Som.fx("papel"); } return; } this.t++; if (this.est === 1) { if (this.t > 24) this.est = 2; return; }
    this.vy = Math.min(6, this.vy + .3); this.y += this.vy; if (Math.abs(j.x - this.x) < 6 + j.mw && this.y > j.y - j.alt && this.y - 8 < j.y) j.ferir(6, this.x); if (this.y >= this.fim) { this.morto = true; Som.fx("osso"); jorra(this.x, this.fim - 6, 10, 2, ["#74401c", "#ffffff", "#ceffce"], { tam: 2, vida: 34 }); if (this.premio != null) J.novo(new Item(this.x, this.fim, this.premio)); }
  }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x + (this.est === 1 ? (this.t & 2) - 1 : 0)), y = Math.round(this.y - c.y); if (this.est) { k.fillStyle = xadrez(8, "#000008"); const w = Math.min(9, 2 + this.t * .3); k.fillRect(Math.round(x - w), Math.round(this.fim - c.y) - 2, Math.round(w * 2), 3); } k.fillStyle = "#2c1408"; k.fillRect(x - 4, y - 8, 9, 8); k.fillStyle = "#74401c"; k.fillRect(x - 3, y - 8, 7, 7); k.fillStyle = "#b4743c"; k.fillRect(x - 2, y - 7, 3, 2); }
}
class Elasma extends Bicho { // elasmossauro na areia: arrasta-se devagar, mas o pescoço alcança longe
  constructor(x, y, o) { super(x, y, 44, 42, 8); Object.assign(this, { grande: true, largo: true, raioR: ((o && o.raio) || 3) * T, dir: (o && o.dir) || -1 }); }
  partes() { const e = this.est, d = this.dir; if (e === "bote" && this.t < 22) return [[this.x, this.y, 48, 48], [this.x + d * 112, this.y, 52, 52]]; if (e === "arma") return [[this.x, this.y, 48, 50], [this.x + d * 66, this.y - 40, 26, 100]]; return [[this.x, this.y, 48, 48], [this.x + d * 82, this.y, 40, 40]]; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_();
    if (this.est === "arma") { this.vx = 0; this.grav(); if (this.t < 14) this.dir = Math.sign(dx) || this.dir; if (this.t === 4) Som.fx("elasma"); if (this.t > 46 / v) { espera_(this, "bote"); Som.fx("lanca"); } return; }
    if (this.est === "bote") { this.vx = this.t < 8 ? this.dir * 1.4 : 0; this.grav(); if (this.t > 3 && this.t < 16 && dx * this.dir > 40 && a < 168 && j.y > this.y - 46 && j.y - j.alt < this.y) j.ferir(13, this.x, true); if (this.t === 8) Som.fx("morde"); if (this.t > 26) espera_(this, "volta"); return; }
    if (this.est === "volta") { this.vx = 0; this.grav(); if (this.t > 78 / v) espera_(this, "ronda"); return; }
    if (this.ve(172, 70) && this.t > 40) { espera_(this, "arma"); return; } if (this.ve(260, 90)) { this.encara(dx); this.vx = this.beira(this.dir, 10) || Math.abs(this.x + this.dir * 6 - this.ini) > this.raioR ? 0 : this.dir * .5; this.grav(); this.an += Math.abs(this.vx) * .06; if (this.t % 26 === 0 && this.vx) { J.fx(14, this.x - this.dir * 40, this.y - 2); Som.fx("areia", .5); } return; } this.ronda(.35);
  }
  desenhar(c) { let q; const e = this.est; if (this.dorme > 0) q = 7; else if (this.tonto > 0) q = 7; else if (e === "arma") q = 5; else if (e === "bote") q = this.t < 22 ? 6 : 5; else if (e === "volta") q = this.t < 24 ? 0 : 4; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2) & 3 : 4; this.ponto("elasma", q, { x: c.x, y: c.y - 4 }); }
}

// ------------------------------------------------------------------ a luta na areia
class Gosma {
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true, sempre: true }); }
  passo() {
    const j = J.jog; this.t++; if (this.poca) { if (this.t > 150) this.morto = true; else if (Math.abs(j.x - this.x) < 16 && Math.abs(j.y - this.y) < 6) { J.lento = .62; if (this.t % 34 === 0) j.drenar(2); } return; } this.vy += .17; this.x += this.vx; this.y += this.vy; if (this.t % 3 === 0) J.fx(0, this.x, this.y, { cor: escolha(GOSMA), tam: 2, vida: 16, vy: .3 });
    if (Math.abs(j.x - this.x) < 7 + j.mw && this.y > j.y - j.alt && this.y - 10 < j.y && j.ferir(9, this.x)) { this.morto = true; jorra(this.x, this.y, 10, 2, GOSMA, { tam: 2, vida: 26 }); return; } const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - 8, this.y + 2, true, true) : null; if (p != null) { this.y = p; this.poca = 1; this.t = 0; Som.fx("gosma"); jorra(this.x, this.y - 4, 8, 1.8, GOSMA, { tam: 2, vida: 24 }); } if (this.t > 200) this.morto = true;
  }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (this.poca) { if (this.t > 120 && this.t & 2) return; const w = Math.min(15, this.t * 2); k.fillStyle = "#1c3a12"; k.fillRect(x - w, y - 2, w * 2, 4); k.fillStyle = "#57ac34"; k.fillRect(x - w + 1, y - 2, w * 2 - 2, 2); k.fillStyle = "#ceff90"; k.fillRect(x - w + 4, y - 2, 5, 1); if (this.t % 30 < 12) k.fillRect(x + 4, y - 4, 2, 2); return; } k.fillStyle = "#1c3a12"; k.fillRect(x - 6, y - 10, 12, 11); k.fillStyle = "#57ac34"; k.fillRect(x - 5, y - 9, 10, 9); k.fillStyle = "#b4ff57"; k.fillRect(x - 4, y - 8, 5, 4); k.fillStyle = "#ffffff"; k.fillRect(x - 3, y - 8, 2, 2); }
}
class Mare { // de tempos em tempos vem uma onda e molha a areia: molhada, ela endurece e ninguém cava
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, t: 240, wx: null, molha: 0, sempre: true, largo: true, naFrente: true }); J.mare = this; }
  passo() {
    if (this.molha > 0) this.molha--; if (!J.trava || J.solto || J.cena || !J.chefe || J.chefe.vd <= 0) { if (this.wx == null) return; } this.t++; const j = J.jog;
    if (this.wx == null) { if (this.t === 780) { J.aviso(P("OLHA A ONDA! SUBA NUM BARCO, NUMA PEDRA OU PULE!", "BIG WAVE! CLIMB A BOAT OR A ROCK, OR JUMP!")); Som.fx("onda"); } if (this.t > 870) { this.wx = this.x1 + 40; this.molha = 0; Som.fx("onda"); J.trem(4); } return; }
    this.wx -= 3.3; if (this.t % 4 === 0) J.fx(12, this.wx - 8, this.y - 18, { vida: 12, esc: .8 }); if (Math.abs(j.x - this.wx) < 14 && j.y > this.y - 16 && j.ferir(7, this.wx + 20)) j.vx = -3; const b = J.chefe; if (b && !this.foi && b.x > this.wx) { this.foi = 1; this.molha = 360; } if (this.wx < this.x0 - 60) { this.wx = null; this.t = 0; this.foi = 0; }
  }
  desenhar(c) {
    const k = V.c, y = Math.round(this.y - c.y); if (this.molha > 0 || this.wx != null) { const a = Math.max(0, Math.round((this.wx == null ? this.x0 - 40 : this.wx) - c.x)), b = Math.min(V.W, Math.round(this.x1 + 40 - c.x)); if (b > a && !(this.molha > 0 && this.molha < 80 && this.molha & 4)) { k.fillStyle = xadrez(8, "#1c3a57"); k.fillRect(a, y - 1, b - a, 12); for (let x = a; x < b; x += 3) { const w = x + Math.round(c.x), s = Math.sin(w * .06 + J.t * .05) + Math.sin(w * .021 - J.t * .03); if (s > .9) { k.fillStyle = "#aceaea"; k.fillRect(x, y - 1, 3, 1); } } } }
    if (this.wx == null) return; const X = Math.round(this.wx - c.x); for (let i = -14; i < 96; i += 2) { const h = i < 0 ? 24 + i * 1.4 : Math.round(24 * Math.exp(-i / 44) + Math.sin(i * .3 + J.t * .2) * 1.4), x = X + i; if (x < -2 || x > V.W) continue; k.fillStyle = "#0c5a74"; k.fillRect(x, y - h, 2, h + 2); k.fillStyle = "#28a0a8"; k.fillRect(x, y - h, 2, Math.max(2, h * .55)); k.fillStyle = "#ffffff"; k.fillRect(x, y - h - 1, 2, i < 10 ? 5 : 2); if (i < 8 && (i + J.t) % 6 < 3) k.fillRect(x - 3, y - h * .5, 3, 2); }
  }
}
class MutanteAreia extends Chefao {
  constructor(x, y) { super(x, y, "muta", { caiu: P("O MUTANTE DORMIU! A SAÍDA É NO FIM DA PRAIA!", "THE MUTANT IS ASLEEP! THE EXIT IS DOWN THE BEACH!") }); this.semCauda = true; this.lascas = AREIA; this.avisoCorre = P("ELE VAI CORRER! SUBA NO BARCO OU NA PEDRA!", "HE IS GOING TO CHARGE! CLIMB THE BOAT OR THE ROCK!"); }
  molhada() { return J.mare && J.mare.molha > 0; }
  acorda() { this.escondido = false; this.x = lim(J.jog.x + 190, J.trava[0] + 200, J.trava[1] - 110); this.dir = -1; this.sob = true; espera_(this, "entra"); Som.fx("areia"); }
  partes() { return this.sob ? [] : super.partes(); }
  levar(t, f, d) { return this.sob ? false : super.levar(t, f, d); }
  jato(n, f) { jorra(this.x, this.y - 4, n, f, AREIA, { tam: 3, vida: 46 }); Som.fx("areia", .2); }
  aoRugir() { for (let i = 0; i < 2 + this.furia; i++) J.novo(new Gosma(this.x + this.dir * 70, this.y - 110, sorte(-3, 3), -5 - Math.random() * 1.6)); }
  e_entra() { J.cena = true; J.foco = { x: this.x, y: this.y - 60 }; this.vx = 0; if (this.sob) { if (this.t % 12 === 0) { this.jato(7, 2); J.trem(3); } if (this.t > 84) { this.sob = false; this.vy = -6.4; this.chao = false; this.jato(40, 5); Som.fx("muta"); J.trem(11); Ctl.vibra(200); } return; } this.grav(); if (this.chao) { this.urro = (this.urro || 0) + 1; if (this.urro === 1) { J.trem(8); this.jato(20, 4); } if (this.urro === 18) Som.fx("muta"); if (this.urro > 90) { J.cena = false; J.foco = null; espera_(this, "anda"); J.aviso(P("QUANDO ELE CAVAR, FUJA DO MONTINHO DE AREIA!", "WHEN HE DIGS, RUN FROM THE SAND BUMP!")); } } }
  q_entra() { return !this.chao ? 15 : this.urro > 16 && this.urro < 78 ? 9 : 8; }
  escolhe(a) { return ["cava", "cospe", "pisa", "cava", "cisca"][this.seq % 5]; }
  e_cava(dx, a, v) { this.vx = 0; this.grav(); if (this.t === 2) Som.fx("muta2"); if (this.t % 6 === 0) this.jato(6, 3); if (this.t === 26 && this.molhada()) { espera_(this, "tonta"); J.trem(6); J.aviso(P("A AREIA MOLHADA ENDURECEU! ATIRE AGORA!", "THE WET SAND IS TOO HARD! SHOOT NOW!")); return; } if (this.t > 46 / v) { this.sob = true; this.jato(24, 4); espera_(this, "fundo"); } }
  e_fundo(dx, a, v) { this.vx = 0; this.vy = 0; if (this.molhada()) return this.expulsa(); const m = (2.1 + this.furia * .5) * v; this.encara(dx); this.x += Math.sign(dx) * Math.min(m, a); if (this.t % 5 === 0) J.fx(14, this.x - this.dir * 14, this.y - 3); if (this.t % 20 === 0) { Som.fx("areia", .3); J.trem(2); } if ((a < 12 && this.t > 56) || this.t > 180) espera_(this, "sobe"); }
  e_sobe(dx, a, v, j) { this.vx = 0; if (this.t % 4 === 0) this.jato(6, 3.2); if (this.t > 34 / v) { this.sob = false; this.dir = Math.sign(dx) || this.dir; this.vy = -6.6; this.chao = false; espera_(this, "salta"); this.jato(40, 5); Som.fx("muta"); J.trem(9); } }
  e_salta(dx, a, v, j) { this.vx = 0; this.grav(); if (this.t < 24 && a < 44 + j.mw && j.y > this.y - 130) j.ferir(13, this.x, true); if (this.chao && this.t > 6) { espera_(this, "volta"); J.trem(8); Som.fx("passo"); if (this.furia) for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 40, this.y, d, { dano: 8, v: 2.6 * v })); } }
  expulsa() { this.sob = false; this.vy = -5; this.chao = false; this.jato(30, 4); Som.fx("muta2"); J.trem(8); espera_(this, "tonta"); J.aviso(P("A ONDA EXPULSOU ELE DO BURACO! ATIRE!", "THE WAVE PUSHED HIM OUT OF THE HOLE! SHOOT!")); }
  e_cospe(dx, a, v, j) { this.vx = 0; this.dir = this.t < 8 ? Math.sign(dx) || this.dir : this.dir; this.grav(); if (this.t === 6) Som.fx("muta2"); for (let i = 0; i <= this.furia; i++) if (this.t === 28 + i * 16) { const px = this.x + this.dir * 92, py = this.y - 84, t = 52, alvo = j.x + (i ? sorte(-50, 50) : j.vx * 10); J.novo(new Gosma(px, py, lim((alvo - px) / t, -5, 5), -.085 * t + 84 / t)); Som.fx("cospe"); } if (this.t > 58 + this.furia * 16) espera_(this, "volta"); }
  aoPisar() { const j = J.jog; this.jato(18, 3.4); if (Math.abs(j.x - this.x - this.dir * 84) < 52 && j.y > this.y - 80) j.ferir(12, this.x, true); }
  bateu() { J.aviso(P("BATEU DE CARA NA PEDRA! ATIRE AGORA!", "FACE FIRST INTO THE ROCK! SHOOT NOW!")); }
  q_cava() { return this.t % 12 < 6 ? 10 : 13; } q_salta() { return this.vy < 1 ? 15 : 10; } q_cospe() { return this.t < 24 ? 10 : (this.t - 24) % 16 < 9 ? 11 : 12; }
  desenhar(c) {
    if (!this.sob) return super.desenhar(c); const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), s = this.est === "sobe", h = s ? 13 + (J.t & 3) : 9 + Math.round(Math.sin(J.t * .4) * 1.5); if (this.est === "entra" && this.t < 20) return;
    for (let i = -26; i <= 26; i += 2) { const a = Math.round(h * Math.cos(i / 26 * 1.45) + ruido1(i + (J.t >> 2)) * 2); k.fillStyle = "#74501c"; k.fillRect(x + i - 1, y - a - 1, 4, a + 3); k.fillStyle = i < 0 ? "#ffd884" : "#c89448"; k.fillRect(x + i, y - a, 2, a + 2); k.fillStyle = "#fff0b8"; k.fillRect(x + i, y - a, 2, 1); } if (s && J.t & 4) txt("!", x, y - 30, "verm", 1, "c");
  }
}
Object.assign(CRIAR, { siri: e => new Siri(e.X, e.Y), viatura: e => new Viatura(e.X, e.Y), gsol: e => new GuardaSol(e.X, e.Y), coco: e => new Coco(e.X, e.Y, e), elasma: e => new Elasma(e.X, e.Y, e), mare: e => new Mare(e.X, e.Y, e) });
Object.assign(CONSTRUIR, {
  // quiosque e viatura > Estiracossauro nos quiosques > duna do Elasmossauro > manada > canal nas costas do Braquiossauro > Deinoqueiro e Irritator > píer > luta na areia
  praia() {
    const W = 308, H = 52, F = 38, D = F - 3, m = new Mapa(W, H, "praia"), A = window.ARTE.spr; m.ini = [4, F]; m.fim = [303, F]; m.cor = ["#0c5a74", "#28a0a8", "#d8fff4"]; m.cacos = ["#ffd884", "#b4803c", "#ffffff", "#74401c"]; m.olho = .68; m.quebra = "pedra"; m.mar = true;
    m.metas = [[34, F], [62, F - 2], [90, F - 1], [120, F], [150, F], [186, F], [235, F], [302, F, "arena"]];
    m.terreno([[0, F], [58, F], [64, D], [86, D], [92, F], [122, F]]).terreno([[122, F + 5], [146, F + 5]]).terreno([[146, F], [188, F]]).terreno([[188, F + 6], [232, F + 6]]).terreno([[232, F], [W, F]]); m.agua(122, 145, F + 1).agua(188, 231, F + 1);
    const o_ = (q, x, y, o) => m.obj(q, x, y == null ? F : y, o), pd = (q, x, y, o) => m.obj(q, x, y == null ? F : y, Object.assign({ f: "pedra" }, o || {})), jd = (q, x, y, o) => m.obj(q, x, y == null ? F : y, Object.assign({ f: "jardim" }, o || {})), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada");
    const quiosque = (x, y) => { y = y || F; o_(1, x, y); nada(x, y - 6, 6); }, torre = (x, y) => { y = y || F; o_(3, x, y); nada(x, y - 4, 5); nada(x, y - 6, 5); }, barco = (x, y) => { y = y || F; o_(5, x, y); nada(x, y - 3, 6); }, pedra = (x, y) => { y = y || F; o_(6, x, y); nada(x, y - 3, 5); }, palma = (x, y) => o_(7, x, y || F), pranchas = (x, y) => o_(4, x, y || F), pier = (x, y, n) => m.plat(x, y, n, "pedra");
    // 1. calçadão, quiosque e a viatura atolada
    palma(2); quiosque(9); pranchas(18.5); solido(m, 22, F - 2, 7, 2); solido(m, 23, F - 3, 4, 1); palma(33); jd(6, 30.4); torre(37.5); pd(5, 34);
    // 2. o Estiracossauro e os quiosques
    palma(48); jd(6, 53);
    // 3. a duna do Elasmossauro
    palma(66, D); pd(5, 70, D); jd(6, 85, D); palma(84, D); pier(73, D - 3, 7);
    // 4. a manada bebendo e o canal
    palma(94.5); jd(6, 101); barco(116); pranchas(107); m.fosso(122, 145, F + 2);
    // 5. do outro lado: Irritator, pedras e o Deinoqueiro
    palma(149); torre(154); pedra(164.5); jd(6, 169); palma(171); palma(184); pranchas(158.6); pd(5, 180);
    // 6. píer: tábua boa, tábua podre
    pier(189, F, 6); pier(198, F - 2, 5); pier(209, F - 3, 6); pier(218, F - 1, 4); pier(225, F, 7); barco(203.4, F + 3); barco(222, F + 4);
    // 7. a areia da luta
    palma(236); barco(248); torre(268); pedra(281); palma(239.5); palma(289); torre(294); pranchas(297); jd(6, 299); palma(305);
    m.ent("siri", 17, F).ent("siri", 20, F).ent("siri", 30, F).ent("siri", 32, F).ent("siri", 96, F).ent("siri", 118, F).ent("siri", 157, F).ent("siri", 237, F).ent("siri", 296, F).ent("coco", 33, F, { premio: 9 }).ent("coco", 48, F, {}).ent("coco", 94.5, F, { premio: 11 }).ent("coco", 171, F, {}).ent("coco", 149, F, { premio: 9 })
      .ent("gsol", 13.5, F).ent("item", 9, F - 6, { q: 11 }).ent("viatura", 25.4, F).ent("compyx", 15.5, F, { cor: "compyg" }).ent("compyx", 31, F, { cor: "compyg" }).ent("item", 25, F - 6, { q: 17 }).ent("raptor", 42, F, { cor: "raptorp", fraco: 1, dir: -1, casa: 11 }).ent("pterab", 37.5, F - 6, { sobe: 34 }).ent("item", 38, F - 4, { q: 0 })
      .ent("barraca", 45, F, { f: "praia", q: 1, premio: [0, 9] }).ent("estirap", 51, F, { raio: 4 }).ent("barraca", 57, F, { f: "praia", q: 1, premio: [17, 1] }).ent("posto", 60, F - 1)
      .ent("elasma", 78, D, { raio: 3 }).ent("pterinhov", 66, D - 8).ent("pterinhov", 84, D - 8).ent("pterinhov", 85, D - 8).ent("item", 76, D - 6, { q: 7 }).ent("item", 70, D, { q: 1 }).ent("compyx", 87, D + 1, { cor: "compyg" })
      .ent("posto", 93, F).ent("calmo", 100, F, { n: "lambeo", x0: 97, x1: 104 }).ent("calmo", 110, F, { n: "lambeo", x0: 107, x1: 113, dir: -1 }).ent("aviso", 95, F, { raio: 30, txt: P("ESSES SÃO MANSOS. DÁ PARA SUBIR NAS COSTAS DELES!", "THESE ARE GENTLE. YOU CAN CLIMB ON THEIR BACKS!") }).ent("item", 100, F - 9, { q: 16 }).ent("item", 110, F - 7, { q: 17 }).ent("item", 116, F - 3, { q: 0 })
      .ent("posto", 119, F).ent("aviso", 119.6, F, { raio: 36, txt: P("O GIGANTE PRETO É SUA BALSA: PULE NAS COSTAS DELE!", "THE BLACK GIANT IS YOUR FERRY: JUMP ON ITS BACK!") });
    for (const f of [0, .5]) m.ent("colosso", 124, F + 4.6, { n: "braquip", x0: 108, x1: 160, v: 1, fase: f, voz: "braqui", q: 4 });
    m.ent("pterinhov", 134, F - 9).ent("item", 134, F - 8, { q: 11 }).ent("posto", 148, F).ent("raptor", 157, F, { cor: "raptorp", fraco: 1, dir: -1, casa: 9 }).ent("item", 154, F - 6, { q: 4 }).ent("item", 154, F - 4, { q: 0 }).ent("fera", 164, F, { n: "irrit", raio: 3, visao: 9, fraco: 1 }).ent("item", 164.5, F - 3, { q: 7 })
      .ent("calmo", 177, F, { n: "deino", x0: 174, x1: 180, v: .35, dir: -1 }).ent("aviso", 171, F, { raio: 34, txt: P("O DEINOQUEIRO SÓ TEM BRAÇO COMPRIDO E CARA DE MAU!", "THE DEINOCHEIRUS ONLY HAS LONG ARMS AND A MEAN FACE!") }).ent("item", 176, F - 10, { q: 16 }).ent("item", 180.5, F, { q: 1 }).ent("compyx", 183, F, { cor: "compyg" }).ent("posto", 187, F)
      .ent("quebra", 196.4, F - 1, { w: 2 }).ent("quebra", 205.6, F - 2, { w: 3 }).ent("quebra", 216, F - 2, { w: 2 }).ent("quebra", 223.4, F, { w: 2 }).ent("pterab", 211, F - 11, { sobe: 20 }).ent("pterinhov", 199, F - 8).ent("pterinhov", 219, F - 8).ent("compyx", 212, F - 3, { cor: "compyg" }).ent("item", 211, F - 3, { q: 17 }).ent("item", 205.6, F - 6, { q: 11 }).ent("item", 228, F, { q: 0 }).ent("raptor", 229.5, F, { cor: "raptorp", fraco: 1, dir: -1, casa: 7 })
      .ent("posto", 234, F).ent("item", 236, F, { q: 7 }).ent("arena", 240, F, { x0: 240, x1: 290, aberta: 1, musica: "chefe4", chefe: (x, y) => new MutanteAreia(x, y) }).ent("mare", 265, F, { x0: 240, x1: 290 }).ent("gsol", 259, F).ent("item", 248, F - 3, { q: 0 }).ent("item", 281, F - 3, { q: 1 }).ent("item", 268, F - 6, { q: 7 }).ent("saida");
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};