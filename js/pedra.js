// Fase 9: a areia embaixo da pedra do museu, com o Rio do outro lado da baía e o sol se pondo. A vela amarela segue a gente pela água, e no fim é o Oxalaia quilombensis
"use strict";
const ESPUMA = ["#ffffff", "#ffe8c0", "#ffb47c", "#ce8ab4"], MARE_TARDE = ["#bc4c50", "#a83f54", "#923658", "#7a2e5a", "#642656", "#4c2050", "#341a44", "#26143a"];

// ------------------------------------------------------------------ o mar atrás da areia
class MarAtras { // faixa de mar com o reflexo do sol, entre o fundo e o caminho
  constructor(x, y, o) { Object.assign(this, { x: (o.x0 + o.x1) * T / 2, y, x0: o.x0 * T, x1: (o.x1 + 1) * T, h: o.h || 30, fundao: true, largo: true, sempre: true }); }
  passo() { }
  desenhar(c) {
    const k = V.c, a = Math.max(0, Math.round(this.x0 - c.x)), b = Math.min(V.W, Math.round(this.x1 - c.x)), y0 = Math.round(this.y - this.h - c.y), w = b - a; if (w <= 0 || y0 > V.H || y0 + this.h < -4) return; for (let i = 0; i < this.h + 6; i += 2) { k.fillStyle = MARE_TARDE[Math.min(7, Math.floor(i / this.h * 8))]; k.fillRect(a, y0 + i, w, 2); }
    const sol = Math.round(J.solX == null ? V.W / 2 : J.solX); for (let i = 3; i < this.h + 4; i += 3) { const f = i / this.h; for (let x = a - ((Math.round(c.x * .7)) % 23); x < b; x += 23) { const s = Math.sin(x * .13 + i * 1.7 + J.t * .045 + c.x * .05); if (s > .35) { const l = Math.round(4 + f * 11 * s); k.fillStyle = Math.abs(x - sol) < 34 + f * 30 ? "#ffee9c" : s > .8 ? "#f08a6c" : "#8a3c68"; k.fillRect(Math.max(a, x), y0 + i, l, 1); } } }
    for (let x = a; x < b; x += 3) { const q = x + Math.round(c.x), h = Math.round(2 + Math.sin(q * .05 + J.t * .03) * 1.6 + Math.sin(q * .13 - J.t * .02)); k.fillStyle = "#ffe8d4"; k.fillRect(x, y0 + this.h - h, 3, 1 + (h > 3 ? 1 : 0)); }
  }
}
class VelaLonge { // só a vela amarela passando lá no mar: alguém está de olho na gente
  constructor(x, y, o) { Object.assign(this, { x: o.x0 * T, y, x0: o.x0 * T, x1: o.x1 * T, dir: 1, h: o.h || 30, t: 0, fundao: true, largo: true, sempre: true, g: (o.gat || o.x0 - 8) * T, txt: o.txt }); }
  passo() { const j = J.jog; if (!this.on) { if (j.x > this.g) { this.on = 1; this.x = J.cam.x + V.W + 90; this.dir = -1; } return; } this.t++; if (this.t === 70 && this.txt) J.aviso(this.txt); this.x += this.dir * .9; if (this.t % 200 === 60) Som.fx("bolha"); if (this.x < J.cam.x - 200) this.morto = true; }
  desenhar(c) { if (!this.on) return; const k = V.c, x = this.x - c.x, s = Math.round(this.y - this.h + 15 - c.y); k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, s)); k.clip(); spr("oxa", 10, x, s + 58 + Math.sin(this.t * .05) * 2, this.dir < 0, { esc: .62 }); k.restore(); k.fillStyle = "#ffe8d4"; for (let i = -46; i < 46; i += 6) if ((i + (this.t >> 3) * 6) % 18) k.fillRect(Math.round(x + i), s - 1, 5, 1); }
}
class BarcoF { // barquinho que atravessa sozinho quando alguém sobe. Sem ninguém, volta para buscar
  constructor(x, y, o) { Object.assign(this, { x: o.x0 * T, y: y + 4, x0: o.x0 * T, x1: o.x1 * T, pw: 46, pa: 28, dx: 0, dy: 0, plataforma: true, largo: true, sempre: true, t: 0, so: 0 }); }
  passo() { const em = J.jog.plat === this; this.t++; this.so = em ? 0 : this.so + 1; const v = em && this.x < this.x1 ? 1.35 : this.so > 110 && this.x > this.x0 ? -1.6 : 0; const x = this.x; this.x = lim(this.x + v, this.x0, this.x1); this.dx = this.x - x; if (this.dx && this.t % 9 === 0) J.fx(12, this.x - Math.sign(this.dx) * 50, this.y - 2, { esc: .8 }); if (this.dx && this.t % 26 === 0 && em) Som.fx("motor", .2); }
  desenhar(c) { spr("obj_pedra", 3, this.x - c.x, this.y - c.y + 17 + Math.round(Math.sin(J.t * .05)), false); }
}

// ------------------------------------------------------------------ a perseguição na água rasa
class OxaCaca extends Bicho {
  constructor(x, y, o) { super(x, y, 40, 120, 1e9); Object.assign(this, { x0: o.x0 * T, x1: o.x1 * T, est: "espera", of: 200, grande: true, largo: true, sempre: true, dir: 1, an: 0, ac: 0, chao: true }); this.x = this.ini = this.x0 - 130; this.sup = y - T + 5; }
  get fora() { return this.est === "espera" || this.est === "fim" || this.of > 100; }
  partes() { return this.of > 90 ? [] : [[this.x, this.y, 60, 110], [this.x + 120, this.y - 40, 50, 60]]; }
  levar(t, f) { if (this.fora) return false; this.pisca = 7; this.ac += t === "flash" || t === "rede" ? 6 : f; Som.fx("acerto"); if (this.ac >= 4 && /abre|bote/.test(this.est)) { this.ac = 0; espera_(this, "some"); Som.fx("oxa2"); } return true; }
  agua(n) { for (let i = 0; i < n; i++) J.fx(13, this.x + sorte(-80, 120), this.sup); jorra(this.x + 20, this.sup, n * 6, 4, ESPUMA, { tam: 2, vida: 40 }); Som.fx("splash"); }
  passo() {
    const j = J.jog, e = this.est, v = vel_(), d = j.x - this.x; this.t++; this.an += .16; if (this.pisca > 0) this.pisca--; const afunda = (a, q) => { this.of = aprox(this.of, a, q || 4); };
    if (e === "espera") { if (j.x > this.x0 && j.chao && j.est !== "morto") { espera_(this, "surge"); this.x = this.ini; this.of = 200; J.cena = true; J.foco = { x: this.ini + 90, y: this.y - 60 }; Som.fx("bolha"); } return; }
    if (e === "fim") return; if (j.est === "morto" || j.x < this.x0 - 60) { if (j.x < this.x0 - 60) { espera_(this, "espera"); this.x = this.ini; this.of = 200; } return; }
    if (e === "surge") { if (this.t % 6 === 0) J.fx(12, this.x + sorte(-60, 60), this.sup); if (this.t > 26) afunda(40, 7); if (this.t === 30) { this.agua(7); J.trem(9); } if (this.t === 50) { Som.fx("oxa"); J.trem(10); Ctl.vibra(220); } if (this.t > 112) { J.cena = false; J.foco = null; espera_(this, "segue"); J.aviso(P("É O OXALAIA! CORRA PARA A DIREITA E PULE OS TRONCOS!", "IT IS OXALAIA! RUN RIGHT AND JUMP THE LOGS!")); } return; }
    if (this.x > this.x1 - 190 && e !== "bate") { espera_(this, "bate"); Som.fx("oxa"); }
    if (e === "bate") { if (this.x < this.x1 - 130) { afunda(20, 6); this.x += 4.4; if (this.t % 6 === 0) J.fx(13, this.x + 60, this.sup); if (this.x >= this.x1 - 130) { this.t = 1000; J.trem(14); Som.fx("pedra"); Som.fx("quebra"); this.agua(6); jorra(this.x + 150, this.y - 90, 30, 4, ["#8a7458", "#b49a74", "#57483a", "#e8d4a4"], { tam: 4, vida: 60 }); J.aviso(P("ELE BATEU NA PEDRA! DEU TEMPO DE FUGIR!", "HE HIT THE ROCK! THAT WAS CLOSE!")); } } else { if (this.t > 1070) afunda(210, 2.4); if (this.of >= 210) espera_(this, "fim"); } return; }
    if (this.t % 8 === 0) { J.fx(12, this.x + 70, this.sup); if (Math.abs(d) < 260) Som.fx("nada", .15); }
    if (e === "segue") { afunda(118, 5); this.x += d > 420 ? 6 : d > 270 ? 3.4 : d > 150 ? 2.2 * v : d > 90 ? 1.2 : 0; if (d < 215 && this.t > 74 / v) { espera_(this, "abre"); Som.fx("oxa2"); this.agua(2); } return; }
    if (e === "abre") { afunda(52, 4); this.x += (d > 90 ? 1.9 : .2) * v; J.medoC = 20; J.medoX = this.x; if (this.t > 36 / v) { espera_(this, "bote"); Som.fx("oxa", .4); } return; }
    if (e === "bote") { afunda(30, 6); if (this.t < 15) this.x += (d > 70 ? 4.4 : .6) * v; if (this.t === 13 && Math.abs(d) < 90 && j.y > this.sup - 60 && j.ferir(11, this.x)) { j.vx = 3.6; j.vy = -3; } if (this.t === 13) { Som.fx("morde"); this.agua(3); J.trem(6); } if (this.t > 5 && this.t < 17 && Math.abs(j.x - this.x - 142) < 40 && j.y > this.sup - 88 && j.ferir(11, this.x)) { j.vx = 3.4; j.vy = -3; } if (this.t > 26) espera_(this, "some"); return; }
    if (e === "some") { afunda(126, 5); this.x += .7; if (this.t > 34) espera_(this, "segue"); }
  }
  quadro() { const e = this.est, t = this.t; if (e === "surge") return t > 46 && t < 100 ? 9 : 8; if (e === "abre") return 10; if (e === "bote") return t < 14 ? 11 : 12; if (e === "bate") return t >= 1000 ? 17 : Math.floor(this.an * 1.6) & 7; return Math.floor(this.an) & 7; }
  desenhar(c) { if (this.est === "espera" || this.est === "fim") return; const k = V.c, s = Math.round(this.sup - c.y); k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, s + 3)); k.clip(); spr("oxa", this.quadro(), this.x - c.x, this.y - c.y + this.of, false, this.pisca & 1 ? { tinta: "#fff" } : null); k.restore(); if (V.tinta) return; k.fillStyle = "#ffe8d4"; for (let i = -90; i < 110; i += 9) if ((i + (this.t >> 2) * 9) % 27) k.fillRect(Math.round(this.x - c.x + i), s + 1, 7, 1); }
}

// ------------------------------------------------------------------ Oxalaia quilombensis, o chefe
class OndaS { // onda baixa que corre pela areia: pule
  constructor(x, y, dir, v, d) { Object.assign(this, { x, y, dir, v, d: d || 9, t: 0, proj: true }); }
  passo() { this.t++; this.x += this.dir * this.v; const j = J.jog, m = J.mapa; if (this.t > 170 || this.x < 4 || this.x > m.w * T - 4 || m.cheio(this.x, this.y - 8)) { this.morto = true; return; } if (this.t % 5 === 0) J.fx(12, this.x, this.y - 8, { vida: 10, esc: .7 }); if (Math.abs(j.x - this.x) < 9 + j.mw && j.y > this.y - 14 && this.t > 4) { if (j.ferir(this.d, this.x - this.dir * 8)) this.morto = true; } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); for (let i = -30; i <= 10; i += 2) { const h = Math.round(20 * Math.exp(-Math.pow(i / 10, 2)) + (i < 0 ? 5 * (1 + i / 30) : 0)), X = x + i * this.dir; if (h < 1) continue; k.fillStyle = (this.cores || OndaS.cores)[0]; k.fillRect(X, y - h, 2, h + 2); k.fillStyle = (this.cores || OndaS.cores)[1]; k.fillRect(X, y - h, 2, Math.max(1, h * .5)); k.fillStyle = (this.cores || OndaS.cores)[2]; k.fillRect(X, y - h, 2, 2); } }
}
OndaS.cores = ["#742c5a", "#e8744c", "#fff4e0"];
class PedraO { // pedaço da pedra do museu que se solta quando ele bate
  constructor(x, y) { Object.assign(this, { x, y: J.cam.y - 24, fim: y, t: -(Math.random() * 16 | 0), vy: 0, g: Math.random() * 6, r: 8 + Math.random() * 5 | 0, proj: true, sempre: true }); }
  passo() { const j = J.jog; if (++this.t < 46) return; this.vy = Math.min(6.4, this.vy + .3); this.y += this.vy; this.g += .1; if (Math.abs(j.x - this.x) < this.r + j.mw && this.y > j.y - j.alt && this.y - this.r * 2 < j.y) j.ferir(9, this.x); const b = J.chefe; if (b && b.vd > 0 && !this.foi && Math.abs(b.x - this.x) < b.mw && this.y > b.y - b.alt) { this.foi = 1; b.levar("pedra", 1, 1); this.y = this.fim; } if (this.y >= this.fim) { this.morto = true; Som.fx("pedra", .1); jorra(this.x, this.fim - 6, 10, 2.6, ["#8a7458", "#b49a74", "#57483a"], { tam: 3, vida: 34 }); } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), w = lim(this.t * .3, 2, 13); k.fillStyle = xadrez(9, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.fim - c.y) - 2, Math.round(w * 2), 4); if (this.t < 46) return; k.save(); k.translate(x, Math.round(this.y - c.y - this.r)); k.rotate(this.g); const r = this.r; for (const [q, cor] of [[r + 1, "#1c140c"], [r, "#74604a"], [r - 3, "#a08664"]]) { k.fillStyle = cor; k.beginPath(); for (let i = 0; i < 7; i++) { const a = i * .9, z = q * (i & 1 ? .82 : 1); k.lineTo(Math.cos(a) * z, Math.sin(a) * z); } k.closePath(); k.fill(); } k.restore(); }
}
class PeixeS { // peixe que a maré deixou na areia, pulando
  constructor(x, y) { Object.assign(this, { x, y, y0: y, t: Math.random() * 40 | 0, vy: -3, longe: false, sempre: true }); }
  passo() { this.t++; this.vy += .22; this.y += this.vy; if (this.y > this.y0) { this.y = this.y0; this.vy = this.t % 60 < 30 ? -sorte(1.4, 2.8) : 0; if (this.vy) this.x += sorte(-3, 3); } if (this.t > 240) { this.morto = true; jorra(this.x, this.y - 4, 6, 1.6, ESPUMA, { tam: 2, vida: 22 }); } }
  desenhar(c) { spr("cardume", 2 + (this.t >> 3 & 1), this.x - c.x, this.y - c.y, this.t & 32, { giro: this.vy ? Math.sin(this.t * .3) * .7 : 0 }); }
}
class Oxalaia extends Chefao {
  constructor(x, y) { super(x, y, "oxa", { caiu: P("O OXALAIA DORMIU NA AREIA! O BARCO PARA O AEROPORTO ESTÁ NO PÍER!", "OXALAIA IS ASLEEP ON THE SAND! THE BOAT TO THE AIRPORT IS AT THE PIER!") }); Object.assign(this, { fu: 0, lascas: ["#8a7458", "#b49a74", "#57483a", "#e8d4a4"], avisoCorre: P("ELE VAI INVESTIR! PULE OU SUBA E DEIXE ELE BATER NA PEDRA!", "HE IS GOING TO CHARGE! JUMP OR CLIMB AND LET HIM HIT THE ROCK!") }); }
  acorda() { this.escondido = false; this.x = J.trava[1] - 170; this.dir = -1; this.fu = 1; espera_(this, "entra"); Som.fx("bolha"); }
  get noMar() { return this.fu > .3; }
  partes() { return this.noMar ? [] : super.partes(); }
  levar(t, f, d) { if (this.noMar) return false; if (this.est === "come") { this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") this.est = "come"; return ok; } return super.levar(t, f, d); }
  agua(n) { for (let i = 0; i < n; i++) J.fx(13, this.x + sorte(-70, 70), this.y - 16); jorra(this.x, this.y - 18, n * 6, 4, ESPUMA, { tam: 2, vida: 44 }); Som.fx("splash"); }
  e_entra() { // a vela cruza o mar e ele salta para a areia
    J.cena = true; J.foco = { x: J.trava[1] - 190, y: this.y - 70 }; this.vx = 0; const t = this.t; if (t < 100) { this.x = J.trava[1] + 60 - t * 2.1; this.dir = -1; return; } if (t === 100) { this.agua(6); Som.fx("oxa2"); this.x0 = this.x; } if (t < 134) { this.fu = 1 - (t - 100) / 34; this.pula = Math.sin((t - 100) / 34 * Math.PI) * 90; return; } if (t === 134) { this.fu = 0; this.pula = 0; J.trem(12); Som.fx("passo"); Som.fx("pedra"); this.agua(4); }
    this.grav(); if (t === 158) { Som.fx("oxa"); J.trem(11); Ctl.vibra(220); } if (t > 232) { J.cena = false; J.foco = null; espera_(this, "anda"); }
  }
  q_entra() { return this.t < 100 ? 10 : this.t < 134 ? 13 : this.t > 152 && this.t < 220 ? 9 : 8; }
  escolhe() { const m = J.mare && J.mare.molha > 120; if (m && !this.comeu) { this.comeu = true; return "come"; } if (!m) this.comeu = false; return (this.furia ? ["mergulha", "bica", "cisca", "onda"] : ["bica", "cisca", "onda", "mergulha"])[this.seq % 4]; }
  e_come(dx) { // para para comer peixe: é a hora de atirar
    this.vx = 0; this.grav(); if (this.t === 1) { J.aviso(P("ELE PAROU PARA COMER PEIXE! ATIRE AGORA!", "HE STOPPED TO EAT FISH! SHOOT NOW!")); for (const k of [0, 18, -16]) J.novo(new PeixeS(this.x + this.dir * (148 + k), this.y)); } if (this.t % 30 === 20) Som.fx("comer"); if (this.t > 170) espera_(this, "anda"); }
  q_come() { return this.t % 30 < 15 ? 17 : 10; }
  e_bica(dx, a, v, j) { // pesca com o focinho comprido: três bicadas andando
    const k = 30 / v | 0, n = this.t / k | 0, f = this.t % k; if (this.t === 1) this.dir = Math.sign(dx) || this.dir; this.vx = f > k * .45 && f < k * .7 ? this.dir * 4.2 : 0; this.grav(); if (f === Math.round(k * .55)) { Som.fx("morde"); if (this.boca(40, 96)) j.ferir(11, this.x); J.fx(14, this.x + this.dir * 140, this.y - 4); } if (f === 1) Som.fx("lanca", .3); if (n >= 2 + (this.furia > 0)) espera_(this, "volta"); }
  q_bica() { const k = 30 / (vel_() * (1 + this.furia * .09)) | 0, f = this.t % k; return f < k * .45 ? 10 : f < k * .7 ? 11 : 12; }
  e_onda(dx, a, v) { this.vx = 0; this.grav(); if (this.t === 1) { this.dir = -(Math.sign(dx) || 1); Som.fx("oxa2"); } if (this.t === 40) { this.agua(5); Som.fx("onda"); J.trem(6); } if (this.t >= 40 && (this.t - 40) % 34 === 0 && (this.t - 40) / 34 <= this.furia) J.novo(new OndaS(this.x - this.dir * 90, this.y, -this.dir, 3 * v)); if (this.t > 40 && this.t < 50 && Math.abs(dx + this.dir * 100) < 84 && J.jog.y > this.y - 44) J.jog.ferir(12, this.x, true); if (this.t > 64 + this.furia * 34) espera_(this, "volta"); }
  q_onda() { return this.t < 40 ? 10 : 15; }
  e_mergulha(dx, a, v) { this.vx = 0; const t = this.t; if (t < 24) { this.grav(); if (t === 2) Som.fx("oxa2"); return; } if (t < 56) { this.fu = (t - 24) / 32; this.pula = Math.sin(this.fu * Math.PI) * 70; return; } this.fu = 1; this.pula = 0; this.agua(5); espera_(this, "nada"); J.aviso(P("ELE MERGULHOU! OLHE A VELA E SAIA DA SOMBRA!", "HE DIVED! WATCH THE SAIL AND STAY OUT OF THE SHADOW!")); }
  q_mergulha() { return this.t < 24 ? 10 : 13; }
  e_nada(dx, a, v, j) { // cruza por trás e mira; a sombra marca onde ele vai cair
    const m = (2.4 + this.furia * .5) * v; if (this.mira == null) { this.encara(dx); this.x += Math.sign(dx) * Math.min(m, a); if (this.t % 9 === 0) J.fx(12, this.x, this.y - 20, { esc: .6 }); if ((a < 10 && this.t > 70) || this.t > 190) { this.mira = lim(j.x + j.vx * 10, J.trava[0] + 90, J.trava[1] - 90); this.t = 0; this.xm = this.x; Som.fx("oxa"); } return; }
    const t = this.t, E = 38 / v; if (t < E) return; if (t < E + 1) this.agua(5); const k = Math.min(1, (t - E) / 32); this.fu = 1 - k; this.pula = Math.sin(k * Math.PI) * 120; this.x = this.xm + (this.mira - this.xm) * k; if (k < 1) return; this.pula = 0; this.fu = 0; this.mira = null; this.chao = true; J.trem(13); Som.fx("passo"); Som.fx("pedra"); this.agua(3); if (Math.abs(j.x - this.x) < 74 + j.mw && j.y > this.y - 100) j.ferir(15, this.x, true); for (const d of [-1, 1]) J.novo(new OndaS(this.x + d * 70, this.y, d, 2.8 * v, 8)); espera_(this, this.furia === 2 && (this.duas = !this.duas) ? "mergulha" : "volta"); }
  q_nada() { return this.mira == null ? 10 : 13; }
  bateu() { J.aviso(P("BATEU NA PEDRA! ATIRE AGORA!", "HE HIT THE ROCK! SHOOT NOW!")); this.chuvaDe(x => new PedraO(x, this.y), 2 + this.furia); }
  desenhar(c) {
    if (this.escondido) return; const f = this.fu || 0; if (this.mira != null && !V.tinta) { const k = V.c, x = this.mira - c.x, w = 30 + (this.t & 8 ? 6 : 0) + Math.min(34, this.t); k.fillStyle = xadrez(10, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.y - c.y - 3), Math.round(w * 2), 6); if (J.t & 8) txt("!", x, this.y - c.y - 24, "verm", 2, "c"); }
    if (f <= 0) return super.desenhar(c); const k = V.c, e = 1 - .36 * f, x = this.x - c.x, linha = Math.round(this.y - 17 - c.y), nada = f >= 1; k.save(); if (nada) { k.beginPath(); k.rect(0, 0, V.W, Math.max(0, linha)); k.clip(); } spr("oxa", this.quadro(), x, (nada ? linha + 54 + Math.sin(this.t * .1) * 2 : this.y - c.y - f * 17 - (this.pula || 0)) + 2, this.dir < 0, { esc: e }); k.restore(); if (nada && !V.tinta) { k.fillStyle = "#ffe8d4"; for (let i = -56; i < 56; i += 7) if ((i + (J.t >> 3) * 7) % 21) k.fillRect(Math.round(x + i), linha - 1, 6, 1); }
  }
}

Object.assign(CRIAR, { maratras: e => new MarAtras(e.X, e.Y, e), velal: e => new VelaLonge(e.X, e.Y, e), barcof: e => new BarcoF(e.X, e.Y, e), oxac: e => new OxaCaca(e.X, e.Y, e) });

Object.assign(CONSTRUIR, {
  // a enseada > os arcos de pedra > travessia de barquinho > a vela amarela atrás da gente > as pedras altas > a luta no pôr do sol
  pedra() {
    const W = 372, H = 52, F = 38, D = F - 4, m = new Mapa(W, H, "pedra"), LUTA = [306, 356]; m.ini = [4, F]; m.fim = [366, F]; m.cor = ["#4c2050", "#ce5a4c", "#ffe8c0"]; m.cacos = ["#e8b474", "#b46a34", "#ffffff", "#74401c"]; m.mar = true; m.quebra = "pedra"; m.pegaCor = "#b08c68";
    m.metas = [[30, F], [70, D], [100, F], [152, F], [205, F], [262, F], [298, F], [364, F, "arena"]];
    m.terreno([[0, F], [52, F], [60, D], [82, D], [90, F], [106, F]]).terreno([[106, F + 8], [148, F + 8]]).terreno([[148, F], [166, F], [168, F + 1], [206, F + 1]]).terreno([[206, F + 8], [218, F + 8]]).terreno([[218, F + 1], [256, F + 1]]).terreno([[256, F], [270, F]]).terreno([[270, F + 8], [290, F + 8]]).terreno([[290, F], [358, F]]).terreno([[358, F + 6], [W, F + 6]]);
    m.agua(106, 147, F + 1).agua(206, 217, F + 1).agua(270, 289, F + 1).agua(358, W - 1, F + 1).vau(168, 205, F, 1).vau(218, 255, F, 1); m.fosso(106, 147, F + 2).fosso(270, 289, F + 2);
    const o = (n, x, y, q) => m.obj(n, x, y == null ? F : y, q), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), pedra = (x, y) => { y = y == null ? F : y; o(0, x, y); nada(x, y - 3, 4); }, pilar = (x, y) => { y = y == null ? F : y; o(4, x, y); nada(x, y - 7, 5); }, arco = (x, y) => { y = y == null ? F : y; o(1, x, y); nada(x, y - 8, 9); }, barco = (x, y) => { y = y == null ? F : y; o(3, x, y); nada(x, y - 3, 6); }, tora = (x, y) => { y = y == null ? F : y; o(5, x, y); }, tronco = (x, y, w) => m.plat(x, y, w, "jardim"), pier = (x, y, w) => m.plat(x, y, w, "pedra"), jd = (n, x, y, q) => m.obj(n, x, y == null ? F : y, Object.assign({ f: "jardim" }, q)), pr = (n, x, y, q) => m.obj(n, x, y == null ? F : y, Object.assign({ f: "praia" }, q)), e = (t, x, y, q) => m.ent(t, x, y == null ? F : y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); };
    e("maratras", 26, F, { x0: 0, x1: 56, h: 34 }); e("maratras", 98, F, { x0: 84, x1: 270, h: 34 }); e("maratras", 330, F, { x0: 288, x1: W, h: 34 });
    // 1. a enseada
    pr(7, 7); o(7, 13); o(6, 18); pedra(24); barco(33); jd(6, 29); pr(7, 46); o(5, 41); jd(6, 49.6); for (const x of [10, 20, 38, 44]) e("siri", x);
    e("aviso", 8, F, { raio: 30, txt: P("QUE PÔR DO SOL! O RIO ESTÁ LOGO ALI, DO OUTRO LADO DA BAÍA.", "WHAT A SUNSET! RIO IS RIGHT THERE, ACROSS THE BAY.") }); it([[24, F - 3, 11], [33, F - 3, 0], [16, F, 17], [50, F, 9]]); e("fera", 44, F, { n: "irrit", raio: 3, visao: 9, fraco: 1 }); e("pterinhov", 46, F - 8); e("velal", 26, F, { x0: 36, x1: 0, gat: 27, h: 34, txt: P("AQUELA VELA AMARELA ALI NO MAR... É DE BARCO?", "THAT YELLOW SAIL OUT THERE... IS IT A BOAT?") });
    // 2. os arcos de pedra
    e("posto", 61, D); pedra(66, D); tronco(68, D - 6, 4); arco(76, D); it([[66, D - 3, 0], [70, D - 6, 11], [73, D - 8, 17], [79, D - 8, 16]]); e("pterab", 76, D - 8, { sobe: 34 }); e("fera", 78, D, { n: "bauru", raio: 2.4, visao: 8 }); jd(6, 63, D); jd(6, 82, D); pedra(94); e("raptor", 98, F, { cor: "raptorp", fraco: 1, dir: -1, casa: 9 }); it([[94, F - 3, 7], [101, F, 1]]); pr(7, 91); o(6, 99);
    // 3. o barquinho
    e("posto", 103, F); e("aviso", 104, F, { raio: 34, txt: P("SUBA NO BARQUINHO! ELE ATRAVESSA SOZINHO.", "HOP ON THE LITTLE BOAT! IT CROSSES BY ITSELF.") }); e("barcof", 110, F + 1, { x0: 110, x1: 144 }); e("bauruv", 124, F + 1, { x0: 112, x1: 128 }); e("bauruv", 138, F + 1, { x0: 128, x1: 144 }); e("pterinhov", 120, F - 9); e("pterinhov", 133, F - 9); it([[118, F - 4, 17], [127, F - 5, 11], [136, F - 4, 17]]); o(2, 104.4, F + 2.4); o(2, 150, F + 2.4);
    // 4. a vela amarela atrás da gente
    e("posto", 153, F); pr(7, 157); o(7, 161); it([[156, F, 9], [159, F, 0]]); e("oxac", 172, F + 1, { x0: 172, x1: 256 }); for (const x of [182, 194, 226, 238, 247]) { tora(x, F + 1); solido(m, x - 1, F, 2, 1); } pedra(200, F + 1); pier(205, F, 3); e("quebra", 210.4, F, { w: 3 }); pier(213, F, 5); pedra(232, F + 1); it([[188, F, 17], [200, F - 2, 11], [210.4, F - 1, 17], [222, F, 17], [232, F - 2, 0], [243, F, 11], [252, F, 17]]);
    // 5. as pedras altas
    o(4, 257.4); o(0, 260.4); e("posto", 263, F); it([[261, F, 7], [264.6, F, 1]]); pedra(268); tronco(270, F - 6, 4); m.cipo(275, 283, F - 10); tronco(285, F - 7, 4); pilar(292); e("pterab", 280, F - 12, { sobe: 26 }); e("pterinhov", 287, F - 12); it([[271, F - 6, 0], [279, F - 7, 11], [286, F - 7, 16], [292, F - 7, 9]]); e("fera", 297, F, { n: "irrit", raio: 2.4, visao: 8 }); jd(6, 295); pr(7, 300);
    // 6. a luta
    e("posto", 302, F); it([[303, F, 0], [304.4, F, 1]]); pedra(314); barco(331); pedra(348); o(4, 306); o(4, 357); o(6, 323); o(7, 340); it([[314, F - 3, 0], [331, F - 3, 7], [348, F - 3, 0], [340, F, 1]]); e("arena", LUTA[0], F, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefe9", chefe: (x, y) => new Oxalaia(x, y) }); e("mare", 331, F, { x0: LUTA[0], x1: LUTA[1] });
    pier(357, F, 7); pier(364, F, 6); o(3, 368, F + 4.2, { frente: 1 }); e("saida", 366, F, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};