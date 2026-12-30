// Jurassic Finds 2: a ala dos mamíferos pré-históricos, no meio do laboratório secreto.
// Tigre-dentes-de-sabre (quebra a vitrine) > gliptodonte (escudo contra o canhão de raio) > Trigodon mutante (arromba o portão com o chifre) > mastodonte mutante que só quer o filhote
"use strict";
const PALHA_LM = ["#e8c868", "#b48c34", "#fff0b0", "#8c6420"], POEIRA_LM = ["#c89858", "#8c5c30", "#e8d0a0"], ACO_LM = ["#ffffff", "#c4d0d4", "#5c6c74", "#ffc834"];
Object.assign(CENARIOS, { labp: { chao: 45, l: [["pano", "pano_labp", { y: -30, vy: .1 }]] } });
const vivoLm = () => J.jog.est !== "morto" && !J.fimT;

// ------------------------------------------------------------------ 0. o tigre-dentes-de-sabre do hotel, de volta: quebra a vitrine e caça na claridade
// rosna antes de tudo: o bote passa por cima de quem anda para a frente, a corrida se pula. Errou, cansa. Se bater no casco do gliptodonte, fica tonto
class SmiloLm extends Corpo {
  constructor(x, y, o) { super(x, y, 24, 38); this.vidaMax = [20, 27, 31][J.dif]; Object.assign(this, { A: o.A, B: o.B, vd: this.vidaMax, est: "sai", dir: o.dir || 1, t: 0, an: 0, n: 0, pisca: 0, inimigo: true, grande: true, largo: true, sempre: true, vy: -4.6, vx: (o.dir || 1) * 2.7, chao: false }); }
  get fora() { return this.vd <= 0; }
  vai(e) { this.est = e; this.t = 0; }
  toca(w, h) { const j = J.jog; return Math.abs(j.x - this.x) < w + j.mw && j.y > this.y - h && j.y - j.alt < this.y; }
  levar(t, f) {
    if (this.vd <= 0 || this.est === "sai" || /gas/.test(t)) return false; this.pisca = 6; if (/flash|rede|rugido/.test(t)) { this.vai("cansa"); this.t = -40; return true; }
    this.vd -= Math.min(f, 3) * (this.est === "cansa" ? 1.4 : this.est === "ruge" ? .25 : .7); if (t !== "dardo") Som.fx("acerto"); if (this.vd <= 0) { this.vai("dorme"); J.dormiram++; Esp.soma(20); Som.fx("panter2"); J.novo(new Item(this.x - this.dir * 30, this.y - 50, 7, { cai: 1 })); J.aviso(P("BOM GATINHO. GATINHO DE 300 QUILOS.", "GOOD KITTY. A 300-KILO KITTY.")); } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est, t = this.t; let livre = false;
    if (this.vd > 0 && e !== "sai" && a < 300 && j.muni[0] < 3 && t % 60 === 30 && !J.ents.some(q => q instanceof Item && q.q === 0 && Math.abs(q.x - j.x) < 200)) J.novo(new Item(lim(j.x + (dx > 0 ? 46 : -46), this.A + 20, this.B - 10), J.cam.y + 12, 0, { cai: 1 })); // sem dardo no meio da caçada: cai uma caixa do outro lado dele
    if (e === "sai") { livre = true; if (this.chao && t > 8) { J.trem(6); Ctl.vibra(120); Som.fx("passo"); for (const d of [-16, 16]) J.fx(14, this.x + d, this.y - 2); for (const q of J.ents) if (q !== this && q.inimigo && !q.fora && q.levar && !(q instanceof TorreLm) && Math.abs(q.x - this.x) < 70 && Math.abs(q.y - this.y) < 40) q.levar("choque", 4, Math.sign(q.x - this.x) || 1); this.vx = 0; this.vai("ruge"); } }
    else if (e === "ruge") { this.vx = 0; this.dir = Math.sign(dx) || this.dir; if (t === 8) { Som.fx("panter"); J.trem(6); J.aviso(P("O TIGRE-DENTES-DE-SABRE DE NOVO! E SEM VIDRO NO MEIO!", "THE SABER-TOOTHED TIGER AGAIN! AND NO GLASS BETWEEN US!")); } if (t > 74) this.vai("ronda"); }
    else if (e === "ronda") { // anda em volta, medindo a distância
      this.dir = Math.sign(dx) || this.dir; const longe = a > 300 || j.x < this.A - 40 || j.x > this.B + 40, q = longe ? 0 : a < 110 ? -this.dir : a > 170 ? this.dir : 0; this.vx = q * 1.4 * v; this.an += Math.abs(this.vx) * .07; if (!longe && vivoLm() && t > [84, 62, 48][J.dif]) { this.n++; this.bote = this.n % 3 === 2 ? "corre" : "salto"; this.vai("rosna"); Som.fx("panter2"); } }
    else if (e === "rosna") { this.vx = 0; const K = Math.round(40 / v); if (t < K - 8) this.dir = Math.sign(dx) || this.dir; if (t > K) { Som.fx("panter"); if (this.bote === "corre") this.vai("corre"); else { this.vai("salto"); const n = 36 / v; this.vy = -.14 * n; this.vx = lim(dx / n, -5.4, 5.4); this.chao = false; this.y -= 2; } } }
    else if (e === "salto") {
      livre = true; const g = J.ents.find(q => q instanceof GliptoLm); if (g && t > 4 && Math.abs(g.x - this.x) < 34 && this.y > g.y - 34 && (g.x - this.x) * this.vx > 0) { g.bri = 6; Som.fx("lataria"); J.trem(7); jorra(this.x + this.dir * 26, this.y - 22, 14, 2.6, ACO_LM, { tam: 2, vida: 30 }); this.vx = -this.dir * 1.4; this.vy = -1.6; this.vai("cansa"); this.t = -70; this.zonzo = 1; J.aviso(P("BATEU DE CARA NO CASCO! ATIRE!", "FACE FIRST INTO THE SHELL! SHOOT!")); }
      else { if (this.toca(20, 34)) { if (j.ferir(10, this.x, true)) this.vx *= .3; } if (this.chao && t > 6) { J.trem(4); Som.fx("passo"); for (const d of [-16, 16]) J.fx(14, this.x + d, this.y - 2); this.vai("cansa"); } } }
    else if (e === "corre") { this.vx = this.dir * 4.1 * v; this.an += .22; if (t % 6 === 0) J.fx(14, this.x - this.dir * 24, this.y - 2, { vida: 12 }); if (this.toca(22, 28)) j.ferir(10, this.x, true); if (t > 62 / v || (j.x - this.x) * this.dir < -110 || this.x < this.A + 8 || this.x > this.B - 8 || this.parede) { this.vai("cansa"); this.vx = this.dir * 1.6; } }
    else if (e === "cansa") { if (t === 8 && !SmiloLm.disse) { SmiloLm.disse = 1; J.aviso(P("ELE CANSOU! ATIRE AGORA!", "IT IS TIRED! SHOOT NOW!")); } if (t > [104, 82, 66][J.dif]) { this.zonzo = 0; this.vai("ronda"); } }
    else if (e === "dorme" && t % 66 === 25 && a < 300) J.zzz(this.x + this.dir * 28, this.y - 24);
    if (e === "cansa" || e === "dorme") this.vx = aprox(this.vx, 0, .12); this.vy += .28; this.mover(J.mapa, null); if (e !== "sai") this.x = lim(this.x, this.A, this.B); if (livre && this.y > J.mapa.h * T) this.morto = true;
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x, y = this.y - c.y, q = e === "sai" || e === "salto" ? 5 : e === "ruge" ? (t < 8 ? 4 : 7) : e === "ronda" ? (Math.abs(this.vx) > .1 ? Math.floor(this.an * 1.6) & 3 : 4) : e === "rosna" ? (t & 2 ? 0 : 4) : e === "corre" ? [11, 1, 5, 3][Math.floor(this.an * 1.4) & 3] : e === "cansa" ? (this.pisca > 3 ? 8 : 9) : t < 26 ? 9 : 10;
    spr("panter", q, x, y + 2, this.dir < 0, this.pisca & 1 ? { tinta: "#ffffff" } : null); if (V.tinta) return; if (e === "rosna" && J.t & 4) txt("!", x + this.dir * 30, y - 62, "verm", 1, "c"); if (this.zonzo) spr("fx", 5, x + this.dir * 18, y - 52 + Math.sin(t * .2) * 2, (J.t >> 3) & 1, { esc: .55 });
    if (this.vd > 0 && this.vd < this.vidaMax && e !== "ruge") { const k = V.c; k.fillStyle = "#1c1008"; k.fillRect(Math.round(x - 17), Math.round(y - 58), 34, 4); k.fillStyle = "#ffb43c"; k.fillRect(Math.round(x - 16), Math.round(y - 57), Math.max(1, Math.round(32 * this.vd / this.vidaMax)), 2); }
  }
}

// ------------------------------------------------------------------ 1. o gliptodonte: um tatu do tamanho de um carro. Raio bate no casco e volta
class GliptoLm {
  constructor(x, y, o) { const p = passouLb(o.x1 * T); Object.assign(this, { x: p ? o.x1 * T : x, y, x1: o.x1 * T, est: p ? "pasta" : "espera", dir: 1, t: 0, an: 0, enc: 0, bri: 0, dx: 0, dy: 0, plataforma: true, pw: 24, pa: 42, mw: 30, alt: 42, largo: true, sempre: true }); }
  levar(t) { if (/gas|flash|rugido/.test(t)) return false; this.enc = 56; this.bri = 6; Som.fx("lataria", .2); jorra(this.x, this.y - 30, 8, 2, ACO_LM, { tam: 2, vida: 22 }); if (!GliptoLm.disse) { GliptoLm.disse = 1; J.aviso(P("O CASCO DELE É UMA ARMADURA. NEM DARDO ENTRA!", "ITS SHELL IS ARMOR. NOT EVEN DARTS GET IN!")); } return true; }
  passo() {
    this.t++; this.dx = 0; if (this.bri > 0) this.bri--; if (this.enc > 0) { this.enc--; return; } const j = J.jog, d = j.x - this.x, e = this.est;
    if (e === "espera" || e === "anda") {
      const em = j.plat === this, perto = em || d > -170 && d < 34; if (e === "espera" && Math.abs(d) < 190 && !this.oi) { this.oi = 1; Som.fx("glipto", .4); }
      if (perto && vivoLm()) { this.est = "anda"; this.x = Math.min(this.x1, this.x + 1.3); this.dx = this.x < this.x1 ? 1.3 : 0; this.an += .1; if (this.t % 22 === 0) Som.fx("passo", .06); } else this.est = "espera";
      if (this.x >= this.x1) { const c = J.ents.find(q => q instanceof TorreLm && q.est === "ativa"); this.est = c ? "vira" : "pasta"; this.t = 0; }
    } else if (e === "vira") { // dá as costas para o canhão e desce a clava da cauda
      if (this.t === 2) { this.dir = -1; Som.fx("glipto"); } if (this.t === 46) { Som.fx("lanca"); const c = J.ents.find(q => q instanceof TorreLm && q.est === "ativa"); if (c) c.quebra(); J.trem(8); Ctl.vibra(140); } if (this.t > 104) { this.est = "pasta"; this.dir = 1; this.t = 0; }
    }
  }
  desenhar(c) { const e = this.est, a = Math.floor(this.an * 1.6) & 3, q = this.enc > 0 ? (this.enc > 14 ? 5 : 6) : e === "vira" ? (this.t < 34 ? 8 : this.t < 46 ? 9 : 10) : e === "pasta" ? (this.t % 300 < 190 ? 7 : 4) : e === "anda" && this.dx ? a : 4; spr("glipto", q, this.x - c.x, this.y - c.y + 2 - (q === 7 && this.t % 40 < 20 ? 1 : 0), this.dir < 0, this.bri & 1 ? { tinta: "#fff8d8" } : null); }
}
class RaioLm { // tiro de raio: reto e na altura do peito
  constructor(x, y, vx) { Object.assign(this, { x, y, vx, vy: 0, t: 0, ric: 0, proj: true, sempre: true }); }
  passo() {
    this.t++; if (this.ric) this.vy += .05; this.x += this.vx; this.y += this.vy; if (this.t > 170 || J.mapa.cheio(this.x, this.y)) { this.morto = true; return; }
    if (!this.ric) { const g = J.ents.find(e => e instanceof GliptoLm && Math.abs(e.x - this.x) < 30 && this.y > e.y - 46 && this.y < e.y); if (g) { this.ric = 1; this.vx *= -.6; this.vy = -sorte(2, 3.4); g.bri = 5; Som.fx("lataria", .1); Som.fx("choque", .1); jorra(this.x, this.y, 7, 2.4, ["#ffffff", VERM_LB, "#ffc834"], { tam: 2, vida: 18 }); return; } if (acertou(this, 5, 5) && J.jog.ferir(8, this.x - this.vx * 3)) { this.morto = true; Som.fx("choque", .2); } }
  }
  desenhar(c) { if (V.tinta) return; const x = this.x - c.x, y = this.y - c.y, n = Math.hypot(this.vx, this.vy) || 1, a = this.vx / n, b = this.vy / n; linhaLb(x - a * 11, y - b * 11, x + a * 5, y + b * 5, 5, "#7c1420"); linhaLb(x - a * 10, y - b * 10, x + a * 5, y + b * 5, 3, VERM_LB); linhaLb(x - a * 5, y - b * 5, x + a * 4, y + b * 4, 1, "#fff0f0"); }
}
class TorreLm { // canhão de raio no chão: a luz pisca e lá vem
  constructor(x, y) { Object.assign(this, { x, y, est: passouLb(x) ? "quebrada" : "ativa", t: 0, hp: 9, pisca: 0, mw: 16, alt: 42, largo: true, sempre: true, tr: 0 }); this.inimigo = this.est === "ativa"; }
  get K() { return [150, 122, 104][J.dif]; }
  levar(t, f) { if (this.est !== "ativa" || /gas|flash|rugido/.test(t)) return false; this.hp -= f; this.pisca = 6; Som.fx("lataria", .1); jorra(this.x, this.y - 26, 5, 1.8, ACO_LM, { tam: 2, vida: 18 }); if (this.hp <= 0) this.quebra(); return true; }
  quebra() { if (this.est !== "ativa") return; this.est = "quebrada"; this.inimigo = false; this.t = 0; Som.fx("quebra"); Som.fx("estoura"); Som.fx("choque"); J.trem(10); jorra(this.x, this.y - 24, 34, 4, ACO_LM, { tam: 3, vida: 60 }); J.novo(new Item(this.x - 30, this.y - 40, 17, { cai: 1 })); Esp.soma(10); J.aviso(P("LÁ SE FOI O CANHÃO. OBRIGADO, TATUZÃO!", "THERE GOES THE CANNON. THANK YOU, BIG ARMADILLO!")); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, d = this.x - j.x; if (this.est !== "ativa") { if (this.t % 26 === 0 && Math.abs(d) < 260) J.fx(0, this.x + sorte(-8, 8), this.y - 28, { cor: escolha(["#3c4448", "#7c8488", "#ffc834"]), tam: 2, vy: -.7, g: 0, vida: 40 }); return; }
    if (d < 6 || d > 430 || Math.abs(j.y - this.y) > 130 || !vivoLm()) { this.tr = Math.min(this.tr, this.K - 60); return; } this.tr++; if (!this.disse && d < 340) { this.disse = 1; J.aviso(P("CANHÃO DE RAIO! ANDE ATRÁS DO GLIPTODONTE, OU EM CIMA DELE!", "LASER CANNON! WALK BEHIND THE GLYPTODONT, OR RIDE ON TOP!")); }
    if (this.tr === this.K - 30) Som.fx("alerta", .1); const n = this.tr - this.K; if (n >= 0 && n % 11 === 0) { J.novo(new RaioLm(this.x - 24, this.y - 27, -3.5)); Som.fx("choque", .14); this.coice = 5; } if (n >= [0, 11, 22][J.dif]) this.tr = 0;
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (this.est !== "ativa") { spr("obj_labor5", 6, x + 6, y + 9, false, { giro: .55 }); return; } if (this.coice > 0) this.coice--; const a = this.tr > this.K - 30 && this.tr < this.K; if (a && J.t & 4 && !V.tinta) { k.fillStyle = VERM_LB; for (let i = 30; i < 420; i += 12) k.fillRect(Math.round(x - i), Math.round(y - 27), 4, 1); } spr("obj_labor5", 6, x + (this.coice > 0 ? 3 : 0), y + 3, false, this.pisca & 1 ? { tinta: "#ffffff" } : null); if (a && !V.tinta) haloGp(x - 24, y - 27, 10 + (J.t & 3), VERM_LB); }
}

// ------------------------------------------------------------------ 2. Trigodon: parece rinoceronte, tem chifre na testa e só sabe correr reto
class PortaoLm extends Porta { // portão de aço: não abre com botão nenhum. Três pancadas grandes e ele cai
  constructor(x, y, o) { super(x, y, o); this.n = 0; this.tr = 0; this.largo = this.sempre = true; if (passouLb(x)) { this.n = 3; this.ab = this.abre = 1; this.pôr(VAZIO); } }
  bate() { if (this.n >= 3) return; this.n++; this.tr = 14; Som.fx("lataria"); Som.fx("pedra"); jorra(this.x - 6, this.y - 40, 18, 3.2, ACO_LM, { tam: 3, vida: 40 }); if (this.n >= 3) this.ligar(); }
  ligar() { this.n = 3; if (this.abre) return; this.abre = 1; this.ab = 1; this.t = 0; this.pôr(VAZIO); Som.fx("estrondo"); J.trem(12); Ctl.vibra(200); }
  passo() { if (this.tr > 0) this.tr--; this.t = (this.t || 0) + 1; const j = J.jog; if (this.n < 3 && !this.disse && Math.abs(j.x - this.x) < 30 && Math.abs(j.y - this.y) < 60) { this.disse = 1; Som.fx("nao"); J.aviso(this.dica || P("PORTÃO DE AÇO, SEM BOTÃO E SEM CHAVE. PRECISO DE ALGUÉM MUITO FORTE.", "STEEL GATE, NO BUTTON, NO KEY. I NEED SOMEBODY VERY STRONG.")); } }
  desenhar(c) {
    const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), k = V.c, s = this.tr > 0 ? (this.tr & 2 ? 2 : -2) : 0; if (!V.tinta) { k.fillStyle = "#1c2c30"; k.fillRect(x - 15, y - this.h, 30, this.h); k.fillStyle = "#34505a"; k.fillRect(x - 11, y - this.h + 4, 22, this.h - 4); k.fillStyle = "#4c7480"; k.fillRect(x - 15, y - this.h, 30, 3); }
    if (this.n < 3) spr("obj_labor5", this.n, x + s, y + 3); else spr("obj_labor5", 3, x + 26, y + 5);
  }
}
class TrigoLm extends Corpo {
  constructor(x, y, o) { super(x, y, 26, 44); const p = passouLb(o.gx * T); Object.assign(this, { casa: x, A: o.x0 * T, gx: o.gx * T, est: p ? "come" : "pasta", manso: p, dir: -1, t: 0, an: 0, acum: 0, pisca: 0, dorme: 0, inimigo: !p, largo: true, sempre: true, f0: 0 }); }
  get fora() { return this.manso || this.est === "tonto"; }
  get portao() { return J.ents.find(e => e instanceof PortaoLm && Math.abs(e.x - this.gx) < 20 && e.n < 3); }
  vai(e) { this.est = e; this.t = 0; }
  levar(t, f) {
    if (/gas|rugido/.test(t) || this.est === "dorme" || this.manso && J.ents.some(e => e instanceof Capan && !e.fora && Math.abs(e.x - this.x) < 130)) return false; /* dormindo, ou com capanga por perto, o dardo passa por ele */ this.pisca = 6; if (this.manso) { if (this.est !== "dorme") { this.vai("dorme"); Som.fx("dorme"); J.dormiram++; } return t !== "flash"; }
    if (t === "flash") { this.vai("tonto"); return true; } if (!TrigoLm.disse) { TrigoLm.disse = 1; J.aviso(P("DARDO FAZ CÓCEGAS NESSE COURO. USE A CORRIDA DELE CONTRA O PORTÃO!", "DARTS ONLY TICKLE THAT HIDE. USE ITS CHARGE AGAINST THE GATE!")); } if (this.est !== "tonto" && (this.acum += f) >= 5) { this.acum = 0; this.vai("tonto"); this.t = 60; } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est, t = this.t, perto = a < 250 && j.x > this.A - 20 && j.x < this.gx + 10 && vivoLm(); this.vx = e === "corre" ? this.vx : aprox(this.vx, 0, .24);
    if (e === "pasta") { if (t % 170 === 60 && a < 260) Som.fx("trigo2", .5); if (perto && a < 190) { this.vai("viu"); this.dir = Math.sign(dx) || 1; if (!this.oi) { this.oi = 1; J.aviso(P("GALHADA NA TESTA E COR DE SAPO?! O QUE FIZERAM COM ESSE TRIGODON?", "ANTLERS ON ITS FOREHEAD AND FROG COLORS?! WHAT DID THEY DO TO THIS TRIGODON?")); } } }
    else if (e === "viu") { if (t === 14) { Som.fx("trigo"); J.trem(5); } if (t > 58) this.vai("cava"); }
    else if (e === "cava") { // cava o chão olhando para a gente. No fim trava a direção: é a hora de sair
      const K = Math.round(54 / v); if (t < K - 14) this.dir = Math.sign(dx) || this.dir; if (t % 18 === 8) { Som.fx("areia", .2); jorra(this.x + this.dir * 24, this.y - 2, 6, 1.8, POEIRA_LM, { tam: 2, vida: 26 }); } if (t === K - 14) Som.fx("trigo2"); if (t > K) { if (!perto && a > 330) this.vai("pasta"); else { this.vai("corre"); this.vx = 0; this.f0 = this.x; if (!TrigoLm.disse2) { TrigoLm.disse2 = 1; J.aviso(P("ELE SÓ CORRE RETO. FIQUE PERTO DO PORTÃO E SAIA NA HORA!", "IT ONLY RUNS STRAIGHT. STAND NEAR THE GATE AND MOVE AT THE LAST SECOND!")); } } }
    } else if (e === "corre") {
      this.vx = aprox(this.vx, this.dir * 4.2 * v, .3); this.an += .2; if (t % 7 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2, { esc: .8 }); Som.fx("passo", .1); J.trem(2); } if (a < 34 + j.mw && j.y > this.y - 34 && j.y - j.alt < this.y) j.ferir(11, this.x, true);
      for (const q of J.ents) if (q !== this && q.inimigo && !q.fora && q.levar && !(q instanceof TorreLm) && Math.abs(q.x - this.x) < 40 && Math.abs(q.y - this.y) < 30) q.levar("choque", 4, this.dir); // capanga no caminho voa longe
      const g = this.portao; if (this.dir > 0 && g && this.x > g.x - 58) { this.x = g.x - 58; this.vx = 0; g.bate(); J.trem(12); Ctl.vibra(180); this.vai("bate"); if (g.n >= 3) { this.manso = true; this.inimigo = false; Esp.soma(20); J.aviso(P("O PORTÃO CAIU! TRIGODON 3 X 0 PORTÃO.", "THE GATE FELL! TRIGODON 3, GATE 0.")); J.novo(new Item(this.x - 60, this.y - 50, 7, { cai: 1 })); } else if (g.n === 1) J.aviso(P("AMASSOU! FAÇA ELE BATER DE NOVO.", "IT DENTED! MAKE IT HIT AGAIN.")); }
      else if ((j.x - this.x) * this.dir < -130 || this.dir < 0 && this.x < this.A + 30 || this.dir > 0 && this.x > this.gx - 60 && !g || t > 200 || this.parede) this.vai("freia");
    } else if (e === "bate") { if (t > 20) this.vai("tonto"); }
    else if (e === "tonto") { if (t % 40 === 1 && a < 260) Som.fx("trigo2", .3); if (t > [176, 146, 122][J.dif]) this.vai("sacode"); }
    else if (e === "sacode") { if (t === 4) Som.fx("trigo2"); if (t > 34) this.vai(this.manso ? "volta" : "cava"); }
    else if (e === "freia") { if (t % 5 === 0 && Math.abs(this.vx) > .6) J.fx(14, this.x + this.dir * 26, this.y - 2, { esc: .7 }); if (t > 34) this.vai("cava"); }
    else if (e === "volta") { const d = this.casa - this.x; if (Math.abs(d) > 6 && t < 700) { this.dir = Math.sign(d); this.vx = this.dir * 1; this.an += .07; } else { this.dir = 1; this.vai("come"); } }
    else if (e === "come") { if (t % 90 === 30 && a < 160) Som.fx("comer", .1); } else if (e === "dorme" && t % 60 === 25 && a < 300) J.zzz(this.x + this.dir * 34, this.y - 30);
    this.vy += .28; this.mover(J.mapa, null); this.x = lim(this.x, this.A, this.gx - 30);
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x, y = this.y - c.y, A8 = Math.floor(this.an * 1.8) % 8, q = e === "pasta" ? (t % 260 < 170 ? 18 : 8) : e === "come" ? 18 : e === "viu" ? (t < 14 ? 8 : 10) : e === "cava" ? (t % 18 < 10 ? 9 : 8) : e === "corre" ? A8 : e === "bate" ? 11 : e === "tonto" ? 16 : e === "sacode" ? (t % 12 < 6 ? 10 : 8) : e === "freia" ? 11 : e === "volta" ? 12 + (Math.floor(this.an * 1.6) & 3) : 19;
    spr("trigo", q, x + (e === "bate" ? (t & 2 ? 1 : -1) : 0), y + 3, this.dir < 0, this.pisca & 1 ? { tinta: "#ffffff" } : null); if (V.tinta) return; if (e === "tonto") spr("fx", 5, x + this.dir * 16, y - 60 + Math.sin(t * .2) * 2, (J.t >> 3) & 1, { esc: .6 }); if ((e === "cava" || e === "viu") && J.t & 4) txt("!", x + this.dir * 20, y - 82, "verm", 1, "c");
    const g = !this.manso && this.portao; if (g && J.t % 60 < 36 && /cava|corre|freia|tonto|sacode/.test(e)) setaC(g.x - c.x, y - 124, true);
  }
}

// ------------------------------------------------------------------ 3. a mastodonte presa e o filhote na jaula
class MastoLm {
  constructor(x, y, o) { const p = passouLb(o.gx * T); Object.assign(this, { x: p ? o.gx * T - 66 : x, y, px: o.px * T, gx: o.gx * T, est: p ? "come" : "presa", solta: p, dir: p ? 1 : -1, t: p ? 40 : 0, an: 0, pisca: 0, ata: 0, mw: 46, alt: 76, largo: true, sempre: true }); }
  get filho() { return J.ents.find(e => e instanceof MastofLm); }
  vai(e) { this.est = e; this.t = 0; }
  levar(t) { if (/gas|flash|rugido/.test(t) || J.ents.some(e => e instanceof Capan && !e.fora && Math.abs(e.x - this.x) < 110)) return false; /* com capanga por perto o dardo passa por ela e pega nele */ this.pisca = 6; if (!MastoLm.disse) { MastoLm.disse = 1; Som.fx("masto2"); J.aviso(P("NÃO É INIMIGA! ELA SÓ QUER O FILHOTE DE VOLTA.", "SHE IS NOT AN ENEMY! SHE JUST WANTS HER BABY BACK.")); } return t === "dardo"; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), e = this.est, t = this.t, v = vel_(), f = this.filho;
    if (e === "presa") { // puxa a corrente. Quando a gente chega perto ela se assusta: vento de tromba ou pisão
      if (t % 60 === 30 && a < 280) Som.fx("corrente", .14); if (t > 110 && a < 250 && Math.abs(j.y - this.y) < 100 && vivoLm()) { this.ata++; this.dir = Math.sign(dx) || -1; this.vai(this.ata % 2 ? "sopra" : "pisa"); if (!this.oi) { this.oi = 1; J.aviso(P("QUATRO PRESAS E DUAS PONTAS NA TROMBA! ELA ESTÁ NERVOSA. CADÊ O FILHOTE?", "FOUR TUSKS AND A TRUNK WITH TWO TIPS! SHE IS NERVOUS. WHERE IS HER BABY?")); } } }
    else if (e === "sopra") { if (t === 4) Som.fx("masto"); if (t > 30 && t < 104) { if (t % 26 === 5) Som.fx("ventania", .2); if (dx * this.dir > 0 && a < 260 && j.est === "livre" && j.y > this.y - 90) { const n = j.x + this.dir * 1.15; if (!J.mapa.cheio(n + this.dir * j.mw, j.y - 8)) j.x = n; } if (t % 3 === 0) J.fx(0, this.x + this.dir * sorte(70, 230), this.y - sorte(6, 70), { cor: escolha(["#ffffff", ...POEIRA_LM]), tam: 2, vx: this.dir * 4.4, vy: 0, g: 0, vida: 22 }); } if (t > 124) this.vai("presa"); }
    else if (e === "pisa") { const K = Math.round(46 / v); if (t === 3) Som.fx("masto2"); if (t === K) { J.trem(11); Ctl.vibra(140); Som.fx("passo"); Som.fx("pedra"); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 40, this.y, d, { dano: 8, v: 2.5 * v, vida: 88 })); if (a < 40 && j.y > this.y - 20) j.ferir(9, this.x, true); } if (t > K + 30) this.vai("presa"); }
    else if (e === "chama") { this.dir = f ? Math.sign(f.x - this.x) || -1 : -1; if (t === 2) Som.fx("masto"); if (f && f.est === "colo") this.vai("abraca"); }
    else if (e === "abraca") { if (t === 6) { Som.fx("masto2"); Som.fx("mastof"); } if (t % 16 === 0) J.fx(0, this.x + this.dir * sorte(40, 74), this.y - sorte(30, 60), { cor: escolha(["#ff6c8c", "#ffb4c4"]), tam: 3, vy: -.8, g: 0, vida: 44 }); if (t > 120) { this.dir = 1; this.vai("puxa"); } }
    else if (e === "puxa") { if (t === 10) Som.fx("corrente"); if (t === 44) { this.solta = true; Som.fx("lataria"); Som.fx("masto"); J.trem(8); jorra(this.px - 10, this.y - 12, 20, 3, ACO_LM, { tam: 2, vida: 44 }); if (f && f.est === "colo") f.vai("segue"); } if (t > 74) this.vai("anda"); }
    else if (e === "anda") { const X = this.gx - 78; if (this.x < X) { this.x += 1.7; this.an += .075; if (t % 24 === 0) { Som.fx("passo", .1); J.trem(2); } } else this.vai("empurra"); }
    else if (e === "empurra") { const g = J.ents.find(q => q instanceof PortaoLm && Math.abs(q.x - this.gx) < 20); this.x = this.gx - 78 + Math.max(0, Math.sin(t * .1)) * 8; if (g && g.n < 3 && t % 36 === 16) { g.bate(); J.trem(8); if (g.n >= 3) { for (let i = 0; i < 2; i++) J.novo(new Fujao(this.gx + 26 + i * 26, this.y, { k: i ? 4 : 1, dir: 1, d: i * 12, v: 3, fala: i ? null : P("CORRE QUE ELA É MÃE!", "RUN, SHE IS A MOTHER!") })); Esp.soma(20); J.novo(new Item(this.gx - 20, this.y - 60, 1, { cai: 1 })); J.aviso(P("ELA ABRIU O CAMINHO PARA A GENTE. MÃE É MÃE.", "SHE OPENED THE WAY FOR US. A MOTHER IS A MOTHER.")); } } if (!g || g.n >= 3 && t > 130) this.vai("feliz"); }
    else if (e === "feliz") { if (t === 6) Som.fx("masto"); if (t > 90) this.vai("come"); } else if (e === "come" && t % 420 === 200 && a < 200) Som.fx("masto2", 1);
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x, y = this.y - c.y, K = Math.round(46 / vel_()), k = V.c, X = this.px - c.x; let q; if (e === "presa") q = t % 120 < 60 ? 13 : 14; else if (e === "sopra") q = t < 30 ? 9 : 12; else if (e === "pisa") q = t < K ? 10 : 11; else if (e === "chama") q = 9; else if (e === "abraca") q = 16; else if (e === "puxa") q = t < 44 ? (t < 20 ? 13 : 14) : 8; else if (e === "anda") q = Math.floor(this.an * 1.6) % 8; else if (e === "empurra") q = 15; else if (e === "feliz") q = 9; else q = t % 420 < 250 ? 17 : t % 420 < 330 ? 8 : 18;
    spr("obj_labor5", 7, X, y + 3); if (!this.solta && !V.tinta) { const a = x - this.dir * 36, n = 16; for (let i = 0; i <= n; i++) { const u = i / n, px = X + (a - X) * u, py = y - 14 + Math.sin(u * 3.14) * 9; k.fillStyle = i & 1 ? "#c4d0d4" : "#3c4448"; k.fillRect(Math.round(px) - 1, Math.round(py), 4, 3); } }
    spr("masto", q, x, y + 3, this.dir < 0, this.pisca & 1 ? { tinta: "#ffffff" } : null); if (V.tinta) return; if (e === "pisa" && t < K && J.t & 4) txt("!", x + this.dir * 30, y - 104, "verm", 1, "c");
  }
}
class MastofLm { // o filhote: na jaula ele chora; solto, corre para a mãe e depois anda atrás dela
  constructor(x, y, o) { const p = passouLb(o.gx * T); Object.assign(this, { x: p ? o.gx * T - 170 : x, y, X: x, est: p ? "segue" : "preso", t: x % 50 | 0, an: 0, dir: 1, raio: 28, largo: true, sempre: true, h: 0, vy: 0 }); }
  get mae() { return J.ents.find(e => e instanceof MastoLm); }
  vai(e) { this.est = e; this.t = 0; }
  usar() { if (this.est !== "preso") return false; this.vai("corre"); Som.fx("jaula"); Som.fx("mastof"); Esp.soma(25); J.novo(new Item(this.X - 10, this.y - 46, 17, { cai: 1 })); const m = this.mae; if (m && !m.solta) m.vai("chama"); J.aviso(P("VAI, PEQUENO! CORRE PARA A SUA MÃE!", "GO, LITTLE ONE! RUN TO YOUR MOTHER!")); return true; }
  passo() {
    this.t++; const j = J.jog, d = j.x - this.X, m = this.mae, e = this.est; if (this.h > 0 || this.vy < 0) { this.vy += .2; this.h = Math.max(0, this.h - this.vy); if (!this.h) this.vy = 0; }
    if (e === "preso") { if (Math.abs(d) < 30 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.X, y: this.y - 66 }; if (this.t % 230 === 100 && Math.abs(d) < 260) Som.fx("mastof", .3); }
    else if (e === "corre") { if (!m) return this.vai("segue"); const q = m.x + m.dir * 62 - this.x; this.dir = Math.sign(q) || 1; if (Math.abs(q) > 5) { this.x += this.dir * Math.min(2.6, Math.abs(q)); this.an += .2; if (this.t % 9 === 0) Som.fx("passinho"); } else { this.dir = -m.dir; this.vai("colo"); } }
    else if (e === "segue") { const q = (m ? m.x - 100 : this.x) - this.x; if (Math.abs(q) > 14) { this.dir = Math.sign(q); this.x += this.dir * 1.9; this.an += .15; this.para = 0; } else { this.para = 1; if (this.t % 260 === 90) { this.vy = -2.6; this.h = .1; if (Math.abs(j.x - this.x) < 220) Som.fx("mastof", .4); } if (this.t % 260 === 10) this.dir = Math.sign(j.x - this.x) || 1; } }
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x, y = this.y - c.y, q = e === "preso" ? (t % 230 > 96 && t % 230 < 140 ? 5 : t % 230 > 180 ? 4 : 6) : e === "corre" ? Math.floor(this.an * 1.7) & 3 : e === "colo" ? 8 : this.h > 0 ? 7 : !this.para ? Math.floor(this.an * 1.7) & 3 : t % 260 > 200 ? 8 : t % 260 > 150 ? 10 : 4;
    spr("mastof", q, x, y - this.h + (e === "preso" ? -3 : 2), this.dir < 0); spr("obj_labor5", 4, this.X - c.x, y + 3, false, e === "preso" ? null : { alfa: .55 });
  }
}

// ------------------------------------------------------------------ antes do chefe: a noite cai no viveiro e uma sombra enorme passa atrás do vidro
class NoiteLb { // escurece só o fundo, de mansinho, e solta um relâmpago de vez em quando. Quem joga e os bichos ficam claros
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, longe: true, largo: true, sempre: true, t: 0, raio: 0, prox: 200 }); }
  passo() { this.t++; const j = J.jog; if (this.raio > 0) this.raio--; if (j.x < this.x0 || J.fimT) return; if (--this.prox <= 0) { this.prox = 380 + Math.random() * 520 | 0; this.raio = 20; this.som = 26; } if (this.som > 0 && --this.som === 0) Som.fx("trovao"); }
  desenhar(c) { if (V.tinta) return; const u = lim((c.x + V.W / 2 - this.x0) / (this.x1 - this.x0), 0, 1); if (u <= 0) return; const k = V.c; k.fillStyle = `rgba(5,8,26,${(.56 * u).toFixed(3)})`; k.fillRect(0, 0, V.W, V.H); if (this.raio > 14 || this.raio > 4 && this.raio < 9) { k.fillStyle = `rgba(214,228,255,${(.34 * u).toFixed(3)})`; k.fillRect(0, 0, V.W, V.H); } }
}
class VultoLb { // a sombra dele, uma vez só
  constructor(x, y) { Object.assign(this, { x, y, t: 0, foi: passouLb(x) ? 1 : 0, longe: true, largo: true, sempre: true }); }
  passo() { const j = J.jog; if (!this.foi && Math.abs(j.x - this.x) < 60) { this.foi = 1; this.t = 1; Som.fx("trovao"); } if (this.t && this.t < 200) { this.t++; if (this.t === 30) { Som.fx("arassa2"); J.trem(5); Ctl.vibra(120); } if (this.t === 96) J.aviso(P("O QUE FOI ISSO?!", "WHAT WAS THAT?!")); } }
  desenhar(c) { const t = this.t; if (V.tinta || !t || t > 104) return; const E = .7, x = this.x - c.x + 170 - t * 2.4, y = this.y - c.y - 10, k = V.c; if (t < 6 || t > 11 && t < 17) { k.fillStyle = "rgba(214,228,255,.5)"; k.fillRect(0, 0, V.W, V.H); } const q = Math.floor(t * .1) % 8; spr("arassa", q, x, y, true, { tinta: "#070a18", esc: E, alfa: t > 84 ? (104 - t) / 20 : 1 }); olhoLb(q, x, y, -1, 1, E); }
}

Object.assign(CRIAR, {
  gliptolm: e => new GliptoLm(e.X, e.Y, e), torrelm: e => new TorreLm(e.X, e.Y), portaolm: e => new PortaoLm(e.X, e.Y, e), trigolm: e => new TrigoLm(e.X, e.Y, e), mastolm: e => new MastoLm(e.X, e.Y, e), mastoflm: e => new MastofLm(e.X, e.Y, e), noitelb: e => new NoiteLb(e.X, e.Y, e), vultolb: e => new VultoLb(e.X, e.Y)
});
if (typeof module !== "undefined") module.exports = {};
