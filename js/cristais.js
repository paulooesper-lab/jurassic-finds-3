// Fase 10: a Selva dos Cristais. Louva-a-deus que fica reto igual a tronco (e às vezes guarda uma larva), as bases dos mercenários que andam sobre quatro pernas, o lança-chamas e o Garrachifre
"use strict";
Object.assign(CAPA, { 22: { arma: 46, fim: 50, espera: 125, ve: 165 }, 23: { arma: 46, fim: 34, espera: 150, ve: 195 } }); MULHER[23] = 1;
const ROXO_K = ["#c070ff", "#7c34c8", "#f0d0ff", "#4c1c84"], ROSA_K = ["#ff5a9c", "#c81c5c", "#ffc0dc", "#7c1038"], CASCA_K = ["#8c7858", "#5c4c34", "#b8a47c", "#3a3020"], FERRO_K = ["#ffc83c", "#6c7468", "#c8d0c0", "#2c342c"];
const jaFoiKi = (e, f) => jaPassou(e, f) || new Nada_();

// ------------------------------------------------------------------ a base que anda: quatro pernas, um convés e o acampamento em cima
const pernaKi = (x, y, q, vira) => spr("bperna", q, x, y, vira);
function cascoKi(x, y, chao, an, cab) { // x, y = meio e topo do convés na tela
  if (x < -330 || x > V.W + 330) return; const P = [-128, -52, 46, 126]; for (let i = 0; i < 4; i++) { const f = an == null ? 1 : Math.sin(an + i * Math.PI / 2 * 3), so = an == null ? 0 : Math.max(0, f) * 9; pernaKi(x + P[i] + (an == null ? 0 : Math.cos(an + i * Math.PI / 2 * 3) * 9), chao - so, an != null && f > .3 ? 2 : 1, i > 1); }
  spr("bperna", 0, x, y + 69); if (cab != null) spr("bperna", 3, x + cab, y + 1);
}
class CascoKi { // a base parada: o piso de verdade é do mapa
  constructor(x, y, o) { Object.assign(this, { x, y, g: o.g * T, cab: o.cab, largo: true, longe: true }); }
  passo() { }
  desenhar(c) { cascoKi(this.x - c.x, this.y - c.y, this.g - c.y + 3, null, this.cab); }
}
class BaseKi { // a base que anda com a gente em cima
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, y0: y, X1: o.ate * T, g: o.g * T, cab: o.cab, on: o.on || [], i: 0, v: 0, est: 0, t: 0, an: 0, fora: 0, pw: 160, pa: 0, dx: 0, dy: 0, plataforma: true, troca: true, largo: true, sempre: true }); if (J.jog && J.jog.x > this.X1 + 120) { this.x = this.X1; this.est = 2; this.i = 99; } }
  passo() {
    const j = J.jog, em = j.plat === this, x = this.x, y = this.y; this.t++; this.fora = em ? 0 : this.fora + 1;
    if (this.est === 0) { this.v = 0; if (em && j.x > this.x - this.pw + 60) { this.est = 1; this.t = 0; Som.fx("maquina"); J.trem(5); if (!BaseKi.disse) { BaseKi.disse = 1; J.aviso(P("A BASE ESTÁ ANDANDO! CRISTAL NA ALTURA DA CABEÇA? ABAIXE!", "THE BASE IS WALKING! CRYSTAL AT HEAD HEIGHT? DUCK!")); } } }
    else if (this.est === 1) { this.v = aprox(this.v, 1.3, .02); this.x += this.v; if (this.x >= this.X1) { this.x = this.X1; this.est = 2; this.t = 0; Som.fx("lataria"); J.trem(6); } else if (this.fora > 90) this.est = 3; if (this.i < this.on.length && this.x > this.on[this.i][0] * T) this.solta(this.on[this.i++]); }
    else if (this.est === 2) { this.v = 0; if (this.t > 60 && j.x < this.x0 - 100 && !em) this.est = 3; }
    else { this.v = -5; this.x = Math.max(this.x0, this.x - 5); if (em) this.est = 1; if (this.x <= this.x0) { this.est = 0; this.t = 0; this.i = 0; } }
    const p = Math.floor(this.an / Math.PI * 2); this.an += (this.x - x) * .034; if (Math.floor(this.an / Math.PI * 2) !== p && Math.abs(j.x - this.x) < 420) { Som.fx("passo", .2); J.trem(2); J.fx(14, this.x + [-128, 46, -52, 126][p & 3], this.g - 2); }
    this.y = this.y0 + (this.est === 1 ? Math.round(Math.sin(this.an * 2) * 1.4) : 0); this.dx = this.x - x; this.dy = this.y - y;
  }
  solta([, k]) { if (J.soCaminho) return; if (k === "l" || k === "L") { const e = J.novo(new LouvKi(this.x + this.pw - 6, this.y - 150, { dir: -1, fraco: 1, larva: k === "L", est: "plana" })); e.com = this; Som.fx("asa"); Som.fx("louva"); } else if (k === "k") { const e = J.novo(new CristKi(this.x + this.pw - 26, this.y, { dir: -1, fixo: 1 })); e.com = this; } }
  desenhar(c) { cascoKi(this.x - c.x, this.y - c.y, this.g - c.y + 3, this.an, this.cab); if (this.est === 0 && !V.tinta && J.t & 16 && J.jog.x < this.x && J.jog.x > this.x - 330) J.seta(Math.round(this.x - 40 - c.x), Math.round(this.y - c.y - 50), true); }
}
// quem está em cima da base anda junto com ela
function juntoKi(e) { const b = e.com; if (!b) return false; e.vy = 0; e.parede = false; e.chao = true; e.x = lim(e.x + e.vx + b.dx, b.x - b.pw + 18, b.x + b.pw - 18); e.y = b.y; return true; }
class GalhoKi { // lasca de cristal atravessada na altura da cabeça, no caminho da base
  constructor(x, y) { Object.assign(this, { x, y, largo: true }); }
  passo() { const j = J.jog; if (Math.abs(j.x - this.x) < 27 + j.mw && j.y > this.y && j.y - j.alt < this.y - 1 && j.est !== "morto") j.ferir(7, this.x); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -90 || x > V.W + 120) return; spr("obj_crist", 1, x, y, false, { esc: .58 }); spr("obj_crist", 1, x + 5, y - 7, true, { esc: .42 }); const d = this.x - J.jog.x; if (!V.tinta) { if (J.t % 40 < 5) { V.c.fillStyle = "#ffffff"; V.c.fillRect(Math.round(x - 18 + J.t % 40 * 6), Math.round(y - 6), 3, 2); } if (d > 0 && d < 170 && J.t & 8 && J.jog.plat instanceof BaseKi) txt(P("ABAIXE", "DUCK"), x, y - 30, "verm", 1, "c"); } }
}
class TroncoKi { // tronco altíssimo que passa por trás da base: é dele que o louva-a-deus pula
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n || 2, longe: true, largo: true }); }
  passo() { }
  desenhar(c) { const x = this.x - c.x; if (x < -30 || x > V.W + 30) return; for (let i = 0; i < this.n; i++) spr("obj_crist", 2, x, this.y - c.y + 3 - i * 92, i & 1); }
}
class ElevKi extends ChamaTo { // a gaiola de carga
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -70 || x > V.W + 70) return; const k = V.c; if (!V.tinta) for (const d of [-3, 2]) { k.fillStyle = "#1c2024"; k.fillRect(Math.round(x + d), Math.round(y - 330), 2, 204); k.fillStyle = "#7c8880"; for (let i = 0; i < 204; i += 6) k.fillRect(Math.round(x + d), Math.round(y - 330 + i), 1, 3); } spr("obj_cristb", 0, x, y + 6); }
}

// ------------------------------------------------------------------ cristais do cenário: chão espetado, laje que quebra, flor que toca e joga para cima, parede rosa
class ChaoKi { // o buraco cheio de pontas
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, largo: true, longe: true }); }
  passo() { }
  desenhar(c) { const a = Math.max(0, Math.floor((c.x - this.x0 - 30) / 21)), b = Math.min((this.x1 - this.x0) / 21, (c.x + V.W + 30 - this.x0) / 21); for (let i = a; i < b; i++) { const X = this.x0 + 10 + i * 21, h = (i * 37 + (this.x0 | 0)) % 23 / 23; if (X > this.x1 - 8) break; spr("obj_crist", 0, X - c.x, this.y - c.y + 5, i % 2 === 1, { esc: .34 + h * .2 }); if (!V.tinta && (J.t + i * 29) % 130 < 6) { V.c.fillStyle = "#ffffff"; V.c.fillRect(Math.round(X - c.x + h * 6 - 3), Math.round(this.y - c.y - 18 - h * 12), 2, 2); } } }
}
class QuebraKi extends Quebra { // laje fina: treme e se desfaz
  passo() { const a = this.atravessa, t = this.t; super.passo(); if (!a && t === 0 && this.t === 1) Som.fx("vidro", .3); if (!a && this.atravessa) { Som.fx("vidro"); jorra(this.x, this.y, 16, 2.4, ["#58f0f0", "#1c98a8", "#e0ffff"], { tam: 3, vida: 46 }); } if (a && !this.atravessa) J.fx(14, this.x, this.y); }
  desenhar(c) { if (this.atravessa && this.t < -34) return; const tr = this.t > 0 ? (J.t & 2 ? 1 : -1) : 0; spr("obj_crist", 1, this.x - c.x + tr, this.y - c.y + 8, false, { esc: this.pw * 2 / 108 }); if (this.t > 0 && !V.tinta) { V.c.fillStyle = "#0c5468"; for (const d of [-10, 2, 12]) V.c.fillRect(Math.round(this.x - c.x + d + tr), Math.round(this.y - c.y), 1, 6); } }
}
class SinoKi extends BrotoBr { // flor-sino: cada pulo é uma nota
  constructor(x, y) { super(x, y); this.pa = 42; }
  lanca(j) { Object.assign(j, { vy: -8.3, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 20; Som.fx("mola", .5); Som.fx("sino"); jorra(this.x, this.y - 40, 12, 2.2, ["#58f0f0", "#e0ffff", "#1c98a8"], { tam: 2, vida: 30 }); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y + 3), e = 1 + Math.sin(this.t / 20 * Math.PI) * .34; if (!V.tinta && J.t & 32) halo(x, y - 30, 22, "#0c5468"); k.save(); k.translate(x, y); k.scale(1 / Math.sqrt(e), e); spr("obj_crist", 6, 0, 0); k.restore(); }
}
class ParedeKi { // parede de cristal rosa: qualquer arma quebra, mas o fogo racha muito mais rápido
  constructor(x, y, o) { Object.assign(this, { x, y, hp: 9, H: 9, tr: 0, cor: ROSA_K, som: "vidro", q: o && o.q, largo: true, sempre: true, mw: 40, alt: 92 }); if (J.semParede) this.foi = 1; }
  partes() { return this.foi ? [] : [[this.x, this.y, 42, 92]]; }
  levar(t, f) {
    if (this.foi) return false; this.hp -= t === "fogo" ? f * 3 : Math.min(f, 5); this.tr = 8; if (t !== "fogo" || J.t % 9 === 0) { Som.fx(this.som, .2); jorra(this.x + sorte(-30, 30), this.y - sorte(10, 80), 4, 2, this.cor, { tam: 2, vida: 30 }); }
    if (t !== "fogo" && this.som === "vidro" && !ParedeKi.disse) { ParedeKi.disse = 1; J.aviso(P("CRISTAL DURO! COM FOGO ELE RACHA MAIS DEPRESSA.", "TOUGH CRYSTAL! FIRE CRACKS IT FASTER.")); }
    if (this.hp <= 0) { this.foi = 1; J.trem(9); Som.fx("vidro"); Som.fx("quebra"); J.pontos += 5; for (let i = 0; i < 4; i++) jorra(this.x + (i - 1.5) * 20, this.y - 20 - i * 16, 14, 4, this.cor, { tam: 4, vida: 60 }); if (this.q != null) J.novo(new Item(this.x, this.y - 40, this.q, { cai: 1 })); } return true;
  }
  passo() { if (this.tr > 0) this.tr--; if (this.foi) return; const j = J.jog, d = j.x - this.x, L = 34 + j.mw; if (Math.abs(d) < L && j.y > this.y - 190 && j.y < this.y + 20 && j.est !== "morto") { j.x = this.x + (Math.sign(d) || -1) * L; if (j.vx * d < 0) j.vx = 0; } } // segura a pessoa sem virar bloco do mapa
  desenhar(c) { if (this.foi) return; const x = this.x - c.x + (this.tr ? (J.t & 2 ? 1 : -1) : 0), y = this.y - c.y + 3; spr("obj_crist", 4, x, y); if (V.tinta) return; const n = Math.floor((1 - this.hp / this.H) * 9), k = V.c; k.fillStyle = "#4c0824"; for (let i = 0; i < n; i++) { let a = x - 30 + i * 31 % 62, b = y - 76 + i * 23 % 50; for (let q = 0; q < 6; q++) { k.fillRect(Math.round(a), Math.round(b), 2, 4); a += (q + i) % 2 ? 3 : -2; b += 4; } } }
}
class ArmarKi { // o armário aberto: o lança-chamas e os galões
  constructor(x, y) { Object.assign(this, { x, y, t: 0, cd: 0, largo: true }); }
  passo() { this.t++; if (this.cd > 0) this.cd--; const j = J.jog, a = FOGO3; if (this.cd || !j.muni || Math.abs(j.x - this.x) > 20 + j.mw || Math.abs(j.y - this.y) > 20 || (j.muni[a] || 0) > 60) return; const novo = !j.muni[a] && !J.sabeF; j.muni[a] = ARMAS[a].max; j.arma = a; j.carga = 0; J.mostraArma = 90; this.cd = 240; Som.fx("kit"); Som.fx("clique"); if (novo) { J.sabeF = 1; J.aviso(P("LANÇA-CHAMAS! SEGURE O BOTÃO DE TIRO. INSETO DE MADEIRA E CRISTAL ROSA ODEIAM FOGO.", "FLAMETHROWER! HOLD THE FIRE BUTTON. WOODEN BUGS AND PINK CRYSTAL HATE FIRE.")); } else J.aviso(P("TANQUE CHEIO!", "FULL TANK!")); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (!V.tinta && J.t & 16 && !this.cd && !(J.jog.muni && J.jog.muni[FOGO3] > 60)) halo(x + 6, y - 34, 26, "#8c4410"); spr("obj_cristb", 4, x, y); }
}
class BrocaKi { // perfuratriz: treme, desce a broca e espalha a pancada
  constructor(x, y, o) { Object.assign(this, { x, y, t: (o && o.fase) || 0, d: 0, largo: true }); }
  passo() { const j = J.jog, a = Math.abs(j.x - this.x), n = ++this.t % 190; if (n > 100 && n < 134) { this.d = -Math.min(12, (n - 100) * .5); if (n % 8 === 0 && a < 220) Som.fx("maquina", .1); } else if (n === 134) { this.d = 12; if (a < 260) { Som.fx("pedra"); J.trem(4); } jorra(this.x, this.y - 4, 14, 2.6, ROXO_K, { tam: 3, vida: 34 }); for (const s of [-1, 1]) J.novo(new Abalo(this.x + s * 16, this.y, s, { v: 2, vida: 26, dano: 7 })); if (a < 14 + j.mw && j.y > this.y - 60 && j.est !== "morto") j.ferir(9, this.x, true); } else if (n > 150) this.d = aprox(this.d, 0, .4); }
  desenhar(c) { const n = this.t % 190, x = this.x - c.x + (n > 100 && n < 134 ? J.t & 2 ? 1 : -1 : 0), y = this.y - c.y + 3; spr("obj_cristb", 5, x, y + this.d * .5); if (n > 100 && n < 134 && !V.tinta && J.t & 4) txt("!", x, y - 104, "verm", 1, "c"); }
}

// ------------------------------------------------------------------ o louva-a-deus que se finge de tronco
class LouvKi extends Bicho {
  constructor(x, y, o) { o = o || {}; super(x, y, 24, 66, o.fraco ? 2.6 : 4); Object.assign(this, { est: o.est || "tronco", larva: o.larva, folga: 0, k: x * 3 % 170 | 0, escondido: (o.est || "tronco") === "tronco", raio: o.raio || 62, largo: true, raioR: 100, x0: x }); this.dir = o.dir || -1; }
  grav() { if (!juntoKi(this)) super.grav(); }
  beira(d, n) { return this.com ? Math.abs(this.x + d * 30 - this.com.x) > this.com.pw - 14 : super.beira(d, n); }
  partes() { return this.est === "tronco" ? [[this.x, this.y, 8, 90]] : this.est === "vazio" ? [] : this.dorme > 0 ? [[this.x, this.y, 50, 22]] : [[this.x, this.y, 34, 66]]; }
  levar(t, f, d) {
    if (this.est === "vazio" || this.larvaT > 0) return false; const tr = this.est === "tronco"; if (tr) { this.abre(); f *= 1.4; } if (t === "fogo") { f *= 1.8; if (!this.fora && !/medo|abre/.test(this.est)) { espera_(this, "medo"); Som.fx("louva", .4); } }
    const ok = super.levar(t, f, d); if (tr && this.est !== "abre" && !this.fora) this.est = "abre"; return ok;
  }
  abre() { this.escondido = false; espera_(this, "abre"); this.dir = Math.sign(J.jog.x - this.x) || this.dir; Som.fx("louva"); jorra(this.x, this.y - 50, 12, 2, CASCA_K, { tam: 2, vida: 40 }); if (!LouvKi.disse) { LouvKi.disse = 1; J.aviso(P("NÃO ERA TRONCO! ERA UM LOUVA-A-DEUS!", "THAT WAS NOT A TRUNK! IT WAS A MANTIS!")); } }
  adormecer(n) { this.escondido = false; super.adormecer(n); if (this.larva && !this.larvaT) { this.larvaT = 1; this.dorme = 1e9; } }
  passo() {
    if (this.est === "vazio") { this.t++; this.vx = 0; this.grav(); return; }
    if (this.larvaT > 0 && this.dorme > 0) { // dormiu, mas alguma coisa mexe lá dentro
      this.vx = aprox(this.vx, 0, .2); this.grav(); this.t++; if (this.pisca > 0) this.pisca--; const n = ++this.larvaT; if (n === 74) { Som.fx("chacoalha"); if (!LarvKi.disse) { LarvKi.disse = 1; J.aviso(P("ELE COMEÇOU A TREMER... TEM ALGUMA COISA AÍ DENTRO!", "IT STARTED TO SHAKE... SOMETHING IS IN THERE!")); } } if (n > 74 && n % 17 === 0) Som.fx("chacoalha", .4); if (n < 150) return;
      this.larvaT = 0; this.est = "vazio"; this.dorme = 0; this.inimigo = false; Som.fx("quebra"); Som.fx("larva"); J.trem(4); jorra(this.x, this.y - 18, 22, 3, CASCA_K, { tam: 3, vida: 50 }); const l = J.novo(new LarvKi(this.x, this.y - 14, { dir: Math.sign(J.jog.x - this.x) || 1 })); l.est = "nasce"; l.vy = -4.4; l.vx = -l.dir * .8; l.volta_ = this.com; return;
    }
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "tronco") { this.vx = 0; this.grav(); if (a < this.raio && Math.abs(j.y - this.y) < 70 && !J.calmos && j.est !== "morto") this.abre(); return; }
    if (e === "plana") { const b = this.com; this.an += .3; this.vy = Math.min(2.4, this.vy + .08); this.y += this.vy; this.x += b ? b.dx - .9 : -.9; if (b && this.y >= b.y) { this.y = b.y; espera_(this, "abre"); J.trem(3); Som.fx("pouso"); } else if (!b) { const p = J.mapa.piso(this.x, this.y - 4, this.y + 3, true, true); if (p != null) { this.y = p; espera_(this, "abre"); } } return; }
    if (e === "abre") { this.vx = 0; this.grav(); if (this.t > 46 / v) espera_(this, "cerca"); return; }
    if (e === "medo") { this.dir = Math.sign(dx) || 1; this.vx = this.beira(-this.dir) || this.parede ? 0 : -this.dir * 1.1; this.grav(); if (this.t > 34) espera_(this, "cerca"); return; }
    if (e === "mira") { this.vx = 0; if (this.t < 16) this.encara(dx, 8); this.grav(); if (this.t > 40 / v) { espera_(this, "golpe"); Som.fx("lanca"); } return; }
    if (e === "golpe") { this.vx = this.t < 7 && !this.beira(this.dir) ? this.dir * 1.8 : 0; this.grav(); const q = dx * this.dir; if (this.t < 9 && q > -8 && q < 84 + j.mw && j.y > this.y - 60 && j.y - j.alt < this.y - 31) j.ferir(7, this.x, true); if (this.t > 16) espera_(this, "volta"); return; }
    if (e === "volta") { this.vx = 0; this.grav(); if (this.t > 58 / v) { espera_(this, "cerca"); this.folga = J.t + 20; } return; }
    if (a > 330 && !this.com) { this.est = "tronco"; this.escondido = true; this.acum = 0; return; }
    this.encara(dx, 14); this.vx = a < 62 || this.parede || this.beira(this.dir) || Math.abs(this.x + this.dir * 3 - this.x0) > 170 && !this.com ? 0 : this.dir * 1.05 * v; this.grav(); this.an += Math.abs(this.vx) * .055; if (this.t > 24 && J.t > this.folga && a < 84 && Math.abs(j.y - this.y) < 60 && this.chao && !J.calmos) espera_(this, "mira");
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x, y = this.y - c.y + 3, n = this.larvaT || 0; if (e === "vazio") return spr("louva", 15, x, y, this.dir < 0);
    if (n) { const s = n > 74 ? (n & 2 ? 2 : -2) : 0; if (n > 74 && !V.tinta && n & 8) halo(x, y - 12, 26, "#6c5808"); spr("louva", n > 74 && n & 8 ? 14 : 13, x + s, y - (n > 74 ? n >> 1 & 1 : 0), this.dir < 0); return; }
    if (e === "tronco" && !(this.dorme > 0) && !(this.tonto > 0)) { spr("louva", (J.t + this.k) % 170 < 30 ? 1 : 0, x, y, this.dir < 0); return; }
    const q = this.dorme > 0 ? 13 : this.tonto > 0 ? 12 : e === "abre" ? (t < 12 ? 2 : 3) : e === "plana" ? 3 : e === "medo" ? 11 : e === "mira" ? 8 : e === "golpe" ? 9 : e === "volta" ? 10 : 4 + (Math.floor(this.an * 3) & 3); this.ponto("louva", q, { x: c.x + (e === "mira" ? Math.sin(t) * .8 : 0), y: c.y - 3 }, false, e === "golpe" ? { giro: this.dir * .2 } : undefined);
  }
}
class LarvKi extends Bicho { // a larva que sai dele: se enrola e rola, ou se encolhe e pula
  constructor(x, y, o) { super(x, y, 24, 28, 3); Object.assign(this, { folga: 0, raioR: 60, n: 0, largo: true, dir: (o && o.dir) || -1 }); }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est, b = this.volta_;
    if (e === "nasce") { this.vy += .24; this.x += this.vx + (b ? b.dx : 0); const p = b ? b.y : J.mapa.piso(this.x, this.y - 2, this.y + this.vy + 2, true, true); this.y += this.vy; if (this.vy > 0 && p != null && this.y >= p - 2) { this.y = p; this.vy = 0; this.vx = 0; if (b) this.com = b; espera_(this, "ergue"); this.t = -16; Som.fx("pouso"); } return; }
    if (e === "ergue") { this.vx = 0; this.encara(dx, 6); this.grav(); if (this.t === 1) Som.fx("larva", .3); if (this.t > 30 / v) espera_(this, ++this.n % 2 ? "rola" : "mola"); return; }
    if (e === "mola") { this.vx = 0; this.encara(dx, 6); this.grav(); if (this.t > 24 / v) { espera_(this, "salta"); this.sx = lim(dx / 40, -2.6, 2.6); this.vy = -4.4; this.chao = false; this.y -= 2; this.y9 = this.y; Som.fx("mola", .3); } return; }
    if (e === "salta") { this.dir = Math.sign(this.sx) || this.dir; if (b) { this.vy += .24; this.y9 += this.vy; this.x += this.sx + b.dx; this.y = this.y9; if (this.y >= b.y && this.vy > 0) { this.y = b.y; this.vy = 0; this.chao = true; espera_(this, "volta"); } } else { this.vx = this.sx; this.grav(); if (this.chao && this.t > 4) espera_(this, "volta"); } if (this.toca(26, 28)) j.ferir(8, this.x); if (this.t > 120) espera_(this, "volta"); return; }
    if (e === "rola") { this.vx = this.t < 10 ? 0 : this.parede || this.beira(this.dir, 6) ? 0 : this.dir * 2.6 * v; this.grav(); this.an += this.vx * .05; if (this.t % 9 === 0) Som.fx("rola", .1); if (this.t > 10 && this.toca(20, 40)) { if (j.ferir(8, this.x)) { espera_(this, "volta"); return; } } if (this.t > 66 || this.t > 12 && !this.vx) espera_(this, "volta"); return; }
    if (e === "volta") { this.vx = aprox(this.vx, 0, .2); this.grav(); if (this.t > 64 / v) { espera_(this, "ronda"); this.folga = J.t + 26; } return; }
    if (J.t > this.folga && this.ve(190, 60) && this.chao && !J.calmos) { espera_(this, "ergue"); return; } this.ronda(.55);
  }
  grav() { if (!juntoKi(this)) super.grav(); }
  beira(d, n) { return this.com ? Math.abs(this.x + d * 28 - this.com.x) > this.com.pw - 14 : super.beira(d, n); }
  adormecer(n) { super.adormecer(n); if (this.volta_ && !this.com) { this.com = this.volta_; } }
  desenhar(c) { const e = this.est; if (!(this.dorme > 0) && !(this.tonto > 0) && (e === "rola" && this.t > 6 || e === "nasce")) { spr("larva", 7, this.x - c.x, this.y - c.y + 3, this.dir < 0, { giro: e === "nasce" ? this.t * .2 : this.an * 1.3 }); return; } this.ponto("larva", this.dorme > 0 ? 10 : this.tonto > 0 ? 9 : e === "ergue" ? 4 : e === "mola" ? 5 : e === "salta" ? 6 : e === "rola" ? 5 : e === "volta" ? 0 : Math.floor(this.an * 3) & 3, { x: c.x, y: c.y - 3 }); }
}

// ------------------------------------------------------------------ os mercenários da mina: ele bate a britadeira no chão, ela joga cristal que estoura
class MineKi extends Capan {
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 22 })); }
  grav() { if (!juntoKi(this)) super.grav(); }
  solta() { Som.fx("maquina", .3); Som.fx("pedra", .3); J.trem(4); jorra(this.x + this.dir * 8, this.y - 4, 12, 2.4, ROXO_K, { tam: 3, vida: 30 }); J.novo(new Abalo(this.x + this.dir * 18, this.y, this.dir, { v: 2.4, vida: 56, dano: 7 })); }
}
class CristKi extends Capan {
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 23 })); }
  grav() { if (!juntoKi(this)) super.grav(); }
  solta(dx, a, j) { Som.fx("lanca", .5); J.novo(new BolaKi(this.x + this.dir * 14, this.y - 42, lim(j.x + j.vx * 12, this.x - 230, this.x + 230), this.com ? this.com.y : j.y, this.com)); }
}
class BolaKi { // bola de cristal: cai na marca e espalha lascas
  constructor(x, y, X, Y, com) { const n = 48; Object.assign(this, { x, y, X, Y, n, com, t: 0, vx: (X - x) / n, vy: (Y - 8 - y) / n - .2 * n / 2, proj: true, sempre: true }); if (!com) { const p = J.mapa.piso(X, Y - 60, Y + 90, true, true); if (p != null) { this.Y = p; this.vy = (p - 8 - y) / n - .2 * n / 2; } } }
  passo() { this.t++; const b = this.com ? this.com.dx : 0; this.X += b; if (this.fim) { if (this.t > this.n + 14) this.morto = true; return; } this.vy += .2; this.x += this.vx + b; this.y += this.vy; if (this.t > 8 && acertou(this, 7, 14)) { J.jog.ferir(6, this.x); return this.bum(); } if (this.t >= this.n) this.bum(); }
  bum() { this.fim = 1; this.t = this.n; Som.fx("vidro"); J.trem(2.5); jorra(this.x, this.y, 14, 3, ROXO_K, { tam: 3, vida: 36 }); const j = J.jog; if (Math.abs(j.x - this.x) < 22 + j.mw && Math.abs(j.y - this.Y) < 34 && j.est !== "morto") j.ferir(6, this.x); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.fim) { sprM("coisc", 5, x, y - 6, false, { esc: .5 + (this.t - this.n) * .05, alfa: 1 - (this.t - this.n) / 16 }); return; } if (!V.tinta) { if (J.t & 4) { V.c.fillStyle = "#e08cff"; for (const d of [-16, -6, 4, 14]) V.c.fillRect(Math.round(this.X - c.x) + d, Math.round(this.Y - c.y) - 2, 6, 2); } halo(x, y, 13, "#5c1c8c"); } sprM("coisc", 4, x, y, false, { giro: this.t * .15 }); }
}

// ------------------------------------------------------------------ Coahuilaceratops: os maiores chifres da turma. Quando erra, espeta a árvore
Object.assign(FERA, {
  coahu: { mw: 34, alt: 88, res: 1e9, v: 1.3, cor: 3.9, dano: 12, cab: [66, 58], corpo: 84, vida: [26, 42, 44], couro: .7, voz: "coahu", voz2: "coahu2", nome: P("COAHUILACERATOPS", "COAHUILACERATOPS"), q: CHQ },
  garra: { mw: 38, alt: 104, res: 1e9, v: 1, cor: 3, dano: 13, cab: [62, 90], corpo: 86, vida: [72, 92, 84], couro: .55, voz: "garra", voz2: "garra2", nome: P("GARRACHIFRE", "CLAWHORN"), q: CHQ }
});
class CoahuKi extends Chefao {
  constructor(x, y, o) { super(x, y, "coahu", { fim: b => b.dormiuK() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], y0: y, calma: 56, semCauda: 1, margem: 88, largo: true, sempre: true, lascas: CASCA_K, seq: -1, avisoCorre: P("ELE VAI CORRER! SUBA NA LAJE E DEIXE ELE ESPETAR A ÁRVORE!", "HE IS GOING TO CHARGE! GET ON THE SLAB AND LET HIM SPEAR THE TREE!") }); }
  get fora() { return this.vd <= 0; }
  levar(t, f, d) { if (this.est === "espera") return false; if (this.est === "presa" && this.vd > 0) { this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") this.est = "presa"; return ok; } return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && this.est !== "espera") muniCai(this); super.passo(); }
  e_espera(dx, a, v, j) { if (j.x < this.A[0] + 150 || j.x > this.A[1] || !j.chao || j.est === "morto" || Math.abs(j.y - this.y0) > 90) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 900) e.morto = true; this.escondido = false; this.x = this.A[1] + this.f.corpo + 30; this.dir = -1; espera_(this, "entra"); Som.fx("coahu2"); }
  aoEntrar() { J.aviso(P("COAHUILACERATOPS! OS CHIFRES MAIS COMPRIDOS QUE JÁ ACHARAM.", "COAHUILACERATOPS! THE LONGEST HORNS EVER FOUND.")); }
  escolhe() { return [["cisca", "chifra", "bate"], ["bate", "cisca", "chifra", "cisca"], ["cisca", "chifra", "cisca", "bate"]][this.furia][this.seq % (this.furia ? 4 : 3)]; }
  aoRugir() { if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item((J.trava[0] + J.trava[1]) / 2, J.cam.y + 10, 0, { cai: 1 })); } }
  e_corre(dx, a, v, j) {
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .22; if (this.t % 8 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(2.5); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 24) < 62 + j.mw && j.y > this.y - 40) j.ferir(this.f.dano, this.x, true);
    const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L + 10 : this.x >= J.trava[1] - L - 10) { espera_(this, "presa"); this.vx = 0; J.trem(12); Som.fx("quebra"); Som.fx("coahu2"); jorra(this.x + this.dir * (L - 4), this.y - 52, 22, 3, CASCA_K, { tam: 3, vida: 50 }); if (!this.disse) { this.disse = 1; J.aviso(P("OS CHIFRES ENTALARAM NA ÁRVORE! AGORA!", "HIS HORNS ARE STUCK IN THE TREE! NOW!")); } }
  }
  e_presa() { this.vx = 0; this.grav(); if (this.t % 26 === 0) { Som.fx("rangeg", .3); jorra(this.x + this.dir * 80, this.y - 50, 4, 1.6, CASCA_K, { tam: 2, vida: 30 }); } if (this.t > [150, 122, 100][J.dif]) { espera_(this, "volta"); Som.fx("quebra"); this.vx = -this.dir * 2; } }
  q_presa() { return 15; }
  e_chifra(dx, a, v, j) { const k = Math.round(38 / v), t = this.t; if (t < k - 8) { this.encara(dx, 8); this.vx = a > 96 ? this.dir * 1.8 : 0; this.an += .1; } else this.vx = t < k + 5 ? this.dir * 1.6 : 0; this.grav(); if (t === 3) Som.fx("coahu2", .4); if (t === k) { Som.fx("lanca"); Som.fx("asa"); } const q = dx * this.dir; if (t >= k && t < k + 11 && q > -20 && q < 104 + j.mw && j.y > this.y - 112 && j.y - j.alt < this.y - 10) j.ferir(11, this.x, true); if (t > k + 40) espera_(this, "cansa"); }
  q_chifra() { const k = Math.round(38 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 13 : this.t < k + 26 ? 14 : 8; }
  e_bate(dx, a, v) { const k = Math.round(42 / v), t = this.t; this.vx = 0; this.grav(); if (t < k) this.encara(dx, 10); if (t === 4) Som.fx("coahu", .3); if (t === k) { J.trem(9); Ctl.vibra(90); Som.fx("estrondo", .4); Som.fx("pedra"); for (const d of [-1, 1]) J.novo(new Abalo(this.x + this.dir * 24 + d * 30, this.y, d, { dano: 9, v: 2.5 * v, vida: 80 })); } if (t > k + 34) espera_(this, "cansa"); }
  q_bate() { return this.t < Math.round(42 / (vel_() * (1 + this.furia * .09))) ? 9 : 12; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [70, 56, 46][J.dif]) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : 10; }
  dormiuK() { J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new Item(this.x - this.dir * 60, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 40, J.cam.y + 10, 1, { cai: 1 })); J.aviso(P("DORMIU ENCOSTADO NOS CHIFRES. DEVE PESAR, NÉ?", "ASLEEP, LEANING ON HIS HORNS. MUST BE HEAVY, HUH?")); }
}

// ------------------------------------------------------------------ Garrachifre: garras de escavador, chifres de ceratopsídeo e cristais nas costas vermelhas
class CristalKi { // o cristal arremessado: voa em arco, finca no chão e fica. Se ele trombar num desses, é ele quem fica tonto
  constructor(x, y, X, Y) { const n = 44; Object.assign(this, { x, y, X, Y, n, t: 0, vx: (X - x) / n, vy: (Y - y) / n - .2 * n / 2, proj: true, sempre: true, cristalK: 1 }); }
  passo() {
    this.t++; if (this.fin) { if (this.t > 440) this.quebra(); return; } this.vy += .2; this.x += this.vx; this.y += this.vy; if (this.t > 8 && acertou(this, 10, 24)) { J.jog.ferir(10, this.x, true); return this.quebra(); }
    if (this.t >= this.n) { this.y = this.Y; this.x = this.X; this.fin = 1; this.t = 0; this.proj = false; J.trem(4); Som.fx("pedra"); Som.fx("vidro", .3); jorra(this.x, this.y - 6, 12, 2.6, ROSA_K, { tam: 3, vida: 34 }); const j = J.jog; if (Math.abs(j.x - this.x) < 15 + j.mw && j.y > this.y - 40 && j.est !== "morto") j.ferir(8, this.x, true); }
  }
  quebra() { this.morto = true; Som.fx("vidro"); for (let i = 0; i < 3; i++) jorra(this.x, this.y - 12 - i * 16, 9, 3.4, ROSA_K, { tam: 3, vida: 44 }); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.fin) { const tr = this.t > 380 ? (J.t & 2 ? 1 : -1) : 0; if (!V.tinta && J.t & 32) halo(x, y - 30, 26, "#6c0c34"); spr("coiscp", 2, x + tr, y + 4); return; } if (!V.tinta) { if (J.t & 4) { V.c.fillStyle = "#ff6ca4"; for (const d of [-18, -7, 4, 15]) V.c.fillRect(Math.round(this.X - c.x) + d, Math.round(this.Y - c.y) - 2, 7, 2); } halo(x, y, 20, "#6c0c34"); } sprM("coisc", this.t & 8 ? 0 : 1, x, y, this.vx < 0, { giro: Math.atan2(this.vy, Math.abs(this.vx)) * (this.vx < 0 ? -1 : 1) }); }
}
class BrotaKi { // ponta de cristal que nasce do chão, depois do aviso
  constructor(x, y, d) { Object.assign(this, { x, y, t: -(d || 0), proj: true, sempre: true }); }
  passo() { const t = ++this.t, j = J.jog; if (t === 34) { Som.fx("vidro", .3); jorra(this.x, this.y - 6, 8, 2.4, ROSA_K, { tam: 2, vida: 28 }); } if (t > 34 && t < 58 && Math.abs(j.x - this.x) < 9 + j.mw && j.y > this.y - 34 && j.est !== "morto") j.ferir(8, this.x); if (t > 84) this.morto = true; }
  desenhar(c) { const t = this.t, x = this.x - c.x, y = this.y - c.y; if (t < 0) return; if (t < 34) { if (!V.tinta) { V.c.fillStyle = t & 4 ? "#ffc0dc" : "#c81c5c"; for (let i = -9; i <= 9; i += 6) V.c.fillRect(Math.round(x + i), Math.round(y - 2 - (t + i & 3)), 3, 2); } return; } const h = t < 40 ? (t - 34) / 6 : t > 70 ? Math.max(0, 1 - (t - 70) / 14) : 1, k = V.c; k.save(); k.beginPath(); k.rect(x - 30, y - 90, 60, 91); k.clip(); spr("coiscp", 2, x, y + 4 + (1 - h) * 50, false, { esc: .8 }); k.restore(); }
}
class ChuvaKi { // cristal que cai do alto da geoda gigante, com a marca no chão
  constructor(x, y, d) { Object.assign(this, { x, Y: y, y: -999, vy: 0, t: -(d || 0), proj: true, sempre: true }); }
  passo() { const t = ++this.t; if (t < 44) return; if (t === 44) this.y = J.cam.y - 24; this.vy = Math.min(5.4, this.vy + .2); this.y += this.vy; const j = J.jog; if (Math.abs(j.x - this.x) < 9 + j.mw && this.y > j.y - j.alt && this.y - 30 < j.y && j.est !== "morto") { j.ferir(8, this.x); this.y = this.Y; } if (this.y >= this.Y) { this.morto = true; Som.fx("vidro", .3); jorra(this.x, this.Y - 6, 12, 2.8, ROSA_K, { tam: 3, vida: 34 }); } }
  desenhar(c) { const x = this.x - c.x, y = this.Y - c.y, t = this.t; if (t < 0) return; if (!V.tinta) { const w = Math.min(14, 4 + t * .2), k = V.c; k.globalAlpha = .5; k.fillStyle = "#3a0418"; k.fillRect(Math.round(x - w), Math.round(y - 2), Math.round(w * 2), 3); k.globalAlpha = 1; if (t < 44 && J.t & 4) txt("!", x, y - 24, "verm", 1, "c"); } if (t >= 44) sprM("coisc", 0, x, this.y - c.y - 14, false, { giro: Math.PI / 2, esc: .8 }); }
}
class GarrKi extends Chefao {
  constructor(x, y) { super(x, y, "garra", { caiu: P("O GARRACHIFRE DORMIU! E O CRISTAL DAS COSTAS CONTINUA ACESO.", "CLAWHORN IS ASLEEP! AND THE CRYSTALS ON ITS BACK STILL GLOW.") }); Object.assign(this, { y0: y, calma: 48, margem: 74, semCauda: 1, lascas: ROSA_K, largo: true, sempre: true, seq: -1, eng: 0, olho: .8, avisoCorre: P("ELE VAI CORRER! FIQUE ATRÁS DE UM CRISTAL FINCADO!", "HE IS GOING TO CHARGE! STAND BEHIND A STUCK CRYSTAL!") }); }
  partes() { const e = this.est, d = this.dir; return e === "entra" ? [] : e === "vira" ? [[this.x, this.y, 70, 66]] : e === "levanta" ? [[this.x, this.y, 44, 170]] : [[this.x, this.y, 50, 96], [this.x + d * 58, this.y - 22, 30, 92]]; }
  levar(t, f, d) {
    if (this.est === "levanta" && this.t > 16 && this.vd > 0) { this.eng += /flash|bomba|missil|rede/.test(t) ? 99 : f; if (this.eng > [5, 6.5, 7.5][J.dif]) { this.tomba(); return true; } }
    if (this.est === "vira") { if (/flash|rede/.test(t)) return true; this.est = "volta"; const T0 = this.t, ok = super.levar(t, f, d); if (this.est === "volta") { this.est = "vira"; this.t = T0; } return ok; } return super.levar(t, f, d);
  }
  tomba() { espera_(this, "vira"); this.vx = 0; Som.fx("garra2"); J.trem(5); if (!this.disseV) { this.disseV = 1; J.aviso(P("PERDEU O EQUILÍBRIO COM O PESO! ATIRE!", "THE WEIGHT TIPPED HIM OVER! SHOOT!")); } }
  passo() { if (this.vd > 0 && !/entra|espera/.test(this.est)) muniCai(this); super.passo(); }
  presos() { return J.ents.filter(e => e.cristalK && e.fin && !e.morto); }
  escolhe(a) { const L = [["arranca", "garrada", "cisca"], ["levanta", "arranca", "cisca", "esmaga"], ["arranca", "cisca", "levanta", "esmaga", "garrada"]][this.furia], n = L[this.seq % L.length]; if (n === "garrada" && a > 170) return "arranca"; if (n === "cisca" && !this.presos().length) { this.seq--; return "arranca"; } return n; }
  aoEntrar() { J.aviso(P("O QUE É ISSO? GARRA DE UM, CHIFRE DE OUTRO... GARRACHIFRE!", "WHAT IS THAT? CLAWS OF ONE, HORNS OF ANOTHER... CLAWHORN!")); }
  aoRugir() { const m = (J.trava[0] + J.trava[1]) / 2; this.chuvaDe((x, i) => new ChuvaKi(x, this.y0, i * 12), 2 + this.furia + (J.dif ? 1 : 0)); if (this.furia >= 1 && !this.deu) { this.deu = 1; J.novo(new Item(m, J.cam.y + 10, 7, { cai: 1 })); J.novo(new Item(m + 40, J.cam.y + 4, 21, { cai: 1 })); } if (this.furia === 2 && !this.deu2) { this.deu2 = 1; J.novo(new Item(m - 40, J.cam.y + 10, 1, { cai: 1 })); J.novo(new Item(m - 80, J.cam.y + 4, 7, { cai: 1 })); } }
  q_ruge() { return 26; }
  mao() { return [this.x + this.dir * 40, this.y - 112]; }
  e_arranca(dx, a, v, j) { // cava, puxa e joga. Um cristal no começo, três no fim
    const K = Math.round(30 / v), P0 = Math.round(26 / v), n = 1 + this.furia, t = this.t, i = Math.floor((t - K) / P0); this.vx = 0; this.grav(); if (t < K) { this.encara(dx, 10); if (t % 7 === 0) { jorra(this.x + this.dir * 56, this.y - 6, 5, 2, ROSA_K, { tam: 2, vida: 26 }); Som.fx("pedra", .1); } } if (t === 2) Som.fx("garra2", .4);
    if (t >= K && i < n && (t - K) % P0 === Math.round(P0 * .5)) { const [X, Y] = this.mao(), A = J.trava, al = lim(j.x + j.vx * 14 + (i - (n - 1) / 2) * 44 * (i % 2 ? 1 : -1), A[0] + 34, A[1] - 34); J.novo(new CristalKi(X, Y, al, this.y0)); Som.fx("lanca"); const L = this.presos(); if (L.length > 2) L[0].quebra(); } if (t > K + P0 * n + 10) espera_(this, "cansa");
  }
  q_arranca() { const v = vel_() * (1 + this.furia * .09), K = Math.round(30 / v), P0 = Math.round(26 / v), n = this.t - K; return n < 0 ? 13 : n >= P0 * (1 + this.furia) ? 12 : n % P0 < P0 * .5 ? 20 : 14; }
  e_garrada(dx, a, v, j) { const k = Math.round(36 / v), t = this.t; if (t < k - 8) { this.encara(dx, 8); this.vx = a > 104 ? this.dir * 1.6 : 0; this.an += .1; } else this.vx = t < k + 5 ? this.dir * 1.8 : 0; this.grav(); if (t === 3) Som.fx("garra2", .3); if (t === k) { Som.fx("lanca"); Som.fx("asa"); } const q = dx * this.dir; if (t >= k && t < k + 10 && q > -10 && q < 112 + j.mw && j.y - j.alt < this.y - 31 && j.y > this.y - 96) j.ferir(this.f.dano - 1, this.x, true); if (t > k + 34) espera_(this, "cansa"); }
  q_garrada() { const k = Math.round(36 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 27 : this.t < k + 18 ? 25 : 12; }
  e_esmaga(dx, a, v, j) { const k = Math.round(44 / v), t = this.t; this.vx = 0; this.grav(); if (t < k - 10) this.encara(dx, 10); if (t === 3) Som.fx("garra2"); if (t === k) { J.trem(12); Ctl.vibra(140); Som.fx("estrondo"); Som.fx("pedra"); const X = this.x + this.dir * 62, A = J.trava; if (Math.abs(j.x - X) < 40 + j.mw && j.y > this.y - 70) j.ferir(this.f.dano, this.x, true); for (let i = 0; i < 3 + this.furia; i++) { const q = X + this.dir * (52 + i * 36); if (q > A[0] + 10 && q < A[1] - 10) J.novo(new BrotaKi(q, this.y0, i * 7)); } J.novo(new Abalo(this.x - this.dir * 40, this.y, -this.dir, { v: 2.5, vida: 60, dano: 9 })); } if (t > k + 42) espera_(this, "cansa"); }
  q_esmaga() { return this.t < Math.round(44 / (vel_() * (1 + this.furia * .09))) ? 20 : 15; }
  e_levanta(dx, a, v, j) { // ergue um cristal enorme. Tiro na barriga derruba os dois
    const K = Math.round(104 / v), t = this.t; if (t === 1) { this.eng = 0; Som.fx("garra"); } if (t < 16) this.encara(dx, 6); this.vx = t > 24 && t < K - 14 && a > 120 ? this.dir * .5 : 0; this.grav(); if (t === 20 && !this.disseL) { this.disseL = 1; J.aviso(P("É PESADO DEMAIS PARA ELE. ACERTE A BARRIGA!", "IT IS TOO HEAVY FOR HIM. HIT THE BELLY!")); } if (t % 18 === 0) Som.fx("rangeg", .1);
    if (t === K) { const A = J.trava, X = lim(j.x + j.vx * 12, A[0] + 40, A[1] - 40); Som.fx("lanca"); J.trem(4); J.novo(new BlocoKi(this.x, this.y - 170, X, this.y0)); } if (t > K + 40) espera_(this, "cansa");
  }
  q_levanta() { return this.t < 14 ? 20 : this.t < Math.round(104 / (vel_() * (1 + this.furia * .09))) ? 21 : 14; }
  e_vira() { this.vx = this.t < 18 ? -this.dir * .6 : 0; this.grav(); if (this.t === 22) { J.trem(12); Som.fx("estrondo"); Som.fx("vidro"); for (let i = 0; i < 4; i++) jorra(this.x + (i - 1.5) * 20, this.y - 50, 9, 3.6, ROXO_K, { tam: 4, vida: 50 }); } if (this.t % 30 === 0) Som.fx("garra2", .2); if (this.t > [210, 178, 150][J.dif]) { espera_(this, "anda"); this.y -= 2; } }
  q_vira() { return this.t < 22 ? 22 : 23; }
  e_corre(dx, a, v, j) {
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(3); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 24) < 66 + j.mw && j.y > this.y - 40) j.ferir(this.f.dano, this.x, true);
    const c = this.presos().find(e => { const q = (e.x - this.x) * this.dir; return q > -20 && q < 74; }); if (c && this.t > 3) { c.quebra(); J.trem(12); Ctl.vibra(130); Som.fx("quebra"); espera_(this, "tonta"); this.vx = -this.dir * 1.5; if (!this.disseC) { this.disseC = 1; J.aviso(P("TROMBOU NO PRÓPRIO CRISTAL! AGORA!", "HE CRASHED INTO HIS OWN CRYSTAL! NOW!")); } return; }
    const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L) { espera_(this, "cansa"); this.vx = 0; J.trem(5); this.chuvaDe((x, i) => new ChuvaKi(x, this.y0, i * 14), 1 + this.furia); }
  }
  q_corre() { return this.t < 12 ? 24 : Math.floor(this.an * 1.5) % 8; }
  q_cisca() { return this.t & 16 ? 24 : 10; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [72, 58, 48][J.dif]) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : 12; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (!V.tinta && this.furia && this.vd > 0) halo(x - this.dir * 30, y - 74, 34 + Math.sin(J.t * .1) * 6, "#5c0c28"); super.desenhar(c); if (this.est === "levanta" && this.t > 13 && this.t < Math.round(104 / (vel_() * (1 + this.furia * .09))) || this.est === "vira" && this.t < 22) { const k = this.est === "vira" ? this.t : 0; blocoKi(x - this.dir * (4 + k * 1.4), y - 150 + k * 3 + Math.sin(this.t * .5), this.dir < 0, k * .06 * -this.dir); } }
}
const blocoKi = (x, y, vira, giro) => { if (!V.tinta) halo(x, y - 34, 40, "#3c1064"); spr("obj_crist", 0, x, y, vira, { esc: 1.05, giro }); };
class BlocoKi { // o cristal enorme: cai na marca, treme tudo para os dois lados
  constructor(x, y, X, Y) { const n = 50; Object.assign(this, { x, y, X, Y, n, t: 0, vx: (X - x) / n, vy: (Y - y) / n - .2 * n / 2, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .2; this.x += this.vx; this.y += this.vy; if (this.t > 10 && acertou(this, 22, 70)) J.jog.ferir(12, this.x, true); if (this.t >= this.n) { this.morto = true; J.trem(13); Ctl.vibra(130); Som.fx("estrondo"); Som.fx("vidro"); for (let i = 0; i < 4; i++) jorra(this.x + (i - 1.5) * 16, this.Y - 20, 10, 4, ROXO_K, { tam: 4, vida: 56 }); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 20, this.Y, d, { v: 2.4, vida: 56, dano: 9 })); } }
  desenhar(c) { if (!V.tinta && J.t & 4) { V.c.fillStyle = "#e08cff"; for (const d of [-26, -10, 6, 22]) V.c.fillRect(Math.round(this.X - c.x) + d - 4, Math.round(this.Y - c.y) - 2, 8, 2); } blocoKi(this.x - c.x, this.y - c.y, this.vx < 0, this.t * .05 * Math.sign(this.vx || 1)); }
}

// ------------------------------------------------------------------ vida de enfeite
class VidaKi {
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k, x0: x, y0: y, t: x * 7 % 300 | 0, dir: x & 1 ? 1 : -1, est: 0, largo: true, longe: o.k !== "bor" }); }
  passo() {
    this.t++; const j = J.jog, a = Math.abs(j.x - this.x), b = Math.abs(j.y - this.y), k = this.k, t = this.t; if (k === "bor") { this.x = this.x0 + Math.sin(t * .011 + this.x0) * 46; this.y = this.y0 + Math.sin(t * .05) * 14; this.dir = Math.cos(t * .011 + this.x0) > 0 ? 1 : -1; return; }
    if (k === "bes") { if (!this.est && a < 44 && b < 50) { this.est = 1; this.dir = Math.sign(this.x - j.x) || 1; Som.fx("inseto", .3); } if (this.est) { this.x += this.dir * 1.8; this.y -= 1.1; if (Math.abs(this.x - this.x0) > 400) this.morto = true; } return; } if (k === "cara") { this.x += .04 * this.dir; if (Math.abs(this.x - this.x0) > 26) this.dir *= -1; return; } if (k === "lag") { if (t % 240 < 50) { this.y += this.dir * .5; if (Math.abs(this.y - this.y0) > 18) this.dir = Math.sign(this.y0 - this.y); } return; }
    if (k === "anq" || k === "sau") { const n = t % 520; this.anda = n < 260; if (this.anda) { this.x += this.dir * (k === "sau" ? .34 : .22); if (Math.abs(this.x - this.x0) > 44) this.dir = Math.sign(this.x0 - this.x); } } if (k === "cor" && t % 200 === 0) this.dir = Math.sign(j.x - this.x) || 1;
  }
  desenhar(c) { const x = this.x - c.x, t = this.t, k = this.k; if (x < -60 || x > V.W + 60) return; const n = t % 520, q = k === "bor" ? [0, 1, 2, 1][t >> 2 & 3] : k === "lag" ? 3 : k === "anq" ? (this.anda ? 4 + (t >> 4 & 1) : n < 400 ? 6 : 7) : k === "sau" ? (this.anda ? 8 + (t >> 4 & 1) : n < 380 ? 10 : 11) : k === "bes" ? (this.est && t & 2 ? 13 : 12) : k === "cara" ? 14 : 15; spr("fauna_crist", q, x, this.y - c.y + 3, this.dir < 0); }
}

Object.assign(CRIAR, {
  cascoki: e => new CascoKi(e.X, e.Y, e), baseki: e => new BaseKi(e.X, e.Y, e), galhoki: e => new GalhoKi(e.X, e.Y), troncoki: e => new TroncoKi(e.X, e.Y, e), elevki: e => new ElevKi(e.X, e.Y, e), lajeki: e => new Elevador(e.X, e.Y, e), chaoki: e => new ChaoKi(e.X, e.Y, e), quebraki: e => new QuebraKi(e.X, e.Y, e), sinoki: e => new SinoKi(e.X, e.Y), paredeki: e => new ParedeKi(e.X, e.Y, e), armarki: e => new ArmarKi(e.X, e.Y), brocaki: e => new BrocaKi(e.X, e.Y, e),
  louvki: e => new LouvKi(e.X, e.Y, e), larvki: e => new LarvKi(e.X, e.Y, e), mineki: e => new MineKi(e.X, e.Y, e), cristki: e => new CristKi(e.X, e.Y, e), vidaki: e => new VidaKi(e.X, e.Y, e), coahuki: e => jaFoiKi(e, () => new CoahuKi(e.X, e.Y, e))
});

// ------------------------------------------------------------------ os fundos
const longeKi = LONGE_M([[120, 8, .8, .16], [520, 4, .8, .12], [900, 9, .9, -.14], [1360, 8, .7, .16], [1700, 5, .8, -.1]], null, 172, (X, y, q, e, v, t, x) => spr("fauna_crist", (q < 8 ? 4 : 8) + (t >> 5 & 1), X, y, v < 0, { esc: e }));
PECAS.crist = ["meio2_crist", [[11, 6, 53, 121]], [[77, 80, 69, 47]], [[164, 7, 180, 120]], [[358, 49, 117, 78]], [[492, 0, 48, 127]]];
{ const solta = ["solta", "crist", { v: .5, base: 186, vy: .6, vao: [80, 220] }];
  Object.assign(CENARIOS, { crist1: { chao: 60, l: [["pano", "pano_crist", { y: -28, vy: .04 }], ["faz", longeKi], ["nevoa", "rgba(255,206,190,.12)"], solta] }, crist2: { chao: 60, l: [["pano", "pano_crist2", { y: -28, vy: .04 }], ["nevoa", "rgba(120,84,200,.12)"], solta] } }); }

Object.assign(CONSTRUIR, {
  cristais() {
    LouvKi.disse = LarvKi.disse = BaseKi.disse = ParedeKi.disse = 0; const W = 458, H = 74, G = 60, D = 49, LUTA = [392, 440], CO = [206, 252], m = new Mapa(W, H, "crist"); m.ini = [4, G]; m.fim = [450, G]; m.cor = ["#2c1838", "#8c4c9c", "#ffc8e8"]; m.cacos = ROXO_K; m.quebra = "crist"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: 262, terra: "crist", cen: "crist1" }, { x0: 262, x1: W, terra: "crist", cen: "crist2", mescla: 60, tom: "#b4a4e4" }];
    m.metas = [[26, 58], [44, G], [54, 59], [66, G], [85, G], [91, G], [91, 54.5], [91, D], [100, D], [119, D], [134, D], [141, 53], [150, G], [170, G], [179, G], [192, G], [229, G], [254, G], [267, D], [276, D], [301, D], [321, D], [336, D], [350, G], [366, 59], [376, G], [388, G], [450, G, "arena"]];
    m.terreno([[0, G], [18, G], [22, 58], [30, 58], [34, G], [46, G]]).terreno([[46, 65], [62, 65]]).terreno([[62, G], [172, G]]).terreno([[172, 65], [188, 65]]).terreno([[188, G], [255, G], [266, D], [271, D]]).terreno([[271, G], [332, G]]).terreno([[332, D], [337, D], [348, G], [360, G]]).terreno([[360, 65], [372, 65]]).terreno([[372, G], [W, G]]);
    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), b = de("cristb"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, aviso = (x, y, raio, a, c) => e("aviso", x, y, { raio, txt: P(a, c) }), vida = l => { for (const [q, x, y] of l) e("vidaki", x, y, { k: q }); };
    const pontas = (x0, x1, y, alto) => { for (let x = x0; x < x1; x++) for (let l = 1; l <= (alto || 1); l++) m.per[m.i(x, y - l)] = 2; e("chaoki", (x0 + x1) / 2, y, { x0, x1 }); }, laje = (x, y, n) => m.plat(x, y, n, "crist"), cristal = (x, y, v) => o(0, x, y + .1, { vira: v }), tronco = (x, y, v) => o(2, x, y + .1, { vira: v }), arvore = (x, y, v) => o(3, x, y + .1, { vira: v }), geodo = (x, y) => { o(5, x, y + .1); nada(x, y - 3, 3); }, samb = (x, y, v) => o(7, x, y + .1, { vira: v });
    pontas(46, 62, 65, 2); pontas(172, 188, 65, 2); pontas(360, 372, 65, 2); pontas(94, 136, G, 1); pontas(271, 332, G, 1);

    // 1. a entrada da mata
    arvore(2, G); cristal(8, G); aviso(7, G, 60, "CRISTAL DO TAMANHO DE UM PRÉDIO. ISTO NÃO EXISTE EM LUGAR NENHUM.", "CRYSTALS AS BIG AS BUILDINGS. THIS EXISTS NOWHERE ON EARTH."); it([[10, G, 0], [13, G, 11]]); samb(14, G); e("compyr", 18, G, {}); vida([["bor", 9, 56], ["anq", 24, 58], ["bes", 15, G], ["cara", 28, 58]]); it([[22, 58, 11], [26, 58, 11]]); samb(29, 58, 1);
    tronco(32, 59); aviso(33, G, 26, "QUANTO TRONCO RETO... AQUELE ALI ACABOU DE PISCAR?", "SO MANY STRAIGHT TRUNKS... DID THAT ONE JUST BLINK?"); tronco(35.6, G, 1); e("louvki", 39, G, { fraco: 1 }); tronco(42, G); it([[44, G, 11], [45, G, 0]]); vida([["bor", 37, 55]]);
    // 2. o primeiro buraco de pontas
    e("quebraki", 49.4, G, { w: 3 }); laje(52, 59, 4); e("quebraki", 58.4, G, { w: 3 }); it([[49.4, 59, 11], [54, 58, 11], [58.4, 59, 11]]); cristal(64, G, 1); e("cristki", 70, G, { dir: -1 }); it([[67, G, 11]]);
    tronco(74, G); e("louvki", 77.6, G, { larva: 1, fraco: 1 }); tronco(80, G, 1); geodo(83, G); it([[83, 57, 17], [80, G, 11]]); vida([["sau", 71, G], ["bor", 76, 55], ["lag", 74.3, 58]]); e("sinoki", 87, G); laje(83, 52, 3); it([[84.4, 52, 7], [83.4, 52, 11]]); e("posto", 85, G);
    // 3. a primeira base: elevador, convés e o armário
    aviso(89, G, 30, "UMA BASE COM PERNAS! OS MERCENÁRIOS MORAM LÁ EM CIMA.", "A BASE WITH LEGS! THE POACHERS LIVE UP THERE."); e("elevki", 91, G, { dy: -11, w: 5 }); m.plat(94, D, 42, "nada"); e("cascoki", 104.4, D, { g: G }); e("cascoki", 125.6, D, { g: G, cab: 116 });
    b(6, 97, D + .1); nada(97, D - 3, 3); it([[97, D - 3, 11], [95, D, 0]]); b(2, 99.4, D + .1); e("mineki", 104, D, { dir: -1, fixo: 1 }); it([[101, D, 11]]); e("armarki", 109, D); it([[111, D, 11]]); e("paredeki", 116, D, { q: 11 }); vida([["bor", 106, 43], ["bor", 124, 42]]); e("cristki", 125, D, { dir: -1, fixo: 1 }); e("brocaki", 121, D, { fase: 60 }); it([[119, D, 21], [128, D, 11]]); b(7, 129, D + .1); it([[131, D, 7], [134, D, 11]]);
    laje(137, 52, 4); laje(142, 55, 4); laje(147, 58, 3); it([[139, 52, 11], [144, 55, 11]]); vida([["bor", 142, 50]]);
    // 4. a mata dos troncos
    e("posto", 152, G); it([[154, G, 0]]); arvore(150, G, 1); tronco(156, G); tronco(158.6, G, 1); e("louvki", 161.4, G, {}); tronco(164, G); e("compyr", 167, G, {}); e("compyr", 169, G, {}); it([[158, G, 11], [165, G, 11]]); vida([["anq", 154, G], ["bor", 160, 54], ["lag", 158.8, 58]]); samb(166, G); cristal(170, G); aviso(170, G, 24, "O CHÃO ESTÁ CHEIO DE PONTAS. ESPERE A LAJE.", "THE FLOOR IS FULL OF SPIKES. WAIT FOR THE SLAB."); e("lajeki", 175, G, { dx: 10, w: 4, per: 250 }); it([[180, 58, 11], [177, 58, 11], [183, 58, 11]]);
    cristal(190, G, 1); e("compyr", 194, G, {}); e("compyr", 196, G, {}); it([[192, G, 11]]); e("sinoki", 199, G); laje(201, 52, 4); it([[203, 52, 19], [202, 52, 11]]); e("posto", 203, G); it([[204.6, G, 0]]); vida([["cor", 202.4, 52], ["bes", 191, G]]);
    // 5. a clareira do chifrudo
    arvore(CO[0] + .6, G); arvore(CO[1] - .6, G, 1); laje(215, 57, 5); laje(238, 57, 5); e("coahuki", 236, G, { x0: CO[0], x1: CO[1] }); it([[217, 57, 11], [240, 57, 11]]); samb(212, G); samb(246, G, 1); cristal(229, G); vida([["bor", 224, 53], ["bor", 234, 54]]);
    // 6. a base que anda
    e("posto", 254, G); it([[256, 59, 0], [260, 55, 11], [263, 52, 11], [267, D, 7]]); aviso(266, D, 40, "ESTA AINDA ESTÁ LIGADA. SUBA NELA E ATRAVESSE AS PONTAS.", "THIS ONE IS STILL ON. HOP ON AND CROSS THE SPIKES."); e("posto", 268.6, D); e("troncoki", 290, G, { n: 3 }); e("troncoki", 301, G, { n: 4 }); e("troncoki", 311, G, { n: 3 }); e("troncoki", 323, G, { n: 4 });
    e("baseki", 281.2, D, { ate: 321.8, g: G, cab: -96, on: [[283.6, "k"], [294, "l"], [309, "L"]] }); for (const x of [302, 317, 329]) e("galhoki", x, D - 2); vida([["bor", 290, 43], ["bor", 306, 42], ["bor", 322, 44]]);
    // 7. a mata à noite
    e("posto", 334, D); it([[336, D, 0], [340, 52, 11], [344, 56, 11]]); geodo(350.6, G); it([[350.6, 57, 21]]); e("velo", 355, G, { dir: -1, fraco: 1 }); tronco(353, G); vida([["sau", 348, G], ["bor", 352, 55], ["cara", 357, G]]); cristal(358, G); e("quebraki", 363.2, G, { w: 3 }); e("quebraki", 368.6, G, { w: 3 }); it([[363.2, 59, 11], [368.6, 59, 11]]);
    tronco(374, G, 1); e("louvki", 377.4, G, { larva: 1 }); tronco(380, G); it([[375, G, 0]]); e("paredeki", 385, G, { q: 7 }); e("posto", 388.6, G); it([[390, G, 1], [391.4, G, 0]]); samb(382, G); vida([["cor", 390.4, G]]);
    // 8. a geoda gigante
    cristal(393.4, G); cristal(438.6, G, 1); laje(401, 57, 5); laje(426, 57, 5); e("arena", LUTA[0], G, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefegarra", chefe: (x, y) => new GarrKi(x, y) }); samb(443, G); it([[444, G, 11]]); vida([["anq", 445, G], ["bor", 442, 55]]); aviso(443, G, 30, "ESFRIOU DE REPENTE. AQUILO ALI É... NEVE? DENTRO DE UM DOMO?", "IT SUDDENLY GOT COLD. IS THAT... SNOW? INSIDE A DOME?"); arvore(454, G, 1); e("saida", 450, G, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
