// Jurassic Finds 2, fase 4: o submarino do igapó. Em terra (mapa "sub"): trilha > jaulas > oficina com o casco em obra > filhote de Alossauro > cais.
// Debaixo d'água (mapa "igapo"): mata alagada > piranhas e mergulhadores > fundo escuro > a caçada > o boto gigante > a vila
"use strict";
const AGUA_CHA = ["#2a1a0c", "#a8702c", "#ffe8b0"], CHAPA = ["#8aa4b8", "#4a6478", "#ceeeff", "#28384c"], LAMA_S = ["#8a6234", "#5c3c1c", "#c89858", "#3a2814"], RAIZ = ["#5c4a28", "#8a7a3c", "#3a4a1c", "#a8b454"];

Object.assign(CENARIOS, {
  estaleiro: { chao: 44, l: [["pano", "pano_estaleiro", { y: -26, vy: .1 }], ["solta", "estaleirom", { v: .45, base: 157, vy: .6, vao: [50, 150] }]] },
  igarape: { chao: 44, l: [["pano", "pano_igarape", { y: -26, vy: .1 }]] }
});
PECAS.estaleirom = ["meio2_estaleiro", [[1, 0, 73, 117]], [[280, 12, 86, 105]], [[138, 21, 55, 96]], [[193, 25, 86, 92]], [[79, 61, 58, 56]], [[366, 29, 51, 88]]];
Object.assign(PLAT_Q, { estaleiro: 0, doca: 0, igapo: 2, igapo2: 4 }); Object.assign(SOBRA, { estaleiro: 3, doca: 3, igapo: 3, igapo2: 3 });
ESCURAS.igapo = 1;

// desenha pelo meio do corpo e gira em volta dele (bichos e coisas que nadam)
function sprM(n, q, x, y, vira, o) {
  const A = window.ARTE.spr[n], f = A && A[q]; if (!f) return; const cor = V.tinta || (o && o.tinta), im = cor ? tinta(n, cor) : o && o.agua ? submersa(n, o.agua) : IMT(n), R = Math.max(f[2], f[3]); if (!im || x < -R || x > V.W + R || y < -R || y > V.H + R) return;
  const c = V.c, s = (o && o.esc) || 1; c.save(); if (o && o.alfa != null) c.globalAlpha = o.alfa; c.translate(Math.round(x), Math.round(y)); c.scale((vira ? -1 : 1) * s, s); if (o && o.giro) c.rotate(o.giro); c.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -f[5], f[2], f[3]); c.restore();
}
const branco_ = e => e.pisca > 0 && e.pisca & 1 ? { tinta: "#ffffff" } : {};

// ------------------------------------------------------------------ contrabandistas novos: a soldadora e o mecânico
Object.assign(CAPA, { 9: { arma: 42, fim: 40, espera: 66, ve: 200 }, 10: { arma: 36, fim: 74, espera: 56, ve: 190 } });
class FaguS { // fagulha da solda que corre pelo chão: pule
  constructor(x, y, d) { Object.assign(this, { x, y, d, t: 0, proj: true }); }
  passo() { this.t++; const m = J.mapa, v = 2.5 * DIFI[J.dif].vel; this.x += this.d * v; const p = m.piso(this.x, this.y - 14, this.y + 18, true, true); if (p == null || m.cheio(this.x, this.y - 10) || this.t > 96) { this.morto = true; jorra(this.x, this.y - 4, 6, 1.6, FAGULHA, { tam: 1, vida: 18 }); return; } this.y = p; if (this.t % 2 === 0) J.fx(0, this.x - this.d * 4, this.y - 3, { cor: escolha(FAGULHA), tam: 2, vx: -this.d * sorte(.2, 1.4), vy: sorte(-2.2, -.4), g: .16, vida: 16 }); if (acertou(this, 7, 9) && J.jog.ferir(8, this.x - this.d * 10)) this.morto = true; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y - 4; if (V.tinta) return; halo(x, y, 13, "#ffce34"); V.c.fillStyle = "#ffffff"; V.c.fillRect(Math.round(x) - 3, Math.round(y) - 2, 6, 5); V.c.fillStyle = this.t & 2 ? "#74ceff" : "#ffee74"; V.c.fillRect(Math.round(x) - 1 + this.d * 3, Math.round(y) - 4, 3, 3); }
}
class ChaveV { // a chave inglesa vai e volta para a mão do dono
  constructor(d) { Object.assign(this, { d, dir: d.dir, x: d.x + d.dir * 18, y: d.y - 37, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; const v = DIFI[J.dif].vel, k = Math.cos(Math.min(this.t, 78 / v) / (78 / v) * Math.PI); this.x += this.dir * 5.4 * v * k; this.y += (this.t < 40 / v ? .34 : -.34); if (this.t % 9 === 1) Som.fx("tapa", .1); if (acertou(this, 7, 6)) J.jog.ferir(9, this.x - this.dir * 10); if (this.t > 24 && Math.abs(this.x - this.d.x) < 12 || this.t > 100) this.morto = true; }
  desenhar(c) { sprM("trecoss", 0, this.x - c.x, this.y - c.y, false, { giro: this.t * .42 * this.dir }); }
}
{
  const antes = Capan.prototype.solta, corpo = Capan.prototype.corpo;
  Capan.prototype.solta = function (dx, a, j) { if (this.k === 9) { Som.fx("choque", .4); jorra(this.x + this.dir * 24, this.y - 8, 12, 2.4, FAGULHA, { tam: 2, vida: 26 }); J.novo(new FaguS(this.x + this.dir * 26, this.y, this.dir)); } else if (this.k === 10) { Som.fx("lanca"); J.novo(new ChaveV(this)); } else antes.call(this, dx, a, j); };
  Capan.prototype.corpo = function (c) { if (this.k === 10 && this.est === "mira" && !this.caido && !(this.dorme > 0) && !(this.tonto > 0) && this.t >= Math.round(this.K.arma / DIFI[J.dif].vel)) return this.ponto(this.n, 10, c); corpo.call(this, c); if (this.k === 9 && this.est === "mira" && !this.fora && !V.tinta && this.t < this.K.arma && this.t & 2) halo(this.x - c.x + this.dir * 25, this.y - c.y - 10, 14, "#ceeeff"); };
}

// ------------------------------------------------------------------ oficina: motor balançando na corrente e o casco em obra, que vira passarela
class MotorS {
  constructor(x, y, o) { Object.assign(this, { x, y, px: x, py: y, L: o.l || 96, amp: o.amp || .62, fase: o.fase || 0, t: 0, largo: true }); }
  passo() { this.t++; const a = Math.sin(this.t * .034 * DIFI[J.dif].vel + this.fase) * this.amp; this.a = a; this.x = this.px + Math.sin(a) * this.L; this.y = this.py + Math.cos(a) * this.L; const j = J.jog; if (Math.abs(j.x - this.x) < 14 + j.mw && j.y > this.y - 14 && j.y - j.alt < this.y + 17 && j.ferir(9, this.x, true)) Som.fx("lataria"); if (this.t % 92 === 1 && Math.abs(j.x - this.px) < 200) Som.fx("corrente", .3); }
  desenhar(c) { const k = V.c, x0 = this.px - c.x, y0 = this.py - c.y, x1 = this.x - c.x, y1 = this.y - c.y, n = Math.floor(this.L / 5); if (x1 < -60 || x1 > V.W + 60) return; for (let i = 0; i < n; i++) { const f = i / n, X = Math.round(x0 + (x1 - x0) * f), Y = Math.round(y0 + (y1 - 18 - y0) * f); k.fillStyle = V.tinta || "#14181f"; k.fillRect(X - 2, Y, 4, 6); if (V.tinta) continue; k.fillStyle = i & 1 ? "#7c8696" : "#4a5464"; k.fillRect(X - (i & 1), Y + 1, i & 1 ? 2 : 1, 4); } sprM("trecoss", 4, x1, y1, false, { giro: -this.a || 0 }); }
}
const CASCO_L = [[-190, 97], [-168, 100], [-137, 105], [-89, 109], [-25, 112], [39, 113], [119, 110], [151, 105], [183, 99], [205, 94]];
class CascoO {
  constructor(x, y) { Object.assign(this, { cx: x, x: x + 7, y, L: CASCO_L, pw: 197, pa: 100, dx: 0, dy: 0, plataforma: true, largo: true, sempre: true, longe: true, t: 0 }); }
  passo() { this.t++; const j = J.jog; this.pa = perfil(this.L, j.x - this.cx); if (this.t % 170 > 150 && this.t % 4 === 0 && Math.abs(j.x - this.cx) < 420) { const x = this.cx + 176, y = this.y - 60; J.fx(0, x, y, { cor: escolha(FAGULHA), tam: 2, vx: sorte(-1.6, 1.6), vy: sorte(-1.8, .4), g: .16, vida: 26 }); if (this.t % 170 === 152) Som.fx("choque", .15); } }
  desenhar(c) { spr("casco", 0, this.cx - c.x, this.y - c.y + 3); }
}

// ------------------------------------------------------------------ o filhote de Alossauro: valente, estabanado e com saudade da mãe
class ChapaC { // chapa que se solta da grua com o urro da mãe
  constructor(x, y0, d) { Object.assign(this, { x, y: J.cam.y - 30, y0, t: -(d || 0), vy: 0, g: sorte(0, 6), proj: true, sempre: true }); }
  passo() { if (++this.t < 30) { this.y = J.cam.y - 24; return; } if (this.t === 30) Som.fx("lataria", .3); this.vy = Math.min(5.2, this.vy + .2); this.y += this.vy; if (acertou(this, 12, 24) && J.jog.ferir(8, this.x, true)) this.t = 900; if (this.y > this.y0 || this.t > 800) { this.morto = true; J.trem(4); Som.fx("lataria"); jorra(this.x, this.y0 - 6, 9, 2.6, CHAPA, { tam: 3, vida: 34 }); } }
  desenhar(c) { const x = this.x - c.x; if (this.t < 0) return; if (this.t < 30) { const w = 5 + this.t / 3; V.c.fillStyle = xadrez(8, "#000008"); V.c.fillRect(Math.round(x - w), Math.round(this.y0 - c.y) - 3, Math.round(w * 2), 4); if (this.t & 4) txt("!", x, this.y0 - c.y - 26, "verm", 1, "c"); return; } sprM("trecoss", 5, x, this.y - c.y, false, { giro: this.g + this.t * .09 }); }
}
class AloF extends Bicho {
  constructor(x, y, o) { super(x, y, 24, 50, 1e9); Object.assign(this, { chefe: true, grande: true, largo: true, sempre: true, est: "espera", dir: -1, y0: y, X0: x, A: [o.x0 * T, o.x1 * T], n: 0, cy: y - 34, cv: 0, fu: 0, nome: P("FILHOTE DE ALOSSAURO", "YOUNG ALLOSAURUS"), vidaMax: [16, 25, 30][J.dif] }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || /espera|cai|abre/.test(this.est); }
  partes() { return this.fora ? [] : this.est === "senta" ? [[this.x, this.y, 30, 66]] : [[this.x, this.y, 34, 50], [this.x + this.dir * 44, this.y - 18, 18, 46]]; }
  levar(t, f) {
    if (this.fora || this.est === "chama") return false; this.pisca = 7; if (t === "flash" || t === "rede") { if (this.est !== "senta") espera_(this, "senta"); return true; } this.vd -= Math.min(f, 4) * (this.est === "senta" ? 1.5 : .7); if (t !== "dardo") Som.fx("acerto");
    if (this.vd <= 0) { this.vd = 0; espera_(this, "boceja"); this.vx = 0; J.foco = null; Som.fx("alofc"); J.dormiram++; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; J.aviso(P("O PEQUENO CANSOU. DURMA BEM, ENCRENQUEIRO!", "THE LITTLE ONE IS WORN OUT. SLEEP TIGHT, TROUBLEMAKER!")); }
    else { const F = this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; if (F > this.fu && this.est !== "salta") { this.fu = F; espera_(this, "chama"); this.vx = 0; } } return true;
  }
  acorda() { espera_(this, "cai"); this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("chefealof"); J.cena = true; J.foco = { x: this.X0 }; Som.fx("corda"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 620) e.morto = true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = DIFI[J.dif].vel, e = this.est, t = this.t, [A, B] = this.A; if (this.treme > 0) this.treme--;
    if (e === "espera") { if (t % 230 === 110 && a < 460) { Som.fx("alof", 1); this.treme = 30; } if (j.x > A + 70 && j.x < B && j.chao && j.est !== "morto") this.acorda(); return; }
    if (e === "cai") { this.treme = 2; if (t < 46) return; this.cv += .3; this.cy += this.cv; if (this.cy < this.y0) return; this.cy = this.y0; this.quebrou = 1; espera_(this, "abre"); this.y = this.y0; J.trem(12); Ctl.vibra(140); Som.fx("quebra"); Som.fx("pedra"); for (const d of [-26, 0, 26]) jorra(this.x + d, this.y - 26, 12, 4, MADEIRA, { tam: 4, vida: 60 }); return; }
    if (e === "abre") { this.vx = 0; this.grav(); this.encara(dx, 0); if (t === 96) { Som.fx("alofc"); J.aviso(P("É SÓ UM FILHOTE... MAS ESTÁ MUITO BRAVO!", "IT IS ONLY A BABY... BUT A VERY ANGRY ONE!")); } if (t > 158) { J.cena = false; J.foco = null; espera_(this, "anda"); } return; }
    if (e === "boceja") { this.vx = 0; this.grav(); if (t > 84) espera_(this, "fim"); return; }
    if (e === "fim") { if (t % 80 === 20) J.zzz(this.x + this.dir * 20, this.y - 34); return; }
    muniCai(this); if (!this.meia && this.vd < this.vidaMax * .55) { this.meia = 1; J.novo(new Item((A + B) / 2, J.cam.y + 10, 7, { cai: 1 })); }
    J.foco = { x: lim((j.x + this.x) / 2, j.x - V.W / 2 + 40, j.x + V.W / 2 - 40) }; const X0 = A + 34, X1 = B - 34; if (this.x < X0 || this.x > X1) { this.x = lim(this.x, X0, X1); this.enc = 1; } else this.enc = 0;
    if (e === "anda") { this.encara(dx); this.vx = a > 92 ? this.dir * 1.35 * v : 0; this.grav(); this.an += Math.abs(this.vx) * .05; if (t > 34 / v) { this.n++; if (a < 88) espera_(this, dx * this.dir < 0 || this.n % 3 === 0 ? "rabo" : "morde"); else { const l = [["corre", "corre", "salta"], ["salta", "corre", "salta", "corre"], ["corre", "salta", "salta", "corre"]][this.fu]; espera_(this, "arma"); this.prox = l[this.n % l.length]; } this.vx = 0; } return; }
    if (e === "arma") { this.vx = 0; this.grav(); if (t < 18) this.encara(dx, 0); if (t === 4) Som.fx("alof"); if (this.prox === "corre" && t % 8 === 0) J.fx(14, this.x - this.dir * 24, this.y - 2, { vx: -this.dir }); if (t > 32 / v) { espera_(this, this.prox); this.pego = 0; if (this.prox === "salta") { this.vy = -6.1; this.vx = lim(dx / 42, -4.2, 4.2); this.chao = false; Som.fx("alof", 1); } } return; }
    if (e === "corre") { this.vx = this.dir * 4.2 * v * (1 + this.fu * .07); this.grav(); this.an += .24; if (t % 8 === 0) { J.fx(14, this.x - this.dir * 34, this.y - 2); Som.fx("trote", .1); } if (!this.pego && Math.abs(dx - this.dir * 34) < 32 && j.y > this.y - 36 && j.ferir(14, this.x, true)) this.pego = 1; if (dx * this.dir < -84 || this.enc || t > 130) { espera_(this, "escorrega"); Som.fx("areia"); } return; }
    if (e === "escorrega") { this.vx *= .95; this.grav(); if (t % 3 === 0) J.fx(14, this.x + this.dir * 34, this.y - 2, { vx: this.dir }); if (t > 28) { espera_(this, "senta"); this.vx = 0; J.trem(4); Som.fx("caixa"); if (!this.disse) { this.disse = 1; J.aviso(P("ELE ESCORREGOU! ATIRE ENQUANTO ESTÁ TONTO!", "IT SLIPPED! SHOOT WHILE IT IS DIZZY!")); } } return; }
    if (e === "salta") { this.grav(); if (!this.pego && a < 34 && j.y > this.y - 46 && j.y - j.alt < this.y && j.ferir(14, this.x, true)) this.pego = 1; if (this.chao && t > 8) { this.vx = 0; J.trem(5); Som.fx("passo"); for (const d of [-20, 20]) J.fx(14, this.x + d, this.y - 2, { vx: d * .05 }); espera_(this, "senta"); this.t = this.fu > 1 ? 66 : 44; } return; }
    if (e === "senta") { this.vx = 0; this.grav(); if (t > [128, 112, 98][J.dif]) espera_(this, "anda"); return; }
    if (e === "morde") { this.grav(); if (t < 14) this.encara(dx, 0); const k = Math.round(17 / v); if (t === k) { this.vx = this.dir * 3.4; Som.fx("morde"); } if (t >= k && t < k + 10 && dx * this.dir > -8 && dx * this.dir < 78 && j.y > this.y - 56) j.ferir(12, this.x, true); if (t > k + 8) this.vx *= .8; if (t > k + 28) espera_(this, "anda"); return; }
    if (e === "rabo") { this.vx = 0; this.grav(); const k = Math.round(24 / v); if (t === k) Som.fx("lanca"); if (t >= k && t < k + 14 && a < 66 && j.y > this.y - 22) j.ferir(11, this.x, true); if (t > k + 26) espera_(this, "anda"); return; }
    if (e === "chama") { this.vx = 0; this.grav(); if (t === 24) Som.fx("alofc"); if (t === 74) { Som.fx("alo"); J.trem(14); Ctl.vibra(200); jorra(J.cam.x + V.W / 2, J.cam.y + 20, 22, 4, FOLHAS, { tam: 2, vida: 90, g: .04 }); J.aviso(this.fu > 1 ? P("A MÃE RESPONDEU DE NOVO. E MAIS PERTO!", "THE MOTHER ANSWERED AGAIN. AND CLOSER!") : P("ELE CHAMOU... E A MÃE RESPONDEU LÁ LONGE!", "IT CALLED... AND THE MOTHER ANSWERED FROM AFAR!")); for (let i = 0; i < 2 + this.fu; i++) J.novo(new ChapaC(lim(j.x + (i - 1) * 62 + sorte(-12, 12), A + 24, B - 24), this.y0, i * 16)); } if (t > 128) espera_(this, "anda"); }
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x, k = V.c, tr = this.treme > 0 ? (J.t & 2 ? 1 : -1) : 0; if (this.quebrou) spr("obj_doca", 2, this.X0 - c.x, this.y0 - c.y + 3); if (x < -140 || x > V.W + 140) return;
    if (e === "espera" || e === "cai") { const y = this.cy - c.y; if (e === "espera" || t < 46) { k.fillStyle = "#c8a868"; const s = Math.round(this.y0 - c.y - 136); k.fillRect(Math.round(x) - 30, Math.round(y - 74), 2, 14); k.fillRect(Math.round(x) + 28, Math.round(y - 74), 2, 14); k.fillRect(Math.round(x) - 30, Math.round(y - 75), 60, 2); k.fillRect(Math.round(x), s, 2, Math.max(0, Math.round(y - 75) - s)); } spr("obj_doca", 1, x + tr, y); if (!V.tinta && (J.t % 150 < 132)) { k.fillStyle = "#ffee74"; k.fillRect(Math.round(x + tr) + 14, Math.round(y) - 50, 3, 2); k.fillRect(Math.round(x + tr) + 22, Math.round(y) - 50, 3, 2); } return; }
    const v = DIFI[J.dif].vel; let q; if (e === "abre") q = t < 66 ? 13 : t < 92 ? 17 : t < 134 ? 14 : 8; else if (e === "boceja") q = t < 46 ? 18 : 18; else if (e === "fim") q = 19; else if (this.pisca > 4 && e === "anda") q = 16; else if (e === "arma") q = this.prox === "salta" ? 9 : t % 16 < 8 ? 8 : 9; else if (e === "corre") q = 4 + (Math.floor(this.an * 2) & 3); else if (e === "escorrega") q = 12; else if (e === "salta") q = 11; else if (e === "senta") q = t > 92 ? 17 : 13; else if (e === "morde") q = t < 17 / v ? 8 : t < 17 / v + 14 ? 10 : 8; else if (e === "rabo") q = t < 24 / v ? 8 : t < 24 / v + 16 ? 15 : 8; else if (e === "chama") q = t < 18 ? 8 : t < 100 ? 14 : 17; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2) & 3 : 8;
    this.ponto("alof", q, { x: c.x, y: c.y - 3 }); if (V.tinta) return; if (e === "arma" && t & 4) txt("!", x, this.y - c.y - 84, "verm", 1, "c"); if (e === "senta" && t < 92) for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + this.dir * 14 + Math.cos(J.t * .09 + a) * 20, this.y - c.y - 74 + Math.sin(J.t * .09 + a) * 5, false, { esc: .55 });
  }
}
class SubCais { // o submarino encostado no cais: suba nele e a escotilha abre
  constructor(x, y) { Object.assign(this, { x, y, y1: y, t: 0, plataforma: true, pw: 67, pa: 6, dx: 0, dy: 0, largo: true, sempre: true, longe: false }); }
  passo() { this.t++; const j = J.jog, oy = this.y; if (J.fimT > 14) { j.dentro = true; if (J.fimT === 15) { Som.fx("jaula"); Som.fx("popopo"); } } this.y = this.y1 + Math.sin(this.t * .05) * 1.2 + (J.fimT > 26 ? (J.fimT - 26) * .5 : 0); this.dy = J.fimT > 14 ? 0 : this.y - oy; this.perto = Math.abs(j.x - this.x) < 110; if (J.fimT > 26 && this.t % 3 === 0) J.fx(12, this.x + sorte(-60, 60), this.y1 + 16, { vida: 14, esc: .7 }); if (this.t % 70 === 1 && this.perto) Som.fx("popopo", .3); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, ab = this.perto && !(J.fimT > 20); sprM("subm", ab ? 1 : 0, x, y); if (!V.tinta) { if (J.fimT > 14) Submarino.rosto(x, y, 1, 0); halo(x + 40, y - 16, 15, "#ffe070"); if (!J.fimT && J.t & 16 && this.perto) J.seta(Math.round(x + 20), Math.round(y - 62), true); } }
}

// ------------------------------------------------------------------ água do igapó: escura e cor de chá, com a mata refletida em cima e breu no fundo
{
  const com = Mar.comecar, fu = Mar.fundo, fr = Mar.frente, noite = {};
  Mar.comecar = function (m) {
    com.call(this, m); if (!m.igapo) return; this.car = []; let s = 11; const r = () => (s = (s * 73 + 41) % 997) / 997; // cardumes mansos: acará-disco, aruanã, neon
    for (let x = 12; x < m.w - 8; x += 9 + r() * 9) { const [q, n, e] = [[4, 4, 1.2], [6, 2, 1.7], [2, 2, 1.8], [6, 3, 1.6], [4, 3, 1.3]][Math.floor(r() * 5)], y = m.nivel + 4 + r() * (m.chao(Math.round(x), m.nivel + 2) - m.nivel - 7); if (m.cheio(x * T, y * T)) continue; const l = []; for (let i = 0; i < n; i++) l.push([(r() - .5) * 74 * e, (r() - .5) * 34 * e, r() * 60 | 0]); this.car.push({ x: x * T, ini: x * T, y: y * T, q, l, dir: r() < .5 ? -1 : 1, v: .35 + r() * .35, susto: 0 }); }
  };
  Mar.fundo = function (cam, t) {
    if (!this.m.igapo) return fu.call(this, cam, t); const c = V.c, m = this.m, s = Math.round(this.sup - cam.y), rep = (im, v, y) => { if (!im || !im.width) return; const w = im.width; let x = -((cam.x * v) % w); if (x > 0) x -= w; for (; x < V.W; x += w) c.drawImage(im, Math.round(x), Math.round(y)); };
    if (s > 0) { const im = IM.pano_tonaig; if (im) c.drawImage(im, panoX(im, cam, m), s - 166); } if (s >= V.H) return; const p = lim(-s / Math.max(1, m.h * T - V.H - this.sup), 0, 1);
    c.save(); c.beginPath(); c.rect(0, Math.max(0, s), V.W, V.H); c.clip(); rep(IM.fundo_igapo, .2, s > 0 ? s : -p * 32); if (p > .25) { c.fillStyle = "rgba(4,12,14," + ((p - .25) * .5).toFixed(2) + ")"; c.fillRect(0, 0, V.W, V.H); } rep(IM.meio_igapo, .5, (s > 0 ? s * .4 : 0) + 6 - p * 14); c.fillStyle = "rgba(58,70,30,.26)"; c.fillRect(0, 0, V.W, V.H);
    for (const k of this.car) { if (Math.abs(k.x - cam.x - V.W / 2) > V.W / 2 + 90) continue; for (const [dx, dy, f] of k.l) sprM("faunaig2", k.q + (((t + f) >> (k.susto ? 2 : 3)) & 1), k.x + dx - cam.x, k.y + dy + Math.sin((t + f) * .05) * 2 - cam.y, k.dir < 0, { agua: 1 }); } c.restore();
  };
  Mar.frente = function (cam, t) {
    if (!this.m.igapo) return fr.call(this, cam, t); const c = V.c, s = Math.round(this.sup - cam.y), y0 = Math.max(0, s), m = this.m; if (y0 < V.H) {
      c.fillStyle = "rgba(104,70,14,.13)"; c.fillRect(0, y0, V.W, V.H - y0);
      if (s > -300) { c.save(); c.beginPath(); c.rect(0, y0, V.W, V.H - y0); c.clip(); c.fillStyle = "rgba(255,222,130," + lim(.1 + s / 3600, .03, .1).toFixed(3) + ")"; for (let i = 0; i < 6; i++) { const x = ((i * 97 - cam.x * .35 + Math.sin(t * .008 + i) * 16) % (V.W + 160) + V.W + 160) % (V.W + 160) - 80, w = 14 + i % 3 * 9; c.beginPath(); c.moveTo(x, s); c.lineTo(x + w, s); c.lineTo(x + w - 70, s + 330); c.lineTo(x - 90, s + 330); c.fill(); } c.restore(); }
      for (let i = 0; i < 26; i++) { const L = V.W + 30, H = V.H + 20, x = ((ruido1(i * 3.1) * L + t * (.1 + ruido1(i) * .16) - cam.x * .8) % L + L) % L - 15, y = ((ruido1(i * 7.7) * H + t * .05 + Math.sin(t * .02 + i) * 6 - cam.y * .8) % H + H) % H - 10; if (y < s + 6) continue; c.fillStyle = i % 4 ? "rgba(226,190,120,.4)" : "rgba(120,150,60,.65)"; c.fillRect(Math.round(x), Math.round(y), i % 4 ? 1 : 2, 1); } // folhinhas e poeira do rio
      for (const b of this.bol) { const x = Math.round(b.x - cam.x), y = Math.round(b.y - cam.y); c.fillStyle = "#fff0c8"; if (b.g) { c.fillRect(x + 1, y, 3, 1); c.fillRect(x + 1, y + 4, 3, 1); c.fillRect(x, y + 1, 1, 3); c.fillRect(x + 4, y + 1, 1, 3); } else c.fillRect(x, y, 2, 2); }
      this.breu(cam);
    }
    if (s > -6 && s < V.H) for (let x = 0; x < V.W; x += 2) { const w = x + cam.x, y = s + Math.round(Math.sin(w * .08 + t * .07) * 1.3 + Math.sin(w * .023 - t * .04) * 1.4); c.fillStyle = "#ffe8b0"; c.fillRect(x, y, 2, 1); c.fillStyle = "#a8702c"; c.fillRect(x, y + 1, 2, 2); }
  };
  Mar.breu = function (cam) { // o escuro do fundo, aberto pelo farol, pelas luzes e pelas ondas do sonar
    const j = J.jog, m = this.m, tx = j.x / T; let a = 0; for (const [x0, x1, f] of m.breus || []) a = Math.max(a, f * lim((tx - x0) / 9, 0, 1) * lim((x1 - tx) / 9, 0, 1)); this.esc = a; if (a < .04) return;
    if (!noite.c || noite.w !== V.W) { const [cv, k] = novaTela(V.W, V.H); Object.assign(noite, { c: cv, k, w: V.W }); } const k = noite.k, co = j.vg != null ? Math.cos(j.vg * Math.PI) : j.dir, X = j.x - cam.x + co * 38, Y = j.y - 28 - cam.y, g = (j.giro || 0) + .1, bola = (x, y, r, f) => { k.fillStyle = "rgba(0,0,0," + f + ")"; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); };
    k.globalCompositeOperation = "source-over"; k.clearRect(0, 0, V.W, V.H); k.fillStyle = "rgba(4,8,12," + a.toFixed(2) + ")"; k.fillRect(0, 0, V.W, V.H); k.globalCompositeOperation = "destination-out";
    const cone = (l, d, f, K, cor) => { if (m.abissal) d = 680; K.fillStyle = cor || "rgba(0,0,0," + f + ")"; K.beginPath(); K.moveTo(X, Y); K.lineTo(X + co * Math.cos(g - l) * d, Y + Math.sin(g - l) * d * (.4 + .6 * Math.abs(co))); K.lineTo(X + co * Math.cos(g) * d * 1.05, Y + Math.sin(g) * d * 1.05 * Math.abs(co)); K.lineTo(X + co * Math.cos(g + l) * d, Y + Math.sin(g + l) * d * (.4 + .6 * Math.abs(co))); K.fill(); };
    cone(.5, 420, .2, k); cone(.42, 420, .26, k); cone(.33, 420, .34, k); cone(.24, 420, .5, k); bola(j.x - cam.x, j.y - 13 - cam.y, 96, .3); bola(j.x - cam.x, j.y - 13 - cam.y, 66, .5); if (Math.abs(co) < .8) bola(X, Y, 118 * (1 - Math.abs(co)), .5); // virado para a gente, o farol ilumina em volta
    for (const e of J.ents) { if (e.luz && Math.abs(e.x - cam.x - V.W / 2) < V.W) { bola(e.x - cam.x, e.y - cam.y, e.luz, .4); bola(e.x - cam.x, e.y - cam.y, e.luz * .6, .5); } if (e instanceof Sonar) { k.strokeStyle = "rgba(0,0,0,.75)"; k.lineWidth = 34; k.beginPath(); k.arc(e.x - cam.x, e.y - cam.y, Math.max(1, e.r - 14), 0, 7); k.stroke(); } }
    V.c.drawImage(noite.c, 0, 0); cone(.3, 420, 0, V.c, "rgba(255,226,130,.09)"); cone(.18, 420, 0, V.c, "rgba(255,226,130,.06)");
  };
}

// ------------------------------------------------------------------ o submarino: inércia, turbo que solta desentupidor e sonar
function livreS(m, x, y, mw, alt) { for (let i = 0; i <= 6; i++) { const a = x - mw + mw * i / 3; for (const b of [0, -alt / 2, -alt]) if (m.cheio(a, y + b)) return false; } return y < m.h * T; }
function nadaS(e, dx, dy) { // anda em passos curtos e escorrega nas rampas; devolve true se bateu de frente
  const m = J.mapa, n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 2)); let bateu = false; for (let i = 0; i < n; i++) { const a = dx / n, b = dy / n; if (a) { let foi = 0; for (const s of [0, -1, 1, -2, 2]) if (livreS(m, e.x + a, e.y + s, e.mw, e.alt)) { e.x += a; e.y += s; foi = 1; break; } if (!foi) bateu = true; } if (b && livreS(m, e.x, e.y + b, e.mw, e.alt)) e.y += b; } return bateu;
}
const NVIRA = 9, ARMAS_SUB = [{ nome: P("MÍSSIL-ARPÃO", "HARPOON MISSILE"), q: 0, max: 60, ini: [30, 24, 18] }, { nome: P("REDE", "NET"), q: 4, max: 20, ini: [8, 6, 5] }]; // NVIRA: ângulos da virada na folha subvira
const CABECA = {};
class Submarino extends Mergulhador {
  constructor(q, x, y) { super(q, x, y); Object.assign(this, { sub: true, mw: 46, alt: 26, y, giro: 0, pingT: 0, grudes: [], emb: 0, vg: 0, sai: 0, armaS: 0, seco: 0, balas: ARMAS_SUB.map((a, i) => Math.max(a.ini[J.dif], J.subG ? J.subG[i] : 0)) }); J.subG = null; } // vg: 0 = bico para a direita, .5 = de frente, 1 = para a esquerda
  static rosto(x, y, dir, bal) { // o rosto de quem pilota, na janela da cabine
    const n = J.quem, A = window.ARTE.spr[n], f = A && A[8], im = IMT(n), c = V.c; if (!f || !im) return; const X = Math.round(x + (dir > 0 ? 16 : -29)), Y = Math.round(y - 21); if (CABECA[n] == null) { CABECA[n] = f[4]; try { const [cv, k] = novaTela(f[2], 11); k.drawImage(im, f[0], f[1], f[2], 11, 0, 0, f[2], 11); const d = k.getImageData(0, 0, f[2], 11).data; let s = 0, m = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 90) { s += (i >> 2) % f[2]; m++; } if (m) CABECA[n] = Math.round(s / m); } catch (e) { } }
    const cx = CABECA[n]; c.save(); c.beginPath(); c.rect(X, Y, 13, 10); c.clip(); c.fillStyle = "#6a5630"; c.fillRect(X, Y, 13, 10); c.fillStyle = "#8a7444"; c.fillRect(X, Y, 13, 3); c.translate(X + 6.5, Y + 1 + (bal || 0)); if (dir < 0) c.scale(-1, 1); c.drawImage(im, f[0] + cx - 7, f[1], 14, 13, -7, -1, 14, 13); c.restore(); c.fillStyle = "rgba(255,255,255,.4)"; for (let i = 0; i < 4; i++) c.fillRect(X + 2 + i, Y + 5 - i, 1, 1); c.fillRect(X + 9, Y + 1, 2, 1);
  }
  static rostoF(dx) { // de frente, quem pilota aparece no vidro da cabine
    const n = J.quem, A = window.ARTE.spr[n], f = A && A[8], im = IMT(n), c = V.c; if (!f || !im || CABECA[n] == null) return; c.save(); c.beginPath(); c.rect(dx - 5, -26, 11, 6); c.clip(); c.fillStyle = "#5a4a30"; c.fillRect(dx - 5, -26, 11, 6); c.drawImage(im, f[0] + CABECA[n] - 6, f[1], 12, 11, dx - 6, -28, 12, 11); c.restore();
  }
  static arsenal(bx, by) { // as duas armas do submarino: a escolhida em cima, a outra embaixo
    const j = J.jog, a = j.armaS, b = 1 - a, icone = (n, x, y, e) => sprM("armasub", ARMAS_SUB[n].q, x, y, false, { giro: n ? 0 : -.72, esc: e }), c = V.c; caixa(bx, by, 26, 26, "#2c5878"); icone(a, bx + 13, by + 13, a ? .72 : .8); const s = j.balas[a]; txt(String(s), bx + 13, by + 28, s > 3 || J.t & 8 ? "ouro" : "verm", 0, "c");
    c.globalAlpha = .75; caixa(bx, by + 38, 26, 18, "#1a3448"); c.globalAlpha = 1; icone(b, bx + 7, by + 47, .4); txt(String(j.balas[b]), bx + 19, by + 44, j.balas[b] ? "azul" : "verm", 0, "c"); if (J.mostraArma > 0) txt(ARMAS_SUB[a].nome, bx + 30, by + 44, "branco");
  }
  static painel(bx, by) { const c = V.c, j = J.jog, X = bx + 33, y = by + 27, ok = !(j.pingT > 0), w = 40, b = X + 34; txt("SONAR", X, y, ok && J.t & 16 ? "ouro" : "azul"); c.fillStyle = "#000"; c.fillRect(b, y - 1, w + 2, 8); c.fillStyle = ok ? "#74ffe8" : "#2c9c94"; c.fillRect(b + 1, y, Math.ceil(w * (1 - lim(j.pingT / 150, 0, 1))), 6); c.fillStyle = "#eaffff"; if (ok) c.fillRect(b + 1, y + 1, w, 1); }
  ferir(d, deX, f) { const r = super.ferir(d, deX, f); if (r) { Som.fx("lataria"); jorra(this.x, this.y - 14, 10, 2.4, CHAPA, { tam: 2, vida: 34, g: .05 }); for (let i = 0; i < 8; i++) Mar.bolha(this.x + sorte(-50, 50), this.y - 14 + sorte(-10, 10)); if (this.est === "dor") { this.vx *= .8; this.vy *= .4; } } return r; }
  sonar() { this.pingT = 150; Som.fx("ping"); J.novo(new Sonar(this.x + this.dir * 30, this.y - 14)); }
  gruda(x, y) { if (this.grudes.length < 3) this.grudes.push({ x: (x - this.x) * this.dir, y: lim(y - (this.y - 13), -8, 10), d: x < this.x ? -this.dir : this.dir, t: 520 }); Som.fx("tapa"); Som.fx("bolha"); if (!Submarino.disse) { Submarino.disse = 1; J.aviso(window.CELULAR ? P("DESENTUPIDOR GRUDADO! USE O TURBO PARA SE SOLTAR!", "A PLUNGER STUCK ON US! USE THE TURBO TO BREAK FREE!") : P("DESENTUPIDOR GRUDADO! USE O TURBO, TECLA C, PARA SE SOLTAR!", "A PLUNGER STUCK ON US! USE THE TURBO, KEY C, TO BREAK FREE!")); } }
  embaralha(n) { this.emb = n; Som.fx("nao"); }
  trocar() { this.armaS = 1 - this.armaS; Som.fx("menu"); J.mostraArma = 90; }
  get virando() { return Math.abs(this.vg - (this.dir > 0 ? 0 : 1)) > .22; }
  pegaS(q, n) { const a = ARMAS_SUB[q]; if (this.balas[q] >= a.max) return false; n = Math.max(1, Math.round(n * [1.35, 1, .8][J.dif])); this.balas[q] = Math.min(a.max, this.balas[q] + n); J.aviso("+" + n + " " + T_(a.nome)); return true; }
  dispara(k, ap) { // as armas são do submarino: míssil-arpão e rede. Segurando o botão, continua atirando
    if (ap.b) { this.rato = !!k.mouse; this.preB = 26; } else if (k.b && !(this.rec > 0)) this.preB = Math.max(this.preB || 0, 2); else if (this.preB > 0) this.preB--; if (!(this.preB > 0) || this.rec > 0) return; let g = this.giro * 1.5; const py = this.y + 1;
    if (this.rato) { const M = Ctl.miraMouse(this.x + this.dir * 44, py), D = this.x + this.dir * 44 + M[0] - this.x; if (Math.abs(D) > 26 && Math.sign(D) !== this.dir) { this.dir = Math.sign(D); return; } g = lim(Math.atan2(M[1], Math.max(20, Math.abs(M[0]))), -.85, .85); } if (this.virando) return;
    this.preB = 0; const a = this.armaS; if (this.balas[a] < 1) { Som.fx("nao"); if (this.balas[1 - a] > 0) this.trocar(); else J.aviso(P("SEM MUNIÇÃO! PEGUE AS CAIXAS QUE BOIAM.", "OUT OF AMMO! GRAB THE FLOATING CRATES.")); this.rec = 20; return; } this.balas[a]--; const v = Math.abs(this.vx) * .35, x = this.x + this.dir * 50;
    if (a) { J.novo(new RedeS(x, py, this.dir, g, v)); this.rec = 34; Som.fx("lanca"); } else { J.novo(new MissilS(x, py, this.dir, g, v)); this.rec = 20; Som.fx("lanca"); Som.fx("splash", .5); } this.vx -= this.dir * .35; for (let i = 0; i < 5; i++) Mar.bolha(x + sorte(-6, 6), py + sorte(-4, 4)); if (this.balas[a] < 1 && this.balas[1 - a] > 0) this.trocar();
  }
  socorro() { // ninguém fica na mão: com pouco míssil e nenhuma caixa por perto, desce uma da superfície
    if (this.balas[0] > 4 || J.fimT) { this.seco = 0; return; } if (++this.seco < 150) return; this.seco = 0; if (J.ents.some(e => e instanceof MuniS && !e.q && !(e.some > 0) && Math.abs(e.x - this.x) < V.W * .5 && Math.abs(e.y - this.y) < 150)) return; const L = J.trava, x = this.x + (J.perseg ? 210 : this.dir * 90); J.novo(new MuniS(L ? lim(x, L[0] + 80, L[1] - 80) : x, Mar.sup + 14, { q: 0, desce: 1 }));
  }
  passo(k, ap) {
    const m = J.mapa, sup = Mar.sup; this.t++; for (const n of ["inv", "rec", "miraT", "imp", "falaT", "emb"]) if (this[n] > 0) this[n]--; if (this.pingT > 0 && --this.pingT === 0) Som.fx("mini"); this.muni[2] = Math.min(99, this.muni[2] + .045); this.ar = 100; this.grudes = this.grudes.filter(g => --g.t > 0);
    { const fim = this.dir > 0 ? 0 : 1, d = fim - this.vg, p = .052 - .034 * Math.exp(-(((this.vg - .5) / .13) ** 2)); if (d) { if (Math.abs(d) === 1) for (let i = 0; i < 6; i++) Mar.bolha(this.x - d * -70 + sorte(-8, 8), this.y - 8 + sorte(-6, 6)); this.vg = Math.abs(d) <= p ? fim : this.vg + Math.sign(d) * p; } } // a volta passa mais devagar quando ele está de frente
    if (this.est === "morto") { J.subG = [Math.max(12, this.balas[0]), Math.max(3, this.balas[1])]; this.giro = aprox(this.giro, .4, .006); if (livreS(m, this.x, this.y + .7, this.mw, this.alt)) this.y += .7; if (this.t % 4 === 0) Mar.bolha(this.x + sorte(-50, 50), this.y - 20); return; }
    if (J.fimT) { this.sai++; this.vx *= .96; nadaS(this, this.vx, 0); this.y = aprox(this.y, sup + 17, 1.1); this.giro *= .92; if (J.fimT === 30) diz(this, "fim", 130); if (this.y < sup + 24 && !this.sup0) { this.sup0 = 1; Som.fx("splash"); for (let i = 0; i < 8; i++) J.fx(12, this.x + sorte(-60, 60), sup, { vy: -1, vida: 20 }); } return; }
    if (this.est === "dor") { this.vx *= .93; this.vy *= .93; nadaS(this, this.vx, this.vy); if (this.t > 13) this.est = "livre"; return; }
    if (ap.a) this.trocar(); this.rodinha(); let dx = k.dir - k.esq, dy = k.baixo - k.cima; if (this.emb > 0) { dx = -dx; dy = -dy; }
    const n = this.grudes.length, vm = 2.1 * this.p.vel * (1 - .2 * n) * (dx && dy ? .87 : 1); if (dx) this.dir = dx;
    if (ap.c && this.imp <= 0) { const a = dx || dy ? Math.atan2(dy, dx) : this.dir > 0 ? 0 : Math.PI; this.vx = Math.cos(a) * 5.1; this.vy = Math.sin(a) * 3.7; this.imp = 46; Som.fx("nada"); Som.fx("popopo"); for (let i = 0; i < 9; i++) Mar.bolha(this.x - this.dir * 72 + sorte(-8, 8), this.y - 8 + sorte(-7, 7)); if (n) { for (const g of this.grudes) J.fx(0, this.x + g.x * this.dir, this.y - 13 + g.y, { cor: "#e03a2c", tam: 4, vx: -this.dir * 2, vy: sorte(-1, 1), g: .05, vida: 40 }); this.grudes = []; Som.fx("mola"); } }
    const fr = this.imp > 20 ? .055 : .085; this.vx = aprox(this.vx, dx * vm, fr); this.vy = aprox(this.vy, dy * vm * .86, fr); let ex = 0, ey = 0; for (const z of m.correntes) if (Mar.em(z, this.x, this.y - 13)) { ex += z.vx || 0; ey += z.vy || 0; }
    if (nadaS(this, this.vx + ex, this.vy + ey)) { if (Math.abs(this.vx) > 3) { Som.fx("lataria", .4); J.trem(3); } this.vx *= -.2; } if (this.y < sup + 17) { if (this.vy < -1.2) Som.fx("splash", .5); this.y = sup + 17; if (this.vy < 0) this.vy = 0; }
    this.giro = aprox(this.giro, lim(this.vy * .1, -.24, .24), .016); this.an += Math.abs(this.vx) * .06; if (this.t % (Math.abs(this.vx) > .5 ? 5 : 22) === 0) Mar.bolha(this.x - this.dir * 74, this.y - 8 + sorte(-5, 5)); if (this.t % 26 === 0 && Math.abs(this.vx) > .5) Som.fx("popopo", .25);
    if (ap.e && !(this.pingT > 0)) this.sonar(); for (const e of J.ents) if (e.usar && !e.feito && Math.abs(e.x - this.x) < 50 && Math.abs(e.y - 12 - this.y) < 40) e.usar(this); this.olhar = 0;
    this.dispara(k, ap); this.socorro();
  }
  desenhar(cam) {
    if (this.inv > 0 && this.est !== "dor" && this.est !== "morto" && (this.inv >> 1) & 1) return; const c = V.c, x = Math.round(this.x - cam.x), y = Math.round(this.y - 13 - cam.y + Math.sin(this.t * .05) * 1.3), v = this.vida / this.vidaMax, q = J.fimT > 46 ? 1 : v > .62 ? 0 : v > .3 ? 2 : 3, gr = this.vg * 180, lado = gr <= 90 ? 1 : -1, na = Math.round(Math.min(gr, 180 - gr) / 10), co = Math.cos(this.vg * Math.PI), n = na ? "subvira" : "subm", f = window.ARTE.spr[n] && window.ARTE.spr[n][na ? (v > .62 ? 0 : v > .3 ? 1 : 2) * NVIRA + na - 1 : q], im = V.tinta ? tinta(n, V.tinta) : IMT(n); if (!f || !im) return;
    // na = quantos passos de 10 graus já virou; de 90 em diante é o espelho
    const s = na ? 0 : 1; if (na > 7 && !V.tinta && CABECA[J.quem] == null) Submarino.rosto(-999, -999, 1, 0); c.save(); c.translate(x, y); c.scale(lado, 1); c.rotate(this.giro * Math.abs(co) + (this.est === "dor" ? Math.sin(this.t * .9) * .05 : 0)); c.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -f[5], f[2], f[3]);
    if (!V.tinta && na > 7) Submarino.rostoF((9 - na) * 8);
    if (!V.tinta && s > .5) { Submarino.rosto(0, 0, 1, (this.t >> 4) & 1 && Math.abs(this.vx) > .5 ? 1 : 0); for (const g of this.grudes) if (g.t > 60 || g.t & 4) sprG("trecoss", 7, g.x * .9, g.y, g.d < 0 ? 0 : Math.PI); } c.restore(); if (V.tinta) return;
    if (this.est !== "morto") halo(x + Math.round(co * 40), y - 16 + Math.round(this.giro * 40 * Math.abs(co)), Math.round(14 - (1 - Math.abs(co)) * 6), "#ffe070"); if (this.emb > 0) { for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + this.dir * 22 + Math.cos(J.t * .1 + a) * 26, y - 34 + Math.sin(J.t * .1 + a) * 6, false, { esc: .6 }); if (this.emb & 8) txt(P("CONTROLES TROCADOS!", "CONTROLS FLIPPED!"), x, y - 56, "verm", 1, "c"); }
    if (this.falaT > 0 && this.est !== "morto" && !(J.avisoT > 0)) balao(x + this.dir * 20, y - 34, this.falaS);
  }
}
function sprG(n, q, x, y, g) { const f = window.ARTE.spr[n] && window.ARTE.spr[n][q], im = IMT(n); if (!f || !im) return; const c = V.c; c.save(); c.translate(x, y); c.rotate(g); c.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -f[5], f[2], f[3]); c.restore(); }
class Sonar {
  constructor(x, y) { Object.assign(this, { x, y, t: 0, r: 0, proj: true, sempre: true, viu: new Set() }); }
  passo() { this.t++; this.r = this.t * 4.6; if (this.r > 250) this.morto = true; for (const e of J.ents) if (e.sonar && e !== J.jog && !this.viu.has(e) && Math.hypot(e.x - this.x, e.y - (e.alt || 0) / 2 - this.y) < this.r + (e.raioS || 0)) { this.viu.add(e); e.sonar(this); } }
  desenhar(c) { if (V.tinta) return; const k = V.c, X = this.x - c.x, Y = this.y - c.y; for (let i = 0; i < 3; i++) { const r = this.r - i * 13; if (r < 4) continue; k.fillStyle = ["#eaffff", "#74ffe8", "#2c9c94"][i]; const n = Math.round(r * 1.1); for (let a = 0; a < n; a++) if ((a + (this.t >> 1)) % 3 || !i) { const g = a / n * 6.283; k.fillRect(Math.round(X + Math.cos(g) * r), Math.round(Y + Math.sin(g) * r), 2 - (i >> 1), 2 - (i >> 1)); } } }
}
// ------------------------------------------------------------------ as armas do próprio submarino (pedido dele, por voz, em 29/12/2026) e as caixas que boiam
function meioS(e) { const p = e.partes ? e.partes() : null; if (!p) return [e.x, e.y - (e.alt || 20) / 2]; if (!p.length) return null; const j = J.jog, q = p.slice().sort((a, b) => Math.abs(a[0] - j.x) - Math.abs(b[0] - j.x))[0]; return [q[0], q[1] - q[3] / 2]; }
class MissilS { // sai do tubo, liga a hélice e acelera, e corrige um pouquinho o rumo sozinho para o bicho que está na frente
  constructor(x, y, dir, g, v) { Object.assign(this, { x, y, dir, g, v: 2.8 + v, t: 0, proj: true, arpS: true }); }
  passo() {
    this.t++; if (this.t > 4) { this.v = Math.min(8, this.v + .42); let D = 230, al = null; for (const e of J.ents) { if (!e.levar || e.morto || e === J.jog || e.foi || e.dorme > 0 || e.est === "areia" || e.vd <= 0 || !(e.inimigo || e instanceof TamborA || e instanceof PebanC)) continue; const p = meioS(e); if (!p) continue; const dx = (p[0] - this.x) * this.dir, dy = p[1] - this.y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (dx > 8 && d < D && Math.abs(a - this.g) < .46) { D = d; al = a; } } if (al != null) this.g += lim(al - this.g, -.045, .045); }
    this.x += this.dir * Math.cos(this.g) * this.v; this.y += Math.sin(this.g) * this.v; if (this.y < Mar.sup + 8) { this.y = Mar.sup + 8; this.g = Math.max(0, this.g); } Mar.bolha(this.x - this.dir * 18, this.y + sorte(-2, 2), this.t % 5 === 0); if (this.t % 2) J.fx(0, this.x - this.dir * 16, this.y + sorte(-1, 1), { cor: "#ceeeff", tam: 2, vx: -this.dir * .6, vy: 0, g: 0, vida: 12 });
    const px = this.x + this.dir * 14, py = this.y + Math.sin(this.g) * 14; if (J.golpe(px, py, 9, 7, "dardo", 1.2, this.dir, true)) return this.estoura(1); if (J.mapa.cheio(px, py) || this.t > 100) this.estoura(0);
  }
  estoura(b) { this.morto = true; const x = this.x + this.dir * 14, y = this.y; Som.fx(b ? "acerto" : "caixa"); Som.fx("bolha"); J.novo(new EstouroS(x, y)); J.golpe(x, y, 24, 22, "dardo", .5, this.dir); for (let i = 0; i < 9; i++) Mar.bolha(x + sorte(-16, 16), y + sorte(-14, 14)); }
  desenhar(c) { sprM("armasub", (this.t >> 1) & 1, this.x - c.x, this.y - c.y, this.dir < 0, { giro: this.g }); }
}
class EstouroS { // só bolha e espuma: o bicho dorme, ninguém se machuca
  constructor(x, y) { Object.assign(this, { x, y, t: 0, proj: true, sempre: true }); }
  passo() { if (++this.t > 13) this.morto = true; }
  desenhar(c) { if (V.tinta) return; sprM("armasub", 7, this.x - c.x, this.y - c.y, false, { esc: .4 + Math.min(this.t, 8) * .085, alfa: this.t > 8 ? 1 - (this.t - 8) * .17 : 1, giro: this.x % 6 }); }
}
class RedeS { // a cápsula sai, abre uma rede grande e enrola até três bichos de uma vez
  constructor(x, y, dir, g, v) { Object.assign(this, { x, y, dir, g, v: 4.8 + v, t: 0, ab: 0, pegou: 0, proj: true, arpS: true, viu: new Set() }); }
  get r() { return this.ab ? Math.min(25, 9 + this.ab * 2) : 7; }
  passo() {
    this.t++; if (this.ab) { this.ab++; this.v = Math.max(1.5, this.v * .965); } else if (this.t > 15 || J.ents.some(e => this.serve(e) && this.toca(e, 34))) { this.ab = 1; Som.fx("rede"); } this.x += this.dir * Math.cos(this.g) * this.v; this.y = Math.max(Mar.sup + 10, this.y + Math.sin(this.g) * this.v + (this.ab > 30 ? .15 : 0)); if (this.t % 3 === 0) Mar.bolha(this.x - this.dir * 14, this.y + sorte(-this.r, this.r) * .6);
    for (const e of J.ents) { if (!this.serve(e) || this.viu.has(e) || !this.toca(e, this.r)) continue; this.viu.add(e); if (!e.levar("rede", 9, this.dir)) continue; this.pegou++; Som.fx("rede"); J.novo(new EnroladoS(e)); if (e.grande || e.chefe || e.largo || this.pegou > 2) { this.morto = true; return; } }
    if (J.mapa.cheio(this.x + this.dir * 10, this.y) || this.ab > 74) { this.morto = true; for (let i = 0; i < 6; i++) Mar.bolha(this.x + sorte(-16, 16), this.y + sorte(-16, 16)); }
  }
  serve(e) { return e.levar && !e.morto && e !== J.jog && !(e.dorme > 0) && e.est !== "areia" && !(e instanceof TamborA) && (e.inimigo || e instanceof PebanC || e instanceof Desent); }
  toca(e, r) { const p = e.partes ? e.partes() : [[e.x, e.y, e.mw || 8, e.alt || 12]]; return p.some(q => Math.abs(q[0] - this.x) < r * .8 + q[2] && this.y + r >= q[1] - q[3] && this.y - r <= q[1]); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (!this.ab) return sprM("armasub", 2, x, y, this.dir < 0, { giro: this.g + Math.sin(this.t * .5) * .08 }); sprM("armasub", 3, x, y, this.dir < 0, { esc: lim(.3 + this.ab * .07, .3, .95), giro: this.g + Math.sin(this.ab * .15) * .06, alfa: this.ab > 62 ? .5 : 1 }); }
}
class EnroladoS { // a rede em volta de quem foi pego
  constructor(e) { Object.assign(this, { e, x: e.x, y: e.y, t: 0, naFrente: true, sempre: true, fim: e.chefe || e.grande ? 96 : 150 }); }
  passo() { this.t++; const e = this.e, p = meioS(e); if (e.morto || !p || this.t > this.fim) { this.morto = true; return; } [this.x, this.y] = p; if (e.chefe || e.grande) { this.x = e.x + (e.dir || 1) * 72; this.y = e.y + 8; } }
  desenhar(c) { if (V.tinta || (this.t > this.fim - 24 && this.t & 2)) return; const e = this.e, g = e.chefe || e.grande, s = g ? 2.1 : lim((e.mw || 15) * 2.5 / 32, .8, 1.7); sprM("armasub", 4, this.x - c.x, this.y - c.y, false, { esc: s + Math.sin(this.t * .4) * .03, giro: g ? 1.57 : Math.sin(this.t * .1) * .15 }); }
}
class MuniS { // caixa de munição do submarino, boiando com luzinha verde. As do caminho voltam a aparecer
  constructor(x, y, o) { Object.assign(this, { x, y, y1: y, q: o.q ? 1 : 0, desce: o.desce, luz: 30, largo: true, longe: true, t: x % 90 | 0, some: 0, muniS: true }); if (o.desce) this.vida = 1500; }
  passo() {
    this.t++; const j = J.jog; if (this.some > 0) { this.luz = 0; if (--this.some === 0) { if (Math.abs(this.x - J.cam.x - V.W / 2) < V.W / 2 + 40) this.some = 60; else this.luz = 30; } return; }
    if (this.desce) { if (--this.vida < 0) { this.morto = true; return; } if (this.y1 < j.y - 6 && !J.mapa.cheio(this.x, this.y1 + 16)) this.y1 += 1.25; if (this.t % 9 === 0) Mar.bolha(this.x + sorte(-10, 10), this.y - 20); } this.y = this.y1 + Math.sin(this.t * .045) * 3; if (this.t % 70 === 0) Mar.bolha(this.x, this.y - 20);
    if (j.est === "morto" || !j.pegaS || Math.abs(j.x - this.x) > j.mw + 17 || Math.abs(j.y - 13 - (this.y - 10)) > 30) return; if (!j.pegaS(this.q, this.q ? 3 : 9)) return; Som.fx("item"); J.fx(9, this.x, this.y - 6, { vida: 8, esc: .8 }); if (this.desce) this.morto = true; else this.some = 780;
  }
  desenhar(c) { if (this.some > 0 || V.tinta || (this.vida < 90 && this.t & 4)) return; const x = this.x - c.x, y = this.y - 10 - c.y; sprM("armasub", 5 + this.q, x, y, false, { giro: Math.sin(this.t * .04) * .07 }); if (this.t % 50 < 18) halo(x + 9, y - 10, 9, "#74ff8c"); }
}
class PostoA { // lampião boiando na corrente: é o ponto de retorno
  constructor(x, y) { Object.assign(this, { x, y, t: 0, on: false, luz: 40, largo: true }); this.f = J.mapa.chao(Math.round(x / T), Math.round(y / T)) * T; }
  passo() { this.t++; const j = J.jog; if (!this.on && Math.abs(j.x - this.x) < 52 && j.est !== "morto" && J.dif < 2) { this.on = true; J.ponto = [this.x, this.y + 13]; Som.fx("posto"); J.aviso(TX.posto); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + Math.sin(this.t * .04) * 3, k = V.c; if (x < -40 || x > V.W + 40) return; for (let i = y + 12; i < this.f - c.y; i += 6) { k.fillStyle = (i | 0) % 12 < 6 ? "#5c4a28" : "#8a7a4c"; k.fillRect(Math.round(x + Math.sin(this.t * .03 + i * .03) * 2), Math.round(i), 2, 5); } if (this.on || this.t % 90 < 60) halo(x, y, this.on ? 30 : 16, this.on ? "#74ffe8" : "#ffd880"); sprM("trecoss", 6, x, y, false, { esc: 1.25 }); }
}

// ------------------------------------------------------------------ vida mansa do rio, árvores e coisas do fundo
const RIO_Q = { // folha, quadros, tamanho do passeio, velocidade
  peixeboi: ["faunaig1", 0, .45, 14], filhote: ["faunaig1", 2, .5, 12], tartaruga: ["faunaig1", 4, .5, 20], ariranha: ["faunaig1", 6, 1.5, 9], boto: ["faunaig1", 8, 1.35, 9], tucuxi: ["faunaig1", 10, 1.6, 8], pirarara: ["faunaig2", 0, .5, 14], arraia: ["faunaig2", 8, .55, 12]
};
class FaunaR {
  constructor(x, y, o) { const K = RIO_Q[o.n]; Object.assign(this, { x, y, cx: x, cy: y, n: o.n, K, r: (o.r || 7) * T, t: Math.random() * 300 | 0, an: 0, dir: o.dir || (Math.random() < .5 ? -1 : 1), s: o.s, longe: true, largo: true, vy: 0, segue: 0, d: o.d || 0 }); }
  sonar() { this.oi = 60; if (/boto|tucuxi/.test(this.n)) { this.segue = 420; Som.fx("golfinho", .3); if (!FaunaR.disse) { FaunaR.disse = 1; J.aviso(P("OS BOTOS RESPONDERAM O SONAR! ELES QUEREM BRINCAR.", "THE DOLPHINS ANSWERED THE SONAR! THEY WANT TO PLAY.")); } } }
  passo() {
    this.t++; const j = J.jog, [, , v, k] = this.K; if (this.oi > 0) this.oi--; let vx = this.dir * v, ty = this.cy + Math.sin(this.t * .018 + this.d) * 16; if (/boto|tucuxi|ariranha/.test(this.n) && !this.segue && !this.ja && Math.abs(j.x - this.x) < 120 && Math.abs(j.y - this.y) < 90) { this.segue = 300; this.ja = 1; if (this.n !== "ariranha") Som.fx("golfinho", .6); }
    if (this.segue > 0) { this.segue--; const a = this.t * .035 + this.d, X = j.x + Math.cos(a) * 92 - j.dir * 20, Y = j.y - 13 + Math.sin(a * 1.3) * 54; vx = lim((X - this.x) * .06, -3.2, 3.2); ty = Y; if (Math.abs(vx) > .4) this.dir = Math.sign(vx); if (!this.segue) this.cx = this.x; }
    else if ((this.x - this.cx) * this.dir > this.r) this.dir *= -1; const m = J.mapa; if (m.cheio(this.x + vx * 6 + this.dir * 26, this.y)) { if (!this.segue) this.dir *= -1; vx = 0; } this.vy = aprox(this.vy, lim((ty - this.y) * .05, -1.8, 1.8), .08); if (!m.cheio(this.x, this.y + this.vy + Math.sign(this.vy) * 12)) this.y += this.vy; this.x += vx; this.y = Math.max(Mar.sup + 14, this.y); this.an += .5 + Math.abs(vx) * .5; this.gi = lim(this.vy * .16, -.4, .4); if (this.t % 90 === 0 && Math.abs(j.x - this.x) < 240) Mar.bolha(this.x + this.dir * 24, this.y - 6);
  }
  desenhar(c) { const [f, q, , k] = this.K; sprM(f, q + (Math.floor(this.an / k * 2) & 1), this.x - c.x, this.y - c.y, this.dir < 0, { giro: this.gi || 0, esc: this.s || 1 }); if (this.oi > 0 && this.oi & 8 && !V.tinta) txt("!", this.x - c.x, this.y - c.y - 34, "ouro", 1, "c"); }
}
class ArvoreS { // tronco da mata alagada: a raiz no fundo e o tronco subindo até sair da água
  constructor(x, y, o) { Object.assign(this, { x, y, v: !!(o && o.vira), longe: !(o && o.perto), fundao: !!(o && o.fundao), largo: true, tr: 0 }); }
  passo() { if (this.tr > 0) this.tr--; }
  desenhar(c) {
    const A = window.ARTE.spr.obj_igapo, f = A && A[0], im = V.tinta ? tinta("obj_igapo", V.tinta) : IMT("obj_igapo"), x = Math.round(this.x - c.x + (this.tr & 2 ? 2 : 0)), y = Math.round(this.y - c.y + 5); if (!f || !im || x < -110 || x > V.W + 110) return; const k = V.c, topo = y - f[3]; k.save(); k.translate(x, 0); if (this.v) k.scale(-1, 1);
    for (let t = topo + 1, i = 0; t > -4 && i < 14; i++) { const h = 54; t -= h; k.save(); if (!(i & 1)) { k.translate(0, t + h); k.scale(1, -1); k.drawImage(im, f[0] + 58, f[1] + 2, 78, h, 58 - f[4], 0, 78, h); } else k.drawImage(im, f[0] + 58, f[1] + 2, 78, h, 58 - f[4], t, 78, h); k.restore(); } k.drawImage(im, f[0], f[1], f[2], f[3], -f[4], topo, f[2], f[3]); k.restore();
  }
}
class CaixaS { // caixote afundado no escuro: o sonar abre
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q || [11], alt: 40, t: 0, largo: true, longe: true }); }
  sonar() { if (this.foi) return; this.foi = 1; this.t = 0; Som.fx("jaula"); jorra(this.x, this.y - 26, 14, 2, RAIZ, { tam: 3, vida: 50, g: .03 }); this.luz = 50; this.q.forEach((q, i) => { const X = this.x + (i - (this.q.length - 1) / 2) * 38, Y = this.y - 58 - (i & 1) * 12, e = J.novo(typeof q === "string" ? new MuniS(X, Y, { q: q === "r", desce: 1 }) : new Item(X, Y, q)); e.luz = 34; }); if (!CaixaS.disse) { CaixaS.disse = 1; J.aviso(P("O SONAR ACHOU UM CAIXOTE ESCONDIDO!", "THE SONAR FOUND A HIDDEN CRATE!")); } }
  passo() { this.t++; if (this.t % 40 === 0) Mar.bolha(this.x + sorte(-20, 20), this.y - 40); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 4; spr("obj_igapo2", 3, x, y, false, this.foi ? { giro: -.12 } : null); if (!this.foi && !V.tinta && J.t % 120 < 10) halo(x, y - 24, 12, "#74ffe8"); }
}
class Mata extends Object { // pedaço de cenário desenhado por cima ou por baixo, sem colisão
  constructor(x, y, o) { super(); Object.assign(this, { x, y, f: "obj_" + o.f, q: o.q, v: !!o.vira, longe: !o.perto, naFrente: !!o.perto, largo: true, bal: o.bal || 0, t: x % 97 }); }
  passo() { this.t++; }
  desenhar(c) { if (V.tinta) return; const f = window.ARTE.spr[this.f] && window.ARTE.spr[this.f][this.q]; if (!f) return; const k = V.c; if (!this.bal) return spr(this.f, this.q, this.x - c.x, this.y - c.y, this.v); k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y)); k.rotate(Math.sin(this.t * .02) * this.bal); if (this.v) k.scale(-1, 1); k.drawImage(IMT(this.f), f[0], f[1], f[2], f[3], -f[4], 0, f[2], f[3]); k.restore(); } // bal: pendurado, balança pela ponta de cima
}

// ------------------------------------------------------------------ Megapiranhas, peixe-serra e mergulhadores
class MegaP extends Bicho {
  constructor(x, y, o) { super(x, y, 15, 20, 1.6); Object.assign(this, { cx: x, cy: y, i: (o && o.i) || 0, r: (o && o.r) || 46, esp: 40, vx: 0, vy: 0, raioS: 10 }); this.an = Math.random() * 9; }
  adormecer(n) { super.adormecer(1e9, true); }
  sonar() { if (this.dorme > 0) return; this.est = "foge"; this.t = 0; this.dir = Math.sign(this.x - J.jog.x) || 1; }
  passo() {
    this.t++; this.an += .16 + Math.abs(this.vx) * .05; if (this.pisca > 0) this.pisca--; const j = J.jog, jy = j.y - 13, y = this.y - 10, dx = j.x - this.x, dy = jy - y, v = DIFI[J.dif].vel, D = Math.hypot(dx, dy);
    if (this.dorme > 0) { if (this.y > Mar.sup + 24) nadarPara(this, 0, -.22); if (this.t % 70 === 20 && Math.abs(dx) < 260) J.zzz(this.x, this.y - 22); return; } if (this.tonto > 0) { this.tonto--; this.vx *= .92; nadarPara(this, this.vx, .1); return; }
    if (this.est === "ronda") { const a = this.t * .022 + this.i * 1.4, X = this.cx + Math.cos(a) * this.r * 1.5, Y = this.cy + Math.sin(a * 1.6) * this.r * .7; this.vx = aprox(this.vx, lim((X - this.x) * .05, -1.5, 1.5), .1); this.vy = aprox(this.vy, lim((Y - y) * .05, -1.1, 1.1), .1); nadarPara(this, this.vx, this.vy); if (Math.abs(this.vx) > .2) this.dir = Math.sign(this.vx); if (this.t > this.esp && D < 190 && j.est !== "morto" && J.ents.filter(e => e instanceof MegaP && /mira|bote/.test(e.est)).length < 1 + J.dif && !J.mapa.cheio((j.x + this.x) / 2, (jy + y) / 2)) { this.est = "mira"; this.t = 0; } return; }
    if (this.est === "mira") { this.encara(dx, 0); nadarPara(this, D > 120 ? this.dir * .9 : -this.dir * .4, lim(dy * .03, -.8, .8)); if (this.t > 30 / v) { this.est = "bote"; this.t = 0; this.vx = dx / (D || 1) * 4.1 * v; this.vy = dy / (D || 1) * 3.4 * v; this.dir = Math.sign(this.vx) || 1; Som.fx("splash", .3); } return; }
    if (this.est === "bote") { const b = nadarPara(this, this.vx, this.vy); if (Math.abs(dx) < j.mw + 14 && Math.abs(dy) < j.alt / 2 + 11) { if (j.ferir(7, this.x)) Som.fx("morde"); this.morde = 14; this.sai(-this.dir); } else if (this.t > 36 || b) this.sai(this.dir); return; }
    if (this.morde > 0) this.morde--; this.vx = aprox(this.vx, this.dir * (this.est === "foge" ? 3 : 1.7), .2); this.vy = aprox(this.vy, lim((this.cy - y) * .03, -1, 1), .1); if (nadarPara(this, this.vx, this.vy)) this.dir *= -1; if (this.t > (this.est === "foge" ? 100 : 46)) { this.est = "ronda"; this.t = 0; this.esp = (50 + Math.random() * 60) / v; if (Math.abs(this.x - this.cx) > 200) this.cx = this.x; }
  }
  sai(d) { this.est = "volta"; this.t = 0; this.dir = d || 1; this.vx = d * 2; this.vy = -1; }
  desenhar(c) { let q = Math.floor(this.an) & 1; if (this.dorme > 0) q = 6; else if (this.tonto > 0 || this.pisca > 3) q = 5; else if (this.est === "mira" || this.est === "bote") q = 2; else if (this.morde > 0) q = 3; else if (this.est === "volta" && this.t < 10) q = 4; const x = this.x - c.x + (this.est === "mira" ? (this.t & 2 ? 1 : -1) : 0), y = this.y - 10 - c.y; sprM("megap", q, x, y + (this.dorme > 0 ? Math.sin(this.t * .05) * 2 : 0), this.dir < 0, branco_(this)); if (this.est === "mira" && this.t & 4 && !V.tinta) txt("!", x, y - 24, "verm", 1, "c"); if (Mar.esc > .3 && !V.tinta && !this.dorme) { V.c.fillStyle = "#ffe834"; V.c.fillRect(Math.round(x + this.dir * 9), Math.round(y - 4), 2, 2); } }
}
class SerraP extends Bicho { // fica deitado na areia, com a serra de fora: o sonar acorda ele tonto
  constructor(x, y, o) { super(x, y, 48, 22, 4.5); Object.assign(this, { y0: y, X: x, est: "areia", dir: (o && o.dir) || -1, invulneravel: false, raioS: 30, vx: 0, largo: true }); }
  adormecer(n) { super.adormecer(1e9, true); }
  levar(t, f, d) { if (this.est === "areia") return false; if (/bote/.test(this.est) && t === "dardo") f *= .6; const r = super.levar(t, f, 0); if (r && this.est === "cansa") this.tonto = Math.max(this.tonto, 0); return r; }
  sonar() { if (this.dorme > 0) return; if (this.est === "areia") { this.areia(); this.y -= 26; } this.tonto = 150; this.est = "ronda"; this.t = 0; if (!SerraP.disse) { SerraP.disse = 1; J.aviso(P("O SONAR DEIXOU O PEIXE-SERRA TONTO!", "THE SONAR LEFT THE SAWFISH DIZZY!")); } }
  areia() { Som.fx("areia"); for (const d of [-36, 0, 36]) jorra(this.x + d, this.y - 4, 9, 2, LAMA_S, { tam: 3, vida: 50, g: .05 }); }
  passo() {
    this.t++; this.an += .08 + Math.abs(this.vx) * .03; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, dy = j.y - 13 - (this.y - 11), v = DIFI[J.dif].vel; if (this.dorme > 0) { nadarPara(this, 0, .5); if (this.t % 70 === 20 && Math.abs(dx) < 260) J.zzz(this.x, this.y - 30); return; } if (this.tonto > 0) { this.tonto--; nadarPara(this, 0, .12); if (!this.tonto) { this.est = "ronda"; this.t = 0; } return; }
    if (this.est === "areia") { if (this.t > 60 && Math.abs(dx) < 165 && dy > -190 && j.est !== "morto") { this.est = "sai"; this.t = 0; this.areia(); Som.fx("alerta"); } return; }
    if (this.est === "sai") { this.encara(dx, 0); nadarPara(this, 0, this.t < 26 ? -1.9 : 0); if (this.t > 28) { this.est = "mira"; this.t = 0; } return; }
    if (this.est === "mira") { this.encara(dx, 0); nadarPara(this, Math.abs(dx) < 120 ? -this.dir * 1.1 : 0, lim(dy * .07, -2, 2)); if (this.t > 44 / v) { this.est = "bote"; this.t = 0; this.vx = this.dir * 5 * v; Som.fx("lanca"); this.pego = 0; } return; }
    if (this.est === "bote") { const b = nadarPara(this, this.vx, 0), px = this.x + this.dir * 40; if (this.t % 3 === 0) Mar.bolha(this.x - this.dir * 40, this.y - 11); if (!this.pego && Math.abs(j.x - px) < 44 + j.mw && Math.abs(dy) < 20 && j.ferir(12, this.x, true)) this.pego = 1; if (b) { J.trem(6); Som.fx("quebra"); this.tonto = 130; this.vx = 0; jorra(px + this.dir * 30, this.y - 11, 10, 2, LAMA_S, { tam: 3, g: .05 }); return; } if (this.t > 50) { this.est = "cansa"; this.t = 0; } return; }
    if (this.est === "cansa") { this.vx *= .95; nadarPara(this, this.vx, .1); if (this.t > 80) { this.est = "ronda"; this.t = 0; } return; }
    this.vx = 0; this.encara(dx); nadarPara(this, Math.abs(dx) > 190 ? this.dir * 1.1 : 0, lim(dy * .03, -.7, .7)); if (Math.abs(dx) > 380) { this.est = "areia"; this.t = 0; this.y = J.mapa.chao(Math.round(this.x / T), Math.round((this.y - 20) / T)) * T; } else if (this.t > 60 / v && Math.abs(dx) < 260) { this.est = "mira"; this.t = 0; }
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - 11 - c.y, e = this.est; if (x < -90 || x > V.W + 90) return; if (e === "areia" && !this.dorme) { const k = V.c; k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.round(this.y - c.y - 7)); k.clip(); sprM("serrap", 5, x, y + 4, this.dir < 0); k.restore(); if (!V.tinta) { k.fillStyle = "#a8783c"; for (let i = -40; i < 44; i += 7) k.fillRect(Math.round(x + i), Math.round(this.y - c.y - 7 - (i * 13 % 3)), 6, 3); if (J.t % 110 < 14) Mar.bolha(this.x + this.dir * 30, this.y - 14); } return; }
    const q = this.dorme > 0 ? 7 : this.tonto > 0 ? 6 : e === "mira" ? 2 : e === "bote" ? 3 : e === "cansa" && this.t < 16 ? 4 : Math.floor(this.an) & 1; sprM("serrap", q, x, y, this.dir < 0, branco_(this)); if (e === "mira" && this.t & 4 && !V.tinta) txt("!", x + this.dir * 30, y - 40, "verm", 1, "c"); if (this.tonto > 0 && !V.tinta) for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + this.dir * 16 + Math.cos(J.t * .09 + a) * 22, y - 28 + Math.sin(J.t * .09 + a) * 5, false, { esc: .55 });
  }
}
class Desent { // arpão de desentupidor: gruda no casco e atrasa
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true }); Som.fx("estilingue"); }
  passo() { this.t++; this.x += this.vx; this.y += this.vy; const j = J.jog; if (this.t % 6 === 0) Mar.bolha(this.x, this.y); if (J.mapa.cheio(this.x, this.y) || this.t > 130) { this.morto = true; return; } if (Math.abs(j.x - this.x) < j.mw + 8 && Math.abs(j.y - 13 - this.y) < 20 && j.est !== "morto" && !J.fimT) { this.morto = true; if (j.gruda) { j.gruda(this.x, this.y); j.ferir(3, this.x); } else j.ferir(6, this.x); } }
  levar() { this.morto = true; Som.fx("tapa"); return true; }
  desenhar(c) { sprM("trecoss", 2, this.x - c.x, this.y - c.y, this.vx < 0, { giro: Math.atan2(this.vy, Math.abs(this.vx)) }); }
}
class MergC extends Bicho { // contrabandista de patinete aquático
  constructor(x, y, o) { super(x, y, 18, 44, 2); Object.assign(this, { cy: y, cx: x, humano: true, vx: 0, r: (o && o.r) || 40, dir: -1, luz: 34 }); this.t = Math.random() * 40 | 0; }
  levar(t, f) { if (/cai|sobe|acena/.test(this.est)) return false; this.pisca = 7; this.acum += t === "flash" || t === "rede" ? 9 : f; if (this.acum < this.res) return true; this.est = "cai"; this.t = 0; this.inimigo = false; this.luz = 0; J.nocautes++; J.dormiram++; Som.fx("guarda"); J.novo(sorte(0, 1) < .75 ? new MuniS(this.x, this.y - 20, { q: sorte(0, 1) < .35, desce: 1 }) : new Afunda(this.x, this.y - 20, 11)); return true; }
  sonar() { if (this.est === "ronda" || this.est === "mira") { this.est = "ronda"; this.t = -60; this.susto = 40; } }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.susto > 0) this.susto--; const j = J.jog, dx = j.x - this.x, dy = j.y - 13 - (this.y - 22), v = DIFI[J.dif].vel, e = this.est;
    if (e === "cai") { this.y -= .2; if (this.t % 4 === 0) Mar.bolha(this.x + sorte(-14, 14), this.y - 26); if (this.t > 46) { this.est = "sobe"; this.t = 0; Som.fx("guarda"); } return; } if (e === "sobe") { this.y -= 2.3; if (this.t % 4 === 0) Mar.bolha(this.x + sorte(-8, 8), this.y); if (this.y < Mar.sup + 50) { this.est = "acena"; this.t = 0; Som.fx("splash", .4); } return; } if (e === "acena") { this.y = Mar.sup + 50 + Math.sin(this.t * .1) * 2; if (this.t > 200) this.morto = true; return; }
    this.an += .1; if (this.t % 24 === 0) Mar.bolha(this.x + this.dir * 8, this.y - 44); const perto = Math.abs(dx) < 260 && Math.abs(dy) < 130 && j.est !== "morto";
    if (e === "mira") { this.encara(dx, 0); nadarPara(this, 0, lim(dy * .04, -.9, .9)); const k = Math.round(44 / v); if (this.t === k) { const L = Math.hypot(dx, dy) || 1, s = 3.3 * v; J.novo(new Desent(this.x + this.dir * 32, this.y - 28, dx / L * s, lim(dy / L * s, -1.4, 1.4))); this.tiro = 22; } if (this.tiro > 0) this.tiro--; if (this.t > k + 34) { this.est = "ronda"; this.t = 0; } return; }
    const X = this.cx + Math.sin(this.t * .02) * this.r; this.vx = aprox(this.vx, perto ? (Math.abs(dx) < 110 ? -Math.sign(dx) * 1.3 : 0) : lim((X - this.x) * .04, -1, 1), .06); nadarPara(this, this.vx, lim((this.cy + Math.sin(this.t * .04) * 10 - this.y) * .04, -.8, .8)); if (perto) this.encara(dx); else if (Math.abs(this.vx) > .2) this.dir = Math.sign(this.vx); if (perto && this.t > 70 / v) { this.est = "mira"; this.t = 0; Som.fx("alavanca", .4); }
  }
  desenhar(c) { const e = this.est, t = this.t, x = this.x - c.x, y = this.y - 22 - c.y; let q, g = 0; if (e === "cai") { q = t < 14 ? 4 : 5; if (q === 5) g = (t - 14) * .16; } else if (e === "sobe") q = 6; else if (e === "acena") q = 7; else if (e === "mira") q = this.tiro > 0 ? 3 : 2; else q = this.susto > 0 ? 4 : Math.abs(this.vx) > .35 ? 0 : 1; sprM("mergc", q, x, y, this.dir < 0, Object.assign(branco_(this), g ? { giro: g } : {})); if (e === "mira" && this.t < 44 && this.t & 4 && !V.tinta) txt("!", x, y - 42, "verm", 1, "c"); }
}
class TamborA { // tambor boiando preso no fundo: encostou, estoura
  constructor(x, y) { Object.assign(this, { x, y, y1: y, t: x % 80, mw: 11, alt: 0, largo: true, luz: 26 }); this.f = J.mapa.chao(Math.round(x / T), Math.round(y / T)) * T; }
  partes() { return [[this.x, this.y + 14, 13, 28]]; }
  levar() { if (this.foi) return false; this.estoura(); return true; }
  estoura() { if (this.foi) return; this.foi = 1; this.morto = true; Som.fx("estrondo"); J.trem(8); jorra(this.x, this.y, 20, 3.6, ["#ffce34", "#a8702c", "#ffffff", "#ff8a24"], { tam: 3, vida: 40, g: .04 }); for (let i = 0; i < 16; i++) Mar.bolha(this.x + sorte(-30, 30), this.y + sorte(-26, 26)); const j = J.jog, d = Math.hypot(j.x - this.x, (j.y - 13 - this.y) * 1.6); if (d < 74) { j.ferir(9, this.x, true); j.vx += Math.sign(j.x - this.x) * 1.4; } for (const e of J.ents) if (e !== this && !e.morto) { const D = Math.hypot(e.x - this.x, e.y - 10 - this.y); if (e instanceof TamborA && D < 84) e.pavio = 9; else if (e.inimigo && e.levar && !e.chefe && D < 84) e.levar("choque", 4, Math.sign(e.x - this.x) || 1); } }
  passo() { this.t++; this.y = this.y1 + Math.sin(this.t * .04) * 4; if (this.pavio > 0 && --this.pavio === 0) return this.estoura(); const j = J.jog; if (Math.abs(j.x - this.x) < j.mw + 10 && Math.abs(j.y - 13 - this.y) < 24 && j.est !== "morto" && !(j.inv > 0)) this.estoura(); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -40 || x > V.W + 40) return; for (let i = y + 14; i < this.f - c.y; i += 5) { k.fillStyle = (i | 0) % 10 < 5 ? "#5c6474" : "#2c3444"; k.fillRect(Math.round(x + Math.sin(this.t * .03 + i * .04) * 1.6), Math.round(i), 2, 4); } sprM("trecoss", 3, x, y, false, { giro: Math.sin(this.t * .05) * .1 }); if (!V.tinta && this.t % 40 < 12) halo(x, y - 11, 11, "#ff5734"); }
}
class FugaM { // um contrabandista com três Megapiranhas atrás dele. Uma já levou um pedaço da roupa
  constructor(x, y) { Object.assign(this, { x, y, t: 0, longe: true, largo: true, sempre: true, luz: 0 }); }
  passo() { if (!this.on) { if (J.jog.x > this.x - 60) { this.on = 1; this.x = J.cam.x + V.W + 50; Som.fx("guarda"); } return; } this.t++; this.x -= 3.1; if (this.t % 4 === 0) Mar.bolha(this.x + sorte(-10, 60), this.y + sorte(-12, 12)); if (this.t === 70) Som.fx("guarda"); if (this.t > 260) this.morto = true; }
  desenhar(c) { if (!this.on) return; const x = this.x - c.x, y = this.y - c.y + Math.sin(this.t * .1) * 5; sprM("mergc", 6, x, y, true, { giro: 1.35 }); [[64, -8, 7], [98, 10, 2], [126, -14, 0]].forEach(([d, h, q], i) => sprM("megap", q || (this.t >> 2) & 1, x + d + Math.sin(this.t * .2 + i) * 5, y + h, true)); }
}
class ToraQ { // tronco caído: a gente desvia, o boto atravessa
  constructor(x, y) { Object.assign(this, { x, y, largo: true, sempre: true, tr: 0 }); this.pôr(CHEIO); some(J.mapa, this.a, this.b, 15, 3); }
  get a() { return Math.round(this.x / T - 7.5); } get b() { return Math.round(this.y / T - 1.5); }
  pôr(v) { for (let i = 0; i < 15; i++) for (let k = 0; k < 3; k++) J.mapa.pôr(this.a + i, this.b + k, v); }
  quebra() { if (this.foi) return; this.foi = 1; this.pôr(VAZIO); this.morto = true; Som.fx("quebra"); Som.fx("pedra"); J.trem(13); Ctl.vibra(120); for (let i = -3; i < 4; i++) jorra(this.x + i * 32, this.y, 9, 3.4, i & 1 ? RAIZ : MADEIRA, { tam: 4, vida: 70, g: .05 }); }
  passo() { }
  desenhar(c) { if (this.foi) return; spr("obj_igapo2", 7, this.x - c.x, this.y - c.y + 47); }
}
class RaizA { // arco de raízes: o boto grandão esbarra e se enrola
  constructor(x, y) { Object.assign(this, { x, y, largo: true, sempre: true, naFrente: true, tr: 0 }); }
  passo() { if (this.tr > 0) this.tr--; }
  desenhar(c) { if (V.tinta) return; spr("obj_igapo", 1, this.x - c.x + (this.tr & 2 ? 2 : 0), this.y - c.y + 6, false, { esc: 1.15 }); }
}

// ------------------------------------------------------------------ o boto gigante (Pebanista): primeiro ele caça a gente
const estalos = (e, a, n) => { if (e.t % (n || 26) === 1) Som.fx("estalo", a || .1); };
function ondasSom(x, y, dir, t, cor, alc) { // arcos de som saindo da testa dele
  const k = V.c; for (let i = 0; i < 5; i++) { const r = ((t * 3.4 + i * 34) % 170) + 10; if (r > (alc || 170)) continue; k.fillStyle = cor || "#ffe8b0"; for (let a = -9; a <= 9; a++) { const g = a * .052; k.fillRect(Math.round(x + dir * Math.cos(g) * r), Math.round(y + Math.sin(g) * r), 2, 2); } }
}
class PebanC {
  constructor(x, y, o) { Object.assign(this, { x: -9999, y, x0: x, fim: o.fim * T, t: 0, an: 0, est: "espera", sempre: true, largo: true, grande: true, pisca: 0, dir: 1, giro: 0, lento: 0, raioS: 60, corre: false, passou: new Set() }); }
  partes() { return this.est === "caca" || this.est === "bote" ? [[this.x, this.y + 22, 70, 44], [this.x + 78, this.y + 12, 34, 26]] : []; }
  levar(t, f) { this.pisca = 6; this.lento = Math.max(this.lento, t === "flash" || t === "rede" ? 90 : 16); if (t === "rede") Som.fx("peban2"); return true; }
  sonar() { if (this.est === "caca" || this.est === "bote") { this.est = "caca"; this.t = 0; this.lento = 84; Som.fx("peban"); if (!this.disse) { this.disse = 1; J.aviso(P("O SONAR ATRAPALHA ELE! CONTINUE!", "THE SONAR SLOWS IT DOWN! KEEP GOING!")); } } }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, t = this.t, e = this.est, m = J.mapa; if (e === "espera") { if (j.x > this.x0 && j.est !== "morto") { this.est = "vulto"; this.t = 0; Som.musica("suspense"); J.aviso(P("SILÊNCIO... ATÉ AS PIRANHAS SUMIRAM.", "SILENCE... EVEN THE PIRANHAS ARE GONE.")); for (const q of J.ents) if (q instanceof MegaP || q instanceof MergC) if (Math.abs(q.x - j.x) < 900) q.morto = true; } return; }
    if (e === "vulto") { estalos(this, .1, 44); if (t > 250 || j.x > this.x0 + 24 * T) { this.est = "caca"; this.t = 0; this.x = j.x - V.W * .58 - 130; this.y = j.y - 20; this.corre = true; J.perseg = this; Som.fx("peban", 1); J.trem(8); Som.musica("cacaboto"); J.aviso(window.CELULAR ? P("ATRÁS DE VOCÊ! ACELERE E DESVIE DOS TRONCOS!", "BEHIND YOU! SPEED UP AND DODGE THE LOGS!") : P("ATRÁS DE VOCÊ! TURBO NA TECLA C, E DESVIE DOS TRONCOS!", "BEHIND YOU! TURBO WITH KEY C, AND DODGE THE LOGS!")); } return; }
    if (e === "preso") { this.y += Math.sin(t * .3) * .3; if (t % 40 === 0) { Som.fx("peban2", .5); Mar.bolha(this.x + 90, this.y); } return; } if (j.est === "morto") { this.x += .6; this.an += .06; return; }
    const d = j.x - this.x, base = [1.9, 2.02, 2.14][J.dif]; if (this.lento > 0) this.lento--; let v = this.lento > 0 ? .7 : base + (d > 330 ? 1.6 : d > 262 ? .5 : 0); this.an += .06 + v * .035; estalos(this, .1, 30);
    if (e === "bote") { v = this.lento ? .7 : t < 22 ? base + 1.9 : 1; if (t === 22) { Som.fx("morde"); J.trem(4); if (j.x - 66 < this.x + 112 && Math.abs(j.y - 13 - this.y) < 40) j.ferir(12, this.x, true); } if (t > 74) { this.est = "caca"; this.t = 0; } } else if ((t > 60 && d < 222 || t > 150 && d < 336) && !this.lento) { this.est = "bote"; this.t = 0; Som.fx("peban", .5); }
    this.x += v; const dy = lim((j.y - 13 - this.y) * .05, -1.9, 1.9); this.y = lim(this.y + dy, Mar.sup + 46, m.h * T); this.giro = aprox(this.giro, lim(dy * .13, -.25, .25), .02); if (d < 96) { j.vx = Math.max(j.vx, 3); j.ferir(12, this.x, true); } if (t % 5 === 0) Mar.bolha(this.x - 80, this.y + sorte(-14, 14));
    for (const q of J.ents) { if (q instanceof ToraQ && !q.foi && this.x + 96 > q.x - 100) { q.quebra(); this.lento = 46; Som.fx("peban2", .3); } else if (q instanceof RaizA && !this.passou.has(q) && this.x + 60 > q.x - 90) { this.passou.add(q); q.tr = 50; this.lento = 110; J.trem(9); Som.fx("quebra"); jorra(q.x - 60, this.y, 22, 3, RAIZ, { tam: 3, vida: 60, g: .04 }); if (!this.dr) { this.dr = 1; J.aviso(P("ELE SE ENROLOU NAS RAÍZES! VAI, VAI!", "IT GOT TANGLED IN THE ROOTS! GO, GO!")); } } }
    if (this.x + 104 > this.fim) { this.x = this.fim - 104; this.est = "preso"; this.t = 0; this.corre = false; J.perseg = null; J.trem(16); Ctl.vibra(220); Som.fx("estrondo"); Som.fx("peban2"); jorra(this.fim, this.y, 30, 3.6, MADEIRA, { tam: 4, vida: 70, g: .05 }); for (const q of J.ents) if (q instanceof ArvoreS && Math.abs(q.x - this.fim) < 60) q.tr = 40; Som.musica(FASES[J.id].musica); J.aviso(P("O BICO DELE FICOU PRESO NO TRONCO! AGORA!", "ITS SNOUT IS STUCK IN THE TREE! NOW IS YOUR CHANCE!")); }
  }
  desenhar(c) {
    const e = this.est, t = this.t; if (e === "espera") return; if (e === "vulto") { if (V.tinta) return; const k = t / 250; V.tinta = "#0c2420"; sprM("peban", (t >> 4) & 3, V.W + 120 - k * (V.W + 260), 84 + Math.sin(t * .03) * 12, true, { esc: .62, alfa: .55 }); V.tinta = null; return; }
    const x = this.x - c.x, y = this.y - c.y, q = e === "preso" ? 12 : e === "bote" ? (t < 22 ? 5 : 6) : this.lento > 30 ? 10 : Math.floor(this.an) & 3; sprM("peban", q, x + (e === "preso" && t % 40 < 14 ? Math.sin(t) * 2 : 0), y, false, Object.assign(branco_(this), { giro: e === "preso" ? 0 : this.giro })); if (V.tinta) return; if (e === "caca" && x < 40 && J.t & 8) alertaKrono(1, y);
  }
}

// ------------------------------------------------------------------ e depois a gente enfrenta ele em água aberta
class OndaC { // a água que a cauda empurra: passe por cima, por baixo, ou atravesse no turbo
  constructor(x, y, vx) { Object.assign(this, { x, y, vx, t: 0, proj: true, sempre: true }); Som.fx("onda", .5); }
  passo() { this.t++; this.x += this.vx; this.h = Math.min(52, 20 + this.t * .7); const j = J.jog; if (this.t > 260) this.morto = true; if (Math.abs(j.x - this.x) < j.mw + 6 && Math.abs(j.y - 13 - this.y) < this.h + 6 && !(j.imp > 18)) { if (j.ferir(12, this.x - this.vx * 6, true)) j.vx = this.vx * 1.2; } if (this.t % 3 === 0) Mar.bolha(this.x, this.y + sorte(-this.h, this.h)); }
  desenhar(c) { if (V.tinta) return; const k = V.c, X = this.x - c.x, Y = this.y - c.y, s = Math.sign(this.vx); for (let n = 0; n < 4; n++) { k.fillStyle = ["#ffffff", "#ffe8b0", "#e0a860", "#a8702c"][n]; for (let a = -1; a <= 1; a += .05) k.fillRect(Math.round(X + s * (Math.cos(a * 1.3) * 26 - 26 - n * 7)), Math.round(Y + a * (this.h || 20) * (1 - n * .08)), 4 - (n >> 1), 3); } }
}
class GritoO { // o grito que embaralha o leme
  constructor(x, y) { Object.assign(this, { x, y, t: 0, r: 20, proj: true, sempre: true }); }
  passo() { this.t++; this.r += 5.4; if (this.r > 420) this.morto = true; const j = J.jog, d = Math.hypot(j.x - this.x, j.y - 13 - this.y); if (!this.foi && Math.abs(d - this.r) < 26) { this.foi = 1; j.ferir(8, this.x); if (j.embaralha) j.embaralha([90, 125, 150][J.dif]); } }
  desenhar(c) { if (V.tinta) return; const k = V.c; for (let i = 0; i < 4; i++) { const r = this.r - i * 11; if (r < 4) continue; k.fillStyle = ["#ffffff", "#ff9ad0", "#e0509c", "#7c2c74"][i]; const n = Math.round(r * .9); for (let a = 0; a < n; a++) { const g = a / n * 6.283, w = Math.sin(g * 14 + this.t * .6) * 5; k.fillRect(Math.round(this.x - c.x + Math.cos(g) * (r + w)), Math.round(this.y - c.y + Math.sin(g) * (r + w)), 2, 2); } } }
}
class GalhoC { // galho que se solta quando ele bate na árvore
  constructor(x, y) { Object.assign(this, { x, y, t: 0, vy: .3, g: Math.random() * 6, proj: true }); }
  passo() { this.t++; this.vy = Math.min(1.7, this.vy + .025); this.y += this.vy; this.x += Math.sin(this.t * .05) * .5; const j = J.jog; if (Math.abs(j.x - this.x) < 16 + j.mw && Math.abs(j.y - 13 - this.y) < 22 && j.ferir(9, this.x)) this.morto = true; if (J.mapa.cheio(this.x, this.y) || this.t > 460) this.morto = true; }
  desenhar(c) { const k = V.c, f = window.ARTE.spr.obj_igapo2 && window.ARTE.spr.obj_igapo2[7], im = IMT("obj_igapo2"); if (!f || !im || V.tinta) return; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y)); k.rotate(this.g + this.t * .02); k.drawImage(im, f[0] + 46, f[1], 52, 60, -26, -30, 52, 60); k.restore(); }
}
class PebanB {
  constructor(x, y) { const d = J.dif; Object.assign(this, { x: x + 260, y, vx: 0, vy: 0, t: 0, an: 0, dir: -1, est: "espera", chefe: true, inimigo: true, sempre: true, largo: true, grande: true, pisca: 0, dorme: 0, seq: 0, mw: 80, alt: 0, raioS: 70, giro: 0, nome: P("PEBANISTA, O BOTO GIGANTE", "PEBANISTA, THE GIANT DOLPHIN"), caiu: P("ELE DORMIU! SUBA E SIGA ATÉ A VILA!", "IT IS ASLEEP! SURFACE AND HEAD FOR THE VILLAGE!"), vidaMax: [30, 54, 60][d] }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || this.est === "espera"; } get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; } get cab() { return this.x + this.dir * 62; }
  vai(e) { this.est = e; this.t = 0; }
  acorda() { this.x = J.trava[0] - 230; this.y = 21 * T; this.dir = 1; this.vai("entra"); for (const e of J.ents) if (e instanceof PebanC) e.morto = true; Som.fx("quebra"); Som.fx("estrondo"); for (let i = 0; i < 5; i++) jorra(J.trava[0] + 6, (17 + i * 2.4) * T, 7, 3.6, MADEIRA, { tam: 4, vida: 80, g: .03 }); }
  partes() { const e = this.est; return e === "fundo" ? (this.t > 92 && this.t < 160 ? [[this.x, this.y + 90, 30, 180]] : []) : [[this.x - this.dir * 10, this.y + 24, 74, 48], [this.x + this.dir * 82, this.y + 14, 34, 28]]; }
  levar(t, f) {
    if (/espera|entra/.test(this.est) || this.vd <= 0) return false; if (/flash|rede/.test(t)) { this.pisca = 8; if (t === "rede" && J.t < this.rasga) { if (this.est !== "preso") J.aviso(P("ELE RASGOU A REDE! ESPERE UM POUCO.", "IT TORE THE NET! WAIT A MOMENT.")); return true; } this.rasga = J.t + 840; if (this.est !== "preso" && this.est !== "fundo") { this.vai("tonta"); this.longo = -40; } return true; } this.vd -= Math.min(f, 3) * (/preso|tonta/.test(this.est) ? 1.5 : .45); this.pisca = 7; if (t !== "dardo") Som.fx("acerto");
    if (!this.meia && this.vd < this.vidaMax * .55) { this.meia = 1; J.novo(new Afunda(lim(J.jog.x - J.jog.dir * 40, J.trava[0] + 90, J.trava[1] - 90), Mar.sup + 20, 7)); }
    if (this.vd <= 0) { this.vd = 0; this.vai("dorme"); this.dorme = 1e9; this.inimigo = false; J.solto = true; J.dormiram++; Som.fx("peban"); J.cena = false; J.foco = null; J.jog.emb = 0; J.chefeCaiu(); } return true;
  }
  sonar() {
    if (this.vd <= 0) return; if (this.est === "grito") { this.vai("tonta"); this.longo = 60; Som.fx("peban2"); J.trem(6); J.aviso(P("O SONAR EMBARALHOU ELE! ATIRE AGORA!", "THE SONAR SCRAMBLED IT! SHOOT NOW!")); } else if (this.est === "fundo" && this.t < 92) this.vi = 40;
  }
  anda(tx, ty, v) { this.vx = aprox(this.vx, lim((tx - this.x) * .02, -v, v), .08); this.vy = aprox(this.vy, lim((ty - this.y) * .03, -1.6, 1.6), .08); this.x += this.vx; this.y += this.vy; this.an += .05 + Math.abs(this.vx) * .035; }
  morde(d) { const j = J.jog, y = j.y - 13; if (Math.abs(j.x - (this.x + this.dir * 84)) < 26 + j.mw && Math.abs(y - this.y) < 30) return j.ferir(d, this.x, true); if (this.est === "bote" && Math.abs(j.x - this.x) < 60 + j.mw && Math.abs(y - this.y) < 32) return j.ferir(Math.round(d * .7), this.x, true); return false; }
  bate(X) { J.trem(14); Som.fx("estrondo"); Som.fx("quebra"); Ctl.vibra(170); jorra(X, this.y, 26, 3.2, MADEIRA, { tam: 3, vida: 60, g: .04 }); jorra(X, Mar.sup + 20, 18, 3, FOLHAS, { tam: 2, vida: 120, g: .015 }); for (const q of J.ents) if (q instanceof ArvoreS && Math.abs(q.x - X) < 50) q.tr = 34; const j = J.jog; for (let i = 0; i < this.furia + 1; i++) J.novo(new GalhoC(lim(j.x + sorte(-130, 130), J.trava[0] + 90, J.trava[1] - 90), Mar.sup + 6 - i * 30)); if (!this.disse) { this.disse = 1; J.aviso(P("O BICO FICOU PRESO DE NOVO! ATIRE AGORA!", "THE SNOUT IS STUCK AGAIN! SHOOT NOW!")); } }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.vi > 0) this.vi--; const j = J.jog, t = this.t, e = this.est, F = this.furia, v = DIFI[J.dif].vel * (1 + F * .07), dx = j.x - this.x, A = J.trava, jy = j.y - 13;
    if (e === "espera") return; if (e === "dorme") { this.giro *= .95; if (t > 70 && this.y > Mar.sup + 38) this.y -= .7; if (t % 60 === 30) J.zzz(this.x + this.dir * 40, this.y - 30); return; } if (!A) return;
    if (J.t % (J.dif > 1 ? 260 : 300) === 0 && J.ents.filter(q => q instanceof MuniS && !(q.some > 0) && q.x > A[0] && q.x < A[1]).length < 2) { const r = j.balas[1] < 3 && Math.random() < .5; if (r || j.balas[0] < 26) J.novo(new MuniS(lim(j.x + sorte(-120, 120), A[0] + 90, A[1] - 90), Mar.sup + 14, { q: r, desce: 1 })); } const S = Mar.sup + 50, FU = 33 * T, y0 = lim(jy, S, FU), L = [A[0] + 150, A[1] - 150], livre = e !== "fundo"; if (livre) this.giro = aprox(this.giro, lim(this.vy * .12, -.3, .3), .03);
    if (e === "entra") { J.cena = true; J.foco = { x: lim(this.x + 60, A[0] + V.W / 2, A[1] - V.W / 2) }; this.an += .1; estalos(this, .1, 24); if (this.x < A[1] - 200) { this.x += 4.6; if (t % 4 === 0) Mar.bolha(this.x - 80, this.y + sorte(-14, 14)); j.vx = aprox(j.vx, 0, .1); if (Math.abs(dx) < 90) j.vy = aprox(j.vy, jy > this.y ? 1.4 : -1.4, .12); } else { if (this.dir > 0) { this.dir = -1; Som.fx("onda", .5); } this.urro = (this.urro || 0) + 1; if (this.urro === 12) { Som.fx("peban"); J.trem(10); } if (this.urro > 86) { J.cena = false; J.foco = null; this.vai("ronda"); J.aviso(P("QUANDO ELE MIRAR, SAIA DA FRENTE! ELE VAI BATER NA ÁRVORE.", "WHEN IT AIMS, GET OUT OF THE WAY! IT WILL HIT THE TREE.")); } } return; }
    if (e === "ronda") {
      const tx = lim(dx > 0 ? j.x - 230 : j.x + 230, L[0], L[1]); this.anda(tx, y0, 1.8 * v); if (Math.abs(dx) > 50 || t > 50) this.dir = Math.sign(dx) || this.dir; estalos(this, .1, 40); if (Math.abs(dx) < 148 && Math.abs(jy - this.y) < 40 && t > 34) return this.vai("bocada");
      if (t > (76 - F * 14) / v) { const l = [["mira", "cauda", "mira", "fundo"], ["mira", "grito", "cauda", "mira", "fundo"], ["grito", "mira", "fundo", "grito", "cauda", "mira"]][F]; const n = l[this.seq++ % l.length]; this.vai(n); this.pego = 0; if (n === "mira" || n === "fundo") Som.fx("peban2"); if (n === "mira") this.seg = F > 0 && Math.random() < .5 ? 1 : 0; } return;
    }
    if (e === "bocada") { this.vx *= .9; this.vy *= .9; this.x += this.vx; this.y += this.vy; if (t < 20) this.y += lim((y0 - this.y) * .06, -1.4, 1.4); if (t === 26) { Som.fx("morde"); this.x += this.dir * 16; this.morde(16); } if (t > 48) this.vai("volta"); return; }
    if (e === "volta") { this.anda(lim(this.x - this.dir * 60, L[0], L[1]), y0, 1.1); if (t > 40 / v) this.vai("ronda"); return; }
    if (e === "mira") { this.vy *= .8; this.dir = t < 30 ? Math.sign(dx) || this.dir : this.dir; if (t < 36) this.y += lim((y0 - this.y) * .09, -2.6, 2.6); this.x = lim(this.x - this.dir * .6, A[0] + 60, A[1] - 60); estalos(this, 0, 8); if (t > 58 / v) { this.vai("bote"); this.vx = this.dir * 6.5 * v; this.vy = 0; Som.fx("peban"); } return; }
    if (e === "bote") {
      this.x += this.vx; this.an += .2; if (t % 3 === 0) Mar.bolha(this.x - this.dir * 60, this.y + sorte(-16, 16)); if (!this.pego && this.morde(J.dif > 1 ? 18 : 21)) { this.pego = 1; Som.fx("morde"); } const X = this.dir > 0 ? A[1] - 46 : A[0] + 46; if ((this.x + this.dir * 104 - X) * this.dir < 0) return; this.x = X - this.dir * 104; this.vx = 0;
      if (this.seg) { this.seg = 0; this.vai("vira"); Som.fx("onda", .5); J.trem(4); } else { this.bate(X); this.vai("preso"); } return;
    }
    if (e === "vira") { if (t === 20) this.dir *= -1; if (t > 14 && t < 40) this.y += lim((y0 - this.y) * .09, -2.6, 2.6); if (t % 6 === 0) estalos({ t: 1 }, 0); if (t > 56 / v) { this.vai("bote"); this.pego = 0; this.vx = this.dir * 6.8 * v; Som.fx("peban"); } return; }
    if (e === "preso") { this.vx = this.vy = 0; if (t % 22 === 0) { Mar.bolha(this.cab, this.y - 8); Som.fx("peban2", .6); } if (t > [178, 152, 134][J.dif]) { this.vai("volta"); Som.fx("quebra"); jorra(this.x + this.dir * 100, this.y, 12, 2.6, MADEIRA, { tam: 3, g: .04 }); this.x -= this.dir * 14; } return; }
    if (e === "tonta") { this.vx *= .95; this.y = lim(this.y + .15, S, FU); if (t > [170, 148, 132][J.dif] + (this.longo || 0)) { this.longo = 0; this.vai("ronda"); } return; }
    if (e === "cauda") { this.vx *= .9; this.vy *= .9; if (t < 24) { this.dir = Math.sign(dx) || this.dir; this.y += lim((y0 - this.y) * .07, -2, 2); } const s = this.dir; if (t === 36) J.novo(new OndaC(this.x + s * 84, this.y, s * 2.9 * v)); if (t === 62 && F > 0) J.novo(new OndaC(this.x + s * 84, lim(this.y + (jy < this.y ? -74 : 74), S, FU), s * 3.2 * v)); if (t === 40 && !this.disC) { this.disC = 1; J.aviso(P("ONDA DA CAUDA! PASSE POR CIMA, POR BAIXO OU NO TURBO!", "TAIL WAVE! GO OVER, UNDER, OR TURBO THROUGH IT!")); } if (t > (F > 0 ? 92 : 70)) this.vai("ronda"); return; }
    if (e === "fundo") { // mergulha, some e sobe na vertical debaixo da gente
      if (t < 46) { this.giro = aprox(this.giro, .5, .04); this.x += this.dir * 1.6; this.y += 4.4; return; } if (t === 46) { this.ax = j.x; Som.fx("peban2"); } if (t < 92) { if (t < 80) this.ax = lim(aprox(this.ax, j.x, 2.4), A[0] + 70, A[1] - 70); this.x = this.ax; if (t % 3 === 0) Mar.bolha(this.ax + sorte(-24, 24), Math.min(J.cam.y + V.H, 36 * T) - 6); this.y = J.mapa.h * T + 150; if (!this.disF && t === 50) { this.disF = 1; J.aviso(P("ELE VEM DE BAIXO! SAIA DE CIMA DAS BOLHAS!", "IT IS COMING FROM BELOW! MOVE AWAY FROM THE BUBBLES!")); } return; }
      if (t === 92) { this.y = Math.min(J.cam.y + V.H + 120, 44 * T); this.giro = -1.42; Som.fx("peban"); this.pego = 0; } if (t < 160) { this.y -= 6.6 * v; if (!this.pego && Math.abs(j.x - this.x) < 26 + j.mw && Math.abs(jy - this.y) < 96 && j.ferir(19, this.x, true)) this.pego = 1; if (this.y < Mar.sup + 66) { this.y = Mar.sup + 66; this.t = 160; Som.fx("splash"); J.trem(9); for (let i = 0; i < 12; i++) J.fx(12, this.x + sorte(-60, 60), Mar.sup, { vy: -1.6, vida: 24 }); } return; }
      this.giro = aprox(this.giro, 0, .06); this.y += 1.1; if (t > 192) { this.vai("tonta"); this.longo = -50; } return;
    }
    if (e === "grito") { this.vx *= .9; this.vy *= .9; this.dir = Math.sign(dx) || this.dir; const n = Math.round(96 / Math.min(1.15, v)); if (t % 9 === 0) Som.fx("estalo", 0); if (t === 6 && !this.disG) { this.disG = 1; J.aviso(window.CELULAR ? P("ELE VAI GRITAR! USE O SONAR AGORA!", "IT IS ABOUT TO SCREAM! USE THE SONAR NOW!") : P("ELE VAI GRITAR! SONAR AGORA, TECLA E!", "IT IS ABOUT TO SCREAM! SONAR NOW, KEY E!")); } if (t === n) { Som.fx("peban2"); Som.fx("peban", 1); J.trem(8); J.novo(new GritoO(this.cab, this.y - 8)); } if (t > n + 30) { this.pego = 0; this.seg = 0; this.vai("mira"); } }
  }
  desenhar(c) {
    const e = this.est, t = this.t; if (e === "espera") return; if (e === "fundo" && t >= 46 && t < 92) { if (J.t & 8 && !V.tinta) { txt("!", Math.round(this.ax - c.x), V.H - 34, "verm", 1, "c"); } if (this.vi > 0 && !V.tinta) { V.tinta = "#74ffe8"; sprM("peban", 0, this.ax - c.x, V.H - 40, false, { giro: -1.4, alfa: .5 }); V.tinta = null; } return; }
    let q = Math.floor(this.an) & 3, vira = this.dir < 0; if (this.vd <= 0) q = t < 60 ? 14 : 15; else if (e === "entra" && this.urro) q = 8; else if (e === "mira") q = t < 14 ? 7 : 4; else if (e === "bote") q = this.pego ? 6 : 5; else if (e === "bocada") q = t < 22 ? 4 : t < 28 ? 5 : 6; else if (e === "vira") q = t < 26 ? 7 : 4; else if (e === "preso") q = this.pisca > 3 ? 10 : 12; else if (e === "tonta") q = this.pisca > 3 ? 10 : 11; else if (e === "cauda") { if (t < 24 || t > 78) q = 7; else { q = 9; vira = !vira; vira = this.dir < 0; } } else if (e === "fundo") q = t < 46 ? 13 : t < 160 ? 5 : 13; else if (e === "grito") q = 8;
    const x = this.x - c.x + ((e === "mira" && t & 2) || (e === "preso" && t % 44 < 16 && t & 2) ? 2 : 0), y = this.y - c.y + (this.vd > 0 ? Math.sin(J.t * .05) * 2 : Math.sin(J.t * .03) * 2), o = Object.assign(branco_(this), { giro: q === 13 ? this.giro - .6 : this.giro }); sprM("peban", q, x, y, vira, o); if (V.tinta) return;
    if (e === "mira" && t > 8) ondasSom(this.cab - c.x + this.dir * 40, this.y - c.y, this.dir, t, J.t & 4 ? "#ff8a5c" : "#ffe8b0"); if (e === "mira" && t & 4) txt("!", x, y - 56, "verm", 1, "c"); if (e === "grito" && t < 96) { const r = 14 + Math.round(t / 6) + (t & 2); halo(this.cab - c.x - this.dir * 10, y - 16, r + 8, "#ff9ad0"); if (J.t & 8) txt(P("SONAR!", "SONAR!"), x, y - 64, "ouro", 1, "c"); }
    if (e === "tonta") for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + this.dir * 60 + Math.cos(J.t * .08 + a) * 34, y - 44 + Math.sin(J.t * .08 + a) * 8, false, { esc: .7 }); if (/entra|ronda/.test(e) && t % 40 < 20) ondasSom(this.cab - c.x + this.dir * 40, y, this.dir, t % 40, "#ffe8b0", 70);
  }
}

Object.assign(CRIAR, {
  motors: e => new MotorS(e.X, e.Y, e), cascoo: e => new CascoO(e.X, e.Y), alof: e => jaPassou(e, () => new AloF(e.X, e.Y, e)) || new Nada_(), subcais: e => new SubCais(e.X, e.Y),
  postoa: e => new PostoA(e.X, e.Y), faunar: e => new FaunaR(e.X, e.Y, e), arvores: e => new ArvoreS(e.X, e.Y, e), caixas: e => new CaixaS(e.X, e.Y, e), munis: e => new MuniS(e.X, e.Y, e), mata: e => new Mata(e.X, e.Y, e), megap: e => new MegaP(e.X, e.Y, e), serrap: e => new SerraP(e.X, e.Y, e), mergc: e => new MergC(e.X, e.Y, e), tambora: e => new TamborA(e.X, e.Y), fugam: e => jaPassou(e, () => new FugaM(e.X, e.Y)) || new Nada_(), toraq: e => new ToraQ(e.X, e.Y), raiza: e => new RaizA(e.X, e.Y), pebanc: e => jaPassou(e, () => new PebanC(e.X, e.Y, e)) || new Nada_()
});

Object.assign(CONSTRUIR, {
  sub() { // em terra
    const W = 296, H = 60, Q = 44, M = 42, m = new Mapa(W, H, "estaleiro"); m.ini = [4, Q]; m.fim = [285, Q]; m.cor = AGUA_IGARAPE; m.cacos = MADEIRA; m.depois = "igapo"; m.fimMax = 84;
    m.trechos = [{ x0: 0, x1: 238, terra: "estaleiro", cen: "estaleiro", p0: 0, p1: 238 }, { x0: 238, x1: W, terra: "trapiche", cen: "igarape", p0: 238, p1: W, dy: Q * T }];
    m.metas = [[24, M], [46, Q], [66, Q], [84, Q - 3], [90, Q, "b0"], [118, Q], [126, Q, "b1"], [146, Q], [160, Q], [182, Q], [196, Q], [236, Q], [262, Q], [276, Q]];
    m.terreno([[0, Q], [14, Q], [18, M], [32, M], [36, Q], [40, Q]]).terreno([[48, Q], [280, Q]]).agua(40, 47, Q + 1).agua(280, W - 1, Q + 1);
    const de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), es = de("estaleiro"), dc = de("doca"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, solta = (y, ...l) => { for (const [x, k, d] of l) e("capan", x, y, { k, dir: d || -1 }); };
    const chapas = (x, y) => { es(3, x, y); nada(x, y - 2, 5); }, palha = (x, y) => { es(5, x, y); nada(x, y - 3, 7); }, pilha = (x, y) => { dc(6, x, y); nada(x - 1.4, y - 2, 2); nada(x + 1, y - 3, 3); }, tambores = (x, y) => { dc(5, x, y); nada(x, y - 2, 3); }, andaime = (x, y, w) => m.plat(x, y, w, "estaleiro");

    // 1. a trilha: o rastro do caminhão
    e("aviso", 6, Q, { raio: 40, txt: P("O RASTRO DO CAMINHÃO TERMINA AQUI. ESCUTA... É BARULHO DE SOLDA!", "THE TRUCK TRACKS END HERE. LISTEN... THAT IS WELDING!") }); es(7, 9.5, Q - 3.4); chapas(13, Q); it([[13, Q - 3, 0], [21, M, 11], [29, M, 17]]); for (const [x, y, c] of [[8.4, Q, 1], [10, Q, 0]]) e("compye", x, y, { come: c }); e("natur", 22, M - 4, { n: "borboleta" });
    solta(Q, [17.4, 1]); solta(M, [28, 4]); es(4, 24, M); e("perereca", 33, M); m.plat(42, Q, 5, "doca"); it([[44.4, Q - 3, 16]]); e("espreita", 44, Q + 1, { n: "enguia", x0: 40, x1: 47, fundo: 40, per: .8 }); e("garcap", 38, Q); e("posto", 51, Q);
    e("aviso", 53, Q, { raio: 40, txt: P("A SOLDADORA SOLTA FAGULHA PELO CHÃO. PULE!", "THE WELDER SENDS SPARKS ALONG THE GROUND. JUMP!") }); es(1, 57, Q); nada(57, Q - 2, 3); solta(Q, [62, 9]); it([[57, Q - 3, 11], [60, Q, 0]]);

    // 2. as jaulas
    andaime(67, Q - 3, 7); andaime(74, Q - 6, 7); palha(83.5, Q); solta(Q, [72, 10], [79, 1]); solta(Q - 6, [79, 4]); it([[69, Q - 3, 0], [76, Q - 6, 17], [77.6, Q - 6, 11], [83.4, Q - 3, 9]]); e("viveiro", 86.6, Q, { n: 6 });
    e("jaulap", 93, Q, { n: "zuni", ate: 122, premio: [1, 11], txt: P("O ZUNICERATOPS ESTÁ SOLTO! CORRA ATRÁS DELE!", "ZUNICERATOPS IS FREE! RUN AFTER IT!") }); e("cerca", 101, Q, { id: "b0", w: 5, h: 8, f: "doca", q: 1, premio: [0, 17] }); solta(Q, [106, 1], [109, 8], [112, 2], [115, 10]); it([[108, Q - 3.4, 11], [111, Q - 3.4, 17]]); e("tapej", 110, Q - 8, { cor: "tapeja" });
    e("posto", 119, Q); e("jaulap", 128, Q, { n: "bashan", ate: 146, premio: [7], txt: P("O BASHANOSSAURO ABRE CAMINHO COM O RABO!", "BASHANOSAURUS CLEARS THE WAY WITH ITS TAIL!") }); pilha(123.4, Q); it([[124.4, Q - 4, 11]]); e("cerca", 136, Q, { id: "b1", w: 5, h: 8, f: "doca", q: 1, premio: [0] }); solta(Q, [140, 9], [143, 7]);

    // 3. a oficina: por cima do casco ou por baixo
    e("cascoo", 164, Q); andaime(144, Q - 3, 5); it([[146, Q - 3, 0]]); e("aviso", 146, Q, { raio: 50, txt: P("ELES ESTÃO CONSTRUINDO OUTRO! DÁ PARA PASSAR POR CIMA.", "THEY ARE BUILDING ANOTHER ONE! YOU CAN WALK ON TOP.") }); e("motors", 157, Q - 14.6, { l: 104 }); e("motors", 166, Q - 14.6, { l: 100, fase: 2 }); e("motors", 173.6, Q - 14.4, { l: 104, fase: 4 });
    it([[156, Q - 7.6, 11], [161.6, Q - 7.6, 17], [167, Q - 7.6, 16], [170, Q - 7.6, 11], [155, Q, 9], [172, Q, 1]]); solta(Q, [153, 10], [163, 3], [174, 9]); chapas(179.4, Q); es(4, 183, Q); es(2, 186.4, Q); solta(Q, [186, 10], [189.6, 5]); tambores(192, Q); it([[179.4, Q - 3, 0], [192, Q - 3, 7]]); e("posto", 196, Q);

    // 4. o filhote de Alossauro
    es(6, 212.8, Q); e("alof", 217, Q, { x0: 200, x1: 234 }); m.plat(203, Q - 3, 5, "estaleiro"); m.plat(226, Q - 3, 5, "estaleiro"); it([[205, Q - 3, 0], [228, Q - 3, 1]]);
    // 5. o cais
    e("tronco", 238, Q); e("posto", 242.6, Q); it([[244, Q, 7], [245.4, Q, 0]]); dc(3, 249, Q); nada(249, Q - 6, 6); dc(7, 254, Q); pilha(258, Q); tambores(268, Q); dc(7, 273, Q); dc(1, 263.4, Q); nada(263.4, Q - 4, 5); solta(Q, [253, 6], [260.6, 2], [270.6, 9], [276, 10]); it([[259, Q - 4, 11], [263.4, Q - 5, 17], [268, Q - 3, 0], [249, Q - 7, 16], [275, Q, 1]]); e("garcap", 273, Q - 2.4); e("soco", 254, Q - 2.2);
    e("aviso", 266, Q, { raio: 50, txt: P("OLHA SÓ... UM SUBMARINO COM BOCA DE TUBARÃO! É NOSSO.", "LOOK AT THAT... A SUBMARINE WITH A SHARK MOUTH! IT IS OURS NOW.") }); e("subcais", 284.7, Q + .5); dc(4, 293.4, Q + 1.7); e("saida", 285, Q, { invis: 1 });
    return m;
  },
  igapo() { // debaixo d'água
    Submarino.disse = FaunaR.disse = CaixaS.disse = SerraP.disse = 0;
    const W = 488, H = 50, S = 10, m = new Mapa(W, H, "igapo"); Object.assign(m, { nado: true, igapo: true, sub: true, suave: true, nivel: S, ini: [8, 14], fim: [479, 14.4], correntes: [], cacos: RAIZ, breus: [[150, 226, .93], [226, 402, .3]] });
    m.metas = [[26, 22], [60, 24], [92, 30], [120, 24], [146, 28], [164, 34], [190, 36], [214, 34], [240, 25], [262, 25], [286, 25], [297, 22], [312, 19], [328, 24], [353, 26], [365, 25], [376, 23], [385, 24], [396, 26], [467, 17]];
    m.terreno([[0, 29], [16, 29], [22, 26], [34, 26], [42, 34], [64, 34], [70, 31], [80, 31], [86, 37], [104, 37], [110, 34], [122, 34], [126, 36], [146, 36], [152, 42], [176, 42], [182, 39], [190, 39], [198, 43], [218, 43], [226, 39], [250, 39], [256, 36], [274, 36], [278, 38], [286, 38], [296, 28], [302, 28], [312, 38], [336, 38], [344, 30], [356, 30], [364, 38], [456, 38], [476, 18], [W, 18]]);
    m.bloco(87, 7, 15, 6).bloco(88, 13, 12, 5).bloco(90, 18, 8, 4).bloco(92, 22, 4, 2).bloco(150, 7, 76, 5).bloco(152, 12, 72, 5).bloco(154, 17, 68, 5).bloco(157, 22, 62, 4).bloco(169, 26, 7, 2).bloco(171, 28, 4, 3).bloco(198, 26, 9, 3).bloco(200, 29, 5, 3); // barrancos que descem da margem: o de 156 a 220 é o teto do fundo escuro
    const o = (n, x, y, q) => m.obj(n, x, y, Object.assign({ f: "igapo" }, q)), p = (n, x, y, q) => m.obj(n, x, y, Object.assign({ f: "igapo2" }, q)), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) if (typeof q === "string") e("munis", x, y, { q: q === "r" }); else e("item", x, y, { q }); }, arv = (...l) => { for (const [x, q] of l) e("arvores", x, m.chao(x, S + 2), q || {}); }, galho = (...l) => { for (const x of l) e("mata", x, S - .3, { f: "igapo2", q: 0, bal: .05 }); }, planta = (...l) => { for (const x of l) o(5, x, m.chao(x, S + 2) + .4); }, chao = (n, x, q) => (n > 9 ? p(n - 10, x, m.chao(x, S + 12) + .3, q) : o(n, x, m.chao(x, S + 12) + .3, q));

    // 1. a mata alagada, com sol: aprender a pilotar
    arv([3], [17, { vira: 1 }], [36], [55, { vira: 1 }], [68]); galho(12, 24, 46, 61); for (const x of [30, 50]) p(1, x, S + 8.7); e("toraq", 27, 17.5); chao(3, 12); chao(2, 48); chao(7, 58); planta(8, 21, 32, 45, 52, 63); m.obj(4, 6, S + 1, { f: "doca" });
    e("aviso", 8, 14, { raio: 60, ry: 200, txt: window.CELULAR ? P("B: MÍSSIL OU REDE. A: TROCA A ARMA. C: TURBO. E TEM O SONAR!", "B: MISSILE OR NET. A: SWITCH WEAPON. C: TURBO. AND THE SONAR!") : P("X: MÍSSIL OU REDE. Z: TROCA A ARMA. C: TURBO. E: SONAR.", "X: MISSILE OR NET. Z: SWITCH WEAPON. C: TURBO. E: SONAR.") }); e("aviso", 21, 20, { raio: 40, ry: 300, txt: P("AS CAIXAS QUE BOIAM TÊM MÍSSEIS E REDES PARA O SUBMARINO!", "THE FLOATING CRATES HOLD MISSILES AND NETS FOR THE SUB!") });
    e("faunar", 22, 22, { n: "tartaruga", r: 6 }); e("faunar", 40, 28, { n: "peixeboi", r: 7, dir: 1 }); e("faunar", 42.6, 30.4, { n: "filhote", r: 7, dir: 1 }); e("faunar", 58, 20, { n: "boto", r: 8 }); e("faunar", 61, 23, { n: "boto", r: 8, d: 2, s: .9 }); e("faunar", 50, 31, { n: "pirarara", r: 5 }); e("faunar", 34, 23.6, { n: "arraia", r: 5 });
    it([[17, 20, "m"], [24, 23, "r"], [33, 21, "m"], [27, 13.6, 11], [27, 23, 17], [44, 22, 11], [52, 28, "m"], [57, 24, "r"], [66, 22, "m"], [62, 16, 17]]); e("caixas", 47.6, 34, { q: [11, "m", 9] }); e("aviso", 40, 24, { raio: 30, ry: 300, txt: P("TEM COISA ESCONDIDA NO FUNDO. TENTE O SONAR!", "SOMETHING IS HIDDEN DOWN THERE. TRY THE SONAR!") });

    // 2. piranhas, tambores e mergulhadores
    e("postoa", 72, 26); arv([78, { vira: 1 }], [103], [116, { vira: 1 }], [134], [143]); galho(74, 84, 108, 125, 138); p(1, 112, S + 8.7); chao(4, 97); chao(2, 120); chao(13, 131); chao(16, 139); planta(76, 88, 101, 113, 124, 136, 145); p(2, 127, S + 5.6);
    for (let i = 0; i < 3; i++) e("megap", 82 + i * 1.6, 20 + i * 1.4, { i }); e("tambora", 91, 30); e("tambora", 96, 27.4); e("tambora", 101, 32); e("mergc", 107, 24); for (let i = 0; i < 3; i++) e("megap", 113 + i * 1.6, 28 - i * 1.4, { i }); e("toraq", 119, 19); e("mergc", 125, 30); e("mergc", 131, 20); e("fugam", 136, 27); for (let i = 0; i < 4; i++) e("megap", 140 + i * 1.5, 24 + (i & 1) * 3, { i }); e("tambora", 134, 24); e("faunar", 110, 16, { n: "ariranha", r: 7 }); e("faunar", 128, 15, { n: "tucuxi", r: 9 });
    it([[76, 22, "m"], [80, 27, "r"], [88, 28, "m"], [94, 34, 11], [94, 25, 17], [100.6, 24.5, "m"], [105, 34, "m"], [110, 27, "r"], [116, 31, "m"], [119, 15, 16], [121, 30, 11], [124, 24, "m"], [129, 33, 7], [130, 28.6, "m"], [137, 19, "r"], [142, 33, "m"], [146, 32, 11], [147, 27, "m"]]);

    // 3. o fundo escuro: farol, ossos e peixes-serra
    e("postoa", 149, 28); e("aviso", 154, 34, { raio: 40, ry: 400, txt: P("QUE ESCURO! O SONAR MOSTRA O QUE O FAROL NÃO VÊ.", "SO DARK! THE SONAR SHOWS WHAT THE HEADLIGHT CANNOT.") }); for (const x of [89, 98.6]) e("mata", x, 17.6, { f: "igapo2", q: 0, bal: .04 }); for (const x of [159, 166, 179, 187, 195, 209, 216]) e("mata", x, 25.6, { f: "igapo2", q: 0, bal: .04 }); chao(6, 186); chao(4, 172, { vira: 1 }); chao(4, 207); chao(7, 178); chao(15, 193); chao(3, 213); planta(157, 169, 181, 199, 211); p(6, 176, 41.6);
    e("serrap", 168, 42, { dir: -1 }); e("serrap", 200.6, 43, { dir: -1 }); e("serrap", 211, 43, { dir: -1 }); for (let i = 0; i < 2; i++) e("megap", 183 + i * 1.6, 31 + i, { i }); e("mergc", 204, 37); e("tambora", 179, 34); e("tambora", 190, 33); e("caixas", 163, 42, { q: [11, "m"] }); e("caixas", 189, 39, { q: [7, "r", 17] }); e("caixas", 215, 43, { q: ["m", 16, "r"] }); it([[157, 33, "m"], [166, 37, "m"], [172.4, 35, 11], [175.6, 38, "r"], [183, 35, "m"], [186, 33, 17], [194, 38, "m"], [203, 40, "m"], [208, 31, 11], [210, 37, "r"], [219, 39, "m"]]); e("faunar", 160, 39, { n: "arraia", r: 6 });

    // 4. a caçada: troncos no alto, no meio e no fundo, dois morros e um aperto entre barrancos
    e("postoa", 222, 32); it([[224, 34, 7], [226, 34, "m"], [227, 29, "r"]]); arv([229], [241, { vira: 1 }], [254], [267, { vira: 1 }], [279], [308, { vira: 1 }], [322], [335, { vira: 1 }], [348], [362, { vira: 1 }], [375], [387, { perto: 1 }]); galho(232, 246, 258, 272, 284, 305, 318, 332, 345, 358, 371); planta(233, 247, 262, 275, 299, 316, 331, 350, 368, 381); chao(2, 236); chao(7, 251); chao(15, 270); chao(3, 321); chao(4, 333); chao(6, 370);
    m.bloco(287, 7, 16, 5).bloco(289, 12, 12, 3).bloco(291, 15, 7, 2); for (const x of [290, 299]) e("mata", x, 14.6, { f: "igapo2", q: 0, bal: .04 });
    e("pebanc", 229, 26, { fim: 387 }); e("toraq", 247, 21); e("toraq", 259, 29.5); e("toraq", 273, 19); e("raiza", 252, 37.6); e("raiza", 283, 38.2); e("toraq", 313, 24); e("toraq", 328, 31); e("toraq", 328, 16.8); e("raiza", 341, 33.6); e("toraq", 353, 20); e("tambora", 366, 21); e("tambora", 366.6, 28); e("raiza", 366, 38.2); e("toraq", 376, 28);
    it([[247, 16.6, 11], [247, 27, 17], [240, 27, "m"], [259, 24, 11], [262.6, 20, "m"], [273, 26, 17], [280, 29, "m"], [286, 24, 11], [295, 22, 7], [304, 20, 11], [304, 25, "m"], [313, 18, 17], [320, 24, 11], [328, 24, "m"], [337, 27, "r"], [343, 24, 11], [348, 26, "m"], [353, 26, 17], [361, 26, "m"], [371, 23, 11], [383, 24, "m"]]);

    // 5. água aberta: o boto gigante
    e("postoa", 395, 24); it([[396, 21, 7], [398, 25, "m"], [401, 21, "r"], [402, 27, "m"]]); arv([408.8, { vira: 1 }], [422, { fundao: 1 }], [434, { fundao: 1, vira: 1 }], [453.2]); galho(414, 430, 446); chao(4, 418); chao(2, 430); chao(3, 442); planta(412, 425, 437, 449);
    e("arenab", 406, 24, { x0: 406, x1: 456, musica: "chefeboto", chefe: (x, y) => new PebanB(x, y) });
    // 6. a vila: palafitas e canoas
    p(4, 475.4, 18.6); p(4, 484.6, 18.6); m.obj(4, 461, S + 1, { f: "doca" }); m.obj(4, 472, S + 1.1, { f: "doca", vira: 1 }); p(2, 465, S + 6); it([[464, 20, 11], [469, 16, 17]]); e("faunar", 466, 18, { n: "boto", r: 6 }); e("faunar", 470, 15, { n: "boto", r: 6, d: 3 }); e("saida", 0, 0, { invis: 1 });
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
