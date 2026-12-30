// Jurassic Finds 2, fase 10: a pista clandestina. Fim de tarde na beira da mata > cemitério de aviões > o hangar do Angaturama vermelho > a pista de noite > o Tupandátilo gigante > o aviãozinho
"use strict";
const TERRA_PI = ["#8a3c1c", "#b85c2c", "#e09858", "#5c2410"], PALHA_PI = ["#6c4c28", "#a87c44", "#4c3418", "#c8a468"], VENTO_PI = ["#e8dcc4", "#c89c74", "#ffffff"];

Object.assign(CENARIOS, {
  pistaa: { chao: 48, l: [["pano", "pano_pista", { y: -34, vy: .1 }], ["solta", "pistam", { v: .5, base: 160, vy: .6, vao: [130, 280] }]] },
  pistan: { chao: 48, l: [["pano", "pano_pistan", { y: -40, vy: .1 }]] }
});
PECAS.pistam = ["meio2_pista", [[357, 0, 121, 157]], [[4, 10, 56, 147]], [[61, 66, 93, 91]], [[246, 82, 110, 75]], [[154, 110, 93, 47]]];

// ------------------------------------------------------------------ a vida na pista
class RasantePi { // o avião dos contrabandistas passa raspando: agache
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || -1, t: -1, largo: true, sempre: true, naFrente: true }); }
  passo() {
    const j = J.jog; if (this.t < 0) { if (j.x > this.x && j.chao && !J.trava) { this.t = 0; Som.fx("buzina", .3); if (!RasantePi.disse) { RasantePi.disse = 1; J.aviso(P("AVIÃO CHEGANDO BAIXO! AGACHE!", "LOW PLANE COMING IN! DUCK!")); } } return; }
    this.t++; if (this.t % 9 === 0) Som.fx("motoral", .1); if (this.t < 56) { this.X = this.dir > 0 ? J.cam.x - 130 : J.cam.x + V.W + 130; return; } this.X += this.dir * 6.6; if (this.t % 3 === 0) J.fx(14, this.X - this.dir * 60, this.y - 3, { vx: this.dir * 1.4, vida: 22 });
    if (!this.foi && Math.abs(this.X - j.x) < 66 && Math.abs(j.y - this.y) < 60 && !j.agachado && j.est !== "morto") { this.foi = 1; j.ferir(9, this.X, true); } if (this.dir > 0 ? this.X > J.cam.x + V.W + 150 : this.X < J.cam.x - 150) this.morto = true;
  }
  desenhar(c) { if (this.t < 0) return; const x = (this.X || 0) - c.x, y = this.y - c.y; if (this.t < 56) { if (this.t & 8 && !V.tinta) { const X = this.dir > 0 ? 16 : V.W - 16; halo(X, y - 74, 12, "#ffe48c"); txt("!", X, y - 84, "verm", 2, "c"); } return; } V.c.fillStyle = xadrez(8, "#1c0804"); V.c.fillRect(Math.round(x - 80), Math.round(y - 1), 160, 4); spr("aviao", this.dir < 0 && this.t & 1 ? 1 : 1, x, y - 32 + Math.sin(this.t * .3) * 1.5, this.dir < 0); }
}
class RampaPi { // tambores soltos na rampa: só para quando a gente passa por ela
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || -1, per: o.per || 130, t: 70, largo: true, longe: true }); }
  passo() { const d = (J.jog.x - this.x) * this.dir; this.on = d > 20 && d < 330; if (!this.on || J.jog.est === "morto") return; if (++this.t >= this.per / vel_()) { this.t = 0; J.novo(new Tambor(this.x + this.dir * 8, this.y - 50, this.dir)); Som.fx("lataria", .3); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_pista2", 7, x, y + 3, this.dir > 0); if (this.t > this.per - 34 && this.on && !V.tinta && J.t & 4) txt("!", x - this.dir * 20, y - 76, "verm", 1, "c"); }
}
class CaixotePi extends JaulaP { // caixote de avião com bicho dentro: os olhos aparecem nos furos
  constructor(x, y, o) { super(x, y, o); this.h = 84; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -100 || x > V.W + 100) return; if (this.aberta) { const k = V.c; for (let i = 0; i < 9; i++) { k.fillStyle = PALHA_PI[i & 3]; k.fillRect(Math.round(x - 50 + i * 12), Math.round(y - 3 - (i * 7 % 5)), 15, 4); } return; } const m = this.t % 330 > 96 && this.t % 330 < 130 ? (this.t & 2 ? 1 : -1) : 0; spr("obj_pista", 7, x + m, y + 3); if (!V.tinta) { if (this.t % 150 > 10) { V.c.fillStyle = "#ffe45c"; V.c.fillRect(Math.round(x - 9), Math.round(y - 61), 3, 2); V.c.fillRect(Math.round(x + 5), Math.round(y - 61), 3, 2); } if ((J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) > this.raio) txt(P("ABRA!", "OPEN!"), x, y - this.h - 12, "ouro", 1, "c"); } }
}
class RoloPi { // rolo compressor: subiu, ele anda, e ninguém fica na frente
  constructor(x, y, o) { Object.assign(this, { x, y, ini: x, fim: o.x1 * T, est: "para", t: 0, v: 0, plataforma: true, pw: 42, pa: 48, dx: 0, dy: 0, largo: true, sempre: true }); }
  passo() {
    this.t++; const j = J.jog, em = j.plat === this, ox = this.x; if (this.est === "para") { if (em && ++this.em > 14) { this.est = "anda"; this.t = 0; Som.fx("motoral"); Som.fx("buzina", .3); J.aviso(P("SEGURA! ESSE ROLO NÃO TEM FREIO!", "HOLD ON! THIS ROLLER HAS NO BRAKES!")); } if (!em) this.em = 0; }
    if (this.est === "anda") { this.v = aprox(this.v, em ? 1.75 : .7, .04); this.x += this.v; if (this.t % 18 === 0) { Som.fx("motoral", .1); J.fx(14, this.x + 20, this.y - 78, { vy: -.8, vida: 34, esc: .8 }); } if (this.t % 10 === 0) J.trem(1.2); atropela(this.x + 50, this.y, 1, 34); if (this.x >= this.fim) { this.x = this.fim; this.est = "fim"; J.trem(6); Som.fx("caixa"); } } this.dx = this.x - ox;
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3 - (this.est === "anda" ? this.t & 1 : 0); spr("obj_pista2", 6, x, y, true); if (this.est === "para" && !V.tinta && (J.t >> 5) & 1) txt(P("SUBA!", "HOP ON!"), x, y - 104, "ouro", 1, "c"); }
}
class LataPi { // lata de fogo marcando a pista. O vento do bicho apaga
  constructor(x, y) { Object.assign(this, { x, y, on: 1, t: x % 40 | 0, longe: true, largo: true }); }
  passo() { this.t++; const s = J.mapa.sopro; if (this.on && s && this.x > s[0] && this.x < s[1]) { this.on = 0; for (let i = 0; i < 6; i++) J.fx(14, this.x + sorte(-4, 4), this.y - 26, { vx: sorte(-1, 1), vy: -.7, vida: 40, esc: .7 }); Som.fx("gas", .2); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.on) { spr("obj_pista", 6, x, y + 2); if (!V.tinta) halo(x, y - 24, 19 + (this.t >> 2 & 3), "#ff8a34"); return; } const k = V.c; k.save(); k.beginPath(); k.rect(Math.round(x) - 20, Math.round(y) - 14, 40, 18); k.clip(); spr("obj_pista", 6, x, y + 2); k.restore(); }
}
class HolofPi { constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || 1, longe: true, largo: true }); } passo() { } desenhar(c) { const x = this.x - c.x, y = this.y - c.y, on = J.mapa.luzPi !== 0; if (on && !V.tinta) { const k = V.c, d = this.dir; k.fillStyle = xadrez(2, "#fff2c8"); k.beginPath(); k.moveTo(x, y - 110); k.lineTo(x + d * 176, y); k.lineTo(x + d * 30, y); k.fill(); } spr("obj_pista2", 2, x, y + 2, this.dir < 0); if (on && !V.tinta) for (const e of [-14, 14]) halo(x + e, y - 106, 15, "#fff2c8"); } }
class GeradorPi { // religa os holofotes; a luz de repente atordoa quem gosta do escuro
  constructor(x, y) { Object.assign(this, { x, y, raio: 36, longe: true, largo: true, sempre: true, t: 0 }); }
  usar() { if (J.mapa.luzPi !== 0) { Som.fx("nao"); return true; } J.mapa.luzPi = 1; Som.fx("clique"); Som.fx("motoral"); J.clarao(12, "#ffffff"); const b = J.mapa.angav; if (b && b.vd > 0 && b.est !== "entra" && b.est !== "espera") { espera_(b, "tonta"); Som.fx("angat2"); J.aviso(P("A LUZ CEGOU ELE! ATIRE AGORA!", "THE LIGHT BLINDED IT! SHOOT NOW!")); } return true; }
  passo() { this.t++; if (J.mapa.luzPi === 0 && Math.abs(J.jog.x - this.x) < this.raio && Math.abs(J.jog.y - this.y) < 40) J.dicaUsar = { x: this.x, y: this.y - 74 }; else if (J.mapa.luzPi !== 0 && this.t % 50 === 0 && Math.abs(J.jog.x - this.x) < 150) J.fx(14, this.x - 18, this.y - 56, { vy: -.7, vida: 26, esc: .6 }); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, on = J.mapa.luzPi !== 0; spr("obj_pista2", 1, x, y + 3 - (on ? this.t >> 1 & 1 : 0)); if (!V.tinta) halo(x + 12, y - 34, on ? 6 : 8 + (this.t >> 3 & 3), on ? "#54ff74" : "#ff5a34"); }
}
class MotorPi { // o avião velho preso no chão: o motor funciona, e o vento empurra qualquer um
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || 1, est: 0, t: 0, raio: 60, longe: true, largo: true, sempre: true }); }
  get pronto() { const b = J.mapa.angav; return this.est === 0 && (!b || b.vd <= 0 || b.furia > 1); }
  usar() { if (!this.pronto) { Som.fx("nao"); return true; } this.est = 1; this.t = 0; Som.fx("motoral"); return true; }
  passo() {
    this.t++; const j = J.jog, b = J.mapa.angav; if (this.est === 0) { if (this.pronto && Math.abs(j.x - this.x) < this.raio && Math.abs(j.y - this.y) < 40) J.dicaUsar = { x: this.x, y: this.y - 112 }; return; }
    if (this.est === 2) { if (this.t > 150) this.est = 0; return; } if (this.t % 12 === 0) Som.fx("motoral", .2); if (this.t < 24) return; const x0 = this.x + this.dir * 96; if (this.t % 2 === 0) J.fx(0, x0 + this.dir * sorte(0, 60), this.y - sorte(6, 84), { cor: escolha(VENTO_PI), tam: 1, vx: this.dir * sorte(6, 9), vida: 34 }); if (this.t % 7 === 0) J.fx(14, x0 + this.dir * sorte(10, 200), this.y - 3, { vx: this.dir * 3, vida: 24 });
    const d = (j.x - x0) * this.dir; if (d > 0 && d < 240 && j.y > this.y - 80 && !J.mapa.cheio(j.x + this.dir * 12, j.y - 10)) j.x += this.dir * (j.agachado ? .3 : 1.3);
    if (b && b.vd > 0 && b.est !== "entra") { const q = (b.x - x0) * this.dir; if (q > -30 && q < 330) { b.x += this.dir * 1.5; if (!/tonta/.test(b.est) && !(b.dir === this.dir && b.est === "corre")) { espera_(b, "tonta"); Som.fx("angat"); J.trem(8); if (!this.disse) { this.disse = 1; J.aviso(P("O VENTO SEGUROU ELE! ATIRE AGORA!", "THE WIND IS HOLDING IT! SHOOT NOW!")); } } } }
    if (this.t > 120) { this.est = 2; this.t = 0; }
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("aviao", this.est === 1 ? 1 : 0, x, y + 3 + (this.est === 1 ? this.t & 1 : 0), this.dir < 0); if (this.pronto && J.mapa.angav && J.mapa.angav.vd > 0 && J.mapa.angav.furia > 1 && !V.tinta && (J.t >> 4) & 1) txt(P("LIGUE!", "START!"), x, y - 116, "ouro", 1, "c"); }
}
class EscuroPi { // a luz caiu: só se enxerga em volta da gente, das latas de fogo e dos olhos dele
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, k: 0, naFrente: true, largo: true, sempre: true }); }
  passo() { this.k = aprox(this.k, J.mapa.luzPi === 0 ? 1 : 0, J.mapa.luzPi === 0 ? .03 : .12); }
  desenhar(c) {
    if (this.k <= 0 || V.tinta) return; const j = J.jog, k = V.c, B = 8, luz = [[j.x - c.x, j.y - c.y - 24, 70]]; for (const e of J.ents) if (e instanceof LataPi && e.on) luz.push([e.x - c.x, e.y - c.y - 18, 30]); else if (e instanceof GeradorPi) luz.push([e.x - c.x, e.y - c.y - 24, 34]);
    for (let y = 0; y < V.H; y += B) { let ini = 0, ant = -1; for (let x = 0; x <= V.W; x += B) { let n = -1; if (x < V.W) { let f = 9; for (const [a, b, r] of luz) f = Math.min(f, Math.hypot(x + 4 - a, y + 4 - b) / r); n = Math.round(lim((f - .7) * 24, 0, 14) * this.k); } if (n !== ant) { if (ant > 0) { k.fillStyle = xadrez(ant, "#04040e"); k.fillRect(ini, y, x - ini, B); } ini = x; ant = n; } } }
    const b = J.mapa.angav; if (b && b.vd > 0 && b.olhos && this.k > .4) b.olhos(c);
  }
}

// ------------------------------------------------------------------ o Angaturama vermelho: menor, mais novo e muito mais ligeiro que o do porto
FERA.angav = { mw: 28, alt: 66, res: 1e9, v: 1.5, cor: 4.4, dano: 11, cab: [76, 48], corpo: 94, vida: [46, 74, 84], couro: .74, voz: "angat", voz2: "angat2", nome: P("ANGATURAMA VERMELHO", "RED ANGATURAMA"), q: CHQ };
class AngaV extends Chefao {
  constructor(x, y, o) { super(x, y, "angav", { fim: b => b.dormiuPi() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], H: x, y0: y, calma: 58, fu: 1, largo: true, sempre: true, lascas: PALHA_PI, avisoCorre: P("ELE VAI CORRER NO MEIO DOS TAMBORES! PULE!", "IT IS GOING TO CHARGE THROUGH THE DRUMS! JUMP!") }); J.mapa.angav = this; }
  get fora() { return this.vd <= 0; }
  levar(t, f, d) { if (this.est === "espera") return false; if (/cansa/.test(this.est)) f *= 1.4; return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && this.est !== "espera") muniCai(this); super.passo(); }
  e_espera(dx, a, v, j) { if (j.x > this.A[0] + 150 && j.x < this.A[1] && j.chao && j.est !== "morto") { this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 700) e.morto = true; this.escondido = false; this.x = this.H; this.dir = -1; espera_(this, "entra"); } }
  e_entra() {
    const t = this.t; J.cena = true; J.foco = { x: this.x - 50, y: this.y - 56 }; this.vy = 0; this.y = this.y0; if (t === 8) J.aviso(P("TEM DOIS OLHOS DENTRO DO HANGAR...", "THERE ARE TWO EYES INSIDE THE HANGAR...")); if (t === 66) { Som.fx("angat"); Som.fx("quebra"); J.trem(9); jorra(this.x - 20, this.y - 40, 34, 4.4, PALHA_PI, { tam: 3, vida: 60 }); J.novo(new Fujao(this.x - 60, this.y, { k: 7, dir: -1, fala: P("O VERMELHO SAIU!", "THE RED ONE IS OUT!") })); J.novo(new Fujao(this.x - 30, this.y, { k: 8, dir: -1, d: 14 })); }
    if (t > 66 && t < 118) { this.fu = 1 - (t - 66) / 52; this.x -= 1.1; this.an += .16; if (t % 12 === 0) { Som.fx("passo", .1); J.trem(3); } } if (t === 122) { this.fu = 0; Som.fx("angat"); J.trem(10); Ctl.vibra(180); } if (t > 178) { J.cena = false; J.foco = null; espera_(this, "anda"); }
  }
  e_ruge() { this.vx = 0; this.grav(); if (this.t < 36 && this.t % 7 === 0) J.trem(3); if (this.t > 46) { if (this.furia === 1 && J.mapa.luzPi !== 0) return espera_(this, "apaga"); if (this.furia > 1) { if (J.mapa.luzPi === 0) { J.mapa.luzPi = 1; Som.fx("clique"); } J.aviso(P("O MOTOR DO AVIÃO VELHO AINDA FUNCIONA! LIGUE QUANDO ELE VIER!", "THE OLD PLANE ENGINE STILL WORKS! START IT WHEN IT COMES AT YOU!")); } espera_(this, "anda"); } }
  escolhe() { const L = [["chuta", "cisca", "garra", "bote"], ["bote", "garra", "bote", "chuta"], ["cisca", "bote", "cisca", "garra"]][this.furia]; if (this.furia === 1 && J.mapa.luzPi !== 0 && this.seq % 2) return "apaga"; return L[this.seq % 4]; }
  e_corre(dx, a, v, j) { // dá para pular por cima dele, ou esperar em cima da asa
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .22; if (this.t % 7 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(2.5); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 14) < 56 + j.mw && j.y > this.y - 25) j.ferir(this.f.dano, this.x, true); const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L) { espera_(this, "tonta"); this.t = 40; this.vx = -this.dir * 1.5; J.trem(10); Som.fx("pedra"); Som.fx("lataria"); jorra(this.x + this.dir * (L - 8), this.y - 40, 16, 3, PALHA_PI, { tam: 3, vida: 44 }); }
  }
  e_apaga() { const t = this.t; this.vx = 0; this.grav(); if (t === 4) Som.fx("angat2"); if (t === 30) { J.mapa.luzPi = 0; J.trem(8); Som.fx("choque", .4); Som.fx("quebra"); J.clarao(4, "#fff2c8"); for (let i = 0; i < 14; i++) J.fx(9, this.x + sorte(-70, 70), this.y - sorte(60, 110), { vx: sorte(-2, 2), vy: sorte(-2, 1), vida: 24 }); if (!this.disse) { this.disse = 1; J.aviso(P("ELE DERRUBOU A LUZ! CORRA ATÉ O GERADOR E LIGUE DE NOVO.", "IT KNOCKED OUT THE LIGHTS! RUN TO THE GENERATOR AND TURN IT BACK ON.")); } } if (t > 62) espera_(this, "anda"); }
  q_apaga() { return this.t < 28 ? 13 : 15; }
  e_chuta(dx, a, v) { const t = this.t, K = Math.round(34 / v); this.vx = 0; if (t < K - 8) this.encara(dx, 10); this.grav(); if (t === 2) Som.fx("angat2"); if (t === K) { Som.fx("chute"); Som.fx("lataria"); J.trem(5); J.novo(new Tambor(this.x + this.dir * 58, this.y - 6, this.dir)); } if (this.furia && t === K + 26) { Som.fx("chute"); J.novo(new Tambor(this.x + this.dir * 58, this.y - 6, this.dir)); } if (t > K + (this.furia ? 60 : 44)) espera_(this, "cansa"); }
  q_chuta() { const K = Math.round(34 / vel_()); return this.t < K - 4 ? 13 : this.t < K + 14 ? 14 : 8; }
  e_garra(dx, a, v, j) { const k = Math.round(32 / v), n = Math.floor(this.t / k), f = this.t % k; if (f === 1) { if (n === 0 || Math.sign(dx) === this.dir) this.dir = Math.sign(dx) || this.dir; Som.fx(n ? "lanca" : "angat2", .4); } this.vx = f > k * .55 && f < k * .8 ? this.dir * 3.8 : 0; this.grav(); if (f === Math.round(k * .66)) { Som.fx("lanca"); if ((j.x - this.x) * this.dir > 0 && a < 88 && j.y > this.y - 56) j.ferir(10, this.x, true); } if (n >= 2) espera_(this, "cansa"); }
  q_garra() { const k = Math.round(32 / (vel_() * (1 + this.furia * .09))); return this.t % k < k * .6 ? 13 : 14; }
  e_bote(dx, a, v, j) { const t = this.t, K = Math.round(36 / v); if (t < K) { this.vx = 0; this.encara(dx, 6); this.grav(); if (t === 3) Som.fx("angat2"); return; } if (t === K) { this.vy = -5.4; this.vx = lim(dx / 40, -4.6, 4.6); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; this.y -= 2; Som.fx("angat", .4); } this.grav(); if (this.toca(40, 44)) j.ferir(this.f.dano, this.x, true); if (this.chao && t > K + 5) { J.trem(8); Som.fx("passo"); for (const d of [-1, 1]) J.fx(14, this.x + d * 30, this.y - 2, { vx: d }); espera_(this, "cansa"); } }
  q_bote() { return this.t < Math.round(36 / vel_()) ? 10 : 11; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [70, 56, 46][J.dif]) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : this.t < 10 ? 12 : 17; }
  dormiuPi() { J.solto = false; J.cena = false; J.foco = null; J.mapa.luzPi = 1; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new Item(this.x - this.dir * 60, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 40, J.cam.y + 10, 1, { cai: 1 })); J.aviso(P("O VERMELHO DORMIU! AGORA SIGA A PISTA ATÉ O AVIÃO.", "THE RED ONE IS ASLEEP! NOW FOLLOW THE AIRSTRIP TO THE PLANE.")); }
  olhos(c) { const e = this.est; if (this.t % 150 < 5 && e === "anda") return; const forte = /bote|garra|cisca|corre|chuta/.test(e) && this.t < 40, x = Math.round(this.x - c.x + this.dir * 78), y = Math.round(this.y - c.y - (this.quadro() === 13 ? 96 : this.quadro() === 10 ? 40 : 66)), k = V.c; halo(x, y, forte ? 14 : 8, forte ? "#ff5a24" : "#ffd84c"); k.fillStyle = "#c83c1c"; for (let i = 0; i < 5; i++) k.fillRect(x + this.dir * (4 + i), y - 6 - i, 1, 4); k.fillStyle = forte ? "#ffd84c" : "#ffe45c"; k.fillRect(x - 2, y - 1, 5, 3); k.fillStyle = "#1c0c04"; k.fillRect(x, y - 1, 1, 3); if (forte && (J.t >> 2) & 1) txt("!", x, y - 28, "verm", 1, "c"); }
  desenhar(c) {
    if (this.est === "espera" || this.escondido) return; const x = this.x - c.x, y = this.y - c.y; if (this.est === "entra" && this.t < 66) { if (V.tinta || this.t % 60 < 5) return; for (const d of [-8, 4]) { halo(x + d - 8, y - 40, 7, "#ffd84c"); V.c.fillStyle = "#ffe45c"; V.c.fillRect(Math.round(x + d - 9), Math.round(y - 41), 4, 3); } return; }
    const o = { esc: .72 * (1 - .3 * this.fu) }; if (this.pisca & 1) o.tinta = "#ffffff"; spr("angatv", this.quadro(), x, y + 3 - this.fu * 5, this.dir < 0, o); if (/tonta|cansa/.test(this.est) && this.vd > 0 && !V.tinta) spr("fx", 5, x + this.dir * 76, y - 84 + Math.sin(this.t * .2) * 2, (J.t >> 3) & 1, { esc: .7 });
  }
}

// ------------------------------------------------------------------ o Tupandátilo gigante, dono do ninho em cima do hangar
class NinhoPi { // o hangar do fundo, com o ninho feito de galho, lona e pedaço de avião
  constructor(x, y) { Object.assign(this, { x, y, fundao: true, largo: true, sempre: true }); }
  passo() { }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y - 4; if (x < -160 || x > V.W + 160) return; spr("obj_pista", 2, x, y, false, { esc: .62 }); spr("obj_pista2", 0, x, y - 50, false, { esc: .74 }); }
}
const NIDO = 116; // altura do fundo do ninho
FERA.tupang = { mw: 44, alt: 150, res: 1e9, v: .95, cor: 3, dano: 12, cab: [70, 140], corpo: 120, vida: [66, 92, 92], couro: .86, voz: "tupg", voz2: "tupg2", nome: P("TUPANDÁTILO GIGANTE", "GIANT TUPANDACTYLUS"), q: CHQ };
class TupaG extends Chefao {
  constructor(x, y) { super(x, y, "tupang", { caiu: P("ELE VOLTOU PARA O NINHO. CORRA PARA O AVIÃOZINHO!", "IT WENT BACK TO ITS NEST. RUN TO THE LITTLE PLANE!") }); Object.assign(this, { largo: true, sempre: true, y0: y, chao: true, N: 0, h: NIDO, esc: .6, bic: 0, passes: 0, escondido: false }); }
  get noNinho() { return this.est === "espera" || this.esc < .95; } get fundao() { return this.noNinho; } get chaoT() { return this.h <= 0; }
  acorda() { this.x = this.N; espera_(this, "entra"); for (const e of J.ents) if (e instanceof RasantePi || e instanceof Tambor) e.morto = true; }
  partes() { if (/espera|entra/.test(this.est) || this.vd <= 0) return []; if (this.h <= 0) return [[this.x, this.y0, 54, 112], [this.x + this.dir * 50, this.y0 - 60, 30, 100]]; return [[this.x, this.y0 - this.h + 92, 46, 150], [this.x + this.dir * 60, this.y0 - this.h + 30, 34, 60]]; }
  levar(t, f, d) { if (/espera|entra|some/.test(this.est)) return false; if (/cansa|fincou/.test(this.est)) f *= 1.4; const v = this.vd, e = this.est, ok = super.levar(t, f, d); if (this.vd <= 0) return ok; if (ok && this.vd < v) this.dor = 10; if (/flash|rede/.test(t)) espera_(this, this.h > 0 ? "cai" : "cansa"); return ok; }
  aoRugir() { const [A, B] = J.trava, x = lim(J.jog.x + (J.jog.x > (A + B) / 2 ? -90 : 90), A + 30, B - 30); J.novo(new Item(x, J.cam.y + 12, 7, { cai: 1 })); J.novo(new Item(lim(x + 40, A + 30, B - 30), J.cam.y + 6, this.furia > 1 ? 1 : 0, { cai: 1 })); }
  passo() {
    this.y = this.y0; if (this.N === 0) this.N = J.mapa.ninho; if (this.vd <= 0) { this.t++; if (this.pisca > 0) this.pisca--; return this.volta(); } if (this.est === "espera") { this.t++; this.x = this.N; this.dir = -1; return; }
    this.t++; if (this.pisca > 0) this.pisca--; if (this.dor > 0) this.dor--; if (this.redeT > 0) this.redeT--; if (this.est !== "entra") muniCai(this); const j = J.jog, dx = j.x - this.x, v = vel_() * (1 + this.furia * .08), g = this["e_" + this.est]; this.an += .11; g ? g.call(this, dx, Math.abs(dx), v, j) : this.t > 50 && espera_(this, "anda");
    if (this.h > 0 && this.est !== "some" && Math.floor(this.an) % 4 === 1 && this.t % 9 === 0 && this.h < 130) for (const d of [-1, 1]) J.fx(14, this.x + d * sorte(20, 90), this.y0 - 3, { vx: d * 1.6, vida: 22 }); if (Math.floor(this.an) !== this.bat) { this.bat = Math.floor(this.an); if (this.h > 0 && this.bat % 4 === 0 && this.est !== "some") Som.fx("asa", .2); }
  }
  volta() { // plana de volta para o ninho e dorme lá em cima
    const t = this.t; if (t === 1) { J.cena = true; Som.fx("tupg2"); this.h = Math.max(this.h, 20); for (const e of J.ents) if (/^(Tambor|Abalo)$/.test(e.constructor.name)) e.morto = true; } J.jog.inv = Math.max(J.jog.inv || 0, 20); if (t < 250) J.foco = { x: this.x, y: this.y0 - 74 }; if (t < 50) { this.h = aprox(this.h, 110, 3); return; } if (t < 210) { const k = .035; this.dir = Math.sign(this.N - this.x) || this.dir; this.x += (this.N - this.x) * k; this.h += (NIDO + 42 - this.h) * k; this.esc = aprox(this.esc, .6, .0036); return; } if (t === 210) { this.x = this.N; this.h = NIDO; this.esc = .6; this.dir = -1; this.pousou = 1; Som.fx("palha"); } if (t === 252) { J.cena = false; J.foco = null; } if (t % 70 === 20) J.zzz(this.N - 40, this.y0 - NIDO - 60);
  }
  e_entra(dx, a, v, j) { // acorda, abre a asa, e o vento apaga a pista inteira
    const t = this.t, [A, B] = J.trava; J.cena = true; J.foco = { x: t < 150 ? this.N - 40 : (this.x + this.N) / 2 - 40, y: this.y0 - 96 }; j.inv = Math.max(j.inv || 0, 10); this.dir = -1; if (t === 12) J.aviso(P("O BARULHO DO MOTOR ACORDOU O DONO DO NINHO...", "THE ENGINE NOISE WOKE THE OWNER OF THE NEST...")); if (t === 74) { Som.fx("tupg"); J.trem(12); Ctl.vibra(240); } if (t === 120) { Som.fx("ventania"); this.h = NIDO + 60; J.mapa.sopro = [A - 200, A - 200]; }
    if (t > 120) { const k = Math.min(1, (t - 120) / 90); this.esc = .6 + .4 * k; this.h = NIDO + 60 - k * 66; this.x = this.N - k * 60; J.mapa.sopro[1] = lim(this.x + 500 - (t - 120) * 0, 0, 1e6); J.mapa.sopro[0] = Math.max(A - 200, this.x + 420 - (t - 120) * 10); if (t % 2 === 0) J.fx(0, J.cam.x + V.W * Math.random(), this.y0 - sorte(4, 110), { cor: escolha(VENTO_PI), tam: 1, vx: -sorte(5, 8), vida: 40 }); if (t % 10 === 0) J.trem(2); } if (t > 224) { this.esc = 1; J.cena = false; J.foco = null; J.mapa.sopro = null; espera_(this, "anda"); J.aviso(P("OLHE A SOMBRA NO CHÃO: É ALI QUE ELE VAI DESCER!", "WATCH THE SHADOW ON THE GROUND: THAT IS WHERE IT WILL COME DOWN!")); }
  }
  e_anda(dx, a, v, j) { // paira de longe, batendo a asa devagar
    const [A, B] = J.trava, s = this.x > j.x ? 1 : -1; let X = j.x + s * 134; if (X > B - 70 || X < A + 70) X = j.x - s * 134; this.x += lim((X - this.x) * .03, -2.6, 2.6) * v; this.h += lim(104 + Math.sin(this.t * .06) * 7 - this.h, -2.6, 2.6); if (a > 24) this.dir = Math.sign(dx) || this.dir; if (this.t > 74 / v) { this.seq++; const n = this.escolhe(); this.dupla = this.furia > 1 ? 1 : 0; espera_(this, n); }
  }
  escolhe() { return [["rasante", "pousa", "vento", "pousa"], ["mergulha", "vento", "mergulha", "rasante", "pousa"], ["mergulha", "rasante", "mergulha", "vento"]][this.furia][this.seq % (this.furia === 1 ? 5 : 4)]; }
  e_rasante(dx, a, v, j) { // some por um lado e volta raspando a pista inteira
    const t = this.t, [A, B] = J.trava; if (t === 1) { this.foi = 0; this.lado = this.x > j.x ? 1 : -1; Som.fx("tupg2"); J.aviso(P("ELE VAI PASSAR RASPANDO! AGACHE!", "IT IS GOING TO SKIM THE RUNWAY! DUCK!")); }
    if (!this.foi) { this.dir = this.lado; this.x += this.lado * 6 * v; this.h = aprox(this.h, 130, 1.4); if (this.x < J.cam.x - 150 || this.x > J.cam.x + V.W + 150) { this.foi = 1; this.t = 1; this.dir = -this.lado; this.h = 84; this.bateu = 0; } return; }
    if (t < 40 / v) { this.x = this.dir > 0 ? J.cam.x - 150 : J.cam.x + V.W + 150; return; } if (t % 60 === 41) Som.fx("ventania", .3); this.x += this.dir * 6.8 * v; if (t % 2 === 0) J.fx(14, this.x - this.dir * sorte(0, 80), this.y0 - 3, { vx: this.dir * 1.6, vy: -.6, vida: 28 }); if (!this.bateu && Math.abs(j.x - this.x) < 76 && !j.agachado && j.y > this.y0 - 90) { this.bateu = 1; j.ferir(12, this.x, true); }
    if (this.dir > 0 ? this.x > J.cam.x + V.W + 160 : this.x < J.cam.x - 160) { if (this.dupla) { this.dupla = 0; this.foi = 1; this.t = 1; this.dir *= -1; this.bateu = 0; return; } this.h = 120; espera_(this, "anda"); this.t = -30; }
  }
  e_vento(dx, a, v, j) { // parado no ar, empurra a gente e os tambores
    const t = this.t; if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("tupg2"); if (!this.disse) { this.disse = 1; J.aviso(P("VENTO FORTE! AGACHE PARA SEGURAR E PULE OS TAMBORES!", "STRONG WIND! DUCK TO HOLD ON AND JUMP OVER THE DRUMS!")); } } this.h += lim(116 - this.h, -2, 2); if (t < 30) return; this.an += .1; if (t % 34 === 31) Som.fx("ventania", .3); if (t % 2 === 0) J.fx(0, this.x + this.dir * sorte(20, 80), this.y0 - sorte(4, 100), { cor: escolha(VENTO_PI), tam: 1, vx: this.dir * sorte(6, 9), vida: 40 });
    if (dx * this.dir > 0 && !J.mapa.cheio(j.x + this.dir * 12, j.y - 10)) j.x += this.dir * (j.agachado && j.chao ? .25 : 1.25); if (t === 44 || t === 112) J.novo(new Tambor(this.x + this.dir * 40, this.y0 - 30, this.dir)); if (t > 178) espera_(this, "anda");
  }
  e_mergulha(dx, a, v, j) { // sobe, a sombra persegue, ele cai de bico
    const t = this.t, [A, B] = J.trava; if (t === 1) { this.foi = 0; Som.fx("tupg2"); this.mira = null; } if (this.foi === 0) { this.h += 5.4; if (this.h > 330) { this.foi = 1; this.t = 1; this.mira = lim(j.x, A + 60, B - 60); } return; }
    const S = Math.round((this.dupla2 ? 34 : 52) / v), L = S + Math.round(24 / v); if (this.foi === 1) { if (t < S) this.mira += lim(j.x - this.mira, -2.7 * v, 2.7 * v); this.mira = lim(this.mira, A + 60, B - 60); this.x = this.mira - this.dir * 60; if (t === S) Som.fx("tupg"); if (t >= L) { this.foi = 2; this.t = 1; this.dir = Math.sign(dx) || this.dir; this.x = this.mira - this.dir * 60; } return; }
    this.h -= 13; if (this.h <= 60) { J.trem(15); Ctl.vibra(220); Som.fx("estrondo"); Som.fx("pedra"); jorra(this.mira, this.y0 - 4, 26, 4, TERRA_PI, { tam: 3, vida: 54 }); if (Math.abs(j.x - this.mira) < 46 && j.y > this.y0 - 70) j.ferir(14, this.x, true); this.onda = this.mira; this.mira = null; this.h = 0; if (this.dupla) { this.dupla = 0; this.dupla2 = 1; espera_(this, "mergulha"); this.h = 30; this.t = 0; } else { this.dupla2 = 0; espera_(this, "fincou"); if (!this.disse2) { this.disse2 = 1; J.aviso(P("O BICO FINCOU NA TERRA! ATIRE AGORA!", "ITS BEAK IS STUCK IN THE DIRT! SHOOT NOW!")); } } }
  }
  e_fincou() { if (this.t === 12) for (const d of [-1, 1]) J.novo(new Abalo(this.onda + d * 22, this.y0, d, { dano: 8, v: 2.3, vida: 84 })); if (this.t % 18 === 0) { J.fx(14, this.x + this.dir * 72, this.y0 - 4); Som.fx("caixa", .1); } if (this.t > [130, 108, 92][J.dif]) espera_(this, "decola"); }
  e_pousa(dx, a, v, j) { const [A, B] = J.trava; this.h = aprox(this.h, 128, 2.6); if (this.t > 24) this.h -= 0; const X = lim(j.x + (this.x > j.x ? 1 : -1) * 150, A + 90, B - 90); this.x += lim(X - this.x, -2.4, 2.4) * v; if (a > 24) this.dir = Math.sign(dx) || this.dir; if (this.t > 46) { this.h = 0; this.bic = 0; J.trem(9); Som.fx("passo"); Som.fx("estrondo", .3); for (const d of [-1, 1]) for (let i = 0; i < 4; i++) J.fx(14, this.x + d * (20 + i * 16), this.y0 - 3, { vx: d * (1 + i * .4), vida: 30 }); espera_(this, "chao"); } }
  e_chao(dx, a, v) { // anda de quatro, dobrando a asa, atrás da gente
    if (Math.sign(dx) !== this.dir && a > 20 && this.t > 26) { this.dir = Math.sign(dx); this.t = 0; } const at = Math.sign(dx) !== this.dir; if (!at && a > 84) { this.x += this.dir * this.f.v * 1.5 * v; this.an += .02; if (this.t % 24 === 0) { Som.fx("passo", .2); J.trem(2); } } if (!at && a < 122 && this.t > 20) return espera_(this, "bica"); if (this.t > 220) espera_(this, "cansa");
  }
  e_bica(dx, a, v, j) { const t = this.t, K = Math.round(30 / v); if (t === 3) Som.fx("tupg2"); if (t === K) { const x = this.x + this.dir * 80; Som.fx("morde"); Som.fx("pedra"); J.trem(6); jorra(x, this.y0 - 3, 10, 2.6, TERRA_PI, { tam: 2, vida: 34 }); if (Math.abs(j.x - x) < 48 && j.y > this.y0 - 78) j.ferir(this.f.dano, this.x, true); } if (t > K + 24) { this.bic++; espera_(this, this.bic > 1 + (this.furia > 0) ? "cansa" : "chao"); this.t = 12; } }
  e_cansa() { if (this.t === 14) Som.fx("tupg", .3); if (this.t > [120, 100, 84][J.dif]) espera_(this, "decola"); }
  e_decola() { if (this.t === 1) { Som.fx("ventania", .3); this.h = 124; } this.h = aprox(this.h, 106, 1); this.an += .1; if (this.t % 4 === 0) for (const d of [-1, 1]) J.fx(14, this.x + d * 40, this.y0 - 3, { vx: d * 2.4, vida: 26 }); if (this.t > 26) espera_(this, "anda"); }
  e_cai() { this.h -= 4; if (this.h <= 118) { this.h = 0; J.trem(12); Som.fx("estrondo"); espera_(this, "cansa"); this.t = -60; } }
  e_ruge() { if (this.t % 7 === 0 && this.t < 44) J.trem(4); if (this.t === 1 && this.furia === 2) J.aviso(P("AGORA SÃO DOIS MERGULHOS SEGUIDOS! NÃO PARE NA SOMBRA!", "NOW IT DIVES TWICE IN A ROW! DO NOT STAND IN THE SHADOW!")); if (this.t > 56) espera_(this, this.h > 0 ? "anda" : "decola"); }
  e_tonta() { espera_(this, this.h > 0 ? "cai" : "cansa"); }
  quadro() {
    const e = this.est, t = this.t, w = [0, 1, 2, 1][Math.floor(this.an) & 3]; if (this.vd <= 0) return this.pousou ? 15 : t < 50 ? 6 : 3; if (e === "espera") return 15; if (e === "entra") return t < 56 ? 15 : t < 70 ? 12 : t < 120 ? 14 : [0, 1, 2, 1][Math.floor(this.an * 1.6) & 3];
    if (this.h <= 0) return e === "chao" ? 8 + (Math.floor(this.an * .9) & 3) : e === "bica" ? (t < Math.round(30 / (vel_() * (1 + this.furia * .08))) ? 12 : 13) : e === "fincou" ? 13 : e === "cansa" ? (t < 0 ? 15 : t < 34 ? 14 : 12) : e === "ruge" ? 14 : 12;
    if (this.dor > 6 && !/mergulha|rasante/.test(e)) return 6; if (e === "vento" && t > 24) return 5; if (e === "pousa") return t > 24 ? 7 : w; if (e === "cai") return 6; if (e === "mergulha") return this.foi === 2 ? 4 : w; if (e === "rasante") return this.foi ? 3 : w; if (e === "ruge") return 5; if (e === "decola") return [0, 2][Math.floor(this.an * 1.4) & 1]; return w;
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y0 - c.y, k = V.c, q = this.quadro(), S = this.esc, chao = q >= 8, ninho = this.noNinho; if (!V.tinta && !ninho && this.h > 0) { const m = this.mira != null && this.foi === 1, X = m ? this.mira - c.x : x, w = m ? 30 + Math.min(34, this.t * .7) : lim(90 - this.h * .2, 30, 80); k.fillStyle = xadrez(m ? 11 : 7, "#08040c"); for (let i = -3; i < 3; i++) { const W = Math.round(w * Math.sqrt(1 - i * i / 10)); k.fillRect(Math.round(X - W), Math.round(y + i), W * 2, 1); } if (m) { k.fillStyle = J.t & 4 ? "#ff5a34" : "#ffd84c"; k.fillRect(Math.round(X - w), Math.round(y - 2), 7, 2); k.fillRect(Math.round(X + w - 7), Math.round(y - 2), 7, 2); if (J.t & 8) txt("!", X, y - 26, "verm", 2, "c"); } }
    if (this.est === "rasante" && this.foi && this.t < 40 / vel_() && J.t & 8 && !V.tinta) { const X = this.dir > 0 ? 16 : V.W - 16; txt("!", X, y - 96, "verm", 2, "c"); }
    const o = { esc: S }; if (this.pisca & 1) o.tinta = "#ffffff"; const Y = this.h > 0 ? (chao ? y - this.h - 6 : y - this.h) : y + 3; spr("tupang", q, x, Y, this.dir < 0, o); if (!V.tinta && /cansa|fincou/.test(this.est) && this.vd > 0) spr("fx", 5, x + this.dir * 60, y - (q === 13 ? 74 : q === 15 ? 70 : 150) + Math.sin(this.t * .2) * 2, (J.t >> 3) & 1, { esc: .8 });
  }
}
class AviaoPi { // a saída: com o bicho dormindo, a lona cai, a gente entra e ele decola
  constructor(x, y) { Object.assign(this, { x, y, y0: y, est: 0, t: 0, v: 0, an: 0, largo: true, sempre: true }); }
  passo() { const j = J.jog; this.t++; if (this.est === 0) { if (J.solto) { this.est = 1; this.t = 0; } return; } if (J.fimT > 12) { if (!j.dentro) { j.dentro = true; Som.fx("motoral"); this.t = 0; } if (this.t % 9 === 0) Som.fx("motoral", .1); this.v = Math.min(7, this.v + .07); this.x += this.v; if (this.t > 54) this.y -= Math.min(2.6, (this.t - 54) * .06); else if (this.t % 4 === 0) J.fx(14, this.x - 70, this.y - 3, { vx: -1.4 }); } }
  desenhar(c) { const g = this.v > 0; spr("aviao", this.est === 0 ? 6 : g ? (this.y < this.y0 - 3 ? 4 : 1) : 0, this.x - c.x, this.y - c.y + 3 + (g ? this.t & 1 : 0)); if (this.est === 1 && !g && !V.tinta && (J.t >> 4) & 1) txt(P("PARTIU!", "LET'S GO!"), this.x - c.x, this.y - c.y - 116, "ouro", 1, "c"); }
}

Object.assign(CRIAR, {
  rasantepi: e => jaPassou(e, () => new RasantePi(e.X, e.Y, e)) || new Nada_(), rampapi: e => new RampaPi(e.X, e.Y, e), caixotepi: e => new CaixotePi(e.X, e.Y, e), rolopi: e => new RoloPi(e.X, e.Y, e), latapi: e => new LataPi(e.X, e.Y), holofpi: e => new HolofPi(e.X, e.Y, e), geradorpi: e => new GeradorPi(e.X, e.Y), motorpi: e => new MotorPi(e.X, e.Y, e), escuropi: e => new EscuroPi(e.X, e.Y, e), ninhopi: e => { J.mapa.ninho = e.X; return new NinhoPi(e.X, e.Y); }, angav: e => jaPassou(e, () => new AngaV(e.X, e.Y, e)) || new Nada_(), aviaopi: e => new AviaoPi(e.X, e.Y)
});

Object.assign(CONSTRUIR, {
  pista() {
    RasantePi.disse = 0; const W = 424, H = 60, Q = 40, R = 36, L = [334, 384], C = [226, 268], m = new Mapa(W, H, "pista"); m.ini = [5, Q]; m.fim = [398, Q]; m.cor = AGUA_NEGRA; m.cacos = PALHA_PI; m.quebra = "clande"; m.semPeixe = true; m.luzPi = 1;
    const dy = Q * T; m.trechos = [{ x0: 0, x1: 218, terra: "pista", cen: "pistaa", dy }, { x0: 218, x1: W, terra: "pista", cen: "pistan", dy }];
    m.metas = [[18, Q], [38, Q], [58, Q], [78, Q], [98, Q], [112, R], [132, R], [146, Q], [166, Q], [186, Q], [206, Q], [220, Q], [272, Q], [290, Q], [308, Q], [328, Q], [396, Q, "arena"]];
    m.terreno([[0, Q], [62, Q]]).terreno([[71, Q], [100, Q], [108, R], [136, R], [144, Q], [198, Q]]).terreno([[205, Q], [W, Q]]); m.agua(62, 70, Q + 1).agua(198, 204, Q + 1);
    const de = f => (n, x, y, q) => m.obj(n, x, y == null ? Q + .15 : y, Object.assign({ f }, q)), pi = de("pista"), p2 = de("pista2"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y == null ? Q : y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, diga = (x, a, b, r) => e("aviso", x, Q, { raio: r || 40, txt: P(a, b) });
    const tamb = (x, y) => { pi(1, x, (y || Q) + .1); nada(x, (y || Q) - 2, 4); }, asa = (x, y) => { pi(5, x, (y || Q) + .1); nada(x, (y || Q) - 2, 7); }, fusel = (x, y, v) => { pi(4, x, (y || Q) + .3, v ? { vira: 1 } : {}); nada(x - (v ? -1.5 : 1.5), (y || Q) - 4, 9); }, pneus = (x, y) => { p2(3, x, (y || Q) + .1); nada(x, (y || Q) - 2, 2); };

    // 1. a beira da pista, no fim da tarde
    diga(9, "UMA PISTA QUE NÃO ESTÁ EM MAPA NENHUM. É DAQUI QUE OS BICHOS VÃO EMBORA.", "AN AIRSTRIP THAT IS ON NO MAP. THIS IS WHERE THE ANIMALS GET FLOWN OUT."); pi(0, 13, Q + .2); tamb(20); it([[20, Q - 2, 0], [22, Q, 16]]); e("compye", 25, Q, { come: 1 }); e("compye", 26.4, Q, { come: 1 }); e("rasantepi", 28, Q, { dir: -1 }); e("guarda", 37, Q, { dir: -1 }); p2(5, 40.6, Q + .1); p2(5, 43, Q + .1); e("rampapi", 54, Q, { dir: -1, per: 140 }); pneus(46); it([[46, Q - 2, 11], [58, Q, 0], [60, Q, 17]]); e("capan", 58.4, Q, { k: 7, dir: -1 });
    pi(5, 66.4, Q + .9); m.plat(63, Q - 1, 7, "nada"); it([[66.4, Q - 1, 1]]); e("micrap", 67, Q - 7);
    e("caixotepi", 78, Q, { n: "zuni", ate: 124, premio: [0, 11], txt: P("UM ZUNICERATOPS! ELE ABRE CAMINHO.", "A ZUNICERATOPS! IT WILL CLEAR THE WAY.") }); e("guarda", 88, Q, { dir: -1 }); e("capan", 91, Q, { k: 8, dir: -1 }); e("posto", 97, Q);

    // 2. o cemitério de aviões
    fusel(117, R); asa(111, R); it([[116, R - 4, 1], [119, R - 4, 11], [111, R - 2, 0]]); e("tapej", 122, R - 7, { cor: "tapeja" }); e("guarda", 126, R, { dir: -1, gas: 1 }); pi(3, 132, R + .2); m.escada(131, R - 5, R); nada(132, R - 5, 5); e("vigia", 132, R - 5, { chao: Q, amp: 7 }); it([[133.6, R - 5, 7]]);
    p2(4, 150, Q + .2); nada(150, Q - 5, 7); pneus(146); it([[149, Q - 5, 17], [151, Q - 5, 11]]); e("vesp", 153, Q, { dir: -1 }); e("ypu", 156, Q - 5, { dir: -1 }); e("posto", 159, Q);
    e("rolopi", 164, Q, { x1: 191 }); it([[162, Q, 0]]); for (const [x, k] of [[172, 7], [176, 0], [180, 8], [184, 0]]) k ? e("capan", x, Q, { k, dir: -1 }) : e("guarda", x, Q, { dir: -1 }); fusel(180, Q, 1); it([[182, Q - 4, 1], [178, Q - 4, 11]]); e("tapej", 187, Q - 7, { cor: "tapeja" });
    pi(5, 201.2, Q + .9); m.plat(198, Q - 1, 7, "nada"); e("rasantepi", 207, Q, { dir: 1 }); tamb(212); it([[212, Q - 2, 0], [214, Q, 9]]);

    // 3. o hangar, e quem estava dentro dele
    e("tronco", 218, Q + 1); e("posto", 222, Q); it([[223.4, Q, 7], [224.6, Q, 0], [225.8, Q, 1]]); e("motorpi", 233, Q, { dir: 1 }); pi(2, 252, Q + .2); e("holofpi", 242, Q, { dir: 1 }); e("holofpi", 265, Q, { dir: -1 }); e("geradorpi", 263, Q); e("escuropi", 240, Q, { x0: C[0], x1: C[1] }); e("latapi", 238, Q); e("latapi", 258, Q); asa(246); e("angav", 252, Q, { x0: C[0], x1: C[1] });

    // 4. a pista acesa
    diga(274, "AS LATAS DE FOGO MARCAM A PISTA. TEM VOO MARCADO PARA HOJE.", "THE FIRE CANS MARK THE RUNWAY. THERE IS A FLIGHT PLANNED TONIGHT."); for (let x = 272; x < 396; x += 9) e("latapi", x, Q); e("guarda", 281, Q, { dir: -1 }); e("rampapi", 296, Q, { dir: -1, per: 120 }); tamb(286); it([[286, Q - 2, 11]]); e("caixotepi", 304, Q, { n: "zuni", ate: 324, premio: [1, 7], txt: P("MAIS UM ESCAPOU DA VIAGEM!", "ONE MORE SAVED FROM THE TRIP!") }); e("rasantepi", 300, Q, { dir: 1 }); e("capan", 312, Q, { k: 7, dir: -1 }); e("guarda", 316, Q, { dir: -1, gas: 1 }); e("vesp", 321, Q, { dir: -1 }); fusel(314, Q); asa(308.4, Q); it([[312, Q - 4, 0], [315, Q - 4, 11]]);
    e("posto", 327, Q); it([[328.4, Q, 0], [329.6, Q, 1], [331, Q, 7]]);

    // 5. o dono do ninho e o avião
    e("ninhopi", 366, Q); tamb(345); tamb(374); it([[345, Q - 2, 0]]); e("aviaopi", 398, Q); p2(1, 389, Q + .15); pi(0, 407, Q + .2);
    e("arena", L[0], Q, { x0: L[0], x1: L[1], aberta: 1, dentro: 120, musica: "chefetupan", chefe: (x, y) => new TupaG(x, y) }); e("saida", 396, Q, { trava: 1, invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
