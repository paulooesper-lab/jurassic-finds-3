// Laboratório e mercadinho: tanques que estouram, cientistas, raptor de duas cabeças, o mutante que persegue, a Suzy e os Carno Raptors
"use strict";
const LARANJA = ["#ff8a24", "#ffce74", "#ce5700", "#ffac34"], CACOS = ["#ceeaff", "#ffffff", "#90b4ce"], RASO = 10;
function jorra(x, y, n, f, cores, o) { for (let i = 0; i < n; i++) J.fx(0, x + sorte(-8, 8), y + sorte(-10, 10), Object.assign({ cor: escolha(cores || LARANJA), tam: 1 + (Math.random() * 3 | 0), vx: sorte(-f, f), vy: sorte(-f * 1.3, f * .25), g: .17, vida: sorte(26, 56) | 0 }, o || {})); }
function balao(x, y, s, c) { J.baloes.push([x, y, s, c]); } // fala: desenhada por cima de tudo, sempre dentro da tela
function desenhaBaloes() {
  const c = V.c; J.balB = 0; for (const [x, y, s] of J.baloes) { const L = Letra.quebra(T_(s), 24), w = Math.max(...L.map(l => l.length)) * 6 + 10, h = L.length * 10 + 7, X = Math.round(lim(x - w / 2, 4, V.W - w - 4)), Y = Math.round(lim(y - h - 6, 40, V.H - h - 10)); if (Y < 74 && Y + h > 48) J.balB = Math.max(J.balB, Y + h); caixa(X, Y, w, h, "#0c1428", "#ffac34"); c.fillStyle = "#ffac34"; const p = lim(Math.round(x), X + 6, X + w - 7); for (let i = 0; i < 4; i++) c.fillRect(p - 3 + i, Y + h + i, 7 - i * 2, 1); L.forEach((l, i) => txt(l, X + 5, Y + 6 + i * 10, "branco")); } J.baloes = [];
}

// ------------------------------------------------------------------ tanque de líquido laranja. Com "solta", racha, treme e estoura
class Tanque {
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q || 0, solta: o.solta, n: o.n || 2, raio: o.raio || 64, est: 0, t: Math.random() * 200 | 0, larg: 0 }); }
  passo() {
    this.t++; const j = J.jog; if (this.est === 3) { this.larg = Math.min(46, this.larg + .8); if (this.t < 500 && this.t % 26 === 0) jorra(this.x + sorte(-10, 10), this.y - 30, 1, .3); return; }
    if (this.est === 0) { if (this.solta && Math.abs(j.x - this.x) < this.raio && Math.abs(j.y - this.y) < 60 && j.est !== "morto") { this.est = 1; this.t = 0; Som.fx("vidro"); } return; }
    if (this.est === 1) { if (this.t % 13 === 0) { J.trem(2); jorra(this.x + sorte(-14, 14), this.y - sorte(40, 86), 4, 1.3); Som.fx("vidro", .1); } if (this.t < 50) return; this.est = 2; this.t = 0; Som.fx("estoura"); J.trem(6); J.alarme = J.alarme || 1; jorra(this.x, this.y - 56, 46, 3.4); jorra(this.x, this.y - 56, 16, 3.8, CACOS); if (Math.abs(j.x - this.x) < 24 && Math.abs(j.y - this.y) < 60) j.ferir(8, this.x); for (let i = 0; i < this.n; i++) { const e = CRIAR[this.solta]({ X: this.x + (i - (this.n - 1) / 2) * 16, Y: this.y - 34 }); e.vy = -3.4 - i * .3; e.vx = (i - (this.n - 1) / 2) * 1.8; e.dir = Math.sign(e.vx) || 1; if ("tonto" in e) e.tonto = 34; J.novo(e); } return; }
    if (this.t > 14) { this.est = 3; this.t = 0; }
  }
  desenhar(c) {
    const x = this.x - c.x + (this.est === 1 ? (J.t & 2 ? 1 : -1) : 0), y = this.y - c.y, k = V.c; if (x < -80 || x > V.W + 80) return;
    if (this.larg) { const w = Math.round(this.larg); k.fillStyle = "#6a2a04"; k.fillRect(Math.round(x) - w, Math.round(y), w * 2, 3); k.fillStyle = "#ff8a24"; k.fillRect(Math.round(x) - w + 3, Math.round(y), w * 2 - 6, 2); k.fillStyle = "#ffd884"; for (let i = -w + 8; i < w - 8; i += 17) k.fillRect(Math.round(x) + i + ((this.t >> 4) & 3), Math.round(y), 6, 1); }
    spr("tanques", this.est === 0 ? this.q : 3 + this.est, x, y + 3); if (this.est < 2) { for (let i = 0; i < 4; i++) { const b = (this.t * (.35 + i * .09) + i * 31) % 74; k.fillStyle = "#ffe8a4"; k.fillRect(Math.round(x - 11 + i * 7 + Math.sin(this.t * .06 + i) * 2), Math.round(y - 24 - b), 1 + (i & 1), 1 + (i & 1)); } }
  }
}
class TanqueGrande { // o maior de todos. Racha, a câmera mostra, e o mutante sai andando
  constructor(x, y) { Object.assign(this, { x, y, est: 0, t: 0, rach: [], largo: true, sempre: true }); }
  racha(k) { const a = [], n = 6 + k; let x = [-18, 22, 2, -34, 38, 10][k % 6], y = -[92, 74, 118, 60, 104, 84][k % 6]; for (let b = 0; b < 3 + (k >> 1); b++) { let X = x, Y = y, g = b * 2.1 + k; const l = [[X, Y]]; for (let i = 0; i < n; i++) { g += sorte(-.7, .7); X += Math.cos(g) * sorte(3, 8); Y += Math.sin(g) * sorte(3, 8); l.push([X, Y]); } a.push(l); } this.rach.push(a); }
  passo() {
    this.t++; const j = J.jog; if (this.est === 0) {
      if (j.x > this.x + 176 && Math.abs(j.y - this.y) < 90 && j.chao && j.est !== "morto") { this.est = 1; const viu = J.mutVisto === J.id; this.t = viu ? 118 : 0; if (viu) for (let k = 0; k < 5; k++) this.racha(k); J.cena = true; J.foco = { x: this.x + 76, y: this.y - 66 }; J.alarme = J.alarme || 1; Som.musica("suspense"); } return;
    }
    if (this.est === 1) {
      if (this.t > 14) { j.dir = -1; } const k = [22, 52, 80, 104, 124].indexOf(this.t); if (k >= 0) { this.racha(k); Som.fx("vidro"); J.trem(3 + k); jorra(this.x + sorte(-30, 30), this.y - sorte(60, 110), 8, 1.6); } if (this.t === 60) Som.fx("mutante2"); if (this.t > 60 && this.t % 9 === 0) jorra(this.x + sorte(-36, 36), this.y - sorte(40, 120), 2, 1);
      if (this.t < 150) return; this.est = 2; this.t = 0; J.mutVisto = J.id; Som.fx("estoura"); Som.fx("pedra"); J.trem(12); jorra(this.x, this.y - 80, 70, 5.4); jorra(this.x, this.y - 80, 26, 5.6, CACOS); J.novo(new Onda(this.x, this.y)); J.novo(new Mutante(this.x + 8, this.y));
    }
  }
  desenhar(c) {
    const s = this.est === 1 && this.t > 20 ? (J.t & 2 ? 1 : -1) : 0, x = Math.round(this.x - c.x + s), y = Math.round(this.y - c.y), k = V.c; if (x < -240 || x > V.W + 240) return; spr("tanque_grande", this.est === 2 ? 1 : 0, x, y + 3); if (this.est === 2) return;
    for (let i = 0; i < 9; i++) { const b = (this.t * (.3 + i % 4 * .1) + i * 23) % 118; k.fillStyle = "#ffe8a4"; k.fillRect(Math.round(x - 44 + i * 11 + Math.sin(this.t * .05 + i) * 3), Math.round(y - 28 - b), 1 + (i & 1), 1 + (i & 1)); }
    for (const a of this.rach) for (const l of a) for (const [cor, d] of [["#5a2404", 1], ["#ffffff", 0]]) { k.strokeStyle = cor; k.lineWidth = 1; k.beginPath(); l.forEach(([p, q], i) => i ? k.lineTo(x + p + d + .5, y + q + d + .5) : k.moveTo(x + p + d + .5, y + q + d + .5)); k.stroke(); }
  }
}
class Onda { // o líquido do tanque grande corre pelo chão
  constructor(x, y) { Object.assign(this, { x, y, t: 0, largo: true, sempre: true, naFrente: true }); }
  passo() { if (++this.t > 420) this.morto = true; }
  desenhar(c) { const k = V.c, w = Math.min(300, this.t * 5), h0 = Math.max(3, 26 - this.t * .32); for (let i = -w; i < w; i += 4) { const X = Math.round(this.x + i - c.x); if (X < -4 || X > V.W) continue; const b = 1 - Math.abs(i) / w, frente = Math.abs(i) > w - 24 && this.t < 60 ? 8 : 0, s = this.t > 340 ? (420 - this.t) / 80 : 1, h = Math.round((h0 * (.35 + b * .65) + frente + Math.sin(i * .07 + this.t * .2) * 1.6) * s); if (h < 1) continue; const y = Math.round(this.y - c.y); k.fillStyle = "#ce5700"; k.fillRect(X, y - h, 4, h); k.fillStyle = "#ff8a24"; k.fillRect(X, y - h, 4, Math.min(h, 4)); k.fillStyle = "#ffd884"; k.fillRect(X, y - h, 4, 1); } }
}

// ------------------------------------------------------------------ cientistas: conversam, correm, pedem ajuda. Ninguém se machuca
class Cientista extends Corpo {
  constructor(x, y, o) { super(x, y, 7, 46); Object.assign(this, { modo: o.modo || "trabalha", fala: o.fala, dir: o.dir || 1, item: o.item, raio: o.raio || 130, longe_: o.longe || 0, t: Math.random() * 60 | 0, an: 0, v: o.v || 2.35, sempre: o.modo === "foge" }); }
  passo() {
    this.t++; const j = J.jog, d = Math.abs(j.x - this.x), perto = d < 74 && Math.abs(j.y - this.y) < 60; this.dito = perto && !J.cena ? Math.min(400, (this.dito || 0) + 1) : 0;
    if (this.modo === "foge") { if (!this.solto) { if (d < this.raio && Math.abs(j.y - this.y) < 90) { this.solto = true; this.t = 0; } else return this.cai(); } this.vx = this.dir * this.v; this.an += .16; if (this.parede && this.chao) this.vy = -5; const m = J.mapa; if (this.chao && m.piso(this.x + this.dir * 16, this.y - 12, this.y + 26, true, true) == null) this.vy = -5; this.cai(); if (this.t > 60 && (this.x < J.cam.x - 60 || this.x > J.cam.x + V.W + 60)) this.morto = true; return; }
    this.vx = 0; this.cai(); if (this.modo === "medo" && !this.salvo) { const bravo = J.ents.some(e => e.inimigo && !e.fora && !e.morto && Math.abs(e.x - this.x) < 130 && Math.abs(e.y - this.y) < 70); if (!bravo && perto && this.t > 30) { this.salvo = true; this.t = 0; J.resgates++; Som.fx("ok"); if (this.item != null) J.novo(new Item(this.x + this.dir * 22, this.y - 30, this.item, { cai: 1 })); } }
    if (this.modo === "trabalha" && d < 200 && !perto) this.dir = Math.sign(j.x - this.x) || 1;
  }
  cai() { this.vy += .28; this.mover(J.mapa, null); }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y; let q; if (this.modo === "foge" && this.solto) q = Math.floor(this.an) & 3; else if (this.modo === "medo" && !this.salvo) q = 5; else if (this.modo === "aponta" || this.salvo) q = this.t % 160 < 100 ? 6 : 7; else q = this.modo === "foge" ? 7 : 4;
    const tr = q === 5 && this.t & 4 ? 1 : 0; spr("cientista", q, x + tr, y + 1, this.dir < 0); if (this.modo === "medo" && !this.salvo && (this.t >> 5) & 1 && Math.abs(x - V.W / 2) < V.W / 2) txt("!", x, y - 44, "verm", 1, "c"); if (this.fala && this.dito > 6 && !V.tinta) balao(x, y - (q === 5 ? 38 : 56), this.fala);
  }
}

// ------------------------------------------------------------------ chefe 1: raptor de duas cabeças
class Duas extends Bicho {
  constructor(x, y) { super(x, y, 20, 46, 1e9); this.chefe = true; this.grande = true; this.vidaMax = [11, 17, 23][J.dif]; this.vd = this.vidaMax; this.est = "espera"; this.dir = -1; this.nome = P("RAPTOR DE DUAS CABEÇAS", "TWO-HEADED RAPTOR"); this.caiu = P("AS DUAS CABEÇAS DORMIRAM! A PORTA ABRIU!", "BOTH HEADS ARE ASLEEP! THE DOOR IS OPEN!"); }
  acorda() { this.est = "ruge"; this.t = 0; Som.fx("duas"); }
  partes() { return [[this.x, this.y, 24, 46], [this.x + this.dir * 44, this.y - 16, 18, 44]]; }
  levar(t, f, dir) {
    if (this.est === "espera" || this.vd <= 0) return false; const antes = this.vd; if (t === "flash" || t === "rede") { this.est = "tonta"; this.t = t === "rede" ? -40 : 0; this.pisca = 8; if (t === "rede") this.redeT = 130; return true; }
    this.vd -= Math.min(f, 3) * (this.est === "tonta" || this.est === "volta" ? 1.4 : 1); this.pisca = 7; if (t !== "dardo") Som.fx("acerto");
    if (this.vd <= 0) { this.vd = 0; this.est = "dormindo"; this.t = 0; this.dorme = 1e9; J.solto = true; J.dormiram++; Som.fx("duas"); J.chefeCaiu(); } else if (Math.ceil(this.vd / this.vidaMax * 3) < Math.ceil(antes / this.vidaMax * 3) && this.est !== "salta") { this.est = "ruge"; this.t = 0; Som.fx("duas"); } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.redeT > 0) this.redeT--; const j = J.jog, dx = j.x - this.x, v = [.74, 1, 1.16][J.dif] * (1 + (1 - this.vd / this.vidaMax) * .25), e = this.est, vai = n => { this.est = n; this.t = 0; };
    if (this.vd <= 0) { this.vx = aprox(this.vx, 0, .2); this.grav(); if (this.t % 60 === 30) for (const d of [30, 48]) J.zzz(this.x + this.dir * d, this.y - 22); return; }
    if (e === "espera") return this.grav();
    if (e === "ruge") { this.vx = 0; this.encara(dx); this.grav(); if (this.t < 34 && this.t % 7 === 0) J.trem(3); if (this.t > 58) vai("corre"); return; }
    if (e === "tonta") { this.vx = 0; this.grav(); if (this.t > 95) vai("corre"); return; }
    if (e === "agacha") { this.vx = 0; this.encara(dx); this.grav(); if (this.t > 38 / v) { vai("salta"); this.vy = -4.7; this.vx = lim(dx / 34, -4.4, 4.4); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; Som.fx("duas", .4); } return; }
    if (e === "salta") { this.grav(); if (this.toca(30, 46) && j.ferir(16, this.x, true)) this.vx *= -.3; if (this.chao && this.t > 5) { vai("volta"); J.trem(4); J.fx(15, this.x, this.y - 4); } return; }
    if (e === "volta") { this.vx = 0; this.grav(); if (this.t > 58 / v) vai("corre"); return; }
    if (e === "morde") { this.vx = this.t < 6 ? this.dir * 1.6 : 0; this.grav(); if (this.t === 8 || this.t === 28) Som.fx("morde"); if (this.t === 11 && Math.abs(j.x - (this.x + this.dir * 48)) < 32 && j.y > this.y - 34 && j.y - j.alt < this.y - 2) j.ferir(12, this.x); if (this.t === 31 && Math.abs(j.x - (this.x + this.dir * 46)) < 32 && j.y > this.y - 66 && j.y - j.alt < this.y - 26) j.ferir(12, this.x); if (this.t > 50) vai(Math.random() < .5 ? "volta" : "corre"); return; }
    this.encara(dx); this.vx = Math.abs(dx) > 46 ? this.dir * 1.65 * v : 0; if (this.parede && this.chao) this.vy = -5.6; this.grav(); this.an += Math.abs(this.vx) * .062; if (Math.abs(dx) < 58 && Math.abs(j.y - this.y) < 50 && this.t > 16) vai("morde"); else if (this.t > 86 / v && Math.abs(dx) > 70) vai("agacha");
  }
  desenhar(c) { const e = this.est; let q; if (this.vd <= 0) q = 15; else if (e === "tonta") q = 14; else if (e === "ruge") q = 9; else if (e === "agacha" || e === "volta") q = 10; else if (e === "salta") q = 11; else if (e === "morde") q = this.t < 20 ? 12 : 13; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 1.4) % 8; else q = 8; spr("duas", q, this.x - c.x, this.y - c.y + 2, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); if (e === "tonta" || e === "volta") for (const [a, b] of [[38, 44], [52, 30]]) spr("fx", 5, this.x - c.x + this.dir * a, this.y - c.y - b, (J.t >> 3) & 1, { esc: .6 }); if (this.redeT > 0) spr("fx", 11, this.x - c.x, this.y - c.y + 6, false, { esc: 1.7, alfa: .9 }); }
}

// ------------------------------------------------------------------ o mutante: sai do tanque e persegue de lado, derrubando o que estiver no caminho
const MUT_F = 96; // do centro até a boca
class Mutante extends Corpo {
  constructor(x, y) { super(x, y, 60, 120); Object.assign(this, { est: "nasce", corre: false, t: 0, an: 0, dir: 1, largo: true, sempre: true, passoA: 0 }); }
  arrasa() { // plataformas e móveis viram pedaços quando ele passa
    const m = J.mapa, a = this.x - 140, b = this.x + 74; m.objs = m.objs.filter(o => { if (o.t !== "obj" || o.topo || o.x * T < a || o.x * T > b || Math.abs(o.y * T - this.y) > 90) return true; jorra(o.x * T, o.y * T - 16, 9, 3, ["#90909c", "#57575f", "#ceceea"]); J.fx(17, o.x * T, o.y * T - 14, { vy: -3, vx: 1.4, g: .2, giro: 1, vida: 34 }); Som.fx("quebra", .1); return false; });
    m.plats = m.plats.filter(p => { const X = (p.x + p.w / 2) * T; if (X < a || X > b || Math.abs(p.y * T - this.y) > 130) return true; for (let k = p.x; k < p.x + p.w; k++) if (m.em(k, p.y) && m.g[m.i(k, p.y)] === FINO) m.pôr(k, p.y, VAZIO); for (let i = 0; i < 3; i++) J.fx(17, X + (i - 1) * 20, p.y * T, { vy: -2 - i, vx: (i - 1) * 1.4, g: .2, giro: i, vida: 40 }); Som.fx("quebra", .1); J.trem(4); return false; });
  }
  passo() {
    this.t++; const j = J.jog, e = this.est, vai = n => { this.est = n; this.t = 0; };
    if (e === "nasce") { this.x += this.t < 34 ? 1.1 : 0; if (this.t < 34) this.an += .05; if (this.t === 40) { Som.fx("mutante"); Ctl.vibra(300); } if (this.t > 40 && this.t < 96 && this.t % 5 === 0) J.trem(8); if (this.t > 112) { vai("corre"); this.corre = true; J.cena = false; J.foco = null; J.perseg = this; j.dir = 1; Som.musica("fuga"); J.aviso(P("CORRA PARA A DIREITA!", "RUN TO THE RIGHT!")); } return; }
    if (e === "embora") { this.x -= 1.5; this.dir = -1; this.an += .07; this.chao1(); if (this.x < J.cam.x - 200) this.morto = true; return; }
    if (e === "bate") { if (this.t % 62 === 30) { J.trem(9); Som.fx("pedra"); Som.fx("passo"); jorra(this.x + 110, this.y - 60, 10, 2.6, ["#ffce74", "#ffffff", "#90909c"]); if (this.porta) this.porta.amassa++; } if (this.t === 150) Som.fx("mutante"); if (this.t > 220) { vai("embora"); J.perseg = null; this.corre = false; Som.musica(FASES[J.id].musica); J.aviso(J.id === "lab" ? P("A COMPORTA SEGUROU! SUBA NO ELEVADOR!", "THE GATE HELD! TAKE THE ELEVATOR!") : P("A COMPORTA SEGUROU! SAIA LOGO DAÍ!", "THE GATE HELD! GET OUT OF THERE!")); } return; }
    if (j.est === "morto") { if (e !== "grita") { vai("grita"); Som.fx("mutante"); } return; }
    if (e === "grita") { if (this.t > 46) vai("corre"); return; }
    const boca = this.x + MUT_F, gap = j.x - boca, d = [.84, 1, 1.09][J.dif];
    if (e === "morde") { if (this.t < 9) this.x += 1.2; if (this.t === 9) { Som.fx("morde"); J.trem(5); if (j.x - this.x < MUT_F + 30 && j.x > this.x - 40) j.ferir(20, this.x, true); } if (this.t > 26) vai("grita"); return; }
    let v = (gap > 210 ? 3.9 : gap > 120 ? 2.7 : gap > 64 ? 2.06 : 1.8) * d; if (this.porta && boca + v > this.porta.x - 12) { this.x = this.porta.x - 12 - MUT_F; if (this.porta.fechada) vai("bate"); return; } this.x += v; this.an += v * .026; this.chao1();
    const p = Math.floor(this.an * 1.5); if (p !== this.passoA) { this.passoA = p; if (p % 2 === 0) { J.trem(3.4); Som.fx("passo", .15); J.fx(15, this.x + sorte(-50, 70), this.y - 3); } } if (this.t % 4 === 0) this.arrasa(); if (gap < 14) { vai("morde"); } if (this.t % 300 === 200) Som.fx("mutante2");
  }
  chao1() { const p = J.mapa.piso(lim(this.x + 30, 2, J.mapa.w * T - 3), this.y - 40, this.y + 60, false, true); if (p != null) this.y += lim(p - this.y, -2.4, 3); }
  desenhar(c) { const e = this.est; let q; if (e === "nasce") q = this.t < 34 ? Math.floor(this.an * 1.5) % 6 : this.t < 40 ? 6 : this.t < 100 ? 7 : 6; else if (e === "grita") q = this.t < 8 ? 6 : 7; else if (e === "morde") q = this.t < 7 ? 6 : 10; else if (e === "bate") q = this.t > 140 && this.t < 190 ? 7 : this.t % 62 < 24 ? 8 : 9; else q = Math.floor(this.an * 1.5) % 6; const tr = q === 7 ? (J.t & 2 ? 1 : -1) : 0; spr("mutante", q, this.x - c.x + tr, this.y - c.y + 3, this.dir < 0); if (e === "nasce" && this.t < 90 && this.t % 5 === 0) jorra(this.x + sorte(-60, 90), this.y - 90, 1, .3); }
}
class Comporta { // porta de aço que desce depois que o jogador passa e segura o mutante
  constructor(x, y, o) { Object.assign(this, { x, y, h: ((o && o.h) || 8) * T, ab: 0, fechada: false, amassa: 0, sempre: true, arena: o && o.arena }); }
  fechar() { if (this.desce) return; this.desce = true; Som.fx("porta"); const m = J.mapa, c = this.x >> 4, b = (this.y >> 4) - 1; for (let k = 0; k < this.h / T; k++) m.pôr(c, b - k, CHEIO); }
  passo() { if (J.perseg && !J.perseg.porta) J.perseg.porta = this; if (!this.arena && J.perseg && J.jog.x > this.x + 20) this.fechar(); if (this.desce && this.ab < 1) { this.ab = Math.min(1, this.ab + .09); if (this.ab === 1) { this.fechada = true; J.trem(7); Som.fx("pedra"); for (const d of [-14, 14]) J.fx(15, this.x + d, this.y - 4); } } }
  desenhar(c) { const A = window.ARTE.spr.extra; if (!A) return; const f = A[9], x = Math.round(this.x - c.x), y = Math.round(this.y - c.y - this.h), w = 26, h = Math.round(this.h * (this.desce ? this.ab : .06)), k = V.c; if (h < 2) return; const tr = this.amassa && J.perseg && J.perseg.est === "bate" && J.perseg.t % 62 > 28 && J.perseg.t % 62 < 40 ? (J.t & 2 ? 2 : -1) : 0; k.drawImage(IM.extra, f[0] + Math.round(f[2] / 2 - 13), f[1], 26, f[3], x - w / 2 + tr, y + h - this.h, w, this.h); k.fillStyle = "#ffac34"; k.fillRect(x - w / 2 + tr, y + h - 3, w, 2); k.fillStyle = "#000"; k.fillRect(x - w / 2 + tr, y + h - 1, w, 1); for (let i = 0; i < this.amassa; i++) { k.fillStyle = "rgba(0,0,0,.45)"; k.fillRect(x - 11 + tr, y + this.h - 90 + i * 20, 12 + i * 2, 14); k.fillStyle = "#ceceea"; k.fillRect(x + 1 + i * 2 + tr, y + this.h - 90 + i * 20, 1, 14); } }
}
class Arena { // fecha a comporta atrás do jogador e acorda o chefe
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, on: false, sempre: true, h: o.h || 6 }); J.chefe = o.chefe(o.x1 * T, y); J.novo(J.chefe); if (!o.aberta) this.porta = new Comporta(this.x0 - 8, y, { h: this.h, arena: 1 }); this.mus = o.musica || "chefe"; this.dz = o.dentro || 74; this.quando = o.quando; }
  passo() { if (!this.posta) { this.posta = true; if (this.porta) J.novo(this.porta); } const j = J.jog; if (this.on && J.trava && !J.solto && j.est !== "morto" && j.y - this.y > 7 * T) { j.x = lim(j.x, this.x0 + 40, this.x1 - 40); j.y = this.y - 2; j.vx = j.vy = 0; j.inv = 60; J.camJa(); } if (!this.on && (!this.quando || this.quando()) && j.x > this.x0 + this.dz && j.x < this.x1 && j.chao && j.y - this.y < 4 * T && this.y - j.y < 9 * T) { this.on = true; J.trava = [this.x0, this.x1]; if (this.porta) this.porta.fechar(); for (const e of J.ents) if (e.inimigo && e !== J.chefe && !e.par && (e.x < this.x0 || e.x > this.x1)) e.morto = true; J.chefe.acorda(); Som.musica(this.mus); J.musicaV = null; J.trem(6); } }
  desenhar() {}
}

// ------------------------------------------------------------------ Suzy: segue o jogador, busca itens e fareja o que está escondido
class Suzy extends Corpo {
  constructor(x, y, o) { super(x, y, 9, 18); Object.assign(this, { est: (o && o.est) || "come", t: 0, an: 0, sempre: true, dir: (o && o.dir) || -1, pega: null }); if (this.est === "segue") J.suzy = this; }
  passo() {
    this.t++; const j = J.jog, dx = j.x - this.x; if (this.est === "come") { this.vx = 0; this.grav(); if (this.t % 40 === 0) Som.fx("comer", .3); if (Math.abs(dx) < 62 && Math.abs(j.y - this.y) < 50) { this.est = "oi"; this.t = 0; Som.fx("suzy"); this.dir = Math.sign(dx) || 1; this.vy = -3; } return; }
    if (this.est === "oi") { this.vx = 0; this.grav(); if (this.t > 150) { this.est = "segue"; this.t = 0; J.suzy = this; J.aviso(P("A SUZY AGORA ANDA COM VOCÊ E BUSCA ITENS!", "SUZY WALKS WITH YOU NOW AND FETCHES ITEMS!")); } return; }
    if (this.est === "fareja") { this.vx = 0; this.grav(); if (this.t === 8) Som.fx("suzy"); if (this.t % 12 === 0) J.fx(14, this.x + this.dir * 12, this.y - 2); if (this.t > 46) { const o = this.alvo; o.morto = true; J.novo(new Item(o.x, o.y - 24, o.q, { cai: 1 })); Som.fx("item"); this.est = "segue"; this.alvo = null; } return; }
    if (this.y > J.mapa.h * T + 40 || Math.abs(dx) > V.W * .9 || Math.abs(j.y - this.y) > 190) { if (j.chao && !(J.t % 30)) { this.x = lim(j.x - j.dir * (V.W * .5 + 20), j.seguro[0] - 40, j.seguro[0] + 40); this.y = j.seguro[1] - 2; this.vx = this.vy = 0; this.pega = null; J.fx(14, this.x, this.y - 4); } return; }
    const perigo = J.ents.some(e => e.inimigo && !e.fora && Math.abs(e.x - this.x) < 100); let alvo = j.x - j.dir * 34; // atrás do jogador
    if (!this.pega && !perigo && this.t % 20 === 0) { this.pega = J.ents.find(e => e instanceof Item && !e.cai && e.q !== 11 && Math.abs(e.x - j.x) < 150 && Math.abs(e.y - this.y) < 26) || null; this.alvo = J.ents.find(e => e instanceof Escondido && Math.abs(e.x - j.x) < 130 && Math.abs(e.y - this.y) < 30) || null; }
    if (this.pega && (this.pega.morto || Math.abs(this.pega.x - j.x) > 260)) this.pega = this.leva = null; if (this.pega) { if (!this.leva) { alvo = this.pega.x; if (Math.abs(alvo - this.x) < 9) { this.leva = true; Som.fx("suzy"); } } else { this.pega.x = this.x + this.dir * 10; this.pega.y = this.y - 8; alvo = j.x; if (Math.abs(dx) < 14) { this.pega.x = j.x; this.pega.y = j.y - 6; this.leva = this.pega = null; } } } else if (this.alvo && !this.alvo.morto) { alvo = this.alvo.x; if (Math.abs(alvo - this.x) < 8) { this.est = "fareja"; this.t = 0; return; } }
    const d = alvo - this.x, m = J.mapa; if (Math.abs(d) > (this.pega || this.alvo ? 5 : 16)) { this.dir = Math.sign(d); this.vx = aprox(this.vx, this.dir * lim(Math.abs(d) * .05, 1, 3), .25); } else { this.vx = aprox(this.vx, 0, .3); if (Math.abs(dx) > 8 && !this.vx) this.dir = Math.sign(dx); }
    if (this.chao) { const vazio = m.piso(this.x + this.dir * 16, this.y - 12, this.y + 30, true, true) == null; if (this.parede || (vazio && Math.abs(this.vx) > .4) || (j.y < this.y - 26 && j.chao && Math.abs(dx) < 60 && this.t % 34 === 0)) this.vy = j.y < this.y - 54 ? -7 : -5.4; } if (Math.abs(this.vx) > .3 || !this.chao) this.an += Math.abs(this.vx) * .08; this.grav();
  }
  grav() { this.vy += .28; this.fino = !(J.jog.y > this.y + 26 && J.jog.chao); this.mover(J.mapa, null); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; let q; if (this.est === "come" || this.est === "fareja") q = 6; else if (this.est === "oi") q = this.t < 60 ? 4 : 5; else if (this.leva) q = 7; else if (Math.abs(this.vx) > .3 || !this.chao) q = Math.floor(this.an * 2) & 3; else q = this.t % 500 > 260 ? 5 : 4; const b = q === 6 ? (this.t >> 3) & 1 : q === 7 ? (this.t >> 2) & 1 : 0; spr("suzy", q, x, y + 1 - b, this.dir < 0); if (this.est === "oi" && !V.tinta) balao(x, y - 26, this.t < 80 ? P("QUEM É ESSA? NO CRACHÁ DIZ... SUZY!", "WHO IS THIS? THE TAG SAYS... SUZY!") : P("PELO JEITO, ELA GOSTOU DE VOCÊ.", "LOOKS LIKE SHE LIKES YOU.")); else if (this.alvo && this.est === "segue" && (J.t >> 4) & 1) txt("!", x, y - 32, "ouro", 1, "c"); }
}
class Escondido { constructor(x, y, o) { Object.assign(this, { x, y, q: o.q }); } passo() {} desenhar(c) { if ((J.t + this.x) % 90 < 8) spr("fx", 2, this.x - c.x, this.y - c.y - 2, false, { esc: .4 }); } } // só a Suzy acha

// ------------------------------------------------------------------ mercadinho: dois Carno Raptors, um ataca enquanto o outro cerca
class Carnos {
  constructor(x, y) { Object.assign(this, { x: x - 12 * T, y, chefe: true, est: "espera", t: 0, nome: P("CARNO RAPTORS", "CARNO RAPTORS"), vez: 0, caiu: P("OS DOIS DORMIRAM! A PORTA DOS FUNDOS ABRIU!", "BOTH ARE ASLEEP! THE BACK DOOR IS OPEN!") }); this.par = [0, 1].map(i => J.novo(new Carno(x - (i ? 20 : 5) * T, y - (i ? 12 : 0) * T, this, i))); this.vidaMax = this.par[0].vidaMax * 2; }
  get vd() { return this.par.reduce((s, p) => s + Math.max(0, p.vd), 0); }
  acorda() { this.est = "luta"; this.t = 0; this.par[0].entra(); }
  caiuUm() { if (this.vd <= 0) { J.solto = true; J.chefeCaiu(); } else { this.vez = this.par[0].vd > 0 ? 0 : 1; J.aviso(P("UM JÁ FOI! FALTA O OUTRO!", "ONE DOWN! ONE TO GO!")); } }
  passo() { this.t++; if (this.est !== "luta" || this.vd <= 0) return; const [a, b] = this.par; if (b.est === "espera" && (this.t > 1100 || a.vd < a.vidaMax * .45) && this.t > 60) b.entra(); if (this.t % 150 === 0) { const o = this.par[1 - this.vez]; if (o.vd > 0 && o.est !== "espera") this.vez = 1 - this.vez; } }
  desenhar() {}
}
class Carno extends Bicho {
  constructor(x, y, par, i) { super(x, y, 22, 52, 1e9); Object.assign(this, { par, i, chefe: true, grande: true, est: "espera", dir: -1 }); this.vidaMax = [5, 7, 10][J.dif]; this.vd = this.vidaMax; }
  entra() { this.est = "entra"; this.t = 0; Som.fx("carno"); J.trem(6); if (this.i) { this.x = lim(J.jog.x + (J.jog.x > (J.trava[0] + J.trava[1]) / 2 ? -110 : 110), J.trava[0] + 50, J.trava[1] - 50); jorra(this.x, this.y + 20, 24, 3, ["#90909c", "#ceceea", "#57575f"]); J.aviso(P("O OUTRO VEIO PELO TETO!", "THE OTHER ONE CAME THROUGH THE CEILING!")); } }
  partes() { return [[this.x, this.y, 26, 50], [this.x + this.dir * 46, this.y - 14, 18, 46]]; }
  get fora() { return this.vd <= 0; }
  levar(t, f, dir) {
    if (this.est === "espera" || this.vd <= 0) return false; if (t === "flash" || t === "rede") { this.est = "tonta"; this.t = 0; this.pisca = 8; if (t === "rede") this.redeT = 110; return true; } this.vd -= Math.min(f, 3) * (this.est === "tonta" ? 1.6 : 1); this.pisca = 7; if (t !== "dardo") Som.fx("acerto"); if (this.vd <= 0) { this.vd = 0; this.dorme = 1e9; this.est = "dormindo"; this.t = 0; J.dormiram++; Som.fx("carno"); this.par.caiuUm(); } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.redeT > 0) this.redeT--; const j = J.jog, dx = j.x - this.x, e = this.est, v = [.76, 1, 1.14][J.dif], vai = n => { this.est = n; this.t = 0; }, minha = this.par.vez === this.i || this.par.par[1 - this.i].vd <= 0;
    if (e === "espera") return; if (this.vd <= 0) { this.vx = aprox(this.vx, 0, .2); this.grav(); if (this.t % 60 === 30) J.zzz(this.x + this.dir * 40, this.y - 22); return; } if (J.trava) this.x = lim(this.x, J.trava[0] + 30, J.trava[1] - 30);
    if (e === "entra") { this.vx = 0; this.grav(); this.encara(dx); if (this.chao && !this.bateu) { this.bateu = true; J.trem(7); Som.fx("pedra"); } if (this.t > 66) vai("anda"); return; }
    if (e === "tonta") { this.vx = aprox(this.vx, 0, .15); this.grav(); if (this.t > 115) vai("anda"); return; }
    if (e === "cisca") { this.vx = 0; this.encara(dx); this.grav(); if (this.t % 13 === 0) { J.fx(14, this.x - this.dir * 18, this.y - 2); Som.fx("caixa", .1); } if (this.t > 60 / v) { vai("corre"); Som.fx("carno"); } return; }
    if (e === "corre") { this.vx = this.dir * 3.5 * v; this.grav(); this.an += .3; if (this.t % 8 === 0) J.fx(14, this.x - this.dir * 24, this.y - 2); if (this.toca(30, 32) && Math.sign(dx) === this.dir && j.ferir(16, this.x, true)) { vai("volta"); this.t = -40; return; } const fim = J.trava && (this.x <= J.trava[0] + 34 || this.x >= J.trava[1] - 34); if (this.parede || fim) { vai("tonta"); this.vx = -this.dir * 2; this.vy = -2; J.trem(7); Som.fx("pedra"); J.novo(new Produtos(this.x + this.dir * 20, this.y)); return; } if (this.t > 86) vai("volta"); return; }
    if (e === "salta") { this.grav(); if (this.toca(26, 44) && j.ferir(14, this.x, true)) this.vx *= -.3; if (this.chao && this.t > 5) { vai("volta"); J.trem(4); } return; }
    if (e === "volta") { this.vx = 0; this.grav(); if (this.t > 46 / v) vai("anda"); return; }
    if (e === "morde") { this.vx = 0; this.grav(); if (this.t === 12) { Som.fx("morde"); if (Math.abs(j.x - (this.x + this.dir * 50)) < 34 && j.y > this.y - 50 && j.y - j.alt < this.y) j.ferir(14, this.x); } if (this.t > 34) vai("volta"); return; }
    this.encara(dx); const a = Math.abs(dx), alvo = minha ? 60 : 150; this.vx = a > alvo + 14 ? this.dir * 1.5 * v : a < alvo - 40 && !minha ? -this.dir * 1.2 : 0; this.grav(); this.an += Math.abs(this.vx) * .06; if (!minha) { if (this.t % 200 === 150) { Som.fx("carno"); this.rug = 30; } if (this.rug > 0) this.rug--; return; }
    if (a < 66 && Math.abs(j.y - this.y) < 40 && this.t > 20) vai("morde"); else if (j.y < this.y - 46 && a < 150 && this.t > 60) { vai("salta"); this.vy = -7; this.vx = lim(dx / 40, -3.4, 3.4); this.chao = false; Som.fx("carno"); } else if (this.t > 90 / v && j.y > this.y - 46) vai("cisca");
  }
  desenhar(c) { const e = this.est; if (e === "espera") return; let q; if (this.vd <= 0) q = 15; else if (e === "tonta") q = 14; else if (e === "entra") q = this.chao ? 9 : 11; else if (this.rug > 0) q = 9; else if (e === "cisca") q = this.t % 13 < 7 ? 10 : 8; else if (e === "corre") q = Math.floor(this.an) % 8; else if (e === "salta") q = 11; else if (e === "morde") q = this.t < 14 ? 12 : 13; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 1.4) % 8; else q = 8; spr("carno", q, this.x - c.x, this.y - c.y + 2, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); if (e === "tonta") spr("fx", 5, this.x - c.x + this.dir * 44, this.y - c.y - 48, (J.t >> 3) & 1, { esc: .7 }); if (this.redeT > 0) spr("fx", 11, this.x - c.x, this.y - c.y + 6, false, { esc: 1.8, alfa: .9 }); }
}
class Produtos { // latas e caixas caem da prateleira quando um deles bate nela
  constructor(x, y) { Object.assign(this, { x, y, t: 0 }); for (let i = 0; i < 7; i++) jorra(x + sorte(-30, 30), y - sorte(60, 120), 2, 1.4, J.mapa.cacos || ["#ce1f1f", "#ffce34", "#349034", "#3490ce", "#ffffff"], { tam: 4, vida: 60 }); if (Math.random() < .5) J.novo(new Item(x - Math.sign(x - J.jog.x) * 40, y - 100, Math.random() < .5 ? 0 : 7, { cai: 1 })); Som.fx("quebra"); }
  passo() { this.morto = true; } desenhar() {}
}
class Surpresa { // geladeira ou monte de produtos que se mexe e solta um Compy
  constructor(x, y, o) { Object.assign(this, { x, y, o: o.obj, solta: o.solta, n: o.n || 1, raio: o.raio || 40, est: 0, t: 0 }); }
  passo() { this.t++; const j = J.jog; if (this.est === 0) { if (Math.abs(j.x - this.x) < this.raio && Math.abs(j.y - this.y) < 50 && j.est !== "morto") { this.est = 1; this.t = 0; } return; } if (this.est !== 1) return; if (this.t % 10 === 0) { Som.fx("caixa"); jorra(this.x, this.y - 20, 2, 1, ["#ffffff", "#ffce34", "#ce1f1f"]); } if (this.t < 46) return; this.est = 2; Som.fx("quebra"); jorra(this.x, this.y - 26, 14, 2.6, ["#ce1f1f", "#ffce34", "#349034", "#3490ce", "#ffffff"], { tam: 3, vida: 50 }); for (let i = 0; i < this.n; i++) { const e = CRIAR[this.solta]({ X: this.x + i * 10, Y: this.y - 24 }); e.vy = -4; e.vx = (i ? 1 : -1) * 1.6; e.tonto = 30; J.novo(e); } }
  desenhar(c) { const s = this.est === 1 ? (J.t & 2 ? 2 : -2) : 0; spr("obj_mercado", this.o, this.x - c.x + s, this.y - c.y + 2); if (this.o === 6 && this.est === 2) { V.c.fillStyle = "#081018"; V.c.fillRect(Math.round(this.x - c.x) + 2, Math.round(this.y - c.y) - 66, 22, 50); V.c.fillStyle = "#74ceff"; V.c.fillRect(Math.round(this.x - c.x) + 2, Math.round(this.y - c.y) - 66, 22, 1); } }
}
class Apagao { // a luz cai neste trecho: só dá para ver perto de quem joga, e olhos amarelos piscam no escuro
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, k: 0, t: 0, largo: true, sempre: true, naFrente: true, txt: o.txt, mudo: o.mudo }); }
  passo() { this.t++; const d = J.jog.x > this.x0 && J.jog.x < this.x1; if (d && !this.viu) { this.viu = true; if (!this.mudo) { Som.fx("choque", .4); Som.fx("quebra"); } J.aviso(this.txt || P("A LUZ CAIU! FIQUE PERTO DA SUZY!", "THE LIGHTS WENT OUT! STAY CLOSE TO SUZY!")); } this.k = aprox(this.k, d ? 1 : 0, .025); }
  desenhar(c) {
    if (this.k <= 0) return; const j = J.jog, X = j.x - c.x, Y = j.y - c.y - 24, k = V.c, B = 8, luz = [[X, Y, 74]]; if (J.suzy) luz.push([J.suzy.x - c.x, J.suzy.y - c.y - 10, 34]);
    for (let y = 0; y < V.H; y += B) { let ini = 0, ant = -1; for (let x = 0; x <= V.W; x += B) { let n = -1; if (x < V.W) { let f = 9; for (const [a, b, r] of luz) f = Math.min(f, Math.hypot(x + 4 - a, y + 4 - b) / r); n = Math.round(lim((f - .72) * 26, 0, 15) * this.k); } if (n !== ant) { if (ant > 0) { k.fillStyle = xadrez(ant, "#020408"); k.fillRect(ini, y, x - ini, B); } ini = x; ant = n; } } }
    for (const e of J.ents) if (e.inimigo && !e.fora && !(e.dorme > 0) && (J.t + (e.x | 0)) % 130 > 12) { const x = Math.round(e.x - c.x + (e.dir || 1) * e.mw), y = Math.round(e.y - c.y - e.alt * .8); if (x < 0 || x > V.W) continue; k.fillStyle = "#ffee74"; k.fillRect(x, y, 2, 1); k.fillRect(x - (e.dir || 1) * 4, y, 1, 1); }
  }
}
