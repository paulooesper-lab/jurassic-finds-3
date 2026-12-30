// Jurassic Finds 2, fase 11: a fuga de avião. Copas > o encontro das águas > a tempestade > o pôr do sol, com o Tapejara gigante albino. A tela anda sozinha; só tem pterossauro
"use strict";
const FOLHA_V = ["#3c7a2c", "#6cb43c", "#1c4a1c", "#c8d45c"], LATA_V = ["#ffce34", "#e8dcc4", "#8c8c94", "#ffffff"], PENUGEM_V = ["#ffffff", "#ffd0d0", "#e89c9c"], ASA_V = .42;

Object.assign(CENARIOS, {
  copasv: { l: [["pano", "pano_copas", { y: -20 }], ["solta", "copasm", { v: .55, base: 262, vy: 0, vao: [-34, -14] }], ["solta", "copasv2", { v: 1, base: 288, vy: 0, vao: [-30, -10] }]] },
  nuvemv: { l: [["pano", "pano_nuvem", { y: -16 }], ["solta", "nuvensv", { v: .4, base: 222, vy: 0, vao: [60, 190] }]] },
  entardev: { l: [["pano", "pano_entarde", { y: -28 }]] }
});
PECAS.nuvensv = ["meio2_nuvem", [[4, 22, 30, 16]], [[42, 23, 77, 17]], [[125, 0, 76, 45]], [[208, 22, 36, 16]], [[252, 15, 52, 27]], [[312, 16, 45, 25]]];
PECAS.copasm = PECAS.copasv2 = ["meio2_copas", [[1, 0, 72, 98]], [[78, 0, 71, 98]], [[155, 0, 74, 98]], [[310, 0, 68, 98]]];
const NUVEM_V = [[4, 22, 30, 16], [42, 23, 77, 17], [125, 0, 76, 45], [208, 22, 36, 16], [252, 15, 52, 27], [312, 16, 45, 25]], COPA_V = [[1, 0, 72, 98], [78, 0, 71, 98], [155, 0, 74, 98], [233, 0, 73, 98], [310, 0, 68, 98], [386, 0, 118, 98]];
function nuvemV(q, x, y, esc, alfa, vira) { const im = IMT("meio2_nuvem"), [a, b, w, h] = NUVEM_V[q % 6], k = V.c, W = Math.round(w * esc), H = Math.round(h * esc); if (!im || x + W / 2 < 0 || x - W / 2 > V.W) return; k.save(); k.globalAlpha = alfa == null ? 1 : alfa; k.imageSmoothingEnabled = false; k.translate(Math.round(x), Math.round(y)); if (vira) k.scale(-1, 1); k.drawImage(im, a, b, w, h, -W >> 1, -H >> 1, W, H); k.restore(); }
const noCeu = (e, folga) => J.mapa.sx + V.W + (folga || 0) > e.x; // já entrou na tela pela direita

// ------------------------------------------------------------------ o aviãozinho
class AviaoV extends Humano {
  constructor(q, x, y) { super(q, x, y); const m = J.mapa; m.sx = Math.max(0, x - 110); Object.assign(this, { voa: true, mw: 30, alt: 24, rx: x - m.sx, y: y + 12, dir: 1, giro: 0, vs: 2, redeT: 0, forte: 0, abalo: 0, bal: 0, segunda: 0, inv: 90 }); }
  get cy() { return this.y - 12; }
  static painel(bx, by) { const c = V.c, j = J.jog, X = bx + 33, y = by + 27, ok = !(j.redeT > 0), w = 40, b = X + 28; caixa(bx, by, 26, 26, "#10203a"); spr("fx", j.forte > 0 ? 1 : 0, bx + 13, by + 18, false, { esc: .8 }); c.fillStyle = "#0c0c18"; c.fillRect(bx - 1, by + 27, 30, 9); txt(P("ASAS", "WINGS"), bx + 13, by + 28, j.forte > 0 ? "verm" : "ouro", 0, "c"); txt(P("REDE", "NET"), X, y, ok && J.t & 16 ? "ouro" : "azul"); c.fillStyle = "#000"; c.fillRect(b, y - 1, w + 2, 8); c.fillStyle = ok ? "#ffd84c" : "#a86a1c"; c.fillRect(b + 1, y, Math.ceil(w * (1 - lim(j.redeT / 230, 0, 1))), 6); }
  curar(v) { super.curar(v); Som.fx("kit"); }
  ferir(d, deX, f) { if (this.est === "plana") return false; const r = super.ferir(d, deX, f); if (r) { Som.fx("lataria"); jorra(this.x, this.cy, 12, 3, LATA_V, { tam: 2, vida: 40 }); this.abalo = 18; if (this.est === "dor") this.est = "livre"; this.vx = -1.6; this.vy = this.cy > 112 ? -1.4 : 1.4; } return r; }
  morrer() { // não cai de repente: ele plana, e dá para religar o motor uma vez em cada trecho
    if (/morto|plana/.test(this.est)) return; if (!this.segunda) { this.segunda = 1; Object.assign(this, { est: "plana", t: 0, pega: 0, vida: 1, inv: 999 }); Som.fx("estrondo"); J.aviso(P("O MOTOR APAGOU! APERTE SEM PARAR PARA LIGAR!", "THE ENGINE DIED! MASH THE BUTTONS TO RESTART IT!")); return; } super.morrer(); this.vy = 0; this.vx = 0;
  }
  roda(d) { // o fim do mundo é longe, mas não é infinito: volta um pedaço sem ninguém notar
    J.mapa.sx -= d; J.cam.x -= d; this.x -= d; for (const e of J.ents) e.x -= d; for (const f of J.fxs) f.x -= d;
  }
  passo(k, ap) {
    const m = J.mapa; this.t++; for (const n of ["inv", "rec", "miraT", "falaT", "redeT", "forte", "abalo"]) if (this[n] > 0) this[n]--; if (!J.mortoT) m.sx += this.vs; if (m.sx > m.w * T - V.W - 400) this.roda(1600); this.chao = false; this.firme = 0; m.tempestade = m.sx > 296 * T && m.sx < 552 * T;
    if (this.est === "morto") { this.vy = Math.min(2.6, this.vy + .04); this.y += this.vy; this.giro = aprox(this.giro, .5, .01); this.x = m.sx + this.rx + this.t * .6; if (this.t % 3 === 0) J.fx(14, this.x - 6, this.cy - 8, { vy: -1, vx: -1, vida: 40 }); J.cam.x = m.sx; return; }
    if (this.est === "plana") { this.y = Math.min(206, this.y + .38); this.giro = aprox(this.giro, .22, .01); if (ap.b || ap.c || ap.a || ap.e || ap.cima || ap.baixo) { this.pega++; Som.fx("motoral", .1); this.abalo = 6; } if (this.t % 5 === 0) J.fx(14, this.x + 26, this.cy - 8, { vy: -.9, vx: -1.4, vida: 38 }); if (this.pega >= 9) { this.est = "livre"; this.vida = this.vidaMax * .4; this.inv = 130; Som.fx("motoral"); Som.fx("kit"); J.aviso(P("PEGOU! ESSE AVIÃO É TEIMOSO.", "IT STARTED! THIS PLANE IS STUBBORN.")); } else if (this.t > 260) { this.est = "livre"; this.segunda = 1; this.vida = 0; super.morrer(); this.vy = 0; } this.x = m.sx + this.rx; J.cam.x = m.sx; return; }
    if (J.fimT) { this.vx = aprox(this.vx, 1.6, .03); this.vy = aprox(this.vy, .5, .02); if (this.t % 4 === 0) J.fx(14, this.x + 24, this.cy - 10, { vy: -.9, vx: -1.6, vida: 40 }); if (J.fimT === 20) Som.fx("lataria"); this.rx += this.vx; this.y += this.vy; this.x = m.sx + this.rx; this.giro = aprox(this.giro, .16, .004); J.cam.x = m.sx; return; }
    const dx = k.dir - k.esq, dy = k.baixo - k.cima, vm = 2.5 * (dx && dy ? .86 : 1); if (dy && dy !== this.dyA) { this.dyA = dy; this.bal++; } this.vx = aprox(this.vx, dx * vm * .9, .2); this.vy = aprox(this.vy, dy * vm, .22); this.rx = lim(this.rx + this.vx + (m.empX || 0), 46, V.W - 62); this.y = lim(this.y + this.vy + (m.empY || 0), 60, 214); m.empX = m.empY = 0; this.x = m.sx + this.rx; J.cam.x = m.sx; this.giro = aprox(this.giro, lim(this.vy * .07, -.2, .2), .02);
    if (m.mata && this.cy > 192 && m.sx + this.rx < m.mata * T) { if (this.ferir(6, this.x)) J.trem(5); for (let i = 0; i < 4; i++) J.fx(0, this.x + sorte(-20, 20), this.y, { cor: escolha(FOLHA_V), tam: 3, vx: sorte(-2, 0), vy: sorte(-2, 0), g: .05, vida: 40 }); this.vy = -2.6; }
    if ((k.b || window.CELULAR) && this.rec <= 0) { this.rec = this.forte > 0 ? 9 : 11; const a = this.giro * 5, N = (y, b) => J.novo(new Dardo(this.x + 32, this.cy + y, 9.4, a + b, this.forte > 0 ? 1 : 0)); N(3, 0); if (this.forte > 0) { N(-2, -1.1); N(8, 1.1); } Som.fx("dardo", .1); }
    if ((ap.c || ap.e) && !(this.redeT > 0)) { this.redeT = 230; Som.fx("rede"); Som.fx("lanca"); J.novo(new RedeG(this.x + 40, this.cy, this.giro * 3)); }
    if (this.t % 34 === 0) Som.fx("motoral", .04); const v = this.vida / this.vidaMax; if (v < .62 && this.t % (v < .3 ? 4 : 11) === 0) J.fx(14, this.x - 10, this.cy - 10, { vx: -1.4, vy: -.5, vida: 30, esc: v < .3 ? 1 : .7 });
  }
  desenhar(c) {
    if (this.inv > 0 && this.est === "livre" && !J.fimT && (this.inv >> 1) & 1) return; const x = this.x - c.x, y = this.cy - c.y + (this.abalo > 0 ? (this.abalo & 2 ? 2 : -2) : Math.sin(this.t * .07) * 1.2), v = this.vida / this.vidaMax, ruim = /plana|morto/.test(this.est) || J.fimT, q = ruim || v <= .3 ? 3 : v <= .62 ? 2 : this.vy < -1.5 ? 4 : this.vy > 1.5 ? 5 : 1; spr("aviao", q, x - 2, y + 22 + (q === 5 ? 4 : 0), false, { esc: ASA_V, giro: this.giro * (q === 4 || q === 5 ? .3 : 1) });
    if (V.tinta || q > 3) return; const n = J.quem, A = window.ARTE.spr[n], f = A && A[8], im = IMT(n); if (f && im) { const k = V.c; k.save(); k.translate(Math.round(x + 11), Math.round(y - 10 + this.giro * 12)); k.beginPath(); k.rect(-1, 0, 8, 7); k.clip(); k.fillStyle = "#3c5464"; k.fillRect(-1, 0, 8, 7); if (CABECA[n] == null) Submarino.rosto(-999, -999, 1); k.drawImage(im, f[0] + (CABECA[n] == null ? f[4] : CABECA[n]) - 7, f[1], 14, 13, -2, 0, 10, 9); k.restore(); }
    if (this.est === "plana") { const w = 60; V.c.fillStyle = "#000"; V.c.fillRect(Math.round(x - 31), Math.round(y - 40), w + 2, 7); V.c.fillStyle = J.t & 4 ? "#ffd84c" : "#ff8a34"; V.c.fillRect(Math.round(x - 30), Math.round(y - 39), Math.round(w * this.pega / 9), 5); }
  }
}
class RedeG { // rede carregada: abre no ar e pega o bando inteiro
  constructor(x, y, vy) { Object.assign(this, { x, y, vy, t: 0, r: 8, proj: true, sempre: true, foi: new Set() }); }
  passo() { this.t++; this.x += 6.4 + J.jog.vs * .5; this.y += this.vy; this.r = Math.min(40, this.r + 1.7); if (this.t > 58) this.morto = true; for (const e of J.ents) { if (!e.levar || e.fora || this.foi.has(e)) continue; const L = e.partes ? e.partes() : [[e.x, e.y, e.mw || 14, e.alt || 20]]; if (L.some(p => Math.abs(p[0] - this.x) < p[2] + this.r && this.y + this.r > p[1] - p[3] && this.y - this.r < p[1])) { this.foi.add(e); e.levar("rede", 8, 1); Som.fx("rede", .2); } } }
  desenhar(c) { spr("fx", 11, this.x - c.x, this.y - c.y + 20, false, { esc: this.r / 17, giro: this.t * .06, alfa: this.t > 46 ? .5 : 1 }); }
}
{ // a câmera, o painel e o piloto só existem quando o mapa é de voo
  const antes = J.comecar; J.comecar = function (id, ...r) { antes.call(this, id, ...r); if (this.mapa && this.mapa.voo) { const j = this.jog; this.jog = new AviaoV(j.quem, j.x, this.ponto ? j.y : j.y); this.jog.muni = j.muni; this.cam.x = this.mapa.sx; this.cam.y = 0; } };
  const cam = J.alvoCam; J.alvoCam = function () { return this.mapa && this.mapa.voo ? [this.mapa.sx || 0, 0] : cam.call(this); };
  const hud = J.hud; J.hud = function () { hud.call(this); if (this.mapa.voo) AviaoV.painel(window.CELULAR ? 6 : 8, 6); };
}

// ------------------------------------------------------------------ quem mora no céu
class VoadorV { // k: 0 Tapejara, 1 Nictossauro, 2 Guidraco. tipo: onda, reto, mira (para, grita e vem), tras, cima
  constructor(o) { Object.assign(this, { k: 0, tipo: "onda", i: 0, y: 100, rx: V.W + 50, dorme: 0, inimigo: true, sempre: true, largo: true, an: Math.random() * 4, dir: -1 }, o); this.y0 = this.y; this.t = -(this.atraso || 0); this.res = [1.4, 1, 3][this.k]; this.esc = [.8, .74, .72][this.k]; if (this.tipo === "tras") { this.rx = -50; this.dir = 1; } if (this.tipo === "cima") { this.rx = V.W * .72 + this.i * 26; this.y = -30; } this.x = J.mapa.sx + this.rx; }
  get fora() { return this.dorme > 0 || this.t < 0; }
  partes() { return this.fora ? [] : [[this.x, this.y + 13, 19, 27]]; }
  pega(px, py, f) { return !this.fora && Math.abs(px - this.x) < 34 + (f || 0) && Math.abs(py - this.y) < 19 + (f || 0); }
  levar(t, f) { if (this.fora) return false; this.pisca = 6; this.res -= t === "dardo" ? f : f + 3; if (this.res <= 0) { this.dorme = 1; this.vy = -1.4; J.dormiram++; Som.fx("osso", .1); Som.fx("tapej", .3); jorra(this.x, this.y, 8, 2, PENUGEM_V, { tam: 1, vida: 26 }); if (this.da != null) J.novo(new CaixaPQ(this.x, this.y, { q: this.da, solta: 1 })); } return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, s = J.mapa.sx, v = vel_(); if (this.t < 0) { this.x = s + this.rx; return; } this.an += .17;
    if (this.dorme > 0) { this.dorme++; this.vy = Math.min(1.5, this.vy + .05); this.y += this.vy; this.rx -= .7; this.x = s + this.rx; if (this.dorme === 30) J.zzz(this.x, this.y - 14); if (this.y > 260 || this.rx < -80) this.morto = true; return; }
    const e = this.tipo; if (e === "onda") { this.rx -= 1.3 * v; this.y = this.y0 + Math.sin(this.t * .045 + this.i * .5) * (this.amp || 28); } else if (e === "reto") { this.rx -= 3.1 * v; this.y += Math.sin(this.t * .1) * .3; } else if (e === "tras") { this.rx += (this.rx < 40 ? 2 : 1.5) * v; this.y = this.y0 + Math.sin(this.t * .05 + this.i) * 16; } else if (e === "cima") { if (this.t < 26) { this.y = -10 + this.t * .4; } else { this.rx -= 2.6 * v; this.y += 3 * v; } }
    else if (e === "mira") { if (this.t < 60) { this.rx = aprox(this.rx, V.W - 60 - this.i * 34, 2.4); this.y += lim(j.cy - this.y, -.5, .5); } else if (this.t < 100 / v) { if (this.t === 62) Som.fx("tapej"); this.y += lim(j.cy - this.y, -.8, .8); } else { if (!this.vai) { const d = Math.hypot(j.rx - this.rx, j.cy - this.y) || 1; this.vai = [(j.rx - this.rx) / d * 4.8 * v, (j.cy - this.y) / d * 4.8 * v]; } this.rx += this.vai[0]; this.y += this.vai[1]; } }
    this.x = s + this.rx; if (this.pega(j.x, j.cy, -5) && j.ferir(8, this.x)) { this.res = 0; this.levar("choque", 9); } if (this.rx < -90 || this.rx > V.W + 260 || this.y > 270) this.morto = true;
  }
  desenhar(c) { if (this.t < 0) return; const x = this.x - c.x, y = this.y - c.y, m = this.tipo === "mira" && this.t > 60 && !this.vai, q = this.k * 4 + (this.dorme ? 3 : this.vai || (this.tipo === "cima" && this.t > 26) ? 2 : (Math.floor(this.an) & 1)), o = { esc: this.esc }; if (this.pisca & 1) o.tinta = "#ffffff"; if (this.dorme) o.giro = this.dorme * .012 * this.dir; spr("voador", q, x + (m ? (this.t & 2 ? 1 : -1) : 0), y, this.dir < 0, o); if (m && J.t & 8 && !V.tinta) txt("!", x, y - 32, "verm", 1, "c"); if (this.da != null && !this.dorme && !V.tinta) spr("obj_ceu", this.da, x, y + 34, false, { esc: .6 }); }
}
class BandoV { // solta o bando quando a tela chega
  constructor(x, y, o) { Object.assign(this, { x, y, o, sempre: true }); }
  passo() { if (!noCeu(this)) return; const o = this.o, n = o.n || 3; for (let i = 0; i < n; i++) J.novo(new VoadorV({ k: o.k || 0, tipo: o.tipo || "onda", i, y: this.y + (o.dy || 0) * i * (o.leque ? (i & 1 ? 1 : -1) : 1), atraso: i * (o.gap || 16), amp: o.amp, da: i === n - 1 ? o.da : null })); if (o.tipo === "tras" && !BandoV.disse) { BandoV.disse = 1; J.aviso(P("TEM MAIS VINDO POR TRÁS!", "MORE OF THEM COMING FROM BEHIND!")); } this.morto = true; }
  desenhar() { }
}
class CaixaPQ { // paraquedas: 0 ferramenta, 1 remédio, 2 dardo forte
  constructor(x, y, o) { Object.assign(this, { x, y: o.solta ? y : -24, y1: y, q: o.q || 0, solta: o.solta, t: 0, sempre: true, largo: true }); }
  passo() { if (!this.solta && !noCeu(this, 20)) return; this.t++; this.y += this.y < this.y1 && !this.solta ? .9 : .28; this.x += Math.sin(this.t * .05) * .5; const j = J.jog; if (Math.abs(j.x - this.x) < 38 && Math.abs(j.cy - this.y) < 30 && !/morto|plana/.test(j.est)) { this.morto = true; Som.fx("item"); if (this.q === 2) { j.forte = 720; J.aviso(P("DARDO FORTE, E DE TRÊS EM TRÊS!", "STRONG DARTS, THREE AT A TIME!")); } else { j.curar(this.q ? 60 : 34); J.aviso(this.q ? P("AVIÃO QUASE NOVO!", "THE PLANE IS ALMOST AS GOOD AS NEW!") : P("CONSERTO RÁPIDO!", "QUICK FIX!")); } } if (this.y > 250 || this.x < J.mapa.sx - 60) this.morto = true; }
  desenhar(c) { spr("obj_ceu", this.q, this.x - c.x, this.y - c.y + 24, false, { giro: Math.sin(this.t * .05) * .12 }); }
}

// ------------------------------------------------------------------ o que fica no caminho
class CopaV { // árvore mais alta que as outras
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q || 0, largo: true, longe: true, sempre: true }); }
  pega(px, py, f) { const w = COPA_V[this.q][2] / 2 + (f || 0), d = Math.abs(px - this.x); return d < w + 18 && py + 9 > this.y + 14 + Math.max(0, d - w * .5) * .5 - (f || 0); }
  passo() { const j = J.jog; if (this.pega(j.x, j.cy, -8)) { if (j.ferir(8, this.x)) jorra(j.x, j.cy, 16, 3, FOLHA_V, { tam: 3, vida: 46 }); j.vy = -2.8; } if (this.x < J.mapa.sx - 120) this.morto = true; }
  desenhar(c) { const im = IMT("meio2_copas"), [a, b, w, h] = COPA_V[this.q], x = Math.round(this.x - c.x - w / 2), y = Math.round(this.y - c.y); if (!im || x > V.W || x + w < 0) return; const k = V.c; for (let i = 0, Y = y + h - 26; Y < V.H; i++, Y += 34) k.drawImage(im, a, b + h - 40, w, 40, x, Y, w, 40); k.drawImage(im, a, b, w, h, x, y, w, h); }
}
class AgulhaV { // pedra de pé ou pendurada
  constructor(x, y, o) { Object.assign(this, { x, y, teto: !!o.teto, largo: true, longe: true, sempre: true }); }
  pega(px, py, f) { const d = this.teto ? this.y - py : py - this.y, w = 3 + lim(d, 0, 200) * .17; return d > -12 - (f || 0) && Math.abs(px - this.x) < w + 24 + (f || 0); }
  passo() { const j = J.jog; if (this.pega(j.x, j.cy, -7)) { if (j.ferir(11, this.x)) jorra(j.x + 20, j.cy, 14, 3, ESTILHACO, { tam: 3, vida: 40 }); j.vy = this.teto ? 2.6 : -2.6; } if (this.x < J.mapa.sx - 120) this.morto = true; }
  desenhar(c) { const x = this.x - c.x; if (x < -80 || x > V.W + 80) return; if (this.teto) spr("obj_ceu", 4, x, this.y - c.y, false); else spr("obj_ceu", 3, x, this.y - c.y + 200, false); }
}
class RaioV { // a nuvem escura estala, a linha fina avisa, e o raio desce
  constructor(x, y, o) { Object.assign(this, { x, y, t: o.fase || 0, per: o.per || 150, largo: true, sempre: true }); }
  get fase() { return this.t % this.per; }
  pega(px, py, f) { const q = this.fase; return Math.abs(px - this.x) < 26 + (f || 0) && py > this.y - 20 && q > this.per - 64; }
  passo() { if (!noCeu(this, 60)) return; this.t++; const j = J.jog, q = this.fase; if (q === this.per - 60) Som.fx("choque", .3); if (q === this.per - 16) { Som.fx("trovao"); J.trem(6); this.z = Array.from({ length: 9 }, () => sorte(-9, 9)); } if (q > this.per - 16 && Math.abs(j.x - this.x) < 34 && j.cy > this.y) j.ferir(11, this.x, true); if (this.x < J.mapa.sx - 90) this.morto = true; }
  desenhar(c) { const x = Math.round(this.x - c.x), y = this.y - c.y, k = V.c, q = this.fase; if (x < -70 || x > V.W + 70) return; if (q > this.per - 60 && !V.tinta) { const raio = q > this.per - 16; if (raio) { let a = 0; for (let i = 0; i < 9; i++) { const Y = y + 10 + i * 24, b = this.z ? this.z[i] : 0; for (const [cor, w] of [["#7a5cff", 7], ["#d8c8ff", 4], ["#ffffff", 2]]) { k.strokeStyle = cor; k.lineWidth = w; k.beginPath(); k.moveTo(x + a, Y); k.lineTo(x + b, Y + 25); k.stroke(); } a = b; } } else if (J.t & 2) { k.fillStyle = "#ffe48c"; for (let Y = y + 20; Y < V.H; Y += 9) k.fillRect(x, Y, 1, 5); } } spr("obj_ceu", 6, x, y + 34, false, { esc: 1.1 + (q > this.per - 60 ? (J.t & 2) * .02 : 0) }); }
}
class VentoV { // corrente de ar: risco no céu mostra para onde empurra
  constructor(x, y, o) { Object.assign(this, { x, y, x1: x + (o.w || 20) * T, d: o.d || 1, largo: true, sempre: true }); }
  passo() { const j = J.jog, s = J.mapa.sx; if (s > this.x1 - this.x + this.x + 40) { this.morto = true; return; } if (s + V.W < this.x) return; const w = this.x1 - this.x; if (j.x > this.x && j.x < this.x + w) J.mapa.empY = this.d * 1.15; if (J.t % 2 === 0) { const X = this.x + Math.random() * w; if (X > s && X < s + V.W) J.fx(0, X, this.d > 0 ? sorte(0, 120) : sorte(100, 224), { cor: escolha(["#d8ece4", "#90b4ce", "#ffffff"]), tam: 1, vx: -1, vy: this.d * sorte(3.4, 5), vida: 34 }); } }
  desenhar(c) { if (V.tinta) return; const w = this.x1 - this.x; for (let i = 24; i < w; i += 70) { const x = Math.round(this.x + i - c.x); if (x < -10 || x > V.W + 10) continue; const y = 112 + ((J.t * this.d * 1.4) % 40), k = V.c; k.fillStyle = xadrez(8, "#d8ece4"); for (let r = 0; r < 8; r++) k.fillRect(x - (this.d > 0 ? 8 - r : r), Math.round(y + r * 1.4), (this.d > 0 ? 8 - r : r) * 2 + 1, 2); } }
}
class NuvemT { // banco de nuvem que esconde a troca do céu
  constructor(x, y, o) { Object.assign(this, { x, y, w: o.w || 120, proj: true, sempre: true }); }
  passo() { if (this.x < J.mapa.sx - 340) this.morto = true; }
  desenhar(c) { const x = this.x - c.x; if (x < -300 || x > V.W + 300 || V.tinta) return; for (let i = 0; i < 74; i++) { const a = ruido1(i * 4.7) * 2 - 1, b = ruido1(i * 9.3 + 1), L = i < 44 ? .7 : 1.15; nuvemV(i < 44 ? [2, 5, 1, 2, 4][i % 5] : Math.floor(ruido1(i * 2.1) * 6), x + a * this.w * L, -8 + b * 240, i < 44 ? 2 : 1.6, i < 44 ? 1 : .86, i & 1); } }
}
class NuvemF { constructor(x, y, o) { Object.assign(this, { x, y, q: o.q || 2, esc: o.esc || 1.7, proj: true, sempre: true }); } passo() { if (noCeu(this, 120)) this.x -= 1.3; if (this.x < J.mapa.sx - 160) this.morto = true; } desenhar(c) { if (!V.tinta) nuvemV(this.q, this.x - c.x, this.y, this.esc, .8); } }
class SombraG { // ele já está de olho: passa por trás da tempestade, e o relâmpago mostra a cor
  constructor(x, y, o) { Object.assign(this, { x, y, t: -1, d: o.d || 1, txt: o.txt, fundao: true, largo: true, sempre: true }); }
  passo() { if (this.t < 0) { if (noCeu(this)) { this.t = 0; this.rx = this.d > 0 ? -150 : V.W + 150; Som.fx("tapeg2", .4); if (this.txt) J.aviso(this.txt); } return; } this.t++; this.rx += this.d * 1.7; this.X = this.rx; if (this.t % 90 === 60) J.relamp = 20; if (Math.abs(this.rx - V.W / 2) > V.W / 2 + 180) this.morto = true; }
  desenhar(c) { if (this.t < 0) return; const luz = J.relamp > 4, q = [0, 1, 2, 1][Math.floor(this.t * .06) & 3], y = this.y + Math.sin(this.t * .03) * 10; spr("tapegi", q, this.rx, y, this.d < 0, luz ? { esc: .8 } : { esc: .8, tinta: "#1c2444", alfa: .72 }); if (!luz && !V.tinta) halo(this.rx + this.d * 70, y - 26, 6, "#ff3434"); }
}
class MarcaV { // ponto de retorno no ar
  constructor(x) { Object.assign(this, { x, y: 0, sempre: true }); }
  passo() { const j = J.jog; if (this.on || j.x < this.x || /morto|plana/.test(j.est) || J.dif > 1) return; this.on = 1; j.segunda = 0; J.ponto = [this.x, 112]; Som.fx("posto"); J.aviso(TX.posto); }
  desenhar() { }
}
class ArenaV {
  constructor(x, y) { Object.assign(this, { x, y, sempre: true }); J.chefe = new TapeG(x, y); J.novo(J.chefe); }
  passo() { if (this.on || J.jog.x < this.x || /morto|plana/.test(J.jog.est)) return; this.on = 1; for (const e of J.ents) if (e instanceof SombraG || (e.inimigo && e !== J.chefe)) e.morto = true; J.chefe.acorda(); Som.musica("chefetape"); J.musicaV = null; }
  desenhar() { }
}

// ------------------------------------------------------------------ o Tapejara gigante albino
FERA.tapeg = { mw: 60, alt: 60, res: 1e9, v: 1, cor: 3, dano: 13, cab: [70, 60], corpo: 110, vida: [70, 120, 134], couro: .7, voz: "tapeg", voz2: "tapeg2", nome: P("TAPEJARA GIGANTE ALBINO", "GIANT ALBINO TAPEJARA"), q: CHQ };
class TapeG extends Chefao {
  constructor(x, y) { super(x, y, "tapeg", { caiu: P("ELE FICOU COM SONO E FOI PLANANDO DEVAGAR ATÉ SUMIR NAS NUVENS.", "IT GOT SLEEPY AND GLIDED SLOWLY DOWN INTO THE CLOUDS.") }); Object.assign(this, { rx: V.W * .72, cy: 330, chao: true, sempre: true, largo: true, n: "tapeg", passa: 0, solta: 0 }); }
  acorda() { this.escondido = false; this.dir = -1; espera_(this, "entra"); }
  get sumido() { return this.est === "nuvem" && !this.corre; }
  partes() { return /espera|entra/.test(this.est) || this.sumido || this.vd <= 0 ? [] : [[this.x, this.cy + 26, 46, 52], [this.x + this.dir * 70, this.cy + 10, 34, 54]]; }
  pega(px, py, f) { return !/espera|entra|preso|cansa/.test(this.est) && !this.sumido && this.vd > 0 && Math.abs(px - this.x) < 88 + (f || 0) && Math.abs(py - this.cy) < 32 + (f || 0); }
  levar(t, f, d) { if (/espera|entra/.test(this.est) || this.sumido || this.rx > V.W + 60) return false; if (/flash|rede/.test(t)) { t = "choque"; f = 3; Som.fx("tapeg2", .4); } if (this.est === "cansa") f *= 1.4; return super.levar(t, f, d); }
  aoRugir() { J.novo(new CaixaPQ(J.mapa.sx + V.W * .42, 90, { q: this.furia > 1 ? 2 : 1, solta: 1 })).y = -20; J.mapa.nevoaA = 0; }
  escolhe() { return [["nuvem", "mergulho", "nuvem"], ["vento", "mergulho", "nuvem", "vento"], ["agarra", "vento", "agarra", "mergulho"]][this.furia][this.seq % (this.furia ? 4 : 3)]; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.dor > 0) this.dor--; const j = J.jog, m = J.mapa, v = vel_() * (1 + this.furia * .06); if (this.est === "espera") { this.x = m.sx + 9999; return; } this.an += .1; this.chao = true;
    if (this.vd <= 0) { m.nevoaA = 0; if (this.t === 1) { Som.fx("tapeg2"); for (const e of J.ents) if (e instanceof VoadorV) e.tipo = "reto"; } this.rx += (V.W * .62 - this.rx) * .02; this.cy += this.t < 40 ? 0 : .5; if (this.t % 50 === 30) J.zzz(m.sx + this.rx - 60, this.cy - 40); if (this.t > 250) J.vencer(); } else { const g = this["e_" + this.est]; g ? g.call(this, j, v, m) : this.t > 40 && espera_(this, "anda"); }
    this.x = m.sx + this.rx; this.y = Math.min(370, this.cy + 30); if (this.pega(j.x, j.cy, -14) && !J.cena) j.ferir(this.corre ? 13 : 8, this.x, true);
  }
  vai(x, y, a, b) { this.rx += lim(x - this.rx, -a, a); this.cy += lim(y - this.cy, -(b || a), b || a); }
  e_entra(j, v, m) { const t = this.t; J.cena = true; this.rx = V.W * .7; if (t < 30) this.cy = 330; else this.vai(this.rx, 92, 1, 3.6); if (t === 6) J.aviso(P("AS NUVENS ESTÃO SE MEXENDO...", "THE CLOUDS ARE MOVING...")); if (t % 4 === 0 && t < 110 && t > 26) J.fx(14, m.sx + this.rx + sorte(-80, 80), 214, { vy: -1, vida: 40 }); if (t === 112) { Som.fx("tapeg"); J.trem(12); Ctl.vibra(240); } if (t > 176) { J.cena = false; espera_(this, "anda"); } }
  e_anda(j, v) { this.dir = -1; this.vai(V.W - 96 + Math.sin(this.t * .03) * 14, lim(j.cy, 60, 170) + Math.sin(this.t * .05) * 12, 3.4, .95 * v); if (this.t > 88 / v) { this.seq++; this.passa = 0; this.corre = 0; espera_(this, this.escolhe()); } }
  e_nuvem(j, v, m) { // some na nuvem; os olhos vermelhos mostram de onde ele vem
    const t = this.t, N = 2 + (this.furia > 0) + (J.dif > 1); if (!this.passa) { if (t === 1) { Som.fx("tapeg2"); m.nevoaA = 1; if (!this.disse) { this.disse = 1; J.aviso(P("ELE ENTROU NA NUVEM! SIGA OS OLHOS VERMELHOS E SAIA DA FRENTE!", "IT WENT INTO THE CLOUD! FOLLOW THE RED EYES AND GET OUT OF THE WAY!")); } this.corre = 1; } this.dir = 1; this.rx += 4.6; if (this.rx > V.W + 150) { this.passa = 1; this.t = 1; this.corre = 0; this.lado = 1; } return; }
    if (!this.corre) { this.rx = this.lado > 0 ? V.W + 150 : -150; if (t < 52 / v) this.cy += lim(lim(j.cy, 40, 190) - this.cy, -3, 3); if (t === Math.round(52 / v)) Som.fx("tapeg", .3); if (t > 78 / v) { this.corre = 1; this.dir = -this.lado; Som.fx("ventania", .3); } return; }
    this.rx += this.dir * 7.6 * v; if (this.dir < 0 ? this.rx < -160 : this.rx > V.W + 160) { this.corre = 0; if (this.passa++ >= N) { this.rx = V.W + 150; m.nevoaA = 0; espera_(this, "cansa"); this.t = -30; } else { this.t = 1; this.lado = this.passa % 2 ? 1 : -1; } }
  }
  e_mergulho(j, v, m) { // sobe, a mira aparece embaixo, e ele cai em diagonal
    const t = this.t; if (this.passa === 0) { if (t === 1) { Som.fx("tapeg2"); this.mira = null; } this.cy -= 4.6; this.corre = 1; if (this.cy < -130) { this.passa = 1; this.t = 1; this.mira = j.rx; } return; } if (this.passa === 1) { if (t < 40 / v) this.mira += lim(j.rx - this.mira, -3.2, 3.2); if (t === Math.round(40 / v)) Som.fx("tapeg", .4); this.rx = this.mira + 130; this.dir = -1; if (t > 62 / v) { this.passa = 2; Som.fx("ventania", .3); } return; }
    this.rx -= 4.6 * v; this.cy += 7.4 * v; if (this.cy > 370) { this.mira = null; if (this.furia > 0 && this.passa === 2 && !this.dois) { this.dois = 1; this.passa = 1; this.t = 1; this.cy = -140; this.mira = j.rx; return; } this.dois = 0; this.corre = 0; this.rx = V.W - 70; this.cy = 330; espera_(this, "cansa"); }
  }
  e_vento(j, v, m) { const t = this.t; this.dir = -1; this.vai(V.W - 84, 108 + Math.sin(t * .03) * 26, 3, 1.4); if (t === 2) { Som.fx("tapeg"); if (!this.disse2) { this.disse2 = 1; J.aviso(P("ELE CHAMOU O BANDO! ACELERE CONTRA O VENTO!", "IT CALLED THE FLOCK! PUSH AGAINST THE WIND!")); } } if (t > 34 && t < 190) { m.empX = -1.35; if (t % 34 === 0) Som.fx("ventania", .2); if (t % 2 === 0) J.fx(0, m.sx + V.W - 60, sorte(10, 214), { cor: escolha(PENUGEM_V), tam: 1, vx: -sorte(5, 8), vida: 60 }); if (t % (this.furia > 1 ? 34 : 42) === 0) J.novo(new VoadorV({ k: 0, tipo: "reto", y: lim(j.cy + sorte(-60, 60), 30, 196) })); } if (t > 214) espera_(this, "anda"); }
  e_agarra(j, v, m) { // dá a volta por cima e vem por trás, na cauda
    const t = this.t; if (t === 1) { Som.fx("tapeg2"); this.passa = 0; J.aviso(P("ELE QUER A CAUDA DO AVIÃO! NÃO DEIXE ELE CHEGAR!", "IT WANTS THE TAIL OF THE PLANE! DO NOT LET IT REACH US!")); }
    if (!this.passa) { this.dir = -1; this.corre = 0; if (this.rx > V.W * .4) this.vai(-150, -120, 4.4, 4.6); else this.vai(-150, -120, 5, 3); if (this.rx < -140) { this.passa = 1; this.t = 2; this.cy = j.cy; } return; }
    this.dir = 1; const X = j.rx - 104; this.rx += lim(X - this.rx, -1, t < 46 ? 0 : 2 * v); this.cy += lim(j.cy + 6 - this.cy, -1.35 * v, 1.35 * v); if (t > 46 && Math.abs(this.rx - X) < 9 && Math.abs(this.cy - j.cy) < 22 && !(j.inv > 0) && j.est === "livre") { espera_(this, "preso"); j.bal = 0; Som.fx("morde"); Som.fx("lataria"); J.trem(9); Ctl.vibra(200); J.aviso(P("ELE AGARROU A CAUDA! SOBE E DESCE SEM PARAR!", "IT GRABBED THE TAIL! SWING UP AND DOWN!")); return; } if (t > [240, 300, 340][J.dif]) { this.corre = 1; this.passa = 0; espera_(this, "passa"); Som.fx("tapeg"); }
  }
  e_passa(j, v) { this.dir = 1; this.corre = this.t > 24 ? 1 : 0; if (this.t < 24) return; this.rx += 6.6 * v; if (this.rx > V.W + 150) { this.corre = 0; this.rx = V.W + 140; espera_(this, "cansa"); } }
  e_preso(j, v, m) { this.dir = 1; this.rx = j.rx - 96 + sorte(-1, 1); this.cy = j.cy + 8; m.empX = -.5; if (this.t % 30 === 0) { j.drenar(3); Som.fx("lataria", .3); jorra(j.x - 40, j.cy, 5, 2, LATA_V, { tam: 2, vida: 30 }); } if (j.bal >= 7) { Som.fx("mola"); Som.fx("tapeg2"); J.trem(8); J.aviso(P("SOLTOU! AGORA ATIRE!", "IT LET GO! NOW SHOOT!")); this.solto = 1; espera_(this, "voa"); } else if (this.t > 230) { j.ferir(12, this.x, true); this.solto = 0; espera_(this, "voa"); } }
  e_voa() { this.dir = 1; this.corre = 0; if (this.t < 30) { this.vai(this.rx, -70, 1, 5); this.rx += 3; return; } this.rx += lim(V.W - 90 - this.rx, 0, 7); this.vai(this.rx, 100, 1, 4); if (this.t > 74) { espera_(this, "cansa"); this.t = this.solto ? -50 : 20; } }
  e_cansa(j) { this.corre = 0; this.dir = -1; this.vai(V.W - 104, 112 + Math.sin(this.t * .06) * 16, 3.4, 2.8); if (this.t > [110, 92, 76][J.dif]) espera_(this, "anda"); }
  e_ruge(j) { this.corre = 0; this.mira = null; J.mapa.nevoaA = 0; this.dir = -1; this.vai(V.W - 100, 100, 5, 4); if (this.t % 7 === 0 && this.t < 44) J.trem(4); if (this.t > 64) espera_(this, "anda"); }
  e_tonta() { espera_(this, "cansa"); }
  quadro() { const e = this.est, w = [0, 1, 2, 1][Math.floor(this.an) & 3]; if (this.vd <= 0) return this.t < 34 ? 6 : 7; if (e === "ruge" || (e === "entra" && this.t > 108 && this.t < 160)) return 5; if (this.dor > 7) return 6; if (e === "mergulho" && this.passa === 2) return 4; if (this.corre && (e === "nuvem" || e === "passa")) return 3; if (e === "agarra" && this.passa && this.t > 46) return 5; if (e === "preso") return 5; if (e === "vento") return [0, 2][Math.floor(this.an * 1.8) & 1]; if (e === "cansa") return this.t < 30 ? 6 : w; return w; }
  olhos(c) { // só os olhos, na beira da nuvem
    if (this.est === "nuvem" && this.passa && !this.corre) { const x = this.lado > 0 ? V.W - 24 : 24, y = Math.round(this.cy), k = V.c, forte = this.t > 52; halo(x, y, forte ? 17 : 10, "#ff3434"); for (const d of [-7, 5]) { k.fillStyle = forte && J.t & 4 ? "#ffffff" : "#ff3434"; k.fillRect(x + d, y - 2, 4, 4); k.fillStyle = "#3c0008"; k.fillRect(x + d + 1, y - 1, 1, 3); } if (forte && J.t & 8) txt("!", x, y - 30, "verm", 2, "c"); }
    if (this.mira != null && this.passa === 1 && J.t & 8) txt("!", this.mira, 30, "verm", 2, "c"); if (this.est === "agarra" && this.passa && this.t < 70 && J.t & 8) txt("!", 16, this.cy - 30, "verm", 2, "c");
  }
  desenhar(c) { if (this.est === "espera" || this.sumido) return; const x = this.rx, y = this.cy - c.y, o = {}; if (this.pisca & 1) o.tinta = "#ffffff"; if (this.vd <= 0) o.giro = -.06 + Math.sin(this.t * .04) * .05; spr("tapegi", this.quadro(), x, y, this.dir < 0, o); if (!V.tinta && this.est === "cansa" && this.t > -20) spr("fx", 5, x + this.dir * 74, y - 78 + Math.sin(this.t * .2) * 2, (J.t >> 3) & 1, { esc: .8 }); }
}
class NevoaV { // o céu fecha: nuvem na frente de tudo, menos do avião
  constructor() { Object.assign(this, { x: 0, y: 0, k: 0, proj: true, sempre: true }); }
  passo() { this.k = aprox(this.k, J.mapa.nevoaA ? 1 : 0, .02); }
  desenhar(c) { const b = J.chefe; if (V.tinta) return; if (this.k > 0) { const t = J.t; for (let i = 0; i < 44; i++) { const a = ruido1(i * 3.9), L = i & 1 ? 1 : -1, v = .3 + ruido1(i * 6.1) * .5, W = 210, X = ((ruido1(i * 8.3) * W - t * v) % W + W) % W; const x = L > 0 ? V.W - 86 + X * .6 : -60 + X * .6; nuvemV((i * 5) % 6, x, 6 + a * 218, 1.9, .92 * this.k, i & 2); } for (let i = 0; i < 9; i++) nuvemV(i, ((ruido1(i * 5.1) * 600 - t * 1.2) % 600 + 600) % 600 - 100, 20 + i * 24, 1.6, .5 * this.k); } if (b && b.vd > 0 && b.olhos) b.olhos(c); }
}

Object.assign(CRIAR, {
  bandov: e => jaPassou(e, () => new BandoV(e.X, e.Y, e)) || new Nada_(), caixapq: e => jaPassou(e, () => new CaixaPQ(e.X, e.Y, e)) || new Nada_(), copav: e => new CopaV(e.X, e.Y, e), agulhav: e => new AgulhaV(e.X, e.Y, e), raiov: e => new RaioV(e.X, e.Y, e), ventov: e => new VentoV(e.X, e.Y, e), nuvemt: e => new NuvemT(e.X, e.Y, e), nuvemf: e => new NuvemF(e.X, e.Y, e), sombrag: e => jaPassou(e, () => new SombraG(e.X, e.Y, e)) || new Nada_(), marcav: e => new MarcaV(e.X), arenav: e => new ArenaV(e.X, e.Y), nevoav: () => new NevoaV()
});

Object.assign(CONSTRUIR, {
  voo() {
    BandoV.disse = 0; const W = 3200, H = 14, m = new Mapa(W, H, "pista"); m.ini = [10, 6]; m.fim = [W - 10, 7]; m.voo = true; m.semPeixe = true; m.cor = AGUA_NEGRA; m.cacos = MADEIRA; m.quebra = "clande"; m.mata = 296; m.sx = 0; m.nevoaA = 0;
    m.trechos = [{ x0: 0, x1: 300, terra: "pista", cen: "copasv", p0: 0, p1: 330 }, { x0: 300, x1: 560, terra: "pista", cen: "nuvemv", p0: 300, p1: 600 }, { x0: 560, x1: W, terra: "pista", cen: "entardev", p0: 560, p1: W }]; m.metas = [[300, 7], [560, 7], [W - 10, 7]];
    const e = (t, x, y, q) => m.ent(t, x, y, q), px = y => y / T, B = (x, y, k, tipo, n, o) => e("bandov", x, px(y), Object.assign({ k, tipo, n }, o)), C = (x, y, q) => e("caixapq", x, px(y), { q }), A = (x, y, q) => e("copav", x, px(y), { q }), diga = (x, a, b) => e("avisov", x, 7, { txt: P(a, b) }), it = l => { for (const [x, y, q] of l) e("item", x, px(y), { q }); };
    CRIAR.avisov = CRIAR.avisov || (q => jaPassou(q, () => ({ x: q.X, y: 0, sempre: true, passo() { if (J.jog.x > this.x) { J.aviso(q.txt); this.morto = true; } }, desenhar() { } })) || new Nada_());

    // 1. raspando nas copas
    diga(14, "SEGURA! ESTE AVIÃO TEM MAIS FITA DO QUE PARAFUSO.", "HOLD ON! THIS PLANE HAS MORE TAPE THAN SCREWS."); A(40, 160, 0); A(52, 146, 1); B(56, 80, 0, "onda", 3); A(66, 130, 5); it([[66, 96, 11], [40, 128, 17]]); B(76, 60, 1, "reto", 4, { dy: 14, gap: 12 }); A(84, 152, 2); A(94, 122, 3); B(98, 70, 0, "mira", 1); A(108, 140, 4); C(114, 90, 0); B(118, 110, 0, "onda", 4, { amp: 44 }); A(126, 116, 5); it([[126, 70, 11]]); A(140, 150, 1); B(142, 50, 2, "mira", 1, { da: 2 }); A(152, 134, 0);
    // 2. por cima do rio
    e("marcav", 160, 0); diga(166, "OLHA LÁ EMBAIXO: O ENCONTRO DAS ÁGUAS!", "LOOK DOWN THERE: THE MEETING OF THE WATERS!"); B(172, 60, 1, "reto", 5, { dy: 20, gap: 10 }); B(186, 130, 1, "reto", 5, { dy: -20, gap: 10 }); B(198, 90, 0, "tras", 3, { dy: 34, gap: 26 }); C(208, 80, 1); B(214, 100, 0, "mira", 2, { dy: 40, gap: 30 }); A(226, 148, 5); B(230, 70, 0, "onda", 5, { amp: 40 }); it([[226, 104, 11], [240, 60, 17]]); B(244, 110, 2, "mira", 2, { dy: -50, gap: 40 }); A(254, 128, 3); B(262, 60, 1, "cima", 4, { gap: 18 }); A(272, 140, 1); B(278, 100, 0, "tras", 4, { dy: 24, gap: 20, da: 0 });
    // 3. dentro da tempestade
    e("nuvemt", 300, 7, { w: 150 }); e("marcav", 306, 0); diga(312, "TEMPESTADE! A LINHA FINA AVISA ONDE O RAIO VAI CAIR.", "A STORM! THE THIN LINE SHOWS WHERE LIGHTNING WILL STRIKE."); e("raiov", 332, px(40), { per: 140 }); e("raiov", 346, px(30), { per: 140, fase: 70 }); B(338, 120, 0, "onda", 3); e("nuvemf", 350, px(150), { q: 2, esc: 2 }); B(356, 90, 2, "mira", 1); e("ventov", 366, 7, { w: 26, d: 1 }); it([[372, 60, 11], [384, 50, 17]]); C(376, 70, 0); e("sombrag", 380, px(84), { d: 1, txt: P("TEM ALGUMA COISA GRANDE NA NUVEM...", "THERE IS SOMETHING BIG IN THE CLOUD...") });
    e("raiov", 398, px(36), { per: 120 }); e("raiov", 408, px(30), { per: 120, fase: 40 }); e("raiov", 418, px(36), { per: 120, fase: 80 }); B(404, 150, 1, "reto", 5, { dy: -16, gap: 12 }); e("marcav", 424, 0); e("agulhav", 440, px(134)); e("agulhav", 456, px(92), { teto: 1 }); it([[456, 140, 11]]); e("agulhav", 470, px(118)); e("agulhav", 484, px(84), { teto: 1 }); e("agulhav", 492, px(160)); B(476, 60, 1, "reto", 3, { gap: 16 }); C(496, 80, 2); e("ventov", 502, 7, { w: 28, d: -1 }); B(508, 160, 0, "tras", 3, { dy: -30, gap: 24 }); e("sombrag", 516, px(100), { d: -1 }); e("nuvemf", 520, px(80), { q: 4, esc: 2.6 }); e("nuvemf", 530, px(170), { q: 2, esc: 2.2 }); B(524, 90, 2, "mira", 2, { dy: 50, gap: 36 }); e("raiov", 538, px(30), { per: 130 }); e("agulhav", 548, px(140));
    // 4. o pôr do sol é dele
    e("nuvemt", 560, 7, { w: 150 }); e("marcav", 568, 0); diga(576, "ACIMA DAS NUVENS. QUE SILÊNCIO...", "ABOVE THE CLOUDS. SO QUIET..."); C(586, 100, 1); it([[584, 150, 11]]); B(590, 70, 0, "onda", 3, { da: 2 }); e("nevoav", 0, 0); e("arenav", 612, 0); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
