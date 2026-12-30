// Jurassic Finds 2, fase 4: o galpão na selva. Trilha de noite > sala dos tanques > escuro com o filhote que brilha > estegorraptor > caldeiras > o tiranossauro de duas cabeças
"use strict";
const GOSMA_GP = ["#2cf0d8", "#9cfff0", "#0c8c94", "#e0fffa"], ROSA_GP = ["#ff4cb8", "#ffb0e4", "#a81878", "#ffe0f4"], LIMAO_GP = ["#e8ff34", "#b8d818", "#90a814", "#fbffb0"], LAR_GP = ["#ff9a2c", "#ffd074", "#c85408", "#fff0b0"], CORAL_GP = ["#ff6a6a", "#ffb0a0", "#a82c3c", "#e8b04c"], RUBI_GP = ["#ff2c4c", "#ff9cac", "#b40c38", "#ffe4e8"], TIJOLO_GP = ["#7c2c24", "#a84838", "#3c1410", "#c87c64"], AGUA_GP = ["#06303c", "#12a8a0", "#b0fff0"];
const TQ_GP = "#2cf0d8", dentroGp = x => Math.abs(x - J.cam.x - V.W / 2) < V.W / 2 + 130;
Object.assign(CAPA, { 12: { arma: 34, fim: 58, espera: 62, ve: 190, perto: 92 } });

Object.assign(CENARIOS, {
  galpaof: { chao: 45, l: [["pano", "pano_galpaof", { y: -36, vy: .1 }], ["solta", "parquem", { v: .55, base: 172, vy: .6, vao: [190, 380] }]] },
  galpaoi: { chao: 45, l: [["pano", "pano_galpaoi", { y: -30, vy: .1 }], ["faz", (...a) => fundoVivo(...a)]] },
  galpaoj: { chao: 45, l: [["pano", "pano_galpaoj", { y: -30, vy: .1 }]] },
  galpaoa: { chao: 45, l: [["pano", "pano_galpaoa", { y: -30, vy: .1 }]] },
  galpaoz: { chao: 45, l: [["pano", "pano_galpaoz", { y: -36, vy: .1 }]] }
});
function giraGp(n, q, x, y, g, e, vira, cor) { // desenha rodando em volta do próprio meio
  const A = window.ARTE.spr[n], im = V.tinta || cor ? tinta(n, V.tinta || cor) : IMT(n); if (!A || !im || !A[q]) return; const f = A[q], k = V.c; k.save(); k.translate(Math.round(x), Math.round(y)); k.rotate(g); k.scale((vira ? -1 : 1) * e, e); k.drawImage(im, f[0], f[1], f[2], f[3], -f[2] / 2, -f[3] / 2, f[2], f[3]); k.restore();
}
function haloGp(x, y, r, cor, a) { const k = V.c, v = k.globalAlpha; k.globalAlpha = v * (a || .55); halo(x, y, r, cor); k.globalAlpha = v; } // brilho leve: não tapa o desenho
function bolaGp(x, y, r, pal) { const k = V.c; x = Math.round(x); y = Math.round(y); for (let i = -r; i <= r; i++) { const w = Math.round(Math.sqrt(r * r + .6 * r - i * i) || 1); k.fillStyle = i > r * .35 ? pal[2] : pal[0]; k.fillRect(x - w, y + i, w * 2, 1); } if (r > 1) { k.fillStyle = pal[3]; k.fillRect(x - (r >> 1), y - (r >> 1), Math.max(1, r >> 1), Math.max(1, r >> 2)); } } // bolinha de líquido com luz e sombra
const raioGp = r => Math.max(4, Math.round(r / 4) * 4);

// ------------------------------------------------------------------ o escuro: só aparece o que brilha. Cada coisa que tem luz diz onde ela está em luzes()
class BreuGp {
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, k: 0, t: 0, id: o.id, modo: o.modo, txt: o.txt, fala: o.fala, naFrente: true, largo: true, sempre: true }); if (o.id && J.ponto && J.jog.x > this.x1 - 40) this.fim = 1; }
  ligar() { if (this.fim) return; this.fim = 1; Som.fx("choque", .3); J.aviso(this.fala || P("LUZ! AGORA SIM.", "LIGHTS! MUCH BETTER.")); }
  passo() {
    this.t++; const j = J.jog, d = !this.fim && j.x > this.x0 && j.x < this.x1 && (!this.modo || J.mapa.breuB); if (d && !this.viu && !this.modo) { this.viu = 1; Som.fx("choque", .4); Som.fx("vidro", .3); J.aviso(this.txt || P("A LUZ CAIU! SÓ DÁ PARA VER O QUE BRILHA.", "THE LIGHTS WENT OUT! YOU CAN ONLY SEE WHAT GLOWS.")); }
    this.k = aprox(this.k, d ? 1 : 0, this.modo ? .04 : .025); if (this.k > 0 || this.meu) { J.mapa.breuK = this.k; this.meu = this.k > 0; }
  }
  desenhar(c) {
    if (this.k <= 0 || V.tinta) return; const j = J.jog, k = V.c, B = 8, WB = Math.ceil(V.W / B) * B, luz = [[j.x - c.x, j.y - c.y - 24, 44, null]]; for (const e of J.ents) if (e.luzes && !e.morto && dentroGp(e.x)) for (const [x, y, r, cor] of e.luzes()) if (r > 5) luz.push([x - c.x, y - c.y, r, cor]);
    for (let y = 0; y < V.H; y += B) { let ini = 0, ant = -1; const L = luz.filter(l => Math.abs(l[1] - y - 4) < l[2] * 1.5); for (let x = 0; x <= WB; x += B) { let n = -1; if (x < WB) { let f = 9; for (const [a, b, r] of L) { const h = Math.hypot(x + 4 - a, y + 4 - b) / r; if (h < f) f = h; } n = Math.round(lim((f - .62) * 20, 0, 15) * this.k); } if (n !== ant) { if (ant > 0) { k.fillStyle = xadrez(ant, "#03060e"); k.fillRect(ini, y, x - ini, B); } ini = x; ant = n; } } }
    for (const [x, y, r, cor] of luz) if (cor && x > -90 && x < V.W + 90) haloGp(x, y, raioGp(r * .66), cor, .34);
    for (const e of J.ents) if (e.inimigo && !e.fora && !(e.dorme > 0) && !e.chefe && dentroGp(e.x) && (J.t + (e.x | 0)) % 130 > 12) { const d = e.dir || 1, x = Math.round(e.x - c.x + d * (e.mw + 22)), y = Math.round(e.y - c.y - (e.olhoY || e.alt * .95)); k.fillStyle = "#ffee74"; k.fillRect(x, y, 3, 2); k.fillStyle = "#ffffff"; k.fillRect(x + (d > 0 ? 1 : 0), y, 1, 1); }
    if (J.mapa.velaGp) J.mapa.velaGp.placa(c);
  }
}
class AlavGp extends Alavanca { // chave de luz na parede
  constructor(x, y, o) { super(x, y, o); this.raio = 22; if (J.ponto && J.jog.x > x + 20) this.feito = true; }
  luzes() { return [[this.x, this.y - 28, this.feito ? 40 : 30, this.feito ? "#ffee90" : "#8cff4c"]]; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_mutan", 7, x, y + 2, this.feito); if (!V.tinta) haloGp(x, y - 34, this.feito ? 20 : J.t & 16 ? 16 : 12, this.feito ? "#ffee90" : "#8cff4c"); }
}

// ------------------------------------------------------------------ luzes e enfeites
class LampGp { // lustre de galpão: balança; apagado = trecho escuro
  constructor(x, y, o) { Object.assign(this, { x, y, t: x * 3 % 200 | 0, off: o.off, pis: o.pisca, longe: true, largo: true }); }
  get on() { return !this.off && !(J.mapa.breuK > .5) && !(this.pis && (this.t % 170 < 7 || this.t % 230 > 222)); }
  passo() { this.t++; } luzes() { return this.on ? [[this.x, this.y - 6, 60, "#ffc857"]] : []; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, g = Math.sin(this.t * .02) * .05; spr("obj_mutan2", 5, x + g * 60, y, false, { giro: -g }); if (this.on && !V.tinta) { haloGp(x + g * 90, y - 4, 40, "#ffc857"); haloGp(x + g * 90, y + 6, 20, "#fff0b0"); } }
}
class CoguGp { // cogumelos luminosos: encostou, acende mais e solta esporo
  constructor(x, y, o) { Object.assign(this, { x, y, k: 0, vira: x % 2 > 1, longe: true, largo: true }); }
  passo() { const j = J.jog, p = Math.abs(j.x - this.x) < 30 && Math.abs(j.y - this.y) < 40; this.k = aprox(this.k, p ? 1 : 0, p ? .12 : .006); if (this.k > .3 && J.t % 9 === 0) J.fx(0, this.x + sorte(-18, 18), this.y - sorte(10, 26), { cor: escolha(GOSMA_GP), tam: 2, vy: -.5, vx: sorte(-.3, .3), g: -.004, vida: 70 }); if (p && !this.foi) { this.foi = 1; Som.fx("bolha", .3); } if (!p) this.foi = 0; }
  luzes() { return [[this.x, this.y - 14, 34 + this.k * 34, TQ_GP]]; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (!V.tinta) haloGp(x, y - 14, raioGp(22 + this.k * 14 + Math.sin(J.t * .04 + this.x) * 4), TQ_GP); spr("obj_mutan2", 3, x, y + 4, this.vira); }
}
class SapoGp { // perereca que acende
  constructor(x, y) { Object.assign(this, { x, y, y0: y, t: x % 50, vy: 0, dir: x % 2 > 1 ? 1 : -1 }); }
  passo() { this.t++; const j = J.jog; if (this.y < this.y0 || this.vy < 0) { this.vy += .2; this.y = Math.min(this.y0, this.y + this.vy); this.x += this.dir * 1.6; if (this.y >= this.y0) this.vy = 0; return; } if (this.t % 260 === 0 && Math.abs(j.x - this.x) < 160) Som.fx("bolha", .2); if (Math.abs(j.x - this.x) < 44 && this.t > 24) { this.dir = Math.sign(this.x - j.x) || 1; this.vy = -3; this.t = 0; Som.fx("bolha", .4); if (J.mapa.piso(lim(this.x + this.dir * 46, 4, J.mapa.w * T - 4), this.y - 6, this.y + 6, true, false) == null) this.dir *= -1; } }
  luzes() { return [[this.x, this.y - 8, 20, "#8cff34"]]; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (!V.tinta) haloGp(x, y - 7, 12, "#8cff34"); spr("brilhos", this.y < this.y0 ? 9 : 8, x, y + 1, this.dir < 0); }
}
class MaripGp { // mariposa gigante em volta da luz
  constructor(x, y) { Object.assign(this, { x, y, x0: x, y0: y, t: x * 7 % 300 | 0, largo: true }); }
  passo() { this.t++; this.x = this.x0 + Math.sin(this.t * .019) * 52 + Math.sin(this.t * .007) * 22; this.y = this.y0 + Math.sin(this.t * .043) * 15; }
  luzes() { return [[this.x, this.y, 22, TQ_GP]]; }
  desenhar(c) { const A = window.ARTE.spr.brilhos, im = IMT("brilhos"), f = A && A[10], k = V.c; if (!f || !im) return; const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), w = Math.max(4, Math.round(f[2] * (.3 + .7 * Math.abs(Math.cos(this.t * .24))))); if (!V.tinta) haloGp(x, y, 12, TQ_GP); k.drawImage(im, f[0], f[1], f[2], f[3], x - (w >> 1), y - (f[3] >> 1), w, f[3]); }
}
class BesouGp { // vaga-lume grande andando na parede
  constructor(x, y) { Object.assign(this, { x, y, x0: x, t: x * 5 % 200 | 0, dir: 1, longe: true, largo: true }); }
  passo() { this.t++; if (this.t % 220 < 60) { this.x += this.dir * .5; if (Math.abs(this.x - this.x0) > 26) this.dir = Math.sign(this.x0 - this.x); } }
  get on() { return Math.sin(this.t * .06) > -.2; } luzes() { return this.on ? [[this.x, this.y - 4, 18, "#b8ff4c"]] : []; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.on && !V.tinta) haloGp(x, y - 4, 12, "#b8ff4c"); spr("brilhos", 11, x, y, this.dir < 0); }
}
// ------------------------------------------------------------------ o veleiro: saurópode com vela nas costas. Mora no salão alagado e atravessa a água levando a gente; a vela acesa é a luz do salão
const LOMBO_VG = [[-128, 64], [-61, 62], [-42, 65], [-7, 69], [21, 71], [53, 67], [70, 69], [95, 77]], AMBAR_GP = "#ffb43c";
class VelaGp {
  constructor(x, y, o) { Object.assign(this, { cx: x, c0: x, c1: o.x1 * T, fy: y + 50, y: y + 50, x, est: "apagado", t: 0, an: 0, v: 0, br: 0, sus: 0, so: 0, so2: 0, pw: 111, pa: 66, dx: 0, dy: 0, plataforma: true, largo: true, sempre: true, longe: false }); J.mapa.velaGp = this; if (J.ponto && J.jog.x > this.c1) { this.cx = this.c1; this.est = "fica"; this.t = 300; this.br = 1; } this.pos(); }
  pos() { this.x = this.cx - 16; if (J.jog) this.pa = perfil(LOMBO_VG, J.jog.x - this.cx); }
  topo(x) { return this.y - perfil(LOMBO_VG, x - this.cx); }
  assusta() { if (this.sus > 0) return; this.sus = 46; Som.fx("velas", .3); }
  passo() {
    this.t++; const j = J.jog, e = this.est, em = j.plat === this, ox = this.cx, oy = this.y; if (this.sus > 0) this.sus--; this.so = em ? 0 : this.so + 1;
    if (e === "apagado") { this.esc = J.mapa.breuK > .9 && Math.abs(j.x - this.cx) < 300 ? (this.esc || 0) + 1 : 0; if (this.esc > 70 || em) { espera_(this, "espera"); Som.fx("velas"); J.aviso(P("NÃO É BARCO, É UM BICHO COM VELA! SUBA NAS COSTAS DELE.", "THAT IS NOT A BOAT, IT IS AN ANIMAL WITH A SAIL! CLIMB ON ITS BACK.")); } }
    else if (e === "espera") { this.v = 0; if (this.t % 380 === 300 && Math.abs(j.x - this.cx) < 260) Som.fx("velas", .4); this.em = em && j.x > this.cx - 96 ? (this.em || 0) + 1 : 0; if (this.em > 14) { espera_(this, "vai"); Som.fx("velas"); J.aviso(P("SEGURE FIRME! ESTE VELEIRO TEM PATAS.", "HOLD ON! THIS SAILBOAT HAS LEGS.")); } }
    else if (e === "vai") { const m = this.cx - this.c0; this.v = aprox(this.v, this.so < 80 ? .82 : 0, .03); if (m > 250 && !this.ven && em) { this.ven = 1; espera_(this, "vento"); Som.fx("lanca"); Som.fx("velas"); J.aviso(P("O VENTO ENCHEU A VELA! ABAIXE E SEGURE!", "THE WIND FILLED THE SAIL! DUCK AND HOLD ON!")); } }
    else if (e === "vento") { this.v = aprox(this.v, 2.1, .04); if (this.t % 26 === 1) Som.fx("lanca"); if (this.t % 3 === 0) J.fx(0, J.cam.x - 6, J.cam.y + sorte(20, 150), { cor: escolha(["#5c8c3c", "#8cb450", "#c8a048"]), tam: 2, vx: sorte(5, 8), vy: sorte(-.4, .8), vida: 70 }); if (em && this.t > 26 && !j.agachado) { j.x += 1.25; if (j.x > this.cx + 84 && J.dif > 0) { this.joga = 30; j.vy = -3.6; j.chao = false; j.plat = null; Som.fx("lanca"); } } if (this.t > 150 || this.so > 60) espera_(this, "vai"); }
    else if (e === "volta") { this.v = aprox(this.v, -2.6, .06); if (this.cx <= this.c0) { this.cx = this.c0; this.v = 0; this.ven = 0; espera_(this, "espera"); } }
    else if (e === "fica") { this.v = 0; if (this.t === 24) Som.fx("velas"); if (this.t % 700 === 500 && Math.abs(j.x - this.cx) < 260) Som.fx("velas", .4); }
    if (this.joga > 0) { this.joga--; j.x += 3.4; if (j.est !== "livre") this.joga = 0; } // o vento leva quem não se abaixou
    if (/vai|vento/.test(e)) { if (this.cx >= this.c1) { this.cx = this.c1; this.v = 0; espera_(this, "fica"); Esp.soma(10); J.aviso(P("CHEGAMOS! OBRIGADO PELA CARONA, VELEIRO.", "WE MADE IT! THANKS FOR THE RIDE, SAILBOAT.")); } else if (this.so > 70 && j.x < this.cx - 190) espera_(this, "volta"); }
    this.cx = lim(this.cx + this.v, this.c0, this.c1); this.an += Math.abs(this.v) * .075; if (Math.abs(this.v) > .3 && this.t % 14 === 0) { J.fx(12, this.cx + 62, this.fy - 30, { vida: 14 }); if (this.t % 42 === 0) Som.fx("nada", .3); }
    this.br = aprox(this.br, e === "apagado" ? 0 : this.sus > 0 || e === "vento" ? 1.3 : 1, .02); this.y = this.fy + Math.sin(this.t * .045) * 1.4; this.dx = this.cx - ox; this.dy = this.y - oy; this.pos();
  }
  luzes() { const b = this.br; return [[this.cx - 6, this.y - 92, 92 * b, AMBAR_GP], [this.cx - 70, this.y - 66, 52 * b, null], [this.cx + 66, this.y - 74, 54 * b, null], [this.cx + 130, this.y - 88, 40 * b, null]]; }
  desenhar(c) {
    const x = this.cx - c.x, e = this.est, t = this.t; if (x < -230 || x > V.W + 230) return; let q; if (this.sus > 0 || e === "vento") q = 12; else if (Math.abs(this.v) > .2) { q = Math.floor(this.an) % 8; if (this.v < 0) q = 7 - q; } else if (e === "fica") q = t < 110 ? 9 : t % 520 > 330 ? 11 : t % 260 < 80 ? 10 : 8; else q = e === "espera" ? t < 40 ? 9 : t % 240 < 130 ? 10 : 8 : 8;
    spr("velas", q, x, this.y - c.y); if (!(J.mapa.breuK > 0)) this.placa(c);
  }
  placa(c) { // por cima do escuro
    const x = this.cx - c.x, e = this.est, t = this.t; if (e === "espera" && t > 50 && !V.tinta && (J.t >> 4) & 1) { txt(P("SUBA!", "HOP ON!"), x - 84, this.y - c.y - 122, "ouro", 1, "c"); J.seta(x - 84, this.y - c.y - 106, true); }
  }
}
class EnguiaGp extends Espreita { // poraquê do salão: a luz na água avisa de onde ele vai saltar
  passo() { const e = this.est; super.passo(); if (this.est === "salta" && e !== "salta") { Som.fx("choque", .2); const v = J.mapa.velaGp; if (v && Math.abs(v.cx - this.x) < 200) v.assusta(); } }
  luzes() { const e = this.est; return e === "avisa" ? [[this.x, this.y0 - 4, 14 + this.t, "#8cf4ff"]] : e === "salta" ? [[this.x, this.y - 16, 48, "#8cf4ff"]] : []; }
  desenhar(c) { if (this.est === "avisa" && !V.tinta) { haloGp(this.x - c.x, this.y0 - c.y, 12 + (this.t >> 2), "#8cf4ff"); if (J.t & 4) txt("!", this.x - c.x, this.y0 - c.y - 30, "verm", 2, "c"); } super.desenhar(c); }
}
class MorceGp { // pterossauros do tamanho de um morcego, dormindo de ponta-cabeça. Passou perto, o bando voa
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, voo: 0, n: (o && o.n) || 5, largo: true, l: null }); this.l = Array.from({ length: this.n }, (_, i) => ({ x: (i - (this.n - 1) / 2) * 17 + ruido1(i + x) * 8, y: ruido1(i * 3 + x) * 9, f: i * 7 })); }
  passo() { this.t++; const j = J.jog; if (!this.voo && Math.abs(j.x - this.x) < 74 && Math.abs(j.y - this.y) < 190) { this.voo = 1; Som.fx("pterinho", .3); this.d = Math.sign(this.x - j.x) || 1; } if (this.voo && ++this.voo > 190) this.morto = true; }
  onde(b) { const v = Math.max(0, this.voo - b.f); return v ? [this.x + b.x + this.d * v * 2.1 + Math.sin(v * .1 + b.f) * 14, this.y + b.y + 12 - v * .5 + Math.sin(v * .13 + b.f) * 16, v] : [this.x + b.x, this.y + b.y, 0]; }
  luzes() { return this.l.map(b => { const [x, y] = this.onde(b); return [x, y + 8, 14, "#ff8cf0"]; }); }
  desenhar(c) { for (const b of this.l) { const [x, y, v] = this.onde(b); if (!V.tinta) haloGp(x - c.x, y - c.y + (v ? 0 : 9), 12, "#e88cff"); if (v) spr("brilhos", 4 + [0, 1, 2, 1][(v >> 2) & 3], x - c.x, y - c.y + 8, this.d < 0); else spr("brilhos", 7, x - c.x + Math.sin(this.t * .03 + b.f) * 1, y - c.y, false, { topo: true }); } }
}
class AnquiGp { // filhote de anquilossauro: levou susto, vira bola e sai rolando, contente, derrubando quem estiver no caminho
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, est: "anda", t: x % 90 | 0, dir: x % 2 > 1 ? 1 : -1, g: 0, largo: true }); }
  passo() {
    this.t++; const j = J.jog, d = this.x - j.x, m = J.mapa, chao = () => { const p = m.piso(lim(this.x, 4, m.w * T - 4), this.y - 14, this.y + 16, true, true); if (p == null) return false; this.y = p; return true; };
    if (this.est === "anda") { if (this.t % 300 < 170) { this.x += this.dir * .35; if (Math.abs(this.x - this.x0) > 34) this.dir = Math.sign(this.x0 - this.x) || 1; if (!chao()) { this.x -= this.dir * 3; this.dir *= -1; } } if (Math.abs(d) < 26 && Math.abs(j.y - this.y) < 20 && j.chao) { this.est = "rola"; this.t = 0; this.dir = Math.sign(d) || 1; Som.fx("filhob", .2); Som.fx("rola"); if (!AnquiGp.disse) { AnquiGp.disse = 1; J.aviso(P("LEVOU SUSTO E SAIU ROLANDO! STRIKE!", "IT GOT SPOOKED AND ROLLED AWAY! STRIKE!")); } } return; }
    if (this.est === "rola") { const v = Math.min(4.4, this.t * .3) * (this.t > 74 ? .5 : 1); this.x += this.dir * v; this.g += this.dir * v / 12; if (this.t % 7 === 0) J.fx(14, this.x - this.dir * 10, this.y - 2, { vida: 16, esc: .6 }); atropela(this.x, this.y, this.dir, 18); if (!chao() || m.cheio(this.x + this.dir * 12, this.y - 10)) { this.x -= this.dir * v; this.dir *= -1; this.t = Math.max(this.t, 60); chao(); } if (this.t > 96) { this.est = "bola"; this.t = 0; this.x0 = this.x; } return; }
    if (this.t > 70) { this.est = "anda"; this.t = 0; this.g = 0; }
  }
  luzes() { return [[this.x, this.y - 10, 26, "#ffa034"]]; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (!V.tinta) haloGp(x, y - 10, 16, "#ffa034"); if (this.est === "rola") return giraGp("brilhos", 2, x, y - 11, this.g, 1); spr("brilhos", this.est === "bola" ? 2 : this.t % 300 < 170 ? this.t >> 4 & 1 : 0, x, y + 2, this.dir < 0); }
}
class GaiolaGp { constructor(x, y) { Object.assign(this, { x, y, t: x * 9 % 200 | 0, longe: true, largo: true }); } passo() { this.t++; } desenhar(c) { spr("obj_mutan", 6, this.x - c.x + Math.sin(this.t * .02) * 2, this.y - c.y, false, { giro: Math.sin(this.t * .02) * .05 }); } }
class CarroGp extends Elevador { // vagonete de látex num trilho alto
  des(c) { const k = V.c, y = Math.round(this.y - c.y), a = Math.round(this.x0 - c.x - 34), b = Math.round(this.x0 + this.ax - c.x + 34), h = tam("obj_mutan2", 2)[1]; k.fillStyle = "#140c0c"; k.fillRect(a, y + h - 4, b - a, 7); k.fillStyle = "#8c5c3c"; k.fillRect(a, y + h - 3, b - a, 2); for (let i = a + 6; i < b; i += 22) { k.fillStyle = "#4c3024"; k.fillRect(i, y + h - 1, 8, 3); } spr("obj_mutan2", 2, this.x - c.x, y + h - 2); }
}

// ------------------------------------------------------------------ tanques. bebe: quem dorme boiando lá dentro. solta: quem sai quando o vidro estoura
class TanqueGp {
  constructor(x, y, o) { Object.assign(this, { x, y, bebe: o.bebe, solta: o.solta, n: o.n || 1, raio: o.raio || 64, frag: o.fragil, est: 0, t: Math.random() * 200 | 0, larg: 0, longe: true, largo: true }); }
  estoura() { if (this.est >= 2) return; this.est = 2; this.t = 0; Som.fx("estoura"); Som.fx("vidro"); J.trem(7); jorra(this.x, this.y - 50, 46, 3.6, GOSMA_GP); jorra(this.x, this.y - 50, 18, 3.8, CACOS); }
  passo() {
    this.t++; const j = J.jog; if (this.est >= 2) { this.larg = Math.min(48, this.larg + .9); if (this.t < 500 && this.t % 26 === 0) jorra(this.x + sorte(-10, 10), this.y - 20, 1, .3, GOSMA_GP); return; }
    if (this.tre > 0) this.tre--; const pj = Math.abs(j.x - this.x) < (this.solta ? 150 : 104) && Math.abs(j.y - this.y) < 120; this.ac = lim((this.ac || 0) + (pj ? .035 : -.006), 0, 1); if ((this.solta || this.bebe != null) && this.ac > .55 && this.t % 44 === 0) { this.tre = 9; Som.fx("batevidro", .3); for (let i = 0; i < 3; i++) J.fx(0, this.x + sorte(-14, 14), this.y - sorte(20, 60), { cor: "#e0fffa", tam: 1, vy: -.9, vx: 0, g: 0, vida: 26 }); }
    if (this.est === 0) { if (this.solta && Math.abs(j.x - this.x) < this.raio && Math.abs(j.y - this.y) < 90 && j.est !== "morto") { this.est = 1; this.t = 0; Som.fx("vidro"); J.aviso(P("O VIDRO ESTÁ RACHANDO!", "THE GLASS IS CRACKING!")); } return; }
    if (this.t % 12 === 0) { J.trem(2); jorra(this.x + sorte(-14, 14), this.y - sorte(30, 80), 4, 1.3, GOSMA_GP); Som.fx("vidro", .1); } if (this.t < 58) return; this.estoura(); if (Math.abs(j.x - this.x) < 24 && Math.abs(j.y - this.y) < 60) j.ferir(7, this.x); for (let i = 0; i < this.n; i++) { const q = i - (this.n - 1) / 2, e = CRIAR[this.solta]({ X: this.x + q * 26, Y: this.y - 24 }); e.vy = -3.4 - i * .3; e.vx = q * 2.6 || (this.x > j.x ? .9 : -.9); e.dir = this.x > j.x ? -1 : 1; e.tonto = 40; e.chao = false; J.novo(e); }
  }
  luzes() { return [this.est >= 2 ? [this.x, this.y - 6, 30, TQ_GP] : [this.x, this.y - 50, 54 + Math.sin(this.t * .04) * 3, TQ_GP]]; }
  desenhar(c) {
    const x = Math.round(this.x - c.x + (this.est === 1 || this.tre > 3 ? (J.t & 2 ? 1 : -1) : 0)), y = Math.round(this.y - c.y), k = V.c, ac = this.ac > .45, vj = J.jog.x < this.x, sol = this.tre > 0 ? (vj ? -4 : 4) : Math.sin(this.t * .16) * 3; if (x < -80 || x > V.W + 80) return;
    if (this.larg) { const w = Math.round(this.larg); k.fillStyle = "#06444c"; k.fillRect(x - w, y, w * 2, 3); k.fillStyle = "#1cd0c0"; k.fillRect(x - w + 3, y, w * 2 - 6, 2); k.fillStyle = "#c0fff4"; for (let i = -w + 8; i < w - 8; i += 17) k.fillRect(x + i + ((this.t >> 4) & 3), y, 6, 1); }
    if (!V.tinta) haloGp(x, y - 48, 48, TQ_GP); spr("obj_mutan", this.est >= 2 ? 1 : 0, x, y + 3); if (this.est >= 2) return; if (!V.tinta) liquidoGp(k, x, y - 84, 19, 68);
    if (this.solta && this.est < 2) { const qb = ac || this.est ? [13, 11, 14, 11][(this.t >> 3) & 3] : 10, gb = 1.2 + Math.sin(this.t * (ac ? .22 : .03)) * (ac ? .22 : .1); giraGp("brilhor", qb, x + (ac ? sol * .7 : 0), y - 44 + Math.sin(this.t * .05) * 2, vj ? gb : -gb, .52, vj); } else if (this.bebe != null && ac) { k.save(); k.beginPath(); k.rect(x - 19, y - 87, 38, 73); k.clip(); giraGp("embriv", this.bebe * 2 + ((this.t % 44 < 14 || this.t % 44 > 38) ? 0 : (this.t >> 3) & 1), x + sol, y - 48 + Math.sin(this.t * .09) * 6, (vj ? 1 : -1) * (.5 + Math.sin(this.t * .14) * .2), .92, vj); k.restore(); } else if (this.bebe != null) giraGp("embri", this.bebe, x, y - 46 + Math.sin(this.t * .035) * 4, Math.sin(this.t * .02) * .14, 1);
    for (let i = 0; i < 5; i++) { const b = (this.t * (.3 + i * .08) + i * 31) % 66; k.fillStyle = "#e0fffa"; k.fillRect(Math.round(x - 14 + i * 7 + Math.sin(this.t * .06 + i) * 2), Math.round(y - 16 - b), 1 + (i & 1), 1 + (i & 1)); }
    if (this.est === 1) { k.strokeStyle = "#ffffff"; k.lineWidth = 1; k.beginPath(); for (let i = 0; i < 2 + (this.t >> 4); i++) { const a = i * 2.2, X = x + Math.cos(a) * 8, Y = y - 50 + Math.sin(a) * 14; k.moveTo(X + .5, Y + .5); k.lineTo(X + Math.cos(a * 3) * 11 + .5, Y + 12.5); k.lineTo(X + Math.cos(a * 5) * 14 + .5, Y + 21.5); } k.stroke(); }
  }
}
// ------------------------------------------------------------------ os tubos grandes: dinossauro acordado nadando lá dentro, doido para sair. Percebe a gente, encosta no vidro, toma distância e bate. Quase nenhum consegue: só o raptor preto (solta) quebra o vidro
const TB_GP = { l: 58, c: 126, b: 18 }; // o vidro: meia largura, altura do topo e do fundo do líquido
function nadaGp(n, q, x, y, g, vira, cor, e) { const f = (window.ARTE.spr[n] || [])[q], im = V.tinta || cor ? tinta(n, V.tinta || cor) : IMT(n); if (!f || !im) return; const k = V.c; k.save(); k.translate(Math.round(x), Math.round(y)); k.rotate(g); k.scale((vira ? -1 : 1) * (e || 1), e || 1); k.drawImage(im, f[0], f[1], f[2], f[3], -f[4], -f[5], f[2], f[3]); k.restore(); }
function liquidoGp(k, x, y, l, h) { // líquido em faixas: escuro nas beiradas, claro no meio, para o tubo parecer redondo e o bicho aparecer bem
  const F = [[1, "#06444e"], [.9, "#085a62"], [.74, "#0a7076"], [.5, "#0e868a"], [.24, "#129a98"]]; for (const [f, cor] of F) { const w = Math.round(l * f); k.fillStyle = cor; k.fillRect(x - w, y, w * 2, h); } k.fillStyle = xadrez(5, "#06444e"); k.fillRect(x - l, y + Math.round(h * .72), l * 2, h); k.fillStyle = "#7cf0e4"; k.fillRect(x - l, y, l * 2, 1);
}
function pintaTubo(k, x, y, n, q, ox, oy, vira, g, t, rac) { // o tubo cheio com o bicho dentro (serve para a fase e para o museu)
  const { l, c, b } = TB_GP; spr("tubos", 0, x, y + 3); if (V.tinta) return; k.save(); k.beginPath(); k.rect(x - l, y - c, l * 2, c - b); k.clip(); liquidoGp(k, x, y - c, l, c - b); nadaGp(n, q, x + ox, y - (c + b) / 2 + oy, g, vira, null, .96);
  k.fillStyle = "rgba(20,200,190,.05)"; k.fillRect(x - l, y - c, l * 2, c - b); for (let i = 0; i < 9; i++) { const h = (t * (.35 + i * .07) + i * 37) % (c - b), s = 1 + (i % 3 === 0 ? 1 : 0); k.fillStyle = "#e0fffa"; k.fillRect(Math.round(x - l + 8 + i * (l * 2 - 16) / 8 + Math.sin(t * .05 + i) * 3), Math.round(y - b - h), s, s); }
  k.fillStyle = "rgba(255,255,255,.2)"; k.fillRect(x - l + 7, y - c + 8, 4, c - b - 22); k.fillRect(x - l + 14, y - c + 8, 2, c - b - 50); k.fillStyle = "rgba(255,255,255,.12)"; k.fillRect(x + l - 12, y - c + 14, 3, c - b - 34);
  if (rac) { k.strokeStyle = "#f4ffff"; k.lineWidth = 1; k.beginPath(); for (const r of rac) { const X = x + r.d * (l - 13), Y = y - r.y; for (let i = 0; i < 6; i++) { const a = i * 1.05 + r.y, m = r.s * (1 + (i * 7 % 3) * .35); k.moveTo(X + .5, Y + .5); k.lineTo(X + Math.cos(a) * m * .5 + .5, Y + Math.sin(a + .3) * m * .5 + .5); k.lineTo(X + Math.cos(a) * m + .5, Y + Math.sin(a) * m + .5); } } k.stroke(); }
  k.restore();
}
class TuboGp {
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n, solta: o.solta, dir: o.dir || 1, est: "nada", t: 0, u: (x * 7 | 0) % 400, an: x % 4, ox: 0, oy: 0, g: 0, tre: 0, rac: [], soma: 0, larg: 0, longe: true, largo: true }); if (!o.n || (o.solta && J.ponto && J.jog.x > x + 40)) this.est = "vazio"; }
  bolhas(n) { for (let i = 0; i < n; i++) J.fx(0, this.x + this.dir * sorte(14, TB_GP.l - 4), this.y - sorte(40, 110), { cor: escolha(["#e0fffa", "#9cfff0"]), tam: 1 + (i & 1), vy: -sorte(.5, 1.4), vx: -this.dir * sorte(0, .8), g: 0, vida: 30 }); }
  passo() {
    this.t++; this.u++; const j = J.jog, d = j.x - this.x, a = Math.abs(d), e = this.est; if (this.tre > 0) this.tre--; if (e === "vazio") { if (this.larg) this.larg = Math.min(64, this.larg + 1.2); return; } if (a > V.W * .8) return;
    const pj = (this.solta ? d > -126 && d < 190 : a < 132) && Math.abs(j.y - this.y) < 130 && j.est !== "morto", fo = 21, vira = () => { this.dir = d > 0 ? 1 : -1; }; let tx = 0, ty = Math.sin(this.u * .031) * 7, r = .05;
    if (e === "nada") { tx = Math.sin(this.u * .019) * fo; this.g = Math.cos(this.u * .019) * .1; const v = Math.cos(this.u * .019); if (Math.abs(v) > .3) this.dir = v > 0 ? 1 : -1; if (this.t > (pj ? (this.solta ? 5 : 26) : 190 + this.u % 120)) { if (pj) vira(); espera_(this, "olha"); } }
    else if (e === "olha") { tx = this.dir * fo; ty *= .4; r = .12; this.g = 0; if (pj && this.t > 16 && Math.sign(d) !== this.dir && a > 14) { vira(); this.t = 0; } if (this.t > (pj ? (this.solta ? 24 : 40) : 64)) espera_(this, "recua"); }
    else if (e === "recua") { tx = -this.dir * fo; r = .14; this.g = -.1; if (this.t > 17) espera_(this, "bate"); }
    else if (e === "bate") { tx = this.dir * (fo + 6); r = .42; this.g = .12; if (this.t === 5) this.pancada(pj); if (this.t > 17) espera_(this, ++this.soma % 3 ? "recua" : "chama"); }
    else if (e === "chama") { tx = Math.sin(this.t * .4) * 5; ty = Math.sin(this.t * .3) * 6 - 4; r = .2; this.g = Math.sin(this.t * .35) * .09; if (this.t === 6 && a < 190) Som.fx("tubog", 1.2); if (this.t % 9 === 0) this.bolhas(1); if (this.t > 54) espera_(this, pj ? "olha" : "nada"); }
    this.ox += (tx - this.ox) * r; this.oy += (ty - this.oy) * r;
  }
  pancada(pj) {
    this.tre = 11; this.bolhas(7); if (Math.abs(J.jog.x - this.x) < 210) Som.fx("batevidro", .25); if (pj) J.trem(2); const Y = 78 + (this.x * 3 + this.soma * 23) % 44, r = this.rac.find(r => r.d === this.dir); if (!r) this.rac.push({ d: this.dir, y: Y, s: this.solta ? 18 : 5 }); else if (r.s < 13) r.s += 2; if (this.solta && pj && !this.soma) { Som.fx("vidro"); J.aviso(P("ESSE VIDRO NÃO VAI AGUENTAR!", "THAT GLASS IS NOT GOING TO HOLD!")); }
    if (this.solta && pj && this.soma >= 1) { this.est = "vazio"; this.larg = 1; Som.fx("estoura"); Som.fx("vidro"); J.trem(8); jorra(this.x, this.y - 70, 60, 4, GOSMA_GP); jorra(this.x, this.y - 70, 24, 4, CACOS); const q = CRIAR[this.solta]({ X: this.x + this.dir * 20, Y: this.y - 26 }); q.saiu(this.dir); J.novo(q); }
  }
  luzes() { return [this.est === "vazio" ? [this.x, this.y - 8, 34, TQ_GP] : [this.x, this.y - 78, 88 + Math.sin(this.u * .04) * 3, TQ_GP]]; }
  desenhar(c) {
    const x = Math.round(this.x - c.x + (this.tre > 0 ? (this.tre & 2 ? 1 : -1) : 0)), y = Math.round(this.y - c.y), k = V.c, e = this.est, t = this.t; if (x < -130 || x > V.W + 130) return;
    if (this.larg) { const w = Math.round(this.larg); k.fillStyle = "#06444c"; k.fillRect(x - w, y, w * 2, 3); k.fillStyle = "#1cd0c0"; k.fillRect(x - w + 3, y, w * 2 - 6, 2); } if (e === "vazio") return spr("tubos", 2, x, y + 3);
    if (!V.tinta) haloGp(x, y - 78, 68, TQ_GP, .4); const q = e === "olha" ? 4 : e === "recua" ? 5 : e === "bate" ? 6 : e === "chama" ? [7, 1, 7, 2][(t >> 3) & 3] : [0, 1, 2, 3][(this.u >> 3) & 3]; pintaTubo(k, x, y, this.n, q, this.ox, this.oy, this.dir < 0, this.g * this.dir, this.u, this.rac);
  }
}
function fundoVivo(C, cam, t, sobe) { // o cilindro pintado lá no fundo também tem morador: passa devagar, só a sombra
  const im = IMT("pano_galpaoi"), k = V.c; if (!im) return; const x = panoX(im, cam, C.m, 1, C.pa, C.pb), y = Math.min(0, Math.round(-30 + sobe * .1)); if (x + 640 > V.W) return; const cor = "#0a4a58";
  k.save(); k.beginPath(); k.rect(x + 653, y + 37, 80, 74); k.rect(x + 653, y + 123, 80, 68); k.clip(); const v = Math.cos(t * .011); nadaGp("tubospi", [0, 1, 2, 3][(t >> 4) & 3], x + 693 + Math.sin(t * .011) * 20, y + 114 + Math.sin(t * .0067) * 46, v * .25, v < 0, cor, 1); k.restore();
}
class GarrafaGp { // garrafão de sonífero cor-de-rosa: acertou, estoura e faz dormir quem estiver perto
  constructor(x, y, o) { Object.assign(this, { x, y, volta: o.volta, est: 0, t: x % 60 | 0, mw: 13, alt: 30, largo: true }); }
  levar(t) { if (this.est || /gas|flash|rugido|raio/.test(t)) return false; this.est = 1; this.t = 0; Som.fx("vidro"); Som.fx("gas"); Som.fx("estoura", .1); jorra(this.x, this.y - 14, 26, 3, ROSA_GP); jorra(this.x, this.y - 14, 10, 3, CACOS); if (!GarrafaGp.disse) { GarrafaGp.disse = 1; J.aviso(P("SONÍFERO! QUEM ESTIVER PERTO VAI TIRAR UM COCHILO.", "SLEEPING JUICE! WHOEVER IS NEAR WILL TAKE A NAP.")); } return true; }
  passo() { this.t++; if (this.est === 1) { if (this.t % 12 === 1) J.golpe(this.x, this.y - 14, 52, 34, "gas", 1.3, 0); if (this.t % 3 === 0) J.fx(0, this.x + sorte(-46, 46), this.y - sorte(2, 40), { cor: escolha(ROSA_GP), tam: 3, vy: -.35, vx: sorte(-.4, .4), g: 0, vida: 44 }); if (this.t > 76) { this.est = 2; this.t = 0; } } else if (this.est === 2 && this.volta && this.t > this.volta) { this.est = 0; Som.fx("bolha"); } }
  luzes() { return this.est === 2 ? [] : [[this.x, this.y - 14, this.est ? 60 : 34, "#ff6cc8"]]; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.est < 2 && !V.tinta) haloGp(x, y - 14, this.est ? 44 : 24, "#ff6cc8"); if (!this.est) return spr("obj_mutan", 2, x, y + 3); const f = window.ARTE.spr.obj_mutan[2], im = IMT("obj_mutan"), h = Math.round(f[3] * .4); V.c.drawImage(im, f[0], f[1] + f[3] - h, f[2], h, Math.round(x - f[4]), Math.round(y + 3 - h), f[2], h); if (this.est === 2 && this.volta) { V.c.fillStyle = "#ff4cb8"; const q = Math.round(this.t / this.volta * 14); V.c.fillRect(Math.round(x - 7), Math.round(y - 4), q, 2); } }
}

// ------------------------------------------------------------------ gosma: gota em arco e poça que gruda no pé
class GotaGp {
  constructor(x, y, vx, vy, pal, o) { Object.assign(this, { x, y, vx, vy, pal: pal || LIMAO_GP, t: 0, proj: true, sempre: true, dano: (o && o.dano) || 6, fica: (o && o.fica) || 190 }); }
  passo() { this.t++; this.vy += .16; this.x += this.vx; this.y += this.vy; if (this.t % 3 === 0) J.fx(0, this.x, this.y, { cor: this.pal[0], tam: 2, vida: 14, vx: 0, vy: 0, g: .02 }); const j = J.jog; if (Math.abs(j.x - this.x) < 7 + j.mw && this.y > j.y - j.alt && this.y - 9 < j.y && j.ferir(this.dano, this.x)) return this.fim(); const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, true, true) : null; if (p != null) { this.y = p; this.fim(); if (J.ents.filter(e => e instanceof PocaGp && !e.morto).length < 8) J.novo(new PocaGp(this.x, p, this.pal, this.fica)); } else if (this.t > 170) this.morto = true; }
  fim() { this.morto = true; Som.fx("gosma", .06); jorra(this.x, this.y - 4, 9, 2, this.pal, { tam: 2, vida: 30 }); }
  luzes() { return [[this.x, this.y - 4, 24, this.pal[0]]]; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y - 5); if (V.tinta) return; haloGp(x, y, 12, this.pal[0]); bolaGp(x - this.vx * 2.2, y - this.vy * 2.2, 2, this.pal); bolaGp(x - this.vx * 1.2, y - this.vy * 1.2, 3, this.pal); bolaGp(x, y, 5, this.pal); }
}
class PocaGp {
  constructor(x, y, pal, n) { Object.assign(this, { x, y, pal, n, t: 0, largo: true, sempre: true, longe: true }); }
  passo() { const j = J.jog; if (++this.t > this.n) this.morto = true; if (j.chao && Math.abs(j.x - this.x) < 18 && Math.abs(j.y - this.y) < 5 && j.est === "livre" && Math.abs(j.vx) > .3) { j.x -= j.vx * .4; if (J.t % 12 === 0) { Som.fx("gosma", .1); jorra(j.x, j.y - 2, 2, 1, this.pal, { tam: 2, vida: 18 }); } } }
  luzes() { return [[this.x, this.y - 2, 30, this.pal[0]]]; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), w = Math.round(18 * Math.min(1, this.t / 8, (this.n - this.t) / 30)); if (w < 1) return; haloGp(x, y, 16, this.pal[0]); k.fillStyle = this.pal[1]; k.fillRect(x - w, y - 1, w * 2, 3); k.fillStyle = this.pal[0]; k.fillRect(x - w + 2, y - 2, w * 2 - 4, 2); k.fillStyle = this.pal[3]; k.fillRect(x - w + 5, y - 2, w >> 1, 1); }
}

// ------------------------------------------------------------------ raptor que brilha: no escuro ele se apaga para chegar perto. Quando acende de novo, é porque vai pular
class Brilhor extends RaptorN {
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { cor: "brilhor" })); this.br = 1; this.mostra = 0; this.olhoY = 46; }
  get v1() { return "brilhor"; } get v2() { return "brilhor2"; }
  passo() { super.passo(); if (this.mostra > 0) this.mostra--; const e = this.est, al = this.dorme > 0 ? .3 : this.fora ? .6 : /prepara|salta|morde/.test(e) || this.mostra || this.ruge > 0 || !(J.mapa.breuK > .5) ? 1 : this.viu ? .05 : .75; this.br = aprox(this.br, al, .07); }
  luzes() { return this.br > .1 ? [[this.x, this.y - 22, 12 + 36 * this.br, TQ_GP]] : []; }
  desenhar(c) { this.comendo = 0; if (this.br > .3 && !V.tinta && !(J.mapa.breuK > .5)) haloGp(this.x - c.x, this.y - c.y - 24, 28, TQ_GP); super.desenhar(c); if (this.est === "prepara" && !V.tinta && J.t & 4) txt("!", this.x - c.x, this.y - c.y - 66, "verm", 1, "c"); }
}
class TocaiaGp { // o mesmo raptor, agarrado na coluna: cai quando a gente passa embaixo
  constructor(x, y) { Object.assign(this, { x, y, t: x % 80 | 0, br: .5, longe: true, largo: true }); }
  passo() { this.t++; const j = J.jog, d = j.x - this.x, perto = Math.abs(d) < 120 && j.y > this.y; this.br = aprox(this.br, perto ? .12 : .55, .03); if (perto && this.t % 40 === 0) { Som.fx("passinho", .2); J.fx(14, this.x, this.y + 4, { vida: 16, esc: .5 }); } if (Math.abs(d + j.vx * 12) < 44 && j.y > this.y && j.y - this.y < 200 && j.est !== "morto") { this.morto = true; const e = J.novo(new Brilhor(this.x, this.y, { fraco: 1, dir: Math.sign(d) || 1 })); Object.assign(e, { viu: true, ruge: 16, chao: false, vy: -1.4, br: .3 }); Som.fx("brilhor2"); jorra(this.x, this.y - 10, 8, 2, TIJOLO_GP); } }
  luzes() { return this.br > .15 ? [[this.x, this.y - 30, 34 * this.br, TQ_GP]] : []; }
  desenhar(c) { const d = J.jog.x < this.x; spr("brilhor", 18 + (this.t >> 5 & 1), this.x - c.x, this.y - c.y, d); }
}

// ------------------------------------------------------------------ raptor de papo: incha feito balão e cospe gosma. Acertou com o papo cheio, ele sai voando
class Pretor extends RaptorN { // o Velociraptor preto que quebra o tubo: esguio, cospe gosma vermelha de longe e morde de perto. Acertar na hora em que a garganta enche corta o cuspe
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { cor: "pretor" })); this.res = 4; this.cd = 60; this.olhoY = 54; this.casa = 46 * T; }
  get v1() { return "pretor"; } get v2() { return "pretor2"; }
  saiu(d) { this.dir = d; this.vy = -5; this.vx = d * 2.4; this.chao = false; this.viu = true; this.bravo = 600; this.pousa = 1; this.abre = 1; Som.fx("pretor", 1); J.aviso(P("ELE SAIU DO TUBO! CUIDADO COM A GOSMA VERMELHA!", "IT GOT OUT OF THE TUBE! WATCH OUT FOR THE RED GOO!")); }
  levar(t, f, d) { const ok = super.levar(t, f, d); if (ok && /enche|jato/.test(this.est)) { this.est = "ronda"; this.cd = 80; jorra(this.x + this.dir * 24, this.y - 48, 14, 2.4, RUBI_GP); } return ok; }
  passo() {
    const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(); if (this.pousa) { this.t++; this.grav(); if (this.chao && this.vy >= 0) { this.pousa = 0; this.vx = 0; this.est = "ronda"; if (this.pula) { this.pula = 0; this.encara(dx, 0); this.est = "enche"; this.t = 0; } else { this.ruge = 34; J.trem(3); } } return; }
    if (this.est === "enche") { if (this.base()) return; this.vx = 0; this.encara(dx); this.grav(); if (this.t % 8 === 1) Som.fx("bolha", .1); if (this.t > 38 / v) { this.est = "jato"; this.t = 0; } return; }
    if (this.est === "jato") { if (this.base()) return; this.vx = 0; this.grav(); if (this.t === 3) { Som.fx("cospe"); Som.fx("pretor2"); const x = this.x + this.dir * 34, y = this.y - 50, n = 34, vy = (j.y - 8 - y - .08 * n * n) / n; for (const q of J.dif ? [0, -52, 52] : [0, 52]) J.novo(new GotaGp(x, y, lim((j.x + q - x) / n, -6, 6), vy - Math.abs(q) * .008, RUBI_GP, { dano: 7, fica: 240 })); } if (this.t > 30) { this.est = "ronda"; this.cd = [190, 135, 96][J.dif]; } return; }
    if (this.cd > 0 && !this.fora) this.cd--; if (this.abre && this.est === "ronda" && !(this.ruge > 0)) { this.abre = 0; this.cd = 0; } if (this.est === "ronda" && this.cd <= 0 && this.chao && !this.fora && !(this.ruge > 0) && !this.cansou && this.ve(230, 90)) { // de perto ele pula para trás antes de cuspir (se tiver onde pisar)
      this.encara(dx, 0); if (a < 70 && !this.beira(-this.dir, 60)) { this.pousa = this.pula = 1; this.vy = -3.9; this.vx = -this.dir * 2.7; this.chao = false; this.t = 0; Som.fx("pretor2", .3); return; } this.est = "enche"; this.t = 0; if (!Pretor.disse) { Pretor.disse = 1; J.aviso(P("A GARGANTA ENCHEU? ATIRE ANTES QUE ELE CUSPA!", "IS THE THROAT SWELLING? SHOOT BEFORE IT SPITS!")); } return; }
    super.passo();
  }
  luzes() { const e = this.est; return e === "enche" ? [[this.x + this.dir * 22, this.y - 48, 24 + this.t * .6, RUBI_GP[0]]] : this.dorme > 0 ? [] : [[this.x + this.dir * 14, this.y - 44, 30, RUBI_GP[0]]]; }
  desenhar(c) {
    const e = this.est; let q; if (this.dorme > 0) q = this.dorme > 400 ? 18 : 19; else if (this.tonto > 0) q = 17; else if (e === "enche") q = 12; else if (e === "jato") q = this.t < 20 ? 13 : 8; else if (e === "prepara") q = 10; else if (e === "salta" || this.pousa) q = this.vy < 0 ? 14 : 15; else if (e === "volta") q = 16; else if (e === "morde") q = this.t < 7 ? 10 : 11; else if (this.ruge > 0) q = 9; else if (!this.chao) q = 14; else q = Math.abs(this.vx) > .25 ? Math.floor(this.an * 1.4) % 8 : 8;
    const x = this.x - c.x, y = this.y - c.y; this.ponto("pretor", q, c); if (V.tinta) return; if (e === "enche") { haloGp(x + this.dir * 20, y - 46, raioGp(10 + this.t * .4), RUBI_GP[0]); if (J.t & 4) txt("!", x, y - 76, "verm", 2, "c"); } else if (e === "prepara" && J.t & 4) txt("!", x, y - 72, "verm", 1, "c");
  }
}
class Papor extends Bicho {
  constructor(x, y, o) { super(x, y, 14, 38, 3); Object.assign(this, { raioR: 60, cd: 50, g: 0, olhoY: 50 }); if (o && o.dir) this.dir = o.dir; }
  levar(t, f, d) {
    if (this.est === "voa") return false; if (this.est === "infla" && this.t > 12 && !this.fora) { this.est = "voa"; this.t = 0; this.vy = -5; this.vx = -this.dir * 3; this.chao = false; this.g = 0; Som.fx("estoura"); Som.fx("inflavel"); Som.fx("papor2"); jorra(this.x + this.dir * 26, this.y - 44, 30, 3.4, LIMAO_GP); if (!Papor.disse) { Papor.disse = 1; J.aviso(P("ESTOUROU O PAPO! ELE SAIU VOANDO FEITO BALÃO.", "THE POUCH POPPED! IT FLEW OFF LIKE A BALLOON.")); } return true; }
    const ok = super.levar(t, f, d); if (ok && this.est === "infla") this.est = "ronda"; return ok;
  }
  passo() {
    const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(); if (this.est === "voa") { this.t++; if (this.pisca > 0) this.pisca--; this.g -= this.dir * .34; this.grav(); if (this.t % 2 === 0) J.fx(0, this.x, this.y - 24, { cor: escolha(LIMAO_GP), tam: 2, vida: 24 }); if (this.t % 6 === 0) Som.fx("inflavel", .1); if (this.chao && this.t > 8) { this.est = "ronda"; this.g = 0; this.adormecer(420); } return; }
    if (this.base()) return; if (this.cd > 0) this.cd--;
    if (this.est === "infla") { this.vx = 0; this.encara(dx); this.grav(); if (this.t === 2) Som.fx("papor2"); if (this.t === 20) Som.fx("inflavel", .2); if (this.t > 50 / v) { this.est = "cospe"; this.t = 0; } return; }
    if (this.est === "cospe") { this.vx = 0; this.grav(); if (this.t === 3 || this.t === 13 || (this.t === 23 && J.dif)) { Som.fx("cospe"); const n = 40, x = this.x + this.dir * 40, y = this.y - 50, X = j.x + (this.t === 13 ? j.vx * 26 : 0); J.novo(new GotaGp(x, y, lim((X - x) / n, -5, 5), (j.y - 8 - y - .08 * n * n) / n, LIMAO_GP)); } if (this.t > 46) { this.est = "ronda"; this.cd = [130, 96, 74][J.dif]; } return; }
    if (this.ve(this.viu ? 230 : 180, 90)) { if (!this.viu) { this.viu = true; Som.fx("papor"); this.susto = 20; if (!Papor.disse2) { Papor.disse2 = 1; J.aviso(P("O PAPO INCHOU? ATIRE ANTES QUE ELE CUSPA!", "IS THE POUCH SWELLING? SHOOT BEFORE IT SPITS!")); } } if (this.susto > 0) { this.susto--; this.vx = 0; this.encara(dx); this.grav(); return; } this.encara(dx); if (this.cd <= 0 && this.chao) { this.est = "infla"; this.t = 0; return; } const s = a < 74 ? -1 : a > 150 ? 1 : 0; this.vx = s * this.dir * 1.5 * v; if (this.vx && this.chao && (this.beira(Math.sign(this.vx)) || this.parede)) this.vx = 0; this.grav(); this.an += Math.abs(this.vx) * .06; return; }
    if (this.t % 400 === 0) this.viu = false; this.ronda(.8);
  }
  luzes() { return this.est === "infla" ? [[this.x + this.dir * 24, this.y - 44, 18 + Math.min(30, this.t), LIMAO_GP[0]]] : this.dorme > 0 ? [] : [[this.x + this.dir * 24, this.y - 42, 16, LIMAO_GP[0]]]; }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y; if (this.est === "voa") return giraGp("papor", 9, x, y - 26, this.g, 1, this.dir < 0, this.pisca & 1 ? "#ffffff" : null); let q; if (this.dorme > 0) q = this.dorme > 400 ? 10 : 11; else if (this.tonto > 0) q = 9; else if (this.est === "infla") q = this.t < 16 ? 5 : 6; else if (this.est === "cospe") q = 7; else if (this.susto > 0) q = 8; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 1.6) & 3 : 4;
    if (this.est === "infla" && this.t > 12 && !V.tinta) { haloGp(x + this.dir * 24, y - 44, raioGp(14 + Math.min(18, this.t * .5)), LIMAO_GP[0]); if (J.t & 4) txt("!", x, y - 74, "verm", 1, "c"); } this.ponto("papor", q, c);
  }
}

// ------------------------------------------------------------------ o falso cientista: borrifa a própria invenção
class BorrifoGp { constructor(x, y, d) { Object.assign(this, { x, y, vx: d * sorte(2.8, 3.8), vy: sorte(-.6, .5), t: 0, proj: true, sempre: true }); } passo() { this.t++; this.x += this.vx; this.y += this.vy; this.vx *= .955; if (this.t > 28 || J.mapa.cheio(this.x, this.y)) { this.morto = true; return; } if (this.t < 22 && acertou(this, 4, 8)) J.jog.ferir(5, this.x - this.vx * 4); } luzes() { return this.t % 3 ? [] : [[this.x, this.y, 16, "#ff6cc8"]]; } desenhar(c) { if (V.tinta) return; const k = V.c, v = k.globalAlpha; if (this.t > 17) k.globalAlpha = v * (1 - (this.t - 17) / 14); bolaGp(this.x - c.x, this.y - c.y, 1 + (this.t >> 3), ROSA_GP); k.globalAlpha = v; } }
class DoidoGp extends Capan {
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 12 })); this.falaT = 0; }
  adormecer(n) { const j = this.jaDormiu; Guarda.prototype.adormecer.call(this, n); if (!j) { this.falaT = 100; this.s = escolha([P("MINHA CIÊNCIA!", "MY SCIENCE!"), P("EU TENHO DIPLOMA!", "I HAVE A DIPLOMA!"), P("ERA SÓ XAROPE!", "IT WAS JUST SYRUP!")]); } }
  passo() { if (this.falaT > 0) this.falaT--; const e = this.est; super.passo(); if (this.est !== "mira" || e !== "mira" || this.fora) return; const s = Math.round(this.K.arma / DIFI[J.dif].vel); if (this.t > s && this.t < s + 34 && this.t % 3 === 0) J.novo(new BorrifoGp(this.x + this.dir * 40, this.y - 30, this.dir)); }
  solta() { Som.fx("gas"); }
  corpo(c) { let q; const s = Math.round(this.K.arma / DIFI[J.dif].vel); if (this.caido || this.dorme > 0) q = this.chao ? 14 : 13; else if (this.tonto > 0) q = this.chao ? 12 : 13; else if (this.est === "mira") q = this.t < s ? 9 : this.t < s + 36 ? 10 : 8; else if (this.est === "foge") q = 15; else if (this.susto > 0) q = this.susto > 13 ? 12 : 11; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2.4) % 8 : 8; this.ponto("capa12", q, c); if (this.falaT > 0 && !V.tinta) balao(this.x - c.x, this.y - c.y - 30, this.s); }
  luzes() { return [[this.x - this.dir * 8, this.y - 32, 22, "#ff6cc8"]]; }
}

// ------------------------------------------------------------------ o filhote que brilha: solte da jaula e ele vira a lanterna da turma
class FilhoGp {
  constructor(x, y, o) { Object.assign(this, { x, y, X: x, t: 0, an: 0, dir: -1, v: 0, raio: 26, est: "preso", largo: true, sempre: true, R: [], cha: 0 }); J.mapa.filhoGp = this; if (J.ponto && J.jog.x > x + 30) { this.est = "segue"; this.x = J.jog.x - 34; this.y = J.jog.y; } }
  usar() { if (this.est !== "preso") return false; this.est = "sai"; this.t = 0; Som.fx("alavanca"); Som.fx("jaula"); Som.fx("filhob"); Esp.soma(10); J.aviso(P("ELE GOSTOU DE VOCÊ! AGORA TEMOS UMA LANTERNA COM PATAS.", "IT LIKES YOU! NOW WE HAVE A LANTERN WITH LEGS.")); return true; }
  passo() {
    this.t++; const j = J.jog; if (this.cha > 0) this.cha--; if (this.est === "preso") { if (this.t % 150 === 0 && Math.abs(j.x - this.x) < 260) { this.cha = 40; Som.fx("filhob", .2); } this.dir = j.x < this.x ? -1 : 1; if (Math.abs(j.x - this.x) < 28 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 30 }; return; }
    if (this.est === "sai") { if (this.t < 20) return; this.est = "segue"; } if (this.est === "dorme") { if (this.t % 80 === 40) J.zzz(this.x + this.dir * 12, this.y - 20); return; }
    const R = this.R, u = R[R.length - 1], f = J.mapa.feraGp; if (!u || Math.abs(u[0] - j.x) > .5 || Math.abs(u[1] - j.y) > .5) R.push([j.x, j.y]); if (R.length > 160) R.shift(); let tx, ty; const luta = J.trava && f && f.vd > 0; this.medo = 0;
    if (J.mapa.camaGp) { const b = J.mapa.camaGp; tx = b.x + b.dir * 150; ty = b.y; if (Math.abs(tx - this.x) < 5) { this.est = "dorme"; this.t = 0; this.v = 0; this.dir = -b.dir; Som.fx("filhob"); return; } }
    else if (luta) { tx = f.x > (J.trava[0] + J.trava[1]) / 2 ? J.trava[0] + 34 : J.trava[1] - 34; if (this.canto == null || Math.abs(f.x - this.canto) < 120) this.canto = tx; tx = this.canto; ty = f.y0 || f.y; if (Math.abs(tx - this.x) < 5) this.medo = 1; } else { this.canto = null; const r = R[Math.max(0, R.length - 26)]; if (!r) return; [tx, ty] = r; }
    const vg = J.mapa.velaGp, barco = vg && j.plat === vg, molha = x => vg && J.mapa.aguas.some(a => a.x1 - a.x0 > 40 && x > a.x0 * T + 6 && x < (a.x1 + 1) * T - 6); if (barco) { tx = lim(j.x - (j.dir || 1) * 34, vg.cx - 104, vg.cx + 66); this.x += vg.dx; } else if (molha(this.x) && !molha(j.x)) this.x = tx = j.x; const d = tx - this.x; if (Math.abs(d) > 480) this.x = tx; const v = Math.abs(d) < 3 ? 0 : lim(d * .22, -4.2, 4.2); this.x += v; if (Math.abs(v) > .5) viraC(this, Math.sign(v)); this.v = Math.abs(v); this.an += this.v * .07; const q = molha(this.x) ? (Math.abs(this.x - vg.cx) < 128 ? vg.topo(this.x) : j.y) : J.mapa.piso(this.x, this.y - 26, this.y + 34, true, true); if (Math.abs(ty - this.y) > 30) this.y = aprox(this.y, ty, 5); else if (q != null) this.y = aprox(this.y, q, 5);
    if (J.mapa.breuK > .5 && !luta && this.t % 60 === 0) { let a = null; for (const e of J.ents) if ((e instanceof Brilhor && !e.fora || e instanceof TocaiaGp) && Math.abs(e.x - this.x) < 190 && Math.abs(e.y - this.y) < 170) { a = e; if ("mostra" in e) e.mostra = 50; else e.br = .8; } if (a) { this.cha = 44; Som.fx("filhob"); if (!FilhoGp.disse) { FilhoGp.disse = 1; J.aviso(P("QUANDO O FILHOTE CHAMA, É PORQUE TEM RAPTOR ESCONDIDO!", "WHEN THE BABY CALLS, THERE IS A RAPTOR HIDING!")); } } }
  }
  luzes() { return [[this.x, this.y - 22, this.est === "preso" ? 50 : this.est === "dorme" ? 40 : 84, "#a8ffc0"]]; }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y; if (x < -90 || x > V.W + 90) return; if (!V.tinta) haloGp(x, y - 22, 36, "#a8ffc0"); const e = this.est, q = e === "dorme" ? 11 : this.cha > 0 ? 9 : this.medo ? 10 : this.v > 2.6 ? 4 + (Math.floor(this.an * 1.5) & 3) : this.v > .3 ? Math.floor(this.an * 2) & 3 : 8;
    spr("filhob", q, x, y + 2, this.dir < 0); if (e === "preso" || e === "sai" && this.t < 14) spr("obj_mutan", 6, x, y + 3, false, { esc: 1.1, alfa: e === "sai" ? .5 : .92 }); if (this.cha > 0 && !V.tinta && e !== "preso") txt("!", x + this.dir * 20, y - 66, "ouro", 1, "c");
  }
}

// ------------------------------------------------------------------ o estegorraptor: as placas acendem antes do golpe, e a cauda finca no chão quando erra
FERA.estegor = { mw: 24, alt: 62, res: 1e9, v: 1.6, cor: 4.3, dano: 10, cab: [56, 44], corpo: 64, vida: [54, 88, 100], couro: .78, voz: "estegor", voz2: "estegor2", nome: P("ESTEGORRAPTOR", "STEGORAPTOR"), q: CHQ };
class EstegoR extends Chefao {
  constructor(x, y, o) { super(x, y, "estegor", { fim: b => b.dormiuGp() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], y0: y, calma: 50, semCauda: true, largo: true, sempre: true, lascas: TIJOLO_GP, g: 0, pl: .2 }); }
  get fora() { return this.vd <= 0; }
  aoRugir() { this.bi = null; this.bis = this.volto = 0; J.novo(new Item(lim(J.jog.x + (J.jog.x > (this.A[0] + this.A[1]) / 2 ? -80 : 80), this.A[0] + 30, this.A[1] - 30), J.cam.y + 12, this.furia > 1 ? 0 : 7, { cai: 1 })); }
  partes() { return this.est === "bola" ? [[this.x, this.y, 22, 46]] : [[this.x, this.y, 30, 66], [this.x + this.dir * 48, this.y - 24, 20, 40]]; }
  levar(t, f, d) { if (/espera|entra/.test(this.est)) return false; if (this.est === "bola" && t === "dardo") { J.fx(2, this.x, this.y - 40, { vida: 6 }); Som.fx("caixa"); return true; } if (/presa|cansa|tonta/.test(this.est)) f *= 1.4; return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && this.est !== "espera") { muniCai(this); const K = /rabada|enrola|salta/.test(this.est) && this.t < 40; this.pl = aprox(this.pl, K || this.est === "bola" ? 1 : /presa|tonta|cansa/.test(this.est) ? .1 : .3, .05); } else this.pl = aprox(this.pl, .1, .05); super.passo(); }
  e_espera(dx, a, v, j) { if (j.x > this.A[0] + 190 && j.x < this.A[1] && j.chao && j.est !== "morto") { this.antes = J.chefe; J.chefe = this; J.mapa.feraGp = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 800) e.morto = true; this.escondido = false; this.x = lim(j.x + 190, this.A[0] + 60, this.A[1] - 70); this.y = this.y0 - 230; this.dir = -1; espera_(this, "entra"); } }
  e_entra(dx, a, v, j) { // cai do telhado
    const t = this.t; J.cena = true; J.foco = { x: this.x - 50, y: this.y0 - 60 }; if (t === 4) J.aviso(P("TEM ALGUMA COISA ANDANDO NO TELHADO...", "SOMETHING IS WALKING ON THE ROOF...")); if (t < 70) { this.y = this.y0 - 230; this.vy = 0; if (t % 20 === 6) { Som.fx("lataria", .2); J.trem(2); jorra(this.x + sorte(-30, 30), this.y0 - 160, 6, 1.4, TIJOLO_GP, { tam: 2, vida: 50 }); } return; }
    if (t === 70) { Som.fx("estrondo"); Som.fx("lataria"); jorra(this.x, this.y0 - 160, 40, 4, TIJOLO_GP, { tam: 3, vida: 70 }); } if (this.y < this.y0) { this.vy = Math.min(7, this.vy + .3); this.y = Math.min(this.y0, this.y + this.vy); if (this.y >= this.y0) { this.vy = 0; this.caiuT = t; J.trem(12); Ctl.vibra(200); Som.fx("passo"); Som.fx("pedra"); for (const d of [-1, 1]) for (let i = 0; i < 4; i++) J.fx(14, this.x + d * (14 + i * 14), this.y - 2, { vx: d }); } return; }
    const q = t - this.caiuT; if (q === 34) { Som.fx("estegor"); J.trem(6); this.pl = 1; } if (q > 34 && q < 86) this.pl = 1; if (q > 100) { J.cena = false; J.foco = null; espera_(this, "anda"); J.aviso(P("METADE RAPTOR, METADE ESTEGOSSAURO! AS PLACAS ACENDEM ANTES DO GOLPE.", "HALF RAPTOR, HALF STEGOSAURUS! ITS PLATES LIGHT UP BEFORE IT STRIKES.")); }
  }
  q_entra() { const q = this.caiuT ? this.t - this.caiuT : -1; return q < 0 ? 13 : q < 26 ? 15 : q > 34 && q < 86 ? 9 : 8; }
  escolhe() { return [["rabada", "salta", "rabada", "enrola"], ["enrola", "rabada", "salta", "rabada"], ["rabada", "enrola", "salta", "enrola"]][this.furia][this.seq % 4]; }
  q_anda() { return Math.abs(this.vx) > .2 ? Math.floor(this.an * 1.4) % 8 : 8; } 
  grav() { this.vy = Math.min(8, this.vy + .26); this.x = lim(this.x + this.vx, this.A[0] + 40, this.A[1] - 40); this.y += this.vy; this.chao = this.y >= this.y0; if (this.chao) { this.y = this.y0; this.vy = 0; } } // chão reto: ele passa na frente dos caixotes em vez de subir neles
  e_morde(dx, a, v, j) { // perto: ora mordida rápida, ora a cauda
    if (this.bi == null) { this.nm = (this.nm || 0) + 1; if (this.nm % 2 === 0) { this.bis = 0; return espera_(this, "rabada"); } this.bi = 1; Som.fx("estegor2"); } const t = this.t, K = Math.round(30 / v); if (t < K - 4) this.encara(dx, 4); this.vx = t >= K && t < K + 10 ? this.dir * 3.4 : 0; this.grav(); if (t === K) Som.fx("morde"); const d = (j.x - this.x) * this.dir; if (t >= K && t < K + 10 && d > -10 && d < 84 && j.y > this.y - 52) j.ferir(this.f.dano - 2, this.x, true); if (t > K + 14) { this.bi = null; espera_(this, "cansa"); }
  }
  q_morde() { const K = Math.round(30 / vel_()); return this.t < K ? 9 : 11; }
  e_rabada(dx, a, v, j) { // gira de costas e varre com os espinhos
    const t = this.t, K = Math.round(40 / v); if (t < K - 8) this.encara(dx, 4); this.vx = t < K - 12 && a > 84 ? this.dir * 2.3 : 0; if (this.vx) this.an += .1; this.grav(); if (t === 3) Som.fx("estegor2"); if (t !== K) { if (t > K + 14) { if (this.furia > 1 && !this.bis) { this.bis = 1; espera_(this, "rabada"); this.t = 12; return; } this.bis = 0; this.dir *= -1; this.fica = 112 - J.dif * 14; espera_(this, "presa"); if (!this.disse) { this.disse = 1; J.aviso(P("OS ESPINHOS FINCARAM NO CHÃO! ATIRE!", "THE SPIKES ARE STUCK IN THE FLOOR! SHOOT!")); } } return; }
    Som.fx("lanca"); Som.fx("pedra", .3); J.trem(5); const d = (j.x - this.x) * this.dir; if (d > -18 && d < 104 && j.y > this.y - 34) j.ferir(this.f.dano, this.x, true); for (let i = 0; i < 7; i++) J.fx(14, this.x + this.dir * (24 + i * 12), this.y - 3, { vx: this.dir * .8 }); jorra(this.x + this.dir * 84, this.y - 6, 14, 3, TIJOLO_GP, { tam: 3, vida: 40 });
  }
  q_rabada() { const K = Math.round(40 / vel_()); return this.t >= K - 1 ? 12 : this.vx ? Math.floor(this.an * 1.4) % 8 : 10; }
  e_presa() { this.vx = 0; this.grav(); if (this.t % 18 === 0) { Som.fx("caixa", .1); J.trem(1.4); jorra(this.x - this.dir * 60, this.y - 4, 5, 1.8, TIJOLO_GP, { tam: 2, vida: 26 }); } if (this.t > this.fica) { Som.fx("mola"); espera_(this, "volta"); } } q_presa() { return this.dor > 0 ? 17 : 16; }
  e_volta() { this.vx = 0; this.grav(); if (this.t > 24) espera_(this, "anda"); } q_volta() { return 8; }
  e_salta(dx, a, v, j) { const t = this.t, K = Math.round(34 / v); if (t < K) { this.vx = 0; this.encara(dx, 5); this.grav(); if (t === 3) Som.fx("estegor"); return; } if (t === K) { this.vy = -5.8; this.vx = lim(dx / 42, -4.8, 4.8); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; this.y -= 2; Som.fx("lanca"); } this.grav(); if (Math.abs(dx) < 30 + j.mw && j.y > this.y - 58 && j.y - j.alt < this.y) j.ferir(this.f.dano, this.x, true); if (this.chao && t > K + 5) { J.trem(7); Som.fx("passo"); for (const d of [-1, 1]) J.fx(14, this.x + d * 24, this.y - 2, { vx: d }); espera_(this, "cansa"); } }
  q_salta() { return this.t < Math.round(34 / vel_()) ? 10 : 13; }
  e_enrola(dx, a, v) { const K = Math.round(56 / v); this.vx = 0; if (this.t < K - 10) this.encara(dx, 4); this.grav(); if (this.t === 1) { this.g = 0; this.volto = 0; Som.fx("estegor2"); if (!this.disseB) { this.disseB = 1; J.aviso(P("ELE VAI VIRAR SERRA! PULE POR CIMA OU SUBA NOS CAIXOTES!", "IT IS TURNING INTO A SAW! JUMP OVER OR CLIMB THE CRATES!")); } } if (this.t > 18) { this.g += this.dir * Math.min(.5, (this.t - 18) * .02); if (this.t % 4 === 0) { J.fx(0, this.x - this.dir * 18, this.y - 3, { cor: escolha(FAISCA), tam: 2, vx: -this.dir * sorte(1, 3), vy: -sorte(.5, 2.4), g: .12, vida: 24 }); Som.fx("estalo", .08); } } if (this.t > K) { espera_(this, "bola"); Som.fx("rola"); } }
  q_enrola() { return this.t < 18 ? 10 : 14; }
  e_bola(dx, a, v, j) {
    this.vx = this.dir * 4.4 * v; this.g += this.vx * .045; this.grav(); if (this.t % 3 === 0) J.fx(0, this.x - this.dir * 16, this.y - 3, { cor: escolha(FAISCA), tam: 2, vx: -this.dir * sorte(1, 3), vy: -sorte(.5, 2.6), g: .12, vida: 24 }); if (this.t % 12 === 0) { Som.fx("rola", .2); J.trem(2); } if (Math.abs(dx) < 22 + j.mw && j.y > this.y - 36 && j.y - j.alt < this.y) j.ferir(11, this.x, true);
    const q = J.ents.find(e => e instanceof TanqueGp && e.frag && e.est < 2 && Math.abs(e.x - this.x) < 12); if (q) { q.estoura(); J.trem(12); espera_(this, "tonta"); this.t = -20; this.vx = -this.dir * 1.4; J.aviso(P("ELE ENTROU NO TANQUE! ESCORREGOU TUDO!", "IT CRASHED INTO THE TANK! SLIPPERY!")); return; }
    if (this.dir < 0 ? this.x <= this.A[0] + 42 : this.x >= this.A[1] - 42) { J.trem(8); Som.fx("pedra"); jorra(this.x + this.dir * 20, this.y - 24, 18, 3, TIJOLO_GP, { tam: 3, vida: 44 }); if (this.furia && !this.volto) { this.volto = 1; this.dir *= -1; this.vy = -3; this.chao = false; this.y -= 2; this.t = 0; Som.fx("mola"); return; } espera_(this, "tonta"); this.t = 34; this.vx = -this.dir * 1.6; }
  }
  q_bola() { return 14; } q_tonta() { return this.dor > 0 ? 17 : this.t < 30 ? 17 : 16.5 | 0; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [74, 58, 48][J.dif]) espera_(this, "anda"); } q_cansa() { return this.dor > 0 ? 17 : 15; }
  e_cisca() { espera_(this, "enrola"); } e_pisa() { espera_(this, "salta"); }
  dormiuGp() { J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; J.mapa.feraGp = null; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new Item(this.x - this.dir * 46, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 40, J.cam.y + 10, 1, { cai: 1 })); J.aviso(P("O ESTEGORRAPTOR DORMIU! A PORTA DAS CALDEIRAS ESTÁ ABERTA.", "THE STEGORAPTOR IS ASLEEP! THE BOILER HALL IS OPEN.")); }
  luzes() { return this.vd > 0 ? [[this.x, this.y - 44, 24 + this.pl * 40, "#ff6a6a"]] : []; }
  desenhar(c) {
    if (this.est === "espera" || this.escondido) return; const x = this.x - c.x, y = this.y - c.y, q = this.quadro(); if (this.pl > .15 && !V.tinta) haloGp(x - this.dir * 8, y - (this.est === "bola" ? 24 : 56), raioGp(18 + this.pl * 26), this.pl > .8 && J.t & 4 ? "#ffd0a0" : "#ff6a6a");
    if (q === 14) giraGp("estegor", 14, x, y - 25, this.g, .56, this.dir < 0, this.pisca & 1 ? "#ffffff" : null); else spr("estegor", q, x, y + 3, this.dir < 0, this.pisca & 1 ? { tinta: "#ffffff" } : {}); if (V.tinta) return;
    if (/tonta|cansa|presa/.test(this.est) && this.vd > 0) spr("fx", 5, x + this.dir * 40, y - 92 + Math.sin(this.t * .2) * 2, (J.t >> 3) & 1, { esc: .6 }); if (/rabada|enrola|salta/.test(this.est) && this.t > 14 && this.t < 44 && J.t & 4) txt("!", x, y - 104, "verm", 1, "c");
  }
}

// ------------------------------------------------------------------ o tiranossauro de duas cabeças: a laranja morde no alto, a turquesa morde rente ao chão. As duas nunca concordam
class PassGp extends PalanqueC { // passarela de ferro da arena: ele derruba, e depois de um tempo ela sobe de novo na corrente
  desenhar(c) { const w = this.pw * 2, x = Math.round(this.x - c.x - this.pw), y = Math.round(this.y - c.y), k = V.c; if (this.est === "cai" && this.t < 440) return; if (this.est === "cai" && !(J.t & 4)) return; k.fillStyle = "#0c0c10"; for (const d of [8, w - 10]) for (let i = 0; y - i > -8; i += 5) k.fillRect(x + d, y - i - 5, 3, 4); k.fillStyle = "#94784c"; for (const d of [9, w - 9]) for (let i = 0; y - i > -8; i += 5) k.fillRect(x + d, y - i - 4, 1, 2); J.cen.tira(IMT("obj_mutan"), window.ARTE.spr.obj_mutan[3], x, y - (SOBRA.mutan || 0), w); if (!V.tinta) for (let i = 0; i < 4; i++) { const X = x + 18 + i * (w - 36) / 3 | 0; haloGp(X, y + 13, 9, "#ffc857"); k.fillStyle = "#0c0c10"; k.fillRect(X - 1, y + 6, 2, 4); k.fillStyle = "#fff0b0"; k.fillRect(X - 1, y + 10, 3, 4); } }
  luzes() { return this.est === "cai" ? [] : [0, 1, 2, 3].map(i => [this.x - this.pw + 18 + i * (this.pw * 2 - 36) / 3, this.y + 4, 25, "#ffc857"]); } // as lampadinhas mostram onde subir quando a luz cai
}
class PeixeGp { // guincho: solta um peixe seco do telhado. As duas cabeças querem o mesmo peixe
  constructor(x, y, o) { Object.assign(this, { x, y, X: o.pz * T, est: "pronto", t: 0, raio: 24, yp: y - 156, largo: true, sempre: true, longe: true }); }
  usar() { if (this.est !== "pronto") { if (J.t % 20 === 0) Som.fx("nao"); return false; } this.est = "cai"; this.t = 0; this.vy = 0; Som.fx("alavanca"); Som.fx("corrente"); return true; }
  passo() { this.t++; const j = J.jog, e = this.est; if (e === "pronto") { this.yp = this.y - 156; if (J.trava && Math.abs(j.x - this.x) < 28 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 26 }; } else if (e === "cai") { this.vy = Math.min(6, this.vy + .24); this.yp += this.vy; if (this.yp >= this.y) { this.yp = this.y; this.est = "chao"; this.t = 0; Som.fx("splash"); J.trem(3); jorra(this.X, this.y - 6, 12, 2, ["#d8b48c", "#8c6040", "#ffffff"], { tam: 2, vida: 30 }); } } else if (e === "chao" && this.t > 420 || e === "comeu") { this.est = "volta"; this.t = 0; } else if (e === "volta" && this.t > 760) { this.est = "pronto"; Som.fx("corrente"); } }
  luzes() { return J.cena ? [] : [[this.x, this.y - 28, 26, this.est === "pronto" ? "#8cff4c" : "#ff5a34"]]; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, X = this.X - c.x, k = V.c, e = this.est; spr("obj_mutan", 7, x, y + 2, e !== "pronto"); if (!V.tinta) haloGp(x, y - 34, e === "pronto" ? (J.t & 16 ? 16 : 12) : 8, e === "pronto" ? "#8cff4c" : "#ff5a34"); if (e === "boca" || e === "comeu") return; let Y = this.yp - c.y; if (e === "volta") { if (this.t < 640) return; Y = y - 156 - (760 - this.t) * .8; } if (e !== "chao" && e !== "cai") { k.fillStyle = "#2c2018"; k.fillRect(Math.round(X), 0, 2, Math.max(0, Math.round(Y - 34))); giraGp("peixer", 4, X, Y - 4, 1.57 + Math.sin(J.t * .03) * .06, .64); } else giraGp("peixer", 4, X, Y - (e === "chao" ? 9 : 14), e === "chao" ? 0 : 1.57 - Math.min(1.57, this.t * .06), .64); }
}
class BolhaGp { // a cabeça que dorme ronca bolha
  constructor(x, y, d) { Object.assign(this, { x, y, d, t: 0, r: 4, mw: 12, alt: 22, proj: true, sempre: true }); }
  levar(t) { if (/gas/.test(t)) return false; this.estoura(); return true; } estoura() { this.morto = true; Som.fx("bolha"); jorra(this.x, this.y - 10, 12, 2, LAR_GP, { tam: 2, vida: 26 }); }
  passo() { this.t++; this.r = Math.min(13, this.r + .3); const j = J.jog; this.x += this.d * .7 + lim((j.x - this.x) * .004, -.6, .6); this.y += lim((j.y - 14 - this.y) * .02, -.8, .8) + Math.sin(this.t * .1) * .5; if (this.t > 16 && Math.hypot(j.x - this.x, j.y - 24 - this.y + 10) < this.r + 11) { if (j.ferir(6, this.x)) this.estoura(); } if (this.t > 300) this.estoura(); }
  luzes() { return [[this.x, this.y - 10, 26, LAR_GP[0]]]; }
  desenhar(c) { if (V.tinta) return; const x = this.x - c.x, y = this.y - c.y - 10; haloGp(x, y, raioGp(this.r), LAR_GP[0]); anel(x, y, this.r, "#ffd074"); V.c.fillStyle = "#ffffff"; V.c.fillRect(Math.round(x - this.r * .5), Math.round(y - this.r * .5), 3, 2); }
}
FERA.bicef = { mw: 36, alt: 96, res: 1e9, v: 1.25, cor: 3.7, dano: 13, cab: [104, 100], corpo: 122, vida: [74, 116, 132], couro: .78, voz: "bicef", voz2: "bicef2", nome: P("TIRANOSSAURO DE DUAS CABEÇAS", "TWO-HEADED TYRANNOSAUR"), q: CHQ };
class Bicef extends Chefao {
  constructor(x, y) { super(x, y, "bicef", { caiu: P("DORMIRAM AS DUAS! UMA VIROU O TRAVESSEIRO DA OUTRA.", "BOTH ARE ASLEEP! ONE BECAME THE OTHER'S PILLOW.") }); Object.assign(this, { largo: true, sempre: true, calma: 66, lascas: TIJOLO_GP, C: "baixa", trepa: 0, avisoCorre: P("ELE VAI INVESTIR! SUBA NA PASSARELA!", "IT IS GOING TO CHARGE! CLIMB THE CATWALK!") }); }
  get so() { return this.furia === 1 && this.vd > 0; } // a de cima pegou no sono
  acorda() { J.mapa.feraGp = this; J.mapa.breuB = 1; this.y0 = this.y; this.escondido = false; this.x = J.trava[1] - 130; this.dir = -1; espera_(this, "entra"); }
  partes() { const e = this.est, d = this.dir; if (/espera|entra/.test(e)) return []; const b = /tonta|cansa|disputa/.test(e) ? 44 : 0; return [[this.x, this.y, 42, 94], [this.x + d * 92, this.y - 108 + b, 28, 48], [this.x + d * 104, this.y - 74 + b * .8, 28, 46], [this.x - d * 78, this.y - 50, 42, 34]]; }
  levar(t, f, d) { if (/espera|entra/.test(this.est)) return false; if (/tonta|cansa|disputa/.test(this.est)) f *= 1.35; return super.levar(t, f, d); }
  aoRugir() {
    const [A, B] = J.trava, x = lim(J.jog.x + (J.jog.x > (A + B) / 2 ? -80 : 80), A + 40, B - 40); J.novo(new Item(x, J.cam.y + 10, 7, { cai: 1 })); J.novo(new Item(lim(x + 34, A + 30, B - 30), J.cam.y + 4, 1, { cai: 1 })); this.um = 0; this.k0 = null; this.semCauda = this.furia === 1;
    if (this.furia > 1) { J.mapa.breuB = 1; Som.fx("choque"); J.aviso(P("AS DUAS ACORDARAM DE MAU HUMOR. E A LUZ CAIU!", "BOTH HEADS WOKE UP GRUMPY. AND THE LIGHTS WENT OUT!")); } else J.aviso(P("A LARANJA PEGOU NO SONO! A TURQUESA FICOU COM TODO O TRABALHO.", "THE ORANGE ONE FELL ASLEEP! THE TURQUOISE ONE HAS TO DO ALL THE WORK."));
  }
  passo() { if (this.vd > 0 && !/espera|entra/.test(this.est)) { muniCai(this); const j = J.jog; this.trepa = j.y < this.y - 70 && j.chao ? this.trepa + 1 : Math.max(0, this.trepa - 2); } else if (this.vd <= 0) { J.mapa.breuB = 0; J.mapa.feraGp = null; if (this.t === 90) J.mapa.camaGp = this; } super.passo(); }
  e_entra() { // no escuro: uma luz, depois outra. Parecem dois bichos
    const t = this.t; J.cena = true; J.foco = { x: this.x - 60, y: this.y - 66 }; this.vx = 0; this.grav(); this.dir = -1; if (t === 46) { Som.fx("bicef2", .3); J.aviso(P("TEM UM BICHO ALI NO ESCURO...", "THERE IS AN ANIMAL IN THE DARK...")); } if (t === 112) { Som.fx("bicef", .4); J.aviso(P("TEM DOIS?", "ARE THERE TWO?")); } if (t === 176) { J.mapa.breuB = 0; Som.fx("choque"); } if (t === 206) { Som.fx("bicef"); Som.fx("bicef2"); J.trem(14); Ctl.vibra(280); J.aviso(P("É UM SÓ! COM DUAS CABEÇAS!", "IT IS JUST ONE! WITH TWO HEADS!")); } if (t > 292) { J.cena = false; J.foco = null; espera_(this, "anda"); }
  }
  q_entra() { return this.t > 202 && this.t < 270 ? 9 : this.t > 270 ? 20 : 8; }
  escolhe() { return [["bocas", "cospe", "bocas", "cisca", "pisa"], ["bocas", "ronca", "cisca", "bocas", "ronca"], ["bocas", "cospe", "bocas", "cisca", "pisa"]][this.furia][this.seq % 5]; }
  anda_(p) { return this.so ? 26 + (Math.floor(p * .7) & 1) : Math.floor(p * 1.5) % 8; }
  q_anda() { return Math.abs(this.vx) > .2 ? this.anda_(this.an) : this.so ? 26 : 8; }
  e_anda(dx, a, v, j) {
    const p = J.ents.find(e => e instanceof PeixeGp && e.est === "chao"); if (p) { this.px = p; this.k0 = null; espera_(this, "disputa"); return; }
    if (this.trepa > 64 && this.t > 16) { const q = J.ents.find(e => e instanceof PassGp && e.est === "em" && Math.abs(e.x - j.x) < e.pw + 12); if (q) { this.alvo = q; this.k0 = null; espera_(this, "derruba"); return; } } super.e_anda(dx, a, v, j);
  }
  e_morde() { this.um = 1; espera_(this, "bocas"); }
  get kG() { return Math.round((this.furia > 1 ? 40 : 48) / vel_()); }
  e_bocas(dx, a, v, j) { // a cabeça que vai morder acende antes: laranja pega quem está no alto, turquesa pega quem está no chão
    const k = this.kG, n = Math.floor((this.t - 1) / k), f = (this.t - 1) % k, N = this.um ? 1 : [3, 2, 4][this.furia], K = Math.round(k * .7); if (n >= N) { this.um = 0; return espera_(this, "cansa"); }
    if (f === 0) { this.C = this.so ? "baixa" : j.y < this.y - 60 ? "alta" : (n + this.seq) % 3 === 1 ? "alta" : "baixa"; if (n === 0 || Math.sign(dx) === this.dir || a > 50) this.dir = Math.sign(dx) || this.dir; Som.fx(this.C === "alta" ? "bicef" : "bicef2", .3); if (!this["v_" + this.C]) { this["v_" + this.C] = 1; J.aviso(this.C === "alta" ? P("LARANJA MORDE NO ALTO: FIQUE NO CHÃO!", "ORANGE BITES HIGH: STAY ON THE GROUND!") : P("TURQUESA MORDE EMBAIXO: PULE!", "TURQUOISE BITES LOW: JUMP!")); } }
    this.vx = f < K && a > 118 ? this.dir * 2 * v : f >= K && f < K + 6 ? this.dir * 2.6 : 0; if (this.vx) this.an += .1; this.grav(); if (f === K) { Som.fx("morde"); J.trem(3); const d = (j.x - this.x) * this.dir; if (d > 0 && d < (this.C === "alta" ? 132 : 146) && (this.C === "baixa" ? j.y > this.y - 34 : j.y < this.y - 24 && j.y > this.y - 170)) j.ferir(this.f.dano, this.x, true); if (this.C === "baixa") for (let i = 0; i < 5; i++) J.fx(14, this.x + this.dir * (80 + i * 14), this.y - 3, { vx: this.dir }); }
  }
  q_bocas() { const k = this.kG, f = (this.t - 1) % k, K = Math.round(k * .7); return f >= K - 1 ? (this.C === "alta" ? 25 : 23) : this.vx ? this.anda_(this.an) : this.so ? 26 : this.C === "alta" ? 20 : 10; }
  e_cospe(dx, a, v, j) { const t = this.t, n = this.furia ? 5 : 3, K = Math.round(44 / v), q = t - K; this.vx = 0; if (t < K) this.encara(dx, 8); this.grav(); if (t === 2) Som.fx("inflavel"); if (q >= 0 && q % 15 === 0 && q / 15 < n) { const i = q / 15, x = this.x + this.dir * 88, y = this.y - 132, N = 54, X = lim(j.x + (i - (n - 1) / 2) * 62 + j.vx * 10, J.trava[0] + 10, J.trava[1] - 10); Som.fx("cospe"); J.novo(new GotaGp(x, y, (X - x) / N, (this.y - y - .08 * N * N) / N, LAR_GP, { dano: 7, fica: 240 })); } if (q > n * 15 + 12) espera_(this, "cansa"); }
  q_cospe() { const q = this.t - Math.round(44 / vel_()); return q < 0 ? 22 : q % 15 < 9 ? 25 : 22; }
  e_ronca(dx, a, v) { const t = this.t; this.vx = 0; this.encara(dx, 20); this.grav(); if (t === 2) Som.fx("ronco"); if (t % 36 === 30 && t < 130) { Som.fx("ronco", .3); Som.fx("bolha"); J.novo(new BolhaGp(this.x + this.dir * 40, this.y - 84, this.dir)); } if (t % 36 === 10) J.zzz(this.x + this.dir * 36, this.y - 110); if (t > 146) espera_(this, "anda"); } q_ronca() { return this.t % 72 < 36 ? 26 : 27; }
  e_derruba(dx, a, v, j) { const p = this.alvo, d = p.x - this.x; if (this.k0 == null) { if (this.t === 1 && !this.disseD) { this.disseD = 1; J.aviso(P("ELE VAI DERRUBAR A PASSARELA! DESÇA!", "IT IS GOING TO KNOCK DOWN THE CATWALK! GET DOWN!")); } this.dir = Math.sign(d) || this.dir; if (Math.abs(d) > 100 && this.t < 220) { this.vx = this.dir * 2.3 * v; this.an += .16; this.grav(); return; } this.k0 = this.t; Som.fx("bicef"); } const t = this.t - this.k0; this.vx = 0; this.grav(); if (t === Math.round(38 / v)) { Som.fx("morde"); Som.fx("lataria"); p.rasga(); if (Math.abs(j.x - p.x) < p.pw + 10 && j.y < this.y - 70) j.ferir(9, this.x); } if (t > 70) { this.k0 = null; this.trepa = 0; espera_(this, "cansa"); } }
  q_derruba() { if (this.k0 == null) return this.anda_(this.an); return this.t - this.k0 < Math.round(38 / vel_()) ? (this.so ? 26 : 22) : this.so ? 23 : 25; }
  e_disputa(dx, a, v) { // as duas puxam o mesmo peixe, e aí é cabeçada
    const p = this.px; if (!p || !/chao|boca/.test(p.est)) { this.k0 = null; return espera_(this, "cansa"); } if (this.k0 == null) { if (this.t === 1) this.lp = this.x < p.X ? 1 : -1; const X = p.X - this.lp * 104, d = X - this.x; if (Math.abs(d) > 6 && this.t < 280) { this.dir = Math.sign(d); this.vx = this.dir * Math.min(2.9 * v, Math.abs(d)); this.an += .17; this.grav(); if (this.t % 16 === 0) Som.fx("passo", .1); return; } this.k0 = this.t; this.dir = this.lp; p.est = "boca"; p.t = 0; J.aviso(P("AS DUAS QUEREM O MESMO PEIXE! ATIRE!", "BOTH HEADS WANT THE SAME FISH! SHOOT!")); }
    const q = this.t - this.k0; this.vx = 0; this.grav(); if (q % 34 === 4) Som.fx(q % 68 < 34 ? "bicef2" : "bicef", .3); if (q % 17 === 0) J.trem(2); if (q > 128) { p.est = "comeu"; this.k0 = null; Som.fx("pedra"); Som.fx("osso"); J.trem(9); jorra(this.x + this.dir * 98, this.y - 104, 22, 3, ["#d8b48c", "#8c6040", "#ffffff", "#ffee74"], { tam: 3, vida: 46 }); espera_(this, "tonta"); this.t = 20; }
  }
  q_disputa() { return this.k0 == null ? this.anda_(this.an) : Math.floor((this.t - this.k0) / 15) & 1 ? 21 : 20; }
  q_tonta() { return this.dor > 0 ? 16 : 17; } q_cisca() { return this.so ? 26 + (this.t >> 3 & 1) : this.t % 13 < 7 ? 13 : 8; } q_corre() { return this.so ? 26 + (this.t >> 3 & 1) : Math.floor(this.an * 1.5) % 8; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [86, 68, 56][J.dif]) espera_(this, "anda"); } q_cansa() { return this.dor > 0 && !this.so ? 16 : this.so ? 26 : this.t < 10 ? 12 : this.t % 60 < 30 ? 17 : 12; }
  e_corre(dx, a, v, j) { this.vx = this.dir * this.f.cor * (this.so ? .86 : 1) * v; this.grav(); this.an += .2; if (this.t % 8 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(3); Som.fx("passo", .1); } const d = (j.x - this.x) * this.dir; if (d > -40 && d < 118 && j.y > this.y - 42) j.ferir(this.f.dano, this.x, true); const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L) { espera_(this, "tonta"); this.t = 24; this.vx = -this.dir * 1.5; J.trem(12); Som.fx("pedra"); Som.fx("quebra"); jorra(this.x + this.dir * (L - 8), this.y - 60, 24, 3, TIJOLO_GP, { tam: 3, vida: 50 }); } }
  cabs() { const e = this.est, d = this.dir, q = this.quadro(); if (this.vd <= 0) return []; const so = this.so, baixa = q === 23 ? [106, 46] : q === 17 ? [84, 50] : so ? [92, 114] : [98, 106], alta = q === 25 ? [84, 146] : so ? [44, 94] : q === 17 ? [78, 92] : [80, 136]; const m = this.est === "bocas" || this.est === "cospe" ? (this.est === "cospe" ? "alta" : this.C) : ""; const t = e === "entra" ? this.t : 999; return [[this.x + d * alta[0], this.y - alta[1], t < 100 ? 0 : so ? 14 : m === "alta" ? 50 : 26, LAR_GP[0]], [this.x + d * baixa[0], this.y - baixa[1], t < 34 ? 0 : m === "baixa" ? 50 : 26, TQ_GP]]; }
  luzes() { return this.escondido || this.est === "espera" ? [] : [...this.cabs(), ...(this.est === "entra" ? [] : [[this.x, this.y - 50, 40, null]])]; }
  desenhar(c) {
    if (this.est === "espera" || this.escondido) return; const x = this.x - c.x, y = this.y - c.y, q = this.quadro(), o = {}; if (this.pisca & 1) o.tinta = "#ffffff"; if (!V.tinta) for (const [X, Y, r, cor] of this.cabs()) if (r > 5) haloGp(X - c.x, Y - c.y, raioGp(r * .8), cor); spr("bicef", q, x + (q === 25 ? this.dir * 24 : 0), y + 4, this.dir < 0, o); if (V.tinta) return;
    if (this.est === "disputa" && this.k0 != null) { const s = Math.floor((this.t - this.k0) / 15) & 1; giraGp("peixer", 4, x + this.dir * (96 + (s ? 6 : -4)), y - 110 + (s ? 5 : -3), (s ? .3 : -.35) * this.dir, .64, this.dir < 0); }
    if (this.est === "bocas") { const k = this.kG, f = (this.t - 1) % k; if (f < k * .7 && J.t & 6) setaC(x + this.dir * 112, y - (this.C === "alta" ? 176 : 62), this.C === "alta"); } if (/tonta|cansa/.test(this.est) && this.vd > 0) for (const [d, h] of [[78, 124], [104, 100]]) spr("fx", 5, x + this.dir * d, y - h + Math.sin(this.t * .2 + d) * 2, (J.t >> 3) & 1, { esc: .7 });
  }
}

Object.assign(CRIAR, {
  breugp: e => new BreuGp(e.X, e.Y, e), alavgp: e => new AlavGp(e.X, e.Y, e), lampgp: e => new LampGp(e.X, e.Y, e), cogugp: e => new CoguGp(e.X, e.Y, e), sapogp: e => new SapoGp(e.X, e.Y), maripgp: e => new MaripGp(e.X, e.Y), besougp: e => new BesouGp(e.X, e.Y), morcegp: e => new MorceGp(e.X, e.Y, e), anquigp: e => new AnquiGp(e.X, e.Y, e), velagp: e => new VelaGp(e.X, e.Y, e), enguiagp: e => new EnguiaGp(e.X, e.Y, e), gaiolagp: e => new GaiolaGp(e.X, e.Y), carrogp: e => new CarroGp(e.X, e.Y, e),
  tanquegp: e => new TanqueGp(e.X, e.Y, e), tubogp: e => new TuboGp(e.X, e.Y, e), garrafagp: e => new GarrafaGp(e.X, e.Y, e), brilhor: e => new Brilhor(e.X, e.Y, e), pretor: e => new Pretor(e.X, e.Y, e), tocaiagp: e => new TocaiaGp(e.X, e.Y), papor: e => new Papor(e.X, e.Y, e), doidogp: e => new DoidoGp(e.X, e.Y, e), filhogp: e => new FilhoGp(e.X, e.Y, e), estegor: e => jaPassou(e, () => new EstegoR(e.X, e.Y, e)) || new Nada_(), passgp: e => new PassGp(e.X, e.Y, e), peixegp: e => new PeixeGp(e.X, e.Y, e)
});

Object.assign(CONSTRUIR, {
  mutan() {
    GarrafaGp.disse = Papor.disse = Papor.disse2 = FilhoGp.disse = AnquiGp.disse = Pretor.disse = 0; const W = 488, H = 60, Q = 40, R = 38, C = [168, 210], L = [410, 464], m = new Mapa(W, H, "mutan"); m.ini = [4, Q]; m.fim = [478, Q]; m.cor = AGUA_GP; m.cacos = MADEIRA; m.duro = true; m.semPeixe = true; m.breuK = 0; m.breuB = 0;
    m.trechos = [{ x0: 0, x1: 84, terra: "parque", cen: "galpaof" }, { x0: 84, x1: 212, terra: "mutan", cen: "galpaoi" }, { x0: 212, x1: 300, terra: "mutan", cen: "galpaoj" }, { x0: 300, x1: 388, terra: "mutan", cen: "galpaoa" }, { x0: 388, x1: W, terra: "mutan", cen: "galpaoz" }];
    m.metas = [[18, Q], [34, Q], [47, R], [64, Q], [82, Q], [104, Q], [116, Q], [134, Q], [150, Q], [162, Q], [213, Q], [232, Q], [238, Q], [254, Q], [272, Q], [292, Q], [301, Q], [362, Q], [372, Q], [386, Q], [404, Q], [478, Q, "arena"]];
    m.terreno([[0, Q], [22, Q]]).terreno([[30, Q], [37, Q], [41, R], [53, R], [57, Q], [240, Q]]).terreno([[252, Q], [303, Q]]).terreno([[359, Q], [W, Q]]); m.agua(22, 29, Q + 1).agua(240, 251, Q + 1).agua(303, 358, Q + 1);
    const de = f => (n, x, y, q) => m.obj(n, x, y == null ? Q : y, Object.assign({ f }, q)), s1 = de("mutan"), s2 = de("mutan2"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y == null ? Q : y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, diga = (x, a, b, r) => e("aviso", x, Q, { raio: r || 40, txt: P(a, b) });
    const caixote = (x, y) => { s2(6, x, y); nada(x, (y || Q) - 3, 3); }, bolas = (x, y) => { s2(1, x, y); nada(x, (y || Q) - 3, 2); }, mesa = (x, y) => { s1(4, x, y); nada(x, (y || Q) - 2, 4); }, choca = (x, y) => { s2(4, x, y); nada(x, (y || Q) - 2, 3); }, passa = (x, y, w) => { m.plat(x, y, w, "mutan"); m.cabo(x + .6, y - 16, y); m.cabo(x + w - .7, y - 16, y); }, tq = (x, q) => e("tanquegp", x, Q, q || {}), tubo = (x, n, q) => e("tubogp", x, Q, Object.assign({ n }, q)), coluna = (x, w) => m.painel(x, Q - 24, w || 2, 24, { reto: 1 }), lamp = (...l) => { for (const [x, y, q] of l) e("lampgp", x, Q - (y || 8), q || {}); }, cogu = (...l) => { for (const x of l) e("cogugp", x, x > 41 && x < 53 ? R : Q); }, sapo = (...l) => { for (const x of l) e("sapogp", x, x > 41 && x < 53 ? R : Q); };

    // 1. a trilha: o que vaza do galpão deixou o mato aceso
    diga(6, "AS MARCAS DO CAMINHÃO ENTRAM NO MATO. E A ÁGUA ALI ESTÁ... BRILHANDO?", "THE TRUCK TRACKS GO INTO THE WOODS. AND THAT WATER OVER THERE IS... GLOWING?"); cogu(9, 19, 35, 43, 57.8); sapo(12, 20, 32, 48, 59, 72); for (const [x, y] of [[14, 6], [27, 7], [49, 9], [70, 7]]) e("maripgp", x, Q - y); it([[8, Q, 0], [26, Q - 1, 17], [32, Q, 16]]); e("compye", 14.6, Q, { come: 1 }); e("compye", 16.4, Q, { come: 1 });
    de("sitio2")(1, 26, Q + 1.7); m.plat(22, Q - 1, 8, "nada"); diga(33, "AQUELE RAPTOR ESTÁ ACESO?", "IS THAT RAPTOR... LIT UP?", 24); e("brilhor", 37, Q, { dir: -1, fraco: 1 }); caixote(45, R); it([[45, R - 3, 11], [51, R, 0]]); e("capan", 48.6, R, { k: 1, dir: -1 }); e("capan", 52, R, { k: 3, dir: -1 }); e("posto", 59.4, Q); s2(7, 65.4, Q); it([[69, Q, 17]]); e("doidogp", 75, Q, { dir: -1 }); s1(5, 77.4, Q); it([[78.6, Q, 1]]);

    // 2. a sala dos tanques, com a luz acesa
    s2(0, 82, Q); coluna(83, 2); diga(88, "TEM BICHO DORMINDO DENTRO DOS TANQUES!", "THERE ARE ANIMALS SLEEPING INSIDE THE TANKS!"); tubo(102.4, "tubospi"); diga(101, "E ESTE AQUI ESTÁ BEM ACORDADO. ELE QUER SAIR!", "AND THIS ONE IS WIDE AWAKE. IT WANTS TO GET OUT!", 34); lamp([90], [98, 7, { pisca: 1 }], [107]); tq(89.4, { bebe: 0 }); mesa(93.4); tq(97.2, { bebe: 1 }); e("doidogp", 100, Q, { dir: -1 }); it([[93.4, Q - 2, 0], [105.4, Q, 11]]); passa(90, Q - 6, 8); m.escada(98, Q - 6, Q); it([[92, Q - 6, 16], [95, Q - 6, 17]]); e("besougp", 95, Q - 4); e("morcegp", 104, Q - 9, { n: 5 }); e("posto", 107, Q); tq(110.6, { solta: "brilhor", raio: 58 });

    // 3. no escuro
    e("breugp", 113, Q, { x0: 113.4, x1: 164, id: "luzgp", txt: P("A LUZ CAIU! SÓ DÁ PARA VER O QUE BRILHA.", "THE LIGHTS WENT OUT! YOU CAN ONLY SEE WHAT GLOWS."), fala: P("LUZ! E OS TANQUES FICARAM VAZIOS... CADÊ O QUE MORAVA NELES?", "LIGHTS! AND THE TANKS ARE EMPTY... WHERE IS WHAT LIVED IN THEM?") });
    e("filhogp", 118.6, Q); e("aviso", 115, Q, { raio: 26, txt: P("UM FILHOTE PRESO. APERTE PARA CIMA E ABRA A JAULA!", "A CAGED BABY. PRESS UP TO OPEN THE CAGE!") }); tubo(124.6, "tubotri"); tubo(146, "tuboala", { dir: -1 }); lamp([129, 8, { off: 1 }], [142, 8, { off: 1 }]); cogu(123.4, 135, 148, 157); e("brilhor", 128, Q, { dir: -1, fraco: 1 }); coluna(130.6); e("tocaiagp", 131.6, Q - 5); passa(133, Q - 3, 5); passa(138, Q - 6, 7); it([[135, Q - 3, 11], [140, Q - 6, 1], [143, Q - 6, 16], [126, Q, 0]]); tq(140, { bebe: 3 }); sapo(127, 145, 159); e("anquigp", 137.6, Q); e("besougp", 134, Q - 5); e("brilhor", 146, Q, { dir: -1 }); coluna(150.6); e("tocaiagp", 151.6, Q - 5); e("morcegp", 144, Q - 10, { n: 6 }); tq(154, { bebe: 4 }); it([[153, Q, 0], [156, Q, 17]]); e("alavgp", 160.6, Q, { id: "luzgp" }); s1(1, 163.4, Q); e("posto", 165.4, Q); it([[162, Q, 7], [166.8, Q, 0]]);

    // 4. o estegorraptor
    e("estegor", 200, Q, { x0: C[0], x1: C[1] }); tq(176, { fragil: 1 }); tq(203, { fragil: 1 }); caixote(184.4); caixote(194.4); lamp([180, 9], [190, 9], [199, 9]); s1(4, 171, Q);

    // 5. as caldeiras
    coluna(211, 3); e("posto", 214, Q); it([[215.4, Q, 7], [216.6, Q, 0]]); diga(219, "ENTÃO É AQUI QUE ELES COZINHAM AS MISTURAS.", "SO THIS IS WHERE THEY COOK THEIR MIXTURES."); tubo(220.4, "tubopreto", { solta: "pretor" }); tubo(275, "tubotri"); lamp([225.6], [232, 7, { pisca: 1 }], [258], [271.4], [288, 7, { pisca: 1 }]); e("garrafagp", 224.6, Q); e("doidogp", 254, Q, { dir: -1 }); bolas(227.4); it([[227.4, Q - 3, 11]]); e("papor", 240, Q, { dir: -1 }); passa(230, Q - 3, 4); passa(234, Q - 6, 4); it([[232, Q - 3, 0], [236, Q - 6, 17]]); e("gaiolagp", 227, Q - 6); e("gaiolagp", 238.6, Q - 8);
    m.plat(244, Q - 1, 4, "mutan"); m.cabo(244.6, Q - 17, Q - 1); m.cabo(247.4, Q - 17, Q - 1); e("carrogp", 240.6, Q - 6, { dx: 12, w: 3, per: 420 }); it([[243, Q - 8, 11], [246, Q - 8, 16], [249, Q - 8, 11], [246, Q - 1, 1]]); e("posto", 256, Q);
    e("vapor", 260, Q, { h: 4 }); e("vapor", 264.4, Q, { h: 4, fase: 80 }); e("garrafagp", 268, Q); e("papor", 272, Q, { dir: -1 }); e("doidogp", 274, Q, { dir: -1 }); passa(261, Q - 6, 9); m.escada(270, Q - 6, Q); it([[264, Q - 6, 16], [267, Q - 6, 1]]); s1(5, 258.6, Q); e("anquigp", 277, Q); e("brilhor", 282, Q, { dir: -1 }); mesa(280); it([[280, Q - 2, 0]]); tq(289, { solta: "brilhor", n: 2, raio: 66 }); choca(284.6); e("morcegp", 293, Q - 9, { n: 5 }); bolas(295); it([[295, Q - 3, 17], [293, Q, 0]]);
    // 6. o salão alagado: travessia nas costas do veleiro, com enguia saltando e vento na vela
    e("posto", 297.6, Q); coluna(299.4, 3); e("breugp", 300, Q, { x0: 295.6, x1: 385, txt: P("ESCURO DE NOVO. TEM ALGUMA COISA GRANDE NA ÁGUA...", "DARK AGAIN. THERE IS SOMETHING BIG IN THE WATER...") }); e("velagp", 310.6, Q, { x1: 352 }); e("enguiagp", 322, Q + 1, { n: "enguia", x0: 316, x1: 326, fundo: 40 }); e("enguiagp", 334, Q + 1, { n: "enguia", x0: 329, x1: 338, fundo: 40, per: 1.6 }); e("enguiagp", 346, Q + 1, { n: "enguia", x0: 341, x1: 353, fundo: 40, per: 1.8 }); it([[319, Q - 6, 16], [331, Q - 6, 17], [343, Q - 6, 11]]); e("morcegp", 340, Q - 10, { n: 6 });
    e("posto", 361.6, Q); tubo(367.6, "tubopreto", { dir: -1, solta: "pretor" }); cogu(364.2, 376); diga(364, "TEM RAPTOR NESSE ESCURO. SIGA A LUZ DO FILHOTE.", "THERE ARE RAPTORS IN THIS DARK. FOLLOW THE BABY'S LIGHT.", 26); e("papor", 383, Q, { dir: -1 }); e("garrafagp", 371.4, Q); coluna(373); e("tocaiagp", 374, Q - 5); e("brilhor", 384, Q, { dir: -1 }); e("sapogp", 377, Q); it([[372, Q, 11], [381, Q, 0], [363.4, Q, 7]]); e("posto", 386, Q);

    // 7. o que quebrou o maior tanque
    coluna(387, 3); tubo(394, "tubocef"); diga(391, "DUAS CABEÇAS? E ESSE AINDA É O PEQUENO...", "TWO HEADS? AND THIS ONE IS STILL THE SMALL ONE...", 30); tubo(402.4); cogu(398.2, 469); e("anquigp", 403, Q); diga(401, "ESSE VIDRO QUEBROU DE DENTRO PARA FORA. E OLHA O TAMANHO!", "THAT GLASS BROKE FROM THE INSIDE OUT. AND LOOK AT THE SIZE!"); e("morcegp", 400, Q - 9, { n: 6 }); it([[390, Q, 0], [404, Q, 7], [405, Q, 1]]); e("maripgp", 397, Q - 6); e("posto", 406.6, Q);
    e("arena", L[0], Q, { x0: L[0], x1: L[1], aberta: 1, musica: "chefebicef", dentro: 176, chefe: (x, y) => new Bicef(x, y) }); e("breugp", L[0], Q, { x0: L[0] - 2, x1: L[1] + 2, modo: "b" }); caixote(423.6); e("passgp", 430, Q - 6, { w: 9, h: 6 }); caixote(450.6); e("passgp", 444, Q - 6, { w: 9, h: 6 }); e("peixegp", 416, Q, { pz: 426 }); e("peixegp", 458.6, Q, { pz: 448 }); e("garrafagp", 437, Q, { volta: 900 });
    sapo(468, 475); e("maripgp", 473, Q - 6); s2(7, 483, Q, { vira: 1 }); e("saida", 477, Q, { trava: 1, invis: 1 }); return m;
  }
});
PLAT_Q.mutan = 3; SOBRA.mutan = 3;
