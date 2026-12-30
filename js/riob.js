// Jurassic Finds 2, fase 6: o rio. O furo na mata > o encontro das águas > a tempestade > a estação abandonada, com a mata-matá mutante
"use strict";
const AGUA_RIO = ["#1c2a24", "#5c7c58", "#d8f0c0"], CASCO_B = ["#f0e8d8", "#8a6a48", "#3c6a4c", "#a0382c", "#5c4028"], BICO_R = 42, FUNDO_B = 9, DECK_B = 11;
const RIO = { sup: 0, livre: false };

Object.assign(CENARIOS, {
  furo: { chao: 17, l: [["pano", "pano_furo", { y: -26, vy: .1 }], ["solta", "furom", { v: .45, base: 160, vy: .6, vao: [40, 150] }]] },
  rioa: { chao: 17, l: [["pano", "pano_rioa", { y: -26, vy: .1 }], ["solta", "praiarm", { v: .45, base: 158, vy: .6, vao: [120, 320] }]] },
  tempr: { chao: 17, l: [["pano", "pano_tempr", { y: -26, vy: .1 }]] }
});
PECAS.furom = ["meio2_furo", [[3, 0, 101, 170]], [[102, 8, 86, 162]], [[188, 4, 110, 166]], [[300, 7, 116, 163]], [[380, 44, 117, 126]], [[488, 58, 110, 112]]];
PECAS.praiarm = ["meio2_praiar", [[4, 4, 66, 63]], [[76, 0, 111, 67]], [[193, 30, 79, 37]], [[278, 36, 96, 31]], [[376, 0, 51, 67]], [[429, 38, 107, 29]]];
Object.assign(PLAT_Q, { furo: 0 }); Object.assign(SOBRA, { furo: 3 });

// ------------------------------------------------------------------ o barquinho com toldo: o Renan pilota e atira ao mesmo tempo
const ondaR = x => RIO.sup + Math.sin(x * .021 + J.t * .045) * 1.8 + Math.sin(x * .05 - J.t * .03) * 1.1;
const chuaR = (x, n, f) => { for (let i = 0; i < (n || 3); i++) J.fx(13, x + sorte(-26, 26), RIO.sup); jorra(x, RIO.sup - 4, (n || 3) * 5, f || 3, RESPINGO, { tam: 2, vida: 44 }); Som.fx("splash", .1); };
class Barqueiro extends Humano {
  constructor(q, x, y) { super(q, x, RIO.sup - DECK_B); Object.assign(this, { naBarca: true, vel: 1, giro: 0, dirB: 1, ar: false, vy: 0, puxa: 0, dorT: 0, mw: 26, sobeR: null, viraT: 0, chao: true, avisou: 0 }); this.seguro = [x, this.y]; }
  get bx() { return this.naBarca ? this.x - BICO_R * this.dirB : this.bx0; } get cx() { return this.bx + 8 * this.dirB; } get by() { return this.y + DECK_B; }
  perigo() { if (this.y > RIO.sup - 6 && this.vy >= 0 && !J.mapa.chaoFirme(this.x)) this.embarca(true); }
  voltar(d) { this.embarca(true); }
  embarca(caiu) { if (this.naBarca || this.est === "morto") return; this.naBarca = true; this.est = "livre"; this.dirB = this.dir; this.y = RIO.sup - DECK_B; this.vy = 0; this.vel = 0; this.ar = false; this.agachado = false; this.alt = 42; this.plat = null; this.mw = 26; this.chao = true; Som.fx("pouso"); chuaR(this.x - 30 * this.dirB, 2, 2); }
  sobe(e) { this.bx0 = this.bx; this.naBarca = false; this.sobeR = e; this.est = "escada"; this.x = e.esc; this.mw = 7; this.agachado = false; this.alt = 42; this.vx = this.vy = 0; this.ar = false; Som.fx("pouso"); }
  passo(k, ap) {
    if (this.puxa) { if (this.naBarca && this.est !== "morto") this.x += this.puxa; this.puxa = 0; } if (this.dorT > 0) this.dorT--;
    if (!this.naBarca) return this.aPe(k, ap); this.t++; for (const n of ["inv", "rec", "miraT", "viraT"]) if (this[n] > 0) this[n]--; this.muni[2] = Math.min(99, this.muni[2] + .045);
    if (this.est === "morto") { this.vel *= .97; this.x += this.vel * this.dirB; this.y += .35; this.giro = aprox(this.giro, .34, .004); if (this.t % 6 === 0) J.fx(12, this.x - 40 + sorte(-50, 50), RIO.sup, { esc: .7 }); return; }
    if (this.est === "dor") this.est = "livre"; if (ap.a) this.trocar(); this.rodinha(); const L = RIO.livre, d = k.dir - k.esq, an = this.p.vel > 1.05 ? 1.06 : 1;
    if (L) { if (d && d !== this.dirB && !J.cena) { this.x += 2 * BICO_R * d * .5; this.dirB = d; this.viraT = 10; this.vel *= -.2; } this.vel = aprox(this.vel, d ? 2.15 * an : 0, d ? .07 : .045); }
    else { this.dirB = 1; const alvo = J.fimT ? 1.6 : J.cena ? .5 : (k.dir ? 2.75 : k.esq ? .75 : 1.85) * an * (this.peso || 1); this.vel = aprox(this.vel, alvo, k.esq ? .065 : .045); }
    this.vx = this.vel * this.dirB; const x0 = this.x; this.x += this.vx; if (J.mapa.cheio(this.x + 34 * this.dirB, RIO.sup + 6)) { this.x = x0; this.vel = 0; }
    if (ap.c) this.pre = 8; else if (this.pre > 0) this.pre--; const nv = ondaR(this.cx) - DECK_B;
    if (this.pre && !this.ar) { this.pre = 0; this.ar = true; this.vy = -4.7; this.agachado = false; this.alt = 42; Som.fx("splash"); Som.fx("pulo", .1); J.fx(12, this.bx - 50 * this.dirB, RIO.sup); }
    if (this.ar) { this.vy += .155; this.y += this.vy; if (this.vy > 0 && this.y >= nv) { this.y = nv; this.ar = false; this.vy = 0; chuaR(this.cx, 3, 2.6); J.trem(2); } } else this.y = nv; this.chao = !this.ar;
    const ag = !!k.baixo && !this.ar; this.agachado = ag; this.alt = ag ? 26 : 42; const g = this.ar ? lim(this.vy * .055, -.26, .24) : Math.atan2(ondaR(this.cx + 56) - ondaR(this.cx - 56), 112) * this.dirB - (this.vel > 2.2 ? .035 : 0); this.giro = aprox(this.giro, g, .03);
    if (!this.ar && this.vel > .3 && this.t % 5 === 0) J.fx(12, this.bx - 58 * this.dirB, RIO.sup + 1, { vx: -.7 * this.dirB, esc: .75 }); if (!this.ar && this.vel > 1.4 && this.t % 7 === 0) J.fx(12, this.bx + 74 * this.dirB, RIO.sup + 2, { esc: .5 }); if (this.t % 9 === 0) Som.fx("popopo", .1);
    if (L && ap.cima) for (const e of J.ents) if (e instanceof EstacaoR && e.firme && Math.abs(this.x - e.x) < e.w / 2 + 46) { this.sobe(e); return; }
    if (!L && !(this.miraT > 0 && this.rato)) this.dir = 1; else if (L && !(this.miraT > 0)) this.dir = this.dirB; for (const e of J.ents) if (e.agarrado && !this.rato) this.dir = -1;
    const q0 = J.ents.length; this.atirar(k, ap); for (let i = q0; i < J.ents.length; i++) { const e = J.ents[i]; if (e.proj) e.vx += this.vx * .85; } this.olhar = 0;
  }
  aPe(k, ap) {
    if (this.sobeR) { const e = this.sobeR; this.t++; if (this.inv > 0) this.inv--; this.x = aprox(this.x, e.esc, 2); this.y -= 2.3; this.an += .12; if (this.y <= e.y - 6) { this.y = e.y; this.sobeR = null; this.est = "livre"; this.x = e.esc + e.dentro * 12; this.vy = 0; this.chao = true; this.dir = e.dentro; } return; }
    if (this.plat instanceof EstacaoR && k.baixo && ap.c) { const e = this.plat; e.plataforma = false; e.solta = 16; this.plat = null; this.y += 3; this.agachado = false; this.alt = 42; ap = { ...ap, c: 0 }; }
    super.passo(k, ap); if (!this.naBarca && this.vy >= 0 && this.y > RIO.sup - DECK_B - 2 && !J.mapa.chaoFirme(this.x)) this.embarca(); const lado = lim(this.x - BICO_R * (this.dirB || 1), (J.trava ? J.trava[0] : 0) + 80, (J.trava ? J.trava[1] : 1e9) - 60); if (!this.naBarca) this.bx0 = aprox(this.bx0, lado, 2.6); // o barco vem sozinho para baixo de quem subiu
  }
  beirada(k) { return false; }
  ferir(d, x, f) { const nb = this.naBarca, vy = this.vy, vx = this.vx, r = super.ferir(nb ? d * .85 : d, x, f); if (r && nb && this.est !== "morto") { this.est = "livre"; this.vy = vy; this.vx = vx; this.dorT = 18; this.vel *= .72; jorra(this.cx + sorte(-40, 40), RIO.sup - 14, 9, 2.6, CASCO_B, { tam: 3, vida: 40 }); Som.fx("caixa"); } return r; }
  desenhar(c) {
    if (!this.naBarca) { this.barco(c, this.bx0, ondaR(this.bx0), 0, 0); return super.desenhar(c); } if (V.tinta && this.est === "morto") return; const pisca = this.inv > 0 && !(this.dorT > 0) && this.est !== "morto" && (this.inv >> 1) & 1;
    this.barco(c, this.bx, this.by, this.giro, pisca ? 0 : 1);
  }
  barco(c, x, y, giro, gente) {
    const A = window.ARTE.spr.barcor, v = this.vida / this.vidaMax, q = v > .62 ? 0 : v > .3 ? 1 : 2, f = A && A[q], im = V.tinta ? tinta("barcor", V.tinta) : IMT("barcor"), k = V.c; if (!f || !im) return; const s = this.viraT > 0 ? Math.max(.2, Math.abs(Math.cos(Math.PI * this.viraT / 10))) : 1;
    k.save(); k.translate(Math.round(x - c.x), Math.round(y - c.y)); k.scale(this.dirB * s, 1); k.rotate(giro);
    if (gente) { const n = this.quem, vira = this.dir !== this.dirB, qn = this.dorT > 0 || this.est === "morto" ? 19 : this.agachado ? (this.miraT > 0 ? 13 : 11) : this.miraT > 0 ? [12, 14, 15][this.mira] : this.ar && this.vy < 0 ? 9 : 8; k.save(); k.translate(BICO_R, -DECK_B); spr(n, qn, 0, 0, vira); k.restore(); }
    if (gente !== null) k.drawImage(im, f[0], f[1], f[2], f[3], -f[4], FUNDO_B - f[5], f[2], f[3]); k.restore();
  }
}
Mapa.prototype.chaoFirme = function (x) { return this.piso(x, RIO.sup - 30, RIO.sup + 20, false, true) != null; };
{ // o jogo cria o piloto do barquinho quando o mapa pede, e a câmera mostra mais água na frente dele
  const antes = J.comecar; J.comecar = function (id, ...r) { RIO.livre = false; antes.call(this, id, ...r); if (this.mapa && this.mapa.barquinho && !(this.jog instanceof Barqueiro)) { const j = this.jog; this.jog = new Barqueiro(j.quem, j.x, j.y); this.jog.muni = j.muni; this.camJa(); } };
  const cam = J.alvoCam; J.alvoCam = function () { const r = cam.call(this), j = this.jog, m = this.mapa; if (!m.barquinho || this.foco) return r; if (this.trava) { r[1] = lim(Math.min(RIO.sup - V.H * .72, j.y - V.H * .4), 0, m.h * T - V.H); return r; } r[0] = lim(j.x - V.W * .34, 0, m.w * T - V.W); r[1] = lim(RIO.sup - V.H * .7 + Math.min(0, j.y + DECK_B - RIO.sup) * .25, 0, m.h * T - V.H); return r; };
}
const noBarco = () => J.jog.naBarca && J.jog.est !== "morto";
function bateB(x, w, topo) { const j = J.jog; return noBarco() && Math.abs(j.cx - x) < 26 + w && j.by > RIO.sup - topo; } // o casco encostou em alguma coisa que está na água
function bateR(x, y, w, h) { const j = J.jog; return j.est !== "morto" && Math.abs(j.x - x) < 9 + w && y > j.y - j.alt && y - h < j.y; } // encostou em quem está de pé no barco

// ------------------------------------------------------------------ o que boia: tronco, galhada, banco de areia, galho baixo, redemoinho e onda
class ObsR { // k: 0 tronco, 1 galhada, 3 banco de areia
  constructor(x, y, o) { Object.assign(this, { x, k: o.k || 0, y, t: x % 90 | 0, foi: 0, largo: true, w: [22, 22, 0, 34][o.k || 0], topo: [9, 13, 0, 8][o.k || 0], vx: o.vx || 0 }); }
  passo() { this.t++; this.x += this.vx; if (this.foi) { this.foi++; if (this.foi > 60 && this.k !== 3) this.morto = true; return; } if (bateB(this.x, this.w - 14, this.topo)) { this.foi = 1; const j = J.jog; j.ferir(this.k === 3 ? 7 : 10, this.x + 30); j.vel *= .3; Som.fx("quebra"); J.trem(5); chuaR(this.x, 3); if (this.k !== 3) jorra(this.x, RIO.sup - 8, 12, 3, MADEIRA, { tam: 4, vida: 50 }); } }
  desenhar(c) { const a = this.k === 3 ? 0 : Math.sin(this.t * .05) * 1.5, y = RIO.sup + [11, 14, 0, 20][this.k] + a + (this.foi && this.k !== 3 ? this.foi * .8 : 0); spr("obj_furo", this.k, this.x - c.x, y - c.y, this.t & 0, this.foi && this.k !== 3 ? { giro: this.foi * .02 } : null); }
}
class GalhoR { // galho atravessado: abaixe
  constructor(x, y) { Object.assign(this, { x, y, t: 0, foi: 0, largo: true, naFrente: true }); }
  passo() { this.t++; const j = J.jog; if (this.foi) { this.foi++; return; } if (noBarco() && Math.abs(j.x - this.x) < 30 && (!j.agachado || j.ar)) { this.foi = 1; j.ferir(9, this.x + 20); Som.fx("mola"); J.trem(3); } if (Math.abs(j.x - this.x) < 60 && this.t % 5 === 0) jorra(this.x + sorte(-40, 40), RIO.sup - 70, 2, 1, FOLHAS, { tam: 2, vida: 50, g: .05 }); }
  desenhar(c) { const s = this.foi && this.foi < 30 ? Math.sin(this.foi * .9) * 3 : 0; spr("obj_furo", 4, this.x - c.x, RIO.sup - 60 + 64 + s - c.y); if (!this.foi && this.x > J.jog.x && (J.t >> 3) & 1 && this.x - J.jog.x < 210) txt("!", this.x - c.x, RIO.sup - 78 - c.y, "verm", 1, "c"); }
}
class RodaR { // redemoinho: pule por cima ou ele gira o barco
  constructor(x, y) { Object.assign(this, { x, y, t: 0, preso: 0, largo: true }); }
  passo() { this.t++; const j = J.jog, d = j.cx - this.x; if (this.t % 30 === 0 && Math.abs(d) < 260) Som.fx("bolha", .1); if (this.foi) return; if (this.preso) { this.preso++; j.x += lim(-d, -1.6, 1.6); j.vel *= .7; j.giro = Math.sin(this.preso * .35) * .22; if (this.preso % 8 === 0) { j.viraT = 10; J.fx(12, this.x + sorte(-30, 30), RIO.sup); } if (this.preso > 46) { this.foi = 1; j.ferir(9, this.x - 20); j.ar = true; j.vy = -4; j.vel = 2.6; chuaR(this.x, 4); } return; } if (noBarco() && !j.ar && Math.abs(d) < 34) { this.preso = 1; Som.fx("nada"); } }
  desenhar(c) { const k = V.c, x = this.x - c.x, y = RIO.sup + 4 - c.y; for (let r = 5; r > 0; r--) { const w = r * 11; k.fillStyle = r & 1 ? "#0c1c18" : "#3c6450"; for (let a = 0; a < 26; a++) { const g = a / 26 * 6.28 + this.t * .09 + r * .6; k.fillRect(Math.round(x + Math.cos(g) * w), Math.round(y + Math.sin(g) * w * .16 + (5 - r)), 6, 2); } } k.fillStyle = "#e8fff0"; for (let a = 0; a < 7; a++) { const g = a * .9 + this.t * .12, w = 14 + (a * 13 + this.t) % 46; k.fillRect(Math.round(x + Math.cos(g) * w), Math.round(y + Math.sin(g) * w * .16), 3, 1); } }
}
class OndaT { // onda grande: pule
  constructor(x, dir, o) { Object.assign(this, { x, dir: dir || -1, v: (o && o.v) || 1.5, h: (o && o.h) || 26, t: 0, y: RIO.sup, sempre: true, naFrente: true, largo: true, vida: (o && o.vida) || 420, nasce: 0 }); }
  passo() { this.t++; this.nasce = Math.min(1, this.t / 20); this.x += this.dir * this.v; if (this.t % 4 === 0) J.fx(12, this.x + sorte(-8, 8) + this.dir * 8, RIO.sup - this.h * .7, { esc: .7 }); if (!this.foi && this.nasce >= 1 && bateB(this.x, -8, 13)) { this.foi = 1; const j = J.jog; j.ferir(11, this.x + this.dir * -30); if (!RIO.livre) j.vel *= .3; else j.x += this.dir * 14; chuaR(this.x, 4); J.trem(5); } if (this.t > this.vida) this.morto = true; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(RIO.sup - c.y) + 6, H = this.h * this.nasce * Math.min(1, (this.vida - this.t) / 30); if (x < -60 || x > V.W + 60 || H <= 1) return; for (let i = -34; i <= 28; i += 2) { const q = i * -this.dir, h = Math.round(H * Math.exp(-(((q - 4) / 15) ** 2)) * (q > 4 ? .8 : 1)); if (h < 2) continue; k.fillStyle = "#16302c"; k.fillRect(x + i, y - h, 2, h + 2); k.fillStyle = "#4c7c68"; k.fillRect(x + i, y - h, 2, Math.min(h, 8)); k.fillStyle = "#e8fff0"; k.fillRect(x + i, y - h - 1, 2, h > 16 ? 4 : 1); } }
}
class CaixaF { // caixa de ferramentas boiando: conserta o casco
  constructor(x, y) { Object.assign(this, { x, y, t: x % 50 | 0 }); }
  passo() { this.t++; const j = J.jog; if (j.est === "morto" || Math.abs(j.cx - this.x) > 62 || j.y < RIO.sup - 60) return; if (j.vida >= j.vidaMax) return; this.morto = true; j.curar(28); Som.fx("kit"); Som.fx("caixa"); J.aviso(P("CASCO CONSERTADO!", "HULL FIXED!")); }
  desenhar(c) { spr("obj_furo", 5, this.x - c.x, RIO.sup + 6 + Math.sin(this.t * .06) * 1.5 - c.y); }
}
class ItemF extends Item { // item que cai e fica boiando
  passo() { if (this.cai) { this.vy += .12; this.y += this.vy; if (this.y >= RIO.sup - 8) { this.y = RIO.sup - 8; this.cai = 0; chuaR(this.x, 1, 1.4); } this.t++; return; } if (J.jog.naBarca) this.x += lim((J.jog.x - this.x) * .02, -.8, .8); super.passo(); }
}

// ------------------------------------------------------------------ peixes pré-históricos
class PeixeR { // base: dardo derruba, e ele cai de barriga para cima
  constructor(x, y, res) { Object.assign(this, { x, y, res, ac: 0, t: 0, est: "espera", vx: 0, vy: 0, inimigo: true, largo: true, pisca: 0, dir: -1, mw: 40, alt: 26, tonto: 0 }); }
  get fora() { return this.est === "espera" || this.est === "tonto" || this.est === "some"; }
  levar(t, f) { if (this.fora || this.est === "sombra") return false; this.pisca = 6; this.ac += t === "rede" || t === "flash" ? 9 : f; if (this.ac >= this.res) { this.est = "tonto"; this.t = 0; this.vy = -2.4; this.vx = .6; J.dormiram++; Som.fx("splash", .2); } return true; }
  caido() { this.vy = this.y < RIO.sup + 4 ? this.vy + .16 : 0; if (this.vy === 0) { if (!this.boiou) { this.boiou = 1; chuaR(this.x, 2, 2); this.y = RIO.sup + 6; } this.vx = 0; if (this.t % 70 === 30) J.zzz(this.x, this.y - 18); } this.x += this.vx; this.y += this.vy; }
  passaLonge() { if (this.x < J.cam.x - 260) this.morto = true; }
}
class PirararaR extends PeixeR { // sobe por baixo do barco: acelere ou freie quando a água borbulhar
  constructor(x, y) { super(x, RIO.sup + 60, 5); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, e = this.est, K = Math.round(62 / vel_()); if (e === "espera") { if (noBarco() && j.x > this.x) { this.est = "sombra"; this.t = 0; this.alvo = j.cx + j.vel * K * .92; this.x = this.alvo + 190; this.y = RIO.sup + 74; Som.fx("bolha"); if (!PirararaR.disse) { PirararaR.disse = 1; J.aviso(P("BOLHAS! TEM PEIXE GRANDE EMBAIXO. ACELERE OU FREIE!", "BUBBLES! BIG FISH BELOW. SPEED UP OR BRAKE!")); } } return; }
    if (e === "sombra") { this.x += (this.alvo - this.x) * .07; if (this.t % 4 === 0) { J.fx(12, this.alvo + sorte(-20, 20), RIO.sup + 1, { esc: sorte(.5, 1) }); } if (this.t % 14 === 0) Som.fx("bolha", .2); if (this.t > K) { this.est = "pula"; this.t = 0; this.x = this.alvo; this.y = RIO.sup + 50; this.vy = -5.6; this.foi = 0; chuaR(this.x, 5, 4); Som.fx("peban2", .2); J.trem(5); } return; }
    if (e === "pula") { this.vy += .19; this.y += this.vy; if (!this.foi && this.vy < 1 && noBarco() && Math.abs(j.cx - this.x) < 46 && j.by > this.y - 60 && j.by > RIO.sup - 60) { this.foi = 1; j.ferir(13, this.x + 20, true); j.ar = true; j.vy = -5.2; } if (this.y > RIO.sup + 60 && this.vy > 0) { chuaR(this.x, 3); this.morto = true; } return; }
    this.caido(); this.passaLonge();
  }
  desenhar(c) { if (this.est === "espera" || this.est === "sombra") { if (this.est === "sombra" && (J.t >> 2) & 1) txt("!", this.alvo - c.x, RIO.sup - 22 - c.y, "verm", 1, "c"); return; } const q = this.est === "tonto" ? 3 : 2; spr("peixer", q, this.x - c.x, this.y - c.y, false, this.pisca & 1 ? { tinta: "#fff" } : this.est === "pula" && this.vy > 0 ? { giro: Math.min(1.6, this.vy * .3) } : null); }
  nadar(c) { if (this.est === "sombra") sprAgua("peixer", (this.t >> 3) & 1, this.x - c.x, this.y - c.y, true, 1); }
}
class PirarucuR extends PeixeR { // salta por cima do barco: abaixe
  constructor(x, y, o) { super(x, RIO.sup + 40, 4); this.tras = o && o.tras; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, e = this.est; if (e === "espera") { if (noBarco() && j.x > this.x) { this.est = "avisa"; this.t = 0; } return; } const L = this.tras ? 1 : -1;
    if (e === "avisa") { this.x = j.x - L * 150; if (this.t % 4 === 0) J.fx(12, this.x + sorte(-14, 14), RIO.sup + 1, { esc: .8 }); if (this.t % 12 === 0) Som.fx("bolha", .2); if (this.t > 40 / vel_()) { this.est = "salta"; this.t = 0; this.y = RIO.sup + 20; this.vy = -5.1; this.vx = L * 2.5 + j.vel; this.dir = L; chuaR(this.x, 4, 3.4); if (!PirarucuR.disse) { PirarucuR.disse = 1; J.aviso(P("PIRARUCU GIGANTE SALTANDO! ABAIXE!", "GIANT ARAPAIMA LEAPING! DUCK!")); } } return; }
    if (e === "salta") { this.vy += .115; this.x += this.vx; this.y += this.vy; if (!this.foi && bateR(this.x, this.y + 12, 34, 26)) { this.foi = 1; j.ferir(12, this.x, true); } if (this.vy > 0 && this.y > RIO.sup + 20) { chuaR(this.x, 4, 3.4); this.morto = true; } return; } this.caido(); this.passaLonge();
  }
  desenhar(c) { if (this.est === "espera") return; if (this.est === "avisa") { if ((J.t >> 2) & 1) txt("!", this.x - c.x, RIO.sup - 24 - c.y, "verm", 1, "c"); return; } const q = this.est === "tonto" ? 7 : this.vy < -1.6 ? 5 : this.vy > 1.6 ? 6 : 4; spr("peixer", q, this.x - c.x, this.y - c.y, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); }
}
class CardumeR { // chama os peixinhos prateados em fila
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n || 5, largo: true, i: 0, t: 0 }); }
  passo() { if (!this.on) { if (noBarco() && J.jog.x > this.x) { this.on = 1; if (!CardumeR.disse) { CardumeR.disse = 1; J.aviso(P("CARDUME DE CLADOCYCLUS! ABAIXE OU ATIRE!", "A SCHOOL OF CLADOCYCLUS! DUCK OR SHOOT!")); } } return; } if (this.t++ % 13 === 0) { J.novo(new CladoR(J.jog.x + 250 + (this.i % 2) * 24)); if (++this.i >= this.n) this.morto = true; } }
  desenhar() { }
}
class CladoR extends PeixeR {
  constructor(x) { super(x, RIO.sup + 8, 1); Object.assign(this, { est: "salta", vy: -3.95 - Math.random() * .3, vx: -1.5, mw: 18, alt: 14, sempre: true, v0: 0 }); this.v0 = this.vy; }
  passo() { this.t++; if (this.pisca > 0) this.pisca--; if (this.est === "tonto") { this.caido(); return this.passaLonge(); } this.vy += .125; this.x += this.vx; this.y += this.vy; if (this.t % 63 < 1) J.fx(12, this.x, RIO.sup, { esc: .6 }); if (!this.foi && bateR(this.x, this.y + 5, 12, 10)) { this.foi = 1; J.jog.ferir(5, this.x); } if (this.vy > 0 && this.y > RIO.sup + 6) { J.fx(12, this.x, RIO.sup, { esc: .7 }); this.y = RIO.sup + 6; this.vy = this.v0; } if (this.x < J.cam.x - 60) this.morto = true; }
  desenhar(c) { spr("peixer", this.est === "tonto" ? 11 : this.vy < -1.3 ? 8 : this.vy > 1.3 ? 10 : 9, this.x - c.x, this.y - c.y, true, this.pisca & 1 ? { tinta: "#fff" } : null); }
}

// ------------------------------------------------------------------ pterossauros brasileiros. ALT_A: distância do meio do corpo até a base do quadro
const ALT_A = { tropeo: [16, 17, 86, 42, 62, 16, 66, 12], aladosr: [13, 40, 26, 30, 14, 16, 50, 26, 8, 30, 16, 14] };
const voaR = (n, q, x, y, vira, o) => spr(n, q, x, y + ALT_A[n][q], vira, o);
class VoadorR { // base: aparece na frente, sempre pela tela
  constructor(x, y, res, q) { Object.assign(this, { x, y, x0: x, res, q0: q, ac: 0, t: 0, est: "espera", vx: 0, vy: 0, an: 0, inimigo: true, largo: true, sempre: true, pisca: 0, dir: -1, mw: 24, alt: 22 }); }
  get fora() { return /espera|cai|foge/.test(this.est); } partes() { return this.fora ? [] : [[this.x, this.y + 12, this.mw, this.alt + 6]]; }
  levar(t, f) { if (this.fora) return false; this.pisca = 6; this.ac += t === "rede" || t === "flash" ? 9 : f; if (this.ac >= this.res) { this.est = "cai"; this.t = 0; this.vy = -2; this.vx = 1; J.dormiram++; Som.fx("ptera", .3); if (this.aoCair) this.aoCair(); } return true; }
  cai() { this.vy = this.y < RIO.sup ? this.vy + .15 : 0; if (this.vy === 0) { if (!this.boiou) { this.boiou = 1; chuaR(this.x, 2, 2); this.y = RIO.sup - 2; } this.vx = 0; if (this.t % 70 === 30) J.zzz(this.x, this.y - 18); } this.x += this.vx; this.y += this.vy; if (this.x < J.cam.x - 160) this.morto = true; }
}
class AnhangR extends VoadorR { // rouba dardo e foge; se acertar, ele devolve
  constructor(x, y) { super(x, RIO.sup - 130, 2, 0); }
  aoCair() { if (this.roubo) { J.novo(new ItemF(this.x, this.y, 0, { cai: 1 })); this.roubo = 0; } }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; this.an += .13; const j = J.jog, v = vel_(), e = this.est; if (e === "cai") return this.cai(); if (e === "espera") { if (noBarco() && j.x > this.x0) { this.est = "ronda"; this.t = 0; this.x = J.cam.x + V.W + 60; Som.fx("ptera"); } return; }
    if (e === "ronda") { this.x += (j.x + 130 - this.x) * .04 + j.vel * .8; this.y = RIO.sup - 126 + Math.sin(this.t * .06) * 8; if (this.t > 74 / v) { this.est = "mergulha"; this.t = 0; this.alvo = 42; if (!AnhangR.disse) { AnhangR.disse = 1; J.aviso(P("ANHANGUERA QUER SEUS DARDOS! ATIRE NELE!", "ANHANGUERA WANTS YOUR DARTS! SHOOT HIM!")); } } return; }
    if (e === "mergulha") { const n = 44 / v; this.x += (j.x + j.vel * 4 - this.x) * Math.min(1, this.t / n) * .16 + j.vel * .7; this.y += (j.y - 34 - this.y) * .07; if (bateR(this.x, this.y + 8, 20, 18)) { j.ferir(6, this.x); const n = Math.min(j.muni[0], [4, 7, 10][J.dif]); j.muni[0] -= n; this.roubo = n > 0; if (n) J.aviso(P("ELE LEVOU SEUS DARDOS! ACERTE PARA PEGAR DE VOLTA!", "HE TOOK YOUR DARTS! HIT HIM TO GET THEM BACK!")); this.est = "sobe"; this.t = 0; } else if (this.t > 80) { this.est = "sobe"; this.t = 0; } return; }
    this.dir = 1; this.x += j.vel + 1.2; this.y -= this.t < 60 ? .5 : 1.3; if (this.t > 200 || this.y < J.cam.y - 60) { this.morto = true; }
  }
  desenhar(c) { if (this.est === "espera") return; const q = this.est === "cai" ? 3 : this.est === "mergulha" ? 2 : Math.floor(this.an) & 1; voaR("aladosr", q, this.x - c.x, this.y - c.y, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); if (this.roubo) spr("itens", 0, this.x - c.x + this.dir * 44, this.y - c.y + 10); }
}
class TalasR extends VoadorR { // vem de frente com o bico rasgando a água: pule por cima ou atire
  constructor(x, y) { super(x, RIO.sup - 20, 4, 4); this.mw = 40; this.alt = 28; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; this.an += .12; const j = J.jog, e = this.est; if (e === "cai") return this.cai(); if (e === "espera") { if (noBarco() && j.x > this.x0) { this.est = "vem"; this.t = 0; this.x = J.cam.x + V.W + 90; this.y = RIO.sup - 80; Som.fx("ptera2", .4); if (!TalasR.disse) { TalasR.disse = 1; J.aviso(P("THALASSODROMEUS! PULE POR CIMA QUANDO ELE BAIXAR O BICO!", "THALASSODROMEUS! JUMP OVER WHEN HE LOWERS HIS BEAK!")); } } return; }
    this.x -= 1.5 * vel_() - (this.t < 40 ? j.vel * .8 : 0); this.y = aprox(this.y, RIO.sup - 18, 1.7); if (this.y > RIO.sup - 24 && this.t % 3 === 0) { J.fx(12, this.x - 52, RIO.sup, { esc: .7, vx: .5 }); if (this.t % 9 === 0) Som.fx("nada", .1); }
    if (!this.foi && noBarco() && Math.abs(j.cx - this.x) < 58 && j.by > this.y - 6) { this.foi = 1; j.ferir(12, this.x, true); j.vel *= .5; } if (this.x < J.cam.x - 120) this.morto = true;
  }
  desenhar(c) { if (this.est === "espera") return; voaR("aladosr", this.est === "cai" ? 7 : this.y > RIO.sup - 30 ? 5 : this.t >> 3 & 1 ? 4 : 6, this.x - c.x, this.y - c.y, true, this.pisca & 1 ? { tinta: "#fff" } : null); }
}
class CaiuaR { // bando do Paraná: vem em onda
  constructor(x, y, o) { Object.assign(this, { x, n: o.n || 5, largo: true, y }); }
  passo() { if (!noBarco() || J.jog.x < this.x) return; this.morto = true; Som.fx("ptera", .6); for (let i = 0; i < this.n; i++) J.novo(new CaiuB(J.cam.x + V.W + 40 + i * 42, i)); if (!CaiuaR.disse) { CaiuaR.disse = 1; J.aviso(P("BANDO DE CAIUAJARAS! ELES VÊM EM ONDA.", "A FLOCK OF CAIUAJARAS! THEY COME IN A WAVE.")); } } desenhar() { }
}
class CaiuB extends VoadorR {
  constructor(x, i) { super(x, RIO.sup - 60, 1, 8); Object.assign(this, { est: "voa", i, mw: 18, alt: 16 }); }
  passo() { this.t++; if (this.pisca > 0) this.pisca--; this.an += .2; if (this.est === "cai") return this.cai(); const j = J.jog; this.x -= 1.35 * vel_() - j.vel * .25; this.y = RIO.sup - 62 + Math.sin(this.t * .055 + this.i * .55) * 30; if (!this.foi && bateR(this.x, this.y + 6, 10, 12)) { this.foi = 1; j.ferir(5, this.x); } if (this.x < J.cam.x - 60) this.morto = true; }
  desenhar(c) { voaR("aladosr", this.est === "cai" ? 11 : 8 + (Math.floor(this.an) & 1), this.x - c.x, this.y - c.y, true, this.pisca & 1 ? { tinta: "#fff" } : null); }
}
class TropeoR extends VoadorR { // o gigante da tempestade: rasante, rasante e pouso no toldo
  constructor(x, y) { super(x, RIO.sup - 170, 1e9, 0); Object.assign(this, { mw: 46, alt: 34, k: 0, vidaMax: [16, 24, 30][J.dif], agarrado: false, chefe: false, nome: P("TROPEOGNATHUS", "TROPEOGNATHUS") }); this.vd = this.vidaMax; }
  get vez() { return ["frente", "tras", "pousa"][this.k % 3]; }
  levar(t, f) { if (this.fora || this.est === "chega") return false; this.pisca = 6; this.vd -= t === "flash" || t === "rede" ? 3 : Math.min(f, 4) * (this.est === "pousa" ? 1.4 : 1); if (t === "flash" || t === "rede") { this.agarrado = false; J.jog.peso = 1; this.est = "solta"; this.t = 0; } if (this.vd <= 0) { this.vd = 0; this.agarrado = false; J.jog.peso = 1; this.est = "cai"; this.t = 0; this.vy = -2; this.vx = .8; J.dormiram++; J.pontos++; J.chefe = this.antes || null; Som.fx("trop"); Som.jingle("chefe"); J.musicaT = 260; J.musicaV = "tempr"; J.novo(new ItemF(J.jog.x + 160, RIO.sup - 120, 7, { cai: 1 })); J.aviso(P("O TROPEOGNATHUS CANSOU! OLHA A ESTAÇÃO ALI NA FRENTE.", "TROPEOGNATHUS IS WORN OUT! THERE IS THE STATION AHEAD.")); } return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; this.an += .1; const j = J.jog, v = vel_(), e = this.est, t = this.t; if (e === "cai") return this.cai(); if (j.est === "morto") { this.agarrado = false; this.y -= 1; return; } if (e === "foge") { this.dir = 1; this.x += j.vel + 1.4; this.y -= 1.5; if (this.y < J.cam.y - 90) this.morto = true; return; } if (e !== "espera" && j.x > 884 * T) { this.agarrado = false; j.peso = 1; this.est = "foge"; J.chefe = this.antes || null; J.aviso(P("O TROPEOGNATHUS DESISTIU! OLHA A ESTAÇÃO ALI NA FRENTE.", "TROPEOGNATHUS GAVE UP! THERE IS THE STATION AHEAD.")); return; }
    if (e === "espera") { if (noBarco() && j.x > this.x0) { this.est = "chega"; this.t = 0; this.x = J.cam.x - 160; Som.fx("trop"); this.antes = J.chefe; J.chefe = this; J.aviso(P("QUE SOMBRA É ESSA? TROPEOGNATHUS!", "WHAT IS THAT SHADOW? TROPEOGNATHUS!")); } return; }
    if (e === "chega") { this.dir = 1; this.x += j.vel + 2.6; this.y = RIO.sup - 158; if (t > 150) { this.est = "mira"; this.t = 0; } return; }
    if (e === "mira") { const p = this.vez, L = p === "frente" ? 1 : -1; this.dir = -L; this.x += lim(j.x + L * (p === "pousa" ? 60 : 270) - this.x, -7, 7) + 0; if (Math.abs(j.x + L * 250 - this.x) > 90 && p !== "pousa") this.t = Math.min(this.t, 6); this.y += (RIO.sup - (p === "pousa" ? 160 : 128) - this.y) * .06; if (t === 12) Som.fx("trop", .5); if (t > 46 / v) { this.est = p === "pousa" ? "pousa0" : "rasa"; this.t = 0; this.foi = 0; } return; }
    if (e === "rasa") { const L = this.dir; this.x += L * 3.4 * v + j.vel * .9; this.y += (RIO.sup - 58 - this.y) * .12; if (!this.foi && bateR(this.x, this.y + 14, 52, 26)) { this.foi = 1; j.ferir(13, this.x, true); } if (t > 130 || (L > 0 ? this.x > J.cam.x + V.W + 130 : this.x < J.cam.x - 130)) { this.k++; this.est = "mira"; this.t = 0; this.y = RIO.sup - 160; } return; }
    if (e === "pousa0") { const X = j.bx - 14, Y = j.by - 66; this.x += (X - this.x) * .12 + j.vel; this.y += (Y - this.y) * .09; if (t > 44) { this.est = "pousa"; this.t = 0; this.agarrado = true; J.trem(6); Som.fx("quebra"); Som.fx("trop"); J.aviso(P("ELE POUSOU NO TOLDO! ATIRE PARA TRÁS!", "HE LANDED ON THE ROOF! SHOOT BACKWARDS!")); } return; }
    if (e === "pousa") { this.dir = 1; this.x = j.bx - 18; this.y = j.by - 62 + (t >> 3 & 1); j.peso = .55; if (t % 62 === 30) this.bica = 14; if (this.bica > 0 && --this.bica === 5) { Som.fx("morde"); if (!j.agachado) j.ferir(8, this.x); } if (t % 20 === 0) jorra(this.x, this.y + 10, 3, 1.4, ["#5c84b8", "#f0e8d8"], { tam: 3, vida: 40 }); if (t > 230 / v) { this.agarrado = false; j.peso = 1; this.est = "solta"; this.t = 0; } return; }
    if (e === "solta") { this.y -= 2; this.x += j.vel * .6 - .6; if (t > 46) { this.k++; this.est = "mira"; this.t = 0; } }
  }
  partes() { return this.fora || this.est === "chega" ? [] : [[this.x, this.y + 20, 50, 40], [this.x + this.dir * 52, this.y + 16, 20, 30]]; }
  desenhar(c) {
    if (this.est === "espera") return; const e = this.est, x = this.x - c.x, y = this.y - c.y, q = e === "cai" ? (this.boiou ? 7 : 6) : e === "rasa" ? 5 : e === "pousa" ? (this.bica > 0 ? 4 : 0) : e === "chega" ? 3 : [0, 1, 2, 1][Math.floor(this.an * 1.3) & 3]; if (!V.tinta && e !== "cai" && e !== "pousa") { const k = V.c; k.fillStyle = "rgba(8,12,16,.4)"; k.fillRect(Math.round(x - 50), Math.round(RIO.sup + 5 - c.y), 100, 3); k.fillRect(Math.round(x - 34), Math.round(RIO.sup + 8 - c.y), 68, 2); }
    voaR("tropeo", q, x, y, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); if (e === "mira" && this.vez !== "pousa" && (J.t >> 2) & 1) txt("!", lim(x, 12, V.W - 12), y + 40, "verm", 1, "c");
  }
}

// ------------------------------------------------------------------ bichos mansos da margem e a ilhota que olha
const MANSO_R = { garca: [0], bigua: [1], cigana: [2], jacana: [3], tartaruga: [4, 5], tracajas: [6, 6], bakiribu: [8, 9, 10, 11], martim: [7] };
class AveR { // enfeite: ninguém atira nelas. k: garca, bigua, cigana, jacana, tartaruga, tracajas, bakiribu, martim
  constructor(x, y, o) { Object.assign(this, { x, y: RIO.sup + (o.alt || 0) * -T + (o.dy || 0), k: o.k, t: x % 200 | 0, est: 0, largo: true, vira: !!o.vira, vx: 0 }); if (o.k === "martim") { this.est = 1; this.vx = 1.4; } }
  passo() { this.t++; const j = J.jog, a = this.x - j.x; if (this.k === "martim") { if (a < 280 && a > -300) { this.x += 1.9; this.y = RIO.sup - 60 + Math.sin(this.t * .05) * 22; } return; } if (!this.est && a < 104 && a > -60 && this.k !== "cigana" && this.k !== "garca") { this.est = 1; this.t = 0; if (/tart|traca/.test(this.k)) Som.fx("splash", .4); else Som.fx("ptera2", .1); } if (!this.est) return; if (/tart|traca/.test(this.k)) { this.x += .8; this.y += this.t > 14 ? .9 : 0; if (this.t === 26) chuaR(this.x, 1, 1.6); if (this.t > 60) this.morto = true; } else { this.x += 1.7; this.y -= 1.1; if (this.t > 300) this.morto = true; } }
  desenhar(c) { if (V.tinta) return; const Q = MANSO_R[this.k]; let q = Q[0]; if (this.k === "bakiribu") q = this.est ? 10 + (this.t >> 3 & 1) : this.t % 260 > 170 ? 9 : 8; else if (/tart|traca/.test(this.k)) q = Q[this.est]; else if (this.est && this.k === "bigua") q = 1; else if (this.est && this.k === "jacana") q = 3; spr("avesr", q, this.x - c.x, this.y - c.y + (this.k === "martim" ? (this.t >> 2 & 1) * 2 : 0), this.vira); }
}
class IlhaR { // uma ilhota que não estava no mapa
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, est: 0, fundao: true, largo: true, sempre: true, txt: o.txt, so: 1 }); }
  passo() { this.t++; const a = this.x - J.jog.x; if (!this.est && a < 150) { this.est = 1; this.t = 0; } if (this.est === 1) { if (this.t === 36) { Som.fx("matam", .5); if (this.txt) J.aviso(this.txt); } if (this.t > 120) this.so = Math.max(0, this.so - .012); if (this.so <= 0) this.morto = true; } }
  desenhar(c) { const x = this.x - c.x * .82 - J.cam.x * .0 - (this.x - this.x) , k = V.c, X = Math.round(this.x - c.x), y = Math.round(RIO.sup - 6 - c.y); if (X < -200 || X > V.W + 200) return; k.save(); k.beginPath(); k.rect(0, 0, V.W, y + 1); k.clip(); spr("matam", this.est && this.t > 30 && this.t < 100 ? 1 : 0, X, y + (1 - this.so) * 70, true, { esc: .56 }); k.restore(); k.fillStyle = "#e8f0d8"; for (let i = 0; i < 9; i++) k.fillRect(X - 74 + i * 14 + ((J.t >> 4) + i) % 3, y, 7, 1); }
}
class ChuvaR { // chuva e relâmpago a partir de um ponto do rio
  constructor(x, y, o) { Object.assign(this, { x, y, x1: o.x1 * T, t: 0, naFrente: true, largo: true, sempre: true }); }
  passo() { const j = J.jog; this.on = j.x > this.x && !J.solto; if (!this.on) return; if (!this.mus && !J.trava) { this.mus = 1; Som.musica("tempr"); J.musicaV = "tempr"; } this.t++; if (this.t % 330 === 60) { J.relamp = 22; J.raioX = Math.random(); J.raioQ = Math.random() * 4 | 0; Som.fx("trovao"); } }
  desenhar(c) { if (this.on && !V.tinta) J.chuva(V.c); }
}

// ------------------------------------------------------------------ a estação de pesquisa abandonada
const EST_R = [{ q: 0, h: 103, w: 88, agua: 40 }, { q: 1, h: 86, w: 80, agua: 35 }, { q: 2, h: 47, w: 118, agua: 14 }];
class EstacaoR { // plataforma velha: aperte para cima no barco para subir. Cabeçada no pé derruba, menos a última
  constructor(x, y, o) { const E = EST_R[o.q]; Object.assign(this, { x, E, w: E.w, pw: E.w / 2 - 4, pa: 0, y: RIO.sup + E.agua - E.h, plataforma: true, largo: true, dx: 0, dy: 0, vida: o.firme ? 1e9 : 2, treme: 0, t: 0, est: 0, inc: 0, solta: 0, dentro: 1, esc: x - E.w / 2 + 6 }); if (o.q === 2) this.esc = x - 24; }
  get firme() { return !this.est && !this.solta; }
  bate(n) { if (this.est) return; this.treme = 26; Som.fx("lataria"); jorra(this.x, this.y + 20, 12, 2, ["#a0522c", "#d8743c", "#7a9a7c"], { tam: 3, vida: 40 }); if (J.jog.plat === this) J.trem(6); this.vida -= n || 1; if (this.vida <= 0) { this.est = 1; this.t = 0; J.aviso(P("A PLATAFORMA VAI CAIR! PULE!", "THE PLATFORM IS GOING DOWN! JUMP!")); } }
  passo() { this.t++; if (this.treme > 0) this.treme--; if (this.solta > 0 && --this.solta === 0 && this.est < 2) this.plataforma = true; if (this.est === 1) { this.treme = 6; this.inc = aprox(this.inc, .1, .001); if (this.t % 10 === 0) Som.fx("corrente", .2); if (this.t > 84) { this.est = 2; this.t = 0; this.plataforma = false; Som.fx("estrondo"); J.trem(10); chuaR(this.x, 6, 4); if (J.jog.plat === this) J.jog.plat = null; } } if (this.est === 2) { this.inc += .012; this.dq = (this.dq || 0) + 1.7; if (this.t > 90) this.morto = true; } }
  desenhar(c) { const f = window.ARTE.spr.obj_pesq && window.ARTE.spr.obj_pesq[this.E.q], im = V.tinta ? tinta("obj_pesq", V.tinta) : IMT("obj_pesq"), k = V.c; if (!f || !im) return; const s = this.treme ? (J.t & 2 ? 1 : -1) : 0; k.save(); k.translate(Math.round(this.x - c.x + s), Math.round(RIO.sup + this.E.agua + (this.dq || 0) - c.y)); k.rotate(this.inc); k.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -f[5], f[2], f[3]); k.restore(); if (V.tinta) return; const j = J.jog; if (RIO.livre && this.firme && j.naBarca && Math.abs(j.x - this.x) < this.w / 2 + 46) { J.dicaUsar = { x: this.esc, y: this.y + 60 }; } }
}
class CadernoR { // o que ficou escrito na estação
  constructor(x, y, o) { Object.assign(this, { x, y, txt: o.txt, raio: 26, largo: true }); }
  get lugar() { return J.ents.find(e => e instanceof EstacaoR && Math.abs(e.x - this.x) < e.w / 2); }
  passo() { const e = this.lugar, j = J.jog; if (!e || e.est === 2) { this.morto = true; return; } this.y = e.y; if (!this.lido && !j.naBarca && Math.abs(j.x - this.x) < 20 && Math.abs(j.y - this.y) < 30) { this.lido = 1; Som.fx("item"); J.aviso(this.txt); J.avisoT = 240; } }
  desenhar(c) { spr("obj_pesq", 6, this.x - c.x, this.y - c.y + 1); if (!this.lido && !V.tinta) J.seta(Math.round(this.x - c.x), Math.round(this.y - c.y - 54), true); }
}

// ------------------------------------------------------------------ CHEFÃO: a mata-matá mutante. x é o meio do casco; so = quanto está fora d'água
const CAB_M = [[150, 6], [150, 20], [146, 26], [160, 34], [152, 92], [158, 26], [120, 82], [128, 64], [132, 26], [130, 20], [116, 62], [134, 48]]; // onde está a cabeça em cada quadro: distância e altura
FERA.matam = { mw: 90, alt: 70, res: 1e9, v: 1, cor: 2, dano: 13, cab: [150, 30], corpo: 170, vida: [48, 68, 84], couro: .9, voz: "matam", voz2: "matam2", nome: P("MATA-MATÁ MUTANTE", "MUTANT MATAMATA"), q: null };
class BolaA { // bola de água cuspida
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true }); }
  passo() { this.t++; this.vy += .11; this.x += this.vx; this.y += this.vy; if (this.t % 3 === 0) J.fx(0, this.x, this.y, { cor: "#b8ecd8", tam: 2, vx: 0, vy: 0, g: .06, vida: 16 }); if (bateR(this.x, this.y + 6, 7, 14)) { this.morto = true; J.jog.ferir(9, this.x - this.vx * 4, true); chuaR(this.x, 1, 2); return; } if (this.y > RIO.sup) { this.morto = true; chuaR(this.x, 2, 2.2); } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); k.fillStyle = "#1c4a48"; k.fillRect(x - 5, y - 4, 11, 9); k.fillRect(x - 4, y - 5, 9, 11); k.fillStyle = "#4c9c8c"; k.fillRect(x - 4, y - 4, 9, 8); k.fillStyle = "#c8fff0"; k.fillRect(x - 3, y - 3, 4, 2); k.fillRect(x - 3, y - 1, 2, 2); }
}
class Matam extends Chefao {
  constructor(x, y) { super(x, y, "matam", { caiu: P("A MATA-MATÁ FECHOU OS OLHOS E VIROU ILHA DE NOVO!", "THE MATAMATA CLOSED HER EYES AND BECAME AN ISLAND AGAIN!") }); Object.assign(this, { largo: true, longe: true, y0: RIO.sup + 15, so: 0, calma: 64, margem: 60, semCauda: true, sobeC: 0, ondaT: 0 }); }
  get olho() { return .8; } set olho(v) { }
  acorda() { this.escondido = false; this.x = J.trava[1] - 110; this.dir = -1; this.so = .62; espera_(this, "entra"); RIO.livre = true; }
  cabeca() { const [a, b] = CAB_M[this.quadro()] || CAB_M[2]; return [this.x + this.dir * a, this.y0 - b + (1 - this.so) * 110]; }
  partes() { if (this.so < .5 || this.est === "entra") return []; const [x, y] = this.cabeca(), g = this.est === "cospe" && this.t < 44 ? 1 : 0; const q = this.quadro(); if (q === 4) return [[this.x + this.dir * 98, this.y0, 40, 118], [x, y + 20, 36, 46]]; return [[x, y + 30 + g * 20, 38 + g * 8, 78 + g * 10], [this.x + this.dir * 86, this.y0, 26, 60]]; }
  levar(t, f, d) { if (this.est === "entra" || this.so < .5) return false; if (/flash|rede/.test(t) && /mergulha|sobe/.test(this.est)) return false; if (/boca|cospe/.test(this.est)) { f *= 1.6; const [x, y] = this.cabeca(); J.fx(4, x, y, { vida: 5, esc: .5 }); } return super.levar(t, f, d); }
  passo() { this.y = this.y0; this.vy = 0; this.chao = true; if (this.vd > 0) muniCai2(this); else { this.so = aprox(this.so, 1, .03); if (this.vd <= 0 && !this.limpou) { this.limpou = 1; for (const e of J.ents) if (e instanceof BolaA || e instanceof OndaT) e.morto = true; J.cena = false; J.foco = null; } } super.passo(); this.y = this.y0; this.vy = 0; this.chao = true; if (this.so > .4 && this.so < 1 && J.t % 5 === 0) J.fx(12, this.x + sorte(-90, 90), RIO.sup, { esc: .8 }); }
  grav() { } aoRugir() { const m = (J.trava[0] + J.trava[1]) / 2, x = J.jog.x < m ? m + 90 : m - 90; J.novo(new ItemF(x, J.cam.y + 10, 7, { cai: 1 })); J.novo(new ItemF(m, J.cam.y + 6, this.furia > 1 ? 1 : 0, { cai: 1 })); if (this.furia === 2) J.aviso(P("AS RACHADURAS DO CASCO ESTÃO BRILHANDO MAIS!", "THE CRACKS ON HER SHELL ARE GLOWING BRIGHTER!")); }
  escolhe() { const F = this.furia, L = F < 1 ? ["cabeca", "boca", "mergulha", "boca"] : F < 2 ? ["boca", "cospe", "mergulha", "bate", "cabeca"] : ["cospe", "mergulha", "bate", "boca", "cabeca"]; return L[this.seq % L.length]; }
  e_entra() {
    const t = this.t; J.cena = true; J.foco = { x: this.x - 30, y: RIO.sup - 50 }; if (t === 30) J.aviso(P("ESSA ILHA DE NOVO...", "THAT ISLAND AGAIN...")); if (t === 96) { Som.fx("matam2"); J.trem(4); } if (t > 90) this.so = Math.min(1, this.so + .012); if (t === 150) { Som.fx("matam"); J.trem(13); Ctl.vibra(240); chuaR(this.x - 60, 8, 4.4); } if (t > 236) { J.cena = false; J.foco = null; espera_(this, "anda"); J.aviso(window.CELULAR ? P("ENCOSTE NA PLATAFORMA E APERTE PARA CIMA PARA SUBIR!", "GO TO A PLATFORM AND PRESS UP TO CLIMB!") : P("ENCOSTE NA PLATAFORMA E APERTE PARA CIMA PARA SUBIR!", "GO TO A PLATFORM AND PRESS UP TO CLIMB!")); }
  }
  e_anda(dx, a, v, j) {
    if (Math.sign(dx) !== this.dir && a > 30) { espera_(this, "vira"); return; } const q = 236, d = a - q, [A, B] = J.trava; this.vx = Math.abs(d) > 14 ? Math.sign(dx) * Math.sign(d) * Math.min(1, Math.abs(d) * .03) * 1.15 * v : 0; this.x = lim(this.x + this.vx, A + 40, B - 40); this.an += .05;
    if (this.t > (this.calma - this.furia * 10) / v) { this.seq++; const n = this.escolhe(); if (n === "boca") Som.fx("matam2"); espera_(this, n); }
  }
  e_vira() { const t = this.t; this.so = t < 24 ? 1 - t / 24 * .7 : .3 + (t - 24) / 24 * .7; if (t === 24) { this.dir *= -1; chuaR(this.x, 4, 3); } if (t > 48) { this.so = 1; espera_(this, "anda"); this.t = 20; } }
  e_boca(dx, a, v, j) { // suga a água: acelere para longe; em cima da plataforma ela não alcança
    const t = this.t, E = 44 / v, [hx, hy] = this.cabeca(); if (t < E) return; if (t === Math.ceil(E) && !this.disse) { this.disse = 1; J.aviso(P("ELA ESTÁ SUGANDO O RIO! FUJA E ATIRE NA BOCA!", "SHE IS SUCKING IN THE RIVER! GET AWAY AND SHOOT HER MOUTH!")); }
    if (t % 8 === 0) Som.fx("nada", .1); if (t % 2 === 0) { const r = sorte(60, 230), y = RIO.sup + sorte(-34, 4); J.fx(0, hx + this.dir * r, y, { cor: escolha(RESPINGO), tam: 2, vx: -this.dir * r / 26, vy: (hy + 14 - y) / 26, g: 0, vida: 26 }); }
    const f = (j.x - hx) * this.dir; if (j.naBarca && f > -30 && f < 330) { j.puxa = -this.dir * [1.05, 1.4, 1.62][J.dif] * (1 + this.furia * .08); if (f < 34 && !j.ar) { j.ferir(15, hx, true); j.vel = 0; j.ar = true; j.vy = -4.6; j.puxa = 0; j.x += this.dir * 40; j.lanca = 24; Som.fx("morde"); chuaR(hx, 6, 4); this.pegou = 1; espera_(this, "volta"); return; } }
    if (t > E + 150) espera_(this, "volta");
  }
  e_cabeca(dx, a, v, j) { const t = this.t, E = Math.round(40 / v); if (t === 3) Som.fx("matam2", .4); if (t < E) { this.x -= this.dir * .7; return; } if (t === E) { Som.fx("matam", .5); chuaR(this.x + this.dir * 150, 4, 3.4); this.foi = 0; } if (t < E + 14) { this.x = lim(this.x + this.dir * 4.2, J.trava[0] + 30, J.trava[1] - 30); const [hx] = this.cabeca(); if (!this.foi) { if (Math.abs(j.x - hx) < 58 && j.y > RIO.sup - 62) { this.foi = 1; j.ferir(this.f.dano, this.x, true); } const p = J.ents.find(e => e instanceof EstacaoR && !e.est && Math.abs(e.x - hx) < 54); if (p) { this.foi = 1; p.bate(1); J.trem(8); } } } if (t > E + 26) espera_(this, "volta"); }
  e_mergulha(dx, a, v, j) { // some, e só o canudo do focinho mostra onde ela vai subir
    const t = this.t, [A, B] = J.trava; if (t < 34) { this.so = 1 - t / 34; if (t === 4) { Som.fx("splash"); chuaR(this.x, 6, 3); } return; } this.so = 0; const E = Math.round((160 - this.furia * 14) / v), M = Math.round([78, 66, 58][J.dif] / v); if (t < E - M) { this.x += lim(j.cx - this.x, -2.5 * v, 2.5 * v); this.mira = this.x = lim(this.x, A + 50, B - 50); if (t % 9 === 0) J.fx(12, this.x + sorte(-6, 6), RIO.sup, { esc: .6 }); return; }
    if (t < E) { if (t % 3 === 0) J.fx(12, this.mira + sorte(-70, 70), RIO.sup, { esc: sorte(.7, 1.1) }); if (t % 12 === 0) { Som.fx("bolha"); J.trem(2.5); } return; } this.foi = 0; Som.fx("matam"); chuaR(this.mira, 9, 4.6); J.trem(11); Ctl.vibra(160); this.dir = Math.sign(j.x - this.x) || this.dir; espera_(this, "sobe");
  }
  e_sobe(dx, a, v, j) { const t = this.t; this.so = Math.min(1, t / 12); if (!this.foi && t < 14) { if (j.naBarca && Math.abs(j.cx - this.x) < 80 && j.by > RIO.sup - 40) { this.foi = 1; j.ferir(14, this.x, true); j.ar = true; j.vy = -5.4; j.x += (Math.sign(j.x - this.x) || 1) * 30; } for (const e of J.ents) if (e instanceof EstacaoR && !e.est && Math.abs(e.x - this.x) < 84 && !e.levou) { e.levou = 1; e.bate(1); } } if (t === 14) for (const e of J.ents) if (e instanceof EstacaoR) e.levou = 0; if (t === 16 && this.furia + J.dif > 1) for (const d of [-1, 1]) J.novo(new OndaT(this.x + d * 100, d, { v: 2 * v, h: 24, vida: 200 })); if (t > 50) espera_(this, "volta"); }
  e_bate(dx, a, v) { const t = this.t, E = Math.round(40 / v); this.sobeC = t < E ? Math.min(16, t * .5) : Math.max(0, this.sobeC - 5); if (t === 6 && !this.disseO) { this.disseO = 1; J.aviso(P("ELA VAI BATER O CASCO! PULE A ONDA!", "SHE IS ABOUT TO SLAM HER SHELL! JUMP THE WAVE!")); } if (t === E) { Som.fx("estrondo"); J.trem(12); chuaR(this.x, 9, 4.6); for (const d of [-1, 1]) for (let i = 0; i < (this.furia > 1 && J.dif ? 2 : 1); i++) J.novo(new OndaT(this.x + d * (96 - i * 70), d, { v: 2.2 * v, h: 28, vida: 240 })); } if (t > E + 40) { this.sobeC = 0; espera_(this, "volta"); } }
  e_cospe(dx, a, v, j) { const t = this.t, E = Math.round(46 / v), n = 3 + this.furia + (J.dif > 1 ? 1 : 0); if (t === 4) Som.fx("bolha"); if (t < E) return; const i = (t - E) / 15; if (Number.isInteger(i) && i < n) { const [hx, hy] = this.cabeca(), x = hx + this.dir * 40, y = hy + 2, N = lim(Math.abs(j.x - x) / 3.4, 34, 74), X = j.x + (j.vx || 0) * N * .6 * (i % 2) + (i % 3 - 1) * 18 - x; J.novo(new BolaA(x, y, X / N, (j.y - 22 - y) / N - .055 * N)); Som.fx("lanca"); } if (t > E + n * 15 + 20) espera_(this, "volta"); }
  e_volta(dx, a, v) { this.so = aprox(this.so, 1, .05); if (this.t > 52 / v) espera_(this, "anda"); }
  e_tonta() { this.so = aprox(this.so, 1, .05); if (this.t > 120) espera_(this, "anda"); }
  quadro() { const e = this.est, t = this.t; if (this.vd <= 0) return t < 40 ? 7 : 9; if (this.dor > 0 && !/boca|cospe|cabeca/.test(e)) return 7; if (e === "entra") return t < 96 ? 0 : t < 150 ? 1 : t < 214 ? 6 : 2; if (e === "ruge") return 6; if (e === "tonta") return 8; if (e === "boca") return 3; if (e === "cabeca") return t < 40 / vel_() ? 2 : 5; if (e === "anda") return 4; if (e === "mergulha") return 5; if (e === "sobe") return t < 26 ? 6 : 2; if (e === "bate") return this.sobeC > 3 ? 4 : 2; if (e === "cospe") return t < 46 / vel_() ? 10 : 11; if (e === "volta") return 2; return 2; }
  desenhar(c) {
    if (this.escondido) return; const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y0 - c.y + (1 - this.so) * 110 - this.sobeC + Math.sin(J.t * .04) * 1.2), s = Math.round(RIO.sup - c.y); if (this.so <= .02) { if (!V.tinta && this.est === "mergulha") { const X = x + this.dir * 4; k.fillStyle = "#2c1c0c"; k.fillRect(X - 3, s - 13, 6, 15); k.fillStyle = "#8a6a3c"; k.fillRect(X - 2, s - 12, 4, 14); k.fillStyle = "#c89858"; k.fillRect(X - 2, s - 12, 1, 14); k.fillStyle = "#1c0c08"; k.fillRect(X - 1, s - 12, 2, 2); k.fillStyle = "#e8fff0"; k.fillRect(X - 9, s + 3, 6, 1); k.fillRect(X + 4, s + 3, 6, 1); if (this.t > 60 && (J.t >> 2) & 1) txt("!", X, s - 30, "verm", 1, "c"); } return; }
    if (!V.tinta) { k.fillStyle = "#3a2614"; for (let i = 0; i < 46; i += 2) { const w = Math.round(92 * Math.sqrt(1 - (i / 46) ** 2)); k.fillRect(x - w, y - 2 + i, w * 2, 2); } }
    const q = this.quadro(); if (this.furia > 0 && !V.tinta && this.vd > 0) for (let i = 0; i < 5; i++) halo(x - 62 + i * 30, y - 20 - (i % 2) * 18, 9 + this.furia * 3 + (J.t >> 3 & 1), "#ff9a34"); spr("matam", q, x, y, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); if (!V.tinta && this.est === "cabeca" && this.t < 40 && (J.t >> 2) & 1) txt("!", x + this.dir * 146, y - 62, "verm", 1, "c");
  }
  nadar(c) { if (!this.escondido && this.so < .3 && this.est === "mergulha" && this.t > 24) sprAgua("matam", 5, this.x - c.x, RIO.sup + 128 - c.y, this.dir < 0, 1); }
}
function muniCai2(b) { const j = J.jog; if (J.t % 130 !== 0 || !J.trava || b.est === "entra" || j.muni[0] + j.muni[1] * 2 > 16 || J.ents.some(e => e instanceof ItemF && e.q < 2)) return; const m = (J.trava[0] + J.trava[1]) / 2; J.novo(new ItemF(lim(j.x + (j.x < m ? 1 : -1) * sorte(20, 80), J.trava[0] + 40, J.trava[1] - 40), J.cam.y + 6, (b.caixas = (b.caixas || 0) + 1) % 3 ? 0 : 1, { cai: 1 })); } // ninguém fica sem dardo

Object.assign(CRIAR, {
  obsr: e => new ObsR(e.X, e.Y, e), galhor: e => new GalhoR(e.X, e.Y), rodar: e => new RodaR(e.X, e.Y), ondat: e => jaPassou(e, () => new Chama(e.X, () => new OndaT(J.cam.x + V.W + 60, -1, { v: 1.2, h: e.h || 27 }))) || new Nada_(), caixafer: e => new CaixaF(e.X, e.Y), pirararar: e => jaPassou(e, () => new PirararaR(e.X, e.Y)) || new Nada_(), pirarucur: e => jaPassou(e, () => new PirarucuR(e.X, e.Y, e)) || new Nada_(), cardumer: e => jaPassou(e, () => new CardumeR(e.X, e.Y, e)) || new Nada_(), anhangr: e => jaPassou(e, () => new AnhangR(e.X, e.Y)) || new Nada_(), talasr: e => jaPassou(e, () => new TalasR(e.X, e.Y)) || new Nada_(), caiuar: e => jaPassou(e, () => new CaiuaR(e.X, e.Y, e)) || new Nada_(), tropeor: e => jaPassou(e, () => new TropeoR(e.X, e.Y)) || new Nada_(),
  aver: e => new AveR(e.X, e.Y, e), ilhar: e => jaPassou(e, () => new IlhaR(e.X, e.Y, e)) || new Nada_(), chuvar: e => new ChuvaR(e.X, e.Y, e), estacaor: e => new EstacaoR(e.X, e.Y, e), cadernor: e => new CadernoR(e.X, e.Y, e)
});

Object.assign(CONSTRUIR, {
  riob() {
    PirararaR.disse = PirarucuR.disse = CardumeR.disse = AnhangR.disse = TalasR.disse = CaiuaR.disse = 0;
    const W = 1010, H = 28, Q = 17, L = [942, 988], m = new Mapa(W, H, "furo"); m.barquinho = true; m.semPeixe = false; m.ini = [9, Q - 1]; m.fim = [1000, Q - 1]; m.cor = AGUA_RIO; m.cacos = MADEIRA; RIO.sup = Q * T + 5;
    m.trechos = [{ x0: 0, x1: 250, terra: "furo", cen: "furo" }, { x0: 250, x1: 540, terra: "furo", cen: "rioa" }, { x0: 540, x1: W, terra: "furo", cen: "tempr" }]; m.terreno([[0, Q - 1], [3, Q - 1], [9, Q + 5]]).terreno([[1000, Q + 5], [1006, Q - 1], [W, Q - 1]]); m.agua(0, W - 1, Q);
    const e = (t, x, q) => m.ent(t, x, Q, q), it = (x, dy, q) => m.ent("item", x, Q - dy, { q }), av = (x, k, q) => e("aver", x, Object.assign({ k }, q)), de = f => (n, x, dy, q) => m.obj(n, x, Q + dy, Object.assign({ f }, q)), fu = de("furo"), pe = de("pesq"), diga = (x, a, b, r) => m.ent("aviso", x, Q - 1, { raio: r || 60, txt: P(a, b) });
    // 1. o furo: caminho estreito no meio da mata
    fu(7, 3.2, -.9); if (window.CELULAR) diga(11, "DIREITA ACELERA, ESQUERDA FREIA. PULE OS TRONCOS E ABAIXE NOS GALHOS!", "RIGHT SPEEDS UP, LEFT BRAKES. JUMP LOGS AND DUCK BRANCHES!"); else diga(11, "DIREITA ACELERA, ESQUERDA FREIA. PULE OS TRONCOS E ABAIXE NOS GALHOS!", "RIGHT SPEEDS UP, LEFT BRAKES. JUMP LOGS AND DUCK BRANCHES!");
    it(16, 2, 0); av(20, "garca", { dy: 6 }); e("obsr", 27, { k: 0 }); av(27, "tartaruga", { dy: -11 }); fu(2, 33, .7); av(33, "jacana", { dy: 0 }); e("galhor", 41); it(41, 1.4, 11); e("obsr", 52, { k: 1 }); av(56, "bigua", { dy: 4 }); it(60, 3.4, 0);
    e("cardumer", 60, { n: 4 }); av(74, "bakiribu", { dy: 6 }); av(77, "bakiribu", { dy: 6, vira: 1 }); e("obsr", 82, { k: 0 }); av(82.6, "tracajas", { dy: -10 }); e("caiuar", 86, { n: 4 }); av(96, "martim"); it(98, 3.6, 11); e("obsr", 104, { k: 3 }); av(104, "tartaruga", { dy: -14 }); e("posto", 112); it(116, 1.6, 7);
    e("galhor", 122); e("obsr", 132, { k: 0 }); e("pirararar", 136); fu(2, 143, .7); av(143, "jacana", { dy: 0 }); it(148, 2, 17); e("caiuar", 150, { n: 5 }); e("obsr", 164, { k: 1 }); e("galhor", 174); it(174, 1.4, 0); e("cardumer", 178, { n: 6 }); e("caixafer", 194); e("obsr", 200, { k: 0 }); av(200, "garca", { dy: -11 });
    e("rodar", 211); it(211, 4, 11); e("pirararar", 218); e("galhor", 232); av(238, "cigana", { alt: 0, dy: 2 }); fu(1, 238, .8);
    // 2. o encontro das águas
    e("posto", 250); it(253, 1.6, 0); diga(254, "O ENCONTRO DAS ÁGUAS! DE UM LADO CAFÉ PRETO, DO OUTRO CAFÉ COM LEITE.", "THE MEETING OF THE WATERS! BLACK COFFEE ON ONE SIDE, LATTE ON THE OTHER.");
    e("pirarucur", 262); it(272, 1.6, 17); e("obsr", 279, { k: 3 }); av(279, "tracajas", { dy: -13 }); e("anhangr", 284); e("obsr", 300, { k: 0 }); e("talasr", 306); it(318, 3.8, 11); e("cardumer", 322, { n: 6 }); e("ilhar", 338, { txt: P("AQUELA ILHA ACABOU DE PISCAR?", "DID THAT ISLAND JUST BLINK?") });
    e("pirararar", 344); e("caixafer", 356); e("obsr", 362, { k: 1 }); e("pirarucur", 368, { tras: 1 }); av(380, "bakiribu", { dy: 6 }); e("rodar", 384); it(384, 4, 16); e("anhangr", 390); e("talasr", 402); it(410, 1.6, 7); e("posto", 416); e("caiuar", 420, { n: 6 }); e("obsr", 434, { k: 3 }); av(434, "tartaruga", { dy: -14 });
    e("pirararar", 440); e("pirarucur", 452); e("obsr", 464, { k: 0 }); it(464, 4, 1); e("cardumer", 468, { n: 7 }); e("talasr", 484); e("caixafer", 496); e("rodar", 502); e("anhangr", 508); e("pirarucur", 520, { tras: 1 }); it(528, 1.6, 0);
    // 3. a tempestade
    e("posto", 540); e("chuvar", 541, { x1: W }); it(544, 1.6, 1); diga(546, "A TEMPESTADE CHEGOU. PULE AS ONDAS!", "THE STORM IS HERE. JUMP THE WAVES!"); e("ondat", 550); e("ondat", 562); e("obsr", 574, { k: 0 }); it(578, 3.8, 11); e("ondat", 580); e("ilhar", 598, { txt: P("A ILHA VEIO ATRÁS DA GENTE!", "THE ISLAND FOLLOWED US!") });
    e("pirararar", 600); e("ondat", 612); e("caixafer", 624); e("tropeor", 628); for (const x of [640, 662, 686, 712, 738, 764, 790, 816, 842]) it(x, 1.6, x % 4 ? 0 : 1); for (const x of [676, 726, 780, 830]) it(x, 1.6, 17); e("caixafer", 700); e("obsr", 720, { k: 0 }); e("ondat", 752); e("obsr", 776, { k: 1 }); e("caixafer", 800); e("ondat", 822); it(858, 1.6, 7); av(880, "bakiribu", { dy: 6 });
    e("caixafer", 890); e("ondat", 894); e("obsr", 908, { k: 1 });
    // 4. a estação abandonada
    e("posto", 926); it(929, 1.6, 7); it(932, 1.6, 0); it(934.6, 1.6, 1); pe(7, 918, 1.1); pe(3, 937, 1); pe(4, 939.4, 1.2); diga(924, "UM CENTRO DE PESQUISA ABANDONADO NO MEIO DO RIO...", "AN ABANDONED RESEARCH STATION IN THE MIDDLE OF THE RIVER...");
    e("estacaor", 952, { q: 1 }); e("estacaor", 965, { q: 0, firme: 1 }); e("estacaor", 978, { q: 2 }); e("cadernor", 966, { txt: P("CADERNO: DIA 112. A LUZ NO CÉU VOLTOU. A TARTARUGA CRESCEU DE NOVO. VAMOS EMBORA AMANHÃ.", "NOTEBOOK: DAY 112. THE LIGHT IN THE SKY IS BACK. THE TURTLE GREW AGAIN. WE LEAVE TOMORROW.") }); m.ent("item", 964, Q - 4.9, { q: 7 }); m.ent("item", 953, Q - 3.8, { q: 0 }); m.ent("item", 979, Q - 1.8, { q: 16 });
    e("arena", L[0], { x0: L[0], x1: L[1], aberta: 1, musica: "chefemata", chefe: (x, y) => new Matam(x, y) }); m.ent("saida", 0, 0, { trava: 1, invis: 1 }); fu(7, 1007, -.9); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
