// Fase 13: o hidroavião das mercenárias. Cabine com turbulência, a piada do banho com o Gerrothorax, os homens-lagarto do porão e o Einiosaurus, que abre avião como quem abre lata
"use strict";
Object.assign(CAPA, { 26: { arma: 40, fim: 34, espera: 125, ve: 195 }, 27: { arma: 46, fim: 46, espera: 135, ve: 160 } }); MULHER[26] = MULHER[27] = 1;
Object.assign(PLAT_Q, { hidrav: 1, hidravb: 2 }); Object.assign(SOBRA, { hidrav: 2, hidravb: 2 });
const ESPUMA_H = ["#ffffff", "#e4f4ff", "#bce0f4", "#ffe4f0"], METAL_H = ["#c8d0dc", "#7c8898", "#f0f4f8", "#ff9c34"];
const jaFoiHv = (e, f) => jaPassou(e, f) || new Nada_(), espuma = (x, y, n, f) => jorra(x, y, n, f || 2, ESPUMA_H, { tam: 3, vida: 44, g: .05 });
const naTelaH = (e, d) => Math.abs(e.x - J.cam.x - V.W / 2) < V.W / 2 + (d || 60);

// ------------------------------------------------------------------ do lado de fora: o narcossubmarino encostado e o avião enorme
const aviaoHv = (X, y) => spr("hidravg", 0, X + 322, y + 40); // a porta de carga da cauda encosta em X
class ForaHv {
  constructor(x, y, o) { Object.assign(this, { x, y, X: o.porta * T, t: 0, longe: true, largo: true }); }
  passo() { this.t++; }
  desenhar(c) {
    if (c.x > this.X + 40) return; const k = V.c, y = this.y - c.y, X = Math.round(this.X - c.x); k.save(); k.beginPath(); k.rect(0, 0, Math.max(0, X), V.H); k.clip(); aviaoHv(X, y); k.restore(); if (!V.tinta) { k.fillStyle = "#1c2840"; k.fillRect(X - 5, y - 74, 6, 74); k.fillStyle = "#8c9cb4"; k.fillRect(X - 5, y - 74, 2, 74); }
    sprM("narcog", 0, this.x - c.x, y + 19 + Math.sin(this.t * .03) * .8, false);
  }
}
class FachHv { // o casco inteiro por fora; quando a turma entra, ele some e mostra a cabine
  constructor(x, y, o) { Object.assign(this, { x, y, X: o.porta * T, k: 1, naFrente: true, largo: true, sempre: true }); }
  passo() { this.k = aprox(this.k, J.jog.x < this.X - 6 ? 1 : 0, .05); }
  desenhar(c) {
    const X = Math.round(this.X - c.x); if (V.tinta || !(this.k > 0) || X >= V.W || c.x > this.X + 60) return; const y = this.y - c.y, C = J.cen, k = V.c, era = C.t; if (!this.tela || this.tela[0].width !== V.W) this.tela = novaTela(V.W, V.H); const q = this.tela[1]; q.clearRect(0, 0, V.W, V.H); V.c = q; q.save(); q.beginPath(); q.rect(Math.max(0, X), 0, V.W, V.H); q.clip(); C.t = "hidmar"; C.pa = 0; C.pb = 90 * T; C.fundo0(c, J.t); C.t = era; C.pa = C.pb = 0; aviaoHv(X, y);
    const m = J.mapa, A = m.aguas; m.aguas = [{ x0: this.X / T, x1: this.X / T + 60, y: this.y / T + 2, cor: A[0].cor }]; C.agua(c, J.t); m.aguas = A; q.restore(); V.c = k; k.save(); k.globalAlpha = this.k; k.drawImage(this.tela[0], 0, 0); k.restore();
  }
}
class TurbHv { // turbulência: a tela inclina, os carrinhos rolam e a gente escorrega. Agachado quase não sente
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, per: o.per || 620, dura: 150, t: o.fase || 240, k: 0, lado: 1, manual: o.manual, proj: true, sempre: true, largo: true }); J.inclHv = 0; if (o.manual) this.t = 0; }
  aciona(lado) { this.lado = lado; this.t = this.per - this.dura - 30; this.liga = 1; }
  passo() {
    const j = J.jog, n = this.per - this.dura; if (j.x < this.x0 || j.x > this.x1 || j.est === "morto") { if (this.k > 0 && (this.k = Math.max(0, this.k - .05)) === 0) J.inclHv = 0; if (this.t > n - 60) this.t = 0; return; }
    if (this.manual && !this.liga) return; this.t++; if (this.t >= this.per) { this.t = 0; this.liga = 0; } const q = this.t; if (q === n - 56 && !this.manual) { this.lado *= -1; Som.fx("ping"); Som.fx("ventania", .3); J.aviso(TurbHv.disse ? P("TURBULÊNCIA!", "TURBULENCE!") : P("TURBULÊNCIA! ABAIXE PARA NÃO ESCORREGAR.", "TURBULENCE! DUCK SO YOU DO NOT SLIDE.")); TurbHv.disse = 1; } if (q > n - 56 && q < n && q % 12 === 0) J.trem(2);
    this.k = q < n ? 0 : Math.max(0, Math.min(1, (q - n) / 24, (this.per - q) / 24)); J.inclHv = this.lado * this.k; if (!(this.k > 0)) return; if (q % 10 === 0) J.trem(2.4); if (q % 46 === 8) Som.fx("rangeg", .3); const f = this.lado * this.k * .8 * (j.agachado ? .15 : 1); if (j.chao && !/corda|sobe/.test(j.est) && !J.mapa.cheio(j.x + Math.sign(f) * (j.mw + 4), j.y - 20)) j.x += f;
  }
  desenhar() { if (V.tinta || !(this.k > 0) || !V.c.canvas) return; const k = V.c; k.save(); k.translate(V.W / 2, V.H / 2); k.rotate(this.lado * this.k * .032); k.scale(1 + this.k * .05, 1 + this.k * .05); k.drawImage(k.canvas, 0, 0, V.W, V.H, -V.W / 2, -V.H / 2, V.W, V.H); k.restore(); }
}
class CarrHv { // carrinho de lanche: dá para subir, mas com o avião inclinado ele atropela
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, r: ((o && o.r) || 5) * T, v: 0, pw: 26, pa: 37, dx: 0, dy: 0, plataforma: true, largo: true }); }
  passo() {
    const x = this.x, j = J.jog; this.v = aprox(this.v, (J.inclHv || 0) * 2.8, .07); this.x += this.v; if (Math.abs(this.x - this.x0) > this.r) { this.x = this.x0 + Math.sign(this.x - this.x0) * this.r; if (Math.abs(this.v) > 1) { Som.fx("lataria", .3); jorra(this.x, this.y - 40, 6, 2, ["#ffd04c", "#ff7c34", "#f4e8d0"], { tam: 2, vida: 30 }); } this.v *= -.3; } this.dx = this.x - x; if (Math.abs(this.v) > .8 && J.t % 16 === 0) Som.fx("trilho", .12);
    if (Math.abs(this.v) > 1.2) { if (j.plat !== this && Math.abs(j.x - this.x) < 24 + j.mw && j.y > this.y - 28 && j.y - j.alt < this.y) j.ferir(5, this.x, true); if (J.t % 4 === 0) J.golpe(this.x + Math.sign(this.v) * 16, this.y, 14, 34, "chute", 1.2, Math.sign(this.v)); }
  }
  desenhar(c) { spr("coisv", 8, this.x - c.x, this.y - c.y + 2); }
}

// ------------------------------------------------------------------ a tripulação: bandeja que volta e gancho que puxa
class AeroHv extends Capan { constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 26 })); } solta() { Som.fx("lanca", .6); this.alt_ = !this.alt_; J.novo(new BandejaHv(this.x + this.dir * 20, this.y - (this.alt_ ? 38 : 18), this.dir)); if (!AeroHv.disse) { AeroHv.disse = 1; J.aviso(P("A BANDEJA VAI E VOLTA! CUIDADO COM AS COSTAS.", "THE TRAY COMES BACK! WATCH BEHIND YOU.")); } } }
class BandejaHv {
  constructor(x, y, d) { Object.assign(this, { x, y, x0: x, d, v: 4.4 * Math.sqrt(vel_()), t: 0, proj: true }); }
  passo() { this.t++; this.v -= .085; this.x += this.d * this.v; if (this.t % 14 === 0) Som.fx("asa", .08); const bate = J.mapa.cheio(this.x + Math.sign(this.v) * this.d * 14, this.y); if (acertou(this, 13, 5) && J.jog.ferir(7, this.x) || bate || this.v < 0 && (this.x - this.x0) * this.d < 4 || this.t > 150) { this.morto = true; if (bate || this.v > 0) { Som.fx("lataria", .3); J.fx(2, this.x, this.y, { vida: 6 }); } } }
  desenhar(c) { sprM("coisvp", 0, this.x - c.x, this.y - c.y, false, { giro: Math.sin(this.t * .7) * .3 }); }
}
class MecaHv extends Capan { constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 27 })); } solta() { Som.fx("corrente", .5); J.novo(new GanchoHv(this)); if (!MecaHv.disse) { MecaHv.disse = 1; J.aviso(P("O GANCHO DELA PUXA! ABAIXE OU PULE.", "HER HOOK PULLS YOU IN! DUCK OR JUMP.")); } } }
class GanchoHv {
  constructor(g) { Object.assign(this, { g, d: g.dir, x: g.x + g.dir * 24, y: g.y - 33, t: 0, puxa: 0, proj: true }); }
  passo() {
    const g = this.g, j = J.jog, t = ++this.t; if (g.fora || g.morto) { this.morto = true; return; } if (this.puxa > 0) { this.puxa--; const s = Math.sign(g.x - j.x); if (Math.abs(g.x - j.x) > 40 && !J.mapa.cheio(j.x + s * (j.mw + 4), j.y - 20)) j.x += s * 3; this.x = j.x; if (!this.puxa || j.est === "morto") this.morto = true; return; }
    this.x += this.d * (t < 28 ? 5.2 : -5.4) * Math.sqrt(vel_()); if (acertou(this, 9, 7) && j.ferir(5, this.x)) { this.puxa = 15; Som.fx("corda"); return; } if (t < 28 && J.mapa.cheio(this.x + this.d * 8, this.y)) { this.t = 28; Som.fx("clique", .4); } if (t > 28 && (this.x - g.x) * this.d < 22 || t > 90) this.morto = true;
  }
  desenhar(c) { const g = this.g, k = V.c, x0 = g.x + this.d * 22 - c.x, y0 = g.y - 34 - c.y, x = this.x - c.x, y = this.y - c.y, n = Math.max(2, Math.round(Math.abs(x - x0) / 4)); if (!V.tinta) for (let i = 0; i < n; i++) { k.fillStyle = i & 1 ? "#d8b878" : "#8c6838"; k.fillRect(Math.round(x0 + (x - x0) * i / n), Math.round(y0 + (y - y0) * i / n + Math.sin(i / n * 3.14) * 5), 4, 2); } sprM("coisvp", 6, x, y, this.d < 0); }
}

// ------------------------------------------------------------------ Pegomastax: o ladrão da cozinha
class PegomHv extends Bicho {
  constructor(x, y, o) { super(x, y, 14, 38, [1.4, 2, 2.6][J.dif]); Object.assign(this, { est: "come", dir: (o && o.dir) || -1, q: o && o.q, bravo: o && o.bravo, largo: true }); }
  levar(t, f, d) { const ok = super.levar(t, f, d); if (ok && this.q != null && this.dorme > 0) { J.novo(new Item(this.x, this.y - 24, this.q, { cai: 1 })); this.q = null; } if (ok && !this.fora && this.est === "come") espera_(this, "eriça"); return ok; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "come") { this.vx = 0; this.grav(); if (this.t % 40 === 0 && a < 220) Som.fx("inseto", .1); if (this.ve(100, 50)) { espera_(this, this.bravo ? "eriça" : "foge"); Som.fx("pegom"); if (!this.bravo) { this.dir = -Math.sign(dx) || 1; if (!PegomHv.disse) { PegomHv.disse = 1; J.aviso(P("PEGOMASTAX! O LADRÃO DA COZINHA. ACERTE ELE, QUE ELE DEVOLVE.", "PEGOMASTAX! THE KITCHEN THIEF. HIT IT AND IT GIVES THE LOOT BACK.")); } } } return; }
    if (e === "foge") { this.vx = this.dir * 2.5; this.grav(); this.an += .24; if (this.parede || this.beira(this.dir)) { this.dir *= -1; if (a < 160) espera_(this, "eriça"); } if (this.t > 150) espera_(this, this.t % 2 ? "eriça" : "come"); return; }
    if (e === "eriça") { this.encara(dx, 6); this.vx = 0; this.grav(); if (this.t === 2) Som.fx("pegom", .6); if (this.t > 34 / v) { espera_(this, "salta"); this.vy = -3.6; this.vx = lim(dx / 26, -3.4, 3.4); this.chao = false; this.y -= 2; this.pegou = 0; } return; }
    if (e === "salta") { this.grav(); if (!this.pegou && this.toca(14, 36) && j.ferir(6, this.x)) this.pegou = 1; if (this.chao && this.t > 6) { espera_(this, "foge"); this.dir = -Math.sign(dx) || 1; } }
  }
  desenhar(c) { const e = this.est, q = this.dorme > 0 ? 10 : this.fora ? 9 : e === "come" ? (this.t % 60 < 44 ? 7 : 11) : e === "eriça" ? 5 : e === "salta" ? 6 : this.q != null && Math.floor(this.an * 2) & 1 ? 8 : Math.floor(this.an * 2) & 3; this.ponto("pegom", q, c); }
}

// ------------------------------------------------------------------ o banheiro: vapor, sabão, patinho e muita correria
class SabaoHv { // sabonete: escorrega a gente e escorrega bicho também
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, desl: 0, rec: 0, d: 1, vida: o && o.vida, largo: true }); }
  passo() {
    this.t++; if (this.vida && this.t > this.vida) { this.morto = true; return; } const j = J.jog; if (this.desl > 0) { this.desl--; if (j.est !== "morto" && !J.mapa.cheio(j.x + this.d * (j.mw + 4), j.y - 20)) j.x += this.d * 2.2 * Math.min(1, this.desl / 8); if (this.desl % 3 === 0) espuma(j.x, j.y - 3, 2, 1.2); } if (this.rec > 0) this.rec--;
    else if (j.chao && !j.plat && Math.abs(j.x - this.x) < 9 && Math.abs(j.y - this.y) < 8 && Math.abs(j.vx) > .6) { this.d = Math.sign(j.vx); this.desl = 26; this.rec = 120; Som.fx("gosma", .5); espuma(this.x, this.y - 4, 8, 2); if (!SabaoHv.disse) { SabaoHv.disse = 1; J.aviso(P("SABÃO NO CHÃO! ESCORREGA VOCÊ E ESCORREGA ELES.", "SOAP ON THE FLOOR! YOU SLIP, AND SO DO THEY.")); } }
    if (this.t % 4 === 0) for (const e of J.ents) if (e.inimigo && e instanceof Bicho && !e.chefe && !e.fora && e.chao && !e.escondido && Math.abs(e.x - this.x) < 12 && Math.abs(e.y - this.y) < 10 && Math.abs(e.vx || 0) > .7 && !(e.sabao > J.t)) { e.sabao = J.t + 260; e.tonto = 100; e.vy = -3; e.chao = false; e.y -= 2; Som.fx("mola", .3); espuma(e.x, e.y - 6, 10, 2.4); }
  }
  desenhar(c) { if (this.vida && this.vida - this.t < 50 && this.t & 2) return; spr("coisv", 1, this.x - c.x, this.y - c.y + 2); if (!V.tinta && this.t % 50 < 6) { V.c.fillStyle = "#fff"; V.c.fillRect(Math.round(this.x - c.x) + 5, Math.round(this.y - c.y) - 11, 2, 2); } }
}
class ToalhaHv { // enrolada do pescoço ao tornozelo, de touca e escova: quer distância dos bichos
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || 1, fala: o.fala, v: o.v || 2.1, t: 0, an: 0, est: "corre", briga: o.briga, vy: 0, largo: true, sempre: true }); }
  vai(e) { this.est = e; this.t = 0; }
  passo() {
    this.t++; const m = J.mapa, e = this.est, j = J.jog; if (e === "corre") { this.an += .2; this.x += this.dir * this.v; const p = m.piso(lim(this.x, 3, m.w * T - 4), this.y - 14, this.y + 18, true, true); if (p == null || m.cheio(this.x + this.dir * 10, this.y - 20)) { this.x -= this.dir * this.v; this.dir *= -1; this.volt = (this.volt || 0) + 1; } else this.y = p; if (this.t % 10 === 0 && naTelaH(this)) Som.fx("passinho", .4); for (const s of J.ents) if (s instanceof SabaoHv && !this.caiu && Math.abs(s.x - this.x) < 9 && Math.abs(s.y - this.y) < 10) { this.caiu = 1; this.vai("cai"); this.vy = -3.4; Som.fx("gritom", .4); espuma(this.x, this.y - 6, 14, 2.6); break; } if (!naTelaH(this, 130) && this.t > 60 || this.volt > 2) this.morto = true; return; }
    if (e === "cai") { this.vy += .26; this.y += this.vy; this.x += this.dir * 1.4; const p = m.piso(this.x, this.y - 10, this.y + 8, true, true); if (p != null && this.vy > 0) { this.y = p; this.vai("sentada"); Som.fx("bolha"); Som.fx("caixa", .3); espuma(this.x, this.y - 8, 18, 2.6); this.fala = escolha([P("MEU BANHO!", "MY BATH!"), P("QUEM DEIXOU SABÃO AQUI?", "WHO LEFT SOAP HERE?"), P("EU SÓ QUERIA LAVAR O CABELO!", "I JUST WANTED TO WASH MY HAIR!")]); } return; }
    if (e === "sentada") { if (this.t % 24 === 0) J.novo(new BolhinhaH(this.x + sorte(-10, 10), this.y - 34)); if (this.t > 150) { this.vai("corre"); this.v = 2.6; } return; }
    if (e === "briga") { this.dir = Math.sign(j.x - this.x) || 1; if (this.t === 40 && Math.abs(j.x - this.x) < 230) { Som.fx("lanca", .4); J.novo(new PatoHv(this.x + this.dir * 14, this.y - 40, this.dir * lim(Math.abs(j.x - this.x) / 42, 1.6, 3.6), -3)); } if (this.t > 96) { this.vai("corre"); this.dir *= -1; this.v = 2.5; } }
  }
  desenhar(c) { const e = this.est, x = this.x - c.x, y = this.y - c.y + 2; if (x < -50 || x > V.W + 50) return; const q = e === "corre" ? Math.floor(this.an) & 3 : e === "cai" ? 6 : e === "sentada" ? 7 : this.t < 40 ? 4 : 5; spr("toalha", q, x, y - (e === "corre" ? Math.abs(Math.sin(this.an * 1.6)) * 2 : 0), this.dir < 0); if (this.fala && this.t < 100 && !V.tinta) balao(x, y - 60, this.fala); }
}
class BolhinhaH { constructor(x, y) { Object.assign(this, { x, y, t: 0 }); } passo() { this.t++; this.y -= .5; this.x += Math.sin(this.t * .1) * .5; if (this.t > 80) this.morto = true; } desenhar(c) { sprM("coisvp", 3, this.x - c.x, this.y - c.y, false, { esc: .5 + (this.t % 7) * .02, alfa: .8 }); } }
class PatoHv { // patinho de borracha: quica fazendo quém
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, q: 0, proj: true }); }
  passo() { this.t++; this.vy += .2; this.x += this.vx; this.y += this.vy; if (acertou(this, 8, 14) && !this.deu && J.jog.ferir(3, this.x)) { this.deu = 1; this.vx *= -.6; Som.fx("mola", .4); } const p = J.mapa.piso(this.x, this.y - Math.max(4, this.vy) - 2, this.y + 9, true, true); if (p != null && this.vy > 0) { this.y = p - 8; this.vy = -3.2 + this.q * .6; this.vx *= .85; Som.fx("mola", .3); if (++this.q > 4) this.morto = true; } if (J.mapa.cheio(this.x + Math.sign(this.vx) * 8, this.y)) this.vx *= -1; if (this.t > 260) this.morto = true; }
  desenhar(c) { sprM("coisvp", 2, this.x - c.x, this.y - c.y, this.vx < 0, { giro: this.t * .08 * Math.sign(this.vx) }); }
}
class BoxHv { // a cabine do chuveiro: alguém canta lá dentro
  constructor(x, y, o) { Object.assign(this, { x, y, o: o || {}, est: 0, t: x % 80 | 0, tr: 0, longe: true, largo: true }); if (J.jog && J.jog.x > x + 60) this.est = 2; }
  passo() {
    this.t++; const j = J.jog, dx = j.x - this.x; if (this.t % 9 === 0 && naTelaH(this)) J.fx(0, this.x + sorte(-16, 16), this.y - 84, { cor: "#ffffff", tam: 4, vx: sorte(-.2, .2), vy: -.5, g: -.005, vida: 50 }); if (this.tr > 0) this.tr--;
    if (this.est === 0) { if (this.t % 130 === 0 && Math.abs(dx) < 240) this.canta = 90; if (this.canta > 0) this.canta--; if (Math.abs(dx) < 74 && Math.abs(j.y - this.y) < 60) { this.est = 1; this.t = 0; this.tr = 34; Som.fx("batevidro", .4); if (this.o.bicho === "comp") for (const d of [0, 1]) J.novo(new CompyR(this.x - 6 + d * 12, this.y - 2, {})); } return; }
    if (this.est === 1 && this.t === 34) { this.est = 2; Som.fx("gritom", .5); Som.fx("splash", .4); espuma(this.x, this.y - 20, 20, 2.8); const e = J.novo(new ToalhaHv(this.x, this.y, { dir: -Math.sign(dx) || 1, briga: this.o.briga, fala: this.o.fala || P("TEM BICHO NO CHUVEIRO!", "THERE IS A BEAST IN THE SHOWER!") })); if (this.o.briga) e.vai("briga"); }
  }
  desenhar(c) { const x = this.x - c.x + (this.tr ? (J.t & 2 ? 1 : -1) : 0), y = this.y - c.y + 3; if (x < -60 || x > V.W + 60) return; spr("obj_hidrav", 4, x, y); if (V.tinta) return; if (this.canta > 0) txt(P("LÁ LÁ LÁÁÁ", "LA LA LAAA"), x, y - 104 - (90 - this.canta) * .1, "azul", 1, "c"); if (this.est === 1) txt(P("OCUPADO!", "OCCUPIED!"), x, y - 104, "verm", 1, "c"); }
}
class BolhaHv { // bolha de sabão gigante: aguenta a gente por um tempinho e sobe
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, Y1: y - (o.sobe || 6) * T, est: 0, t: 0, pw: 20, pa: 0, dx: 0, dy: 0, plataforma: true, troca: true, largo: true }); }
  passo() {
    const y = this.y, em = J.jog.plat === this; this.t++; if (this.est === 0) { this.y = this.y0 + Math.sin(this.t * .05) * 3; if (em) { this.est = 1; this.t = 0; Som.fx("bolha"); } } else if (this.est === 1) { this.y = Math.max(this.Y1, this.y - 1.1); if (this.y <= this.Y1 && ++this.fim > 70 || !em && this.t > 200) this.pof(); } else if (this.t > 80) { this.est = 0; this.t = 0; this.y = this.y0; this.atravessa = false; this.dy = 0; return; } this.dy = this.est === 2 ? 0 : this.y - y;
    if (this.est !== 1) this.fim = 0;
  }
  pof() { this.est = 2; this.t = 0; this.atravessa = true; Som.fx("popopo", .4); espuma(this.x, this.y + 24, 20, 3); }
  desenhar(c) { if (this.est === 2) return; const tr = this.fim > 40 ? (J.t & 2 ? 1 : -1) : 0; sprM("bolhag", 3, this.x - c.x + tr, this.y - c.y + 25, false, { alfa: .85 }); }
}
class EspumaHv { // bolo de espuma cuspido: respinga e deixa sabão no chão
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true }); }
  passo() { this.t++; this.vy += .15; this.x += this.vx; this.y += this.vy; if (this.t % 3 === 0) J.fx(0, this.x, this.y, { cor: "#fff", tam: 3, vy: -.2, g: 0, vida: 16 }); const p = J.mapa.piso(this.x, this.y - Math.max(4, this.vy) - 2, this.y + 6, true, true), h = acertou(this, 8, 12) && J.jog.ferir(5, this.x); if (h || p != null && this.vy > 0 || J.mapa.cheio(this.x, this.y) || this.t > 160) { this.morto = true; Som.fx("gosma", .3); espuma(this.x, this.y, 12, 2.2); if (p != null && !h && J.ents.filter(e => e instanceof SabaoHv && e.vida).length < 3) J.novo(new SabaoHv(this.x, p, { vida: 300 })); } }
  desenhar(c) { sprM("coisvp", 3, this.x - c.x, this.y - c.y, false, { esc: .9 + Math.sin(this.t * .4) * .1 }); if (!V.tinta) { V.c.fillStyle = "#fff"; V.c.fillRect(Math.round(this.x - c.x) - 3, Math.round(this.y - c.y) - 3, 6, 6); } }
}
class GerroHv extends Bicho { // a salamandra do banheiro: mora no ralo, na banheira e onde mais couber
  constructor(x, y, o) { super(x, y, 24, 24, [1.8, 2.6, 3.4][J.dif]); Object.assign(this, { est: "ralo", dir: -1, h: (o && o.h) || 0, largo: true, invulneravel: true }); this.yr = y; this.y = y - this.h; }
  partes() { return this.est === "ralo" ? [] : [[this.x + this.dir * 14, this.y, 28, 28]]; }
  passo() {
    const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(); if (this.est === "ralo") { this.t++; this.vx = 0; if (this.t % 34 === 0 && naTelaH(this)) J.novo(new BolhinhaH(this.x + sorte(-8, 8), this.y - 12)); if (a < 96 && Math.abs(j.y - this.y) < 60 && this.t > 20) { this.invulneravel = false; espera_(this, "pula"); this.dir = Math.sign(dx) || 1; this.vy = -4.2; this.vx = lim(dx / 34, -2.8, 2.8); this.chao = false; this.y -= 3; Som.fx("gerro"); Som.fx("splash"); espuma(this.x, this.y - 10, 20, 3); if (!GerroHv.disse) { GerroHv.disse = 1; J.aviso(P("GERROTHORAX! A BOCA DELE ABRE IGUAL A TAMPA DE PRIVADA.", "GERROTHORAX! ITS MOUTH OPENS LIKE A TOILET LID.")); } } return; }
    if (this.base()) return; const e = this.est; if (e === "pula") { this.grav(); if (!this.pegou && this.toca(26, 34) && j.ferir(8, this.x)) this.pegou = 1; if (this.chao && this.t > 6) { this.pegou = 0; espera_(this, "ronda"); espuma(this.x, this.y - 4, 8, 2); } return; }
    if (e === "arma") { this.vx = 0; this.encara(dx, 8); this.grav(); if (this.t > 30 / v) { if (a > 92 && this.vez) { Som.fx("gosma"); J.novo(new EspumaHv(this.x + this.dir * 44, this.y - 18, lim(dx / 46, -3.6, 3.6), -3)); espera_(this, "ronda"); } else { espera_(this, "pula"); this.vy = -3.7; this.vx = lim(dx / 28, -3.2, 3.2); this.chao = false; this.y -= 2; Som.fx("gerro", .5); } this.vez = !this.vez; } return; }
    if (this.ve(200, 60)) { this.encara(dx, 14); this.vx = this.beira(this.dir) || a < 40 ? 0 : this.dir * .8 * v; this.grav(); this.an += .1; if (this.t > 70 / v && !J.calmos) espera_(this, "arma"); } else this.ronda(.6);
  }
  desenhar(c) { const e = this.est; if (e === "ralo") { const k = V.c, y = this.y - c.y, s = Math.round(Math.sin(this.t * .04) * 3) + 8; k.save(); k.beginPath(); k.rect(0, 0, V.W, y + 1); k.clip(); spr("gerro", 8, this.x - c.x, y + s, J.jog.x < this.x); k.restore(); return; } this.ponto("gerro", this.dorme > 0 ? 10 : this.fora ? 9 : e === "pula" ? 6 : e === "arma" ? (this.vez && Math.abs(J.jog.x - this.x) > 92 ? 11 : 5) : Math.abs(this.vx) > .1 ? Math.floor(this.an * 1.4) & 3 : 4, c); }
}

// ------------------------------------------------------------------ o dono do banheiro: Gerrothorax de três metros
Object.assign(FERA, {
  gerrog: { mw: 40, alt: 46, res: 1e9, v: 1.4, cor: 4.3, dano: 11, cab: [56, 40], corpo: 92, vida: [42, 68, 74], couro: .8, voz: "gerro", voz2: "gerro2", nome: P("GERROTHORAX, O DONO DO BANHEIRO", "GERROTHORAX, KING OF THE BATHROOM"), q: CHQ },
  einio: { mw: 36, alt: 92, res: 1e9, v: 1.35, cor: 3.7, dano: 13, cab: [74, 70], corpo: 90, vida: [92, 138, 128], couro: .55, voz: "einio", voz2: "einio2", nome: P("EINIOSAURUS", "EINIOSAURUS"), q: CHQ }
});
const GERRO_Q = [0, 1, 2, 3, 0, 1, 2, 3, 4, 5, 4, 6, 4, 5, 11, 7, 5, 9, 10, 10, 8, 7, 11]; // a folha dele tem doze quadros: aqui viram a ordem dos chefões
class GerraoHv extends Chefao {
  constructor(x, y, o) { super(x, y, "gerrog", { fim: b => b.dormiuH() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], y0: y, R: o.ralos.map(q => q * T), calma: 44, semCauda: 1, margem: 84, largo: true, sempre: true, lascas: ESPUMA_H, seq: -1, avisoCorre: P("ELE VAI DESLIZAR NO SABÃO! PULE!", "HE IS GOING TO SLIDE ON THE SOAP! JUMP!") }); }
  get fora() { return this.vd <= 0; }
  quadro() { return GERRO_Q[super.quadro()]; }
  partes() { return /ralo/.test(this.est) ? [] : [[this.x, this.y, 60, 44], [this.x + this.dir * 62, this.y, 30, 54]]; }
  levar(t, f, d) { if (/espera|ralo/.test(this.est)) return false; return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && this.est !== "espera") muniCai(this); super.passo(); }
  e_espera(dx, a, v, j) { if (j.x < this.A[0] + 130 || j.x > this.A[1] || !j.chao || j.est === "morto" || Math.abs(j.y - this.y0) > 90) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && e.x > this.A[0] - 260 && e.x < this.A[1] + 60) e.morto = true; this.escondido = false; this.x = this.A[1] + this.f.corpo + 30; this.dir = -1; espera_(this, "entra"); Som.fx("gerro"); }
  aoEntrar() { espuma(this.x, this.y - 20, 30, 3.4); J.aviso(P("O DONO DO BANHEIRO! TRÊS METROS DE SALAMANDRA E MUITA ESPUMA.", "THE KING OF THE BATHROOM! TEN FEET OF SALAMANDER AND A LOT OF FOAM.")); }
  escolhe(a) { return [["cisca", "cospe", "ralo"], ["ralo", "cisca", "cospe", "bote"], ["cisca", "ralo", "cisca", "cospe", "ralo"]][this.furia][this.seq % [3, 4, 5][this.furia]]; }
  aoRugir() { if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item((J.trava[0] + J.trava[1]) / 2, J.cam.y + 10, 0, { cai: 1 })); } }
  e_ralo(dx, a, v, j) { const t = this.t; this.vx = 0; if (t === 1) { this.k = 0; Som.fx("gosma"); espuma(this.x, this.y - 8, 16, 2.6); } if (t < 30) { this.k = t / 30; return; } if (t === 30) { this.k = 1; this.x = this.R.slice().sort((p, q) => Math.abs(p - j.x) - Math.abs(q - j.x))[0]; if (!this.disR) { this.disR = 1; J.aviso(P("ELE SUMIU NO RALO! SAIA DE CIMA DAS BOLHAS.", "HE WENT DOWN THE DRAIN! GET OFF THE BUBBLES.")); } } if (t < 84 / v) { if (t % 5 === 0) J.novo(new BolhinhaH(this.x + sorte(-26, 26), this.y - 4)); if (t % 14 === 0) { Som.fx("bolha", .4); J.trem(1.5); } return; } this.k = 0; this.dir = Math.sign(dx) || 1; this.vy = -4.4; this.vx = lim(dx / 60, -1.4, 1.4); this.y = this.y0 - 3; this.chao = false; J.trem(8); Som.fx("splash"); Som.fx("gerro"); espuma(this.x, this.y - 10, 34, 4); if (a < 50 && j.y > this.y - 60) j.ferir(11, this.x, true); espera_(this, "pousa"); }
  e_pousa(dx, a, v, j) { this.grav(); if (this.toca(48, 40)) j.ferir(this.f.dano, this.x, true); if (this.chao && this.t > 8) { J.trem(5); espera_(this, "cansa"); } } q_pousa() { return 11; }
  e_bote(dx, a, v, j) { const t = this.t, K = Math.round(34 / v); if (t < K) { this.vx = 0; this.encara(dx, 6); this.grav(); return; } if (t === K) { this.vy = -4.2; this.vx = lim(dx / 32, -4, 4); this.chao = false; this.y -= 2; Som.fx("gerro", .6); } this.grav(); if (this.toca(48, 40) && j.ferir(this.f.dano, this.x, true)) this.vx *= .3; if (this.chao && t > K + 5) { J.trem(6); espuma(this.x, this.y - 4, 12, 2.4); espera_(this, "cansa"); } } q_bote() { return this.t < 34 ? 13 : 11; }
  e_cospe(dx, a, v, j) { const K = Math.round(30 / v), n = 2 + this.furia, t = this.t - K; this.vx = 0; this.encara(dx, 8); this.grav(); if (t >= 0 && t % 20 === 0 && t / 20 < n) { Som.fx("gosma"); J.novo(new EspumaHv(this.x + this.dir * 88, this.y - 34, lim((dx - this.dir * 60) / 46 + (t / 20 - (n - 1) / 2) * .9, -4.4, 4.4), -3.6)); } if (t > n * 20 + 16) espera_(this, "cansa"); } q_cospe() { return this.t < 26 ? 10 : 14; }
  e_corre(dx, a, v, j) { this.vx = this.dir * this.f.cor * v; this.grav(); if (this.t % 3 === 0) espuma(this.x - this.dir * 60, this.y - 3, 2, 1.6); if (Math.abs(dx - this.dir * 20) < 62 + j.mw && j.y > this.y - 24) j.ferir(this.f.dano, this.x, true); const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L) { espera_(this, "tonta"); this.t = [0, 26, 46][J.dif]; this.vx = -this.dir * 1.6; J.trem(10); Som.fx("quebra"); Som.fx("gerro2"); espuma(this.x + this.dir * 80, this.y - 24, 30, 3.6); if (!this.disT) { this.disT = 1; J.aviso(P("BATEU NA PAREDE E VIROU DE BARRIGA! ATIRE!", "HE HIT THE WALL AND FLIPPED OVER! SHOOT!")); } } } q_corre() { return 15; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [66, 52, 44][J.dif]) espera_(this, "anda"); } q_cansa() { return this.dor > 0 ? 16 : 12; } q_cisca() { return this.t >> 3 & 1 ? 10 : 8; }
  desenhar(c) { if (this.est === "ralo") { if (this.k >= 1) { if (this.t & 4 && !V.tinta) txt("!", this.x - c.x, this.y - c.y - 40, "verm", 1, "c"); const k = V.c, y = this.y - c.y; k.save(); k.beginPath(); k.rect(0, 0, V.W, y + 1); k.clip(); spr("gerrog", 8, this.x - c.x, y + 44 - Math.min(1, (this.t - 30) / 50) * 16, this.dir < 0); k.restore(); return; } const k = V.c, y = this.y - c.y; k.save(); k.beginPath(); k.rect(0, 0, V.W, y + 1); k.clip(); spr("gerrog", 4, this.x - c.x, y + this.k * 60, this.dir < 0); k.restore(); return; } super.desenhar(c); }
  dormiuH() { J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new Item(this.x - this.dir * 70, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 40, J.cam.y + 10, 1, { cai: 1 })); J.aviso(P("DORMIU NO MEIO DA ESPUMA. O BANHEIRO ESTÁ LIVRE!", "ASLEEP IN THE FOAM. THE BATHROOM IS FREE!")); }
}

// ------------------------------------------------------------------ o porão: homens-lagarto presos, e a vingança deles (só palhaçada)
const FALA_L = [P("LIVRE!", "FREE!"), P("AGORA É A MINHA VEZ!", "MY TURN NOW!"), P("SETE MESES NESSA JAULA!", "SEVEN MONTHS IN THAT CAGE!"), P("CADÊ ELAS?", "WHERE ARE THEY?"), P("OBRIGADO, HUMANO!", "THANKS, HUMAN!")];
const FALA_C = [P("MINHAS BOTAS!", "MY BOOTS!"), P("ISSO NÃO ESTAVA NO CONTRATO!", "THIS WAS NOT IN MY CONTRACT!"), P("EU VOU RECLAMAR NO RH!", "I AM CALLING HR!"), P("NÃO TEM GRAÇA!", "NOT FUNNY!"), P("QUEM APAGOU A LUZ?", "WHO TURNED OFF THE LIGHTS?"), P("ALGUÉM ME TIRA DAQUI?", "CAN SOMEONE GET ME DOWN?")];
class JaulaHv {
  constructor(x, y, o) { Object.assign(this, { x, y, o: o || {}, est: 0, t: x % 90 | 0, tr: 0, raio: 34, largo: true, longe: true }); if (J.jog && J.jog.x > x + 90) this.est = 2; }
  usar() { if (this.est) return false; this.abre(); return true; }
  partes() { return this.est ? [] : [[this.x, this.y, 26, 80]]; }
  levar() { if (this.est) return false; this.abre(); return true; }
  abre() { this.est = 1; this.t = this.fala = 0; J.livresHv = (J.livresHv || 0) + 1; J.pontos += 15; Som.fx("jaula"); Som.fx("lagarto"); J.trem(3); jorra(this.x, this.y - 40, 12, 2.6, METAL_H, { tam: 2, vida: 30 }); J.novo(new LagartoHv(this.x, this.y, { fala: FALA_L[(J.livresHv - 1) % FALA_L.length] })); if (!JaulaHv.disse) { JaulaHv.disse = 1; J.aviso(P("O HOMEM-LAGARTO FOI ATRÁS DAS MERCENÁRIAS. ELE ESTÁ COM UM SORRISO SUSPEITO.", "THE LIZARD-MAN WENT AFTER THE POACHERS. THAT GRIN LOOKS SUSPICIOUS.")); } }
  passo() { this.t++; const j = J.jog; if (this.est) return; if (Math.abs(j.x - this.x) < 34 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 96 }; if (this.t % 210 === 60 && Math.abs(j.x - this.x) < 220) { this.fala = 90; Som.fx("lagarto", .2); } if (this.fala > 0) this.fala--; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -70 || x > V.W + 70) return; if (!this.est) spr("lagarto", Math.abs(J.jog.x - this.x) < 90 ? 13 : 12, x, y - 5, J.jog.x < this.x); spr(this.est ? "obj_hidravb" : "obj_hidrav", this.est ? 0 : 7, x, y); if (this.fala > 0 && !V.tinta) balao(x, y - 96, P("PSIU! ABRE AQUI!", "PSST! OPEN UP!")); }
}
class LagartoHv { // corre atrás das mercenárias e resolve do jeito dele
  constructor(x, y, o) { Object.assign(this, { x, y, o, t: 0, an: 0, est: "sai", dir: 1, n: 0, alvo: null, largo: true, sempre: true, lagH: 1 }); }
  vai(e) { this.est = e; this.t = 0; }
  acha() { let D = 460, r = null; for (const e of J.ents) if (e instanceof Capan && /^capa2[67]$/.test(e.n) && !e.morto && !e.marcada && Math.abs(e.y - this.y) < 44 && Math.abs(e.x - this.x) < D) { D = Math.abs(e.x - this.x); r = e; } if (r) r.marcada = 1; return r; }
  passo() {
    this.t++; const m = J.mapa, e = this.est, A = this.alvo; const p = m.piso(this.x, this.y - 16, this.y + 20, true, true); if (p != null) this.y = p; else if (this.y < m.h * T) this.y += 3; if (e === "sai") { if (this.t === 8) Som.fx("pulo"); if (this.t > 44) { this.alvo = this.acha(); this.vai(this.alvo ? "corre" : "tchau"); } return; }
    if (e === "corre") { if (!A || A.morto || this.t > 340) { this.alvo = this.acha(); return this.vai(this.alvo ? "corre" : "tchau"); } const X = A.x - A.dir * 17, dx = X - this.x; this.dir = Math.sign(dx) || this.dir; this.x += lim(dx, -3.1, 3.1); this.an += .24; if (Math.abs(dx) < 90 && !this.disse) { this.disse = 1; this.fala = P("PSSSIU!", "PSSST!"); } if (Math.abs(dx) < 3) { this.dir = A.dir; this.vai("puxa"); A.tonto = 999; A.vx = 0; Som.fx("lagarto", .6); } return; }
    if (e === "puxa") { if (A && !A.morto) { A.tonto = 999; } if (this.t === 10) Som.fx("corda"); if (this.t === 22) { Som.fx("mola"); Som.fx("gritom"); J.trem(4); const X = A.x, Y = A.y, B = J.ents.find(q => q !== A && q instanceof Capan && !q.morto && /^capa2[67]$/.test(q.n) && Math.abs(q.x - X) < 46 && Math.abs(q.y - Y) < 12); A.morto = true; J.nocautes++; J.cuecoesHv = (J.cuecoesHv || 0) + 1; J.pontos += 15; if (B) { B.morto = true; J.nocautes++; } J.novo(new CuecaoHv(X, Y, { k: A.k === 27 ? 4 : 0, tipo: B ? 4 : (J.cuecoesHv - 1) % 4, dir: A.dir })); } if (this.t > 34) this.vai("festa"); return; }
    if (e === "festa") { if (this.t === 4) Som.fx("risada", .5); if (this.t > 64) { this.n++; this.alvo = this.n < 2 ? this.acha() : null; if (this.alvo) this.vai("corre"); else { this.vai("tchau"); this.bota = 1; } } return; }
    if (this.t < 60 && !this.bota) return; this.dir = 1; this.x += this.dir * 2.9; this.an += .22; if (!naTelaH(this, 90) || this.t > 400) this.morto = true;
  }
  desenhar(c) { const e = this.est, x = this.x - c.x, y = this.y - c.y + 2, q = e === "sai" ? 10 : e === "corre" ? Math.floor(this.an * 1.4) & 3 : e === "puxa" ? (this.t < 8 ? 5 : this.t < 24 ? 6 : 7) : e === "festa" ? 8 : this.bota ? 9 : this.t < 60 ? 11 : Math.floor(this.an * 1.4) & 3; spr("lagarto", q, x, y - (e === "sai" ? Math.abs(Math.sin(this.t * .14)) * 14 : 0), this.dir < 0); if (V.tinta) return; if (e === "sai" && this.o.fala) balao(x, y - 64, this.o.fala); else if (e === "corre" && this.fala && this.t < 60) balao(x, y - 58, this.fala); else if (e === "festa") balao(x, y - 58, P("HI, HI, HI!", "HEE, HEE, HEE!")); }
}
class CuecaoHv { // o cuecão, em cinco tipos. Uniforme completo, meião branco e muita indignação
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, k: o.k, tipo: o.tipo, dir: o.dir || 1, t: 0, f: escolha(FALA_C), largo: true, longe: true }); }
  passo() { this.t++; const j = J.jog; if (this.t % 330 === 200 && naTelaH(this)) { this.f = escolha(FALA_C); this.fala = 100; } if (this.fala > 0) this.fala--; if (this.t === 46) this.fala = 110; if (this.tipo === 0 && this.t > 60) { const p = J.mapa.piso(this.x + this.dir * 8, this.y - 14, this.y + 16, true, true); if (p == null || J.mapa.cheio(this.x + this.dir * 10, this.y - 20)) this.dir *= -1; else { this.x += this.dir * 1.3; this.y = p; } if (this.t % 16 === 0 && naTelaH(this)) Som.fx("passinho", .3); if (this.t > 700 || !naTelaH(this, 160)) this.morto = true; } }
  linha(x, y0, y1) { const k = V.c; if (V.tinta) return; k.fillStyle = "#a8b4c4"; k.fillRect(Math.round(x) - 2, Math.round(y0), 5, Math.max(0, Math.round(y1 - y0))); k.fillStyle = "#ffffff"; k.fillRect(Math.round(x) - 1, Math.round(y0), 3, Math.max(0, Math.round(y1 - y0))); }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y + 2, t = this.t, k = this.k; if (x < -80 || x > V.W + 80) return; let Y = y - 62; if (t < 46) { const u = Math.min(1, t / 14); spr("cuecao", k, x, y - Math.abs(Math.sin(t * .2)) * 8 * (1 - t / 60), this.dir < 0); }
    else if (this.tipo === 0) spr("cuecao", k, x, y - Math.abs(Math.sin(t * .2)) * 5, this.dir < 0); else if (this.tipo === 1) spr("cuecao", k + 1, x + Math.sin(t * .02) * 4, y, this.dir < 0);
    else if (this.tipo === 2) { const b = Math.sin(t * .11) * 17; Y = y - 88 + b; this.linha(x, y - 150, y - 74 + b); spr("cuecao", k + 2, x, y - 24 + b, this.dir < 0); } else if (this.tipo === 3) { const s = Math.sin(t * .035); Y = y - 74; spr("coisv", 12, x - 4, y - 66); spr("cuecao", k + (Math.abs(s) > .5 ? 3 : 2), x + s * 3, y - 14, s < 0); }
    else { spr("cuecao", 1, x - 13, y, false); spr("cuecao", 5, x + 15, y, true); if (!V.tinta) { V.c.fillStyle = "#fff"; V.c.fillRect(Math.round(x - 14), Math.round(y - 53), 30, 4); V.c.fillStyle = "#b8c8dc"; V.c.fillRect(Math.round(x - 14), Math.round(y - 49), 30, 1); } } if (this.fala > 0 && !V.tinta) balao(x, Y, this.f);
  }
}
class PenduraHv { // na luta com o chefão elas assistem de camarote, penduradas nos ganchos do teto
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k ? 4 : 0, i: o.i, t: o.i * 47, fala: 0, longe: true, largo: true, sempre: true, pendH: 1 }); }
  treme() { this.tr = 40; if (!(this.fala > 0) && sorte(0, 1) < .5) { this.f = escolha([P("AI!", "OW!"), P("CUIDADO AÍ EMBAIXO!", "WATCH IT DOWN THERE!"), P("EU FICO ENJOADA!", "I GET AIRSICK!")]); this.fala = 80; } }
  passo() { this.t++; if (this.tr > 0) this.tr--; if (this.fala > 0) this.fala--; if (J.trava && this.t % 620 === 300 + this.i * 40) { this.f = escolha([P("VAI, BICHO! PEGA ELES!", "GO, BEAST! GET THEM!"), P("ESTÁ VENTANDO MUITO!", "IT IS TOO WINDY!"), P("ALGUÉM VIU MINHAS BOTAS?", "HAS ANYONE SEEN MY BOOTS?"), P("QUE DIA!", "WHAT A DAY!")]); this.fala = 100; } if (J.trava && J.chefe && J.chefe.vd > 0 && this.i === 1 && this.t % 1100 === 700) { J.novo(new Item(this.x, this.y + 60, J.jog.vida < 60 ? 7 : 0, { cai: 1 })); this.f = P("OPS! CAIU DO MEU BOLSO.", "OOPS! IT FELL FROM MY POCKET."); this.fala = 100; } }
  desenhar(c) { const g = Math.sin(this.t * .03 + this.i) * (this.tr ? .5 : 1) + (J.inclHv || 0) * 1.4, x = this.x - c.x, y = this.y - c.y; if (x < -50 || x > V.W + 50) return; spr("coisv", 12, x, y + 30); spr("cuecao", this.k + (Math.abs(g) > .6 ? 3 : 2), x + g * 5 + 2, y + 78, g < 0); if (this.fala > 0 && !V.tinta) balao(x, y + 14, this.f); }
}
class CargaHv extends Elevador { // caixote na rede, correndo no trilho do teto
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -70 || x > V.W + 70) return; if (!V.tinta) for (const d of [-18, 18]) { k.fillStyle = "#28303c"; k.fillRect(Math.round(x + d), Math.round(y - 190), 3, 190); k.fillStyle = "#a8b4c4"; for (let i = 0; i < 190; i += 6) k.fillRect(Math.round(x + d), Math.round(y - i), 2, 3); } spr("obj_hidravb", 1, x, y + 56); }
}
class BuracoHv { // rasgo na fuselagem: o vento puxa tudo para fora
  constructor(x, y, o) { Object.assign(this, { x, y, o: o || {}, t: 0, longe: true, largo: true, sempre: !!(o && o.chefe) }); }
  get puxa() { return this.o.chefe && this.t > 24 && this.t < 190; }
  passo() {
    this.t++; const j = J.jog, on = this.puxa || !this.o.chefe; if (on && naTelaH(this, 40) && this.t % 2 === 0) { const a = sorte(0, 6.28), r = sorte(60, 210); J.fx(0, this.x + Math.cos(a) * r, this.y + Math.sin(a) * r * .5, { cor: escolha(["#ffffff", "#bce0ff"]), tam: 2, vx: -Math.cos(a) * r / 20, vy: -Math.sin(a) * r * .5 / 20, g: 0, vida: 19 }); } if (!this.puxa) return;
    if (this.t % 40 === 26) Som.fx("ventania", .5); const dx = this.x - j.x, f = (j.agachado ? .22 : .95) * Math.min(1, (this.t - 24) / 30), s = Math.sign(dx); if (j.est !== "morto" && Math.abs(dx) > 8 && !J.mapa.cheio(j.x + s * (j.mw + 4), j.y - 20)) j.x += s * f; if (Math.abs(dx) < 15 && !j.chao && j.y < this.y + 66 && !(this.deu > this.t) && j.ferir(8, this.x, true)) { this.deu = this.t + 90; j.vx = -s * 3; }
    if (this.t % [74, 58, 50][J.dif] === 40) J.novo(new VooHv(this));
  }
  desenhar(c) { const u = Math.min(1, this.t / 8), x = this.x - c.x, y = this.y - c.y; if (x < -70 || x > V.W + 70) return; spr("obj_hidravb", 3, x, y + 42, this.o.vira, { esc: this.o.chefe ? .6 + u * .4 : 1 }); if (!V.tinta && (this.puxa || !this.o.chefe) && J.t & 8) { V.c.globalAlpha = .4; anel(x, y, 30 + J.t % 30, "#ffffff"); V.c.globalAlpha = 1; } }
}
class VooHv { // mala voando para o buraco
  constructor(b) { const d = b.x > (J.trava ? (J.trava[0] + J.trava[1]) / 2 : b.x) ? 1 : -1; Object.assign(this, { b, d, q: escolha([9, 10, 14]), t: 0, x: d > 0 ? J.cam.x - 30 : J.cam.x + V.W + 30, y: J.jog.y - (sorte(0, 1) < .5 ? 16 : 46), proj: true, sempre: true }); }
  passo() { this.t++; if (this.t < 30) { this.x = this.d > 0 ? J.cam.x - 30 : J.cam.x + V.W + 30; return; } if (this.t === 30) Som.fx("asa", .3); this.x += this.d * 4.2; const D = Math.abs(this.x - this.b.x); if (D < 110) this.y += (this.b.y - this.y) * .06; if (acertou(this, 13, 22) && !this.deu && J.jog.ferir(6, this.x)) this.deu = 1; if (D < 8 || this.t > 200) this.morto = true; }
  desenhar(c) { if (this.t < 30) { if (this.t & 4 && !V.tinta) txt("!", this.d > 0 ? 12 : V.W - 12, this.y - c.y - 4, "verm", 1, "c"); return; } sprM("coisvp", this.q, this.x - c.x, this.y - c.y, this.d < 0, { giro: this.t * .16 * this.d, esc: Math.min(1, Math.abs(this.x - this.b.x) / 70 + .3) }); }
}

// ------------------------------------------------------------------ Einiosaurus: o chifre de abrir lata
class EinioHv extends Chefao {
  constructor(x, y, o) { super(x, y, "einio", { caiu: P("O EINIOSAURUS DORMIU! E O AVIÃO ESTÁ DESCENDO...", "THE EINIOSAURUS IS ASLEEP! AND THE PLANE IS GOING DOWN...") }); Object.assign(this, { y0: y, G: o.G, turb: null, calma: 46, margem: 80, semCauda: 1, lascas: METAL_H, largo: true, sempre: true, seq: -1, olho: .8, avisoCorre: P("ELE VAI CORRER! SUBA NOS CAIXOTES E PULE!", "HE IS GOING TO CHARGE! CLIMB THE CRATES AND JUMP!") }); }
  acorda() { super.acorda(); if (this.P) return; const n = lim(J.livresHv || 0, 2, 6); this.P = this.G.slice(0, n).map((x, i) => J.novo(new PenduraHv(x * T, 65 * T, { k: i & 1, i }))); this.turb = J.ents.find(e => e instanceof TurbHv && e.manual); }
  partes() { const e = this.est, d = this.dir; return e === "entra" ? [] : [[this.x, this.y, 52, 88], [this.x + d * 70, this.y - (/preso|tonta/.test(e) ? 4 : 38), 30, 62]]; }
  levar(t, f, d) { if (this.est === "preso" && this.vd > 0) { const T0 = this.t; this.est = "volta"; if (/flash|rede/.test(t)) { this.est = "preso"; return true; } const ok = super.levar(t, f, d); if (this.est === "volta") { this.est = "preso"; this.t = T0; } return ok; } return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && !/entra|espera/.test(this.est)) muniCai(this); super.passo(); }
  escolhe(a) { const L = [["rasga", "cisca", "chifre"], ["pisao", "rasga", "cisca", "chifre"], ["rasga", "pisao", "cisca", "chifre", "cisca"]][this.furia], n = L[this.seq % L.length]; return n === "chifre" && a > 200 ? "cisca" : n; }
  aoEntrar() { J.aviso(P("EINIOSAURUS! AQUELE CHIFRE É UM ABRIDOR DE LATA. E A LATA É O AVIÃO.", "EINIOSAURUS! THAT HORN IS A CAN OPENER. AND THE CAN IS THE PLANE.")); }
  aoRugir() { const m = (J.trava[0] + J.trava[1]) / 2; if (this.furia >= 1 && !this.deu) { this.deu = 1; J.novo(new Item(m, J.cam.y + 40, 7, { cai: 1 })); J.novo(new Item(m + 40, J.cam.y + 40, 0, { cai: 1 })); } if (this.furia === 2 && !this.deu2) { this.deu2 = 1; J.novo(new Item(m - 40, J.cam.y + 40, 1, { cai: 1 })); J.novo(new Item(m - 80, J.cam.y + 40, 7, { cai: 1 })); } }
  sacode() { for (const p of this.P || []) p.treme(); }
  e_rasga(dx, a, v, j) { const K = Math.round(50 / v), t = this.t; if (t < K - 16) this.encara(dx, 10); this.vx = 0; this.grav(); if (t % 8 === 0) { Som.fx("rangeg", .2); jorra(this.x + this.dir * 84, this.y - 34, 4, 2.4, ["#ffee74", "#ff9434", "#ffffff"], { tam: 2, vida: 18 }); } if (t === K) { J.trem(13); Ctl.vibra(200); Som.fx("quebra"); Som.fx("estrondo"); const X = lim(this.x + this.dir * 104, J.trava[0] + 50, J.trava[1] - 50), B = J.ents.filter(e => e instanceof BuracoHv && e.o.chefe); if (B.length > 3) B[0].morto = true; J.novo(new BuracoHv(X, this.y0 - 78, { chefe: 1, vira: this.dir < 0 })); this.sacode(); jorra(X, this.y0 - 70, 24, 4, METAL_H, { tam: 3, vida: 50 }); espera_(this, "preso"); if (!this.disP) { this.disP = 1; J.aviso(P("RASGOU A PAREDE E ENGANCHOU! ABAIXE CONTRA O VENTO E ATIRE!", "HE RIPPED THE WALL AND GOT STUCK! DUCK AGAINST THE WIND AND SHOOT!")); } } }
  q_rasga() { return this.t > 14 ? 13 : 10; }
  e_preso() { this.vx = 0; this.grav(); if (this.t % 30 === 10) { Som.fx("einio2", .3); Som.fx("rangeg", .2); J.trem(2); } if (this.t > [190, 165, 145][J.dif]) { espera_(this, "solta"); Som.fx("lataria"); } }
  q_preso() { return this.dor > 0 ? 16 : this.t % 40 < 26 ? 13 : 10; }
  e_solta() { this.vx = -this.dir * .8; this.grav(); if (this.t > 26) espera_(this, "anda"); } q_solta() { return 14; }
  e_chifre(dx, a, v, j) { const k = Math.round(32 / v), t = this.t; if (t < k - 8) { this.encara(dx, 8); this.vx = a > 100 ? this.dir * 2.1 : 0; this.an += .1; } else this.vx = 0; this.grav(); if (t === 3) Som.fx("einio2", .4); if (t === k) { Som.fx("lanca"); Som.fx("asa"); } const q = dx * this.dir; if (t >= k && t < k + 9 && q > -20 && q < 112 + j.mw && j.y > this.y - 80 && j.ferir(this.f.dano - 1, this.x, true)) j.vy = -4.4; if (t > k + 34) espera_(this, "cansa"); }
  q_chifre() { const k = Math.round(32 / (vel_() * (1 + this.furia * .09))); return this.t < k ? (this.vx ? Math.floor(this.an * 1.5) % 8 : 13) : this.t < k + 18 ? 14 : 12; }
  e_pisao(dx, a, v, j) { const k = Math.round(44 / v), t = this.t; this.vx = 0; this.grav(); if (t < k - 12) this.encara(dx, 10); if (t === 4) Som.fx("einio", .5); if (t === k) { J.trem(13); Ctl.vibra(160); Som.fx("estrondo"); this.sacode(); for (const d of [-1, 1]) J.novo(new Abalo(this.x + this.dir * 20 + d * 26, this.y, d, { v: 2.5, vida: 74, dano: 9 })); if (this.turb && this.furia) { const l = Math.sign(dx) || 1; this.turb.aciona(l); const A = J.trava; for (let i = 0; i < this.furia; i++) this.fila = (this.fila || []).concat([[this.t + 40 + i * 56, l > 0 ? A[0] + 14 : A[1] - 14, l]]); if (!this.disI) { this.disI = 1; J.aviso(P("O PISÃO INCLINOU O AVIÃO! OLHA A BAGAGEM!", "THE STOMP TILTED THE PLANE! WATCH THE LUGGAGE!")); } } } if (this.fila) this.fila = this.fila.filter(f => { if (t < f[0]) return true; J.novo(new MalaTo(f[1], this.y0, f[2])); return false; }); if (t > k + (this.furia ? 100 : 44)) { this.fila = null; espera_(this, "anda"); } }
  q_pisao() { const k = Math.round(44 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 15 : this.t < k + 40 ? 12 : 9; }
  bateu() { this.sacode(); this.t = [0, 24, 44][J.dif]; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [70, 56, 46][J.dif]) espera_(this, "anda"); } q_cansa() { return this.dor > 0 ? 16 : 12; }
}

Object.assign(CRIAR, {
  forahv: e => new ForaHv(e.X, e.Y, e), fachhv: e => new FachHv(e.X, e.Y, e), turbhv: e => new TurbHv(e.X, e.Y, e), carrhv: e => new CarrHv(e.X, e.Y, e), aerohv: e => new AeroHv(e.X, e.Y, e), mecahv: e => new MecaHv(e.X, e.Y, e), pegomhv: e => new PegomHv(e.X, e.Y, e), sabaohv: e => new SabaoHv(e.X, e.Y, e), boxhv: e => new BoxHv(e.X, e.Y, e), bolhahv: e => new BolhaHv(e.X, e.Y, e),
  gerrohv: e => new GerroHv(e.X, e.Y, e), gerraohv: e => jaFoiHv(e, () => new GerraoHv(e.X, e.Y, e)), jaulahv: e => new JaulaHv(e.X, e.Y, e), cargahv: e => new CargaHv(e.X, e.Y, e), buracohv: e => new BuracoHv(e.X, e.Y, e)
});

// ------------------------------------------------------------------ os fundos
PECAS.hidrav = ["meio2_hidrav", [[5, 32, 80, 80]], [[106, 0, 38, 112]], [[162, 36, 98, 76]], [[273, 1, 24, 111]], [[315, 21, 145, 91]], [[474, 33, 73, 79]]];
{ const solta = ["solta", "hidrav", { v: .5, base: 158, vy: .85, vao: [110, 260] }];
  Object.assign(CENARIOS, { hidmar: { chao: 60, l: [["pano", "pano_mar3", { y: -28, vy: .04 }]] }, hidcab: { chao: 60, l: [["pano", "pano_cabine", { y: -28, vy: .04 }], ["nevoa", "rgba(20,30,60,.12)"]] }, hidban: { chao: 52, l: [["pano", "pano_chuveiro", { y: -28, vy: .04 }], ["nevoa", "rgba(240,255,250,.14)"]] }, hidpor: { chao: 76, l: [["pano", "pano_carga", { y: -28, vy: .04 }], ["nevoa", "rgba(8,12,28,.16)"], solta] } }); }

Object.assign(CONSTRUIR, {
  hidrav() {
    TurbHv.disse = AeroHv.disse = MecaHv.disse = PegomHv.disse = SabaoHv.disse = GerroHv.disse = JaulaHv.disse = 0; if (!J.ponto) J.livresHv = J.cuecoesHv = 0; J.inclHv = 0;
    const W = 438, H = 92, G = 60, B = 52, C = 76, LUTA = [372, 420], GE = [212, 244], m = new Mapa(W, H, "hidrav"); m.ini = [5, G]; m.fim = [433, C]; m.cor = ["#0c1c3c", "#4c78a8", "#f0f4f8"]; m.cacos = METAL_H; m.quebra = "hidrav"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: 30, terra: "hidrav", cen: "hidmar", p0: 0, p1: 90 }, { x0: 30, x1: 154, terra: "hidrav", cen: "hidcab" }, { x0: 154, x1: 249, terra: "azulejo", cen: "hidban" }, { x0: 249, x1: W, terra: "hidrav", cen: "hidpor", tom: "#c4ccdc" }];
    m.metas = [[14, G], [24, G], [40, G], [60, G], [80, G], [94, 56], [108, 56], [124, G], [146, G], [162, B], [184, B], [192.5, B], [200, B], [224, B], [243, B], [248, C], [262, C], [274, C], [280, C], [287, C], [294, C], [306, C], [318, C], [338, C], [354, C], [366, C], [433, C, "arena"]];
    m.terreno([[0, 74], [30, 74]]).terreno([[30, G], [84, G], [88, 56], [112, 56], [116, G], [150, G], [158, B], [188, B]]).terreno([[188, 62], [197, 62]]).terreno([[197, B], [246, B]]).terreno([[246, C], [276, C]]).terreno([[276, 88], [290, 88]]).terreno([[290, C], [357, C]]).terreno([[357, 88], [361, 88]]).terreno([[361, C], [W, C]]); m.agua(0, 29, G + 2); for (const a of m.aguas) a.cor = ["#0c3c5c", "#2c8ca8", "#d8fff4"]; m.bloco(250, 40, 118, 21).bloco(368, 40, W - 368, 25);
    const morte = (x0, x1, y0, y1) => { for (let x = x0; x < x1; x++) for (let y = y0; y <= y1; y++) if (!m.g[m.i(x, y)]) m.per[m.i(x, y)] = 2; }; morte(188, 197, 60, 61); morte(276, 290, 86, 87); morte(357, 361, 86, 87);
    const o = (n, x, y, q) => m.obj(n, x, y, q), b = (n, x, y, q) => m.obj(n, x, y, Object.assign({ f: "hidravb" }, q)), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, aviso = (x, y, raio, a, c) => e("aviso", x, y, { raio, txt: P(a, c) });
    const banco = (x, y, v) => { o(0, x, y + .1, { vira: v }); nada(x, y - 2, 5); }, rack = (x, y, n) => m.plat(x, y, n, "hidrav"), balcao = (x, y, v) => { o(2, x, y + .1, { vira: v }); nada(x, y - 3, 5); }, caixote = (x, y) => { b(1, x, y + .1); nada(x, y - 3, 4); }, banheira = (x, y, v) => { o(6, x, y + .1, { vira: v }); nada(x, y - 2, 5); };

    // 1. o avião pousado no mar
    e("forahv", 9.4, G, { porta: 30 }); e("fachhv", 30, G, { porta: 30 }); m.plat(1, G, 18, "nada"); m.plat(19, G, 11, "nada"); b(2, 24.6, G + .5); it([[12, G, 11], [16, G, 0], [22, G, 11], [27, G, 11]]); aviso(6, G, 60, "É DO TAMANHO DE UM PRÉDIO DEITADO! E A RAMPA ESTÁ ABERTA.", "IT IS THE SIZE OF A BUILDING LYING DOWN! AND THE RAMP IS OPEN."); aviso(33, G, 20, "ESTAMOS DECOLANDO? ESTAMOS DECOLANDO!", "ARE WE TAKING OFF? WE ARE TAKING OFF!");
    // 2. a cabine
    e("turbhv", 90, G, { x0: 38, x1: 150, per: 620, fase: 200 }); o(3, 35, G + .1); banco(43, G); it([[43, G - 3, 11], [38, G, 0]]); rack(47, 55, 7); it([[49, 55, 11], [51, 55, 11]]); e("aerohv", 55, G, { dir: -1 }); banco(59, G); e("carrhv", 50, G, { r: 4 }); it([[59, G - 3, 11]]); e("compyr", 64, G, {}); rack(63, 55, 7); it([[66, 55, 7]]); banco(71, G, 1); e("aerohv", 74, G, { dir: -1 }); e("carrhv", 78, G, { r: 4 }); it([[71, G - 3, 11], [80, G, 11]]); e("posto", 83, G);
    aviso(87, 57, 24, "BAR A BORDO, POLTRONA DE COURO... CONTRABANDO DEVE DAR DINHEIRO.", "A BAR ON BOARD, LEATHER SEATS... SMUGGLING MUST PAY WELL."); balcao(93, 56); it([[93, 53, 11], [96, 56, 1]]); e("velo", 101, 56, { dir: -1 }); rack(97, 51, 7); it([[99, 51, 11], [102, 51, 11]]); e("aerohv", 108, 56, { dir: -1 });
    // 3. a cozinha
    balcao(119, G); e("pegomhv", 124, G, { dir: -1, q: 9 }); it([[119, G - 3, 11], [116, G, 0]]); e("carrhv", 128, G, { r: 4 }); balcao(134, G, 1); it([[134, G - 3, 11]]); e("pegomhv", 138, G, { dir: -1, q: 1, bravo: 1 }); rack(127, 55, 6); it([[129, 55, 17], [131, 55, 11]]); e("aerohv", 144, G, { dir: -1 }); it([[148, G, 11]]); o(3, 160, B + .1);
    // 4. o banho
    e("posto", 161, B); aviso(163, B, 24, "VAPOR, ESPUMA E ALGUÉM CANTANDO. ACHO QUE É O BANHEIRO.", "STEAM, FOAM AND SOMEONE SINGING. I THINK THIS IS THE BATHROOM."); it([[163, B, 0]]); e("boxhv", 168, B, { bicho: "comp", fala: P("TEM BICHO NO CHUVEIRO!", "THERE IS A BEAST IN THE SHOWER!") }); e("sabaohv", 173, B, {}); e("boxhv", 176, B, { briga: 1, fala: P("FORA DAQUI!", "GET OUT!") }); it([[172, B, 11], [179, B, 11]]); banheira(183, B); e("gerrohv", 183, B, { h: 26 }); it([[183, B - 3, 11]]); e("bolhahv", 192.5, B, { sobe: 6 }); it([[192.5, 48, 11], [192.5, 45, 11]]); rack(196, 46, 6); it([[198, 46, 21], [200, 46, 11]]); aviso(186, B, 20, "ESSA BOLHA AGUENTA A GENTE? SÓ TEM UM JEITO DE SABER.", "CAN THAT BUBBLE HOLD US? ONLY ONE WAY TO FIND OUT.");
    e("boxhv", 201, B, { fala: P("ESSE BANHEIRO JÁ FOI MELHOR!", "THIS BATHROOM USED TO BE NICER!") }); o(5, 204.6, B + .1); e("sabaohv", 206, B, {}); it([[203, B, 11], [207, B, 0]]); e("posto", 209, B); it([[210.6, B, 7]]); banheira(216, B); banheira(240, B, 1); e("gerraohv", 236, B, { x0: GE[0], x1: GE[1], ralos: [221, 228, 235] }); it([[216, B - 3, 11], [240, B - 3, 11]]);
    // 5. o porão das jaulas
    it([[248, 56, 11], [248, 62, 11], [248, 68, 11], [252, C, 0]]); e("posto", 253, C); aviso(255, C, 24, "TEM GENTE PRESA AQUI! QUER DIZER... GENTE, GENTE, NÃO É.", "SOMEONE IS LOCKED UP HERE! WELL... NOT EXACTLY SOMEONE."); e("jaulahv", 258, C, {}); e("mecahv", 266, C, { dir: -1 }); caixote(262, C); it([[262, C - 3, 11], [269, C, 11]]); e("jaulahv", 272, C, {}); e("mecahv", 274, C, { dir: -1, fixo: 1 }); e("cargahv", 279.6, C, { dx: 2, per: 230, w: 4 }); e("cargahv", 286.4, C, { dx: -2, per: 230, w: 4, fase: 60 }); it([[280, 72, 11], [286, 72, 11]]);
    e("posto", 292, C); e("turbhv", 305, C, { x0: 293, x1: 317, per: 460, fase: 120 }); it([[294, C, 0]]); e("carrhv", 301, C, { r: 5 }); e("carrhv", 312, C, { r: 4 }); m.plat(296, 73, 7, "hidravb"); it([[298, 73, 11], [301, 73, 11]]); m.plat(305, 70, 11, "hidravb"); e("jaulahv", 307.6, 70, {}); e("mecahv", 313, 70, { dir: -1, fixo: 1 }); it([[310, 70, 18], [315, 70, 11]]); e("pegomhv", 306, C, { dir: -1, q: 17 }); e("aerohv", 314, C, { dir: -1 }); it([[309, C, 11]]);
    e("posto", 318, C); it([[320, C, 1]]); e("jaulahv", 323, C, {}); e("mecahv", 329, C, { dir: -1 }); e("aerohv", 331, C, { dir: -1 }); caixote(326, C); it([[326, C - 3, 7]]); e("jaulahv", 335, C, {}); e("buracohv", 345, C - 5, {}); e("ventoto", 344, C, { x0: 337, x1: 355, f: .62, per: 366, dura: 110, vira: 1 }); e("mecahv", 344, C, { dir: -1 }); it([[340, C, 11], [347, C, 11]]); e("velo", 350, C, { dir: -1 }); e("jaulahv", 353, C, {}); it([[359, 72, 11]]);
    e("posto", 364, C); e("jaulahv", 366.6, C, {}); it([[362.4, C, 0], [369, C, 1], [370.4, C, 7]]);
    // 6. o abridor de lata
    b(4, 382, 65, { topo: 1 }); b(4, 396, 65, { topo: 1 }); b(4, 410, 65, { topo: 1 }); caixote(384, C); caixote(408, C); e("turbhv", 396, C, { x0: LUTA[0], x1: LUTA[1], per: 260, manual: 1 }); e("arena", LUTA[0], C, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefeinio", chefe: (x, y) => new EinioHv(x, y, { G: [396, 384, 408, 390, 402, 415] }) });
    it([[422, C, 11], [424, C, 11]]); b(5, 426, C + .1); b(6, 430, C + .1); aviso(424, C, 40, "OLHA LÁ EMBAIXO: UM GALPÃO DO TAMANHO DE UM BAIRRO. SEGUREM NOS PARAQUEDAS!", "LOOK DOWN THERE: A HANGAR THE SIZE OF A TOWN. GRAB THE PARACHUTES!"); e("saida", 433, C, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
