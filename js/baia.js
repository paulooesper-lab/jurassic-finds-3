// Fase 6: Baía de Guanabara, por baixo da água, do Rio até a estação das barcas de Niterói
// naufrágio > pilares da ponte > corrente com a carona da Mawsonia > mar aberto com a Archelon e o Cronossauro atrás > pilares do cais (chefe) > estação
"use strict";
PLAT_Q.baia = 7; SOBRA.baia = 2;
const CONCRETO = ["#5a5648", "#8a8674", "#b8b49c", "#3a4a2c", "#e0dcc4"];

// ------------------------------------------------------------------ enfeites vivos
class Botos { // boto-cinza da Baía: um grupinho passa ao fundo de vez em quando. Ninguém mexe com eles
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, n: (o && o.n) || 3, fundao: true, sempre: true, dir: 1, fora: true, esp: (o && o.esp) || 200, l: [] }); }
  passo() { this.t++; if (this.fora) { if (this.t > this.esp) { this.fora = false; this.t = 0; this.esp = 700; this.dir = Math.random() < .5 ? -1 : 1; this.px = this.dir > 0 ? -90 : V.W + 90; this.py = sorte(56, 120); this.l = Array.from({ length: this.n }, (_, i) => [i * -46, (i % 2) * 20 + i * 5, Math.random() * 40]); if (Math.random() < .7) Som.fx("bolha", .3); } return; } this.px += this.dir * 1.5; if (this.dir > 0 ? this.px > V.W + 60 + this.n * 50 : this.px < -60 - this.n * 50) { this.fora = true; this.t = 0; } }
  desenhar(c) { if (this.fora) return; const s = Mar.sup - c.y; for (const [dx, dy, f] of this.l) { const y = Math.max(s + 26, this.py + dy + Math.sin((this.t + f) * .04) * 10); sprAgua("cardume", 12 + ((this.t + f) >> 3 & 1), this.px + dx * this.dir, y, this.dir < 0, 4); } }
}
class VultoK { // a sombra do Cronossauro passando lá no fundo, antes de ele aparecer de verdade
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, est: 0, r: (o.raio || 6) * T, dir: o.dir || 1, txt: o.txt, esc: o.esc || .7, fundao: true, sempre: true }); }
  passo() { const j = J.jog; if (this.est === 0) { if (Math.abs(j.x - this.x) < this.r && j.est !== "morto") { this.est = 1; this.t = 0; this.px = this.dir > 0 ? -200 : V.W + 200; if (this.txt) J.aviso(this.txt); Som.fx("krono", .4); } return; } this.t++; this.px += this.dir * 1.35; if (this.t % 26 === 0 && this.t < 220) J.trem(2); if (this.t > (V.W + 420) / 1.35) this.morto = true; }
  desenhar(c) { if (this.est !== 1) return; const y = Math.max(Mar.sup - c.y + 90, 130) + Math.sin(this.t * .02) * 12; V.tinta = "#052a2c"; spr("krono", (this.t >> 4) & 3, this.px, y + 40, this.dir < 0, { esc: this.esc, alfa: .62 }); V.tinta = null; }
}
class Medusa { // água-viva: sobe e desce devagar; encostar dá um choquinho
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, r: ((o && o.raio) || 3) * T, t: Math.random() * 300 | 0, mw: 9, alt: 26, inimigo: true, acum: 0, dorme: 0 }); }
  get fora() { return this.dorme > 0; }
  partes() { return [[this.x, this.y, 13, 30]]; }
  levar() { if (this.dorme > 0) return false; this.dorme = 1; J.pontos++; for (let i = 0; i < 8; i++) Mar.bolha(this.x + sorte(-10, 10), this.y - 14 + sorte(-8, 8)); return true; }
  passo() { this.t++; if (this.dorme > 0) { this.y += .3; if (++this.dorme > 110) this.morto = true; return; } this.y = this.y0 + Math.sin(this.t * .017) * this.r; this.x += Math.sin(this.t * .009) * .16; const j = J.jog; if (Math.abs(j.x - this.x) < 8 + j.mw && Math.abs(j.y - 8 - this.y + 13) < 20 && !j.carona) j.ferir(6, this.x); }
  desenhar(c) { const p = Math.sin(this.t * .1); spr("cardume", 15, this.x - c.x, this.y - c.y, false, { esc: 1.15 + p * .08, giro: Math.sin(this.t * .03) * .16, alfa: this.dorme ? Math.max(0, .8 - this.dorme / 130) : .92 }); if (!this.dorme && !V.tinta && p > .6) halo(this.x - c.x, this.y - c.y - 16, 16, "#ff9ace"); }
}

// ------------------------------------------------------------------ Dunkleosteus bem grande: patrulha, abre a boca, arranca reto. Se der de cara na pedra, fica tonto
class DunkB extends Bicho {
  constructor(x, y, o) { super(x, y, 62, 44, 6); this.x0 = o.x0 * T; this.x1 = o.x1 * T; this.y0 = y; this.semZ = false; this.grande = true; this.largo = true; this.dir = o.dir || -1; this.fraco = o.fraco; }
  partes() { return [[this.x, this.y + 6, 74, 64], [this.x + this.dir * 84, this.y, 28, 52]]; }
  cai() { nadarPara(this, 0, .35); if (this.dorme % 50 === 25) J.zzz(this.x, this.y - 54); this.est = "ronda"; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, dy = j.y - 8 - (this.y - 22), v = DIFI[J.dif].vel, a = Math.abs(dx);
    if (this.dorme > 0) { this.dorme--; return this.cai(); } if (this.tonto > 0) { this.tonto--; return this.cai(); }
    if (this.est === "bote") {
      this.vx *= .99; const antes = this.x; nadarPara(this, this.vx, this.vy); this.an += .25; if (Math.abs(j.x - this.x - this.dir * 80) < 36 && Math.abs(j.y - 8 - (this.y - 20)) < 36 && j.ferir(16, this.x, true)) { Som.fx("morde"); return espera_(this, "volta"); }
      if (Math.abs(this.x - antes) < .4 && this.t > 3 || J.mapa.cheio(this.x + this.dir * 104, this.y - 22)) { this.tonto = 190; J.trem(9); Som.fx("pedra"); jorra(this.x + this.dir * 100, this.y - 26, 16, 2.4, CONCRETO, { tam: 3, vida: 50, g: .05 }); if (!this.disse) { this.disse = 1; J.aviso(P("DEU DE CARA NA PEDRA! ATIRE OU FUJA!", "IT HIT THE ROCK! SHOOT OR SWIM AWAY!")); } return; } if (this.t > 46) espera_(this, "volta"); return;
    }
    if (this.est === "mira") { this.encara(dx); nadarPara(this, 0, lim(dy * .03, -.9, .9)); if (this.t % 5 === 0) Mar.bolha(this.x + this.dir * 96, this.y - 14); if (this.t > (this.fraco ? 50 : 42) / v) { espera_(this, "bote"); this.vx = this.dir * (this.fraco ? 4.4 : 5) * v; this.vy = lim(dy / 60, -.8, .8); Som.fx("dunkle", 1); } return; }
    if (this.est === "volta") { nadarPara(this, this.dir * (this.t < 40 ? 1.4 : .5), lim((this.y0 - this.y) * .03, -1, 1)); this.an += .08; if (this.t > 130 / v) espera_(this, "ronda"); return; }
    if (this.x < this.x0 ? this.dir < 0 : this.x > this.x1 && this.dir > 0) this.meiaVolta(); if (nadarPara(this, this.dir * .75, lim((this.y0 - this.y) * .03, -.8, .8))) this.meiaVolta(); this.an += .05;
    if (this.t > 60 && a < 230 && a > 40 && Math.abs(dy) < 90 && !j.carona && j.est !== "morto" && Math.sign(dx) === this.dir) { espera_(this, "mira"); Som.fx("bolha"); }
  }
  desenhar(c) { const q = this.dorme > 0 || this.tonto > 0 ? 7 : this.est === "bote" ? 5 : this.est === "mira" ? 4 : this.est === "volta" && this.t < 24 ? 6 : Math.floor(this.an * 2) & 3; this.ponto("dunkleb", q, { x: c.x + (this.est === "mira" && J.t & 2 ? 1 : 0), y: c.y - 14 + (this.fora ? 0 : Math.sin(this.t * .05) * 2) }); if (this.tonto > 0) for (const a of [0, 2, 4]) spr("fx", 5, this.x - c.x + this.dir * 70 + Math.cos(J.t * .08 + a) * 26, this.y - c.y - 58 + Math.sin(J.t * .08 + a) * 6, false, { esc: .5 }); }
}
class ElasmoB extends Elasmo { ponto(n, q, c, e, o) { super.ponto("elasmob", q, c, e, o); } }

// ------------------------------------------------------------------ caronas: Archelon turquesa (você dirige) e Mawsonia (ela conhece o caminho e é a mais rápida)
class CaronaB extends Archelon {
  constructor(x, y, o) { super(x, y, o); Object.assign(this, { pele: o.pele, sela: o.sela || 25, vel: o.v || 2.3, oi: o.txt }); }
  passo() { const e = this.est, j = J.jog; if (this.rota.length) this.t0 = 0; super.passo(); if (e === "espera" && this.est === "leva") { if (this.oi) J.aviso(this.oi); if (this.pele === "mawso") Som.fx("mawso"); } if (this.est === "leva" && !this.livre && this.vel > 2.3 && this.v > 2.2) { const p = this.rota[this.k]; if (p) { const dx = p[0] - this.x, dy = p[1] - this.y, L = Math.hypot(dx, dy), k = Math.min(L, this.vel - this.v); if (L > 1) { this.x += dx / L * k; this.y += dy / L * k; } } } if (this.est === "leva") { j.x = this.x + this.dir * 4; j.y = this.y - this.sela; } }
  desenhar(c) { let q; if (this.pele === "mawso") q = this.est === "espera" ? (this.t % 260 > 200 ? 5 : 4) : this.est === "leva" ? 6 + (Math.floor(this.an * 2.4) & 1) : Math.floor(this.an * 1.3) & 3; else q = this.est === "espera" ? (this.t % 260 > 190 ? 5 : 4) : Math.floor(this.an * 1.3) & 3; spr(this.pele, q, this.x - c.x, this.y - c.y + (this.pele === "mawso" ? 22 : 8) + Math.sin(this.t * .06) * 2, this.dir < 0); if (this.est === "espera" && !J.jog.carona && J.t & 16) J.seta(Math.round(this.x - c.x), Math.round(this.y - c.y - 74), true); }
}
class Cacador { // Dunkleosteus que persegue a carona da Mawsonia e dá de cara na pedra no final
  constructor(x, y, o) { Object.assign(this, { x: -9999, y, t: 0, an: 0, est: "espera", fim: o.fim * T, sempre: true, largo: true, dir: 1 }); }
  passo() {
    const j = J.jog, c = j.carona; this.t++; this.an += .2; if (this.est === "espera") { if (c && c.pele === "mawso" && c.t > 40) { this.est = "caca"; this.t = 0; this.d = 330; this.y = j.y + 30; Som.fx("dunkle"); J.aviso(P("ELE ESTÁ ATRÁS DE VOCÊS! SEGURE FIRME!", "IT IS RIGHT BEHIND YOU! HOLD ON!")); } return; }
    if (this.est === "caca") { if (!c && j.x < this.fim - 60) { this.est = "espera"; this.x = -9999; return; } const alvo = this.t % 170 > 110 ? 118 : 190; this.d = aprox(this.d, alvo, this.t < 80 ? 1.9 : 1.1); this.x = j.x - this.d; this.y += lim((j.y + 34 - this.y) * .06, -2.2, 2.2); if (this.t % 170 === 128) { Som.fx("morde"); J.trem(4); } if (this.t % 6 === 0) Mar.bolha(this.x + 100, this.y - 20); if (this.x > this.fim - 118) { this.est = "bateu"; this.t = 0; this.x = this.fim - 118; J.trem(12); Som.fx("pedra"); Som.fx("quebra"); Som.fx("dunkle"); jorra(this.x + 100, this.y - 30, 26, 3, CONCRETO, { tam: 3, vida: 60, g: .05 }); J.aviso(P("ELE FICOU PRESO NA PEDRA! VALEU, MAWSONIA!", "IT GOT STUCK IN THE ROCK! THANKS, MAWSONIA!")); } return; }
    if (this.y < this.y1) this.y += .2; if (this.t === 1) this.y1 = this.y + 30; if (this.t % 60 === 30) J.zzz(this.x + 40, this.y - 60);
  }
  desenhar(c) { if (this.x < -9000) return; spr("dunkleb", this.est === "bateu" ? 7 : this.t % 170 > 112 && this.t % 170 < 134 ? 5 : this.t % 170 > 96 && this.t % 170 < 134 ? 4 : Math.floor(this.an) & 3, this.x - c.x, this.y - c.y + 14, false); }
}

// ------------------------------------------------------------------ Cronossauro: primeiro persegue no mar aberto, depois é o chefe nos pilares do cais
class KronoZ extends Mosa {
  desenhar(c) {
    if (this.est === "ronda" && !this.foge) { const k = (this.t % 260) / 260, x = -180 + k * (V.W + 360); V.tinta = "#052a2c"; spr("krono", (this.t >> 4) & 3, x, 150 + Math.sin(this.t * .02) * 14, false, { esc: .55, alfa: .6 }); V.tinta = null; return; }
    if (this.est === "mira" && J.t & 8) alertaKrono(this.dir, this.y - 14 - c.y); if (this.est !== "bote") return;
    const q = this.foge ? 7 : this.fechou ? (this.t - this.fechou < 16 ? 6 : Math.floor(this.an) & 3) : 5; spr("krono", q, this.x - c.x, this.y - c.y + 40, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null);
  }
}
function alertaKrono(d, y) { const x = d > 0 ? 14 : V.W - 14, k = V.c; y = Math.round(y); txt("!", x, y - 4, "verm", 1, "c"); k.fillStyle = "#ff5734"; for (let i = 0; i < 6; i++) k.fillRect(x + d * (14 - i) - (d > 0 ? 0 : 1), y + 3 - i, 1, i * 2 + 1); }
class Redemoinho { // nasce da cauda: puxa para o meio. Um impulso (C) escapa
  constructor(x, y, vx) { Object.assign(this, { x, y, vx, t: 0, proj: true }); Som.fx("splash", .6); }
  passo() { this.t++; const j = J.jog, dx = this.x - j.x, dy = this.y - (j.y - 8), L = Math.hypot(dx, dy) || 1; this.x += this.vx; this.y += lim(-dy * .004, -.5, .5); if (this.t > 250 || (J.trava && (this.x < J.trava[0] - 40 || this.x > J.trava[1] + 40))) this.morto = true; if (L < 96 && j.est !== "morto" && j.imp < 12) { const f = 1.5 * (1 - L / 130); nadarPara(j, dx / L * f, dy / L * f); } if (L < 20) j.ferir(9, this.x); if (this.t % 6 === 0) Mar.bolha(this.x + sorte(-26, 26), this.y + sorte(-30, 30)); if (this.t % 50 === 1) Som.fx("nada", .4); }
  desenhar(c) { const k = V.c, X = this.x - c.x, Y = this.y - c.y, n = Math.min(1, this.t / 20) * (this.t > 225 ? (250 - this.t) / 25 : 1); if (V.tinta) return; for (let i = 0; i < 64; i++) { const f = i / 64, a = f * 15 + this.t * .24, r = 5 + f * 40 * n, x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r * .82; k.fillStyle = i % 5 === 0 ? "#ffffff" : i % 2 ? "#8ef0d8" : "#2c9a8c"; k.globalAlpha = .9 - f * .5; k.fillRect(Math.round(x), Math.round(y), 3 - (f * 2 | 0), 2); } k.globalAlpha = 1; }
}
class Escombro { // pedaço do cais que se solta e afunda devagar
  constructor(x, y) { Object.assign(this, { x, y, t: 0, vy: .4, g: Math.random() * 6, proj: true }); }
  passo() { this.t++; this.vy = Math.min(1.9, this.vy + .03); this.y += this.vy; const j = J.jog; if (this.t % 9 === 0) Mar.bolha(this.x, this.y - 14); if (Math.abs(j.x - this.x) < 12 + j.mw && Math.abs(j.y - 8 - this.y + 12) < 20 && j.ferir(8, this.x)) this.morto = true; if (J.mapa.cheio(this.x, this.y + 4) || this.t > 500) { this.morto = true; jorra(this.x, this.y, 8, 1.5, CONCRETO, { tam: 2, g: .04 }); } }
  desenhar(c) { spr("fx", 16, this.x - c.x, this.y - c.y, false, { giro: this.g + this.t * .03, esc: 1 }); }
}
class Afunda extends Item { // dardos que caem da barca e afundam devagar, para ninguém ficar sem munição na luta
  constructor(x, y, q) { super(x, y, q, {}); this.vq = .7; this.sempre = true; }
  passo() { super.passo(); if (!J.mapa.cheio(this.x, this.y + 4)) this.y += this.vq; if (this.t % 14 === 0) Mar.bolha(this.x, this.y - 14); }
}
class Krono {
  constructor(x, y) { const d = J.dif; Object.assign(this, { x: x + 220, y, vx: 0, vy: 0, t: 0, an: 0, dir: -1, est: "espera", chefe: true, sempre: true, largo: true, grande: true, pisca: 0, dorme: 0, seq: 0, seg: 0, alto: 0, mw: 100, alt: 60, nome: P("CRONOSSAURO", "KRONOSAURUS"), caiu: P("ELE DORMIU! NADE ATÉ A ESTAÇÃO DAS BARCAS!", "IT IS ASLEEP! SWIM TO THE FERRY STATION!"), vidaMax: [22, 32, 38][d] }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || this.est === "espera"; } get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; }
  vai(e) { this.est = e; this.t = 0; }
  acorda() { this.x = J.trava[1] + 190; this.y = 27 * T; this.dir = -1; this.vai("entra"); Som.fx("krono"); }
  partes() { return this.est === "some" ? [] : [[this.x, this.y + 28, 104, 58], [this.x + this.dir * 128, this.y + 24, 40, 62]]; }
  levar(t, f) {
    if (/espera|entra|some/.test(this.est) || this.vd <= 0) return false; if (/flash|rede/.test(t)) { this.pisca = 8; this.vai("tonta"); return true; } const fraco = this.est === "tonta" || this.est === "volta"; this.vd -= Math.min(f, 3) * (fraco ? 1.5 : .45); this.pisca = 7; if (t !== "dardo") Som.fx("acerto");
    if (this.vd <= 0) { this.vd = 0; this.vai("dorme"); this.dorme = 1e9; J.solto = true; J.dormiram++; Som.fx("krono"); J.cena = false; J.foco = null; J.chefeCaiu(); } return true;
  }
  anda(tx, ty, v) { this.vx = aprox(this.vx, lim((tx - this.x) * .02, -v, v), .08); this.vy = aprox(this.vy, lim((ty - this.y) * .03, -1.5, 1.5), .08); this.x += this.vx; this.y += this.vy; this.an += .05 + Math.abs(this.vx) * .03; }
  morde(d) { const j = J.jog; if (Math.abs(j.x - (this.x + this.dir * 128)) < 44 && Math.abs(j.y - 8 - this.y) < 36) return j.ferir(d, this.x, true); if (this.est === "bote" && Math.abs(j.x - this.x) < 100 && Math.abs(j.y - 8 - this.y) < 26) return j.ferir(Math.round(d * .6), this.x, true); return false; }
  bate(x) { J.trem(14); Som.fx("pedra"); Som.fx("quebra"); Ctl.vibra(160); jorra(x, this.y, 28, 3, CONCRETO, { tam: 3, vida: 70, g: .05 }); const j = J.jog; for (let i = 0; i < 2 + this.furia; i++) J.novo(new Escombro(lim(j.x + sorte(-120, 120), J.trava[0] + 90, J.trava[1] - 90), 12 * T - i * 40)); if (!this.disse) { this.disse = 1; J.aviso(P("BATEU NO PILAR! ATIRE AGORA!", "IT HIT THE PILLAR! SHOOT NOW!")); } }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, t = this.t, e = this.est, v = DIFI[J.dif].vel * (1 + this.furia * .08), dx = j.x - this.x, A = J.trava, S = Mar.sup + 5 * T;
    if (e !== "espera" && this.vd > 0 && A && J.t % 420 === 0 && j.muni[0] < 12 && !J.ents.some(q => q instanceof Afunda)) J.novo(new Afunda(lim(j.x + sorte(-90, 90), A[0] + 110, A[1] - 110), 13 * T, 0)); if (e === "espera") return; if (e === "dorme") { if (!J.mapa.cheio(this.x, this.y + 36)) this.y += .45; if (t % 60 === 30) J.zzz(this.x + this.dir * 100, this.y - 40); return; } if (!A) return;
    this.alto = j.y < S + 20 ? this.alto + 1 : 0; const cx = (A[0] + A[1]) / 2, y0 = lim(j.y - 6, S + 50, 36 * T), L = [A[0] + 200, A[1] - 200];
    if (e === "entra") { J.cena = true; J.foco = { x: Math.max(this.x - 60, cx) }; this.an += .12; if (this.x > A[1] - 260) this.x -= 2.6; else { this.urro = (this.urro || 0) + 1; if (this.urro === 10) { Som.fx("krono"); J.trem(10); } if (this.urro > 80) { J.cena = false; J.foco = null; this.vai("ronda"); J.aviso(P("DESVIE DO BOTE: PARA CIMA OU PARA BAIXO!", "DODGE THE LUNGE: SWIM UP OR DOWN!")); } } return; }
    if (e === "ronda") {
      const lado = dx > 0 ? j.x - 236 : j.x + 236, tx = lim(lado, L[0], L[1]); this.anda(tx, y0, 1.7 * v); if (Math.abs(dx) > 40 || t > 50) this.dir = Math.sign(dx) || this.dir;
      if (Math.abs(dx) < 150 && Math.abs(j.y - 8 - this.y) < 44 && t > 34) { this.vai("bocada"); return; }
      if (t > (96 - this.furia * 16) / v) { this.seq++; if (this.alto > 110) this.vai("baixo"); else { const n = this.furia === 0 ? ["mira", "cauda"] : this.furia === 1 ? ["mira", "some", "cauda"] : ["mira", "some", "baixo", "cauda"]; this.vai(n[this.seq % n.length]); } if (this.est === "mira") Som.fx("krono2"); if (this.est === "some") { this.lado = Math.random() < .5 ? -1 : 1; Som.fx("krono2"); } } return;
    }
    if (e === "bocada") { this.vx *= .9; this.vy *= .9; this.x += this.vx; this.y += this.vy; if (t === 26) { Som.fx("morde"); this.x += this.dir * 14; this.morde(13); } if (t > 44) this.vai("volta"); return; }
    if (e === "volta") { this.anda(this.x - this.dir * 40, this.y, .8); if (t > 46 / v) this.vai("ronda"); return; }
    if (e === "mira") { this.dir = Math.sign(dx) || this.dir; if (t < 34) this.y += lim((y0 - this.y) * .09, -2.6, 2.6); this.x -= this.dir * .5; if (t % 4 === 0) Mar.bolha(this.x + this.dir * 130, this.y - 6 + sorte(-10, 10)); if (t > 54 / v) { this.vai("bote"); this.pego = 0; this.vx = this.dir * 6.4 * v; Som.fx("krono"); } return; }
    if (e === "bote") {
      this.x += this.vx; this.an += .2; if (t % 3 === 0) Mar.bolha(this.x - this.dir * 60, this.y + sorte(-20, 20)); if (!this.pego && this.morde(17)) { this.pego = 1; Som.fx("morde"); }
      const X = this.dir > 0 ? A[1] - 4.5 * T : A[0] + 4.5 * T; if ((this.x + this.dir * 150 - X) * this.dir >= 0) { this.x = X - this.dir * 150; this.vx = 0; this.bate(X); if (this.furia && !this.seg && !this.pego) { this.seg = 1; this.vai("vira"); } else { this.seg = 0; this.vai("tonta"); } } return;
    }
    if (e === "vira") { if (t === 26) this.dir *= -1; if (t > 26 && t < 46) this.y += lim((y0 - this.y) * .09, -2.6, 2.6); if (t > 62 / v) { this.dir = Math.sign(dx) || this.dir; this.vai("bote"); this.pego = 0; this.vx = this.dir * 6.9 * v; Som.fx("krono"); } return; }
    if (e === "tonta") { this.y = Math.min(this.y + .12, 37 * T); if (t % 20 === 0) Mar.bolha(this.x + this.dir * 120, this.y - 10); if (t > [190, 160, 140][J.dif]) this.vai("ronda"); return; }
    if (e === "cauda") { this.vx *= .9; this.vy *= .9; if (t === 1) this.dir = Math.sign(dx) || this.dir; if (t === 30) { Som.fx("lanca"); const n = this.furia > 1 ? 2 : 1; for (let i = 0; i < n; i++) J.novo(new Redemoinho(this.x + this.dir * (60 + i * 40), lim(this.y + (n > 1 ? (i ? 70 : -70) : 0), S + 20, 36 * T), this.dir * 1.25 * v)); if (!this.disseR) { this.disseR = 1; J.aviso(P("REDEMOINHO! USE O IMPULSO PARA ESCAPAR!", "WHIRLPOOL! USE THE DASH TO ESCAPE!")); } } if (t > 62) this.vai("ronda"); return; }
    if (e === "some") { // some no escuro e volta reto, de um lado que ele avisa
      if (t < 70) { this.x += this.dir * -3.4; this.y += .8; this.an += .15; return; } if (t === 70) { this.dir = -this.lado; this.x = J.cam.x + V.W / 2 + this.lado * (V.W / 2 + 230); this.x = lim(this.x, A[0] - 260, A[1] + 260); } if (t < 128) this.y = lim(y0, S + 50, 36 * T); if (t % 3 === 0 && t > 96) Mar.bolha(this.lado > 0 ? J.cam.x + V.W - 8 : J.cam.x + 8, this.y + sorte(-20, 20)); if (t === 96) Som.fx("krono2"); if (t > 146) { this.vai("bote"); this.pego = 0; this.vx = this.dir * 6.6 * v; Som.fx("krono"); } return;
    }
    if (e === "baixo") { // sobe do fundo, na vertical, embaixo do jogador
      if (t < 46) { this.y += 3.2; this.vy = 0; return; } if (t === 46) { this.ax = j.x; Som.fx("krono2"); } if (t < 92) { this.ax = aprox(this.ax, j.x, 2.2); if (t % 3 === 0) Mar.bolha(this.ax + sorte(-24, 24), Math.min(J.cam.y + V.H, 38 * T) - 6); this.x = this.ax; this.y = J.mapa.h * T + 140; return; } if (t === 92) { this.y = Math.min(J.cam.y + V.H + 160, 48 * T); Som.fx("krono"); this.pego = 0; }
      if (t < 150) { this.y -= 7 * v; if (!this.pego && Math.abs(j.x - this.x) < 48 && j.y > this.y - 170 && j.y < this.y + 90 && j.ferir(17, this.x, true)) { this.pego = 1; Som.fx("morde"); } if (this.y < Mar.sup + 60) { this.y = Mar.sup + 60; if (!this.sup) { this.sup = 1; Som.fx("splash"); J.trem(8); for (let i = 0; i < 10; i++) J.fx(12, this.x + sorte(-60, 60), Mar.sup, { vy: -1.4, vida: 22 }); this.t = 150; } } return; }
      this.sup = 0; this.y += 1.4; if (t > 190) this.vai("tonta"); return;
    }
  }
  desenhar(c) {
    const e = this.est, t = this.t; if (e === "espera") return; let q = Math.floor(this.an * 1.4) & 3, gi = 0; if (e === "some") { if (t < 70) { V.tinta = "#052a2c"; spr("krono", q, this.x - c.x, this.y - c.y + 42, this.dir < 0, { alfa: Math.max(.15, 1 - t / 70) }); V.tinta = null; } else if (t > 80 && J.t & 8) alertaKrono(this.dir, this.y - c.y - 4); if (t < 70) return; if (t >= 70) { V.tinta = "#052a2c"; const k = (t - 70) / 76; spr("krono", (J.t >> 3) & 3, V.W / 2 + this.lado * (k * (V.W * .8) - V.W * .2), 160, this.lado < 0, { esc: .5, alfa: .55 }); V.tinta = null; } return; }
    if (e === "baixo") { if (t >= 46 && t < 92) { if (J.t & 8) { txt("!", Math.round(this.ax - c.x), V.H - 34, "verm", 1, "c"); } return; } gi = t >= 92 && t < 150 ? -1.45 * this.dir : 0; q = t >= 92 && t < 150 ? 5 : 8; }
    else if (this.vd <= 0) q = t < 30 ? 9 : 11; else if (e === "tonta") q = this.pisca ? 8 : 9; else if (e === "mira") q = t < 16 ? 4 : 5; else if (e === "bote") q = this.pego ? 6 : 5; else if (e === "bocada") q = t < 22 ? 4 : t < 28 ? 5 : 6; else if (e === "volta") q = 4; else if (e === "cauda") q = 7; else if (e === "vira") q = t < 20 ? 8 : t < 40 ? 7 : 5; else if (e === "entra" && this.urro) q = 10;
    const o = {}; if (gi) o.giro = gi; if (this.pisca & 1) o.tinta = "#fff"; spr("krono", q, this.x - c.x + (e === "mira" && J.t & 2 ? 1 : 0), this.y - c.y + 42 + (this.vd > 0 ? Math.sin(J.t * .05) * 2 : 0), this.dir < 0, o); if (e === "tonta") for (const a of [0, 2.1, 4.2]) spr("fx", 5, this.x - c.x + this.dir * 124 + Math.cos(J.t * .08 + a) * 34, this.y - c.y - 40 + Math.sin(J.t * .08 + a) * 8, false, { esc: .7 });
  }
}
class ArenaB { // debaixo d'água não tem chão nem comporta: basta passar da linha
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, sempre: true, o }); J.chefe = o.chefe(o.x1 * T, y); J.novo(J.chefe); }
  passo() { const j = J.jog; if (this.on || j.x < this.x0 + 110 || j.est === "morto") return; this.on = true; j.carona = null; J.trava = [this.x0, this.x1]; for (const e of J.ents) if (e.inimigo && e !== J.chefe && Math.abs(e.x - j.x) < 900) e.morto = true; J.chefe.acorda(); Som.musica(this.o.musica); J.musicaV = null; J.trem(6); }
  desenhar() {}
}
class Barca { // a barca que virou: balança na superfície, com a gente caindo dela
  constructor(x, y) { Object.assign(this, { x, y, t: 0, longe: true, largo: true, sempre: true }); }
  passo() { this.t++; if (this.t === 30) Som.fx("buzina", .5); if (this.t === 4) { Som.fx("splash"); J.jog.vy = 2.6; for (let i = 0; i < 14; i++) { Mar.bolha(J.jog.x + sorte(-24, 24), J.jog.y - 10 + sorte(-16, 26)); if (i < 6) J.fx(12, J.jog.x + sorte(-26, 26), Mar.sup, { vy: -1.2, vida: 20 }); } } if (this.t > 200) this.x -= .12; }
  desenhar(c) { spr("obj_barcas", 1, this.x - c.x, Mar.sup - c.y + 16 + Math.sin(this.t * .03) * 2, false, { giro: Math.sin(this.t * .021) * .05 - .07 }); }
}
class Boia { constructor(x, y) { Object.assign(this, { x, y, t: x % 90, longe: true }); } passo() { this.t++; if (this.t % 240 === 0 && Math.abs(J.jog.x - this.x) < 180) Som.fx("campainha", .15); } desenhar(c) { spr("obj_barcas", 4, this.x - c.x, Mar.sup - c.y + 10 + Math.sin(this.t * .05) * 2, false, { giro: Math.sin(this.t * .037) * .12 }); if (this.t % 60 < 22) halo(this.x - c.x, Mar.sup - c.y - 32, 14, "#ff5734"); } }

Object.assign(CRIAR, { botos: e => new Botos(e.X, e.Y, e), vultok: e => new VultoK(e.X, e.Y, e), medusa: e => new Medusa(e.X, e.Y, e), dunkb: e => new DunkB(e.X, e.Y, e), elasmob: e => new ElasmoB(e.X, e.Y, e), arche: e => new CaronaB(e.X, e.Y, Object.assign({ pele: "archelonb", sela: 25 }, e)), mawso: e => new CaronaB(e.X, e.Y, Object.assign({ pele: "mawso", sela: 40, v: 3.5 }, e)), cacador: e => new Cacador(e.X, e.Y, e), kronoz: e => new KronoZ(e.X, e.Y, e), arenab: e => new ArenaB(e.X, e.Y, e), barca: e => new Barca(e.X, e.Y), boia: e => new Boia(e.X, e.Y) });

Object.assign(CONSTRUIR, {
  baia() {
    const W = 372, H = 52, m = new Mapa(W, H, "baia"); m.nado = true; m.baia = true; m.nivel = 11; m.ini = [8, 14]; m.fim = [345, 12]; m.correntes = []; m.cacos = ["#5a5648", "#b8b49c"];
    m.metas = [[60, 34], [97, 20], [122, 36], [146, 26], [208, 32], [262, 30], [277, 13], [292, 20], [325, 13], [343, 13]];
    // 1. o naufrágio
    m.terreno([[0, 42], [18, 42], [24, 36], [44, 36], [51, 43], [78, 43]]);
    // 2. os pilares da ponte: um dá para passar por cima, outro só rente à superfície, e a ilha só por baixo
    m.terreno([[78, 43], [150, 43]]); const pilar = (x, base, n) => { for (let i = 0; i < n; i++) m.obj(2, x, base - i * 12.3); solido(m, x - 2, Math.round(base - n * 12.4), 4, Math.round(n * 12.4)); };
    pilar(90, 43, 1); pilar(105, 43, 2); m.bloco(114, 9, 14, 21).bloco(117, 30, 8, 2); pilar(138, 43, 2);
    // 3. a corrente dentro da pedra
    m.bloco(150, 8, 60, 14).bloco(150, 34, 5, 18).bloco(163, 22, 4, 5).bloco(181, 22, 5, 4).bloco(197, 22, 4, 6).terreno([[155, 40], [170, 40], [174, 36], [178, 36], [182, 40], [204, 40], [210, 46]]); m.correntes.push({ x0: 160, x1: 203, y0: 22, y1: 40, vx: -3.3 });
    // 4. mar aberto
    m.terreno([[210, 46], [262, 46], [268, 40], [274, 40]]).bloco(226, 34, 4, 12).bloco(238, 11, 4, 12).bloco(250, 32, 4, 14);
    // 5. os pilares do cais
    m.terreno([[274, 40], [336, 40]]); pilar(277, 40, 2); pilar(325, 40, 2);
    // 6. a estação das barcas
    m.terreno([[336, 40], [340, 36], [372, 36]]).bloco(347, 10, 25, 11);
    const o = (n, x, y, e) => m.obj(n, x, y, e), b = (n, x, y, e) => m.obj(n, x, y, Object.assign({ f: "barcas" }, e || {}));
    o(0, 34, 36); o(4, 15, 42); o(1, 22.5, 38); o(5, 45.5, 37.5); o(4, 53, 43); o(7, 57, 43); o(4, 63, 43); o(6, 67, 43); o(4, 72, 43); o(1, 76, 43); o(4, 82, 43); o(7, 96, 43); o(7, 99, 43); o(4, 110, 43); o(6, 116, 43); o(4, 124, 43); o(1, 130, 43); o(5, 134, 43); o(4, 144, 43); o(4, 147.5, 43);
    o(4, 158, 40); o(1, 168, 40); o(4, 176, 36); o(6, 188, 40); o(4, 192, 40); o(7, 202, 40); o(4, 213, 46); o(0, 220, 46, { vira: 1 }); o(4, 234, 46); o(1, 240, 46); o(4, 246, 46); o(7, 256, 46); o(4, 260, 46); o(6, 271, 40); o(4, 285, 40); o(5, 293, 40); o(7, 300, 40); o(7, 303, 40); o(4, 309, 40); o(1, 316, 40); o(4, 333, 40); o(4, 343, 36);
    for (const x of [12, 49, 70, 86, 112, 133, 160, 184, 206, 230, 243, 265, 288, 306, 320, 337]) o(4, x, m.chao(x, 24) + 1.2, { frente: true });
    b(0, 359, 10); b(5, 351, 10); b(7, 348.6, 10); b(7, 368.5, 10); b(2, 343.6, 12.4); b(6, 336, 11.8); b(1, 326, 11.9);
    const e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); };
    e("barca", 8, 11); e("botos", 0, 0); for (const x of [70, 146, 232, 300]) e("boia", x, 11);
    e("aviso", 8, 16, { raio: 60, ry: 200, txt: P("A BARCA VIROU! NADE ATÉ NITERÓI. O AR ACABA: PROCURE BOLHAS!", "THE FERRY CAPSIZED! SWIM TO NITERÓI. AIR RUNS OUT: LOOK FOR BUBBLES!") });
    it([[14, 20, 0], [21, 30, 11], [33, 27, 17], [40, 32, 0], [57, 40, 11], [60, 24, 9], [74, 38, 4], [90, 27, 11], [96, 41, 1], [105, 14, 17], [121, 39, 7], [116, 41, 0], [132, 24, 11], [146, 40, 0], [168, 32, 11], [189, 36, 17], [212, 34, 0], [222, 24, 11], [228, 31, 7], [240, 30, 16], [252, 27, 11], [262, 38, 1], [268, 20, 0], [272, 34, 7], [277, 14, 11], [325, 14, 17], [90, 25, 0], [292, 38, 0], [312, 38, 7], [301, 24, 1]]);
    e("ar", 19, 42, { h: 8 }); e("ar", 61, 43, { h: 9 }); e("ar", 100, 43, { h: 12 }); e("ar", 128, 43, { h: 8 }); e("ar", 155.6, 33.8, { h: 6 }); e("ar", 206, 42, { h: 10 }); e("ar", 243, 46, { h: 12 }); e("ar", 270, 40, { h: 10 }); e("ar", 301, 40, { h: 12 });
    for (const [x, y, r] of [[27, 26, 3], [31, 21, 4], [44, 28, 3], [68, 30, 5], [84, 26, 5], [98, 32, 4], [112, 20, 3], [142, 32, 4], [214, 24, 4], [244, 28, 3], [256, 24, 4]]) e("medusa", x, y, { raio: r });
    e("elasmob", 56, 34, { x0: 50, x1: 64 }); e("elasmob", 70, 24, { x0: 62, x1: 78, dir: 1 }); e("vultok", 46, 0, { raio: 4, txt: P("QUE SOMBRA FOI AQUELA LÁ EMBAIXO?", "WHAT WAS THAT SHADOW DOWN THERE?") }); e("posto", 78, 43);
    e("dunkb", 97, 28, { x0: 90, x1: 98, fraco: 1, dir: -1 }); e("dunkb", 124, 38, { x0: 112, x1: 131 }); e("posto", 147, 43); e("vultok", 132, 0, { raio: 4, dir: -1, esc: .85, txt: P("ELA VOLTOU. E É MAIOR QUE A BARCA!", "IT IS BACK. AND IT IS BIGGER THAN THE FERRY!") });
    e("mawso", 156.5, 31, { rota: [[163, 32], [171, 32], [178, 31], [186, 33], [194, 34], [201, 34], [207, 35], [213, 34]], txt: P("A MAWSONIA É MANSA! ELA CONHECE O CAMINHO.", "THE MAWSONIA IS FRIENDLY! IT KNOWS THE WAY.") }); e("cacador", 0, 0, { fim: 197 }); e("posto", 212, 46);
    e("kronoz", 0, 0, { zonas: [[217, 262, 11, 46]] }); e("arche", 217, 30, { livre: 1, x1: 264 }); e("posto", 266, 42); e("aviso", 268, 30, { raio: 40, ry: 300, txt: P("O CAIS! A ESTAÇÃO É LOGO DEPOIS DOS PILARES.", "THE PIER! THE STATION IS RIGHT AFTER THE PILLARS.") });
    e("arenab", 279, 30, { x0: 275, x1: 327, musica: "chefe6", chefe: (x, y) => new Krono(x, y) }); e("saida", 0, 0, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};