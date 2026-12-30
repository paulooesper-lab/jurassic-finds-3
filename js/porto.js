// Jurassic Finds 2, fase 1: o porto de Manaus. Píer flutuante > escadaria > mercado de peixe (que alaga) > feira clandestina > pátio dos contêineres > Angaturama no píer
"use strict";
const AGUA_NEGRA = ["#241810", "#6a4424", "#f0c088"], RESPINGO = ["#ffffff", "#d8ece4", "#90b4a8", "#5a7c74"], FERRO = ["#2c4a34", "#4a7454", "#14281c", "#8a5a34"], MADEIRA = ["#8a5a30", "#b8844c", "#5a3818", "#e0b478"];

// ------------------------------------------------------------------ os pequenos e os caçadores
class CompyE extends Compy { // o clássico, verde e emplumado. come = está beliscando peixe e só ataca quando alguém chega perto
  constructor(x, y, o) { super(x, y); this.pele = "compye"; this.mesa = o && o.come; }
  passo() { if (this.mesa && !this.preso && !this.fora) { this.t++; if (this.pisca > 0) this.pisca--; this.comendo = 5; this.vx = 0; this.grav(); if (this.ve(74, 50) || this.acum > 0) { this.mesa = 0; this.vy = -2.4; Som.fx("compy", .3); } return; } super.passo(); }
  desenhar(c) { let q; if (this.preso) q = 11; else if (this.dorme > 0) q = 9; else if (this.tonto > 0) q = 8; else if (this.comendo) q = this.t % 40 < 26 ? 7 : 4; else if (!this.chao) q = 6; else if (this.arma > 0) q = this.arma % 12 < 6 ? 10 : 4; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 2) & 3; else q = this.t % 160 < 30 ? 10 : 4; this.ponto("compye", q, c); }
}
class Vesp extends RaptorN { // Vespersaurus: corre num dedo só e, de perto, alterna mordida e coice
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { cor: "vesp" })); }
  get v1() { return "vesp"; } get v2() { return "vesp2"; }
  passo() { const a = this.est; super.passo(); if (this.est === "morde" && a !== "morde") this.coice = !this.coice; }
  desenhar(c) { if (this.est === "morde" && this.coice && !this.fora) return this.ponto("vesp", this.t < 8 ? 10 : 19, c); super.desenhar(c); }
}
class Ypu extends RaptorN { // Ypupiara: vermelho de cabeça preta. come = está ocupado com o peixe e demora a notar a gente
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { cor: "ypu" })); if (!(o && o.fraco)) this.res = 3.4; this.mesa = o && o.come; }
  get v1() { return "ypu"; } get v2() { return "ypu2"; }
  passo() {
    if (this.mesa && !this.fora) { this.t++; if (this.pisca > 0) this.pisca--; this.vx = 0; this.grav(); if (this.t % 60 === 20 && Math.abs(J.jog.x - this.x) < 230) Som.fx("comer", .3); if (this.ve(108, 60) || this.acum > 0) { this.mesa = 0; this.viu = true; this.ruge = 40; this.t = 0; this.dir = Math.sign(J.jog.x - this.x) || this.dir; Som.fx("ypu", 1); } return; } super.passo();
  }
  desenhar(c) {
    let q; if (this.dorme > 0) q = 18; else if (this.tonto > 0) q = 17; else if (this.mesa) q = this.t % 230 < 150 ? 10 : 11; else if (this.salto && !this.chao) q = this.vy < 1.5 ? 16 : 13; else if (this.est === "prepara") q = 12; else if (this.est === "salta") q = 13; else if (this.est === "volta") q = 12; else if (this.est === "morde") q = this.t < 9 ? 12 : 14; else if (this.ruge > 0) q = 9; else if (this.comendo) q = 10; else if (!this.chao) q = 13; else if (Math.abs(this.vx) > .25) q = Math.floor(this.an * 1.4) % 8; else q = 8; if (this.chao) this.salto = 0; this.ponto("ypu", q, c);
  }
}
class Bote { // um Ypupiara escondido na água: espera a gente passar e salta
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || 1, quando: o.quando, sempre: true }); }
  passo() { const j = J.jog; if (!(this.quando ? this.quando(j) : Math.abs(j.x - this.x) < 60)) return; this.morto = true; const e = J.novo(new Ypu(this.x, this.y - 6, { dir: this.dir, casa: 14 })); e.vy = -5.6; e.vx = this.dir * 2.6; e.salto = 1; e.est = "salta"; e.t = 0; e.chao = false; e.viu = true; Som.fx("splash"); Som.fx("ypu", .4); jorra(this.x, this.y - 6, 22, 3, RESPINGO, { tam: 2, vida: 40 }); }
  desenhar() { }
}
class Micrap extends Pterinho { // Microraptor que resolve atacar
  constructor(x, y) { super(x, y); this.mw = 9; this.alt = 14; }
  desenhar(c) { let q; if (this.dorme > 0) q = 11; else if (this.tonto > 0) q = 10; else if (this.est === "galho") q = 8; else if (this.est === "grita") q = 9; else if (this.est === "mergulha") q = 3; else q = [0, 1, 2, 1][Math.floor(this.an * 1.6) & 3]; this.ponto("micrap", q, c); }
}
class MicrapF { // e o que só quer ir embora
  constructor(x, y, i) { Object.assign(this, { x, y, i, t: -i * 9, dir: i % 3 === 2 ? -1 : 1, vy: -1.2 - i * .16, an: i, sempre: true, largo: true, naFrente: true }); }
  passo() { if (++this.t < 0) return; this.an += .16; this.x += this.dir * (1.7 + this.i * .2); this.y += this.vy + Math.sin(this.t * .12) * .7; if (this.t > 260) this.morto = true; }
  desenhar(c) { if (this.t >= 0) spr("micrap", [0, 1, 2, 1][Math.floor(this.an * 1.6) & 3], this.x - c.x, this.y - c.y, this.dir < 0); }
}

// ------------------------------------------------------------------ jaulas, ajudantes e barreiras
const AJUDA = {
  stegou: { anda: [0, 1, 2, 3], corre: [0, 1, 2, 3], parado: 4, come: 5, arma: 6, golpe: 7, feliz: 9, v: 1.7, frente: 26, voz: "stegou", cauda: 1 },
  bashan: { anda: [0, 1, 2, 3], corre: [0, 1, 2, 3], parado: 4, come: 5, arma: 6, golpe: 7, feliz: 9, v: 1.6, frente: 34, voz: "bashan", cauda: 1 },
  zuni: { anda: [0, 1, 2, 3], corre: [4, 5, 6], parado: 8, come: 8, arma: 7, golpe: 7, feliz: 9, v: 3.3, frente: 42, voz: "zuni" }
};
class Ajuda { // bicho solto que ajuda: abre caminho pelos mercenários e pela barreira, depois fica passeando
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n, k: AJUDA[o.n], ate: o.ate * T, dir: 1, est: "sai", t: 0, an: 0, sempre: true, largo: true }); }
  passo() {
    this.t++; const j = J.jog, K = this.k, m = J.mapa, p = m.piso(lim(this.x, 2, m.w * T - 3), this.y - 30, this.y + 60, false, true); if (p != null) this.y += lim(p - this.y, -6, 6);
    if (this.est === "sai") { if (this.t === 12) Som.fx(K.voz); if (this.t > 46) espera_(this, "vai"); return; }
    if (this.est === "golpe") { if (this.t === (K.cauda ? 16 : 1)) this.bate(); if (this.t > (K.cauda ? 34 : 26)) espera_(this, "vai"); return; }
    if (this.est === "fica") { if (this.t % 520 === 260 && Math.abs(j.x - this.x) < 240) Som.fx(K.voz, 4); if (Math.abs(j.x - this.x) > 30 && this.t % 90 === 0) this.dir = Math.sign(j.x - this.x) || 1; return; }
    if (this.x > j.x + 210) { this.espera = 1; return; } this.espera = 0; this.x += K.v; this.an += K.v * .045; if (this.t % 9 === 0) { J.fx(14, this.x - 26, this.y - 2); if (K.v > 3) { Som.fx("passo", .1); J.trem(1.5); } }
    if (this.alvo()) { if (this.est !== "golpe") { espera_(this, "golpe"); if (K.cauda) Som.fx(K.voz, .4); } } else if (this.x >= this.ate) { espera_(this, "fica"); J.pontos += 2; Som.fx(K.voz); }
  }
  perto(e, d) { return Math.abs(e.x - this.x - this.k.frente) < d && Math.abs(e.y - this.y) < 60; }
  alvo() { return J.ents.some(e => !e.morto && ((e instanceof Cerca && !e.foi && this.perto(e, 22 + e.w * 8)) || (e.inimigo && e.levar && !e.fora && !e.chefe && this.perto(e, 24)))); }
  bate() {
    const K = this.k; Som.fx("chute"); J.trem(5); for (const e of J.ents.slice()) { if (e.morto) continue; if (e instanceof Cerca && !e.foi && this.perto(e, 34 + e.w * 8)) { e.quebra(1); continue; } if (!e.inimigo || !e.levar || e.fora || e.chefe || !this.perto(e, 44)) continue; e.levar("chute", 9, 1); e.vy = -5.4; e.vx = 3.6; e.chao = false; if (e.humano) { e.caido = true; J.nocautes++; } Som.fx("acerto"); jorra(e.x, e.y - 24, 10, 3, PEDRISCO, { tam: 2, vida: 30 }); } if (K.cauda) J.fx(14, this.x + K.frente, this.y - 6);
  }
  desenhar(c) { const K = this.k, e = this.est, x = this.x - c.x, y = this.y - c.y + 3; let q; if (e === "sai") q = this.t > 10 ? K.feliz : K.parado; else if (e === "golpe") q = this.t < 14 ? K.arma : K.golpe; else if (e === "fica") q = this.t % 520 > 250 && this.t % 520 < 320 ? K.feliz : this.t % 260 > 150 ? K.come : K.parado; else if (this.espera) q = K.parado; else { const R = K.v > 3 ? K.corre : K.anda; q = R[Math.floor(this.an * 1.7) % R.length]; } spr(this.n, q, x, y, this.dir < 0); }
}
const some = (m, x, y, w, h) => { const L = m.oculto = m.oculto || []; for (let a = x; a < x + w; a++) for (let b = y; b < y + h; b++) L.push(m.i(a, b)); }; // sólido que não aparece como terra
const CURTA = [[0, 56], [92, 122], [159, 212]], LCURTA = 139; // pedaços da jaula comprida que, juntos, fazem uma jaula média
function jaulaCurta(q, x, y, alfa) { const f = window.ARTE.spr.obj_jaulas && window.ARTE.spr.obj_jaulas[q], im = V.tinta ? tinta("obj_jaulas", V.tinta) : IMT("obj_jaulas"); if (!f || !im) return; let X = Math.round(x) - (LCURTA >> 1); V.c.globalAlpha = alfa || 1; for (const [a, b] of CURTA) { V.c.drawImage(im, f[0] + a, f[1], b - a, f[3], X, Math.round(y) - f[3], b - a, f[3]); X += b - a; } V.c.globalAlpha = 1; }
class JaulaP { // a grade passa de leve por cima do bicho, para dar para ver quem está preso; aperte para cima e a jaula abre. n: quem está dentro
  constructor(x, y, o) { Object.assign(this, { x, y, o, n: o.n, q: 0, t: Math.random() * 200 | 0, aberta: false, raio: o.longa ? 64 : 50, longe: true, largo: true, sempre: true, h: 101 }); }
  usar() {
    if (this.aberta) return false; this.aberta = true; Som.fx("jaula"); Som.fx("corrente"); J.trem(4); J.resgates++; Esp.soma(20); jorra(this.x, this.y - 40, 16, 2.4, FAGULHA, { tam: 2, vida: 34 }); if (this.o.txt) J.aviso(this.o.txt); (this.o.premio || []).forEach((q, i) => J.novo(new Item(this.x - 24 + i * 24, this.y - 60, q, { cai: 1 })));
    if (this.o.cria) this.o.cria(this); else J.novo(new Ajuda(this.x, this.y, this.o)); return true;
  }
  passo() { this.t++; const j = J.jog, d = Math.abs(j.x - this.x); if (!this.aberta && d < this.raio && Math.abs(j.y - this.y) < 50) J.dicaUsar = { x: this.x, y: this.y - this.h + 26 }; if (!this.aberta && this.t % 330 === 100 && d < 260) Som.fx((AJUDA[this.n] || CALMO[this.n] || {}).voz || "compy", 3); }
  dentro(c) { const K = AJUDA[this.n], x = this.x - c.x, y = this.y - c.y - 18; if (this.o.dorme) return spr(this.n, 7, x, y); spr(this.n, K ? (this.t % 330 > 96 && this.t % 330 < 150 ? K.feliz : K.parado) : this.t % 330 > 96 && this.t % 330 < 150 ? 6 : 7, x, y, this.t % 700 > 350); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -200 || x > V.W + 200) return; const L = this.o.longa, grade = (q, dy, alfa) => L ? spr("obj_jaulas", q, x, y + dy, false, alfa ? { alfa } : null) : jaulaCurta(q, x, y + dy, alfa); if (this.aberta) grade(1, 12); else { const w = L ? 93 : 56; V.c.fillStyle = "rgba(8,6,12,.6)"; V.c.fillRect(Math.round(x - w), Math.round(y - 78), w * 2, 62); grade(0, 2); this.dentro(c); grade(0, 2, .5); } if (!this.aberta && !V.tinta && (J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) > this.raio) txt(P("SOLTE!", "FREE!"), x, y - this.h - 14, "ouro", 1, "c"); }
}
class Viveiro { // uma porção de microraptors: a maioria foge, dois não gostaram da gente
  constructor(x, y, o) { Object.assign(this, { x, y, n: (o && o.n) || 6, t: 0, raio: 34, longe: true, largo: true, sempre: true }); }
  usar() { if (this.aberta) return false; this.aberta = true; Som.fx("jaula"); Som.fx("pterinho"); J.resgates++; Esp.soma(20); J.aviso(P("OS MICRORAPTORES ESTÃO LIVRES! ALGUNS NÃO AGRADECERAM...", "THE MICRORAPTORS ARE FREE! SOME DID NOT SAY THANKS...")); for (let i = 0; i < this.n - 2; i++) J.novo(new MicrapF(this.x + sorte(-14, 14), this.y - 30 - i * 8, i)); for (const d of [-1, 1]) { const e = J.novo(new Micrap(this.x + d * 12, this.y - 81)); e.t = d < 0 ? 0 : -46; } J.novo(new Item(this.x + 30, this.y - 60, 11, { cai: 1 })); return true; }
  passo() { this.t++; const j = J.jog, d = Math.abs(j.x - this.x); if (!this.aberta && d < 34 && Math.abs(j.y - this.y) < 50) J.dicaUsar = { x: this.x, y: this.y - 62 }; if (!this.aberta && this.t % 210 === 60 && d < 240) Som.fx("pterinho", .5); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (!this.aberta) for (let i = 0; i < this.n; i++) spr("micrap", (this.t + i * 37) % 180 < 24 ? 9 : 8, x - 11 + (i & 1) * 20, y - 8 - (i >> 1) * 22, (i * 7 + (this.t >> 7)) & 1, { esc: .72 }); spr("obj_jaulas", this.aberta ? 5 : 4, x, y + 2); if (!this.aberta && !V.tinta && (J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) > 40) txt(P("SOLTE!", "FREE!"), x, y - 98, "ouro", 1, "c"); }
}
class Cerca { // pilha de caixote pesado no meio do caminho: só bicho forte atravessa
  constructor(x, y, o) { Object.assign(this, { x, y, w: o.w || 3, h: o.h || 9, q: o.q == null ? 4 : o.q, f: o.f || "clande", largo: true, sempre: true, muro: true, id: o.id, premio: o.premio || [] }); this.pôr(CHEIO); some(J.mapa, Math.round(x / T - this.w / 2), y / T - this.h, this.w, this.h); }
  pôr(v) { const a = Math.round(this.x / T - this.w / 2), b = this.y / T; for (let i = 0; i < this.w; i++) for (let k = 1; k <= this.h; k++) J.mapa.pôr(a + i, b - k, v); }
  quebra(d) { if (this.foi) return; this.foi = 1; this.pôr(VAZIO); Som.fx("quebra"); Som.fx("pedra"); J.trem(11); Ctl.vibra(120); for (let i = 0; i < 7; i++) jorra(this.x + d * i * 6, this.y - 14 - i * 18, 10, 4.4, MADEIRA, { tam: 4, vida: 64 }); this.premio.forEach((q, i) => J.novo(new Item(this.x + 10 + i * 22, this.y - 50, q, { cai: 1 }))); }
  passo() { const j = J.jog; if (!this.foi && !this.disse && Math.abs(j.x - this.x) < this.w * 8 + 22 && Math.abs(j.y - this.y) < 60) { this.disse = 1; J.aviso(P("ISSO AQUI SÓ UM BICHO FORTE EMPURRA! TEM UM PRESO ALI ATRÁS.", "ONLY A STRONG ANIMAL CAN MOVE THIS! ONE IS CAGED BACK THERE.")); } }
  desenhar(c) { if (this.foi) return; const n = "obj_" + this.f, A = window.ARTE.spr[n] && window.ARTE.spr[n][this.q]; if (!A) return; const x = this.x - c.x; if (x < -80 || x > V.W + 80) return; const g = A[3] - 5; for (let y = 0, i = 0; y < this.h * T - 8; y += g, i++) spr(n, this.q, x + (i & 1 ? 2 : -1), this.y - c.y + 2 - y, i & 1); }
}

// ------------------------------------------------------------------ europassauros
Object.assign(CALMO, { europa: { anda: [0, 1, 2, 3], parado: 0, come: 4, chama: 5, susto: 5, corre: [0, 1, 2, 3], voz: "europa", nome: P("EUROPASSAURO", "EUROPASAURUS") } });
class EuropaP extends Calmo { // solto da jaula, entra na vala e vira ponte
  constructor(x, y, o) { super(x, y, { n: "europa", x0: x / T, x1: x / T, dir: 1 }); this.alvoX = o.alvo * T; this.fundo = o.fundo * T; this.semSusto = 1; }
  levar(t) { return ESPECIAL.test(t) ? false : t === "dardo"; }
  passo() {
    this.t++; const j = J.jog, ox = this.cx, oy = this.y; if (this.cx < this.alvoX) { this.cx += 1.5; this.an += .075; if (this.t % 20 === 0) Som.fx("passo", .2); const m = J.mapa, p = m.piso(this.cx - 20, this.y - 20, this.y + 80, false, true); if (p != null) { if (p > this.y + 8) this.cai = 1; this.y += lim(p - this.y, -4, 3.4); } if (this.cx >= this.alvoX) { this.y = this.fundo; Som.fx("splash"); Som.fx("europa"); J.trem(5); jorra(this.cx, this.y - 50, 26, 3.4, RESPINGO, { tam: 2, vida: 44 }); J.aviso(P("ELE VIROU PONTE! PASSE POR CIMA DELE.", "HE MADE A BRIDGE! WALK ACROSS HIS BACK.")); this.feito = 1; } }
    else if (Math.abs(j.x - this.cx) < 260 && this.t % 600 === 300) Som.fx("europa", 4); this.pos(); this.dx = this.cx - ox; this.dy = this.y - oy; this.pa = perfil(this.L, j.x - this.cx);
  }
  desenhar(c) { const q = !this.feito ? Math.floor(this.an * 2) & 3 : this.t % 600 > 300 && this.t % 600 < 380 ? 5 : 0; spr("europa", q, this.cx - c.x, this.y - c.y + 3); }
}
class EuropaD { // o terceiro só quer dormir. As costas dele são um degrau
  constructor(x, y, o) { const L = lomboDe("europa_dorme"); Object.assign(this, { cx: x, y, L, dir: (o && o.dir) || 1, a: L[0][0], b: L[L.length - 1][0], dx: 0, dy: 0, pa: 45, plataforma: true, largo: true, t: 0 }); this.pw = (this.b - this.a) / 2; this.x = x + (this.a + this.b) / 2 * this.dir; }
  levar(t) { return !ESPECIAL.test(t) && t === "dardo"; }
  passo() { this.t++; const j = J.jog; this.pa = perfil(this.L, (j.x - this.cx) * this.dir); if (this.t % 90 === 40 && Math.abs(j.x - this.cx) < 280) J.zzz(this.cx + this.dir * 70, this.y - 26); }
  desenhar(c) { spr("europa", 7, this.cx - c.x, this.y - c.y + 3, this.dir < 0); }
}

// ------------------------------------------------------------------ enfeites vivos
class GarcaP { // garça pousada: levanta voo quando a gente chega
  constructor(x, y, o) { Object.assign(this, { x, y, dir: (o && o.dir) || -1, t: Math.random() * 90 | 0, largo: true }); }
  passo() { this.t++; if (!this.voa) { if (Math.abs(J.jog.x - this.x) < 84) { this.voa = 1; this.t = 0; this.dir = this.x > J.jog.x ? 1 : -1; } return; } if (this.t > 16) { this.x += this.dir * 1.9; this.y -= 1.1; } if (this.t > 340) this.morto = true; }
  desenhar(c) { let q = this.t % 240 > 170 ? 5 : 4, y = this.y; if (this.voa) { q = this.t < 9 ? 6 : this.t < 18 ? 7 : VOO[(this.t >> 2) & 3]; if (this.t >= 18) y += VOO_Y[q]; } spr("garca", q, this.x - c.x, y - c.y, this.dir < 0); }
}
class PuloP { // tambaqui pulando no vão entre os flutuantes
  constructor(x, y, o) { Object.assign(this, { x, y: y + 20, y0: y, x0: o.x0 * T, x1: (o.x1 + 1) * T, t: Math.random() * 160 | 0, vy: 0, on: 0, largo: true }); }
  passo() { this.t++; if (!this.on) { if (this.t > 210) { this.on = 1; this.t = 0; this.x = sorte(this.x0 + 26, this.x1 - 26); this.y = this.y0; this.vy = -sorte(3.4, 4.4); this.vx = sorte(-.9, .9); J.fx(12, this.x, this.y0); Som.fx("nada", .4); } return; } this.vy += .16; this.y += this.vy; this.x += this.vx; if (this.y > this.y0) { this.on = 0; this.t = Math.random() * 80 | 0; J.fx(12, this.x, this.y0); } }
  desenhar(c) { if (this.on) spr("peixesm", 10, this.x - c.x, this.y - c.y, this.vx < 0, { giro: lim(this.vy * .22, -.9, .9) * (this.vx < 0 ? -1 : 1) }); }
}
class Divisa { // coluna que esconde a troca de cenário: ferro do mercado (0) ou poste de madeira (1)
  constructor(x, y, o) { Object.assign(this, { x, y, k: (o && o.k) || 0, fundao: true, largo: true }); }
  passo() { }
  desenhar(c) {
    const x = Math.round(this.x - c.x), y1 = Math.min(V.H, Math.round(this.y - c.y) + 6), k = V.c; if (x < -40 || x > V.W + 40) return; const C = this.k ? ["#1c140c", "#5a4630", "#86694a", "#a88a62"] : ["#0c1a12", "#274432", "#3c644a", "#6a9674"], w = this.k ? 11 : 13;
    k.fillStyle = C[0]; k.fillRect(x - w - 1, 0, w * 2 + 2, y1); k.fillStyle = C[1]; k.fillRect(x - w, 0, w * 2, y1); k.fillStyle = C[2]; k.fillRect(x - w + 2, 0, 7, y1); k.fillStyle = C[3]; k.fillRect(x - w + 3, 0, 2, y1); k.fillStyle = C[0]; k.fillRect(x + w - 6, 0, 2, y1);
    const d = 72; for (let y = -((Math.round(c.y)) % d); y < y1; y += d) { if (this.k) { k.fillStyle = C[0]; k.fillRect(x - w, y, w * 2, 2); k.fillStyle = C[3]; k.fillRect(x - w + 3, y + 26, 3, 9); continue; } k.fillStyle = C[0]; k.fillRect(x - w - 3, y, w * 2 + 6, 9); k.fillStyle = C[2]; k.fillRect(x - w - 2, y + 1, w * 2 + 4, 6); k.fillStyle = C[3]; k.fillRect(x - w - 2, y + 1, w * 2 + 4, 1); for (let i = -w + 2; i < w; i += 7) { k.fillStyle = C[0]; k.fillRect(x + i, y + 3, 2, 2); } }
  }
}
class RioAtras { // o Rio Negro logo atrás do píer, com o sol se pondo nele
  constructor(x, y, o) { Object.assign(this, { x: (o.x0 + o.x1) * T / 2, y, x0: o.x0 * T, x1: o.x1 * T, h: o.h || 30, fundao: true, largo: true, sempre: true }); }
  passo() { }
  desenhar(c) {
    const k = V.c, a = Math.max(0, Math.round(this.x0 - c.x)), b = Math.min(V.W, Math.round(this.x1 - c.x)), y0 = Math.round(this.y - this.h - c.y), w = b - a, C = ["#7c4430", "#663628", "#522a24", "#402020", "#30181c", "#241218"]; if (w <= 0 || y0 > V.H || y0 + this.h < -4) return; for (let i = 0; i < this.h + 14; i += 2) { k.fillStyle = C[Math.min(5, Math.floor(i / this.h * 6))]; k.fillRect(a, y0 + i, w, 2); }
    for (let i = 2; i < this.h + 4; i += 3) { const f = i / this.h; for (let x = a - ((Math.round(c.x * .8)) % 21) - 21; x < b; x += 21) { const s = Math.sin(x * .13 + i * 1.7 + J.t * .045 + c.x * .05); if (s < .3) continue; const l = Math.round(4 + f * 10 * s), X = Math.max(a, x); if (X + l > b) continue; k.fillStyle = s > .82 ? "#ffc878" : s > .6 ? "#c8783c" : "#8a4a30"; k.fillRect(X, y0 + i, l, 1); } }
  }
}
class CristaA { // a crista passando no rio, bem antes da luta
  constructor(x, y, o) { Object.assign(this, { x: 0, y, g: o.gat * T, h: o.h || 24, t: 0, dir: o.dir || -1, txt: o.txt, fundao: true, largo: true, sempre: true }); }
  passo() { if (!this.on) { if (J.jog.x > this.g) { this.on = 1; this.x = this.dir < 0 ? J.cam.x + V.W + 80 : J.cam.x - 80; Som.fx("bolha"); } return; } this.t++; if (this.t === 60 && this.txt) J.aviso(this.txt); this.x += this.dir * 1.2; if (this.x < J.cam.x - 200 || this.x > J.cam.x + V.W + 200) this.morto = true; }
  desenhar(c) { if (this.on) cristaNagua(this.x - c.x, this.y - this.h + 10 - c.y, this.dir, this.t, .7, c); }
}
function cristaNagua(x, s, dir, t, esc) { // Angaturama nadando: só o dorso, a cabeça e a esteira ficam para fora
  const k = V.c, S = Math.round(s); k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, S)); k.clip(); const f = window.ARTE.spr.angat && window.ARTE.spr.angat[20]; if (f) spr("angat", 20 + ((t >> 4) & 1), x, S + f[3] * esc * .5 + Math.sin(t * .07) * 2, dir < 0, { esc }); k.restore(); if (V.tinta) return; k.fillStyle = "#ffe2b8"; for (let i = -62; i < 62; i += 7) if ((i + (t >> 2) * 7) % 21) k.fillRect(Math.round(x + i), S - 1, 6, 1);
}

// ------------------------------------------------------------------ a feira alaga
class Boiando { // caixa de isopor, melancia, guarda-sol: ficam no chão e boiam quando a água sobe
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, x0: x, q: o.q, t: Math.random() * 200 | 0, largo: true, sempre: true, g: 0 }); }
  passo() { this.t++; const C = cheiaJa(); if (!C) return; const alvo = C.n + 7 + Math.sin(this.t * .045) * 2.4; if (alvo < this.y0) { this.y += lim(alvo - this.y, -5, 5); this.x = this.x0 + Math.sin(this.t * .008 + this.x0) * 22; this.g = Math.sin(this.t * .04) * .12; } }
  desenhar(c) { spr("obj_boia", this.q, this.x - c.x, this.y - c.y + 2, false, this.g ? { giro: this.g } : null); }
}
class PeixeC { // peixes do rio que vieram com a água
  constructor(x, y, q, C) { Object.assign(this, { x, y, q, C, dir: Math.random() < .5 ? -1 : 1, v: sorte(.5, 1), t: Math.random() * 60 | 0, largo: true, sempre: true, fundo_: 1 }); }
  passo() { this.t++; const j = J.jog, C = this.C; if (Math.hypot(j.x - this.x, j.y - this.y) < 50) { this.susto = 50; this.dir = Math.sign(this.x - j.x) || 1; } if (this.susto > 0) this.susto--; this.x += this.dir * this.v * (this.susto ? 3.6 : 1); if (this.x < 142 * T) this.dir = 1; else if (this.x > 222 * T) this.dir = -1; this.y = Math.max(this.y, C.n + 26); }
  desenhar(c) { sprAgua("peixesm", this.q + ((this.t >> (this.susto ? 2 : 3)) & 1), this.x - c.x, this.y + Math.sin(this.t * .05) * 3 - c.y, this.dir < 0, 3); }
}
const cheiaJa = () => J.cheia && J.cheia.mapa === J.mapa ? J.cheia : null;
class Cheia { // o registro da caixa-d'água: gira, a água sobe, e quem estava a pé passa a nadar
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, topo: o.topo * T, fundo: o.fundo * T, n: o.fundo * T, torre: o.torre * T, est: 0, t: 0, raio: 26, largo: true, sempre: true, mapa: J.mapa, g: null }); if (J.cheia && J.cheia.mapa !== J.mapa) J.cheia = null; }
  usar() {
    if (this.est || J.jog.nada) return false; this.est = 1; this.t = 0; J.cheia = this; J.cena = true; J.foco = { x: this.torre - 60, y: this.fundo - 84 }; Som.fx("alavanca"); Som.fx("corrente"); J.aviso(P("O REGISTRO EMPERROU ABERTO! A CAIXA-D'ÁGUA VAI ALAGAR A FEIRA!", "THE VALVE IS STUCK OPEN! THE WATER TANK WILL FLOOD THE MARKET!"));
    for (const e of J.ents) if (e.inimigo && !e.chefe && e.x > this.x0 && e.x < this.x1 && e.y > this.topo) { if (Math.abs(e.x - J.cam.x - V.W / 2) < V.W / 2) jorra(e.x, e.y - 10, 8, 2, RESPINGO, { tam: 2, vida: 26 }); e.morto = true; } return true;
  }
  chao(wx) { if (!this.g) { const m = this.mapa; this.g = []; for (let x = this.x0; x <= this.x1; x += 2) this.g.push(x >= this.x0 + 9 * T && x <= this.x1 - 9 * T ? this.fundo : m.piso(x, this.topo - 4 * T, this.fundo + 40, false, true) || this.fundo); } return this.g[lim(Math.round((wx - this.x0) / 2), 0, this.g.length - 1)]; }
  passa(a, b) { for (const k of ["vida", "vidaMax", "muni", "arma", "dir", "inv", "falaS", "falaT", "p"]) if (a[k] !== undefined) b[k] = a[k]; b.seguro = a.seguro; J.jog = b; return b; }
  entra() { const h = J.jog, m = this.mapa; m.nado = true; m.correntes = []; m.nivel = this.n / T; Object.assign(Mar, { m, bol: [], car: [], t: 0, sup: this.n }); const d = this.passa(h, new Mergulhador(h.quem, h.x, h.y - 6)); d.vx = h.vx; d.vy = Math.max(-1, h.vy); if (h.monta) h.monta = null; J.fx(13, d.x, this.n); Som.fx("splash"); }
  sai() { const d = J.jog, h = this.passa(d, new Humano(d.quem, d.x, this.chao(d.x) - 1)); h.vx = d.vx; h.seguro = [h.x, h.y]; this.mapa.nado = false; J.fx(13, h.x, this.n); Som.fx("splash"); }
  passo() {
    this.t++; const j = J.jog; if (!this.est) { if (Math.abs(j.x - this.x) < 26 && Math.abs(j.y - this.y) < 40) J.dicaUsar = { x: this.x, y: this.y - 6 }; return; }
    if (this.est === 1) {
      const t = this.t; if (t === 26) { Som.fx("quebra"); J.trem(9); jorra(this.torre + 34, this.fundo - 120, 26, 3.6, RESPINGO, { tam: 3, vida: 50 }); } if (t > 26 && t % 34 === 0) Som.fx("onda", .3); if (t > 26 && t % 10 === 0) J.trem(2.4); const a = lim((t - 30) / 220, 0, 1); this.n = this.fundo - (this.fundo - this.topo) * a * a * (3 - 2 * a); this.mapa.nivel = this.n / T; Mar.sup = this.n; if (t > 30 && t % 5 === 0) J.fx(12, this.torre + 40 + sorte(-10, 10), this.n);
      if (!j.nada && this.chao(j.x) - this.n > 40) this.entra(); else if (j.nada) nadarPara(j, 0, lim((this.n + 44 - j.y) * .06, -2.4, 2)); const f = J.ents.find(e => e instanceof MawP); if (f && t === 150) { J.foco = { x: f.x, y: this.fundo - 90 }; } if (f && f.est === "espera" && this.n < f.y - 70 && t > 175) f.acorda();
      if (t > 300) { this.est = 2; J.cena = false; J.foco = null; for (let i = 0; i < 12; i++) J.novo(new PeixeC(sorte(144, 220) * T, sorte(this.n + 40, this.fundo - 14), [0, 2, 0, 4, 6, 8][i % 6], this)); if (this.mapa.noFundo) for (const [x, y, q] of this.mapa.noFundo) J.novo(new Item(x * T, y * T, q)); } return;
    }
    if (j.est === "morto" || J.fimT) return; const fu = this.chao(j.x) - this.n; if (j.nada) { if (fu < 36 && j.y > this.n - 4) this.sai(); } else if (j.x > this.x0 && j.x < this.x1 && fu > 48 && j.y > this.n + 26) this.entra();
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y; spr("obj_peixe", 6, x, y + 3); if (this.est === 1 && this.t < 30 && this.t & 4) spr("fx", 5, x, y - 46, false, { esc: .6 }); if (!this.est && !V.tinta && (J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) > 30 && Math.abs(J.jog.x - this.x) < 260) txt(P("REGISTRO", "VALVE"), x, y - 62, "ouro", 1, "c");
    if (this.est && this.t > 26 && (this.est === 1 || this.t < 420)) queda(this.torre + 32 - c.x, this.fundo - 128 - c.y, 15, Math.max(4, this.n - this.fundo + 128), this.t, 3);
  }
  agua(cam, t) { // o volume de água, por cima de tudo que está dentro
    const c = V.c, a = Math.max(0, Math.round(this.x0 - cam.x)), b = Math.min(V.W, Math.round(this.x1 - cam.x)), s = Math.round(this.n - cam.y); if (b <= a || s >= V.H || this.n >= this.fundo - 1) return; let i0 = a, g0 = null; const enche = (x0, x1, g) => { const h = g - s - 2; if (h <= 0 || x1 <= x0) return; c.fillStyle = "rgba(8,74,70,.34)"; c.fillRect(x0, s + 2, x1 - x0, h); if (h > 60) { c.fillStyle = "rgba(4,34,42,.24)"; c.fillRect(x0, s + 62, x1 - x0, h - 60); } };
    for (let x = a; x <= b; x += 2) { const g = x < b ? Math.round(this.chao(x + cam.x) - cam.y) : -1; if (g !== g0) { if (g0 != null) enche(i0, x, g0); i0 = x; g0 = g; } }
    c.save(); c.beginPath(); c.rect(Math.max(a, 138 * T - cam.x), s, Math.min(b, 230 * T - cam.x) - Math.max(a, 138 * T - cam.x), this.fundo - this.n); c.clip(); c.fillStyle = "rgba(206,255,236,.075)"; for (let i = 0; i < 6; i++) { const x = ((i * 97 - cam.x * .35 + Math.sin(t * .008 + i) * 16) % (V.W + 160) + V.W + 160) % (V.W + 160) - 80, w = 14 + i % 3 * 9; c.beginPath(); c.moveTo(x, s); c.lineTo(x + w, s); c.lineTo(x + w - 60, s + 230); c.lineTo(x - 80, s + 230); c.fill(); } c.restore();
    for (const o of Mar.bol) { const x = Math.round(o.x - cam.x), y = Math.round(o.y - cam.y); c.fillStyle = "#d8fff0"; if (o.g) { c.fillRect(x + 1, y, 3, 1); c.fillRect(x + 1, y + 4, 3, 1); c.fillRect(x, y + 1, 1, 3); c.fillRect(x + 4, y + 1, 1, 3); } else c.fillRect(x, y, 2, 2); }
    for (let x = a; x < b; x += 2) { const w = x + cam.x; if (this.chao(w) <= this.n) continue; const y = s + Math.round(Math.sin(w * .08 + t * .07) * 1.4 + Math.sin(w * .023 - t * .04) * 1.6); c.fillStyle = "#d8fff0"; c.fillRect(x, y, 2, 1); c.fillStyle = "#4aa492"; c.fillRect(x, y + 1, 2, 2); }
  }
}
{ // a água da feira entra no desenho no lugar da água do mar
  const ag = Cenario.prototype.agua, fr = Mar.frente; Cenario.prototype.agua = function (cam, t) { ag.call(this, cam, t); const C = cheiaJa(); if (C) C.agua(cam, t); }; Mar.frente = function (cam, t) { if (!cheiaJa()) return fr.call(this, cam, t); };
}
class ArP { // cano quebrado soltando bolhas: encha o peito aqui
  constructor(x, y) { Object.assign(this, { x, y, h: 6 * T, t: 0, largo: true }); }
  passo() { this.t++; const j = J.jog; if (!J.mapa.nado) return; if (this.t % 4 === 0) Mar.bolha(this.x + sorte(-7, 7), this.y - 10, this.t % 12 === 0); if (j.nada && Math.abs(j.x - this.x) < 22 && j.y < this.y + 4 && j.y > this.y - this.h && j.est !== "morto") { if (j.ar < 96) Som.fx("bolha", .2); j.ar = Math.min(100, j.ar + 1.3); } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); k.fillStyle = "#14100c"; k.fillRect(x - 9, y - 9, 18, 10); k.fillStyle = "#8a5a34"; k.fillRect(x - 8, y - 8, 16, 8); k.fillStyle = "#c88a50"; k.fillRect(x - 8, y - 8, 16, 2); k.fillStyle = "#14100c"; k.fillRect(x - 5, y - 6, 10, 3); if (J.mapa.nado && J.jog.ar < 45 && J.t & 16) J.seta(x, y - 40, true); }
}
class PortaoP { // o portão de ferro do mercado: trancado até a água arrebentar
  constructor(x, y, o) { Object.assign(this, { x, y, id: o.id, h: o.h || 6, muro: true, largo: true, sempre: true }); this.pôr(CHEIO); some(J.mapa, (x >> 4) - 1, y / T - this.h, 2, this.h); }
  pôr(v) { const a = this.x >> 4, b = this.y / T; for (let k = 1; k <= this.h; k++) for (const i of [-1, 0]) J.mapa.pôr(a + i, b - k, v); }
  ligar() { if (this.foi) return; this.foi = 1; this.pôr(VAZIO); J.trem(12); Som.fx("quebra"); Som.fx("corrente"); for (let i = 0; i < 6; i++) jorra(this.x, this.y - 12 - i * 14, 9, 3.4, FERRO, { tam: 4, vida: 80, g: .06 }); }
  passo() { const j = J.jog; if (!this.foi && !this.disse && j.x > this.x - 60 && !j.nada) { this.disse = 1; J.aviso(P("TRANCADO! SÓ COM MUITA FORÇA... AQUELE REGISTRO DA CAIXA-D'ÁGUA...", "LOCKED! IT NEEDS A LOT OF FORCE... THAT WATER TANK VALVE...")); } }
  bandeira(x, y) { // o ferro trabalhado que fecha o vão por cima do portão, como nas pontas do mercado de verdade
    const k = V.c, C = ["#0c1a12", "#274432", "#3c644a", "#6a9674"], a = Math.round(x) - 47, w = 95, h = y; if (h <= 0) return; k.fillStyle = "rgba(10,20,16,.72)"; k.fillRect(a, 0, w, h); k.save(); k.beginPath(); k.rect(a + 8, 0, w - 16, h - 9); k.clip(); k.strokeStyle = C[1]; k.lineWidth = 2; for (let Y = h - 9; Y > -46; Y -= 46) { k.beginPath(); for (const r of [12, 24, 36]) { k.moveTo(a + 47 + r, Y); k.arc(a + 47, Y, r, 0, Math.PI, true); } for (let i = -3; i <= 3; i++) { k.moveTo(a + 47, Y); k.lineTo(a + 47 + i * 15, Y - 46); } k.stroke(); k.fillStyle = C[2]; k.fillRect(a, Y - 46, w, 3); } k.restore();
    for (const X of [a, a + w - 9]) { k.fillStyle = C[0]; k.fillRect(X - 1, 0, 11, h); k.fillStyle = C[1]; k.fillRect(X, 0, 9, h); k.fillStyle = C[2]; k.fillRect(X + 1, 0, 4, h); k.fillStyle = C[3]; k.fillRect(X + 2, 0, 1, h); } k.fillStyle = C[0]; k.fillRect(a - 3, h - 10, w + 6, 10); k.fillStyle = C[2]; k.fillRect(a - 2, h - 9, w + 4, 7); k.fillStyle = C[3]; k.fillRect(a - 2, h - 9, w + 4, 1); for (let i = 4; i < w; i += 10) { k.fillStyle = C[0]; k.fillRect(a + i, h - 6, 2, 2); }
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -120 || x > V.W + 120) return; if (!V.tinta) this.bandeira(x, Math.round(y) - 97); if (!this.foi) return spr("obj_peixe", 5, x, y); const k = V.c; for (const d of [-1, 1]) { k.save(); k.beginPath(); k.rect(d < 0 ? x - 60 : x + 28, y - 120, 32, 130); k.clip(); spr("obj_peixe", 5, x, y); k.restore(); } }
}
class MawP extends Bicho { // Mawsonia: dorme em cima do gelo; quando a feira alaga, acorda brava
  constructor(x, y) { super(x, y, 50, 34, 1e9); Object.assign(this, { chefe: true, grande: true, largo: true, sempre: true, est: "espera", dir: -1, nome: P("MAWSONIA GIGANTE", "GIANT MAWSONIA"), vidaMax: [24, 36, 42][J.dif], golpes: 0 }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0; } get brava() { return this.vd < this.vidaMax * .55; }
  partes() { return this.est === "espera" ? [] : [[this.x, this.y + 6, 56, 46], [this.x + this.dir * 48, this.y, 24, 40]]; }
  levar(t, f) {
    if (/espera|acorda/.test(this.est) || this.vd <= 0) return false; this.pisca = 7; if (t === "flash" || t === "rede") { espera_(this, "tonta"); if (t === "rede") this.redeT = 110; return true; } this.vd -= Math.min(f, 4) * (this.est === "tonta" ? 1.7 : 1); if (t !== "dardo") Som.fx("acerto");
    if (this.vd <= 0) { this.vd = 0; espera_(this, "dorme"); J.dormiram++; Som.fx("mawsop"); Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.trava = null; J.chefe = this.antes || null; J.acionar("comporta"); J.aviso(P("O PEIXÃO DORMIU, E A ÁGUA ARREBENTOU O PORTÃO! NADE PARA A SAÍDA!", "THE BIG FISH IS ASLEEP, AND THE WATER BROKE THE GATE! SWIM TO THE EXIT!")); J.novo(new Item(this.x - 30, this.y - 20, 7)); } return true;
  }
  acorda() { espera_(this, "acorda"); Som.fx("mawsop"); Som.fx("splash"); J.trem(8); this.antes = J.chefe; J.chefe = this; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.redeT > 0) this.redeT--; const j = J.jog, C = cheiaJa(), dx = j.x - this.x, dy = j.y - 6 - (this.y - 22), a = Math.abs(dx), v = DIFI[J.dif].vel * (this.brava ? 1.12 : 1), e = this.est; if (e === "espera") return;
    const cima = C.n + 62, baixo = C.fundo - 5; if (e === "acorda") { this.y = Math.max(this.y - .4, cima + 30); this.x += Math.sin(this.t * .1) * .8; if (this.t % 6 === 0) Mar.bolha(this.x + sorte(-50, 50), this.y - 20); if (this.t === 60) Som.fx("mawsop", .3); if (!J.cena) { espera_(this, "ronda"); J.trava = [176 * T, 224 * T]; Som.musica("chefepeixe"); J.aviso(P("O PEIXE DA BANCADA ACORDOU! ELE ABRE A BOCA ANTES DE ARRANCAR.", "THE FISH ON THE COUNTER WOKE UP! IT OPENS ITS MOUTH BEFORE CHARGING.")); } return; }
    if (e === "dorme") { if (this.y > C.n + 40) this.y -= .35; if (this.t % 60 === 30) J.zzz(this.x + this.dir * 40, this.y - 40); return; }
    const vai = (mx, my) => { const ox = this.x, b = nadarPara(this, mx, my); this.y = lim(this.y, cima, baixo); const [l0, l1] = J.trava || [140 * T, 224 * T]; this.x = lim(this.x, l0 + 58, l1 - 62); return b || Math.abs(this.x - ox) < Math.abs(mx) * .3; };
    if (e === "tonta") { this.vy = aprox(this.vy || 0, .25, .02); vai(0, this.vy); if (this.t > 120) espera_(this, "ronda"); return; }
    if (e === "mira") { this.encara(dx); vai(-this.dir * .4, lim(dy * .04, -1.2, 1.2)); if (this.t % 5 === 0) Mar.bolha(this.x + this.dir * 62, this.y - 20); if (this.t > 40 / v) { espera_(this, "bote"); this.vx = this.dir * 5.1 * v; this.vy = lim(dy / 50, -1, 1); this.golpes++; Som.fx("mawsop", .4); Som.fx("onda", .3); } return; }
    if (e === "bote") { this.vx *= .992; const b = vai(this.vx, this.vy); this.an += .3; if (this.t % 3 === 0) Mar.bolha(this.x - this.dir * 50, this.y - sorte(6, 34)); if (a < 74 && Math.sign(dx) === this.dir && Math.abs(dy) < 30 && j.ferir(13, this.x, true)) { Som.fx("morde"); return espera_(this, "volta"); } if (b && this.t > 4) { espera_(this, "tonta"); if (j.muni[0] < 10) J.novo(new Item(lim(j.x, J.trava ? J.trava[0] + 20 : j.x, J.trava ? J.trava[1] - 20 : j.x), C.n + 30, 0)); this.vy = -.4; J.trem(9); Som.fx("pedra"); jorra(this.x + this.dir * 60, this.y - 26, 16, 2.4, FERRO, { tam: 3, vida: 50, g: .05 }); if (!this.disse) { this.disse = 1; J.aviso(P("BATEU DE CARA! ATIRE AGORA!", "IT CRASHED! SHOOT NOW!")); } return; } if (this.t > 64) espera_(this, "volta"); return; }
    if (e === "suga") { // puxa a água com a boca aberta: nade para longe
      this.vx = 0; vai(0, lim(dy * .03, -.8, .8)); if (this.t === 1) { this.dir = Math.sign(dx) || 1; if (!this.disse2) { this.disse2 = 1; J.aviso(P("ELA ESTÁ PUXANDO A ÁGUA! NADE PARA LONGE!", "IT IS SUCKING THE WATER IN! SWIM AWAY!")); } } if (this.t % 26 === 1) Som.fx("tubarao2", .4); if (this.t % 2 === 0) { const d = sorte(60, 210); Mar.bolha(this.x + this.dir * (60 + d), this.y - 24 + sorte(-34, 34), false); } for (const b of Mar.bol) if ((b.x - this.x) * this.dir > 40 && Math.abs(b.y - this.y + 24) < 60 && Math.abs(b.x - this.x) < 290) { b.x -= this.dir * 3.4; b.y += (this.y - 24 - b.y) * .05; if (Math.abs(b.x - this.x) < 62) b.t = 999; }
      if (Math.sign(dx) === this.dir && a < 270 && a > 50) nadarPara(j, -this.dir * 1.35, lim((this.y - 14 - j.y) * .02, -.5, .5)); if (a < 78 && Math.sign(dx) === this.dir && Math.abs(dy) < 34 && j.ferir(15, this.x, true)) { Som.fx("morde"); return espera_(this, "volta"); } if (this.t > 120) espera_(this, "tonta"); return;
    }
    if (e === "volta") { vai(this.dir * (this.t < 40 ? 1.3 : .5), lim((cima + 34 - this.y) * .03, -1, 1)); this.an += .08; if (this.t > 74 / v) espera_(this, "ronda"); return; }
    if (this.x < (J.trava ? J.trava[0] : 0) + 70) this.dir = 1; else if (this.x > (J.trava ? J.trava[1] : 1e9) - 74) this.dir = -1; else if (this.t > 26 && a > 90) this.encara(dx); vai(this.dir * 1.15 * v, lim((j.y + 18 - this.y) * .02, -.8, .8)); this.an += .07; if (this.t > (this.brava ? 46 : 64) / v && a > 60 && j.est !== "morto") { this.dir = Math.sign(dx) || 1; espera_(this, this.brava && this.golpes % 3 === 2 && a < 250 ? "suga" : "mira"); if (this.est === "suga") this.golpes++; Som.fx("bolha"); }
  }
  desenhar(c) {
    const e = this.est, t = this.t; let q; if (e === "espera") { const p = Math.abs(J.jog.x - this.x) < 150; q = p && t % 150 > 60 ? 11 : 10; } else if (e === "dorme") q = 9; else if (e === "tonta") q = this.pisca > 0 ? 8 : 7; else if (e === "mira" || e === "suga") q = 4; else if (e === "bote") q = 5 + ((t >> 2) & 1); else if (this.pisca > 3) q = 8; else q = Math.floor(this.an * 2) & 3;
    const tr = (e === "mira" || e === "suga") && J.t & 2 ? 1 : 0; this.ponto("mawsoz", q, { x: c.x + tr, y: c.y - (e === "espera" ? 0 : 8 + Math.sin(t * .05) * 2) }); if (e === "tonta") for (const o of [0, 2, 4]) spr("fx", 5, this.x - c.x + this.dir * 40 + Math.cos(J.t * .08 + o) * 22, this.y - c.y - 56 + Math.sin(J.t * .08 + o) * 5, false, { esc: .5 });
  }
}

// ------------------------------------------------------------------ Angaturama limai, o chefe
FERA.angat = { mw: 42, alt: 92, res: 1e9, v: 1.5, cor: 3.8, dano: 14, cab: [106, 66], corpo: 130, vida: [64, 80, 64], couro: .75, voz: "angat", voz2: "angat2", nome: P("ANGATURAMA LIMAI", "ANGATURAMA LIMAI"), q: CHQ };
class Angat extends Chefao {
  constructor(x, y) { super(x, y, "angat", { caiu: P("O ANGATURAMA DORMIU! O BARCO ESTÁ ESPERANDO NA PONTA DO PÍER.", "ANGATURAMA IS ASLEEP! THE BOAT IS WAITING AT THE END OF THE PIER.") }); Object.assign(this, { fu: 0, pula: 0, seq: 4, calma: 74, lascas: MADEIRA, avisoCorre: P("ELE VAI INVESTIR! PULE POR CIMA!", "HE IS GOING TO CHARGE! JUMP OVER HIM!") }); }
  get noMar() { return this.fu > 0; } get fundao() { return this.fu >= 1; } // nadando, passa por trás de tudo que está no píer
  partes() { return this.noMar ? [] : this.preso ? [[this.x, this.y, this.mw + 10, this.alt], [this.x + this.dir * 96, this.y, 34, 50], [this.x - this.dir * 76, this.y - 40, 34, 32]] : super.partes(); }
  get preso() { return this.est === "finca" && this.t >= this.enterra; }
  levar(t, f, d) { if (this.noMar) return false; if (this.preso) { this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") this.est = "finca"; return ok; } return super.levar(t, f, d); }
  escolhe() { return [["finca", "mergulha", "garra", "finca", "onda"], ["garra", "finca", "onda", "mergulha", "cisca"], ["mergulha", "finca", "garra", "onda"]][this.furia][this.seq % (this.furia === 2 ? 4 : 5)]; }
  aoRugir() { if (this.furia === 1 && !this.deu) { this.deu = 1; const [a, b] = J.trava; J.novo(new Item(J.jog.x < (a + b) / 2 ? b - 90 : a + 90, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item((a + b) / 2, J.cam.y + 10, 0, { cai: 1 })); } if (this.furia === 2 && !this.rachou) { this.rachou = 1; this.vaiRachar = 46; J.aviso(P("O PÍER VAI RACHAR! CUIDADO COM OS BURACOS!", "THE PIER IS BREAKING! WATCH THE GAPS!")); } }
  passo() { if (this.vaiRachar > 0) { J.trem(3); if (--this.vaiRachar === 0) this.racha(); } if (this.vd <= 0) this.fu = this.pula = 0; else if (!/entra|espera/.test(this.est)) muniCai(this); super.passo(); }
  racha() { // o píer vira três pedaços, com água no meio
    const m = J.mapa, D = this.y / T | 0; for (const x of m.fendas) { for (let k = x; k < x + 3; k++) for (let y = D; y < m.h; y++) { m.pôr(k, y, VAZIO); if (y > D) m.per[m.i(k, y)] = 2; } m.aguas.push({ x0: x, x1: x + 2, y: D + 1 }); for (const i of [x, x + 2]) J.cen.ch[Math.floor(i * T / J.cen.L)] = null; const X = (x + 1.5) * T, j = J.jog; jorra(X, D * T - 6, 30, 4.4, MADEIRA, { tam: 4, vida: 70 }); jorra(X, D * T, 18, 3.4, RESPINGO, { tam: 2, vida: 50 }); if (Math.abs(j.x - X) < 34) { j.x = X + (j.x < X ? -36 : 36); j.vy = -3; j.chao = false; } if (j.seguro && Math.abs(j.seguro[0] - X) < 40) j.seguro = [X + (j.seguro[0] < X ? -44 : 44), D * T]; } J.trem(14); Som.fx("quebra"); Som.fx("pedra"); Som.fx("splash"); Ctl.vibra(200);
  }
  e_finca(dx, a, v, j) { // lança o focinho no assoalho e fica preso um tempo: é a hora de atirar
    const E = this.enterra = Math.round(40 / v) + 9, t = this.t; if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("angat2"); } if (t < E - 9) { this.vx = -this.dir * .35; this.grav(); return; } if (t < E) { this.vx = this.dir * 5.2; this.grav(); if (Math.abs(j.x - this.x - this.dir * 104) < 32 && j.y > this.y - 62 && !this.furou) this.furou = j.ferir(14, this.x, true); return; }
    this.vx = 0; this.grav(); if (t === E) { this.furou = false; Som.fx("quebra"); Som.fx("morde"); J.trem(9); jorra(this.x + this.dir * 118, this.y - 4, 18, 3.4, MADEIRA, { tam: 3, vida: 46 }); if (!this.disse) { this.disse = 1; J.aviso(P("O FOCINHO PRENDEU NA MADEIRA! ATIRE AGORA!", "HIS SNOUT IS STUCK IN THE WOOD! SHOOT NOW!")); } } if (t % 16 === 0) { J.fx(14, this.x + this.dir * 116, this.y - 4); Som.fx("caixa", .1); } if (t > E + [120, 100, 84][this.furia]) espera_(this, "anda"); }
  q_finca() { const E = this.enterra || 49; return this.t < E - 9 ? 10 : this.t < E ? 11 : 23; }
  e_garra(dx, a, v, j) { // duas unhadas andando para a frente: recue ou pule para trás dele
    const k = Math.round(34 / v), n = Math.floor(this.t / k), f = this.t % k; if (f === 1) { if (n === 0 || Math.sign(dx) === this.dir) this.dir = Math.sign(dx) || this.dir; Som.fx(n ? "lanca" : "angat2", .4); } this.vx = f > k * .55 && f < k * .8 ? this.dir * 3.6 : 0; this.grav(); if (f === Math.round(k * .66)) { Som.fx("lanca"); if ((j.x - this.x) * this.dir > 0 && a < 112 && j.y > this.y - 74) j.ferir(12, this.x, true); } if (n >= 2 + (this.furia > 1)) espera_(this, "volta"); }
  q_garra() { const v = vel_() * (1 + this.furia * .09), k = Math.round(34 / v); return this.t % k < k * .6 ? 13 : 14; }
  e_mergulha(dx, a, v) { this.vx = 0; const t = this.t; if (t < 24) { this.grav(); if (t === 2) Som.fx("angat2"); return; } if (t < 56) { this.fu = Math.min(.99, (t - 24) / 32); this.pula = Math.sin(this.fu * Math.PI) * 70; return; } this.fu = 1; this.pula = 0; this.agua(5); espera_(this, "nada"); J.aviso(P("ELE MERGULHOU! SIGA O DORSO AZUL E SAIA DA SOMBRA!", "HE DIVED! FOLLOW THE BLUE BACK AND STAY OUT OF THE SHADOW!")); }
  bateu() { J.aviso(P("BATEU NA PONTA DO PÍER! ATIRE AGORA!", "HE HIT THE END OF THE PIER! SHOOT NOW!")); }
  q_entra() { return this.t < 100 ? 20 : this.t < 134 ? 22 : this.t > 152 && this.t < 220 ? 9 : 8; }
  q_mergulha() { return this.t < 24 ? 10 : 22; }
  q_nada() { return this.mira == null ? 20 : 22; }
  desenhar(c) {
    if (this.escondido) return; const f = this.fu || 0; if (this.mira != null && !V.tinta) { const k = V.c, x = this.mira - c.x, w = 30 + (this.t & 8 ? 6 : 0) + Math.min(30, this.t); k.fillStyle = xadrez(10, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.y - c.y - 3), Math.round(w * 2), 6); if (J.t & 8) txt("!", x, this.y - c.y - 24, "verm", 2, "c"); }
    if (f <= 0) return super.desenhar(c); const x = this.x - c.x; if (f >= 1) return cristaNagua(x, this.y - 15 - c.y, this.dir, this.t, .74); spr("angat", this.quadro(), x, this.y - c.y - f * 17 - (this.pula || 0) + 2, this.dir < 0, { esc: 1 - .26 * f });
  }
}
for (const k of ["acorda", "agua", "e_entra", "e_onda", "q_onda", "e_nada"]) Angat.prototype[k] = Oxalaia.prototype[k]; // o jeito de nadar, saltar da água e fazer onda é o mesmo do primo Oxalaia

Object.assign(CRIAR, {
  compye: e => new CompyE(e.X, e.Y, e), vesp: e => new Vesp(e.X, e.Y, e), ypu: e => new Ypu(e.X, e.Y, e), bote: e => new Bote(e.X, e.Y, e), micrap: e => new Micrap(e.X, e.Y), jaulap: e => new JaulaP(e.X, e.Y, e), viveiro: e => new Viveiro(e.X, e.Y, e), cerca: e => new Cerca(e.X, e.Y, e), europad: e => new EuropaD(e.X, e.Y, e),
  garcap: e => new GarcaP(e.X, e.Y, e), pulop: e => new PuloP(e.X, e.Y, e), divisa: e => new Divisa(e.X, e.Y, e), rioatras: e => new RioAtras(e.X, e.Y, e), cristaa: e => new CristaA(e.X, e.Y, e), boiando: e => new Boiando(e.X, e.Y, e), cheia: e => new Cheia(e.X, e.Y, e), arp: e => new ArP(e.X, e.Y), portaop: e => new PortaoP(e.X, e.Y, e), mawp: e => new MawP(e.X, e.Y)
});

Object.assign(CONSTRUIR, {
  porto() {
    if (typeof IM !== "undefined" && IM.enguiat) IM.enguia = IM.enguiat; // a enguia deste jogo é a turquesa
    const W = 512, H = 60, P_ = 44, R = 36, B = 46, D = 40, LUTA = [456, 498], m = new Mapa(W, H, "porto"); m.ini = [4, P_]; m.fim = [505, D]; m.cor = AGUA_NEGRA; m.cacos = MADEIRA; m.quebra = "porto"; m.fendas = [469, 483]; m.testa = { ponte: m => m.plat(390, R, 12, "nada") }; // o robô de teste não espera o Europassauro andar
    m.trechos = [{ x0: 0, x1: 96, terra: "porto", cen: "porto", p0: 0, p1: 128, dy: P_ * T }, { x0: 96, x1: 128, terra: "clande", cen: "porto", p0: 0, p1: 128 }, { x0: 128, x1: 240, terra: "peixe", cen: "peixe" }, { x0: 240, x1: 432, terra: "clande", cen: "clande" }, { x0: 432, x1: 448, terra: "clande", cen: "rio", p0: 432, p1: 512 }, { x0: 448, x1: 512, terra: "porto", cen: "rio", p0: 432, p1: 512, dy: D * T }];
    m.metas = [[33, P_], [52, P_], [80, P_], [96, P_], [120, R], [150, B], [184, B], [203, B, "comporta"], [246, R], [275, R], [310, R], [324, R - 7], [345, R], [359, R, "c1"], [382, R, "ponte"], [404, R], [422, R, "c2"], [440, R], [454, D], [505, D, "arena"]];
    m.terreno([[0, P_], [34, P_]]).terreno([[42, P_], [54, P_]]).terreno([[78, P_], [98, P_], [114, R], [128, R], [138, B], [230, B], [240, R], [390, R]]).terreno([[390, R + 4], [402, R + 4]]).terreno([[402, R], [442, R], [450, D], [W, D]]);
    m.agua(34, 41, P_ + 1).agua(54, 77, P_ + 1).agua(390, 401, R + 1); solido(m, 225, 26, 4, 14); // a parede do mercado por cima do portão
    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), px = de("peixe"), cl = de("clande"), ja = de("jaulas"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); };
    const caixote = (x, y) => { o(2, x, y); nada(x, y - 2, 3); }, isopor = (x, y) => { o(7, x, y); nada(x, y - 2, 2); }, passarela = (x, y, w) => m.plat(x, y, w, "porto"), viga = (x, y, w) => m.plat(x, y, w, "peixe"), toldo = (x, y, w) => m.plat(x, y, w, "clande"), balcao = (x, y) => { px(0, x, y); nada(x, y - 2, 6); }, banca = (x, y) => { px(7, x, y); nada(x, y - 5, 6); };
    e("divisa", 128, R); e("divisa", 240, R); e("divisa", 432, R, { k: 1 });

    // 1. o píer flutuante: compys verdes, a enguia no vão, o barco de três andares
    o(4, 10, P_); caixote(17.5, P_); o(6, 1.4, P_); o(6, 33.2, P_); isopor(25, P_); passarela(27, P_ - 3, 5); o(4, 46.6, P_); caixote(51, P_); o(6, 42.8, P_); o(6, 53.2, P_);
    o(1, 38, P_ + 2.25); nada(38, P_, 6); o(0, 66.2, P_ + 2.65); m.plat(56, P_, 20, "nada").plat(56, P_ - 3, 20, "nada").plat(57, P_ - 6, 18, "nada"); // a canoa no vão e o barco com o convés, o andar das redes e o teto
    o(6, 78.8, P_); isopor(85, P_); caixote(90, P_); o(7, 93, P_); o(4, 96, P_);
    e("aviso", 7, P_, { raio: 40, txt: P("PORTO DE MANAUS. A ANOMALIA NOVA ABRIU AQUI, E A CIDADE JÁ ESTÁ MUDANDO.", "PORT OF MANAUS. THE NEW ANOMALY OPENED HERE, AND THE CITY IS ALREADY CHANGING.") });
    for (const [x, c] of [[17, 1], [22, 0], [25, 1], [31, 0], [48, 1], [51, 0]]) e("compye", x, c && x !== 48 ? P_ - 2 : P_, { come: c }); e("garcap", 13, P_); e("garcap", 45, P_);
    it([[17.5, P_ - 3, 11], [29, P_ - 3, 17], [32, P_, 0], [38, P_ - 1, 0], [51, P_ - 3, 9]]); e("espreita", 38, P_ + 1, { n: "enguia", x0: 34, x1: 41, fundo: 40, per: .8 }); e("pulop", 57, P_ + 1, { x0: 54, x1: 77 });
    for (const [x, y, c] of [[62, P_, 0], [68, P_ - 3, 1], [71, P_ - 3, 1], [73, P_, 0]]) e("compye", x, y, { come: c }); it([[60, P_, 1], [65, P_ - 3, 17], [73, P_ - 3, 0], [60, P_ - 6, 16], [71, P_ - 6, 11]]); e("tapej", 66, P_ - 7, { cor: "tapeja" });
    e("posto", 81, P_); it([[85, P_ - 2, 7], [90, P_ - 2, 0]]); e("vesp", 92, P_, { fraco: 1, dir: -1 }); e("garcap", 80, P_, { dir: 1 });
    // 2. a escadaria: dois Vespersaurus
    o(5, 103, P_ - 2.5, {}); cl(7, 99, P_ - .5); cl(7, 126, R); it([[106, P_ - 5, 17], [112, R + .5, 11]]); e("vesp", 117, R, { dir: -1, fraco: 1 }); e("vesp", 122.5, R, { dir: -1 }); caixote(119, R); it([[119, R - 2, 0]]); e("tapej", 121, R - 7, { cor: "tapeja" }); e("posto", 126, R);

    // 3. o mercado de peixe: os Ypupiaras almoçando, o peixão no gelo, a caixa-d'água
    banca(143.6, B); balcao(151, B); px(2, 147.4, B - 4.4); balcao(159, B); balcao(167, B); px(2, 163, B - 4.4); viga(148, B - 5, 6); viga(156, B - 8, 7); viga(165, B - 6, 6); banca(176, B); viga(171, B - 9, 5); px(2, 180, B - 4.4);
    e("ypu", 155, B, { come: 1, dir: 1, casa: 18 }); e("ypu", 163, B, { come: 1, dir: -1, casa: 18 }); e("ypu", 179.6, B, { dir: -1, casa: 16 }); for (const x of [150, 152, 167.6]) e("compye", x, B - 2, { come: 1 }); e("compye", 172, B, {}); e("compye", 174, B, {});
    it([[143.6, B - 5, 11], [151, B - 6, 0], [159.5, B - 8, 17], [167.6, B - 6, 1], [173.4, B - 9, 16], [176, B - 5, 7], [170.8, B, 9]]);
    e("posto", 183, B); px(1, 192.4, B); nada(192.4, B - 3, 11); e("mawp", 192.4, B - 2.75); px(4, 207.4, B); px(0, 215.6, B); nada(215.6, B - 2, 6); e("cheia", 202, B, { x0: 129, x1: 239, topo: R + 1, fundo: B, torre: 207.4 }); it([[186, B - 1, 0], [215.6, B - 2, 1], [219, B, 7]]);
    [[172, 0], [185, 3], [187, 1], [198.6, 0], [200, 6], [210.6, 5], [212, 1], [219.6, 0], [221.2, 4], [156, 7], [147, 0], [162, 1], [222.4, 7], [180.6, 2], [189, 7], [205, 1]].forEach(([x, q]) => e("boiando", x, B, { q })); e("arp", 190, B); e("arp", 218, B); m.noFundo = [[182, B - 5, 0], [196, B - 2, 0], [213, B - 6, 1], [209, B - 2, 0]];
    e("portaop", 227, B, { id: "comporta", h: 6 }); e("bote", 236, R + 1.4, { dir: 1, quando: j => !j.nada && j.x > 242 * T && cheiaJa() });

    // 4. respiro
    e("posto", 244, R); o(4, 250, R); it([[247, R, 7], [252, R, 0]]); e("garcap", 253, R); cl(5, 255, R); e("aviso", 251, R, { raio: 40, txt: P("MAIS PARA A FRENTE, OUTRA FEIRA. ESSA NÃO ESTÁ NO MAPA...", "ANOTHER MARKET FURTHER ON. THIS ONE IS NOT ON THE MAP...") });

    // 5. a feira clandestina
    cl(2, 260, R); toldo(263, R - 3, 5); toldo(269, R - 6, 6); cl(6, 266, R); cl(5, 273.4, R); e("guarda", 264.6, R, { dir: -1 }); e("guarda", 271, R - 6, { dir: -1, fixo: 1 }); it([[265.5, R - 3, 5], [272, R - 6, 17], [262, R, 9]]);
    e("jaulap", 279, R, { n: "stegou", ate: 303, premio: [0], txt: P("O STEGOUROS ESTÁ LIVRE! ELE NÃO GOSTA DE MERCENÁRIO.", "STEGOUROS IS FREE! HE DOES NOT LIKE MERCENARIES.") }); e("guarda", 288, R, { dir: -1 }); e("guarda", 292, R, { dir: -1 }); e("guarda", 296.6, R, { dir: -1, gas: 1 }); ja(6, 291, R); cl(4, 298.6, R); cl(5, 285, R); cl(7, 301, R);
    // o primeiro Europassauro leva a gente para cima dos contêineres
    e("calmo", 308, R, { n: "europa", x0: 310, x1: 313.8, v: .4 }); e("aviso", 306, R, { raio: 40, txt: P("ESSE EUROPASSAURO É MANSO. DÁ PARA SUBIR NAS COSTAS DELE!", "THIS EUROPASAURUS IS TAME. YOU CAN CLIMB ON HIS BACK!") }); cl(0, 324, R); for (const x of [319.8, 323.9, 328.1]) o(2, x, R - 5); cl(1, 336, R); solido(m, 318, R - 7, 12, 7); solido(m, 330, R - 5, 12, 5);
    it([[321, R - 7, 17], [327, R - 7, 0], [334, R - 5, 11], [340, R - 5, 1]]); e("compye", 332, R - 5, {}); e("compye", 335, R - 5, {}); e("compye", 338, R - 5, {}); e("tapej", 325, R - 13, { cor: "tapeja" });
    // microraptores e o Zuniceratops
    e("posto", 344, R); e("viveiro", 348.4, R, { n: 6 }); toldo(350, R - 3, 5); toldo(355, R - 6, 6); it([[358, R - 6, 17], [352, R - 3, 0]]); e("jaulap", 359, R, { n: "zuni", longa: 1, ate: 386, txt: P("SAIAM DA FRENTE! O ZUNICERATOPS ESTÁ SOLTO!", "OUT OF THE WAY! ZUNICERATOPS IS LOOSE!") }); e("guarda", 367, R, { dir: -1 }); e("guarda", 369.4, R, { dir: -1, gas: 1 }); e("cerca", 373.5, R, { w: 3, h: 9, id: "c1", premio: [11, 0] });
    // a vala: o segundo Europassauro vira ponte
    e("jaulap", 382, R, { n: "europa", longa: 1, dorme: 1, txt: P("ELE ESTÁ LIVRE! OLHA, ESTÁ INDO PARA A VALA...", "HE IS FREE! LOOK, HE IS HEADING FOR THE DITCH..."), cria: g => J.novo(new EuropaP(g.x, g.y, { alvo: 396, fundo: R + 4 })) }); e("pulop", 394, R + 1, { x0: 390, x1: 401 }); cl(7, 389, R); it([[396, R - 2, 17]]); e("guarda", 405.4, R, { dir: -1, fixo: 1 });
    // o terceiro dorme; e o Bashanossauro abre o último portão
    e("europad", 411, R, { dir: 1 }); toldo(413, R - 6, 5); it([[415.4, R - 6, 16], [407, R, 0]]); cl(4, 417.4, R); e("jaulap", 422.6, R, { n: "bashan", ate: 437, txt: P("BASHANOSSAURO LIVRE! ELE VAI ABRIR CAMINHO.", "BASHANOSAURUS IS FREE! HE WILL CLEAR THE WAY."), premio: [7] }); e("cerca", 429.5, R, { w: 3, h: 9, q: 6, id: "c2", premio: [1] });

    // 6. o pátio dos contêineres
    cl(0, 440, R); nada(440, R - 5, 11); cl(6, 434, R); e("vesp", 437.6, R, { dir: -1 }); e("vesp", 444, R + 1, { dir: -1 }); e("tapej", 439, R - 8, { cor: "tapeja" }); it([[436, R - 5, 17], [434, R, 0], [447, D - 1.5, 0]]); e("cristaa", 452, D, { gat: 441, h: 24, txt: P("VIU AQUILO NA ÁGUA? AZUL, COM UMA CRISTA...", "DID YOU SEE THAT IN THE WATER? BLUE, WITH A CREST...") });
    // 7. o chefe
    e("rioatras", 480, D, { x0: 446, x1: 512, h: 30 }); e("posto", 452, D); it([[453.4, D, 7], [454.6, D, 0]]); o(6, 455.4, D); o(2, 461, D); nada(461, D - 2, 3); o(7, 478, D); nada(478, D - 2, 2); o(2, 491, D); nada(491, D - 2, 3); o(4, 495, D); it([[461, D - 2, 0], [478, D - 2, 1], [491, D - 2, 0]]);
    e("arena", LUTA[0], D, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefeporto", chefe: (x, y) => new Angat(x, y) }); o(6, 499.4, D); o(1, 509, D + 2, { frente: 1 }); e("saida", 505, D, { invis: 1 });
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
