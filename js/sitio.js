// Jurassic Finds 2, fase 12: o sítio do Patrick, na região rural de Curitiba. Queda no milharal > terreiro com geada > roça e trator > a ave do terror > o pinhal na neblina > o megaraptor brasileiro
"use strict";
const MILHO_C = ["#e8c04c", "#a87c2c", "#fff0a0", "#6c8a2c"], PENAS_C = ["#ffffff", "#c8743c", "#8c4420", "#f4d8a8"], AZUL_C = ["#2c5cc8", "#54a4ff", "#14204c"], GEADA = ["#ffffff", "#d8ecff", "#b0d0f0"], TERRA_C = ["#6c2c1c", "#94442c", "#3c1810", "#c87c54"], LASCA_C = ["#8a5c34", "#5c3a20", "#c89c64"];
const SIT = { salvas: new Set(), rastro: [], total: 0, i: 0 };

Object.assign(CENARIOS, {
  sitioc: { chao: 45, l: [["pano", "pano_sitio", { y: -36, vy: .1 }], ["solta", "sitiom", { v: .55, base: 172, vy: .6, vao: [150, 330] }]] },
  milhoc: { chao: 45, l: [["pano", "pano_milho", { y: -38, vy: .1 }], ["solta", "sitiom", { v: .55, base: 172, vy: .6, vao: [170, 360] }]] },
  pinhalc: { chao: 45, l: [["pano", "pano_pinhal", { y: -36, vy: .1 }], ["solta", "pinhalm", { v: .55, base: 172, vy: .6, vao: [90, 220] }]] }
});
PECAS.sitiom = ["meio2_pinhal", [[53, 124, 58, 33]], [[128, 113, 86, 44]], [[340, 98, 80, 59]], [[430, 71, 68, 86]]];
PECAS.pinhalm = ["meio2_pinhal", [[10, 0, 33, 157]], [[224, 74, 105, 83]], [[430, 71, 68, 86]], [[340, 98, 80, 59]]];
const viraC = (e, d) => { if (!d || d === e.dir) { e.vq = 0; return; } if ((e.vq = (e.vq || 0) + 1) > 7) { e.dir = d; e.vq = 0; } }; // só vira depois de ter certeza, sem tremer
const nome_ = e => e.constructor.name, medo_ = x => { const m = J.mapa.fera; return m && m.vd > 0 && m.est !== "espera" && Math.abs(m.x - x) < 340 ? m : null; };

// ------------------------------------------------------------------ a queda: o avião rasga o milharal e para dentro do galinheiro
class QuedaC {
  constructor(x, y, o) { Object.assign(this, { x, y, X: x, t: 0, feito: !o.novo, largo: true, sempre: true }); if (!this.feito) { this.x = -190; J.jog.dentro = true; } }
  passo() {
    if (this.feito) return; const j = J.jog, t = ++this.t, ar = this.x < 46; J.cena = true; j.inv = Math.max(j.inv || 0, 20); if (this.para == null) { this.v = ar ? 6 : Math.max(1.6, (this.X - this.x) * .034); this.x += this.v; j.x = lim(this.x, 20, this.X); }
    if (t === 4) { Som.fx("motoral"); J.aviso(P("SEGURA QUE NÃO TEM FREIO!", "HANG ON, THERE ARE NO BRAKES!")); } if (t % 11 === 0 && this.para == null) Som.fx(ar ? "motoral" : "lataria", .2); if (!ar && !this.bateu) { this.bateu = 1; J.trem(14); Ctl.vibra(260); Som.fx("estrondo"); } if (!ar && this.para == null) { J.trem(3); for (let i = 0; i < 3; i++) J.fx(0, this.x + sorte(40, 110), this.y - sorte(2, 60), { cor: escolha(MILHO_C), tam: 3, vx: sorte(1, 5), vy: -sorte(1, 4.4), g: .12, vida: 54 }); if (t % 3 === 0) J.fx(14, this.x - 60, this.y - 3, { vx: -1 }); }
    if (this.para == null && this.x >= this.X - 5) { this.x = this.X; this.para = t; J.trem(16); Som.fx("estrondo"); Som.fx("quebra"); Som.fx("galinha"); jorra(this.x + 100, this.y - 40, 40, 5, LASCA_C, { tam: 3, vida: 60 }); jorra(this.x + 110, this.y - 60, 40, 4, PENAS_C, { tam: 3, vida: 90, g: .03 }); for (let i = 0; i < 7; i++) J.novo(new CorreC(this.x + 110 + i * 9, this.y, { k: i, dir: 1, d: i * 4, v: 1.6 + (i % 3) * .5 })); }
    if (this.para != null) { const q = t - this.para; if (q === 40) { j.dentro = false; j.x = J.mapa.ini[0] * T + 8; j.y = this.y; j.dir = 1; Som.fx("lataria"); } if (q === 52) J.aviso(P("INTEIROS! O GALINHEIRO, NEM TANTO.", "IN ONE PIECE! THE HENHOUSE, NOT SO MUCH.")); if (q > 84) { this.feito = true; J.cena = false; J.foco = null; } } if (!this.feito) J.foco = { x: this.x + 90, y: this.y - 60 };
  }
  desenhar(c) { const ar = this.x < 46 && !this.feito, y = this.y - c.y - (ar ? (46 - this.x) * .56 : 0), m = !this.feito && this.para == null && !ar ? (this.t & 1 ? 1 : -1) : 0; spr("aviao", ar ? 5 : 7, this.x - c.x, y + 4 + m, false, ar ? { giro: .1 } : null); if (this.t % 9 === 0 && !V.tinta || this.feito && J.t % 26 === 0) J.fx(14, this.x + 64, this.y - 60, { vy: -.8, vida: 40, esc: .7 }); }
}

// ------------------------------------------------------------------ galinhas: o alarme do sítio
const RACA = [[0, 1, 2], [4, 5, 6], [8, 8, 9], [7, 7, 7]], racaQ = (k, e, t) => RACA[k % 4][e === "corre" ? (t >> 2 & 1 ? 2 : 0) : e === "cisca" ? (t >> 4 & 1) : 0];
class GalC { // cisca no terreiro; se tem bicho grande perto, corre e avisa
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, k: o.k || 0, t: x * 7 % 200 | 0, dir: x % 2 > 1 ? 1 : -1, foge: 0 }); }
  passo() { this.t++; const m = medo_(this.x), j = J.jog, perto = Math.abs(j.x - this.x) < 20 && Math.abs(j.y - this.y) < 30; if (m && this.foge <= 0) { this.foge = 90; this.dir = Math.sign(this.x - m.x) || 1; Som.fx("galinha", 2); } else if (perto && this.foge <= 0) { this.foge = 34; this.dir = Math.sign(this.x - j.x) || 1; Som.fx("galinha", 1); } if (this.foge > 0) { this.foge--; this.x += this.dir * 2.1; if (this.t % 6 === 0) J.fx(0, this.x, this.y - 9, { cor: escolha(PENAS_C), tam: 2, vy: -.6, vx: sorte(-1, 1), g: .03, vida: 36 }); if (this.foge === 0) this.x0 = this.x; } else if (this.t % 220 > 150) { this.x += this.dir * .35; if (Math.abs(this.x - this.x0) > 24) this.dir = Math.sign(this.x0 - this.x) || 1; } const p = J.mapa.piso(this.x, this.y - 12, this.y + 14, true, true); if (p != null) this.y = p; else { this.dir *= -1; this.x += this.dir * 5; } }
  desenhar(c) { spr("galinha", this.k === 4 ? 10 : racaQ(this.k, this.foge > 0 || this.t % 220 > 150 ? "corre" : "cisca", this.t), this.x - c.x, this.y - c.y + 1 - (this.foge > 0 ? Math.abs(Math.sin(this.t * .5)) * 3 : 0), this.dir < 0); }
}
class CorreC { // galinha em disparada
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k || 0, dir: o.dir || -1, v: o.v || 2.6, t: -(o.d || 0), largo: true, sempre: true }); }
  passo() { if (++this.t < 0) return; this.x += this.dir * this.v; const p = J.mapa.piso(this.x, this.y - 20, this.y + 22, true, true); if (p != null) this.y = p; if (this.t % 5 === 0) J.fx(0, this.x, this.y - 9, { cor: escolha(PENAS_C), tam: 2, vy: -.7, vx: -this.dir * .5, g: .03, vida: 36 }); if (this.t > 200) this.morto = true; }
  desenhar(c) { if (this.t >= 0) spr("galinha", racaQ(this.k, "corre", this.t), this.x - c.x, this.y - c.y + 1 - Math.abs(Math.sin(this.t * .4)) * 5, this.dir < 0); }
}
class AlarmeC { // o bando passa correndo antes de o perigo chegar
  constructor(x, y, o) { Object.assign(this, { x, y, o, sempre: true }); }
  passo() { if (J.jog.x < this.x || J.cena) return; this.morto = true; Som.fx("galinha"); for (let i = 0; i < 6; i++) J.novo(new CorreC(J.cam.x + V.W + 14, J.jog.y, { k: i, dir: -1, d: i * 7, v: 3 + (i % 3) * .3 })); J.aviso(this.o.txt || P("AS GALINHAS DISPARARAM! TEM COISA VINDO!", "THE HENS ARE BOLTING! SOMETHING IS COMING!")); }
  desenhar() { }
}
class PerdidaC { // galinha perdida: encoste que ela entra na fila
  constructor(x, y, o) { Object.assign(this, { x, y, id: o.id, k: o.id, t: o.id * 41 }); }
  passo() { this.t++; const j = J.jog; if (this.t % 170 === 0 && Math.abs(j.x - this.x) < 220) Som.fx("galinha", 2); if (Math.abs(j.x - this.x) < 16 && Math.abs(j.y - this.y) < 34 && j.est !== "morto") { this.morto = true; SIT.salvas.add(this.id); J.novo(new FilaC(this.id, this.x, this.y)); Som.fx("galinha"); Som.fx("item"); jorra(this.x, this.y - 8, 8, 1.6, PENAS_C, { tam: 2, vida: 40, g: .03 }); const n = SIT.salvas.size; if (n === SIT.total) { J.vidas++; Som.fx("vida"); J.aviso(P("TODAS AS GALINHAS NA FILA! VIDA EXTRA!", "EVERY HEN IS IN LINE! EXTRA LIFE!")); } else J.aviso(P("GALINHA RESGATADA: " + n + " DE " + SIT.total, "HEN RESCUED: " + n + " OF " + SIT.total)); if (n === 1) J.curar_ = 1; Esp.soma(8); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("galinha", this.k % 4 === 0 ? 3 : racaQ(this.k, "cisca", this.t), x, y + 1, J.jog.x < this.x); if (!V.tinta && this.t % 90 < 50) txt(P("CÓ?", "BAWK?"), x, y - 30, "ouro", 0, "c"); }
}
class FilaC { // segue o amigo, uma atrás da outra
  constructor(id, x, y) { Object.assign(this, { id, x, y, k: id, t: 0, an: 0, dir: 1, largo: true, sempre: true }); }
  passo() { this.t++; const R = SIT.rastro, A = [...SIT.salvas], n = A.indexOf(this.id), p = SIT.para; let tx, ty = null; if (p != null) tx = p - 12 - n * 11; else { const r = R[Math.max(0, R.length - 40 - n * 7)]; if (!r) return; tx = r[0]; ty = r[1]; } const dx = tx - this.x; if (Math.abs(dx) > 420) this.x = tx; const v = Math.abs(dx) < 2 ? 0 : lim(dx * .2, -4.4, 4.4); this.x += v; if (Math.abs(v) > .5) viraC(this, Math.sign(v)); this.v = Math.abs(v); const q = J.mapa.piso(this.x, this.y - 26, this.y + 30, true, true); if (ty != null && Math.abs(ty - this.y) > 26) this.y = aprox(this.y, ty, 5); else if (q != null) this.y = aprox(this.y, q, 5); if (this.v > .4 && this.t % 14 === 0) Som.fx("passinho", .02); }
  desenhar(c) { spr("galinha", racaQ(this.k, this.v > .4 ? "corre" : "cisca", this.t + this.id * 9), this.x - c.x, this.y - c.y + 1 - (this.v > .4 ? Math.abs(Math.sin(this.t * .4 + this.id)) * 3 : 0), this.dir < 0); }
}

// ------------------------------------------------------------------ o dono do sítio anda junto, abre porteira e joga caixa
class ParceiroC {
  constructor(x, y) { Object.assign(this, { q: J.quem === "patrick" ? "renan" : "patrick", x, y, an: 0, dir: -1, t: 0, falaT: 0, cd: 260, largo: true, sempre: true, est: "vem" }); SIT.rastro = []; SIT.para = null; J.mapa.parceiro = this; if (J.ponto) { this.est = "segue"; this.x = J.jog.x - 30; this.y = J.jog.y; } for (const i of SIT.salvas) J.novo(new FilaC(i, this.x - 20, this.y)); }
  diz(s, n) { this.s = s; this.falaT = n || 170; }
  passo() {
    this.t++; if (this.falaT > 0) this.falaT--; if (this.cd > 0) this.cd--; const j = J.jog, R = SIT.rastro, u = R[R.length - 1]; if (J.cena && this.est === "vem") return; if (!u || Math.abs(u[0] - j.x) > .5 || Math.abs(u[1] - j.y) > .5) R.push([j.x, j.y, j.chao]); if (R.length > 200) R.shift(); let v = 0; const oy = this.y;
    if (this.est === "vem") { const d = j.x + 34 - this.x; v = Math.abs(d) > 4 ? lim(d * .2, -2.6, 2.6) : 0; this.x += v; if (!v) { if (!this.ola) { this.ola = this.t; this.diz(J.quem === "patrick" ? P("PATRICK! EU VIM TE VISITAR E VOCÊ CHEGA DE AVIÃO?", "PATRICK! I CAME TO VISIT AND YOU ARRIVE BY PLANE?") : P("VOCÊS POUSARAM NO MEU GALINHEIRO! TUDO BEM. ESTÁ PIOR LÁ PARA DENTRO.", "YOU LANDED ON MY HENHOUSE! IT IS FINE. IT GETS WORSE FURTHER IN."), 210); } if (this.t > this.ola + 60 || j.x > this.x) this.est = "segue"; } }
    else { const L = J.trava, f = J.mapa.fera; if (L && f && f.vd > 0) { SIT.para = this.x; const lado = Math.sign(f.x - j.x) || 1, N = lim(j.x - lado * 104, L[0] + 18, L[1] - 18); if (this.X0 == null || Math.abs(N - this.X0) > 76) this.X0 = N; const d = this.X0 - this.x; v = Math.abs(d) > 4 ? lim(d * .2, -3.4, 3.4) : 0; this.x += v; const q = J.mapa.piso(this.x, this.y - 40, this.y + 70, false, true); if (q != null) this.y = q; if (!v) viraC(this, Math.sign(f.x - this.x)); this.ajuda(j, f); } else { SIT.para = null; this.X0 = null; const r = R[Math.max(0, R.length - 26)] || [j.x, j.y], d = r[0] - this.x; if (Math.abs(d) > 460) this.x = r[0]; v = Math.abs(d) < 2 ? 0 : lim(d * .34, -4, 4); this.x += v; this.y = Math.abs(r[1] - this.y) > 160 ? r[1] : aprox(this.y, r[1], 6); if (!v && Math.abs(j.x - this.x) < 30) { const q = J.mapa.piso(this.x, this.y - 6, this.y + 60, true, true); if (q != null) this.y = aprox(this.y, q, 5); } } }
    this.vy = this.y - oy; this.v = v; this.an += Math.abs(v) * .075; if (Math.abs(v) > .5) viraC(this, Math.sign(v)); else if (!J.trava && Math.abs(j.x - this.x) > 14) viraC(this, Math.sign(j.x - this.x)); if (J.fimT || (J.solto && !v)) this.festa = 1;
  }
  ajuda(j, f) { if (this.cd > 0 || J.cena || f.est === "espera") return; const mal = j.vida < j.vidaMax * .42; if (!mal && this.t % 700 !== 0) return; this.cd = [620, 820, 1000][J.dif]; const q = mal ? 7 : j.muni[0] < 16 ? 0 : 1; J.novo(new EntregaC(this.x, this.y - 50, j.x + (j.x < f.x ? -26 : 26), q)); this.jogaT = 24; this.diz(mal ? P("SEGURA! ENTREGA ESPECIAL!", "CATCH! SPECIAL DELIVERY!") : P("CHEGOU PACOTE!", "PACKAGE FOR YOU!"), 90); Som.fx("mola"); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -70 || x > V.W + 70) return; if (this.jogaT > 0) this.jogaT--; const L = J.trava && J.mapa.fera && J.mapa.fera.vd > 0, q = this.festa ? 20 + (J.t >> 4 & 1) : this.jogaT > 0 ? 14 : Math.abs(this.vy) > 2.4 ? (this.vy < 0 ? 9 : 10) : Math.abs(this.v) > .4 ? Math.floor(this.an * 1.5) % 8 : L && Math.abs(J.mapa.fera.x - this.x) < 170 ? 11 : 8; spr(this.q, q, x, y, this.dir < 0); if (this.falaT > 0 && !V.tinta) balao(lim(x, 90, V.W - 90), y - 58, this.s); }
}
class EntregaC { // a caixa de papelão voa em arco e abre no chão
  constructor(x, y, X, q) { Object.assign(this, { x, y, q, t: 0, vx: (lim(X, J.trava ? J.trava[0] + 20 : 0, J.trava ? J.trava[1] - 20 : 1e9) - x) / 58, vy: -5.2, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .19; this.x += this.vx; this.y += this.vy; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 2, this.y + 2, false, true) : null; if (p != null || this.t > 150) { this.morto = true; J.novo(new Item(this.x, (p == null ? this.y : p), this.q)); jorra(this.x, this.y - 6, 12, 2, ["#c89058", "#a06c3c", "#e8c08c"], { tam: 3, vida: 40 }); Som.fx("caixa"); } }
  desenhar(c) { const k = V.c; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y - 7)); k.rotate(this.t * .11); k.fillStyle = "#4c2c14"; k.fillRect(-9, -8, 18, 16); k.fillStyle = "#c89058"; k.fillRect(-8, -7, 16, 14); k.fillStyle = "#e8c08c"; k.fillRect(-8, -7, 16, 4); k.fillStyle = "#fff0c8"; k.fillRect(-1, -7, 3, 14); k.restore(); }
}
class PorteiraC { // só abre quando o dono chega
  constructor(x, y) { Object.assign(this, { x, y, ab: 0, abre: 0, largo: true, sempre: true, longe: true }); }
  passo() { const j = J.jog, a = J.mapa.parceiro; if (this.ab >= 1) return; if (this.abre) { this.ab = Math.min(1, this.ab + .03); return; } if (j.x > this.x + 40) { this.ab = 1; return; } if (j.x > this.x - 22) { j.x = this.x - 22; if (j.vx > 0) j.vx = 0; } if (a && Math.abs(j.x - this.x) < 70 && Math.abs(a.x - this.x) < 110) { this.abre = 1; Som.fx("porta"); if (!PorteiraC.disse) { PorteiraC.disse = 1; a.diz(P("DEIXA QUE EU ABRO. ESSA TRANCA TEM MANHA.", "LET ME GET THAT. THIS LATCH HAS A TRICK."), 140); } } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c, f = window.ARTE.spr.obj_sitio && window.ARTE.spr.obj_sitio[6], im = IMT("obj_sitio"); if (!f || !im) return; const w = Math.max(10, Math.round(f[2] * (1 - this.ab * .78))); k.drawImage(im, f[0], f[1], f[2], f[3], Math.round(x - 29), Math.round(y - f[3] + 3), w, f[3]); }
}

// ------------------------------------------------------------------ coisas do sítio
class TroncoC { // araucária grossa na frente da troca de cenário
  constructor(x, y) { Object.assign(this, { x, y, fundao: true, largo: true, sempre: true }); } passo() { }
  desenhar(c) { const im = IMT("meio2_pinhal"); if (!im) return; const x = Math.round(this.x - c.x) - 27, y = Math.round(this.y - c.y) + 4, k = V.c; if (x < -80 || x > V.W + 20) return; k.drawImage(im, 10, 0, 30, 157, x, y - 235, 54, 235); k.save(); k.translate(x, y - 235); k.scale(1, -1); k.drawImage(im, 10, 0, 30, 157, 0, 0, 54, 235); k.restore(); }
}
class TabuaC { // tablado de tábua: o piso é do mapa, aqui é só o desenho
  constructor(x, y, o) { Object.assign(this, { x, y, w: o.w * T, h: (o.h || 0) * T, neve: o.neve, longe: true, largo: true }); } passo() { }
  desenhar(c) { const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (x > V.W || x + this.w < 0) return; tabuasC(x, y, this.w, this.h, this.neve); }
}
function tabuasC(x, y, w, h, neve) { const k = V.c; if (h) for (const d of [6, w - 11]) { k.fillStyle = "#2c1c10"; k.fillRect(x + d, y + 6, 6, h - 4); k.fillStyle = "#6c4a2c"; k.fillRect(x + d + 1, y + 6, 3, h - 4); } k.fillStyle = "#24140c"; k.fillRect(x - 1, y - 1, w + 2, 9); for (let i = 0; i < w; i += 18) { k.fillStyle = i / 18 & 1 ? "#7c5834" : "#8c683c"; k.fillRect(x + i, y, Math.min(17, w - i), 7); k.fillStyle = "#b48c58"; k.fillRect(x + i, y, Math.min(17, w - i), 2); k.fillStyle = "#3c2414"; k.fillRect(x + i + 3, y + 3, 1, 1); } if (neve) { k.fillStyle = "#e8f4ff"; for (let i = 0; i < w; i += 5) k.fillRect(x + i, y - 1, 3 + (i * 7 % 3), 1); } }
class MilhoC { // moita de milho: balança quando alguém passa e deita quando o trator atropela
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n || 1, naFrente: !!o.frente, longe: !o.frente, largo: true, m: 0, cai: new Set(), sempre: true }); }
  passo() { const j = J.jog, d = j.x - this.x; if (d > -30 && d < this.n * 40 + 10 && Math.abs(j.y - this.y) < 60 && Math.abs(j.vx) > 1) { this.m = 12; if (J.t % 16 === 0) Som.fx("palha", .06); } else if (this.m > 0) this.m--; const q = J.mapa.deita; if (q != null) for (let i = 0; i < this.n; i++) if (!this.cai.has(i) && Math.abs(q - (this.x + i * 40)) < 30) { this.cai.add(i); Som.fx("palha", .1); jorra(this.x + i * 40, this.y - 30, 14, 3.4, MILHO_C, { tam: 3, vida: 50 }); } }
  desenhar(c) { for (let i = 0; i < this.n; i++) { const x = this.x + i * 40 - c.x; if (x < -40 || x > V.W + 40) continue; if (this.cai.has(i)) { spr("obj_sitio2", 6, x, this.y - c.y + 3, i & 1, { esc: .32 }); continue; } spr("obj_sitio2", 6, x + (this.m > 0 && Math.abs(J.jog.x - this.x - i * 40) < 40 ? Math.sin(J.t * .8 + i) * 1.5 : 0), this.y - c.y + 4, i & 1); } }
}
class GeloC { // poça que congelou de madrugada: quem entra correndo escorrega
  constructor(x, y, o) { Object.assign(this, { x, y, x1: x + (o.w || 6) * T, largo: true, v: 0 }); }
  passo() { const j = J.jog; if (j.chao && j.x > this.x && j.x < this.x1 && Math.abs(j.y - this.y) < 5 && j.est === "livre") { const ox = j.x - (j.vx || 0); this.v = this.em ? this.v + ((j.vx || 0) - this.v) * .035 : (j.vx || 0); const n = ox + this.v; if (!J.mapa.cheio(n + Math.sign(this.v) * 9, j.y - 12)) j.x = n; if (Math.abs(this.v) > .6 && J.t % 6 === 0) J.fx(0, j.x, j.y - 1, { cor: escolha(GEADA), tam: 1, vy: -.6, vx: -this.v * .3, vida: 20 }); if (!this.em && !GeloC.disse) { GeloC.disse = 1; J.aviso(P("GEADA! O CHÃO ESTÁ LISO.", "FROST! THE GROUND IS SLIPPERY.")); } this.em = 1; } else this.em = 0; }
  desenhar(c) { const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), w = this.x1 - this.x, k = V.c; if (x > V.W || x + w < 0) return; k.fillStyle = "#4c88b8"; k.fillRect(x, y, w, 6); k.fillStyle = "#a8d8f4"; k.fillRect(x, y, w, 3); k.fillStyle = "#ffffff"; k.fillRect(x, y, w, 1); for (let i = 6; i < w - 12; i += 23) k.fillRect(x + i, y + 2, 8, 1); }
}
class PinhaC { // a araucária solta a pinha quando a gente passa embaixo
  constructor(x, y) { Object.assign(this, { x, y, y0: y, est: 0, t: 0, vy: 0, largo: true }); }
  passo() { const j = J.jog; if (this.est === 0) { if (Math.abs(j.x + j.vx * 10 - this.x) < 26 && j.y > this.y) { this.est = 1; this.t = 0; } return; } if (this.est === 1) { if (++this.t > 26) { this.est = 2; Som.fx("cipo", .2); } return; } this.vy = Math.min(5, this.vy + .2); this.y += this.vy; if (Math.abs(j.x - this.x) < 12 + j.mw && this.y > j.y - j.alt && this.y - 10 < j.y) j.ferir(6, this.x); const p = J.mapa.piso(this.x, this.y - this.vy - 1, this.y, false, true); if (p != null) { this.morto = true; Som.fx("osso", .1); jorra(this.x, p - 4, 12, 2.6, ["#a8541c", "#d88c3c", "#6c3410"], { tam: 3, vida: 44 }); } }
  desenhar(c) { const x = Math.round(this.x - c.x + (this.est === 1 ? (this.t & 2 ? 1 : -1) : 0)), y = Math.round(this.y - c.y), k = V.c; k.fillStyle = "#2c1408"; k.fillRect(x - 7, y - 12, 14, 12); k.fillRect(x - 5, y - 14, 10, 16); k.fillStyle = "#8c4a1c"; k.fillRect(x - 6, y - 11, 12, 10); k.fillStyle = "#d88c3c"; for (let i = 0; i < 9; i++) k.fillRect(x - 5 + (i % 3) * 4, y - 11 + (i / 3 | 0) * 4, 2, 2); }
}
class TratorC { // subiu, ligou: vai deitando o milho na frente
  constructor(x, y, o) { Object.assign(this, { x, y, fim: o.x1 * T, est: "para", t: 0, v: 0, em: 0, plataforma: true, pw: 26, pa: 40, dx: 0, dy: 0, largo: true, sempre: true }); }
  passo() {
    this.t++; const j = J.jog, em = j.plat === this, ox = this.x; if (this.est === "para") { this.em = em ? this.em + 1 : 0; if (this.em > 12) { this.est = "anda"; this.t = 0; Som.fx("motoral"); Som.fx("buzina", .3); J.aviso(P("O TRATOR DO PATRICK! SEGURA NO VOLANTE!", "PATRICK'S TRACTOR! HOLD ON TO THE WHEEL!")); } }
    if (this.est === "anda") { this.v = aprox(this.v, em ? 2.3 : .6, .05); this.x += this.v; J.mapa.deita = this.x + 30; if (this.t % 16 === 0) { Som.fx("motoral", .1); J.fx(14, this.x + 14, this.y - 58, { vy: -.9, vx: -.6, vida: 36, esc: .7 }); } if (this.t % 6 === 0) J.fx(0, this.x + sorte(20, 44), this.y - sorte(4, 40), { cor: escolha(MILHO_C), tam: 2, vx: sorte(-1, 3), vy: -sorte(1, 3), g: .1, vida: 40 }); atropela(this.x + 38, this.y, 1, 26); if (this.x >= this.fim) { this.x = this.fim; this.est = "fim"; J.mapa.deita = null; J.trem(5); Som.fx("caixa"); } } this.dx = this.x - ox;
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3 - (this.est === "anda" ? this.t & 1 : 0); spr("obj_sitio", 2, x, y); if (this.est === "para" && !V.tinta && (J.t >> 5) & 1) txt(P("SUBA!", "HOP ON!"), x, y - 74, "ouro", 1, "c"); }
}
class GralhaC { // gralha-azul: a ave que planta araucária
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, y0: y, t: x % 90 | 0, voo: 0, dir: -1, largo: true }); }
  passo() { this.t++; const j = J.jog; if (!this.voo && Math.abs(j.x - this.x) < 70) { this.voo = 1; this.dir = 1; Som.fx("ave", .4); } if (this.voo) { this.voo++; this.x += 2.2; this.y -= 1.1 + Math.sin(this.t * .2) * .8; if (this.voo === 40) J.fx(0, this.x, this.y, { cor: "#d88c3c", tam: 3, g: .1, vida: 60 }); if (this.voo > 150) this.morto = true; } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.voo) { const k = V.c, b = Math.sin(this.t * .7) * 7; k.fillStyle = "#2c5cc8"; for (let i = 0; i < 5; i++) k.fillRect(Math.round(x - 5 + i), Math.round(y - 8 - b * (i / 4)), 3, 3); } spr("galinha", 11, x, y, this.dir < 0); }
}
class CaiuC { // caiuajaras: moravam no Paraná mesmo. Vêm em onda
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n || 4, sempre: true }); }
  passo() { if (J.jog.x < this.x || J.trava) return; this.morto = true; Som.fx("ptera", .6); for (let i = 0; i < this.n; i++) J.novo(new CaiuU(J.cam.x + V.W + 30 + i * 46, J.jog.y - 44, i)); } desenhar() { }
}
class CaiuU {
  constructor(x, y, i) { Object.assign(this, { x, y, y0: y, i, t: 0, an: i, mw: 15, alt: 16, inimigo: true, res: 1, dorme: 0, largo: true, sempre: true }); }
  get fora() { return this.dorme > 0; }
  levar() { if (this.dorme) return false; this.dorme = 1; this.vy = -1; J.dormiram++; Som.fx("osso", .1); return true; }
  passo() { this.t++; this.an += .2; if (this.dorme) { this.dorme++; this.vy += .12; const p = J.mapa.piso(this.x, this.y - 2, this.y + this.vy + 1, true, true); if (p != null) { this.y = p; this.vy = 0; if (this.dorme % 60 === 30) J.zzz(this.x, this.y - 12); } else this.y += this.vy; if (this.dorme > 420) this.morto = true; return; } this.x -= 1.7 * vel_(); this.y = this.y0 + Math.sin(this.t * .055 + this.i * .6) * 26; const j = J.jog; if (!this.foi && j.escala !== true && Math.abs(j.x - this.x) < 12 + j.mw && this.y > j.y - j.alt && this.y - 14 < j.y) { this.foi = 1; j.ferir(5, this.x); } if (this.x < J.cam.x - 70) this.morto = true; }
  desenhar(c) { voaR("aladosr", this.dorme ? 11 : 8 + (Math.floor(this.an) & 1), this.x - c.x, this.y - c.y, true, null); }
}
class VultoC { // o megaraptor anda atrás das árvores, muito antes da luta
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || 1, txt: o.txt, t: -1, fundao: true, largo: true, sempre: true }); }
  passo() { if (this.t < 0) { if (J.jog.x > this.x) { this.t = 0; this.X = this.dir > 0 ? J.cam.x - 130 : J.cam.x + V.W + 130; Som.fx("megar2", .4); if (this.txt) J.aviso(this.txt); for (let i = 0; i < 4; i++) J.novo(new CorreC(J.cam.x + V.W * .7 + i * 20, J.jog.y, { k: i, dir: -1, d: i * 9 })); } return; } this.t++; this.X += this.dir * 1.5; if (this.t % 34 === 0) { Som.fx("passo", .05); J.trem(1.5); } if (this.t % 40 === 0) J.fx(14, this.X + this.dir * 108, this.y - 78, { vx: this.dir * .5, vida: 40, esc: .7 }); if (this.t > 460) this.morto = true; }
  desenhar(c) { if (this.t < 0 || V.tinta) return; const x = this.X - c.x, y = this.y - c.y - 6; spr("megar", Math.floor(this.t * .09) % 8, x, y, this.dir < 0, { esc: .84, tinta: "#2c2c48", alfa: .72 }); halo(x + this.dir * 88, y - 98, 7, "#54c8ff"); }
}
class NeblinaC { // neblina do pinhal: nuvem baixa passando na frente
  constructor(x, y, o) { Object.assign(this, { x, y, x1: o.x1 * T, k: 0, naFrente: true, largo: true, sempre: true }); }
  passo() { const m = J.mapa, a = J.jog.x > this.x && J.jog.x < this.x1 ? (m.neb == null ? .5 : m.neb) : 0; this.k = aprox(this.k, a, .012); }
  desenhar(c) { if (this.k <= 0 || V.tinta) return; const y = this.y - c.y, k = V.c; for (let i = 0; i < 15; i++) { const v = .35 + ruido1(i * 3.3) * .7, L = V.W + 260, x = ((ruido1(i * 7.7) * L - J.t * v - c.x * (.6 + ruido1(i) * .5)) % L + L) % L - 130; nuvemV([1, 5, 1, 2][i & 3], x, y - 6 - ruido1(i * 5.9) * 58 * this.k, 1.7, .5 * this.k, i & 1); } }
}

// ------------------------------------------------------------------ a ave do terror: azul como a gralha, bico de gancho e corrida de avestruz
class EspantaC { // espantalho: ela bica, o bico crava, e aí é a hora
  constructor(x, y) { Object.assign(this, { x, y, est: 0, t: 0, largo: true, longe: true, sempre: true }); } passo() { if (this.est) this.t++; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_sitio", 7, x, y + 3, false, this.est ? { giro: Math.min(1.3, this.t * .06) } : null); }
}
FERA.avet = { mw: 20, alt: 78, res: 1e9, v: 1.55, cor: 4.5, dano: 11, cab: [34, 66], corpo: 52, vida: [58, 96, 108], couro: .78, voz: "avet", voz2: "avet2", nome: P("AVE DO TERROR", "TERROR BIRD"), q: CHQ };
class AveT extends Chefao {
  constructor(x, y, o) { super(x, y, "avet", { fim: b => b.dormiuC() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], y0: y, H: x, calma: 54, semCauda: true, largo: true, sempre: true, lascas: PENAS_C, avisoCorre: P("ELA VAI DISPARAR! PULE OU SUBA NO FARDO!", "IT IS ABOUT TO SPRINT! JUMP OR CLIMB THE HAY!") }); J.mapa.fera = this; }
  get fora() { return this.vd <= 0; }
  partes() { return [[this.x, this.y, 24, 78], [this.x + this.dir * 28, this.y - (this.est === "crava" ? 0 : 38), 18, 44]]; }
  levar(t, f, d) { if (this.est === "espera") return false; if (/cansa|crava|tonta/.test(this.est)) f *= 1.4; return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && this.est !== "espera") muniCai(this); super.passo(); }
  e_espera(dx, a, v, j) { if (j.x > this.A[0] + 170 && j.x < this.A[1] && j.chao && j.est !== "morto") { this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 700) e.morto = true; this.escondido = false; this.x = this.A[1] + 60; this.dir = -1; espera_(this, "entra"); } }
  e_entra() {
    const t = this.t; J.cena = true; J.foco = { x: Math.max(this.x - 60, this.A[1] - 190), y: this.y0 - 50 }; this.y = this.y0; this.vy = 0; if (t === 6) J.aviso(P("AS GALINHAS FICARAM MUDAS...", "THE HENS WENT SILENT...")); if (t > 60 && t < 118) { this.x -= 2.4; this.an += .2; if (t % 8 === 0) Som.fx("passinho", .1); } if (t === 124) { Som.fx("avet"); J.trem(6); Ctl.vibra(160); jorra(this.x, this.y - 60, 18, 3, AZUL_C, { tam: 2, vida: 50, g: .03 }); } if (t > 184) { J.cena = false; J.foco = null; espera_(this, "anda"); J.aviso(P("AVE DO TERROR! O BICO CRAVA NO CHÃO QUANDO ELA ERRA.", "TERROR BIRD! ITS BEAK GETS STUCK IN THE GROUND WHEN IT MISSES.")); }
  }
  q_entra() { const t = this.t; return t > 60 && t < 118 ? Math.floor(this.an * 1.4) % 8 : t >= 124 && t < 170 ? 9 : 8; }
  escolhe() { return [["bica", "chuta", "bica", "cisca"], ["salta", "bica", "cisca", "bica"], ["cisca", "bica", "salta", "chuta"]][this.furia][this.seq % 4]; }
  q_anda() { const p = this.an * 1.4; return Math.abs(this.vx) > .2 ? Math.floor(p) % 8 : this.t % 40 < 20 ? 8 : 10; }
  e_morde(dx, a, v, j) { this.bis = 0; espera_(this, "bica"); }
  e_bica(dx, a, v, j) { // recolhe o pescoço, mira onde a gente está e crava o bico
    const t = this.t, K = Math.round(30 / v); if (t < K - 9) this.encara(dx, 4); this.vx = t < K - 9 && a > 70 ? this.dir * 2.2 : 0; if (this.vx) this.an += .1; this.grav(); if (t === 3) Som.fx("avet2"); if (t === K - 9) this.mira = this.x + this.dir * lim(a, 38, 66); if (t !== K) return; const x = this.mira; this.x += lim(x - this.dir * 50 - this.x, -16, 16); Som.fx("morde"); Som.fx("pedra", .3); J.trem(5); jorra(x, this.y - 3, 14, 3, TERRA_C, { tam: 3, vida: 40 }); if (Math.abs(j.x - x) < 24 && j.y > this.y - 62) { j.ferir(this.f.dano, this.x, true); espera_(this, "volta"); return; }
    const s = J.ents.find(e => e instanceof EspantaC && !e.est && Math.abs(e.x - x) < 44); if (s) { s.est = 1; Som.fx("palha"); jorra(s.x, s.y - 30, 26, 3.4, PALHA_PI, { tam: 3, vida: 60 }); J.aviso(P("ELA BICOU O ESPANTALHO E ENROSCOU! ATIRE!", "IT PECKED THE SCARECROW AND GOT TANGLED! SHOOT!")); } if (!s && this.furia && !this.bis) { this.bis = 1; espera_(this, "bica"); return; } this.bis = 0; this.fica = (s ? 190 : 104) - J.dif * 12; espera_(this, "crava");
  }
  q_bica() { return this.vx ? Math.floor(this.an * 1.4) % 8 : 10; }
  e_crava() { this.vx = 0; this.grav(); if (this.t % 16 === 0) { Som.fx("palha", .06); J.fx(14, this.x + this.dir * 40, this.y - 4, { vida: 20, esc: .6 }); } if (this.t > this.fica) { Som.fx("mola"); espera_(this, "volta"); } }
  q_crava() { return this.t < 8 ? 11 : this.dor > 0 && this.dor & 2 ? 11 : 12; }
  e_volta() { this.vx = 0; this.grav(); if (this.t > 22) espera_(this, "anda"); } q_volta() { return this.t < 12 ? 10 : 8; }
  e_corre(dx, a, v, j) { this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .3; if (this.t % 6 === 0) { J.fx(14, this.x - this.dir * 20, this.y - 2); Som.fx("passinho", .1); } if (Math.abs(dx) < 26 + j.mw && j.y > this.y - 32) j.ferir(this.f.dano, this.x, true); const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L) { if (this.furia > 1 && !this.volto) { this.volto = 1; this.dir *= -1; this.t = 0; Som.fx("avet2"); return; } this.volto = 0; espera_(this, "tonta"); this.t = 60; this.vx = -this.dir * 1.2; J.trem(8); Som.fx("quebra"); jorra(this.x + this.dir * 40, this.y - 40, 18, 3, PALHA_PI, { tam: 3, vida: 50 }); } }
  q_corre() { return Math.floor(this.an * 1.3) % 8; } q_cisca() { return this.t % 20 < 10 ? 15 : 13; } q_tonta() { return this.dor > 0 ? 16 : 17; } q_cansa() { return this.dor > 0 ? 16 : 17; }
  e_chuta(dx, a, v, j) { const t = this.t, K = Math.round(28 / v); this.vx = 0; if (t < K - 6) this.encara(dx, 6); this.grav(); if (t === 2) Som.fx("avet2"); if (t === K) { Som.fx("chute"); if ((j.x - this.x) * this.dir > 0 && a < 74 && j.y > this.y - 60) j.ferir(10, this.x, true); for (let i = 0; i < 2 + (this.furia > 1 ? 1 : 0); i++) J.novo(new TorraoC(this.x + this.dir * 46, this.y - 20, this.dir * (2 + i * 1.15), -3.6 - i * .5)); } if (t > K + 28) espera_(this, "cansa"); }
  q_chuta() { const K = Math.round(28 / vel_()); return this.t < K - 2 ? 13 : this.t < K + 12 ? 14 : 8; }
  e_salta(dx, a, v, j) { const t = this.t, K = Math.round(30 / v); if (t < K) { this.vx = 0; this.encara(dx, 5); this.grav(); if (t === 3) Som.fx("avet"); return; } if (t === K) { this.vy = -5.6; this.vx = lim(dx / 42, -4.6, 4.6); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; this.y -= 2; Som.fx("asa"); } if (t % 9 === 0) Som.fx("asa", .1); this.grav(); if (Math.abs(dx) < 26 + j.mw && j.y > this.y - 70 && j.y - j.alt < this.y) j.ferir(this.f.dano, this.x, true); if (this.chao && t > K + 5) { J.trem(6); Som.fx("passo"); for (const d of [-1, 1]) J.fx(14, this.x + d * 24, this.y - 2, { vx: d }); espera_(this, "cansa"); } }
  q_salta() { return this.t < Math.round(30 / vel_()) ? 15 : 9; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [72, 56, 46][J.dif]) espera_(this, "anda"); }
  dormiuC() { J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; J.mapa.fera = null; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new Item(this.x - this.dir * 50, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 40, J.cam.y + 10, 1, { cai: 1 })); const a = J.mapa.parceiro; if (a) a.diz(P("DORMIU! E NÃO FOI ELA QUE ARRANHOU O MEU PAIOL...", "IT IS ASLEEP! AND THAT IS NOT WHAT CLAWED UP MY BARN..."), 260); }
  desenhar(c) { if (this.est === "espera" || this.escondido) return; const x = this.x - c.x, y = this.y - c.y, o = {}; if (this.pisca & 1) o.tinta = "#ffffff"; spr("avet", this.quadro(), x, y + 3, this.dir < 0, o); if (/tonta|cansa|crava/.test(this.est) && this.vd > 0 && !V.tinta) spr("fx", 5, x + this.dir * (this.est === "crava" ? 10 : 24), y - 92 + Math.sin(this.t * .2) * 2, (J.t >> 3) & 1, { esc: .6 }); if (this.est === "bica" && this.mira != null && this.t > Math.round(30 / vel_()) - 14 && J.t & 4 && !V.tinta) txt("!", x + this.dir * 26, y - 104, "verm", 1, "c"); }
}
class TorraoC { constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true, sempre: true }); } passo() { this.t++; this.vy += .16; this.x += this.vx; this.y += this.vy; const j = J.jog; if (Math.abs(j.x - this.x) < 8 + j.mw && this.y > j.y - j.alt && this.y - 10 < j.y && j.ferir(6, this.x)) this.fim(); else if ((this.vy > 0 && J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, false, true) != null) || this.t > 160) this.fim(); } fim() { this.morto = true; Som.fx("osso", .1); jorra(this.x, this.y - 5, 9, 2.2, TERRA_C, { tam: 3, vida: 34 }); } desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y - 6); k.fillStyle = "#24100c"; k.fillRect(x - 6, y - 5, 12, 11); k.fillStyle = "#94442c"; k.fillRect(x - 5, y - 4, 10, 8); k.fillStyle = "#6c9a3c"; k.fillRect(x - 5, y - 5, 10, 3); } }

// ------------------------------------------------------------------ o megaraptor brasileiro
class PalanqueC { // tablado de caça: ele rasga, e depois de um tempo o parceiro prega de novo
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, chaoY: y + (o.h || 3) * T, pw: (o.w || 5) * T / 2, pa: 0, plataforma: true, dx: 0, dy: 0, t: 0, est: "em", largo: true, sempre: true }); }
  rasga() { if (this.est !== "em") return; this.est = "cai"; this.t = 0; this.pa = -900; Som.fx("quebra"); J.trem(8); jorra(this.x, this.y, 30, 4, LASCA_C, { tam: 4, vida: 60 }); }
  passo() { this.t++; if (this.est === "cai" && this.t > 520) { this.est = "em"; this.pa = 0; Som.fx("caixa"); jorra(this.x, this.y, 8, 1.4, GEADA, { tam: 2, vida: 30 }); } }
  desenhar(c) { const w = this.pw * 2, x = Math.round(this.x - c.x - this.pw), y = Math.round(this.y - c.y); if (this.est === "em") return tabuasC(x, y, w, this.chaoY - this.y, 1); const k = V.c; for (const d of [6, w - 11]) { k.fillStyle = "#2c1c10"; k.fillRect(x + d, y + 22, 6, this.chaoY - this.y - 20); k.fillStyle = "#6c4a2c"; k.fillRect(x + d + 1, y + 22, 3, this.chaoY - this.y - 20); } if (this.t > 440 && J.t & 4) { k.fillStyle = xadrez(8, "#b48c58"); k.fillRect(x, y, w, 7); } }
}
class AraucC { // araucária da arena: cai com as garras dele presas no tronco
  constructor(x, y) { Object.assign(this, { x, y, est: 0, t: 0, g: 0, dir: 1, longe: true, largo: true, sempre: true }); }
  cai(d) { this.est = 1; this.t = 0; this.dir = d; }
  passo() { this.t++; if (this.est === 1) { if (this.t > 34) { this.vg = (this.vg || .004) * 1.13; this.g = Math.min(1.5, this.g + this.vg); if (this.g >= 1.5) { this.est = 2; this.t = 0; J.trem(18); Ctl.vibra(300); Som.fx("estrondo"); Som.fx("quebra"); for (let i = 0; i < 26; i++) J.fx(14, this.x + this.dir * i * 7, this.y - 3, { vy: -sorte(0, 1.4), vx: sorte(-1, 1), vida: 40 }); jorra(this.x + this.dir * 170, this.y - 20, 30, 4, FOLHAS, { tam: 3, vida: 60 }); const j = J.jog, d = (j.x - this.x) * this.dir; if (d > 26 && d < 196 && j.y > this.y - 40) j.ferir(15, this.x, true); } } } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c, f = window.ARTE.spr.obj_sitio2[0], im = IMT("obj_sitio2"); if (this.est === 1 && this.t < 62 && !V.tinta && J.t & 4) { k.fillStyle = xadrez(9, "#ff5a34"); const a = this.dir > 0 ? x + 26 : x - 196; k.fillRect(Math.round(a), Math.round(y - 3), 170, 5); txt("!", x + this.dir * 110, y - 26, "verm", 2, "c"); } if (this.est === 2) { spr("obj_sitio2", 2, x, y + 4); k.save(); k.translate(Math.round(x + this.dir * 14), Math.round(y - 12)); k.scale(this.dir, 1); k.rotate(1.5); k.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -f[5], f[2], f[3]); k.restore(); return; } k.save(); k.translate(Math.round(x + (this.est === 1 && this.t < 34 ? (this.t & 2 ? 1 : -1) : 0)), Math.round(y + 4)); k.rotate(this.g * this.dir); k.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -f[5], f[2], f[3]); k.restore(); }
}
class AtaqueG { // as galinhas da fila sobem na cabeça dele
  constructor(b) { Object.assign(this, { b, t: 0, x: b.x, y: b.y, n: Math.min(7, SIT.salvas.size), sempre: true, naFrente: true, largo: true }); Som.fx("galinha"); J.aviso(P("AS GALINHAS ATACARAM! NINGUÉM ESPERAVA POR ISSO.", "THE HENS ATTACKED! NOBODY SAW THAT COMING.")); }
  passo() { const b = this.b; this.t++; this.x = b.x + b.dir * 92; this.y = b.y - 100; if (this.t % 20 === 0) Som.fx("galinha", .3); if (this.t % 4 === 0) J.fx(0, this.x + sorte(-24, 24), this.y + sorte(-16, 16), { cor: escolha(PENAS_C), tam: 2, vx: sorte(-1, 1), vy: -.6, g: .03, vida: 50 }); if (!/preso/.test(b.est) || b.vd <= 0) this.morto = true; }
  desenhar(c) { for (let i = 0; i < this.n; i++) { const a = this.t * .13 + i * 6.28 / this.n; spr("galinha", racaQ(i, "corre", this.t + i * 5), this.x - c.x + Math.cos(a) * 26, this.y - c.y + 10 + Math.sin(a * 1.7) * 13, Math.cos(a) < 0); } }
}
FERA.megar = { mw: 34, alt: 92, res: 1e9, v: 1.35, cor: 4, dano: 13, cab: [104, 112], corpo: 132, vida: [72, 112, 126], couro: .78, voz: "megar", voz2: "megar2", nome: P("MEGARAPTOR BRASILEIRO", "BRAZILIAN MEGARAPTOR"), q: CHQ };
class MegaR extends Chefao {
  constructor(x, y) { super(x, y, "megar", { caiu: P("O MEGARAPTOR DORMIU! O SÍTIO ESTÁ A SALVO.", "THE MEGARAPTOR IS ASLEEP! THE FARM IS SAFE.") }); Object.assign(this, { largo: true, sempre: true, a: 1, calma: 70, lascas: LASCA_C, G: "alta", trepa: 0, avisoCorre: P("ELE VAI INVESTIR! SUBA NO TABLADO OU PULE!", "IT IS GOING TO CHARGE! CLIMB THE PLATFORM OR JUMP!") }); }
  get sumido() { return this.est === "some" && this.t > 30; }
  acorda() { J.mapa.fera = this; J.mapa.neb = 1; this.escondido = false; this.x = J.trava[1] - 110; this.dir = -1; this.a = 0; espera_(this, "entra"); }
  partes() { return this.sumido || /espera|entra/.test(this.est) ? [] : [[this.x, this.y, 40, 92], [this.x + this.dir * 88, this.y - (this.est === "cansa" || this.est === "tonta" ? 40 : 66), 34, 50], [this.x - this.dir * 78, this.y - 46, 42, 34]]; }
  levar(t, f, d) { if (this.sumido || /espera|entra/.test(this.est)) return false; if (/cansa|preso|tonta/.test(this.est)) f *= this.est === "preso" ? 1.55 : 1.35; return super.levar(t, f, d); }
  aoRugir() { const [A, B] = J.trava, x = lim(J.jog.x + (J.jog.x > (A + B) / 2 ? -80 : 80), A + 40, B - 40); J.novo(new Item(x, J.cam.y + 10, 7, { cai: 1 })); J.novo(new Item(lim(x + 34, A + 30, B - 30), J.cam.y + 4, 1, { cai: 1 })); J.mapa.neb = this.furia > 1 ? .25 : .55; this.a = 1; }
  passo() { if (this.vd > 0 && !/espera|entra/.test(this.est)) { muniCai(this); const j = J.jog; this.trepa = j.y < this.y - 30 && j.chao ? this.trepa + 1 : 0; if (this.est !== "some") this.a = aprox(this.a, 1, .06); } else if (this.vd <= 0) { this.a = 1; J.mapa.neb = 0; J.mapa.fera = null; } super.passo(); }
  e_entra() {
    const t = this.t; J.cena = true; J.foco = { x: this.x - 70, y: this.y - 64 }; this.vx = 0; this.grav(); this.dir = -1; if (t === 8) J.aviso(P("SILÊNCIO TOTAL. NEM GALINHA, NEM GRALHA...", "TOTAL SILENCE. NO HENS, NO JAYS...")); if (t === 50 || t === 86) { Som.fx("caixa"); Som.fx("palha"); jorra(this.x - 110, this.y - 60, 8, 2, LASCA_C, { tam: 2, vida: 40 }); } if (t % 34 === 20 && t < 150) { J.fx(14, this.x - 112, this.y - 88, { vx: -.7, vida: 46 }); Som.fx("megar2", .5); }
    if (t > 130) this.a = Math.min(1, (t - 130) / 50); if (t === 176) { Som.fx("megar"); J.trem(14); Ctl.vibra(280); J.mapa.neb = .55; } if (t > 250) { J.cena = false; J.foco = null; espera_(this, "anda"); const p = J.mapa.parceiro; if (p) p.diz(P("ESSE NÃO TEM NA MINHA COLEÇÃO!", "I DO NOT HAVE THAT ONE IN MY COLLECTION!"), 170); }
  }
  q_entra() { return this.t > 172 && this.t < 236 ? 9 : 22; }
  escolhe() { if (this.furia > 1 && this.seq % 2 && J.ents.some(e => e instanceof AraucC && !e.est)) return "arauc"; return [["garrada", "some", "garrada", "cisca"], ["garrada", "some", "cisca", "garrada", "some"], ["garrada", "crava", "cisca", "some", "crava"]][this.furia][this.seq % (this.furia ? 5 : 4)]; }
  e_anda(dx, a, v, j) { if (this.furia && this.trepa > 50 && this.t > 20) { const p = J.ents.find(e => e instanceof PalanqueC && e.est === "em" && Math.abs(e.x - j.x) < e.pw + 12); if (p) { this.alvo = p; espera_(this, "rasga"); return; } } super.e_anda(dx, a, v, j); }
  q_morde() { return this.t < 24 ? 8 : this.t < 34 ? 11 : 12; }
  e_rasga(dx, a, v, j) { // tira a gente de cima do tablado
    const p = this.alvo, d = p.x - this.x; if (this.k0 == null) { if (this.t === 1 && !this.disseR) { this.disseR = 1; J.aviso(P("ELE VAI RASGAR AS TÁBUAS! DESÇA!", "IT IS GOING TO RIP THE BOARDS! GET DOWN!")); } this.dir = Math.sign(d) || this.dir; if (Math.abs(d) > 96 && this.t < 200) { this.vx = this.dir * 2.3 * v; this.an += .16; this.grav(); return; } this.k0 = this.t; Som.fx("megar2"); } const t = this.t - this.k0; this.vx = 0; this.grav(); if (t === Math.round(34 / v)) { Som.fx("lanca"); p.rasga(); if (Math.abs(j.x - p.x) < p.pw + 10 && j.y < this.y - 24) j.ferir(8, this.x); } if (t > 64) { this.k0 = null; this.trepa = 0; espera_(this, "cansa"); }
  }
  q_rasga() { if (this.k0 == null) return Math.floor(this.an * 1.4) % 8; return this.t - this.k0 < Math.round(34 / vel_()) ? 10 : 13; }
  get kG() { return Math.round((this.furia > 1 ? 36 : 42) / vel_()); }
  e_garrada(dx, a, v, j) { // uma alta (abaixe) e uma baixa (pule), em ordem trocada
    const k = this.kG, n = Math.floor((this.t - 1) / k), f = (this.t - 1) % k, N = this.furia ? 3 : 2; if (n >= N) return espera_(this, "cansa"); if (f === 0) { this.G = (n + this.seq) % 2 ? "baixa" : "alta"; if (n === 0 || Math.sign(dx) === this.dir || a > 60) this.dir = Math.sign(dx) || this.dir; Som.fx("megar2", .2); if (!this["v_" + this.G]) { this["v_" + this.G] = 1; J.aviso(this.G === "alta" ? P("GARRA ALTA! ABAIXE!", "HIGH CLAW! DUCK!") : P("GARRA BAIXA! PULE!", "LOW CLAW! JUMP!")); } }
    const K = Math.round(k * .72); this.vx = f < K && a > 112 ? this.dir * 2 * v : f >= K && f < K + 6 ? this.dir * 3 : 0; if (this.vx) this.an += .12; this.grav(); if (f === K) { Som.fx("lanca"); J.trem(3); if ((j.x - this.x) * this.dir > -10 && a < 142) { if (this.G === "alta" ? j.y - j.alt < this.y - 34 && j.y > this.y - 100 : j.y > this.y - 16) j.ferir(this.f.dano, this.x, true); if (this.G === "baixa") for (let i = 0; i < 6; i++) J.fx(14, this.x + this.dir * (70 + i * 13), this.y - 3, { vx: this.dir }); } }
  }
  q_garrada() { const k = this.kG, f = (this.t - 1) % k, K = Math.round(k * .72); return f < K - 2 ? (this.G === "alta" ? 10 : 22) : this.G === "alta" ? 13 : 14; }
  e_some(dx, a, v, j) { // recua para dentro da neblina; a respiração e os olhos contam onde ele está
    const t = this.t, K = 60 + Math.round(66 / v), [A, B] = J.trava; this.vx = 0; this.grav(); if (t === 1) { Som.fx("megar2"); J.mapa.neb = 1; this.nl = this.nl === 1 ? -1 : 1; if (!this.disseS) { this.disseS = 1; J.aviso(P("ELE SUMIU NA NEBLINA! PROCURE OS OLHOS AZUIS.", "IT VANISHED INTO THE MIST! LOOK FOR THE BLUE EYES.")); } } if (t <= 30) { this.a = 1 - t / 30; return; } if (t === 34) { let X = j.x + this.nl * 190; if (X > B - 60 || X < A + 60) X = j.x - this.nl * 190; this.x = lim(X, A + 50, B - 50); } if (t < K) this.dir = Math.sign(dx) || 1; if (t > 40 && t % 22 === 0) { J.fx(14, this.x + this.dir * 112, this.y - 84, { vx: this.dir * .6, vida: 34 }); Som.fx("palha", .05); } if (t === K - 26) { Som.fx("megar"); } this.a = t > K - 26 ? Math.min(1, (t - K + 26) / 20) : 0; if (t >= K) { J.mapa.neb = this.furia > 1 ? .25 : .55; espera_(this, "bote"); this.t = 14; }
  }
  q_some() { return 22; }
  e_bote(dx, a, v, j) { const t = this.t, K = 26; if (t < K) { this.vx = 0; this.dir = Math.sign(dx) || this.dir; this.grav(); return; } if (t === K) { this.vy = -5.5; this.vx = lim((dx - this.dir * 60) / 40, -5.4, 5.4); this.chao = false; this.y -= 2; Som.fx("lanca"); } this.grav(); if ((j.x - this.x) * this.dir > -30 && (j.x - this.x) * this.dir < 112 && j.y > this.y - 78 && j.y - j.alt < this.y) j.ferir(this.f.dano, this.x, true); if (this.chao && t > K + 5) { J.trem(10); Som.fx("passo"); for (const d of [-1, 1]) for (let i = 0; i < 3; i++) J.fx(14, this.x + d * (20 + i * 16), this.y - 2, { vx: d }); if (this.crv) { this.crv = 0; this.fica = 120 - J.dif * 14; J.aviso(P("AS GARRAS CRAVARAM NO CHÃO! ATIRE!", "ITS CLAWS ARE STUCK IN THE GROUND! SHOOT!")); espera_(this, "preso"); } else espera_(this, "cansa"); } }
  q_bote() { return this.t < 26 ? 22 : 21; }
  e_crava() { this.crv = 1; if (this.t === 1) Som.fx("megar"); this.vx = 0; this.grav(); if (this.t > 16) espera_(this, "bote"); } q_crava() { return 22; }
  e_arauc(dx, a, v, j) { // crava as garras na araucária, ela cai para o lado da gente, e ele fica preso
    if (this.t === 1) { this.alvo = J.ents.filter(e => e instanceof AraucC && !e.est).sort((p, q) => Math.abs(p.x - this.x) - Math.abs(q.x - this.x))[0]; this.k0 = null; if (!this.alvo) return espera_(this, "crava"); if (!this.disseA) { this.disseA = 1; J.aviso(P("ELE VAI DERRUBAR A ARAUCÁRIA! SAIA DE BAIXO!", "IT IS GOING TO BRING DOWN THE PINE! GET OUT OF THE WAY!")); } } const p = this.alvo, L = this.lA || (this.lA = this.x < p.x ? -1 : 1), X = p.x + L * 112, d = X - this.x;
    if (this.k0 == null) { if (Math.abs(d) > 6 && this.t < 260) { this.dir = Math.sign(d); this.vx = this.dir * Math.min(2.6 * v, Math.abs(d)); this.an += .17; this.grav(); if (this.t % 16 === 0) Som.fx("passo", .1); return; } this.k0 = this.t; this.x = X; this.dir = -L; Som.fx("megar"); Som.fx("quebra"); J.trem(6); jorra(p.x, this.y - 74, 14, 3, LASCA_C, { tam: 3, vida: 44 }); p.cai(Math.sign(j.x - p.x) || this.dir); }
    this.vx = 0; this.grav(); if (p.est === 2) { this.k0 = null; this.lA = 0; this.fica = 168 - J.dif * 16; espera_(this, "preso"); }
  }
  q_arauc() { return this.k0 == null ? Math.floor(this.an * 1.4) % 8 : 20; }
  e_preso() { this.vx = 0; this.grav(); if (this.t === 16 && SIT.salvas.size > 2) { J.novo(new AtaqueG(this)); this.fica += 40; } if (this.t % 18 === 0) { J.trem(2); Som.fx("caixa", .1); jorra(this.x + this.dir * 84, this.y - 30, 4, 1.8, LASCA_C, { tam: 2, vida: 30 }); } if (this.t > this.fica) { Som.fx("mola"); Som.fx("megar2"); espera_(this, "cansa"); this.t = 30; } }
  q_preso() { return this.dor > 0 ? 16 : this.t % 36 < 18 ? 23 : 20; }
  bateu() { } e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [84, 66, 54][J.dif]) espera_(this, "anda"); } q_cansa() { return this.dor > 0 ? 16 : this.t < 12 ? 12 : 17; }
  e_corre(dx, a, v, j) { this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 8 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(3); Som.fx("passo", .1); } const d = (j.x - this.x) * this.dir; if (d > -40 && d < 116 && j.y > this.y - 38) j.ferir(this.f.dano, this.x, true); const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L) { espera_(this, "tonta"); this.t = 20; this.vx = -this.dir * 1.5; J.trem(12); Som.fx("pedra"); Som.fx("quebra"); jorra(this.x + this.dir * (L - 8), this.y - 60, 20, 3, LASCA_C, { tam: 3, vida: 50 }); } }
  desenhar(c) {
    if (this.est === "espera" || this.escondido) return; const x = this.x - c.x, y = this.y - c.y, o = {}; if (this.pisca & 1) o.tinta = "#ffffff"; if (this.a < 1) o.alfa = Math.max(.04, this.a); if (V.tinta && this.a < .5) return; spr("megar", this.quadro(), x, y + 4, this.dir < 0, o); if (V.tinta) return;
    if (this.a < .9 && (this.est !== "some" || this.t > 40)) { const X = x + this.dir * 86, Y = y - 58, forte = this.est === "some" && this.t > 34 + 66; halo(X, Y, forte ? 16 : 9, "#54c8ff"); V.c.fillStyle = J.t & 4 && forte ? "#ffffff" : "#54c8ff"; V.c.fillRect(Math.round(X - 3), Math.round(Y - 2), 3, 3); V.c.fillRect(Math.round(X + 3), Math.round(Y - 2), 3, 3); }
    if (this.est === "garrada") { const k = this.kG, f = (this.t - 1) % k; if (f < k * .72 && J.t & 6) setaC(x + this.dir * 84, y - 128, this.G === "alta"); } if (/tonta|cansa|preso/.test(this.est) && this.vd > 0) spr("fx", 5, x + this.dir * 84, y - 112 + Math.sin(this.t * .2) * 2, (J.t >> 3) & 1, { esc: .8 }); if (this.vd <= 0 && this.t > 60) spr("galinha", 0, x + this.dir * 116, y - 26, this.dir > 0);
  }
}
function setaC(x, y, baixo) { const k = V.c; for (const [cor, b] of [["#000000", 2], ["#ff3434", 0]]) { k.fillStyle = cor; for (let i = 0; i < 8; i++) { const w = (baixo ? 8 - i : i + 1) * 2 + b; k.fillRect(Math.round(x - w), Math.round(y + i * 2 - b), w * 2, 2 + b * 2); } } k.fillStyle = "#ffee74"; k.fillRect(Math.round(x - 2), Math.round(y + 5), 4, 5); }

Object.assign(CRIAR, {
  quedac: e => { const q = new QuedaC(e.X, e.Y, { novo: !J.ponto && !(J.jog && J.jog.x > e.X + 60) }); return q; }, galc: e => new GalC(e.X, e.Y, e), alarmec: e => jaPassou(e, () => new AlarmeC(e.X, e.Y, e)) || new Nada_(), perdidac: e => { SIT.total = Math.max(SIT.total, e.id + 1); return SIT.salvas.has(e.id) ? new Nada_() : new PerdidaC(e.X, e.Y, e); }, parceiroc: e => new ParceiroC(e.X, e.Y), porteirac: e => new PorteiraC(e.X, e.Y),
  troncoc: e => new TroncoC(e.X, e.Y), tabuac: e => new TabuaC(e.X, e.Y, e), milhoc: e => new MilhoC(e.X, e.Y, e), geloc: e => new GeloC(e.X, e.Y, e), pinhac: e => new PinhaC(e.X, e.Y), tratorc: e => new TratorC(e.X, e.Y, e), gralhac: e => new GralhaC(e.X, e.Y, e), caiuc: e => jaPassou(e, () => new CaiuC(e.X, e.Y, e)) || new Nada_(), vultoc: e => jaPassou(e, () => new VultoC(e.X, e.Y, e)) || new Nada_(), neblinac: e => new NeblinaC(e.X, e.Y, e),
  espantac: e => new EspantaC(e.X, e.Y), avetc: e => jaPassou(e, () => new AveT(e.X, e.Y, e)) || new Nada_(), palanquec: e => new PalanqueC(e.X, e.Y, e), araucc: e => new AraucC(e.X, e.Y)
});
{ // contador das galinhas no canto da tela
  const hud = J.hud; J.hud = function () { hud.call(this); if (!this.mapa.galinhas || this.fimT) return; const x = V.W - (window.CELULAR ? 66 : 44); spr("galinha", 0, x, 26); txt(SIT.salvas.size + "/" + SIT.total, x + 12, 16, SIT.salvas.size >= SIT.total ? "verde" : "ouro"); };
}

Object.assign(CONSTRUIR, {
  sitio() {
    PorteiraC.disse = GeloC.disse = 0; if (!J.ponto) SIT.salvas = new Set(); SIT.total = 0; const W = 434, H = 60, Q = 40, R = 36, L = [350, 402], C = [206, 250], m = new Mapa(W, H, "sitio"); m.ini = [30, Q]; m.fim = [420, Q]; m.cor = AGUA_NEGRA; m.cacos = MADEIRA; m.quebra = "vila"; m.semPeixe = true; m.galinhas = 1; m.neb = .5;
    const dy = Q * T; m.trechos = [{ x0: 0, x1: 120, terra: "sitio", cen: "sitioc", dy }, { x0: 120, x1: 262, terra: "sitio", cen: "milhoc", p0: 84, p1: 240, dy }, { x0: 262, x1: W, terra: "sitio", cen: "pinhalc", dy }];
    m.metas = [[46, Q], [62, Q], [80, Q], [98, Q], [114, Q], [130, Q], [150, R], [172, R], [186, Q], [204, Q], [254, Q], [270, Q], [288, Q], [306, R], [326, R], [342, Q], [420, Q, "arena"]];
    m.terreno([[0, Q], [100, Q]]).terreno([[108, Q], [136, Q], [144, R], [176, R], [184, Q], [272, Q]]).terreno([[280, Q], [294, Q], [302, R], [330, R], [338, Q], [W, Q]]); m.agua(100, 108, Q + 1).agua(272, 280, Q + 1);
    const de = f => (n, x, y, q) => m.obj(n, x, y == null ? Q + .15 : y, Object.assign({ f }, q)), s1 = de("sitio"), s2 = de("sitio2"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y == null ? Q : y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, diga = (x, a, b, r) => e("aviso", x, Q, { raio: r || 40, txt: P(a, b) }), gal = (...l) => { for (const [x, k, y] of l) e("galc", x, y == null ? Q : y, { k }); };
    const fardo = (x, y) => { s1(5, x, (y || Q) + .9); nada(x, (y || Q) - 3, 3); }, lenha = (x, y) => { s1(4, x, (y || Q) + .3); nada(x, (y || Q) - 2, 3); }, toco = (x, y) => { s2(2, x, (y || Q) + .5); nada(x, (y || Q) - 2, 2); }, tora = (x, y) => { s2(1, x, (y || Q) + .2); nada(x, (y || Q) - 3 + 0, 10); }, carroca = (x, y) => { s2(7, x, (y || Q) + .7); nada(x + 1, (y || Q) - 2, 4); }, tab = (x, y, w, h, neve) => { e("tabuac", x, y, { w, h, neve }); m.plat(x, y, w, "nada"); }, arv = (x, y, v) => s2(0, x, (y || Q) + .3, v ? { vira: 1 } : {}), pinha = (x, y) => e("pinhac", x, (y || Q) - 9.6);
    e("parceiroc", 47, Q);

    // 1. a queda e o terreiro, de manhã, com geada
    e("milhoc", 3, Q, { n: 7 }); e("quedac", 17, Q); s1(3, 26, Q + .2); e("milhoc", 1, Q + .3, { n: 3, frente: 1 }); it([[33, Q, 0], [35, Q, 16]]); gal([37, 0], [39, 1], [40.4, 2], [42, 0]);
    lenha(44); lenha(46); it([[44.5, Q - 2, 11]]); e("geloc", 50, Q, { w: 8 }); s1(0, 66, Q + .3); s2(3, 56.4, Q + .2); s2(4, 74, Q + .3); nada(74, Q - 2, 3); e("perdidac", 74, Q - 2, { id: 0 }); gal([60, 1], [62, 4], [64.6, 0], [69, 3], [71, 2]); e("compye", 78.6, Q, { come: 1 }); e("compye", 80, Q, { come: 1 }); it([[78, Q, 17]]);
    e("porteirac", 85, Q); carroca(91); it([[91.4, Q - 2, 1]]); e("alarmec", 88, Q); e("vesp", 99, Q, { dir: -1 }); s2(1, 104, Q + 1.7); m.plat(100, Q - 1, 9, "nada"); it([[104, Q - 1, 0]]); e("micrap", 105, Q - 7); e("geloc", 109, Q, { w: 7 }); e("perdidac", 113, Q, { id: 1 }); e("posto", 118, Q); e("troncoc", 120, Q + 1);

    // 2. a roça de milho, de trator
    diga(123, "O MILHARAL! SE TIVER ALGUMA COISA AÍ DENTRO, O TRATOR ACHA.", "THE CORNFIELD! IF SOMETHING IS IN THERE, THE TRACTOR WILL FIND IT."); it([[121.6, Q, 7], [123, Q, 0]]); s1(7, 126, Q + .2); e("milhoc", 128, Q, { n: 4 }); e("vesp", 134, Q, { dir: -1 }); e("milhoc", 145, R, { n: 11 }); e("milhoc", 146, R + .35, { n: 6, frente: 1 }); e("tratorc", 143.4, R, { x1: 173 });
    e("compye", 151, R, { come: 1 }); e("vesp", 156, R, { dir: -1 }); e("compye", 162, R, { come: 1 }); e("vesp", 167, R, { dir: -1 }); it([[150, R, 0], [158, R - 4, 11], [164, R - 4, 17]]); e("perdidac", 160, R, { id: 2 }); e("caiuc", 152, R, { n: 4 }); e("tapej", 170, R - 7, { cor: "tapeja" });
    s1(1, 189, Q + .2); fardo(181.4, Q); it([[186, Q, 1]]); tab(186, Q - 3, 6, 3); tab(193, Q - 6, 5, 6); m.escada(192, Q - 6, Q); e("perdidac", 195, Q - 6, { id: 3 }); it([[188.6, Q - 3, 17], [197, Q - 6, 11]]); gal([190, 0], [198, 1], [200, 3]); e("alarmec", 196, Q, { txt: P("TODAS CORRERAM PARA O MESMO LADO. ISSO NÃO É BOM.", "THEY ALL RAN THE SAME WAY. THAT IS NOT GOOD.") }); e("posto", 203, Q); it([[201, Q, 7], [204.6, Q, 0]]);

    // 3. a ave do terror
    e("avetc", 240, Q, { x0: C[0], x1: C[1] }); e("espantac", 219, Q); e("espantac", 238, Q); fardo(213.5); fardo(228.5); fardo(244); e("milhoc", 207, Q, { n: 1 }); e("milhoc", 247, Q, { n: 1 });
    it([[254, Q, 0], [256, Q, 16]]); gal([257, 0], [259, 2]); e("posto", 260, Q); e("troncoc", 262, Q + 1);

    // 4. o pinhal: a neblina e a coisa que arranha o tronco
    e("neblinac", 258, Q, { x1: W }); const pin = (x, y, v) => { arv(x, y, v); pinha(x + (v ? -2.4 : 2.4), y); }; diga(265, "O PINHAL. OLHA ESSAS MARCAS DE GARRA, NA ALTURA DE UM TELHADO...", "THE PINE FOREST. LOOK AT THOSE CLAW MARKS, AS HIGH AS A ROOF..."); pin(268); e("gralhac", 266, Q - 5); e("vultoc", 270, Q, { dir: 1, txt: P("NÃO SE MEXE. ELE ESTÁ PASSANDO ATRÁS DAS ÁRVORES.", "DO NOT MOVE. IT IS WALKING BEHIND THE TREES.") });
    s2(1, 276, Q + 1.7); m.plat(272, Q - 1, 9, "nada"); it([[276, Q - 1, 11]]); pin(284, Q, 1); e("micrap", 286, Q - 6); toco(289); e("perdidac", 289, Q - 2, { id: 4 }); e("vesp", 296, Q, { dir: -1 }); it([[292, Q, 0]]); pin(304, R); e("caiuc", 300, R, { n: 5 }); tab(308, R - 3, 5, 3, 1); tab(314, R - 6, 6, 6, 1); m.escada(313, R - 6, R); e("perdidac", 317, R - 6, { id: 5 }); it([[310, R - 3, 1], [315, R - 6, 17]]); e("compye", 309, R, { come: 1 }); e("compye", 311, R, { come: 1 }); e("gralhac", 319, R - 6); pin(322, R, 1); e("vesp", 325, R, { dir: -1 }); e("vesp", 329, R, { dir: -1 }); e("vultoc", 318, R, { dir: -1 });
    tora(341); it([[341, Q - 3, 11]]); e("perdidac", 344.4, Q - 3, { id: 6 }); e("alarmec", 338, Q, { txt: P("ATÉ AS GALINHAS CORAJOSAS FORAM EMBORA.", "EVEN THE BRAVE HENS ARE LEAVING.") }); e("posto", 347.6, Q); it([[346, Q, 7], [348.8, Q, 1], [336, Q, 0]]);

    // 5. o megaraptor e o caminho de casa
    e("arena", L[0], Q, { x0: L[0], x1: L[1], aberta: 1, musica: "chefemega", dentro: 176, chefe: (x, y) => new MegaR(x, y) }); e("araucc", 362, Q); e("araucc", 390, Q); e("palanquec", 370, Q - 3, { w: 5, h: 3 }); e("palanquec", 382, Q - 3, { w: 5, h: 3 }); arv(354, Q); arv(399, Q, 1); toco(357.4);
    s1(0, 420, Q + .3); lenha(409); s2(4, 428, Q + .3); gal([412, 0], [414, 1], [425, 2], [427, 3]); e("saida", 419, Q, { trava: 1, invis: 1 }); return m;
  }
});
