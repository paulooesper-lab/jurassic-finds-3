// Fase 12: o Mar Escuro. O narcossubmarino passa por baixo da ilha: minissubmarinos, boia de alarme, Tullimonstrum que bebe a luz do farol, colunas que cantam com o sonar e a Opabinia, que só se vê pelos cinco olhos
"use strict";
Object.assign(PLAT_Q, { escuro: 2 }); Object.assign(SOBRA, { escuro: 3 }); ESCURAS.escuro = 1;
const LODO_E = ["#8ca0b0", "#5c7488", "#c4d4dc", "#3c5064"], VERDE_E = ["#b4ff3c", "#5ce03c", "#eaffb4"], FERRO_E = ["#6c747c", "#3c444c", "#a4acb4", "#c8a434"], PRETO_E = ["#1c1c24", "#2c2c38", "#101018"];
const luzE = (x, y, r, cor, a) => { const k = V.c; k.save(); k.globalCompositeOperation = "lighter"; k.fillStyle = cor; for (const [q, f] of [[1, .13], [.68, .16], [.38, .26]]) { k.globalAlpha = f * (a || 1); k.beginPath(); k.arc(Math.round(x), Math.round(y), Math.max(1, r * q), 0, 7); k.fill(); } k.restore(); }; // brilho em camadas, sem tapar o desenho
const longeE = (e, d) => Math.abs(e.x - J.cam.x - V.W / 2) > V.W / 2 + (d || 60);

// ------------------------------------------------------------------ o narcossubmarino: casco remendado, farol forte e quem pilota na janelinha
class NarcoEs extends Submarino {
  passo(k, ap) { if (this.farolT > 0 && --this.farolT === 0) { Som.fx("clique"); J.aviso(P("O FAROL VOLTOU!", "THE HEADLIGHT IS BACK!")); } super.passo(k, ap); }
  janela(c) { // o rosto aparece no vidro
    const n = J.quem, A = window.ARTE.spr[n], f = A && A[8], im = IMT(n); if (!f || !im) return; if (NarcoEs.cx == null || NarcoEs.de !== n) { NarcoEs.de = n; NarcoEs.cx = f[4]; try { const [cv, k] = novaTela(f[2], 11); k.drawImage(im, f[0], f[1], f[2], 11, 0, 0, f[2], 11); const d = k.getImageData(0, 0, f[2], 11).data; let s = 0, m = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 90) { s += (i >> 2) % f[2]; m++; } if (m) NarcoEs.cx = Math.round(s / m); } catch (e) { } }
    c.save(); c.beginPath(); c.rect(7, -18, 11, 8); c.clip(); c.fillStyle = "#4c5a5c"; c.fillRect(7, -18, 11, 8); c.fillStyle = "#6c7c74"; c.fillRect(7, -18, 11, 2); c.drawImage(im, f[0] + NarcoEs.cx - 6, f[1], 12, 11, 7, -18 + ((this.t >> 4) & 1 && Math.abs(this.vx) > .5 ? 1 : 0), 12, 11); c.restore(); c.fillStyle = "rgba(255,255,255,.45)"; for (let i = 0; i < 3; i++) c.fillRect(9 + i, -13 - i, 1, 1);
  }
  desenhar(cam) {
    if (this.inv > 0 && this.est !== "dor" && this.est !== "morto" && (this.inv >> 1) & 1) return; const c = V.c, x = Math.round(this.x - cam.x), y = Math.round(this.y - 13 - cam.y + Math.sin(this.t * .05) * 1.3), A = window.ARTE.spr.narco, co = Math.cos(this.vg * Math.PI), a = Math.abs(co), meio = a < .62, ruim = this.vida / this.vidaMax < .3 || this.est === "morto"; if (!A) return;
    const q = meio ? 5 : ruim ? 6 : this.giro > .12 ? 3 : this.giro < -.12 ? 4 : Math.floor(this.an * 3 + this.t * .12) % 3, f = A[q], im = V.tinta ? tinta("narco", V.tinta) : IMT("narco"); if (!f || !im) return; const sx = meio ? .74 + a * .3 : .66 + a * .34, g = q === 3 ? this.giro - .2 : q === 4 ? this.giro + .2 : q === 6 ? this.giro - .16 : this.giro;
    c.save(); c.translate(x, y); c.scale(co < 0 ? -sx : sx, 1); c.rotate(g * a + (this.est === "dor" ? Math.sin(this.t * .9) * .05 : 0)); c.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -f[5], f[2], f[3]); if (!V.tinta && q < 3 && a > .9) this.janela(c); c.restore(); if (V.tinta) return;
    if (this.est !== "morto" && !(this.farolT > 0)) luzE(x + Math.round(co * (meio ? 56 : 66)), y - 6 + Math.round(this.giro * 60 * a), meio ? 34 : 24, "#ffe070"); if (this.farolT > 0 && this.farolT & 16) txt(P("SEM FAROL!", "NO HEADLIGHT!"), x, y - 46, "verm", 1, "c"); if (ruim && this.t % 9 === 0) Mar.bolha(this.x - this.dir * 20, this.y - 8);
    if (this.falaT > 0 && this.est !== "morto" && !(J.avisoT > 0)) balao(x + this.dir * 20, y - 34, this.falaS);
  }
}
{ const d = MissilS.prototype.desenhar; MissilS.prototype.desenhar = function (c) { if (!J.mapa.narco) return d.call(this, c); sprM("narco", 7, this.x - c.x, this.y - c.y, this.dir < 0, { giro: this.g * this.dir }); }; }

// ------------------------------------------------------------------ os mercenários lá embaixo
class MinaEs extends TamborA { // presa na corrente, ou solta pelo minissubmarino
  constructor(x, y, o) { super(x, y); this.o = o || {}; if (this.o.solta) { this.vx = this.o.vx || 0; this.vida = 330; } this.luz = 26; }
  passo() { if (this.o.solta) { this.y1 += .22; this.vx *= .97; this.x += this.vx; if (J.mapa.cheio(this.x, this.y1 + 14)) this.y1 -= .22; if (--this.vida < 60 && this.vida % 12 === 0) Som.fx("mini", .4); if (this.vida <= 0) return this.estoura(); } super.passo(); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -40 || x > V.W + 40) return; if (!this.o.solta) for (let i = y + 12; i < this.f - c.y; i += 5) { k.fillStyle = (i | 0) % 10 < 5 ? "#5c6474" : "#2c3444"; k.fillRect(Math.round(x + Math.sin(this.t * .03 + i * .04) * 1.6), Math.round(i), 2, 4); } sprM("minisub", 6, x, y + 5, false, { giro: Math.sin(this.t * .05) * .1, esc: 1.25 }); }
  brilha(c) { if (this.t % 40 < 14 || this.vida < 60 && this.t & 4) luzE(this.x + 4 - c.x, this.y - 8 - c.y, 10, "#ff3c28"); }
}
class MiniEs extends Bicho { // minissubmarino: um agarra, o outro larga mina
  constructor(x, y, o) { super(x, y, 24, 44, 2.6); Object.assign(this, { cx: x, cy: y, k: (o && o.k) || 0, r: ((o && o.r) || 4) * T, vx: 0, vy: 0, luz: 40, dir: -1, esp: 70, raioS: 20, inimigo: true }); this.t = x % 50 | 0; if (o && o.caca) this.est = "cerca"; }
  partes() { return this.est === "cai" ? [] : [[this.x, this.y + 2, 27, 46]]; }
  levar(t, f) { if (this.est === "cai") return false; this.pisca = 7; this.acum += t === "flash" || t === "rede" ? 9 : f; if (this.acum < this.res) { Som.fx("lataria", .3); return true; } espera_(this, "cai"); this.inimigo = false; this.luz = 0; J.nocautes++; J.dormiram++; J.pontos += 10; Som.fx("quebra"); Som.fx("vidro", .3); jorra(this.x, this.y - 22, 16, 2.6, FERRO_E, { tam: 3, vida: 50, g: .03 }); if (sorte(0, 1) < .7) J.novo(new MuniS(this.x, this.y - 20, { q: sorte(0, 1) < .35, desce: 1 })); return true; }
  sonar() { if (/ronda|cerca|arma/.test(this.est)) { espera_(this, "zonzo"); Som.fx("nao", .4); if (!MiniEs.disse) { MiniEs.disse = 1; J.aviso(P("O SONAR EMBARALHA OS MINISSUBMARINOS!", "THE SONAR SCRAMBLES THE MINI-SUBS!")); } } }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, y = this.y - 22, dy = j.y - 13 - y, a = Math.abs(dx), v = vel_(), e = this.est; if (this.t % 26 === 0) Mar.bolha(this.x - this.dir * 30, y);
    if (e === "cai") { this.y -= .5; this.x += Math.sin(this.t * .1) * .4; if (this.t % 4 === 0) Mar.bolha(this.x + sorte(-18, 18), this.y - 24); if (this.t > 150) this.morto = true; return; }
    if (e === "zonzo") { nadarPara(this, 0, .15); if (this.t > 90) espera_(this, "cerca"); return; } const viu = a < 250 && Math.abs(dy) < 130 && j.est !== "morto" && !J.fimT;
    if (e === "arma") { if (this.t < 26) this.encara(dx, 6); nadarPara(this, -this.dir * .5, lim(dy * .06, -1.2, 1.2)); if (this.t > 40 / v) { espera_(this, "bote"); this.vx = this.dir * 4.8 * v; this.pegou = 0; Som.fx("nada"); Som.fx("maquina", .4); } return; }
    if (e === "bote") { const b = nadarPara(this, this.vx, lim(dy * .02, -.5, .5)); this.vx *= .985; if (!this.pegou && a < 26 + j.mw && Math.abs(dy) < 30 && j.ferir(8, this.x)) { this.pegou = 1; Som.fx("jaula"); j.vx = this.dir * 2.6; } if (b || this.t > 46) { espera_(this, "volta"); this.vx = 0; } return; }
    if (e === "larga") { nadarPara(this, -this.dir * .7, -.3); if (this.t === 24) { Som.fx("alavanca"); J.novo(new MinaEs(this.x + this.dir * 26, this.y - 8, { solta: 1, vx: this.dir * 2.2 })); if (!MinaEs.disse) { MinaEs.disse = 1; J.aviso(P("ELE SOLTOU UMA MINA! ACERTE DE LONGE.", "IT DROPPED A MINE! HIT IT FROM AFAR.")); } } if (this.t > 60) espera_(this, "volta"); return; }
    if (e === "volta") { nadarPara(this, -Math.sign(dx) * 1.3, lim((this.cy - this.y) * .02, -.6, .6)); if (this.t > 60) { espera_(this, viu ? "cerca" : "ronda"); this.esp = 90 / v; } return; }
    if (e === "cerca") { if (!viu) return espera_(this, "ronda"); this.encara(dx, 8); this.vx = aprox(this.vx, a > 170 ? this.dir * 1.5 : a < 118 ? -this.dir * 1.5 : 0, .07); this.vy = aprox(this.vy, lim(dy * .04, -1.2, 1.2), .08); nadarPara(this, this.vx, this.vy); if (this.t > this.esp && a < 200 && Math.abs(dy) < 50 && !J.calmos && !J.ents.some(q => q !== this && q instanceof MiniEs && /arma|bote/.test(q.est))) { espera_(this, this.k ? "larga" : "arma"); Som.fx("alerta", .6); } return; }
    const X = this.cx + Math.sin(this.t * .016) * this.r; this.vx = aprox(this.vx, lim((X - this.x) * .05, -1.2, 1.2), .06); if (Math.abs(this.vx) > .2) this.dir = Math.sign(this.vx); nadarPara(this, this.vx, lim((this.cy + Math.sin(this.t * .04) * 8 - this.y) * .05, -.8, .8)); if (viu && this.t > 20) { espera_(this, "cerca"); this.esp = 60; }
  }
  desenhar(c) { const e = this.est, x = this.x - c.x + (e === "arma" && this.t & 2 ? 1 : 0), y = this.y - 22 - c.y; if (x < -60 || x > V.W + 60) return; const q = e === "cai" ? 5 : e === "zonzo" ? 4 : e === "arma" ? 3 : e === "bote" ? (this.pegou ? 3 : 2) : this.t >> 3 & 1; sprM("minisub", q, x, y, this.dir < 0, Object.assign(branco_(this), e === "cai" ? { giro: Math.sin(this.t * .07) * .3, alfa: this.t > 110 ? 1 - (this.t - 110) / 40 : 1 } : {})); }
  brilha(c) { if (this.est === "cai" || longeE(this)) return; const x = this.x - c.x, y = this.y - 22 - c.y; luzE(x + this.dir * 22, y - 2, this.est === "arma" ? 34 : 20, "#ff3c28"); if (this.est === "arma" && this.t & 4) txt("!", x, y - 42, "verm", 1, "c"); }
}
class BoiaEs { // boia de alarme: quem passa perto chama reforço
  constructor(x, y) { Object.assign(this, { x, y, y1: y, t: x % 60, est: 0, luz: 46, mw: 12, alt: 26, inimigo: true, largo: true }); this.f = J.mapa.chao(Math.round(x / T), Math.round(y / T)) * T; }
  partes() { return this.est === 2 ? [] : [[this.x, this.y + 14, 13, 28]]; }
  levar() { if (this.est === 2) return false; this.est = 2; this.t = 0; this.inimigo = false; this.luz = 0; Som.fx("lataria"); Som.fx("clique"); J.pontos += 5; jorra(this.x, this.y, 10, 2, ["#ffd834", "#a8842c"], { tam: 3, vida: 40, g: .04 }); return true; }
  passo() { this.t++; this.y = this.y1 + Math.sin(this.t * .04) * 4; if (this.est === 2) { this.y1 += .6; if (this.t > 160) this.morto = true; return; } const j = J.jog, D = Math.hypot(j.x - this.x, j.y - 13 - this.y); if (!this.est && D < 104 && j.est !== "morto") { this.est = 1; Som.fx("sirenep"); J.aviso(P("BOIA DE ALARME! VEM MINISSUBMARINO AÍ!", "ALARM BUOY! MINI-SUBS INCOMING!")); const e = J.novo(new MiniEs(J.cam.x + V.W + 50, this.y + 20, { caca: 1 })); e.esp = 110; } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -40 || x > V.W + 40) return; if (this.est < 2) for (let i = y + 12; i < this.f - c.y; i += 5) { k.fillStyle = (i | 0) % 10 < 5 ? "#8a7a4c" : "#5c4a28"; k.fillRect(Math.round(x + Math.sin(this.t * .03 + i * .04) * 1.6), Math.round(i), 1, 4); } sprM("minisub", 7, x, y, false, { giro: this.est === 2 ? this.t * .02 : Math.sin(this.t * .04) * .12, esc: 1.15 }); }
  brilha(c) { if (this.est === 2) return; const x = this.x - c.x, y = this.y - c.y; if (this.est ? this.t & 8 : this.t % 60 < 24) luzE(x, y - 12, this.est ? 22 : 14, this.est ? "#ff3c28" : "#4cff6c"); if (!this.est) anel(x, y, 104, this.t % 30 < 4 ? "#2c7c4c" : "#143c28"); }
}

// ------------------------------------------------------------------ os bichos que brilham
class MedEs { // água-viva acesa: encostou, dá choque
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, q: o && o.l ? 2 : 0, r: ((o && o.r) || 3) * T, t: x * 3 % 200 | 0, luz: o && o.l ? 30 : 50, mw: 18, alt: 34, inimigo: true, largo: true }); }
  partes() { return this.dorme ? [] : [[this.x, this.y + 18, 20, 36]]; }
  levar() { if (this.dorme) return false; this.dorme = 1; this.inimigo = false; this.t = 0; this.luz = 0; Som.fx("gosma", .4); J.dormiram++; J.pontos += 3; return true; }
  passo() { this.t++; const j = J.jog; if (this.dorme) { this.y += .3; if (this.t > 120) this.morto = true; return; } this.y = this.y0 + Math.sin(this.t * .012) * this.r; if (Math.abs(j.x - this.x) < 14 + j.mw && Math.abs(j.y - 13 - this.y) < 26 && j.est !== "morto" && j.ferir(6, this.x)) { Som.fx("choque"); J.fx(2, j.x, j.y - 14, { vida: 10 }); } }
  desenhar(c) { if (longeE(this)) return; sprM("fauna_escuro", this.q + (this.t % 70 < 35 ? 0 : 1), this.x - c.x, this.y - c.y, false, { alfa: this.dorme ? Math.max(0, .8 - this.t / 150) : .95, giro: Math.sin(this.t * .03) * .12 }); }
  brilha(c) { if (this.dorme || longeE(this)) return; this.desenhar(c); luzE(this.x - c.x, this.y - 6 - c.y, (this.q ? 28 : 46) + Math.round(Math.sin(this.t * .09) * 4), this.q ? "#c85c14" : "#1c8cc8"); }
}
class PescaEs extends NadaRc { // peixe-pescador: a luzinha parece um emblema. Não é
  constructor(x, y, o) { super(x, y, 20, 26, 2, o); this.est = "isca"; this.luz = 15; this.raioS = 12; this.dir = -1; }
  sonar() { if (this.fora) return; this.tonto = 120; Som.fx("alerta", .3); if (!PescaEs.disse) { PescaEs.disse = 1; J.aviso(P("AQUILO NÃO ERA EMBLEMA! O SONAR ASSUSTA O PEIXE-PESCADOR.", "THAT WAS NO EMBLEM! THE SONAR SPOOKS THE ANGLERFISH.")); } }
  partes() { return [[this.x, this.y + 2, 24, 32]]; }
  passo() {
    if (this.parado()) { this.est = "isca"; return; } const j = J.jog, dx = j.x - this.x, dy = j.y - 13 - (this.y - 13), v = vel_(), e = this.est; this.an += .06;
    if (e === "abre") { this.encara(dx, 4); nadarPara(this, 0, lim(dy * .05, -1, 1)); if (this.t > 30 / v) { espera_(this, "bote"); const L = Math.hypot(dx, dy) || 1; this.vx = dx / L * 4.4 * v; this.vy = dy / L * 2.6 * v; this.pegou = 0; Som.fx("nada"); } return; }
    if (e === "bote") { const b = nadarPara(this, this.vx, this.vy); if (!this.pegou && Math.abs(dx) < 20 + j.mw && Math.abs(dy) < 28 && j.ferir(9, this.x)) { this.pegou = 1; Som.fx("morde"); } if (b || this.t > 28) espera_(this, "volta"); return; }
    if (e === "volta") { nadarPara(this, lim((this.x0 + this.x1) / 2 - this.x, -1.1, 1.1), lim((this.y0 - this.y) * .04, -1, 1)); if (this.t > 110) espera_(this, "isca"); return; } nadarPara(this, 0, lim((this.y0 + Math.sin(this.t * .03) * 6 - this.y) * .05, -.5, .5)); this.encara(dx, 40); if (this.t > 30 && this.perto(126, 70) && !J.calmos) { espera_(this, "abre"); Som.fx("alerta", .5); }
  }
  desenhar(c) { if (longeE(this)) return; const e = this.est, q = this.dorme > 0 ? 7 : /abre|bote/.test(e) && !this.tonto ? 6 : 4 + (Math.floor(this.an * 2) & 1); sprM("fauna_escuro", q, this.x - c.x + (e === "abre" && this.t & 2 ? 1 : 0), this.y - 13 - c.y, this.dir < 0, branco_(this)); }
  brilha(c) { if (this.dorme > 0 || longeE(this)) return; const x = this.x + this.dir * 21 - c.x, y = this.y - 28 - c.y, k = V.c; luzE(x, y, 22 + (this.t >> 3 & 3), "#e8a428"); k.fillStyle = "#fff0b0"; k.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 4); }
}
class TulliEs extends Tulli { // bebe a luz do farol
  constructor(x, y, o) { super(x, y, o); this.luz = 34; this.mw = 20; }
  passo() {
    if (this.est !== "suga" || this.fora) return super.passo(); this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, dy = j.y - 13 - (this.y - 7);
    if (this.t === 3 && Math.abs(dx - this.dir * 34) < 30 + j.mw && Math.abs(dy) < 28 && j.ferir(4, this.x)) { j.farolT = [150, 220, 280][J.dif]; Som.fx("gosma"); Som.fx("clique"); this.cheio = 200; if (!TulliEs.disse) { TulliEs.disse = 1; J.aviso(P("O TULLIMONSTRUM BEBEU A LUZ DO FAROL! USE O SONAR PARA ENXERGAR.", "THE TULLIMONSTRUM DRANK THE HEADLIGHT! USE THE SONAR TO SEE.")); } } if (this.t > 26) { espera_(this, "ronda"); this.desc = 170; }
  }
  desenhar(c) { if (longeE(this)) return; const e = this.est, q = this.dorme > 0 ? 7 : this.tonto > 0 ? 6 : e === "arma" ? 4 : e === "suga" ? 5 : Math.floor(this.an * 2) & 3; sprM("tullig", q, this.x - c.x + (e === "arma" && J.t & 2 ? 1 : 0), this.y - 7 - c.y, this.dir < 0, branco_(this)); }
  brilha(c) { if (this.cheio > 0) this.cheio--; if (this.dorme > 0 || longeE(this)) return; this.desenhar(c); luzE(this.x - c.x, this.y - 7 - c.y, (this.cheio ? 52 : 32) + (this.t >> 3 & 3), this.cheio ? "#e8c040" : "#2c9c24"); }
}
class IctioEs { // vinte metros de bicho manso atravessando a tela
  constructor(x, y, o) { Object.assign(this, { x, y, o, on: 0, t: 0, dir: o.dir || -1, longe: true, largo: true, sempre: true }); }
  passo() { const j = J.jog; if (!this.on) { if (Math.abs(j.x - this.x) > 6 * T || j.est === "morto") return; this.on = 1; this.X = J.cam.x + V.W / 2 - this.dir * (V.W / 2 + 260); Som.fx("ictio"); J.aviso(P("SHASTASSAURO! VINTE METROS... E SÓ QUER PASSAR.", "SHASTASAURUS! SIXTY FEET LONG... AND JUST PASSING BY.")); return; } this.t++; this.X += this.dir * 1.25; if (this.t % 60 === 0 && this.t < 420) J.trem(1); if (this.t % 8 === 0) Mar.bolha(this.X - this.dir * 180, this.y + sorte(-20, 20)); if (this.t === 200) Som.fx("ictio", .5); if ((this.X - J.cam.x - V.W / 2) * this.dir > V.W / 2 + 300) this.morto = true; }
  desenhar(c) { if (this.on) sprM("ictio", [0, 1, 2, 1][this.t >> 5 & 3], this.X - c.x, this.y - c.y + Math.sin(this.t * .02) * 7, this.dir < 0); }
}
class OdobeEs { // Odobenocetops: mansinho, de um dente comprido. Quando ouve o sonar, cava a areia e acha coisa
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, x0: x, q: o.q || ["m"], t: 0, est: 0, dir: -1, an: 0, raioS: 30, largo: true, luz: 34 }); this.f = J.mapa.chao(Math.round(x / T), Math.round(y / T)) * T; }
  sonar() { if (this.est) return; this.est = 1; this.t = 0; Som.fx("golfinho"); if (!OdobeEs.disse) { OdobeEs.disse = 1; J.aviso(P("O ODOBENOCETOPS RESPONDEU! ELE SABE ONDE TEM COISA ENTERRADA.", "THE ODOBENOCETOPS ANSWERED! IT KNOWS WHERE THINGS ARE BURIED.")); } }
  passo() {
    this.t++; const j = J.jog; this.an += .05; if (this.est === 0) { this.x = this.x0 + Math.sin(this.t * .008) * 44; this.dir = Math.cos(this.t * .008) > 0 ? 1 : -1; this.y = this.y0 + Math.sin(this.t * .03) * 8; if (Math.abs(j.x - this.x) < 90 && !this.oi) { this.oi = 1; Som.fx("golfinho", .5); } return; }
    if (this.est === 1) { this.y = aprox(this.y, this.f - 34, 2.4); if (this.y >= this.f - 36) { if (this.t % 6 === 0) { Som.fx("areia", .2); jorra(this.x + this.dir * 30, this.f - 4, 6, 2.2, LODO_E, { tam: 3, vida: 40, g: .04 }); } this.cv = (this.cv || 0) + 1; if (this.cv > 70) { this.est = 2; this.t = 0; Som.fx("item"); Som.fx("golfinho"); this.q.forEach((q, i) => { const X = this.x + this.dir * 40 + i * 34, Y = this.f - 46 - (i & 1) * 18; const e = J.novo(typeof q === "string" ? new MuniS(X, Y, { q: q === "r", desce: 1 }) : new Item(X, Y, q)); e.luz = 32; }); } } return; }
    this.y = aprox(this.y, this.y0, .8); this.x += Math.sin(this.t * .02) * .8; this.dir = Math.sin(this.t * .02) > 0 ? 1 : -1;
  }
  desenhar(c) { if (longeE(this, 90)) return; const q = this.est === 1 ? (this.cv ? 5 : 0) : this.est === 2 && this.t < 120 ? 6 : this.est === 0 && this.t % 400 > 330 ? 4 : Math.floor(this.an) & 3; sprM("odobe", q, this.x - c.x, this.y - c.y, this.dir < 0); }
  brilha(c) { if (!this.est && this.t % 70 < 26 && !longeE(this)) txt("?", this.x - c.x, this.y - c.y - 34, "ouro", 1, "c"); }
}
class FumaEs { // chaminé do fundo do mar: avisa com brasa e solta um jato quente
  constructor(x, y, o) { Object.assign(this, { x, y, h: ((o && o.h) || 12) * T, per: (o && o.per) || 230, t: ((o && o.fase) || 0) * 60, largo: true, longe: true, luz: 18 }); this.oy = y; }
  get on() { const t = this.t % this.per; return t > this.per - 74; } get quase() { const t = this.t % this.per; return t > this.per - 114 && !this.on; }
  passo() {
    this.t++; const j = J.jog, B = this.y - 116; if (this.t % (this.on ? 1 : 7) === 0 && !longeE(this, 100)) J.fx(0, this.x + sorte(-7, 7), B, { cor: escolha(PRETO_E), tam: this.on ? 5 : 3, vx: sorte(-.4, .4), vy: this.on ? -sorte(3, 5) : -.8, g: -.01, vida: this.on ? 50 : 60 }); if (this.quase && this.t % 12 === 0 && Math.abs(j.x - this.x) < 260) Som.fx("pedra", .1); if (this.t % this.per === this.per - 73 && Math.abs(j.x - this.x) < 300) Som.fx("gas", .5);
    if (this.on && Math.abs(j.x - this.x) < 8 + j.mw && j.y - 26 < B + 10 && j.y > B - this.h && j.est !== "morto") { j.vy -= .22; j.ferir(6, this.x); }
  }
  desenhar(c) { if (longeE(this, 80)) return; spr("obj_escuro", 0, this.x - c.x + (this.quase && J.t & 2 ? 1 : 0), this.y - c.y + 3); if (this.on && !V.tinta) { const k = V.c, x = this.x - c.x, y = this.y - 114 - c.y; for (let i = 0; i < this.h; i += 6) { const w = 9 + i * .07; k.globalAlpha = .5 * (1 - i / this.h); k.fillStyle = i % 12 ? "#1c1c24" : "#3c2c2c"; k.fillRect(Math.round(x - w + Math.sin(this.t * .3 + i * .1) * 3), Math.round(y - i), Math.round(w * 2), 7); } k.globalAlpha = 1; } }
  brilha(c) { if (!longeE(this) && (this.on || this.quase && this.t & 4)) luzE(this.x - c.x, this.y - 116 - c.y, this.on ? 24 : 15, "#ff5a24"); }
}

// ------------------------------------------------------------------ o portão afogado: três colunas cantam com o sonar
class ColunaEs {
  constructor(x, y, o) { Object.assign(this, { x, y, ac: 0, n: o.n || 0, raioS: 10, alt: 90, t: 0, largo: true, longe: true }); }
  sonar() { const p = J.ents.find(e => e instanceof PortaEs); if (p && p.est) return; this.ac = [900, 760, 640][J.dif]; Som.fx("sino", .6); this.t = 0; const L = J.ents.filter(e => e instanceof ColunaEs), n = L.filter(e => e.ac > 0).length; if (n === L.length) { if (p) p.abre(); } else J.aviso(P(n === 1 ? "A COLUNA CANTOU COM O SONAR! FAÇA AS TRÊS CANTAREM JUNTAS." : "DUAS! FALTA UMA COLUNA.", n === 1 ? "THE COLUMN SANG WITH THE SONAR! MAKE ALL THREE SING TOGETHER." : "TWO! ONE COLUMN LEFT.")); }
  passo() { this.t++; const p = J.ents.find(e => e instanceof PortaEs); if (this.ac > 0 && !(p && p.est) && --this.ac === 0) Som.fx("nao", .3); this.luz = this.ac > 0 ? 70 : 20; if (this.ac > 0 && this.t % 60 === 0 && Math.abs(J.jog.x - this.x) < 300) Som.fx("sino", .08); }
  desenhar(c) { if (!longeE(this, 60)) spr("obj_escuro", 3, this.x - c.x, this.y - c.y + 3, this.n & 1 > 0); }
  brilha(c) { if (longeE(this)) return; const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), k = V.c, on = this.ac > 0 && !(this.ac < 120 && this.ac & 8); k.fillStyle = on ? "#74ffe8" : "#1c5c64"; for (let i = 0; i < 4; i++) { const Y = y - 24 - i * 20; k.fillRect(x - 5, Y, 10, 2); k.fillRect(x - 1, Y - 6, 2, 12); k.fillRect(x + (i & 1 ? 3 : -5), Y - 6, 2, 6); } if (on) { luzE(x, y - 54, 34 + (this.t >> 3 & 3), "#2cc8c0"); for (let i = 0; i < 2; i++) anel(x, y - 54, (this.t * .9 + i * 30) % 60 + 6, "#2c8c94"); } }
}
class PortaEs {
  constructor(x, y, o) { Object.assign(this, { x, y, h: o.h * T, est: 0, k: 0, t: 0, naFrente: true, largo: true, sempre: true }); }
  abre() { if (this.est) return; this.est = 1; this.t = 0; Som.fx("sino"); Som.fx("estrondo"); Som.fx("pedra"); J.trem(12); Ctl.vibra(180); J.aviso(P("O PORTÃO AFOGADO ESTÁ ABRINDO!", "THE DROWNED GATE IS OPENING!")); }
  passo() {
    this.t++; if (J.semParede && !this.est) { this.est = 1; this.k = 1; } if (this.est) { if (this.k < 1) { this.k = Math.min(1, this.k + .008); if (this.t % 10 === 0) { J.trem(3); Som.fx("pedra", .2); jorra(this.x + sorte(-26, 26), this.y - this.h * this.k, 5, 1.6, LODO_E, { tam: 3, vida: 40, g: .04 }); } } if (this.k > .5) return; }
    const j = J.jog, d = j.x - this.x, L = 30 + j.mw; if (Math.abs(d) < L && j.y > this.y - this.h - 6 && j.y - j.alt < this.y + 6) { const s = Math.sign(d) || -1; j.x = this.x + s * L; if (j.vx * s < 0) j.vx = 0; if (!this.est && this.t - (this.av || -999) > 300) { this.av = this.t; J.aviso(P("FECHADO. E ESSAS COLUNAS COM DESENHOS? TENTE O SONAR.", "SEALED. AND THOSE CARVED COLUMNS? TRY THE SONAR.")); } }
  }
  desenhar(c) { if (this.k >= 1 || longeE(this, 60)) return; const x = this.x - c.x, y = this.y - c.y, k = V.c; k.save(); k.beginPath(); k.rect(x - 60, y - this.h, 120, this.h + 1); k.clip(); const Y = y - this.h * this.k; for (const d of [-20, 20, 0]) spr("obj_escuro", 3, x + d, Y + 4, d > 0, { esc: this.h / 116 }); k.restore(); }
  brilha(c) { if (this.est && this.k < 1) luzE(this.x - c.x, this.y - this.h / 2 - c.y, 50, "#2cc8c0"); }
}

// ------------------------------------------------------------------ Opabinia: cinco olhos no breu. Cada olho que dorme se apaga
const OLHO_Q = { 0: [[55, -23], [62, -27], [71, -30], [80, -29], [86, -25]], 1: [[55, -22], [63, -26], [71, -29], [80, -29], [87, -24]], 2: [[53, -21], [61, -26], [70, -28], [79, -28], [85, -23]], 3: [[53, -22], [60, -27], [69, -30], [78, -29], [85, -25]], 4: [[53, -22], [60, -26], [69, -29], [78, -29], [84, -24]], 5: [[53, -23], [61, -27], [70, -30], [79, -30], [85, -25]], 6: [[53, -22], [61, -27], [70, -30], [78, -30], [85, -25]], 7: [[54, -22], [62, -27], [70, -30], [79, -29], [86, -25]], 8: [[57, -28], [65, -32], [73, -35], [82, -36], [90, -31]], 9: [[60, -22], [69, -26], [76, -31], [86, -31], [93, -27]], 10: [[50, -28], [58, -32], [66, -35], [75, -34], [82, -30]], 11: [[25, -22], [32, -26], [39, -28], [47, -27], [53, -24]], 14: [[47, -17], [56, -20], [69, -22], [81, -20], [90, -14]], 15: [[38, -27], [54, -34], [73, -39], [80, -32], [87, -26]], 16: [[35, -27], [46, -30], [56, -31], [65, -29], [70, -24]], 17: [[44, -22], [54, -26], [63, -29], [74, -24], [79, -19]] }; // os cinco olhos em cada quadro, medidos na folha a partir do centro
Object.assign(FERA, { opab: { nome: P("OPABINIA", "OPABINIA") } });
class OpabEs {
  constructor(x, y) { Object.assign(this, { x: x + 260, y, vx: 0, vy: 0, t: 0, an: 0, dir: -1, est: "espera", chefe: true, inimigo: true, sempre: true, largo: true, grande: true, pisca: 0, dorme: 0, seq: 0, rep: 0, mw: 90, alt: 0, raioS: 70, ab: 0, nome: FERA.opab.nome, caiu: P("O QUINTO OLHO SE FECHOU! A OPABINIA DORMIU. AGORA É SÓ SUBIR.", "THE FIFTH EYE HAS CLOSED! THE OPABINIA IS ASLEEP. NOW JUST GO UP."), vidaMax: [72, 106, 108][J.dif] }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || this.est === "espera"; } get olhos() { return Math.ceil(this.vd / this.vidaMax * 5 - 1e-6); } get furia() { const o = this.olhos; return o > 3 ? 0 : o > 1 ? 1 : 2; }
  get escondido() { return this.est === "apaga"; }
  vai(e) { this.est = e; this.t = 0; }
  acorda() { const A = J.trava; this.x = (A[0] + A[1]) / 2 + 130; this.y = J.jog.y - 20; this.dir = -1; this.vai("entra"); Som.fx("ping", .3); }
  partes() { const e = this.est, d = this.dir; return /espera|entra/.test(e) || this.vd <= 0 ? [] : e === "gira" ? [[this.x, this.y + 50, 56, 100]] : [[this.x + d * 62, this.y + 22, 34, 52], [this.x - d * 24, this.y + 30, 74, 58]]; }
  sonar() { if (this.est !== "apaga" || this.t < 20) return; Som.fx("opab2"); J.trem(6); this.dir = Math.sign(J.jog.x - this.x) || 1; this.vai("tonta"); this.longo = 30; if (!this.disS) { this.disS = 1; J.aviso(P("ACHOU! O SONAR DEIXOU ELA TONTA. ATIRE!", "FOUND HER! THE SONAR LEFT HER DIZZY. SHOOT!")); } }
  levar(t, f) {
    if (/espera|entra/.test(this.est) || this.vd <= 0) return false; const n = this.olhos; if (/flash|rede/.test(t)) { if (this.cego > 0) return true; this.cego = 620; this.pisca = 8; this.vai("tonta"); Som.fx("opab2"); return true; }
    this.vd -= Math.min(f, 3) * (this.est === "tonta" ? 1.5 : this.est === "recolhe" ? 1 : .5); this.pisca = 7; if (t !== "dardo") Som.fx("acerto"); if (this.est !== "tonta" && !this.disseF && this.vd < this.vidaMax * .9) { this.disseF = 1; J.aviso(P("ESPERE ELA FICAR TONTA! QUANDO SUMIR, USE O SONAR.", "WAIT UNTIL SHE IS DIZZY! WHEN SHE VANISHES, USE THE SONAR.")); }
    if (this.vd <= 0) { this.vd = 0; this.vai("dorme"); this.inimigo = false; this.dorme = 1e9; J.solto = true; J.dormiram++; Som.fx("opab"); J.cena = false; J.foco = null; J.chefeCaiu(); return true; }
    if (this.olhos < n) this.fecha(); return true;
  }
  fecha() { // um olho dormiu
    const n = this.olhos, o = (OLHO_Q[this.quadro()] || OLHO_Q[0])[n]; jorra(this.x + this.dir * o[0], this.y + o[1], 18, 2.6, VERDE_E, { tam: 3, vida: 50, g: .02 }); Som.fx("opab2"); Som.fx("clique"); J.trem(7); const N = [P("CINCO", "FIVE"), P("UM", "ONE"), P("DOIS", "TWO"), P("TRÊS", "THREE"), P("QUATRO", "FOUR")]; J.aviso(P(`UM OLHO DORMIU! ${n > 1 ? "FALTAM" : "FALTA"} ${N[n]}.`, `ONE EYE IS ASLEEP! ${N[n]} LEFT.`));
    if ((n === 3 || n === 1) && J.trava) J.novo(new Afunda((J.trava[0] + J.trava[1]) / 2 + sorte(-60, 60), J.cam.y + 10, 7)); if (this.est === "tonta") { this.t = Math.max(this.t, 60); }
  }
  anda(tx, ty, v) { this.vx = aprox(this.vx, lim((tx - this.x) * .02, -v, v), .08); this.vy = aprox(this.vy, lim((ty - this.y) * .03, -1.5, 1.5), .08); this.x += this.vx; this.y += this.vy; this.an += .1 + Math.abs(this.vx) * .05; }
  encara(dx) { if (Math.abs(dx) > 30) this.dir = Math.sign(dx); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.cego > 0) this.cego--; const j = J.jog, t = this.t, e = this.est, F = this.furia, v = DIFI[J.dif].vel * (1 + F * .07), A = J.trava, m = J.mapa, jy = j.y - 13, dx = j.x - this.x, y0 = lim(jy, m.arenaE[0] * T + 60, m.arenaE[1] * T - 54), kD = [.8, 1, .94][J.dif], bate = (d, forte) => j.ferir(Math.round(d * kD), this.x, forte); if (e === "espera") return;
    if (e === "dorme") { if (!m.cheio(this.x, this.y + 36)) this.y += .5; if (t % 60 === 30) J.zzz(this.x + this.dir * 70, this.y - 40); return; } if (!A) return; const L = [A[0] + 130, A[1] - 130], cx = (A[0] + A[1]) / 2; if (t % 20 === 0) Mar.bolha(this.x - this.dir * 90, this.y);
    if (e === "entra") { J.cena = true; J.foco = { x: this.x - 60 }; this.an += .05; if (t >= 40 && t < 160 && (t - 40) % 24 === 0) { this.ab++; Som.fx("ping", .3 + this.ab * .1); } if (t === 176) { Som.fx("opab"); J.trem(13); Ctl.vibra(220); } if (t === 60) J.aviso(P("QUANTOS OLHOS TEM AQUILO?", "HOW MANY EYES DOES THAT THING HAVE?")); if (t > 236) { J.cena = false; J.foco = null; this.vai("ronda"); J.aviso(P("OPABINIA! CINCO OLHOS E UMA TROMBA COM GARRA.", "OPABINIA! FIVE EYES AND A TRUNK WITH A CLAW.")); } return; }
    if (J.t % 200 === 0 && j.balas && j.balas[0] < 12 && !J.ents.some(q => q.muniS && q.x > A[0] && q.x < A[1])) J.novo(new MuniS(lim(j.x + sorte(-110, 110), A[0] + 60, A[1] - 60), J.cam.y + 20, { q: 0, desce: 1 }));
    if (J.t % 440 === 0 && j.balas && j.balas[1] < 2) J.novo(new MuniS(lim(j.x + sorte(-90, 90), A[0] + 60, A[1] - 60), J.cam.y + 20, { q: 1, desce: 1 }));
    if (e === "ronda") { const X = j.x + (dx > 0 ? -196 : 196); this.anda(lim(X, L[0], L[1]), y0, 1.9 * v); if (Math.abs(dx) > 40 || t > 40) this.encara(dx); if (t > (96 - F * 12) / v) { const N = [["tromba", "cauda", "apaga", "tromba"], ["tromba", "gira", "apaga", "suga", "cauda"], ["gira", "apaga", "tromba", "suga", "tromba", "cauda"]][F]; this.rep = 0; this.vai(N[this.seq++ % N.length]); if (this.est === "tromba") Som.fx("opab2", .6); } return; }
    if (e === "tromba") { // recolhe a tromba em S e dispara
      const K = Math.round((this.rep ? 30 : 44) / v); if (t < K) { if (t < K - 12) { this.dir = Math.sign(dx) || this.dir; this.y += lim((y0 - this.y) * .09, -2.5, 2.5); } this.x = lim(this.x + (Math.abs(dx) < 150 ? -this.dir * 1.2 : Math.abs(dx) > 220 ? this.dir * 1.4 : 0), A[0] + 90, A[1] - 90); return; }
      if (t === K) { Som.fx("lanca"); Som.fx("nada"); this.pego = 0; this.vx = this.dir * 5.2; } this.vx *= .88; this.x += this.vx; const a = this.x + this.dir * 70, b = this.x + this.dir * 172; if (!this.pego && t < K + 16 && j.x + j.mw > Math.min(a, b) && j.x - j.mw < Math.max(a, b) && Math.abs(jy - this.y + 2) < 25 && bate(11, true)) { this.pego = 1; Som.fx("morde"); j.vx = -this.dir * 1.6; } if (t > K + 20) { this.vai("recolhe"); } return;
    }
    if (e === "recolhe") { this.x -= this.dir * .3; if (t > 44) { if (F && this.rep < F && !this.pego) { this.rep++; this.vai("tromba"); } else this.vai("ronda"); } return; }
    if (e === "cauda") { this.y += lim((y0 - this.y) * .06, -2, 2); if (t < 30) this.encara(dx); if (t === 6) Som.fx("opab2", .5); if (t === 38) J.novo(new OndaC(this.x + this.dir * 76, this.y, this.dir * 3 * v)); if (t === 66 && F) J.novo(new OndaC(this.x + this.dir * 76, lim(this.y + (jy < this.y ? -76 : 76), m.arenaE[0] * T + 40, m.arenaE[1] * T - 30), this.dir * 3.3 * v)); if (t === 34 && !this.disC) { this.disC = 1; J.aviso(P("ONDA! PASSE POR CIMA, POR BAIXO OU NO TURBO.", "WAVE! GO OVER, UNDER, OR TURBO THROUGH.")); } if (t > (F ? 92 : 70)) this.vai("ronda"); return; }
    if (e === "gira") { // enrola e roda pela arena, subindo e descendo
      const K = Math.round(46 / v); if (t < K) { if (t < K - 10) this.encara(dx); this.yb = lim(this.y, m.arenaE[0] * T + 110, m.arenaE[1] * T - 110); this.y = aprox(this.y, this.yb, 2); if (t === 4) Som.fx("opab"); return; } const n = t - K; this.x += this.dir * 4.1 * v; this.y = this.yb + Math.sin(n * .055) * 84; this.an += .3; if (n % 5 === 0) Mar.bolha(this.x + sorte(-40, 40), this.y + sorte(-40, 40)); if (n % 16 === 0) Som.fx("asa", .3); if (Math.hypot((j.x - this.x) * .72, jy - this.y) < 54 && bate(12, true)) j.vx = this.dir * 3;
      if (this.dir > 0 ? this.x > A[1] - 70 : this.x < A[0] + 70) { J.trem(9); Som.fx("pedra"); jorra(this.x + this.dir * 50, this.y, 16, 3, LODO_E, { tam: 3, vida: 50, g: .04 }); if (this.rep < F) { this.rep++; this.dir *= -1; this.yb = lim(jy, m.arenaE[0] * T + 110, m.arenaE[1] * T - 110); this.t = K; } else { this.vai("tonta"); this.dir *= -1; this.longo = -30; } } return;
    }
    if (e === "suga") { // abre a tromba e puxa. Um míssil lá dentro faz ela engasgar
      const bx = this.x + this.dir * 128; if (t < 34) { this.dir = Math.sign(dx) || this.dir; this.y += lim((y0 - this.y) * .08, -2.2, 2.2); if (t === 6) Som.fx("ventania"); return; } if (!this.disU) { this.disU = 1; J.aviso(P("ELA ESTÁ PUXANDO A ÁGUA! FUJA, OU ACERTE DENTRO DA TROMBA.", "SHE IS SUCKING THE WATER IN! FLEE, OR SHOOT INSIDE THE TRUNK.")); }
      if (t % 3 === 0) { const a = sorte(-.5, .5), r = sorte(80, 200); J.fx(0, bx + this.dir * r, this.y + a * r, { cor: "#bce8ff", tam: 2, vx: -this.dir * r / 26, vy: -a * r / 26, g: 0, vida: 24 }); } if (t % 34 === 0) Som.fx("ventor", .4); const d = (j.x - bx) * this.dir; if (d > -40 && d < 330 && Math.abs(jy - this.y) < 110) nadaS(j, -this.dir * 1.25 * v, lim((this.y - jy) * .02, -.6, .6)); if (Math.abs(j.x - bx) < 20 + j.mw && Math.abs(jy - this.y) < 26 && bate(12, true)) { j.vx = this.dir * 4; return this.vai("ronda"); }
      const p = J.ents.find(q => q.arpS && !q.morto && Math.abs(q.x - bx) < 26 && Math.abs(q.y - this.y) < 26); if (p) { p.morto = true; this.vd = Math.max(.5, this.vd - 2); Som.fx("grave"); Som.fx("opab"); J.trem(8); this.vai("tonta"); this.longo = 26; J.novo(new EstouroS(bx, this.y)); if (!this.disE) { this.disE = 1; J.aviso(P("ENGASGOU COM O TIRO!", "SHE CHOKED ON THE SHOT!")); } return; } if (t > 34 + [100, 120, 135][J.dif]) this.vai("recolhe"); return;
    }
    if (e === "apaga") { // fecha todos os olhos e some no escuro
      if (t === 2) { Som.fx("clique"); if (!this.disA) { this.disA = 1; J.aviso(window.CELULAR ? P("ELA APAGOU OS OLHOS! USE O SONAR PARA ACHAR.", "SHE SHUT HER EYES! USE THE SONAR TO FIND HER.") : P("ELA APAGOU OS OLHOS! SONAR NA TECLA E.", "SHE SHUT HER EYES! SONAR IS KEY E.")); } } if (t < 3) this.lado = -j.dir || 1; this.anda(lim(j.x + this.lado * 200, L[0], L[1]), lim(jy + Math.sin(t * .04) * 70, m.arenaE[0] * T + 60, m.arenaE[1] * T - 54), 3); this.encara(dx); if (t > [230, 200, 180][J.dif]) { this.vai("tromba"); this.rep = 0; Som.fx("opab"); } return;
    }
    if (e === "tonta") { this.vx *= .94; this.x = lim(this.x + this.vx, A[0] + 90, A[1] - 90); this.y += Math.sin(t * .05) * .3; if (t > [176, 150, 132][J.dif] + (this.longo || 0)) { this.longo = 0; this.vai("ronda"); } }
  }
  quadro() { const e = this.est, t = this.t; if (this.vd <= 0) return t < 60 ? 18 : 19; if (e === "tonta") return this.pisca > 3 ? 14 : 15; if (e === "tromba") return t < Math.round((this.rep ? 30 : 44) / (DIFI[J.dif].vel * (1 + this.furia * .07))) ? 10 : 11; if (e === "recolhe") return 16; if (e === "suga") return 17; if (e === "gira") return this.an & 2 ? 13 : 12; if (e === "cauda") return t < 34 ? 9 : 8; if (e === "entra") return t > 170 ? 9 : 8; return Math.floor(this.an * 1.4) & 7; }
  desenhar(c) {
    const e = this.est, t = this.t; if (e === "espera" || e === "entra" && t < 150) return; if (longeE(this, 150)) { if (/tromba|gira/.test(e) && J.t & 8) alertaKrono(this.x < c.x ? 1 : -1, this.y - c.y); return; } const q = this.quadro(), x = this.x - c.x + (/tromba|gira|cauda/.test(e) && t < 30 && J.t & 2 ? 1 : 0), y = this.y - c.y + Math.sin(J.t * .05) * 2, o = branco_(this); if (e === "apaga") o.alfa = Math.max(.1, 1 - t / 24); if (e === "entra") o.alfa = lim((t - 150) / 20, 0, 1); if (e === "gira") o.giro = this.an * .6 * this.dir;
    sprM("opab", q, x, y, this.dir < 0, o); if (V.tinta || e === "gira" || this.vd <= 0 || e === "apaga") return; const n = this.olhos, p = OLHO_Q[q]; if (p) { V.c.fillStyle = "#3c2c50"; for (let i = n; i < 5; i++) V.c.fillRect(Math.round(x + this.dir * p[i][0]) - 3, Math.round(y + p[i][1]) - 3, 6, 5); } if (e === "tonta") for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + this.dir * 66 + Math.cos(J.t * .08 + a) * 34, y - 44 + Math.sin(J.t * .08 + a) * 8, false, { esc: .7 });
  }
  brilha(c) { // os olhos aparecem por cima da escuridão
    const e = this.est, t = this.t; if (/espera|apaga|dorme|gira/.test(e) || this.vd <= 0 || longeE(this, 120)) return; const p = OLHO_Q[this.quadro()] || OLHO_Q[0], n = e === "entra" ? this.ab : this.olhos, y = this.y - c.y + Math.sin(J.t * .05) * 2, k = V.c, r = /tromba|cauda|suga/.test(e) && t < 40; if (e !== "tonta" && J.t % 230 < 6) return;
    for (let i = 0; i < n; i++) { const X = Math.round(this.x - c.x + this.dir * p[i][0]), Y = Math.round(y + p[i][1]); luzE(X, Y, 15 + (J.t + i * 9 >> 3 & 1), r ? "#ff7c24" : "#6ce424"); k.fillStyle = r ? "#ffd8a0" : "#e4ffb0"; k.fillRect(X - 2, Y - 2, 4, 4); k.fillStyle = "#143004"; k.fillRect(X + (this.dir > 0 ? 0 : -1), Y - 1, 1, 3); } if (r && J.t & 4) txt("!", this.x - c.x, y - 60, "verm", 1, "c");
  }
}

Object.assign(CRIAR, {
  minaes: e => new MinaEs(e.X, e.Y, e), minies: e => new MiniEs(e.X, e.Y, e), boiaes: e => new BoiaEs(e.X, e.Y), medes: e => new MedEs(e.X, e.Y, e), pescaes: e => new PescaEs(e.X, e.Y, e), tullies: e => new TulliEs(e.X, e.Y, e), ictioes: e => new IctioEs(e.X, e.Y, e), odobees: e => new OdobeEs(e.X, e.Y, e), fumaes: e => new FumaEs(e.X, e.Y, e), colunaes: e => new ColunaEs(e.X, e.Y, e), portaes: e => new PortaEs(e.X, e.Y, e)
});

// ------------------------------------------------------------------ o fundo: a encosta com o portão afogado e, depois dele, a fenda cheia de luzinhas
PECAS.escuro = ["meio2_escuro", [[4, 0, 63, 86]], [[89, 34, 50, 52]], [[165, 0, 69, 86]], [[256, 2, 50, 84]], [[336, 17, 75, 69]], [[433, 40, 113, 46]]];
{ const com = Mar.comecar, fu = Mar.fundo, fr = Mar.frente;
  Mar.comecar = function (m) { com.call(this, m); if (m.abissal) this.car.forEach(c => { c.q = 8; }); };
  Mar.fundo = function (cam, t) {
    const m = this.m; if (!m.abissal) return fu.call(this, cam, t); const c = V.c, s = Math.round(this.sup - cam.y); if (s > 0) { const im = IMT("pano_navios"); if (im) c.drawImage(im, panoX(im, cam, m, .5), s - 143); c.fillStyle = "rgba(10,12,52,.55)"; c.fillRect(0, 0, V.W, s); } if (s >= V.H) return;
    const p = lim(-s / Math.max(1, m.h * T - V.H - this.sup), 0, 1), y = Math.round(s > 0 ? s : -p * 32), A = IMT("pano_escuro"), B = IMT("pano_fenda"), [a, b] = m.troca, k = lim((cam.x + V.W / 2 - a * T) / ((b - a) * T), 0, 1); c.save(); c.beginPath(); c.rect(0, Math.max(0, s), V.W, V.H); c.clip();
    if (A && k < 1) c.drawImage(A, panoX(A, cam, m, 1, 0, b * T), y); if (B && k > 0) { c.globalAlpha = k; c.drawImage(B, panoX(B, cam, m, 1, a * T, m.w * T), y); c.globalAlpha = 1; }
    const F = PECAS.escuro.length > 1 && filaDe("escuro", [40, 160], Math.ceil((m.w * T * .45 + 1000) / 500) * 500); if (F) { const d = Math.round(cam.x * .45), Y = Math.round((s > 0 ? s : 0) + 232 - p * 34 - FILA_P.escuro.h); for (const [x, im] of F) { if (x - d > V.W) break; if (x - d + im.width > 0) c.drawImage(im, x - d, Y); } }
    for (const f of this.car) { if (Math.abs(f.x - cam.x - V.W / 2) > V.W / 2 + 60) continue; for (const [dx, dy, u] of f.l) sprM("fauna_escuro", 8 + (((t + u) >> (f.susto ? 2 : 3)) & 1), f.x + dx - cam.x, f.y + dy + Math.sin((t + u) * .05) * 2 - cam.y, f.dir < 0, { esc: .8 }); } c.restore();
  };
  Mar.frente = function (cam, t) {
    fr.call(this, cam, t); if (!this.m.abissal) return; this.breu(cam); const c = V.c; for (const f of this.car) { if (Math.abs(f.x - cam.x - V.W / 2) > V.W / 2 + 60) continue; for (const [dx, dy, u] of f.l) { const x = Math.round(f.x + dx - cam.x), y = Math.round(f.y + dy + Math.sin((t + u) * .05) * 2 - cam.y); c.fillStyle = (t + u) % 50 < 36 ? "#4cb4ff" : "#1c4c8c"; for (let i = -8; i <= 6; i += 4) c.fillRect(x + i, y + 1, 1, 1); } }
    for (const e of J.ents) if (e.brilha && !e.morto) e.brilha(cam);
  };
}

Object.assign(CONSTRUIR, {
  escuro() {
    MiniEs.disse = MinaEs.disse = PescaEs.disse = TulliEs.disse = OdobeEs.disse = FaunaR.disse = 0; const W = 448, H = 64, S = 6, m = new Mapa(W, H, "escuro"); Object.assign(m, { nado: true, abissal: true, sub: true, narco: true, suave: true, nivel: S, ini: [8, 11], fim: [440, 10.4], correntes: [], cacos: LODO_E, troca: [204, 226], arenaE: [20, 48], breus: [[26, 80, .42], [66, 160, .68], [146, 222, .76], [208, 346, .82], [334, 412, .92]] });
    m.metas = [[24, 30], [44, 38], [60, 36], [78, 38], [90, 38], [104, 36], [118, 38], [136, 40], [150, 36], [164, 30], [180, 28], [196, 36], [206, 39], [226, 46], [242, 48], [257, 28], [274, 45], [289, 26], [304, 34], [322, 40], [342, 36], [398, 36], [412, 30], [430, 14]];
    m.terreno([[0, 20], [8, 20], [32, 44], [66, 44], [70, 48], [100, 48], [104, 44], [126, 44], [130, 48], [204, 48]]).bloco(204, 44, 10, 20).terreno([[214, 44], [218, 44], [230, 56], [264, 56], [268, 52], [296, 52], [306, 42], [310, 42], [320, 52], [330, 52], [334, 48], [404, 48], [436, 16], [W, 16]]);
    m.bloco(52, 3, 12, 17).bloco(64, 3, 86, 19).bloco(84, 22, 7, 8).bloco(110, 22, 6, 6).bloco(132, 22, 8, 10).bloco(150, 3, 54, 17).bloco(174, 35, 12, 3).bloco(204, 3, 10, 30).bloco(214, 3, 126, 15).bloco(238, 18, 9, 23).bloco(253, 34, 8, 24).bloco(270, 18, 9, 21).bloco(286, 32, 7, 22).bloco(312, 18, 10, 10).bloco(340, 3, 64, 17); // por baixo da ilha
    const o = (n, x, y, q) => m.obj(n, x, y, q), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) if (typeof q === "string") e("munis", x, y, { q: q === "r" }); else e("item", x, y, { q }); }, c = (x, de) => m.chao(x, de || 24), chao = (n, l, de) => { for (const [x, v] of l) o(n, x, c(x, de) + .2, v ? { vira: 1 } : null); }, aviso = (x, y, raio, a, b) => e("aviso", x, y, { raio, ry: 300, txt: P(a, b) });
    chao(1, [[40], [57, 1], [74], [97, 1], [122], [143, 1], [158], [172, 1], [199], [234], [262, 1], [282], [308, 1], [326], [352, 1], [386]]); chao(6, [[36], [47], [62, 1], [79], [93], [108], [129], [147, 1], [168], [190], [222], [249], [266], [276], [299], [317], [331], [345], [360], [373], [396]]); chao(5, [[52], [115, 1], [228], [368]]); o(4, 100.5, c(100.5) + .1); o(7, 60, 20, { topo: 1 }); o(7, 122, 22, { topo: 1 }); o(7, 330, 18, { topo: 1 }); o(1, 256, 34); o(6, 289, 32); o(1, 180, 35); o(6, 177, 35);

    // 1. a descida: a luz vai ficando para cima
    aviso(9, 13, 60, "UM NARCOSSUBMARINO! PERTENCIA A CONTRABANDISTAS. HOJE É NOSSO.", "A SMUGGLERS' SEMI-SUBMARINE! TODAY IT IS OURS."); e("aviso", 20, 24, { raio: 40, ry: 300, txt: window.CELULAR ? P("B: ARPÃO OU REDE. A: TROCA. C: TURBO. E TEM O SONAR!", "B: HARPOON OR NET. A: SWITCH. C: TURBO. AND THE SONAR!") : P("X: ARPÃO OU REDE. Z: TROCA A ARMA. C: TURBO. E: SONAR.", "X: HARPOON OR NET. Z: SWITCH WEAPON. C: TURBO. E: SONAR.") }); it([[14, 16, 11], [22, 25, "m"], [28, 33, 11], [36, 36, 0], [42, 34, "m"], [48, 40, 11]]); e("medes", 33, 24, { r: 3 }); e("medes", 41, 30, { r: 4, l: 1 }); e("medes", 48, 25, { r: 3 }); e("minies", 58, 34, { k: 0 });
    // 2. o campo de minas
    e("postoa", 68, 34); aviso(70, 34, 40, "PARA CHEGAR DO OUTRO LADO, TEM QUE PASSAR POR BAIXO DA ILHA.", "TO REACH THE OTHER SIDE WE MUST GO UNDER THE ISLAND."); it([[70, 38, "m"], [76, 42, 11], [82, 36, "r"], [90, 42, 11], [95, 34, "m"], [101, 32, 7], [107, 30, 11]]); for (const [x, y] of [[76, 32], [81, 40], [88, 37], [94, 43], [96, 28]]) e("minaes", x, y, {}); e("boiaes", 105, 35); e("minies", 98, 36, { k: 1 }); e("stetha", 114, 34, { par: "e", x0: 106, x1: 126, lado: 1, dir: -1 }); e("stetha", 118, 39, { par: "e", x0: 106, x1: 126, lado: -1, dir: -1 }); it([[113, 36, "m"], [120, 30, 17], [124, 40, "m"], [128, 28, 11]]); e("minaes", 129, 40, {}); e("minaes", 136, 37, {}); e("minies", 142, 38, { k: 0 }); e("medes", 146, 30, { r: 4 }); it([[136, 44, 11], [140, 42, "r"], [147, 40, "m"]]);
    // 3. o portão afogado
    e("postoa", 152, 34); it([[154, 36, 7], [158, 28, 11]]); aviso(156, 34, 40, "ISSO FOI CONSTRUÍDO POR ALGUÉM. MUITO ANTES DA GENTE.", "SOMEONE BUILT THIS. LONG BEFORE US."); e("colunaes", 163, 48, { n: 0 }); e("colunaes", 180, 35, { n: 1 }); e("colunaes", 194, 48, { n: 2 }); e("portaes", 209, 44, { h: 11 }); e("tullies", 172, 27, { x0: 164, x1: 178 }); e("tullies", 188, 41, { x0: 180, x1: 196 }); e("pescaes", 171, 44, { x0: 166, x1: 176 }); e("pescaes", 199, 26, { x0: 194, x1: 202 }); e("odobees", 184, 43, { q: ["m", 17, "r"] }); it([[168, 40, "m"], [180, 25, 11], [190, 30, "m"], [184, 46, 11], [198, 42, 11]]); e("minies", 190, 27, { k: 1 });
    // 4. a fenda
    aviso(216, 38, 40, "PARECE UM CÉU ESTRELADO. SÓ QUE AS ESTRELAS SE MEXEM.", "IT LOOKS LIKE A STARRY SKY. EXCEPT THE STARS ARE MOVING."); it([[216, 36, "m"], [224, 44, 11], [234, 50, "r"]]); e("ictioes", 230, 36, {}); e("fumaes", 232, 56, { h: 12, fase: 0 }); e("tullies", 242, 48, { x0: 234, x1: 252 }); it([[243, 46, 11], [248, 52, "m"]]); e("medes", 250, 30, { r: 5, l: 1 }); e("pescaes", 263, 30, { x0: 258, x1: 268 }); it([[257, 28, 0], [257, 24, 11], [265, 40, "m"]]); e("fumaes", 268, 52.5, { h: 10, fase: 1.6 }); e("minies", 276, 46, { k: 0 }); it([[274, 47, 7], [281, 44, 11]]); e("minaes", 282, 38, {}); e("fumaes", 295.4, 52, { h: 16, fase: .8 }); e("medes", 283, 26, { r: 4 }); e("odobees", 302, 38, { q: ["m", 7] }); e("boiaes", 300, 28); it([[289, 26, 11], [296, 26, "m"], [306, 32, 17]]); e("minies", 308, 36, { k: 1 }); e("tullies", 318, 44, { x0: 312, x1: 326 }); e("pescaes", 328, 46, { x0: 322, x1: 332 }); it([[316, 40, "m"], [324, 34, 11], [328, 30, "r"]]);
    // 5. cinco olhos
    e("postoa", 333, 34); it([[335, 36, 7], [337, 36, "m"], [338, 30, "r"], [340, 40, "m"]]); aviso(337, 34, 40, "O FUNDO FICOU VAZIO. NEM OS PEIXES DE LUZ CHEGAM AQUI.", "THE DEEP WENT EMPTY. EVEN THE GLOWING FISH STAY AWAY."); e("arenab", 346, 34, { x0: 346, x1: 400, musica: "chefeopab", chefe: (x, y) => new OpabEs(x, y) });
    // 6. para cima
    it([[406, 34, 11], [414, 26, 11], [422, 18, 11], [430, 12, 11]]); e("medes", 414, 18, { r: 3, l: 1 }); aviso(424, 14, 50, "LUZ! E... TEM UM AVIÃO DO TAMANHO DE UM PRÉDIO POUSADO NA ÁGUA.", "LIGHT! AND... THERE IS A PLANE THE SIZE OF A BUILDING SITTING ON THE WATER."); e("saida", 0, 0, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
