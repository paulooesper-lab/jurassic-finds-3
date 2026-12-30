"use strict";
// Fase 17: o Coração da Ilha. Vulcão roxo, vórtice, estouro de bichos fugindo, ninho cercado e o guardião (que não é vilão)
Object.assign(PLAT_Q, { vort: 1 }); Object.assign(SOBRA, { vort: 3 });
const ROXO_V = ["#ffffff", "#e0b0ff", "#a85cff", "#5c1ca8"], BASALTO_V = ["#6c6474", "#3c3444", "#1c1824", "#a85cff"], PENA_V = ["#4c6cc8", "#2c3c7c", "#5cd8c8", "#a85cd8"];

// ------------------------------------------------------------------ o lugar
class ChamaVt { // fenda que cospe fogo roxo: brilha, avisa e sobe
  constructor(x, y, o) { Object.assign(this, { x, y, per: o.per || 180, lig: o.lig || 58, t: o.fase || 0, sempre: true, largo: true, naFrente: true }); }
  passo() { this.t++; const q = this.t % this.per, n = this.per - this.lig, j = J.jog; this.on = q >= n; if (q === n && pertoH(this)) Som.fx("chama3", .3); if (q > n - 38 && q < n && q % 5 === 0) J.fx(0, this.x + sorte(-7, 7), this.y - 3, { cor: escolha(ROXO_V), tam: 2, vy: -1.3, g: -.01, vida: 22 }); if (this.on && q > n + 5 && Math.abs(j.x - this.x) < 9 + j.mw && j.y > this.y - 50 && j.y < this.y + 12) j.ferir(7, this.x, true); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -40 || x > V.W + 40) return; const q = this.t % this.per - (this.per - this.lig); if (!V.tinta) { k.fillStyle = "#0c0814"; k.fillRect(Math.round(x) - 12, Math.round(y) - 1, 24, 4); k.fillStyle = q > -38 && this.t & 4 ? "#f0c8ff" : "#a85cff"; k.fillRect(Math.round(x) - 9, Math.round(y), 18, 2); } if (!this.on || V.tinta) return; const e = Math.min(1, q / 7, (this.lig - q) / 10); if (e <= 0) return; spr("coisv", 2, x - 5, y + 2, !!(this.t & 8), { esc: e * 1.1 }); spr("coisv", 2, x + 5, y + 2, !(this.t & 8), { esc: e * 1.5 }); halo(x, y - 24, 22, "#a85cff"); }
}
class PedraVt extends Elevador { // pedra que flutua de um lado para o outro
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -70 || x > V.W + 70) return; if (!V.tinta) halo(x, y + 26, 22, "#8c3cf0"); spr("coisv", 0, x, y + 37 + Math.round(Math.sin(this.t * .05))); if (this.t % 9 === 0) J.fx(0, this.x + sorte(-20, 20), this.y + 34, { cor: escolha(ROXO_V), tam: 2, vy: .6, g: 0, vida: 24 }); }
}
class CaiVt extends Quebra { // pedra rachada: não fique parado nela
  desenhar(c) { if (this.atravessa && this.t < -70) return; const tr = this.t > 0 && !this.atravessa ? (J.t & 2 ? 1 : -1) : 0; spr("coisv", this.t > 16 || this.atravessa ? 1 : 0, this.x - c.x + tr, this.y - c.y + 37); if (!V.tinta && !this.atravessa) for (let i = 0; i < 4; i++) { V.c.fillStyle = "#e0b0ff"; V.c.fillRect(Math.round(this.x - c.x) - 18 + i * 11, Math.round(this.y - c.y) + 1 + (i & 1), 5, 1); } }
}
class PortalVt extends CaixaSurpresa { // anel de luz no chão: joga lá para cima
  constructor(x, y) { super(x, y); this.pw = 20; this.pa = 6; this.largo = true; }
  lanca(j) { Object.assign(j, { vy: -7.8, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 34; Som.fx("mola", .5); Som.fx("sino", .3); jorra(this.x, this.y - 10, 16, 3, ROXO_V, { tam: 2, vida: 34 }); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -60 || x > V.W + 60) return; k.save(); k.translate(Math.round(x), Math.round(y) - 3); k.scale(1, .3); sprM("coisvp", 3, 0, 0, false, { giro: J.t * .05, esc: 1 + this.t * .01 }); k.restore(); if (V.tinta) return; for (let i = 0; i < 5; i++) { const h = (J.t * 1.4 + i * 17) % 70; k.fillStyle = ROXO_V[1 + i % 2]; k.fillRect(Math.round(x + Math.sin(i * 2.4 + J.t * .04) * 15), Math.round(y - h), 2, 4); } halo(x, y - 6, 20, "#a85cff"); }
}
class BolaVt { // bola de raio: dá voltas sempre no mesmo caminho
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, y0: y, r: ((o && o.r) || 2.4) * T, v: (o && o.v) || .03, t: (o && o.fase) || 0, proj: true, sempre: true, largo: true }); }
  passo() { this.t++; const a = this.t * this.v * vel_(); this.x = this.x0 + Math.cos(a) * this.r; this.y = this.y0 + Math.sin(a) * this.r * .8; if (this.t % 40 === 0 && pertoH(this)) Som.fx("choque", .05); if (acertou(this, 9, 9)) J.jog.ferir(7, this.x); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -40 || x > V.W + 40) return; if (!V.tinta) { halo(x, y, 18, "#a85cff"); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; V.c.fillStyle = "rgba(200,140,255,.35)"; V.c.fillRect(Math.round(this.x0 - c.x + Math.cos(a) * this.r), Math.round(this.y0 - c.y + Math.sin(a) * this.r * .8), 2, 2); } } sprM("coisvp", 4, x, y, false, { giro: this.t * .12 }); }
}
class MeteoVt { // pedra do vulcão: a marca no chão avisa
  constructor(x, chao, d) { Object.assign(this, { x, chao, y: J.cam.y - 40, t: -(d || 0), vy: 2, proj: true, sempre: true }); }
  passo() { this.t++; if (this.t < 34) return; this.vy = Math.min(5.6, this.vy + .14); this.y += this.vy; if (this.t % 2) J.fx(0, this.x + sorte(-4, 4), this.y - 14, { cor: escolha(ROXO_V), tam: 3, vy: -.8, g: 0, vida: 22 }); if (acertou(this, 11, 13) && J.jog.ferir(6, this.x, true) || this.y > this.chao - 10) { this.morto = true; Som.fx("pedra", .5); J.trem(3); jorra(this.x, Math.min(this.y, this.chao - 8), 16, 3.2, BASALTO_V, { tam: 3, vida: 40 }); } }
  desenhar(c) { const x = this.x - c.x; if (!V.tinta) { V.c.fillStyle = J.t & 4 ? "#d88cff" : "rgba(8,4,16,.6)"; V.c.fillRect(Math.round(x) - 12, Math.round(this.chao - c.y) - 2, 24, 3); } if (this.t > 33) { sprM("coisvp", 5, x, this.y - c.y, false, { giro: .2 }); if (!V.tinta) halo(x, this.y - c.y, 14, "#a85cff"); } }
}
class ChuvaVt { // trecho onde o vulcão joga pedra
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, per: o.per || 90, t: 0, i: 0, sempre: true, largo: true }); }
  passo() { const j = J.jog; if (j.x < this.x0 || j.x > this.x1 || J.trava || J.cena || j.est === "morto") return; if (!ChuvaVt.disse) { ChuvaVt.disse = 1; J.aviso(P("O VULCÃO ESTÁ CUSPINDO PEDRA! SAIA DE CIMA DAS MARCAS.", "THE VOLCANO IS SPITTING ROCKS! STAY OFF THE MARKS.")); Som.fx("trovao", .4); J.trem(6); } if (++this.t % Math.round(this.per / vel_()) === 0) { const X = j.x + [60, -20, 110, 20][this.i++ % 4] + j.vx * 20, p = J.mapa.piso(X, j.y - 90, j.y + 90, true, true); if (p != null) J.novo(new MeteoVt(X, p)); } }
  desenhar() { }
}
class ErasVt { // pedaços de outras épocas boiando na luz
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q, t: x | 0, longe: true, largo: true }); }
  passo() { this.t++; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + Math.sin(this.t * .025) * 6; if (x < -60 || x > V.W + 60) return; sprM("coisvp", this.q, x, y, false, { giro: Math.sin(this.t * .012) * .35, alfa: .9 }); if (!V.tinta) halo(x, y, 24, "#8c5cf0"); }
}
class FeriaVt { // o que o vórtice levou da praia: o par de chinelos e o coco
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q, t: x | 0, largo: true }); if (J.jog && J.jog.x > x + 120) this.morto = true; }
  passo() { this.t++; const j = J.jog; if (Math.abs(j.x - this.x) < 16 && Math.abs(j.y - 20 - this.y + 10) < 32) { this.morto = true; J.feriaVt = (J.feriaVt || 0) + 1; J.pontos += 15; Som.fx("item"); jorra(this.x, this.y - 8, 12, 2.4, ["#ffee74", "#ffffff", "#74ffe8"], { tam: 2, vida: 34 }); if (this.q === 10) { j.curar(20); J.aviso(P("O COCO DA PRAIA! E AINDA ESTÁ GELADO.", "THE COCONUT FROM THE BEACH! STILL COLD.")); } else J.aviso(J.feriaVt < 3 ? P("UM CHINELO! FOI ESSE QUE O VÓRTICE LEVOU.", "A FLIP-FLOP! THE ONE THE VORTEX TOOK.") : P("PAR COMPLETO, COCO GELADO. SÓ FALTA A PRAIA.", "A FULL PAIR, A COLD COCONUT. ALL WE NEED IS THE BEACH.")); if (J.feriaVt === 3) J.novo(new Item(this.x, this.y - 60, 7, { cai: 1 })); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y - 6 + Math.sin(this.t * .08) * 3; if (x < -30 || x > V.W + 30) return; if (!V.tinta) halo(x, y - 6, 15, "#ffee74"); spr("coisv", this.q, x, y); }
}
class ParaVt { constructor(x, y) { Object.assign(this, { x, y, longe: true }); } passo() { } desenhar(c) { spr("coisd", 11, this.x - c.x, this.y - c.y + 2); } }

// ------------------------------------------------------------------ o estouro: Tsintaosaurus, Gigantspinosaurus e Dracorex fugindo do vulcão
const FOGE_V = [{ q: 0, w: 46, h: 66, v: 3, s: "tsin" }, { q: 4, w: 40, h: 52, v: 2.7, s: "gigs" }, { q: 8, w: 24, h: 40, v: 3.7, s: "draco" }];
class FogeVt {
  constructor(x, y, k, fim) { Object.assign(this, { x, y, k, F: FOGE_V[k], fim, t: 0, an: sorte(0, 4), vy: 0, sempre: true, largo: true }); }
  partes() { return [[this.x, this.y, this.F.w, this.F.h]]; }
  levar() { return false; }
  passo() { this.t++; const F = this.F, j = J.jog, ya = this.y; this.x -= F.v * Math.sqrt(vel_()); this.vy = Math.min(6, this.vy + .28); this.y += this.vy; const p = J.mapa.piso(this.x, ya - 14, this.y + 8, true, true); if (p != null) { this.y = p; this.vy = 0; } this.an += .13 * F.v / 3; if (this.t % 11 === 0 && pertoH(this)) { Som.fx("passo", .12); J.fx(14, this.x + F.w, this.y - 2, { esc: .7 }); if (this.k < 2) J.trem(1.4); } if (this.t === 20 && pertoH(this, 120)) Som.fx(F.s, .5); if (!this.pg && Math.abs(j.x - this.x) < F.w + j.mw - 6 && j.y > this.y - F.h + 8 && j.y - j.alt < this.y && j.ferir(6, this.x, true)) this.pg = 1; if (this.x < this.fim) this.morto = true; }
  desenhar(c) { spr("foge3", this.F.q + (Math.floor(this.an * 1.6) & 3), this.x - c.x, this.y - c.y + 2, true); }
}
class EstouroVt { // o chão treme, dá tempo de subir na laje, e a manada passa por baixo
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, t: 0, i: 0, sempre: true, largo: true }); if (J.jog && J.jog.x > this.x0 + 60) this.foi = 1; }
  passo() { const j = J.jog; if (this.foi) return; if (!this.t && (j.x < this.x0 || j.x > this.x1)) return; this.t++; if (this.t === 1) { J.aviso(P("ESTOURO! ELES ESTÃO FUGINDO DO VULCÃO. SUBA NAS LAJES!", "STAMPEDE! THEY ARE RUNNING FROM THE VOLCANO. GET ON THE SLABS!")); Som.fx("trovao", .4); } if (this.t < 100 && this.t % 14 === 0) { J.trem(2 + this.t * .03); Som.fx("passo", .14); } if (this.t >= 100 && (this.t - 100) % 58 === 0) { const k = [2, 0, 2, 1, 2, 0, 1, 2, 0][this.i++]; if (k == null) { this.foi = 1; return; } const X = Math.max(J.cam.x + V.W + 80, Math.min(this.x1, J.cam.x + V.W + 200)), p = J.mapa.piso(X, this.y - 200, this.y + 60, true, true); J.novo(new FogeVt(X, p != null ? p : this.y, k, this.x0 - 260)); } }
  desenhar() { }
}

// ------------------------------------------------------------------ o ninho cercado: não deixe levarem os ovos
class LadraoVt extends Bicho {
  constructor(x, y, o) { super(x, y, 7, 42, [1, 1, 1.8][J.dif]); Object.assign(this, { k: o.k, ninho: o.ninho, dir: o.dir, est: "vai", largo: true, sempre: true, inimigo: true, v0: sorte(1.25, 1.55) }); if (MULHER[o.k]) this.mul = 1; }
  passo() {
    const N = this.ninho; if (this.fora && !this.contou) { this.contou = 1; N.menos(); if (this.ovo) { this.ovo = 0; J.novo(new OvoVt(this.x, this.y - 50, N)); } } if (this.base()) return; const j = J.jog, dx = N.x - this.x, v = Math.sqrt(vel_()), e = this.est;
    if (e === "vai") { this.dir = Math.sign(dx) || 1; this.vx = this.dir * this.v0 * v; this.grav(); this.an += .1; if (!this.pg && this.toca(12, 40) && j.ferir(4, this.x)) this.pg = 1; if (Math.abs(dx) < 44) espera_(this, N.ovos > 0 ? "pega" : "sai"); return; }
    if (e === "pega") { this.vx = 0; this.grav(); if (this.t === 34) { if (N.ovos > 0) { N.ovos--; this.ovo = 1; Som.fx("cospe", .4); J.aviso(P("PEGOU UM OVO! ATIRE ANTES QUE FUJA!", "AN EGG WAS TAKEN! SHOOT BEFORE IT GETS AWAY!")); } this.dir *= -1; espera_(this, "sai"); } return; }
    this.vx = this.dir * 1.9 * v; this.grav(); this.an += .14; if (this.x < N.A[0] - 20 || this.x > N.A[1] + 20) { if (!this.contou) { this.contou = 1; N.menos(); if (this.ovo) N.perdidos++; } this.morto = true; }
  }
  desenhar(c) { const e = this.est; let q; if (this.caido || this.dorme > 0) q = this.chao ? 14 : 13; else if (this.tonto > 0) q = 12; else if (e === "pega") q = 9; else if (e === "sai") q = this.ovo ? 15 : Math.floor(this.an * 2.4) & 7; else q = Math.floor(this.an * 2.4) & 7; this.ponto("capa" + this.k, q, c); if (this.ovo && !this.fora) spr("coisv", 7, this.x - c.x, this.y - c.y - 46 - Math.abs(Math.sin(this.t * .3)) * 3); }
}
class OvoVt { // o ovo volta sozinho para o ninho, boiando
  constructor(x, y, N) { Object.assign(this, { x, y, N, t: 0, naFrente: true, sempre: true, largo: true }); Som.fx("item", .5); }
  passo() { this.t++; const N = this.N; this.x += lim(N.x - this.x, -3.4, 3.4); this.y += lim(N.y - 44 - this.y - (this.t < 30 ? 40 : 0), -2.4, 2.4); if (this.t % 3 === 0) J.fx(0, this.x, this.y, { cor: "#ffee74", tam: 2, g: 0, vida: 20 }); if (Math.abs(N.x - this.x) < 4 && this.t > 30) { this.morto = true; N.ovos++; Som.fx("clique"); } }
  desenhar(c) { if (!V.tinta) halo(this.x - c.x, this.y - c.y - 8, 13, "#ffee74"); spr("coisv", 7, this.x - c.x, this.y - c.y); }
}
class NinhoVt {
  constructor(x, y, o) { Object.assign(this, { x, y, A: [o.x0 * T, o.x1 * T], est: "espera", t: 0, ovos: 3, perdidos: 0, i: 0, longe: true, largo: true, sempre: true, nome: P("LADRÕES DE OVOS", "EGG THIEVES"), vidaMax: [9, 11, 12][J.dif] }); this.vd = this.vidaMax; if (J.jog && J.jog.x > this.A[1] - 30) { this.est = "fim"; this.t = 999; } }
  get fora() { return true; } menos() { this.vd = Math.max(0, this.vd - 1); }
  passo() {
    this.t++; const j = J.jog, [A, B] = this.A; if (this.est === "espera") { if (j.x < A + 120 || j.x > B || !j.chao || j.est === "morto" || Math.abs(j.y - this.y) > 90) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && !e.chefe && e.x > A - 260 && e.x < B + 60) e.morto = true; this.est = "luta"; this.t = 0; J.aviso(P("UM NINHO! E OS MERCENÁRIOS VIERAM ATRÁS DOS OVOS. NÃO DEIXE LEVAREM!", "A NEST! AND THE POACHERS CAME FOR THE EGGS. DO NOT LET THEM!")); Som.fx("apitob"); return; }
    if (this.est === "luta") { muniCai(this); const gap = Math.round([96, 82, 70][J.dif]); if (this.i < this.vidaMax && this.t > 70 && this.t % gap === 0) { const i = this.i++, l = [1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1][i], X = l > 0 ? B + 14 : A - 14, p = J.mapa.piso(lim(X, A + 4, B - 4), this.y - 60, this.y + 60, true, true); J.novo(new LadraoVt(X, p != null ? p : this.y, { k: [30, 31, 28, 26, 29, 30, 27, 31, 28, 30, 26, 29][i], dir: -l, ninho: this })); if (i === Math.floor(this.vidaMax / 2)) J.novo(new Item(this.x, J.cam.y + 10, 0, { cai: 1 })); } if (this.vd <= 0 && this.t > 90) this.acaba(); }
  }
  acaba() { this.est = "fim"; this.t = 0; J.trava = null; J.chefe = this.antes || null; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; const n = 3 - this.perdidos; J.pontos += n * 10; J.novo(new Item(this.x - 70, J.cam.y + 20, 7, { cai: 1 })); if (n === 3) J.novo(new Item(this.x + 70, J.cam.y + 10, 1, { cai: 1 })); J.aviso(n === 3 ? P("OS TRÊS OVOS ESTÃO SALVOS! MAS DE QUEM É ESSE NINHO?", "ALL THREE EGGS ARE SAFE! BUT WHOSE NEST IS THIS?") : n > 0 ? P("SOBROU OVO NO NINHO. E ALGUÉM GRANDE VAI SENTIR FALTA DOS OUTROS...", "SOME EGGS ARE LEFT. AND SOMEBODY BIG WILL MISS THE OTHERS...") : P("LEVARAM OS OVOS... O DONO DESSE NINHO NÃO VAI GOSTAR.", "THEY TOOK THE EGGS... THE OWNER OF THIS NEST WILL NOT BE HAPPY.")); J.novo(new PersegVt(this.A[0] - 60, this.y)); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -80 || x > V.W + 80) return; spr("obj_vort", 3, x, y); if (this.est === "luta" && !V.tinta) { for (let i = 0; i < 3; i++) { if (i < this.ovos) spr("coisv", 7, x - 18 + i * 18, y - 84); else { V.c.fillStyle = "rgba(255,255,255,.3)"; V.c.fillRect(Math.round(x) - 20 + i * 18, Math.round(y) - 92, 4, 4); } } } }
}
class PersegVt { // a General passa correndo... com um homem-lagarto atrás
  constructor(x, y) { Object.assign(this, { x, y, t: -70, naFrente: true, sempre: true, largo: true }); }
  passo() { if (++this.t < 0) return; if (this.t === 1) Som.fx("gritom"); if (this.t === 30) Som.fx("lagarto", .5); this.x += 3.2; const p = J.mapa.piso(this.x, this.y - 30, this.y + 40, true, true); if (p != null) this.y = p; if (this.t % 9 === 0) Som.fx("passinho"); if (this.x > J.cam.x + V.W + 160 || this.t > 400) this.morto = true; }
  desenhar(c) { if (this.t < 0) return; const x = this.x - c.x, y = this.y - c.y + 2, q = Math.floor(this.t * .24); spr("general", 15, x, y - Math.abs(Math.sin(this.t * .3)) * 4); spr("lagarto", q & 3, x - 74, y); if (!V.tinta) { balao(x, y - 64, P("ELE DE NOVO NÃO!", "NOT HIM AGAIN!")); } }
}

// ------------------------------------------------------------------ o guardião da ilha
Object.assign(FERA, { teriz: { mw: 32, alt: 112, res: 1e9, v: 1.25, cor: 4, dano: 11, cab: [58, 122], corpo: 78, vida: [88, 130, 122], couro: .55, voz: "teriz", voz2: "teriz2", nome: P("O GUARDIÃO DA ILHA", "THE ISLAND'S GUARDIAN"), q: CHQ } });
class LajeVt { // a borda do lugar da luta: quando ele corta, ela cai no vórtice
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, lado: o.lado, pw: 48, pa: 0, dx: 0, dy: 0, plataforma: true, t: 0, est: "fica", largo: true, sempre: true, lajeV: 1 }); }
  racha() { if (this.est !== "fica") return; this.est = "racha"; this.t = 0; }
  volta() { if (this.est === "fica") return; this.est = "volta"; this.t = 0; this.atravessa = false; if (this.y > this.y0 + 220) this.y = this.y0 + 220; }
  passo() {
    this.t++; const j = J.jog, ya = this.y; this.dy = 0; if (this.est === "racha") { if (this.t % 9 === 0) { Som.fx("pedra", .3); J.trem(2.5); jorra(this.x + sorte(-44, 44), this.y + 4, 4, 1.6, BASALTO_V, { tam: 2, vida: 30 }); } if (this.t > 104) { this.est = "cai"; this.t = 0; this.vy = 0; this.atravessa = true; Som.fx("estrondo"); J.trem(12); const X = this.x - this.lado * 48, A = J.trava; if (A) J.trava = this.lado < 0 ? [X, A[1]] : [A[0], X]; if ((j.x - X) * this.lado > -8) { j.ferir(8, this.x + this.lado * 60, true); j.vy = -5.6; j.chao = false; j.plat = null; this.sopra = 30; } j.seguro = [X - this.lado * 60, this.y0]; } return; }
    if (this.est === "cai") { if (this.sopra > 0) { this.sopra--; j.x -= this.lado * 3.4; } this.vy = Math.min(6, this.vy + .16); if (this.y < this.y0 + 400) this.y += this.vy; return; } if (this.est === "volta") { this.y += lim(this.y0 - this.y, -7, 0); if (this.t % 20 === 0) Som.fx("pedra", .12); if (this.y <= this.y0 + .5) { this.y = this.y0; this.est = "fica"; } this.dy = this.y - ya; }
  }
  desenhar(c) { const tr = this.est === "racha" ? (J.t & 2 ? 1 : -1) : 0, x = this.x - c.x + tr, y = this.y - c.y; if (y > V.H + 90 || x < -110 || x > V.W + 110) return; for (const [a, b] of [[-26, 56], [24, 62], [0, 48]]) spr("coisv", 0, x + a, y + b); J.cen.tira(IMT("obj_vort"), window.ARTE.spr.obj_vort[1], Math.round(x) - 50, Math.round(y) - 3, 100); if (V.tinta) return; if (this.est === "racha") for (let i = 0; i < 9; i++) { V.c.fillStyle = J.t & 4 ? "#ffffff" : "#d88cff"; V.c.fillRect(Math.round(x - this.lado * 48) - 1 + (i * 7 % 5), Math.round(y) - 2 + i * 4, 3, 4); } halo(x, y + 40, 26, "#8c3cf0"); }
}
class RiscoVt { // três riscos de garra atravessando a tela
  constructor() { Object.assign(this, { x: J.cam.x, y: J.cam.y, t: 0, proj: true, sempre: true, largo: true }); }
  passo() { if (++this.t > 34) this.morto = true; }
  desenhar() { if (V.tinta) return; const k = V.c, f = Math.min(1, this.t / 7), s = this.t > 16 ? 1 - (this.t - 16) / 18 : 1; if (s <= 0) return; k.save(); k.globalAlpha = s; for (let i = 0; i < 3; i++) { const x0 = V.W * .82 - i * 74, y0 = -10; for (let q = 0; q < 60 * f; q++) { const X = x0 - q * 3.4 - Math.sin(q * .05) * 14, Y = y0 + q * 4.1, w = Math.max(1, 6 * Math.sin(Math.min(1, q / 58) * 3.1)); k.fillStyle = "#8c3cf0"; k.fillRect(Math.round(X - w), Math.round(Y), Math.round(w * 2 + 2), 5); k.fillStyle = "#ffffff"; k.fillRect(Math.round(X - w / 2), Math.round(Y), Math.max(1, Math.round(w)), 5); } } k.restore(); }
}
class TerizVt extends Chefao {
  constructor(x, y, o) { super(x, y, "teriz", { caiu: P("ELE PAROU. OLHOU PARA O NINHO, OLHOU PARA A GENTE... E ENTENDEU.", "HE STOPPED. HE LOOKED AT THE NEST, LOOKED AT US... AND UNDERSTOOD.") }); Object.assign(this, { y0: y, C: [o.c0 * T, o.c1 * T], calma: 42, margem: 60, semCauda: 1, lascas: BASALTO_V, largo: true, sempre: true, seq: -1, olho: .8, semZ: true, cortes: 0 }); }
  partes() { const e = this.est, d = this.dir; if (e === "entra" || this.vd <= 0) return []; return [[this.x, this.y, 42, 112], [this.x + d * 56, this.y - (/presa|tonta/.test(e) ? 30 : 84), 24, 50]]; }
  levar(t, f, d) { if (this.vd <= 0 || this.est === "corta") return false; if (this.est === "escudo" && !/bomba|missil|fogo|flash|rede/.test(t)) { Som.fx("caixinha", .3); fagulha(this.x + this.dir * 40, this.y - 84, 4, 2, ROXO_V); return true; } if (/presa|cansa/.test(this.est) && !/flash|rede/.test(t)) { if (this.est === "presa") f *= 1.35; const T0 = this.t, e = this.est; this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") { this.est = e; this.t = T0; } return ok; } return super.levar(t, f, d); }
  passo() {
    if (this.vd <= 0) { this.t++; if (this.pisca > 0) this.pisca--; if (this.t === 2) { for (const e of J.ents) if (e.lajeV) e.volta(); else if (e instanceof PenaVt || e instanceof CorteVt || e instanceof PedradaVt || e instanceof MeteoVt) e.morto = true; } if (this.y < this.y0) this.y = Math.min(this.y0, this.y + 4); this.vx = 0; if (this.t === 90) { Som.fx("sino", .5); J.trem(4); } if (this.t > 60 && this.t % 24 === 0) J.fx(0, this.x + sorte(-60, 60), this.y - sorte(20, 130), { cor: escolha(["#ffee74", "#e0b0ff", "#74ffe8"]), tam: 2, vy: -.5, g: 0, vida: 60 }); if (this.t === 200) J.aviso(P("O GUARDIÃO SÓ QUERIA PROTEGER A ILHA. A LUZ ESTÁ CALMA: É O CAMINHO DE CASA!", "THE GUARDIAN ONLY WANTED TO PROTECT THE ISLAND. THE LIGHT IS CALM: IT IS THE WAY HOME!")); if (this.t > 100) this.dir = Math.sign(J.jog.x - this.x) || this.dir; return; }
    if (!/entra/.test(this.est)) { muniCai(this); if (this.furia === 2 && !J.cena && ++this.pd % Math.round(150 / vel_()) === 0) J.novo(new MeteoVt(lim(J.jog.x + sorte(-30, 30), J.trava[0] + 16, J.trava[1] - 16), this.y0)); } super.passo(); if (this.est !== "entra") this.x = lim(this.x, this.C[0] + 46, this.C[1] - 46);
  }
  get pd() { return this.pd_ || 0; } set pd(v) { this.pd_ = v; }
  aoEntrar() { J.aviso(P("UM THERIZINOSAURUS GIGANTE! ELE ACHA QUE FOMOS NÓS QUE MEXEMOS NO NINHO.", "A GIANT THERIZINOSAURUS! HE THINKS WE ARE THE ONES WHO TOUCHED THE NEST.")); }
  e_ruge() { espera_(this, "corta"); }
  aoRugir() { }
  escolhe() { const L = [["talho", "foice", "arrasta"], ["salto", "talho", "penas", "foice"], ["penas", "salto", "talho", "foice", "arrasta"]][this.furia]; return L[this.seq % L.length]; }
  e_corta(dx, a, v, j) { const t = this.t; this.vx = 0; this.grav(); if (t === 2) { Som.fx("teriz"); J.trem(6); J.aviso(this.cortes ? P("DE NOVO! CORRA PARA O MEIO!", "AGAIN! RUN TO THE MIDDLE!") : P("AS GARRAS VÃO CORTAR A PEDRA! CORRA PARA O MEIO!", "THE CLAWS ARE ABOUT TO CUT THE ROCK! RUN TO THE MIDDLE!")); } if (t === 56) { J.novo(new RiscoVt()); J.trem(16); Ctl.vibra(260); Som.fx("lanca"); Som.fx("quebra"); Som.fx("trovao", .5); const m = (this.C[0] + this.C[1]) / 2, L = J.ents.filter(e => e.lajeV && e.est === "fica"), l = L.find(e => (j.x - m) * e.lado <= 0) || L[0]; if (l) l.racha(); this.cortes++; J.novo(new Item(m - 30, J.cam.y + 20, this.cortes > 1 ? 1 : 0, { cai: 1 })); J.novo(new Item(m + 30, J.cam.y + 20, 7, { cai: 1 })); } if (t > 84) espera_(this, "anda"); } q_corta() { return this.t < 34 ? 24 : this.t < 56 ? 13 : 15; }
  e_morde(dx, a, v, j) { const t = this.t, k = Math.round(30 / v); this.vx = 0; this.grav(); if (t < k) this.encara(dx, 10); if (t === 3) Som.fx("teriz2", .5); const q = dx * this.dir; if (t > k && t < k + 8 && q > -10 && q < 98 + j.mw && j.y > this.y - 70 && j.y - j.alt < this.y - 20) j.ferir(9, this.x); if (t > k + 26) espera_(this, "volta"); } q_morde() { return this.t < 30 / vel_() ? 10 : 11; }
  e_talho(dx, a, v, j) { const k = Math.round(44 / v), t = this.t, d = this.dir; if (t < k - 14) { this.encara(dx, 10); this.vx = a > 104 ? this.dir * 1.7 * v : 0; this.an += .07; } else this.vx = 0; this.grav(); if (t === 3) Som.fx("teriz2"); if (t === k) { J.trem(13); Ctl.vibra(170); Som.fx("lanca"); Som.fx("pedra"); if (Math.abs(dx - d * 70) < 46 + j.mw && j.y > this.y - 92 && j.ferir(12, this.x, true)) j.vy = -4; for (let i = 0; i < 1 + (this.furia > 0); i++) J.novo(new CorteVt(this.x + d * (96 - i * 34), this.y0, d, i * 20)); espera_(this, "presa"); if (!this.d1) { this.d1 = 1; J.aviso(P("AS GARRAS PRENDERAM NO CHÃO! ATIRE!", "HIS CLAWS ARE STUCK IN THE GROUND! SHOOT!")); } } } q_talho() { return this.t < Math.round(44 / vel_()) - 14 && this.vx ? Math.floor(this.an * 1.5) & 7 : 13; }
  e_presa() { this.vx = 0; this.grav(); if (this.t % 24 === 12) { Som.fx("pedra", .15); J.trem(1.5); } if (this.t > [124, 108, 92][J.dif]) espera_(this, "anda"); } q_presa() { return this.dor > 0 ? 12 : 14; }
  e_foice(dx, a, v, j) { const k = Math.round(38 / v), t = this.t, q = dx * this.dir, n = Math.round(30 / v); if (t < k - 10) { this.encara(dx, 10); this.vx = a > 114 ? this.dir * 1.5 * v : 0; this.an += .06; } else this.vx = 0; this.grav(); if (t === 2 && !this.d2) { this.d2 = 1; J.aviso(P("GARRAS CRUZADAS: ELE VAI VARRER. ABAIXE!", "CROSSED CLAWS: HE IS GOING TO SWEEP. DUCK!")); } if (t === k) { Som.fx("lanca"); J.novo(new ArcoVt(this, -40)); } if (t > k && t < k + 11 && q > -14 && q < 116 + j.mw && Math.abs(j.y - this.y) < 60 && j.y - j.alt < this.y - 32) j.ferir(11, this.x, true); const b = k + 11 + n; if (this.furia && t === b - 14) Som.fx("teriz2", .3); if (this.furia && t === b) { Som.fx("lanca"); J.novo(new ArcoVt(this, -10)); if (!this.d3) { this.d3 = 1; J.aviso(P("E DEPOIS POR BAIXO: PULE!", "AND THEN LOW: JUMP!")); } } if (this.furia && t > b && t < b + 11 && q > -14 && q < 116 + j.mw && j.y > this.y - 24) j.ferir(10, this.x, true); if (t > (this.furia ? b : k) + 34) espera_(this, "cansa"); }
  q_foice() { const v = vel_() * (1 + this.furia * .09), k = Math.round(38 / v), b = k + 11 + Math.round(30 / v), t = this.t; return t < k - 10 && this.vx ? Math.floor(this.an * 1.5) & 7 : t < k ? 20 : t < k + 16 ? 15 : this.furia ? (t < b ? 10 : t < b + 18 ? 23 : 12) : 12; }
  e_salto(dx, a, v, j) { const k = Math.round(32 / v), t = this.t; if (t < k) { this.vx = 0; this.grav(); this.encara(dx, 10); return; } if (t === k) { this.vy = -7.2; this.y -= 2; this.chao = false; this.vx = lim(dx / 50, -4.6, 4.6); Som.fx("teriz"); Som.fx("asa"); } this.grav(); if (this.chao && t > k + 6) { J.trem(12); Ctl.vibra(160); Som.fx("estrondo"); if (Math.abs(dx) < 60 + j.mw && j.y > this.y - 70) j.ferir(11, this.x, true); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 40, this.y, d, { v: 2.5, vida: 64, dano: 8 })); espera_(this, "cansa"); } } q_salto() { return this.t < 32 / vel_() ? 10 : 22; }
  e_arrasta(dx, a, v, j) { const k = Math.round(40 / v), t = this.t, n = 3 + (this.furia > 0); this.vx = 0; this.grav(); if (t < k - 6) this.encara(dx, 10); if (t < k && t % 5 === 0) { fagulha(this.x + this.dir * 70, this.y - 4, 4, 2.4, ROXO_V); if (t % 10 === 0) Som.fx("serra", .15); } if (t === 2 && !this.d4) { this.d4 = 1; J.aviso(P("ELE VAI JOGAR PEDRA! FIQUE NO ESPAÇO ENTRE AS MARCAS.", "HE IS GOING TO THROW ROCKS! STAND BETWEEN THE MARKS.")); } if (t === k) { Som.fx("lanca"); Som.fx("pedra"); J.trem(6); for (let i = 0; i < n; i++) J.novo(new PedradaVt(this.x + this.dir * 72, this.y - 14, lim(j.x + (i - (n - 1) / 2) * 66, J.trava[0] + 12, J.trava[1] - 12), this.y0)); } if (t > k + 40) espera_(this, "cansa"); } q_arrasta() { return this.t < Math.round(40 / vel_()) ? 23 : 15; }
  e_penas(dx, a, v, j) { const k = Math.round(44 / v), t = this.t, n = 3 + this.furia, p = Math.round(30 / v); this.vx = 0; this.grav(); this.encara(dx, 14); if (t === 3) { Som.fx("teriz"); if (!this.d5) { this.d5 = 1; J.aviso(P("PENAS AFIADAS! ALTA, ABAIXE. BAIXA, PULE.", "SHARP FEATHERS! HIGH, DUCK. LOW, JUMP.")); } } for (let i = 0; i < n; i++) if (t === k + i * p) { Som.fx("lanca", .5); J.novo(new PenaVt(this.x + this.dir * 40, this.y0 - (i % 2 ? 9 : 37), this.dir)); jorra(this.x + this.dir * 30, this.y - 60, 5, 2, PENA_V, { tam: 2, vida: 30 }); } if (t > k + n * p + 14) espera_(this, "cansa"); } q_penas() { return this.t < Math.round(44 / vel_()) ? 24 : 21; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [92, 78, 62][J.dif]) espera_(this, "anda"); } q_cansa() { return this.dor > 0 ? 16 : 12; }
  quadro() { if (this.vd <= 0) { const t = this.t; return t < 50 ? 17 : t < 90 ? 18 : Math.abs(J.jog.x - this.x) < 96 && t % 400 < 260 ? 26 : 25; } return super.quadro(); }
}
class ArcoVt { constructor(b, h) { Object.assign(this, { b, h, x: b.x, y: b.y, d: b.dir, t: 0, proj: true }); } passo() { if (++this.t > 12) this.morto = true; } desenhar(c) { if (V.tinta) return; const k = V.c, x = this.b.x + this.d * 40 - c.x, y = this.b.y + this.h - c.y; k.save(); k.globalAlpha = 1 - this.t / 13; for (let i = 0; i < 3; i++) for (let q = 0; q < 12; q++) { const a = q / 11; k.fillStyle = q % 3 ? "#e0b0ff" : "#ffffff"; k.fillRect(Math.round(x + this.d * (10 + a * 72)), Math.round(y - 6 + i * 6 - Math.sin(a * 3) * 5), 8, 2); } k.restore(); } }
class CorteVt { // rasgo de luz correndo pelo chão
  constructor(x, y, d, esp) { Object.assign(this, { x, y, d, t: -(esp || 0), proj: true, sempre: true }); }
  passo() { if (++this.t < 0) return; this.x += this.d * 2.9 * Math.sqrt(vel_()); if (this.t % 12 === 0) Som.fx("pedra", .1); if (this.t % 3 === 0) jorra(this.x, this.y - 2, 2, 1.6, ROXO_V, { tam: 2, vida: 20 }); if (acertou({ x: this.x, y: this.y - 9 }, 9, 9) && J.jog.ferir(8, this.x) || J.trava && (this.x < J.trava[0] || this.x > J.trava[1]) || this.t > 90) this.morto = true; }
  desenhar(c) { if (V.tinta || this.t < 0) return; const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); for (let i = 0; i < 3; i++) { const X = x - this.d * i * 7, h = 20 - i * 5; for (let q = 0; q < h; q += 2) { k.fillStyle = q > h - 6 ? "#ffffff" : "#c87cff"; k.fillRect(X + Math.round(q * .4) * this.d - 1, y - q, 4, 2); } } halo(x, y - 8, 14, "#a85cff"); }
}
class PedradaVt { // pedaço de basalto em arco, com marca
  constructor(x, y, X, chao) { const n = 56; Object.assign(this, { x, y, X, chao, t: 0, vx: (X - x) / n, vy: (chao - 8 - y - .1 * n * n) / n, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .2; this.x += this.vx; this.y += this.vy; if (acertou(this, 11, 11) && J.jog.ferir(8, this.x, true) || this.y > this.chao - 8) { this.morto = true; Som.fx("pedra", .5); jorra(this.x, Math.min(this.y, this.chao - 6), 14, 3, BASALTO_V, { tam: 3, vida: 40 }); } }
  desenhar(c) { if (!V.tinta) { V.c.fillStyle = J.t & 4 ? "#d88cff" : "#0c0814"; V.c.fillRect(Math.round(this.X - c.x) - 11, Math.round(this.chao - c.y) - 2, 22, 3); } sprM("coisvp", 5, this.x - c.x, this.y - c.y, false, { giro: this.t * .16 }); }
}
class PenaVt { // pena afiada
  constructor(x, y, d) { Object.assign(this, { x, y, d, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.x += this.d * 3.3 * Math.sqrt(vel_()); if (acertou(this, 11, 5) && J.jog.ferir(7, this.x) || J.trava && (this.x < J.trava[0] - 30 || this.x > J.trava[1] + 30) || this.t > 160) this.morto = true; }
  desenhar(c) { sprM("coisvp", 6, this.x - c.x, this.y - c.y, this.d < 0, { giro: .7 }); if (!V.tinta) halo(this.x + this.d * 10 - c.x, this.y - c.y, 9, "#5cffe0"); }
}
class SaiVt { // a luz calma do vórtice: a saída
  constructor(x, y) { Object.assign(this, { x, y, t: 0, longe: true, largo: true, sempre: true }); }
  get on() { const b = J.ents.find(e => e instanceof TerizVt); return J.chefeT > 0 && (!b || b.t > 100) || J.soCaminho; }
  passo() { if (this.on) this.t++; }
  desenhar(c) { if (!this.t || V.tinta) return; const x = this.x - c.x, y = this.y - c.y - 46, f = Math.min(1, this.t / 60); for (let i = 4; i > 0; i--) halo(x, y, (14 + i * 13) * f, i & 1 ? "#ffee9c" : "#b87cff"); for (let i = 0; i < 26; i++) { const a = i * .8 + this.t * .05, r = (i * 2.4) * f; V.c.fillStyle = i % 3 ? "#ffffff" : "#ffee74"; V.c.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * .9), 2, 2); } }
}

Object.assign(CRIAR, {
  chamavt: e => new ChamaVt(e.X, e.Y, e), pedravt: e => new PedraVt(e.X, e.Y, e), caivt: e => new CaiVt(e.X, e.Y, e), portalvt: e => new PortalVt(e.X, e.Y), bolavt: e => new BolaVt(e.X, e.Y, e), chuvavt: e => new ChuvaVt(e.X, e.Y, e), erasvt: e => new ErasVt(e.X, e.Y, e), feriavt: e => new FeriaVt(e.X, e.Y, e), paravt: e => new ParaVt(e.X, e.Y),
  estourovt: e => new EstouroVt(e.X, e.Y, e), ninhovt: e => new NinhoVt(e.X, e.Y, e), lajevt: e => new LajeVt(e.X, e.Y, e), saivt: e => new SaiVt(e.X, e.Y)
});

// ------------------------------------------------------------------ os fundos: o vórtice gira e pulsa
PECAS.vort = ["meio2_vort", [[4, 65, 63, 84]], [[77, 34, 74, 115]], [[162, 55, 49, 94]], [[230, 39, 120, 110]], [[367, 108, 70, 41]], [[437, 0, 105, 149]]];
const giraVt = (nome, vx, vy, R, cor) => (C, cam, t, sobe) => { const p = panDg(nome, C, cam, sobe, 1, -28, .04); if (!p || V.tinta) return; const x = p[0] + vx, y = p[1] + vy, k = V.c; if (x < -R * 2 || x > V.W + R * 2) return; for (let i = 0; i < 64; i++) { const u = (i * .137 + t * .0022) % 1, r = R * (1 - u), a = i * 2.4 + t * .008 + u * 5; k.fillStyle = cor[i % cor.length]; k.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * .42), i % 5 ? 2 : 3, i % 5 ? 1 : 2); } halo(x, y, R * .34 + Math.sin(t * .05) * 5, cor[1]); if (t % 330 < 5 || t % 330 > 9 && t % 330 < 12) { k.fillStyle = "rgba(220,190,255,.22)"; k.fillRect(0, 0, V.W, V.H); } };
const voaVt = LONGE_M([[160, 4, .55, -.5], [240, 4, .4, -.5], [900, 8, .7, -.8], [1000, 8, .6, -.8], [1500, 0, .7, .6]], "#4c2c6c", 78, (X, y, q, e, v, t, x) => bichoC(q + (t + x >> 3 & 3), X, y + x % 34, v > 0, { esc: e }));
{ const solta = ["solta", "vort", { v: .5, base: 158, vy: .85, vao: [70, 220] }];
  Object.assign(CENARIOS, { vtenc: { get chao() { const X = (J.cam.x + V.W / 2) / T, P_ = [[0, 84], [66, 84], [78, 78], [134, 78], [146, 72], [999, 72]]; let i = 1; while (X > P_[i][0]) i++; const [a, b] = [P_[i - 1], P_[i]]; return b[1] + (a[1] - b[1]) * (b[0] - X) / (b[0] - a[0]); }, l: [["pano", "pano_vulcao", { y: -28, vy: .04 }], ["faz", giraVt("pano_vulcao", 626, 58, 120, ["#ffffff", "#e08cff", "#a83cf0"])], ["faz", voaVt], solta] }, vtcra: { chao: 88, l: [["pano", "pano_vortex", { y: -28, vy: .04 }], ["faz", giraVt("pano_vortex", 462, 130, 170, ["#fff8d0", "#ffd87c", "#d89cff"])], ["nevoa", "rgba(24,8,40,.16)"]] } }); }

Object.assign(CONSTRUIR, {
  vort() {
    ChuvaVt.disse = 0; J.feriaVt = 0; const W = 412, H = 104, A = 84, B = 78, C = 72, D = 88, NI = [255, 285], LUTA = [352, 386], m = new Mapa(W, H, "vort"); m.ini = [5, A]; m.fim = [402, D]; m.cor = ["#14101c", "#5c2c9c", "#d8a0ff"]; m.cacos = BASALTO_V; m.quebra = "vort"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: 288, terra: "vort", cen: "vtenc" }, { x0: 288, x1: W, terra: "vort", cen: "vtcra", mescla: 60 }];
    m.metas = [[16, A], [32, A], [48, A], [62, A], [76, 79], [92, B], [108, B], [128, B], [148, C], [158, C], [198, C], [216, C], [232, C], [250, C], [264, C], [280, C], [290, C], [320, D], [336, D], [349, D], [402, D, "arena"]];
    m.terreno([[0, A], [66, A], [78, B], [134, B], [146, C], [160, C]]).terreno([[196, C], [292, C]]).terreno([[318, D], [352, D]]).terreno([[358, D], [380, D]]).terreno([[386, D], [W, D]]);
    const morte = (x0, x1, y0, y1) => { for (let x = x0; x < x1; x++) for (let y = y0; y <= y1; y++) if (!m.g[m.i(x, y)]) m.per[m.i(x, y)] = 2; }; morte(160, 196, 84, 85); morte(292, 318, 100, 101); morte(352, 358, 100, 101); morte(380, 386, 100, 101);
    const o = (n, x, y, q) => m.obj(n, x, y, q), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, aviso = (x, y, raio, a, c) => e("aviso", x, y, { raio, txt: P(a, c) }), laje = (x, y, n) => m.plat(x, y, n, "vort"), cham = (x, y, fase, per) => e("chamavt", x, y, { fase, per });

    // 1. a encosta: paraquedas, chinelo e fogo roxo
    e("paravt", 9, A); e("paravt", 2.6, A); aviso(6, A, 50, "O VULCÃO ROXO. TUDO O QUE O VÓRTICE ENGOLE VEM PARAR AQUI.", "THE VIOLET VOLCANO. EVERYTHING THE VORTEX SWALLOWS ENDS UP HERE."); it([[12, A, 0], [14, A, 11]]); o(4, 18, A + .1); e("compyr", 21, A, {}); e("compyr", 23, A, {}); o(0, 30, A + .1); e("velo", 31, A, { dir: -1, fraco: 1 }); laje(26, 81, 4); laje(30, 78, 6); e("feriavt", 33, 78, { q: 11 }); it([[27.5, 81, 11], [38, A, 11]]); cham(40, A, 0); cham(45, A, 90); it([[42.5, A, 11]]); o(5, 50, A + .1); aviso(50, A, 14, "QUE BICHO TEM GARRA DESSE TAMANHO?", "WHAT KIND OF ANIMAL HAS CLAWS THIS BIG?"); e("bastdg", 55, A, { dir: -1 }); it([[58, A, 0], [61, A, 11]]);
    // 2. o estouro
    e("posto", 65, A); o(2, 86, B + .1); e("fumadg", 82, B, { dir: -1 }); it([[79, B, 11], [85, B, 11]]); e("estourovt", 89, B, { x0: 89, x1: 134 }); laje(92, 75, 3); laje(96, 73, 7); laje(107, 75, 3); laje(111, 73, 7); laje(121, 75, 3); laje(125, 73, 6); it([[98, 73, 11], [101, 73, 11], [113, 73, 11], [116, 73, 19], [127, 73, 11], [119, B, 11]]); o(4, 104, B + .1); o(7, 118, B + .1); o(4, 132, B + .1);
    // 3. as pedras que flutuam
    e("posto", 149, C); it([[146, C, 11], [152, C, 0]]); e("bastdg", 155, C, { dir: -1 }); aviso(158, C, 14, "PEDRA RACHADA CAI. O ANEL DE LUZ JOGA A GENTE PARA CIMA.", "CRACKED ROCKS FALL. THE RING OF LIGHT THROWS US UP."); e("caivt", 163, C, { w: 4 }); e("pedravt", 168, 71, { dx: 5, w: 4, per: 220 }); laje(177, 71, 6); e("portalvt", 181, 71); laje(182, 65, 5); e("feriavt", 185, 65, { q: 10 }); e("pedravt", 187, 71, { dy: -3, w: 4, per: 190 }); e("caivt", 192, C, { w: 4 }); e("bolavt", 171, 66, { r: 2.6 }); e("bolavt", 189.6, 65, { r: 2.2, fase: 60 }); it([[163, 69, 11], [170.5, 68, 11], [178, 71, 11], [192, 69, 11]]); e("erasvt", 166, 60, { q: 8 }); e("erasvt", 179, 57, { q: 9 }); e("erasvt", 191, 61, { q: 8 });
    // 4. chuva de pedra nas ruínas
    e("posto", 199, C); it([[201, C, 0]]); e("chuvavt", 204, C, { x0: 204, x1: 248, per: 100 }); o(2, 210, C + .1); o(6, 216, C + .1); e("fumadg", 214, C, { dir: -1 }); laje(219, 69, 4); laje(223, 67, 6); it([[220.5, 69, 11], [225, 67, 18]]); e("velo", 227, C, { dir: -1 }); cham(232, C, 40); cham(236.6, C, 130); it([[234, C, 11], [240, C, 11]]); e("bastdg", 242, C, { dir: -1 }); o(0, 246, C + .1);
    // 5. o ninho
    e("posto", 251, C); it([[249, C, 0], [253, C, 11]]); e("ninhovt", 270, C, { x0: NI[0], x1: NI[1] }); laje(259, 69, 4); laje(277, 69, 4);
    // 6. a descida para dentro da cratera
    e("posto", 287, C); aviso(289, C, 16, "O CORAÇÃO DA ILHA! TEM NAVIO, ÁRVORE E ATÉ CABINE DE TELEFONE BOIANDO NA LUZ.", "THE HEART OF THE ISLAND! SHIPS, TREES, EVEN A PHONE BOOTH FLOATING IN THE LIGHT."); e("caivt", 295, 74, { w: 4 }); laje(298, 77, 5); e("pedravt", 305.4, 80, { dx: 3, w: 4, per: 200 }); laje(310, 83, 5); e("caivt", 316, 86, { w: 3 }); e("bolavt", 301, 71, { r: 2.2 }); it([[295, 71, 11], [300, 77, 11], [307, 77, 11], [312, 83, 11]]); e("erasvt", 303, 70, { q: 9 }); e("erasvt", 313, 74, { q: 8 });
    e("posto", 320, D); it([[322, D, 0]]); e("compyr", 326, D, {}); e("compyr", 328, D, {}); e("compyr", 330, D, {}); o(6, 324.6, D + .1); cham(333, D, 0); e("velo", 338, D, { dir: -1, fraco: 1 }); o(5, 336, D + .1); laje(330, 85, 4); laje(334, 82, 5); e("feriavt", 337, 82, { q: 11 }); cham(342, D, 90); it([[340, D, 11], [331.5, 85, 11]]); e("erasvt", 330, 76, { q: 8 });
    // 7. o guardião
    e("posto", 346, D); it([[344.4, D, 0], [347.6, D, 1], [349, D, 7]]); aviso(345, D, 16, "TEM ALGUÉM ENORME VIGIANDO ESTE LUGAR.", "SOMEBODY ENORMOUS IS WATCHING OVER THIS PLACE."); e("lajevt", 355, D, { lado: -1 }); e("lajevt", 383, D, { lado: 1 }); e("arena", LUTA[0], D, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "cheteriz", chefe: (x, y) => new TerizVt(x, y, { c0: 358, c1: 380 }) }); e("erasvt", 364, 77, { q: 9 }); e("erasvt", 376, 75, { q: 8 });
    o(3, 393, D + .1); it([[390, D, 11], [397, D, 11]]); e("saivt", 402, D); e("saida", 402, D, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
