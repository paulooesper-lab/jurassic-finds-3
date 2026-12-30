// Jurassic Finds 3, fase 8: as Bromélias Gigantes. Mata > folhas sobre o abismo > primeira bromélia por dentro > carona no caramujo > a emboscada > a bromélia funda > escorregador > Beelzebufo, ao pé da cachoeira
"use strict";
const FOLHA_BR = ["#58b838", "#2c7c24", "#a8e060", "#1c4c1c"], LODO_BR = ["#7cc8a0", "#3c8468", "#d8ffe8"], FLOR_BR = ["#ff5c6c", "#ffa0a8", "#ffe070"];

// ------------------------------------------------------------------ a folha comprida: aguenta gente, mas não aguenta gafanhoto
class FolhaBr {
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, est: 0, t: 0, p: 0, vy: 0, pw: 52, pa: 0, dx: 0, dy: 0, plataforma: true, largo: true, sempre: true, folhaBr: true, vira: o && o.vira }); }
  get atravessa() { return this.est === 2; }
  roi() { if (this.est === 0) this.p += 1 / ([190, 135, 110][J.dif]); if (this.p >= 1 && this.est === 0) { this.est = 2; this.t = 0; this.vy = 0; Som.fx("quebra", .3); jorra(this.x, this.y, 14, 2.2, FOLHA_BR, { tam: 3, vida: 40 }); } }
  passo() { this.dy = 0; if (this.est === 2) { this.t++; this.vy += .16; this.y += this.vy; if (this.t > 260) { this.est = 0; this.p = 0; this.y = this.y0; this.vy = 0; J.fx(14, this.x, this.y); } } else if (this.p > 0) this.p = Math.max(0, this.p - .0011); }
  desenhar(c) {
    const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y + 8), k = V.c; if (this.est === 2 && this.t > 90 || x < -80 || x > V.W + 80) return; const tr = this.p > .45 && J.t & 2 ? 1 : 0; if (this.p <= .02) return spr("obj_brom", 2, x, y, this.vira);
    k.save(); k.beginPath(); const n = Math.floor(this.p * 7); for (let i = 0; i < 14; i++) { const a = -56 + i * 8, m = i >= 14 - n ? 5 + i % 3 * 2 : i === 13 - n ? 3 : 0; k.rect(x + a, y - 15 + m, 8, 20 - m); } k.clip(); spr("obj_brom", 2, x + tr, y, this.vira); k.restore(); if (tr && !V.tinta) txt("!", x, y - 26, "verm", 1, "c");
  }
}

// ------------------------------------------------------------------ gafanhoto gigante: pula por cima, pousa na folha e come o chão da gente
class GafaBr extends Bicho {
  constructor(x, y, o) { super(x, y, 19, 44, [1.2, 1.6, 2][J.dif]); Object.assign(this, { folga: 0, dir: (o && o.dir) || -1, est: "come", isca_: o && o.isca, largo: true, raio: (o && o.raio) || 170 }); }
  folhas() { return J.ents.filter(e => e.folhaBr && e.est === 0); }
  grav() { const f = this.fo; if (f) { if (f.est === 0) { this.vx = 0; this.vy = 0; this.y = f.y; this.chao = true; return; } this.fo = null; this.chao = false; } super.grav(); if (this.vy > 0) for (const q of this.folhas()) if (Math.abs(q.x - this.x) < q.pw && this.y >= q.y - 2 && this.y - this.vy <= q.y + 6) { this.fo = q; this.y = q.y; this.vy = 0; this.vx = 0; this.chao = true; break; } if (this.y > J.mapa.h * T + 40) this.morto = true; }
  destino() { // vai para a folha em que a gente está, ou para perto da gente se tiver chão
    const j = J.jog, m = J.mapa, L = this.folhas(), p = j.plat && j.plat.folhaBr ? j.plat : null; if (p && p.est === 0) return [p.x + (this.x < p.x ? 18 : -18), p.y]; const X = this.isca_ && J.chefe && J.trava ? lim(j.x + Math.sign(J.chefe.x - j.x) * 72, J.trava[0] + 20, J.trava[1] - 20) : j.x + Math.sign(j.x - this.x) * 6, Y = m.piso(X, this.y - 90, this.y + 90, true, true); if (Y != null) return [X, Y]; const f = L.sort((a, b) => Math.abs(a.x - X) - Math.abs(b.x - X))[0]; return f && Math.abs(f.x - this.x) < 230 ? [f.x, f.y] : null;
  }
  salta(X, Y) { const n = 46; this.vy = (Y - this.y) / n - .14 * n; this.vx = lim((X - this.x) / n, -4.6, 4.6); this.dir = Math.sign(this.vx) || this.dir; this.fo = null; this.chao = false; this.y -= 2; espera_(this, "pula"); Som.fx("besour", .5); }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "arma") { this.vx = 0; this.grav(); if (this.t > 24 / v) { const d = this.destino(); if (d) this.salta(d[0], d[1]); else espera_(this, "come"); } return; }
    if (e === "pula") { this.grav(); this.an += .3; if (this.vy > 0 && !this.pegou && this.toca(15, 36) && j.ferir(7, this.x)) { this.pegou = 1; this.vx *= -.3; } if (this.chao && this.t > 4) { this.pegou = 0; espera_(this, "come"); this.folga = J.t + (this.isca_ ? 190 : 130) / v; Som.fx("palha", .4); } return; }
    this.vx = 0; this.grav(); if (this.fo) this.fo.roi(); if (this.t % 24 === 6 && a < 220) Som.fx("morde", .06); if (this.t % 18 === 4) J.fx(0, this.x + this.dir * 36, this.y - 24, { cor: escolha(FOLHA_BR), tam: 2, vy: -.6, vx: this.dir * .5, g: .1, vida: 22 });
    if ((a < this.raio || this.isca_) && Math.abs(j.y - this.y) < 130 && J.t > this.folga && j.est !== "morto" && !J.calmos && !(this.fo && this.fo === j.plat && this.fo.p < .8)) { espera_(this, "arma"); this.dir = Math.sign(dx) || 1; if (!GafaBr.disse && !this.isca_) { GafaBr.disse = 1; J.aviso(P("GAFANHOTO GIGANTE! ELE COME ATÉ A FOLHA EM QUE A GENTE PISA.", "GIANT GRASSHOPPER! IT EVEN EATS THE LEAF WE STAND ON.")); } }
  }
  desenhar(c) { const e = this.est; this.ponto("gafan", this.dorme > 0 ? 11 : this.tonto > 0 ? 10 : e === "arma" ? 1 : e === "pula" ? (this.vy < -2 ? 2 : this.vy < 1.4 ? 3 : 4) : this.t < 10 ? 5 : 6 + (this.t >> 3 & 1), { x: c.x, y: c.y - 2 }); }
}
class GafaMo { // o gafanhoto azul é manso: quem pisa nele vai para o alto
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, n: 0, mola: true, plataforma: true, pw: 26, pa: 44, dx: 0, dy: 0, largo: true, vira: o && o.vira }); }
  lanca(j) { Object.assign(j, { vy: -8.3, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 34; Som.fx("mola"); jorra(this.x, this.y - 6, 8, 1.8, FOLHA_BR, { tam: 2, vida: 24 }); }
  passo() { this.n++; if (this.t > 0) this.t--; const j = J.jog; if (j.plat === this) { if (j.cogu !== this.x && j.est !== "morto") this.lanca(j); } else if (j.cogu === this.x && (j.chao || /corda|escada|sobe/.test(j.est))) j.cogu = null; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, t = 34 - this.t, era = V.tom, h = this.t > 0 && t > 5 ? Math.sin((t - 5) / 29 * Math.PI) * 26 : 0; if (x < -80 || x > V.W + 80) return; if (!V.tinta) V.tom = "#78c8ff"; spr("gafan", this.t > 0 ? (t < 5 ? 1 : t < 16 ? 2 : t < 28 ? 4 : 5) : this.n % 200 > 150 ? 7 : 0, x, y + 2 - h, this.vira); V.tom = era; if (!this.t && !V.tinta && this.n & 16 && Math.abs(J.jog.x - this.x) < 100) J.seta(Math.round(x), Math.round(y - 66), true); }
}
class BrotoBr { // broto de samambaia enrolado: desenrola e joga para cima
  constructor(x, y) { Object.assign(this, { x, y, t: 0, mola: true, plataforma: true, pw: 17, pa: 54, dx: 0, dy: 0, largo: true }); }
  lanca(j) { Object.assign(j, { vy: -8.3, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 20; Som.fx("mola"); jorra(this.x, this.y - 50, 10, 2, FOLHA_BR, { tam: 2, vida: 26 }); }
  passo() { if (this.t > 0) this.t--; const j = J.jog; if (j.plat === this) { if (j.cogu !== this.x && j.est !== "morto") this.lanca(j); } else if (j.cogu === this.x && (j.chao || /corda|escada|sobe/.test(j.est))) j.cogu = null; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y + 3), e = 1 + Math.sin(this.t / 20 * Math.PI) * .34; k.save(); k.translate(x, y); k.scale(1 / Math.sqrt(e), e); spr("obj_bromb", 5, 0, 0); k.restore(); }
}

// ------------------------------------------------------------------ Pererraptor: perereca misturada com raptor. Fica de cabeça para baixo na folha e dá o bote com a língua
class PererBr extends Bicho {
  constructor(x, y, o) { super(x, o && o.teto ? y + 46 : y, 16, 44, [1.6, 2.1, 2.6][J.dif]); Object.assign(this, { teto: o && o.teto ? 1 : 0, yt: y, folga: 0, cx: x, dir: (o && o.dir) || -1, largo: true, n: 0 }); }
  partes() { return this.teto ? [[this.x, this.yt + 44, 32, 42]] : [[this.x, this.y, 30, 46]]; }
  grav() { if (this.teto) { this.vx = this.vy = 0; return; } super.grav(); }
  solta() { this.teto = 0; this.y = this.yt + 50; this.vx = 0; this.vy = .5; this.chao = false; }
  levar(t, f, d) { const ok = super.levar(t, f, d); if (ok && this.teto && this.fora) this.solta(); return ok; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (this.teto) { if (e === "mira") { this.dir = Math.sign(dx) || this.dir; if (this.t > 26 / v) { this.solta(); espera_(this, "bote"); this.vx = lim(dx / 24, -2.6, 2.6); Som.fx("perer"); } return; } this.est = "gruda"; if (a < 78 && j.y > this.yt + 30 && j.y - this.yt < 200 && j.est !== "morto" && !J.calmos) { espera_(this, "mira"); Som.fx("perer", .5); if (!PererBr.disse) { PererBr.disse = 1; J.aviso(P("PERERRAPTOR! A LÍNGUA PASSA POR CIMA DE QUEM ABAIXA.", "TREEFROG RAPTOR! ITS TONGUE GOES OVER ANYONE WHO DUCKS.")); } } return; }
    if (e === "bote") { this.grav(); if (!this.pegou && this.toca(18, 38) && j.ferir(8, this.x)) { this.pegou = 1; this.vx *= -.3; } if (this.chao && this.t > 4) { this.pegou = 0; espera_(this, "volta"); this.folga = J.t + 60 / v; } return; }
    if (e === "volta") { this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > 34 / v) espera_(this, "corre"); return; }
    if (e === "papo") { this.vx = 0; this.encara(dx, 6); this.grav(); if (this.t === 4) Som.fx("perer", .4); if (this.t > 26 / v) { espera_(this, "lingua"); this.pegou = 0; Som.fx("lanca", .4); } return; }
    if (e === "lingua") { this.vx = 0; this.grav(); this.L = this.t < 8 ? this.t * 13 : Math.max(0, 104 - (this.t - 8) * 9); const q = (j.x - this.x) * this.dir; if (!this.pegou && this.t < 12 && q > 10 && q < this.L + 6 && j.y > this.y - 50 && j.y - j.alt < this.y - 32) this.pegou = j.ferir(8, this.x) ? 1 : 0; if (this.t > 24) { espera_(this, ++this.n % 2 ? "volta" : "foge"); this.folga = J.t + 90 / v; if (this.est === "foge") { this.vy = -4.6; this.vx = -this.dir * 1.8; if (this.beira(-this.dir, 60)) this.vx = 0; this.chao = false; this.y -= 2; } } return; }
    if (e === "foge") { this.grav(); if (this.chao && this.t > 4) espera_(this, "corre"); return; }
    if (e === "arma") { this.vx = 0; this.grav(); if (this.t > 20 / v) { espera_(this, "bote"); this.vy = -4.4; this.vx = lim(dx / 31, -3.4, 3.4); if (this.beira(this.dir, 40)) this.vx = 0; this.dir = Math.sign(dx) || this.dir; this.chao = false; this.y -= 2; Som.fx("perer"); } return; }
    if (this.isca(180)) return; const casa = Math.abs(this.x - this.cx) < 250; if (this.ve(190, 60) && casa && !J.calmos) { this.est = "corre"; this.encara(dx, 12); this.vx = this.parede || this.beira(this.dir, 6) || a < 46 ? 0 : this.dir * 2 * v; this.grav(); this.an += Math.abs(this.vx) * .08; if (J.t > this.folga && this.chao) { if (a < 98) espera_(this, "papo"); else if (a < 150 && Math.abs(j.y - this.y) < 50) espera_(this, "arma"); } return; } this.est = "ronda"; this.raioR = 50; this.ronda(.7);
  }
  desenhar(c) {
    const e = this.est, tn = this.pisca & 1 && this.pisca > 0 ? "#ffffff" : undefined; if (this.teto) return spr("perer", 8, this.x - c.x + (e === "mira" && this.t & 2 ? 1 : 0), this.yt - c.y - 2, this.dir < 0, { topo: true, tinta: tn });
    if (e === "lingua" && this.L > 40 && !this.fora) { const k = V.c, x = Math.round(this.x - c.x + this.dir * 34), y = Math.round(this.y - c.y - 37), w = Math.round(this.L - 34); k.fillStyle = "#7c1c2c"; k.fillRect(this.dir > 0 ? x : x - w, y - 1, w, 5); k.fillStyle = "#ff7c88"; k.fillRect(this.dir > 0 ? x : x - w, y, w, 3); k.fillStyle = "#ffb8b8"; k.fillRect(x + this.dir * w - 3, y - 2, 7, 6); }
    this.ponto("perer", this.dorme > 0 ? 14 : this.tonto > 0 ? 13 : e === "bote" ? (this.vy < 0 ? 6 : 7) : e === "volta" ? 5 : e === "papo" ? 11 : e === "lingua" ? 10 : e === "arma" ? 5 : e === "foge" ? 15 : Math.abs(this.vx) > .1 ? Math.floor(this.an * 2) & 3 : 4, { x: c.x, y: c.y - 2 });
  }
}

// ------------------------------------------------------------------ goiamum gigante: a garra é escudo. Quando erra o golpe, ela finca no chão
class GoiamBr extends Bicho {
  constructor(x, y, o) { super(x, y, 24, 46, [2, 2.8, 3.4][J.dif]); Object.assign(this, { toca_: o && o.toca ? 1 : 0, cx: x, folga: 0, dir: (o && o.dir) || -1, largo: true }); if (this.toca_) this.est = "buraco"; }
  partes() { return this.est === "buraco" ? [] : [[this.x, this.y, 34, 46]]; }
  aberto() { return this.fora || /preso|golpe|sobe/.test(this.est); }
  levar(t, f, d) { if (this.est === "buraco") return false; if (!this.aberto() && d && d === -this.dir && /dardo|choque|raio|chute/.test(t)) { this.bloq = 12; Som.fx("ping"); J.fx(2, this.x + this.dir * 30, this.y - 30, { vida: 6 }); if (!GoiamBr.disse) { GoiamBr.disse = 1; J.aviso(P("A GARRA DO GOIAMUM É UM ESCUDO! ESPERE ELE ERRAR, OU JOGUE UMA GRANADA.", "THE LAND CRAB'S CLAW IS A SHIELD! WAIT FOR IT TO MISS, OR LOB A GRENADE.")); } return true; } return super.levar(t, f, d); }
  passo() {
    if (this.bloq > 0) this.bloq--; if (this.est === "buraco") { const j = J.jog; this.t++; if (Math.abs(j.x - this.x) < 70 && Math.abs(j.y - this.y) < 60 && j.est !== "morto" && !J.calmos) { espera_(this, "sobe"); this.dir = Math.sign(j.x - this.x) || 1; this.vy = -3.4; this.chao = false; this.y -= 2; Som.fx("pedra", .3); jorra(this.x, this.y - 4, 14, 2.6, TERRA_I, { tam: 3, vida: 36 }); } return; }
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "sobe") { this.vx = 0; this.grav(); if (this.chao && this.t > 24) espera_(this, "anda"); return; }
    if (e === "ergue") { this.vx = 0; this.grav(); if (this.t > 27 / v) { espera_(this, "golpe"); Som.fx("lanca", .4); } return; }
    if (e === "golpe") { this.vx = this.t < 5 ? this.dir * 2.4 : 0; if (this.beira(this.dir, 4)) this.vx = 0; this.grav(); const q = (j.x - this.x) * this.dir; if (this.t > 2 && this.t < 9 && q > -8 && q < 58 + j.mw && j.y > this.y - 44) { if (j.ferir(10, this.x, true)) this.pegou = 1; } if (this.t === 6) { J.trem(5); Som.fx("pedra"); jorra(this.x + this.dir * 40, this.y - 3, 10, 2.4, TERRA_I, { tam: 3, vida: 30 }); } if (this.t > 10) { espera_(this, this.pegou ? "anda" : "preso"); this.pegou = 0; this.folga = J.t + 70 / v; } return; }
    if (e === "preso") { this.vx = 0; this.grav(); if (this.t % 20 === 0) Som.fx("rangeg", .1); if (this.t > [120, 92, 74][J.dif]) { espera_(this, "anda"); this.folga = J.t + 50 / v; } return; }
    if (this.isca(160)) return; this.est = "anda"; if (this.ve(200, 60) && Math.abs(this.x - this.cx) < 220 && !J.calmos) { this.encara(dx, 14); this.vx = this.parede || this.beira(this.dir, 4) || a < 40 ? 0 : this.dir * 1.15 * v; this.grav(); this.an += Math.abs(this.vx) * .1; if (a < 74 && J.t > this.folga && this.chao && Math.abs(j.y - this.y) < 50) espera_(this, "ergue"); return; } this.raioR = 44; this.ronda(.5);
  }
  desenhar(c) { const e = this.est, x = this.x - c.x; if (e === "buraco") return spr("goiam", 10, x, this.y - c.y + 2); this.ponto("goiam", this.dorme > 0 ? 9 : this.tonto > 0 ? 8 : e === "ergue" ? (this.t < 8 ? 11 : 5) : e === "golpe" ? 6 : e === "preso" ? 7 : e === "sobe" ? 11 : this.bloq > 0 || Math.abs(J.jog.x - this.x) < 180 && !this.vx ? 4 : Math.floor(this.an * 2) & 3, { x: c.x + (e === "preso" && this.t & 4 ? 1 : 0), y: c.y - 3 }); }
}

// ------------------------------------------------------------------ girino gigante: vem em bando dentro da bromélia
class GiriBr extends NadaRc {
  constructor(x, y, o) { super(x, y, 20, 18, [.8, 1, 1.4][J.dif], o); this.folga = 0; this.fase = x * 13 % 60; }
  partes() { return [[this.x, this.y + 4, 30, 26]]; }
  passo() {
    if (this.parado()) return; const j = J.jog, v = vel_(), dx = j.x - this.x, dy = j.y - 10 - (this.y - 8), casa = j.nada && j.x > this.x0 - 90 && j.x < this.x1 + 90 && this.perto(this.est === "ronda" ? 120 : 210, 110);
    if (this.est === "morde") { nadarPara(this, this.vx, this.vy); this.an += .3; if (!this.pegou && Math.abs(dx) < 22 + j.mw && Math.abs(dy) < 20 && j.ferir(6, this.x)) this.pegou = 1; if (this.t > 20) { espera_(this, "volta"); } return; }
    if (this.est === "arma") { this.encara(dx, 4); nadarPara(this, -this.dir * .5, lim(dy * .04, -.6, .6)); this.an += .2; if (this.t > 22 / v) { const L = Math.hypot(dx, dy) || 1; espera_(this, "morde"); this.pegou = 0; this.dir = Math.sign(dx) || this.dir; this.vx = dx / L * 3.5 * v; this.vy = dy / L * 2.6 * v; Som.fx("nada", .3); Mar.bolha(this.x, this.y - 8); } return; }
    if (this.est === "volta") { this.vx = aprox(this.vx, -Math.sign(dx) * 1.2, .1); this.vy = aprox(this.vy, dy > 0 ? -.8 : .8, .06); nadarPara(this, this.vx, this.vy); if (Math.abs(this.vx) > .3) this.dir = Math.sign(this.vx); this.an += .1; if (this.t > 84 / v) espera_(this, casa ? "cerca" : "ronda"); return; }
    if (this.est === "cerca") { if (!casa) return espera_(this, "ronda"); this.encara(dx, 10); const g = J.t * .03 + this.fase; this.vx = aprox(this.vx, lim((j.x + Math.cos(g) * 74 - this.x) * .05, -1.7, 1.7) * v, .1); this.vy = aprox(this.vy, lim((j.y + Math.sin(g) * 34 - this.y) * .05, -1.3, 1.3), .1); nadarPara(this, this.vx, this.vy); this.an += .1; const ocupado = J.ents.some(e => e !== this && e instanceof GiriBr && /arma|morde/.test(e.est) && !e.fora && Math.abs(e.x - this.x) < 200); if (this.t > 44 / v + this.fase && !ocupado && Math.abs(dx) < 110) espera_(this, "arma"); return; }
    this.passeia(.8, 10); if (casa && this.t > 20) espera_(this, "cerca");
  }
  desenhar(c) { const e = this.est; this.ponto("girino", this.dorme > 0 ? 7 : this.tonto > 0 ? 6 : e === "morde" ? 4 : e === "arma" ? 5 : Math.floor(this.an * 1.6) & 3, { x: c.x, y: c.y + 9 }); }
}

// ------------------------------------------------------------------ a orvalhinha: planta grudenta. Prende o pé e arde
class OrvaBr {
  constructor(x, y) { Object.assign(this, { x, y, t: x % 60, longe: true, largo: true }); }
  passo() { this.t++; const j = J.jog; if (Math.abs(j.x - this.x) < 26 + j.mw && Math.abs(j.y - this.y) < 14 && j.chao && j.est !== "morto") { J.lento = .4; if (this.t % 50 === 0) { j.ferir(4, this.x + (j.x > this.x ? -4 : 4), true); Som.fx("gosma", .3); } } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -50 || x > V.W + 50) return; spr("obj_bromb", 6, x, y + 4); if (!V.tinta && this.t % 90 < 14) halo(x - 12 + this.t % 24, y - 30, 3, "#fff0f4"); }
}

// ------------------------------------------------------------------ o caramujo da Mata Atlântica, do tamanho de um caminhão. Quem sobe na casca ganha carona
class CaracBr {
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, x1: o.ate * T, pw: 40, pa: 138, dx: 0, dy: 0, an: 0, sus: 0, fora_: 0, plataforma: true, troca: true, largo: true, sempre: true }); if (J.jog && J.jog.x > o.ate * T + 30) this.x = this.x1; }
  partes() { return [[this.x - 8, this.y, 92, 132]]; }
  levar(t) { if (this.sus <= 0) { Som.fx("gosma"); if (!CaracBr.disse) { CaracBr.disse = 1; J.aviso(P("ELE SE ASSUSTOU E ENTROU NA CASCA. ESPERE UM POUCO, ELE É MANSO.", "IT GOT SCARED AND HID IN ITS SHELL. GIVE IT A MOMENT, IT IS GENTLE.")); } } this.sus = 110; return /dardo|raio/.test(t); }
  passo() {
    const j = J.jog, em = j.plat === this, x = this.x; if (this.sus > 0) this.sus--; else if (em) { this.fora_ = 0; if (this.x < this.x1) { this.x = Math.min(this.x1, this.x + 1.15); if (this.x === x + 1.15 && !this.foi) { this.foi = 1; J.aviso(P("O ARUÁ-DO-MATO GIGANTE! ELE LEVA A GENTE POR CIMA DAS PLANTAS GRUDENTAS.", "THE GIANT ATLANTIC FOREST SNAIL! IT CARRIES US OVER THE STICKY PLANTS.")); } } } else if (++this.fora_ > 80 && this.x > this.x0 && j.x < this.x - 100) this.x = Math.max(this.x0, this.x - 3);
    this.dx = this.x - x; this.an += Math.abs(this.dx) * .035; if (this.dx && J.t % 26 === 0) Som.fx("gosma", .06);
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -200 || x > V.W + 200) return; if (this.dx && !V.tinta) { V.c.fillStyle = "rgba(216,255,232,.4)"; V.c.fillRect(Math.round(this.x0 - 90 - c.x), Math.round(y + 1), Math.round(this.x - this.x0), 2); } const s = this.sus; spr("carac", s > 0 ? (s > 96 || s < 16 ? 2 : 3) : Math.floor(this.an) & 1, x, y + 4, false); if (!V.tinta && J.jog.plat !== this && Math.abs(this.x - this.x0) < 3 && J.t & 16 && Math.abs(J.jog.x - this.x) < 230) J.seta(Math.round(x), Math.round(y - 172), true); }
}

// ------------------------------------------------------------------ emboscada: a mata fecha e vêm duas ondas
class CercoBr {
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, on: o.ondas, i: -1, t: 0, est: 0, vivos: [], sempre: true, largo: true }); }
  passo() {
    this.t++; const j = J.jog; if (this.est === 0) { if (j.x < this.x0 + 90 || j.x > this.x1 || Math.abs(j.y - this.y) > 60 || !j.chao || J.chefe) return; this.est = 1; J.trava = [this.x0, this.x1]; this.t = 0; J.aviso(P("A MATA FICOU QUIETA... EMBOSCADA!", "THE FOREST WENT SILENT... AMBUSH!")); return; }
    if (this.est === 2) return; this.vivos = this.vivos.filter(e => !e.morto && !e.fora && e.y < J.mapa.h * T); if (this.vivos.length || this.t < 50) return; this.i++; this.t = 0; if (this.i >= this.on.length) { this.est = 2; J.trava = null; Som.jingle("chefe"); J.novo(new Item((this.x0 + this.x1) / 2, J.cam.y + 20, 7, { cai: 1 })); J.aviso(P("CAMINHO LIVRE!", "THE WAY IS CLEAR!")); this.morto = true; return; }
    for (const [k, lado] of this.on[this.i]) { const X = lado < 0 ? this.x0 + 20 : this.x1 - 20, e = k === "g" ? new GafaBr(X, this.y - 130, { dir: -lado, raio: 500 }) : k === "p" ? new PererBr(X, this.y - 120, { dir: -lado }) : new GoiamBr(X - lado * 30, this.y, { dir: -lado }); if (k === "o") { espera_(e, "sobe"); e.vy = -4; e.y -= 2; jorra(X, this.y - 4, 16, 2.6, TERRA_I, { tam: 3, vida: 36 }); } else { espera_(e, k === "g" ? "pula" : "bote"); e.vx = -lado * 2; e.chao = false; } e.cx = (this.x0 + this.x1) / 2; this.vivos.push(J.novo(e)); }
    Som.fx("perer"); Som.fx("asa");
  }
  desenhar() { }
}

// ------------------------------------------------------------------ miudezas: escorregador, ar nas pétalas, moradores e gotas
class EscorBr { // folha molhada: quem pisa desce
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, longe: true, largo: true }); }
  passo() { const j = J.jog, m = J.mapa; if (j.x < this.x0 || j.x > this.x1 || !j.chao || j.nada || Math.abs(j.y - this.y) > 190) return; if (!m.cheio(j.x + j.mw + 4, j.y - 24)) j.x += 1.7; if (J.t % 5 === 0) J.fx(0, j.x - 6, j.y - 2, { cor: escolha(LODO_BR), tam: 2, vx: -1, vy: -1, g: .1, vida: 18 }); if (J.t % 22 === 0) Som.fx("asa", .05); }
  desenhar() { }
}
class ArBr extends ArP { // bolsa de ar presa na pétala
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -40 || x > V.W + 40) return; spr("obj_bromb", 1, x, y + 3); if (V.tinta) return; halo(x, y - 28, 13 + Math.sin(J.t * .06) * 2, "#d8fff0"); if (J.mapa.nado && J.jog.ar < 45 && J.t & 16) J.seta(Math.round(x), Math.round(y - 62), true); }
}
class VidaBr {
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k, x0: x, y0: y, t: x * 7 % 200 | 0, dir: x & 1 ? 1 : -1, est: 0, vy: 0, largo: true, longe: true }); if (/salam/.test(o.k)) this.luz = [0, -8, 62]; }
  passo() {
    this.t++; const j = J.jog, a = Math.abs(j.x - this.x), b = Math.abs(j.y - this.y), k = this.k, t = this.t;
    if (/salam/.test(k)) { if (t % 240 < 150) { this.x += this.dir * .35; if (Math.abs(this.x - this.x0) > 36) this.dir = Math.sign(this.x0 - this.x); } return; }
    if (k === "ra") { if (!this.est && a < 46 && b < 40) { this.est = 1; this.vy = -3.2; this.dir = Math.sign(this.x - j.x) || 1; Som.fx("sapo", .1); } if (this.est) { this.vy += .22; this.y += this.vy; this.x += this.dir * 1.5; if (this.y >= this.y0) { this.y = this.y0; this.est = 0; if (Math.abs(this.x - this.x0) > 40) this.x0 = this.x; if (J.mapa.piso(this.x + this.dir * 40, this.y - 8, this.y + 8, true, true) == null) this.dir *= -1; } } return; }
    if (k === "gota") { if (t % 170 === 0) { this.y = this.y0; this.vy = 0; } if (this.vy != null) { this.vy += .12; this.y += this.vy; const p = J.mapa.piso(this.x, this.y - this.vy - 1, this.y, true, true); if (p != null || this.y > this.y0 + 260) { if (this.y < this.y0 + 260) { jorra(this.x, p, 5, 1.4, LODO_BR, { tam: 1, vida: 18 }); if (a < 160) Som.fx("ping", .04); } this.vy = null; } } return; }
    this.x = this.x0 + Math.sin(t * .012 + this.x0) * 54; this.y = this.y0 + Math.sin(t * .05) * 10 + (k === "beija" ? Math.sin(t * .4) * 1.5 : 0); this.dir = Math.cos(t * .012 + this.x0) > 0 ? 1 : -1;
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, t = this.t, k = this.k; if (x < -40 || x > V.W + 40) return; const q = k === "salamv" ? t >> 4 & 1 : k === "salama" ? 2 + (t >> 4 & 1) : k === "borba" ? 4 + (t >> 3) % 3 : k === "borbl" ? 7 : k === "beija" ? 8 + (t >> 1 & 1) : k === "ra" ? 10 + this.est : k === "libel" ? 12 + (t >> 1 & 1) : k === "besour" ? 14 : 15; if (k === "gota" && this.vy == null) return; spr("fauna_brom", q, x, y + 3, this.dir < 0); if (/salam/.test(k) && !V.tinta && Math.abs(J.jog.x - this.x) < 220) halo(x, y - 6, 9 + Math.sin(t * .05) * 2, k === "salama" ? "#58c8ff" : "#ff9c58"); }
}

// ------------------------------------------------------------------ chefão: Beelzebufo, o sapo do fim do tempo dos dinossauros, agora com espinhos
Object.assign(FERA, { beelz: { mw: 46, alt: 92, res: 1e9, v: 0, cor: 0, dano: 13, cab: [52, 78], corpo: 74, vida: [50, 62, 60], couro: .65, voz: "beelz", voz2: "beelz2", nome: P("BEELZEBUFO", "BEELZEBUFO"), q: CHQ } });
class EspBr { // o espinho atirado: voa reto, cai um pouco e finca no chão
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true, sempre: true, dardoMau: 1 }); }
  passo() { this.t++; if (this.fin) { if (this.t > 90) this.morto = true; return; } this.vy += .035; this.x += this.vx; this.y += this.vy; const j = J.jog; if (j.est !== "morto" && Math.abs(j.x - this.x) < 9 + j.mw && this.y > j.y - j.alt && this.y < j.y) { if (j.ferir(7, this.x)) { this.morto = true; return; } } const p = J.mapa.piso(this.x, this.y - Math.max(2, this.vy) - 2, this.y + 1, false, true); if (p != null) { this.y = p; this.fin = 1; this.t = 0; Som.fx("dardo", .1); } else if (this.t > 200) this.morto = true; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.fin) return spr("beelz", 27, x, y + 5, false, { alfa: this.t > 60 && this.t & 2 ? .3 : 1 }); spr("beelz", 26, x, y + 5, false, { giro: Math.atan2(this.vy, this.vx) }); }
}
class GiriPu { // girino que pula para fora da poça
  constructor(x, y, k) { Object.assign(this, { x, y, y0: y, t: -(k || 0), vy: 0, sempre: true, largo: true, proj: true, dir: Math.sign(J.jog.x - x) || 1 }); }
  partes() { return this.vy ? [[this.x, this.y + 6, 22, 26]] : []; }
  levar() { if (!this.vy) return false; this.morto = true; jorra(this.x, this.y - 8, 10, 2, LODO_BR, { tam: 2, vida: 26 }); Som.fx("gosma"); return true; }
  passo() { this.t++; if (this.t < 0) return; if (this.t < 40) { if (this.t % 6 === 0) { J.fx(12, this.x + sorte(-8, 8), this.y0); Som.fx("bolha", .06); } return; } if (this.t === 40) { this.vy = -6; this.vx = lim((J.jog.x - this.x) / 60, -.8, .8); J.fx(13, this.x, this.y0); Som.fx("splash", .3); } this.vy += .24; this.y += this.vy; this.x += this.vx; const j = J.jog; if (Math.abs(j.x - this.x) < 15 + j.mw && this.y > j.y - j.alt - 4 && this.y - 20 < j.y && j.est !== "morto") j.ferir(7, this.x); if (this.y > this.y0 + 4) { this.morto = true; J.fx(13, this.x, this.y0); Som.fx("splash", .2); } }
  desenhar(c) { if (this.t < 40) return; spr("girino", this.vy < 0 ? 4 : 5, this.x - c.x, this.y - c.y, this.vx < 0, { giro: lim(this.vy * .16, -1.1, 1.1) * (this.vx < 0 ? -1 : 1) }); }
}
class BeelzBr extends Chefao {
  constructor(x, y, o) { super(x, y, "beelz", { caiu: P("O BEELZEBUFO DORMIU! ATÉ A CACHOEIRA PARECE MAIS CALMA.", "BEELZEBUFO IS ASLEEP! EVEN THE WATERFALL SOUNDS CALMER.") }); Object.assign(this, { y0: y, B: o.B.map(q => q * T), H: 74, calma: 46, margem: 84, semCauda: 1, lascas: FOLHA_BR, largo: true, sempre: true, pol: null, seq: -1, olho: .8, gafT: 200 }); }
  grav() { if (this.pol != null) { this.vx = this.vy = 0; this.y = this.y0 - this.H; this.chao = true; return; } this.vy = Math.min(8, this.vy + .28); this.x += this.vx; this.y += this.vy; this.chao = this.y >= this.y0; if (this.chao) { this.y = this.y0; this.vy = 0; } }
  acorda() { this.escondido = false; this.x = this.B[1]; this.y = this.y0 - 420; this.vy = 0; this.dir = -1; espera_(this, "entra"); }
  partes() { const e = this.est; if (/entra|some/.test(e)) return []; if (e === "costas") return [[this.x, this.y, 60, 104]]; return [[this.x, this.y, 58, e === "infla" ? 112 : /cansa/.test(e) ? 70 : 90]]; }
  levar(t, f, d) { if (this.est === "costas" && this.vd > 0) { this.est = "volta"; const ok = super.levar(t, Math.min(f, 3) * .85, d); if (this.est === "volta") this.est = "costas"; return ok; } if (this.est === "tonta") f = Math.min(f, 3) * .85; else if (this.est === "cansa") f *= 1.25; const p = this.pol, ok = super.levar(t, f, d); if (ok && p != null && (this.est === "tonta" || this.vd <= 0)) { this.pol = null; this.vy = 0; this.vx = 0; } return ok; }
  aoRugir() { this.pol = null; const m = (J.trava[0] + J.trava[1]) / 2, x = J.jog.x < m ? m + 120 : m - 120; if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item(x, J.cam.y + 16, 7, { cai: 1 })); J.novo(new Item(m, J.cam.y + 10, 0, { cai: 1 })); J.aviso(P("ELE CHAMOU OS GIRINOS! OLHE AS BOLHAS NA POÇA.", "HE CALLED THE TADPOLES! WATCH FOR BUBBLES IN THE POND.")); } if (this.furia === 2 && !this.deu2) { this.deu2 = 1; J.novo(new Item(x, J.cam.y + 12, 1, { cai: 1 })); J.novo(new Item(m, J.cam.y + 4, 20, { cai: 1 })); J.novo(new Item(m + 40, J.cam.y + 4, 7, { cai: 1 })); } }
  passo() {
    if (this.vd > 0 && !/entra|espera/.test(this.est)) { muniCai(this); if (--this.gafT < 0) { this.gafT = [330, 400, 460][J.dif]; const n = J.ents.filter(e => e instanceof GafaBr && !e.morto && e.x > J.trava[0] - 60 && e.x < J.trava[1] + 60).length; if (n < 1) { const l = J.jog.x < (J.trava[0] + J.trava[1]) / 2 ? -1 : 1, g = new GafaBr(l < 0 ? J.trava[0] + 10 : J.trava[1] - 10, this.y0 - 150, { isca: 1, dir: -l }); espera_(g, "pula"); g.vx = -l * 1.6; g.chao = false; J.novo(g); if (!this.disseG) { this.disseG = 1; J.aviso(P("UM GAFANHOTO! SE O SAPO ENGOLIR ELE, ENGASGA.", "A GRASSHOPPER! IF THE FROG SWALLOWS IT, HE WILL CHOKE.")); } } } }
    super.passo();
  }
  escolhe(a) { const L = [["lingua", "poleiro", "infla", "esmaga"], ["poleiro", "infla", "esmaga", "coaxa", "lingua"], ["esmaga", "lingua", "barriga", "poleiro", "infla", "coaxa"]][this.furia], n = L[this.seq % L.length]; if (this.pol != null && n === "poleiro") return "infla"; return this.pol == null && a < 104 && this.seq % 3 === 1 ? "tapa" : n; }
  e_entra() { J.cena = true; J.foco = { x: this.B[1], y: this.y0 - 84 }; if (this.t < 30) { if (this.t === 4) Som.fx("beelz", .4); this.y = this.y0 - 420; return; } this.vx = 0; if (!this.pousou) { this.vy = Math.min(9, this.vy + .3); this.y += this.vy; if (this.y >= this.y0) { this.y = this.y0; this.vy = 0; this.pousou = 1; this.t = 100; J.trem(14); Som.fx("estrondo"); this.molha(); } return; } if (this.t === 124) { Som.fx("beelz"); J.trem(9); Ctl.vibra(200); J.aviso(P("BEELZEBUFO, O SAPO QUE COMIA DINOSSAURO! NA HORA DA LÍNGUA, SAIA DA LINHA.", "BEELZEBUFO, THE FROG THAT ATE DINOSAURS! WHEN THE TONGUE COMES, GET OUT OF LINE.")); } if (this.t > 190) { J.cena = false; J.foco = null; espera_(this, "anda"); } }
  q_entra() { return !this.pousou ? 5 : this.t < 108 ? 6 : this.t > 122 && this.t < 176 ? 9 : 8; }
  molha() { Som.fx("splash"); respinga(this.x, this.y0 + 4, 26, 4); for (const d of [-40, 0, 40]) J.fx(13, this.x + d, this.y0 + 4); }
  e_anda(dx, a, v) { this.vx = 0; this.grav(); if (Math.sign(dx) !== this.dir && a > 14 && this.t > 10) { this.dir = Math.sign(dx) || 1; } if (this.t > this.calma / v - this.furia * 6 && this.chao) { this.seq++; espera_(this, this.escolhe(a)); } }
  q_anda() { return this.t % 70 < 56 ? 8 : 0; }
  voa(X, Y, n, h, prox) { this.V = { x0: this.x, y0: this.y, X: lim(X, J.trava[0] + this.margem, J.trava[1] - this.margem), Y, n, h, prox }; this.dir = Math.sign(this.V.X - this.x) || this.dir; this.pol = null; espera_(this, "voo"); Som.fx("sapo"); Som.fx("beelz2", .4); }
  e_poleiro(dx, a, v) { this.vx = 0; this.grav(); if (this.t > 20 / v) { const L = this.B.slice().sort((p, q) => Math.abs(q - J.jog.x) - Math.abs(p - J.jog.x)), X = Math.abs(L[0] - this.x) < 30 ? L[1] : L[0]; this.voa(X, this.y0 - this.H, 46, 96, "pousa"); } }
  q_poleiro() { return 1; }
  e_esmaga(dx, a, v) { this.vx = 0; this.grav(); if (this.t === 2) this.alvoX = J.jog.x; if (this.t < 26) this.alvoX = J.jog.x; if (this.t > 34 / v) this.voa(this.alvoX, this.y0, Math.round(54 / v), 120, "bate"); }
  q_esmaga() { return 1; }
  e_barriga(dx, a, v) { this.vx = 0; this.grav(); if (this.t > 34 / v) { this.pol = null; espera_(this, "some"); this.vy = -9; Som.fx("sapo"); Som.fx("beelz"); if (!this.disseB) { this.disseB = 1; J.aviso(P("ELE VAI CAIR DE COSTAS! SAIA DA MARCA.", "HE IS GOING TO LAND ON HIS BACK! GET OFF THE MARK.")); } } }
  q_barriga() { return 1; }
  e_some(dx, a, v, j) { const N = Math.round(84 / v); if (this.t < 34) { this.y -= 9; return; } this.y = this.y0 - 500; if (this.t < N) this.x = lim(j.x, J.trava[0] + this.margem, J.trava[1] - this.margem); if (this.t > N + 22) { espera_(this, "tomba"); this.y = this.y0 - 330; this.vy = 4; } }
  q_some() { return 3; }
  e_tomba(dx, a, v, j) { this.vy += .34; this.y += this.vy; if (Math.abs(j.x - this.x) < 56 + j.mw && j.y > this.y - 90 && j.y - j.alt < this.y) j.ferir(14, this.x, true); if (this.y >= this.y0) { this.y = this.y0; this.vy = 0; J.trem(16); Ctl.vibra(160); Som.fx("estrondo"); this.molha(); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 50, this.y, d, { dano: 8, v: 2.4 * v, vida: 46 })); espera_(this, "costas"); if (!this.disseC) { this.disseC = 1; J.aviso(P("OS ESPINHOS FINCARAM NO CHÃO! ATIRE NA BARRIGA!", "HIS SPINES ARE STUCK IN THE GROUND! SHOOT THE BELLY!")); } } }
  q_tomba() { return 23; }
  e_costas() { this.vx = 0; if (this.t % 24 === 0) Som.fx("beelz2", .2); if (this.t > [190, 150, 126][J.dif]) { this.voa(this.x + this.dir * 40, this.y0, 30, 40, "cai"); } }
  q_costas() { return 23; }
  e_voo(dx, a, v, j) { const q = this.V, u = Math.min(1, this.t / q.n); this.x = q.x0 + (q.X - q.x0) * u; this.y = q.y0 + (q.Y - q.y0) * u - q.h * 4 * u * (1 - u); this.vx = 0; this.vy = 0; if (u > .5 && q.prox === "bate" && Math.abs(j.x - this.x) < 50 + j.mw && j.y > this.y - 60 && j.y - j.alt < this.y) j.ferir(this.f.dano, this.x, true); if (u >= 1) { if (q.prox === "pousa") { this.pol = 1; Som.fx("palha"); jorra(this.x, this.y, 14, 2.2, [...FOLHA_BR, ...FLOR_BR], { tam: 3, vida: 40 }); espera_(this, "pousa"); } else { J.trem(12); Som.fx("estrondo", .5); this.molha(); if (q.prox === "bate") for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 46, this.y, d, { dano: 8, v: 2.4 * v, vida: 40 })); if (this.furia > 1 && q.prox === "bate") this.girinos(2); espera_(this, "cansa"); } } }
  q_voo() { const u = this.t / this.V.n; return u < .14 ? 1 : u < .3 ? 2 : u < .52 ? 3 : u < .7 ? 4 : 5; }
  e_pousa() { this.vx = 0; this.grav(); if (this.t > 16) { this.dir = Math.sign(J.jog.x - this.x) || this.dir; espera_(this, "infla"); } }
  q_pousa() { return this.t < 9 ? 6 : 7; }
  e_infla(dx, a, v) { this.vx = 0; this.grav(); const K = Math.round(52 / v); if (this.t === 3) { Som.fx("inflavel"); if (!this.disseE) { this.disseE = 1; J.aviso(P("ELE ESTUFOU: LÁ VÊM OS ESPINHOS!", "HE PUFFED UP: HERE COME THE SPINES!")); } } if (this.t < K - 8 && Math.sign(dx) !== this.dir && a > 20) this.dir = Math.sign(dx); if (this.t === K) { Som.fx("estoura"); J.trem(6); const N = [3, 5, 5][this.furia], y = this.y - 74, b = Math.atan2(J.jog.y - 24 - y, J.jog.x - this.x); for (let i = 0; i < N; i++) { const g = b + (i - (N - 1) / 2) * .4; J.novo(new EspBr(this.x + Math.cos(g) * 46, y + Math.sin(g) * 34, Math.cos(g) * 2.6, Math.sin(g) * 2.6)); } espera_(this, "cansa"); this.t = -16; } }
  q_infla() { return this.t < 12 ? 8 : 13; }
  e_cansa() { this.vx = 0; this.grav(); if (this.t > [58, 44, 36][J.dif]) { if (this.pol != null && this.t > 60) { this.voa(this.x + this.dir * 90, this.y0, 40, 60, "cai"); return; } espera_(this, "anda"); } }
  q_cansa() { return this.dor > 0 ? 16 : 14; }
  boca_() { return [this.x + this.dir * 62, this.y - 66]; }
  e_lingua(dx, a, v, j) {
    this.vx = 0; this.grav(); const K = Math.round(40 / v), t = this.t; if (t < K - 12) { if (Math.sign(dx) !== this.dir && a > 14) this.dir = Math.sign(dx) || this.dir; this.mira = [j.x, j.y - 22]; } if (t === 3) Som.fx("beelz2"); if (t < K) { this.L = 0; return; }
    if (t === K) { const [bx, by] = this.boca_(), X = (this.mira[0] - bx) * this.dir < 20 ? bx + this.dir * 40 : this.mira[0], g = Math.atan2(this.mira[1] - by, X - bx); this.g = this.dir > 0 ? lim(g, -.5, 1) : g > 0 ? Math.max(g, Math.PI - 1) : Math.min(g, -Math.PI + .5); this.pegou = 0; Som.fx("lanca"); } const M = 236, n = t - K; this.L = n < 13 ? n * 20 : Math.max(0, M - (n - 13) * 14); const [bx, by] = this.boca_(), px = bx + Math.cos(this.g) * this.L, py = by + Math.sin(this.g) * this.L;
    if (n < 15) { for (const e of J.ents) if (e instanceof GafaBr && !e.morto) { const q = lim(((e.x - bx) * Math.cos(this.g) + (e.y - 22 - by) * Math.sin(this.g)), 0, this.L), X = bx + Math.cos(this.g) * q, Y = by + Math.sin(this.g) * q; if (Math.hypot(e.x - X, e.y - 22 - Y) < 30) { e.morto = true; this.engole = 1; this.t = K + 13; Som.fx("gosma"); break; } } if (!this.engole && !this.pegou) { const q = lim((j.x - bx) * Math.cos(this.g) + (j.y - j.alt / 2 - by) * Math.sin(this.g), 0, this.L), X = bx + Math.cos(this.g) * q, Y = by + Math.sin(this.g) * q; if (Math.abs(j.x - X) < 8 + j.mw && Y > j.y - j.alt - 3 && Y < j.y + 3 && j.ferir(11, this.x, true)) { this.pegou = 1; this.t = K + 13; } } }
    if (this.pegou && n > 12 && this.L > 50 && !J.mapa.cheio(j.x - this.dir * (j.mw + 5), j.y - 20)) j.x -= this.dir * 3.4; if (this.L <= 0) { if (this.engole) { this.engole = 0; this.pol = null; espera_(this, "tonta"); this.t = -70; Som.fx("beelz2"); J.aviso(P("ENGASGOU COM O GAFANHOTO! É AGORA!", "HE CHOKED ON THE GRASSHOPPER! NOW!")); } else espera_(this, "cansa"); }
  }
  q_lingua() { return this.t < 40 / (vel_() * (1 + this.furia * .09)) ? 10 : this.L > 20 ? 11 : 12; }
  e_tapa(dx, a, v, j) { this.vx = 0; this.grav(); const K = Math.round(26 / v); if (this.t === 1) this.dir = Math.sign(dx) || this.dir; if (this.t === K) { Som.fx("tapa"); const q = (j.x - this.x) * this.dir; if (q > 0 && q < 104 + j.mw && j.y > this.y - 70) j.ferir(10, this.x, true); } if (this.t > K + 24) espera_(this, "anda"); }
  q_tapa() { return this.t < Math.round(26 / (vel_() * (1 + this.furia * .09))) ? 10 : 15; }
  girinos(n) { const [A, B] = J.trava; for (let i = 0; i < n; i++) J.novo(new GiriPu(lim(J.jog.x + (i - (n - 1) / 2) * 88 + sorte(-14, 14), A + 24, B - 24), this.y0 + 2, i * 12)); }
  e_coaxa() { this.vx = 0; this.grav(); if (this.t === 14) { Som.fx("beelz"); J.trem(8); this.girinos(1 + this.furia); } if (this.t > 78) espera_(this, "anda"); }
  q_coaxa() { return this.t > 10 && this.t < 58 ? 9 : 8; }
  desenhar(c) {
    const e = this.est; if (e === "espera" || this.escondido) return; if (V.tinta) return super.desenhar(c); const k = V.c, X = this.x - c.x, Y0 = Math.round(this.y0 - c.y);
    if (/voo|some|tomba/.test(e) || e === "entra" && !this.pousou || e === "esmaga") { const W = e === "some" && this.t < 34 ? 0 : 54, x = Math.round((e === "voo" ? this.V.X : e === "esmaga" ? this.alvoX || this.x : this.x) - c.x), y = e === "voo" && this.V.prox === "pousa" ? null : Y0; if (W && y != null && J.t & 4) { k.fillStyle = "#ff5a34"; for (let s = -W; s < W; s += 18) k.fillRect(x + s, y - 2, 11, 2); } } if (e === "some" && this.t >= 34) return;
    if (e === "lingua" && this.L > 4) { const [bx, by] = this.boca_(), g = this.g, x0 = bx - c.x, y0 = by - c.y; for (let d = 0; d < this.L - 30; d += 26) spr("beelz", 25, x0 + Math.cos(g) * (d + 14), y0 + Math.sin(g) * (d + 14) + 7, false, { giro: g }); const d = Math.max(0, this.L - 18); spr("beelz", 24, x0 + Math.cos(g) * d, y0 + Math.sin(g) * d + 12, false, { giro: g }); }
    super.desenhar(c); if (/lingua|infla|tapa/.test(e) && this.t < 34 && J.t & 4) txt("!", X + this.dir * 40, this.y - c.y - 128, "verm", 2, "c");
  }
}

const jaFoiBr = (e, f) => jaPassou(e, f) || new Nada_();
Object.assign(CRIAR, {
  folhabr: e => new FolhaBr(e.X, e.Y, e), gafabr: e => new GafaBr(e.X, e.Y, e), gafamo: e => new GafaMo(e.X, e.Y, e), brotobr: e => new BrotoBr(e.X, e.Y), pererbr: e => new PererBr(e.X, e.Y, e), goiambr: e => new GoiamBr(e.X, e.Y, e), giribr: e => new GiriBr(e.X, e.Y, e), orvabr: e => new OrvaBr(e.X, e.Y), caracbr: e => new CaracBr(e.X, e.Y, e), cercobr: e => jaFoiBr(e, () => new CercoBr(e.X, e.Y, e)), escorbr: e => new EscorBr(e.X, e.Y, e), arbr: e => new ArBr(e.X, e.Y, e), vidabr: e => new VidaBr(e.X, e.Y, e)
});

// ------------------------------------------------------------------ os fundos
const voaBr = LONGE_M([[140, 0, 1, .5], [420, 1, 1, -.4], [700, 2, 1, .4], [980, 0, 1, -.5], [1240, 1, 1, .6], [1500, 2, 1, -.4]], null, 90, (X, y, q, e, v, t, x) => spr("fauna_brom", [4 + (t >> 3) % 3, 8 + (t >> 1 & 1), 12 + (t >> 1 & 1)][q], X, y + x % 40 + Math.sin(t * .04 + x) * 12, v < 0));
const nuvemBr = LONGE_M([[260, 0, .5, -1.6], [310, 1, .42, -1.6], [352, 0, .46, -1.6], [1100, 1, .5, 1.5], [1150, 0, .44, 1.5]], "#6c8c74", 56, (X, y, q, e, v, t, x) => spr("gafan", t + x >> 2 & 1 ? 3 : 2, X, y + Math.sin(t * .05 + x) * 9, v < 0, { esc: e }));
PECAS.brom = ["meio2_brom", [[2, 35, 115, 91]], [[119, 0, 55, 60], [119, 60, 43, 66]], [[184, 12, 24, 50], [163, 62, 54, 20], [163, 82, 59, 44]], [[217, 10, 122, 44], [217, 54, 92, 28], [231, 82, 78, 44]], [[328, 48, 55, 34], [309, 82, 74, 44]], [[379, 12, 99, 50], [379, 62, 92, 32], [386, 94, 77, 32]], [[472, 62, 79, 32], [463, 94, 88, 32]]];
{ const L = [["pano", "pano_brom", { y: -28, vy: .05 }], ["faz", nuvemBr], ["faz", voaBr], ["solta", "brom", { v: .44, base: 168, vy: .5, vao: [70, 190] }], ["nevoa", "rgba(216,240,224,.10)"]];
  Object.assign(CENARIOS, { brom: { chao: 40, l: L }, bromal: { chao: 31, l: L }, dentro: { chao: 48, l: [["pano", "pano_dentro", { y: -28, vy: .05 }]] }, queda: { chao: 40, l: [["pano", "pano_queda", { y: -28, vy: .05 }], ["faz", voaBr], ["solta", "brom", { v: .44, base: 168, vy: .5, vao: [150, 330] }], ["nevoa", "rgba(224,248,255,.14)"]] } }); }

Object.assign(CONSTRUIR, {
  brom() {
    GafaBr.disse = PererBr.disse = GoiamBr.disse = CaracBr.disse = 0; J.mamfi = null; const W = 562, H = 66, A = 40, R = 31, Q = 26, LUTA = [476, 526], m = new Mapa(W, H, "brom"); m.ini = [4, A]; m.fim = [552, A]; m.cor = ["#14301c", "#4c9c4c", "#ffd8c0"]; m.cacos = FOLHA_BR; m.quebra = "brom"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: 140, terra: "brom", cen: "brom" }, { x0: 140, x1: 202, terra: "folha", cen: "dentro", mescla: 60 }, { x0: 202, x1: 267, terra: "brom", cen: "brom", mescla: 60 }, { x0: 267, x1: 306, terra: "brom", cen: "bromal", mescla: 80 }, { x0: 306, x1: 388, terra: "folha", cen: "dentro", mescla: 60 }, { x0: 388, x1: 446, terra: "brom", cen: "bromal", mescla: 60 }, { x0: 446, x1: W, terra: "brom", cen: "queda", mescla: 140 }];
    m.metas = [[24, A], [50, 38], [70, A], [98, 38], [127, A], [142, R], [156, 44], [171, 50], [188, 44], [198, R], [208, A], [218, 32], [268, R], [294, R], [306, Q], [316, 40], [328, 51], [343, 36], [355, 44], [368, 53], [377, 40], [383, Q], [394, R], [432, R], [456, A], [470, A], [552, A, "arena"]];
    m.terreno([[0, A], [28, A], [32, 38], [54, 38], [58, A], [72, A]]).fosso(72, 94, A + 1).terreno([[94, 38], [103, 38]]).fosso(103, 124, A + 1).terreno([[124, A], [140, A]]).terreno([[140, R], [144, R]]).terreno([[144, 48], [150, 48], [154, 52], [190, 52], [194, 48], [196, 48]]).terreno([[196, R], [201, R]]).terreno([[201, A], [267, A]]).terreno([[267, R], [304, R]]).terreno([[304, Q], [309, Q]]);
    m.terreno([[309, 46], [314, 46], [322, 54], [339, 54]]).terreno([[339, 38], [348, 38]]).terreno([[348, 54], [374, 54], [380, 48], [381, 48]]).terreno([[381, Q], [386, Q]]).terreno([[386, R], [400, R]]).fosso(400, 429, R + 6).terreno([[429, R], [446, R], [455, A], [482, A]]).terreno([[482, A], [483, A + 1], [519, A + 1], [520, A], [W, A]]);
    m.bloco(164, R, 14, 15); m.bloco(322, Q, 12, 20); m.bloco(338, Q, 14, 7); m.bloco(358, Q, 12, 23); m.vau(482, 520, A, 1); for (const a of m.aguas) a.cor = ["#1c6470", "#3ca4a4", "#e0fff8"];

    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), b = de("bromb"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, folha = (x, y, w) => m.plat(x, y, w || 7, "brom"), aviso = (x, y, raio, a, c) => e("aviso", x, y, { raio, txt: P(a, c) }), vida = l => { for (const [k, x, y] of l) e("vidabr", x, y, { k }); }, pende = l => { for (const [x, y] of l) o(4, x, y, { topo: true }); };

    // 1. a mata das bromélias
    b(2, 7, A + .1); aviso(8, A, 60, "UAU. BROMÉLIA DO TAMANHO DE PRÉDIO!", "WOW. BROMELIADS AS BIG AS BUILDINGS!"); o(0, 17, A + .2); o(5, 23, A - .4); it([[13, A, 0], [21, A, 11]]); vida([["borba", 15, 35], ["beija", 26, 33], ["ra", 19, A], ["salamv", 11, A], ["borbl", 38, 32], ["libel", 48, 32], ["besour", 44, 38], ["gota", 30, 32], ["gota", 60, 33]]);
    e("gafabr", 30, 39, { dir: 1 }); folha(35, 35); it([[38.5, 35, 17]]); e("goiambr", 43, 38, {}); o(3, 48, 38.2); folha(50, 33, 7); e("pererbr", 53.6, 33.5, { teto: 1 }); it([[53.5, 33, 11], [51, 38, 0]]); o(1, 57, 39.2); e("goiambr", 62, A, { toca: 1 }); e("gafabr", 67, A, {}); it([[64, A, 0], [70, A, 11]]); o(6, 59.5, A + .1);
    // 2. folhas sobre o abismo
    aviso(70, A, 26, "PULE DE FOLHA EM FOLHA. SE UM GAFANHOTO POUSAR, SAIA LOGO!", "JUMP FROM LEAF TO LEAF. IF A GRASSHOPPER LANDS, MOVE ON!"); e("posto", 71, A); for (const [x, y] of [[77, 39], [84.6, 37], [107.6, 37], [118, 39]]) e("folhabr", x, y, { vira: x > 90 }); e("gafabr", 84.6, 37, {}); it([[77, 36, 11], [84.6, 33, 11], [98, 38, 7], [107.6, 33, 11], [118, 36, 0]]); o(0, 96, 38.2); e("pererbr", 101, 38, {}); e("folhabr", 112.8, 34.4, {}); e("gafabr", 118, 39, {}); e("gafabr", 122, 28, { raio: 210 }); vida([["borba", 80, 33], ["libel", 90, 33], ["borbl", 105, 31], ["beija", 115, 30]]); pende([[94.4, 38.4], [102.4, 38.4]]);
    // 3. a primeira bromélia por dentro
    e("posto", 126, A); it([[128, A, 0]]); o(1, 131, A + .1); folha(130, 37, 5); folha(134, 34, 5); it([[136.5, 34, 11]]); e("goiambr", 134, A, { dir: -1 }); vida([["ra", 142, R], ["borba", 137, 29]]); aviso(141, R, 22, "TEM UMA LAGOA DENTRO DA BROMÉLIA! MERGULHE.", "THERE IS A POND INSIDE THE BROMELIAD! DIVE IN.");
    const AGUA_BR = [[2, "rgba(40,132,60,.30)"], [60, "rgba(16,92,60,.22)"], [130, "rgba(6,60,48,.22)"]]; e("lagoaec", 170, 33, { x0: 143, x1: 197, n: 33, cor: AGUA_BR, risco: ["#f0ffd8", "#7cc84c"], facho: "rgba(248,255,160,.08)", txt: P("GIRINOS GIGANTES! ELES VÊM EM BANDO.", "GIANT TADPOLES! THEY COME IN SWARMS.") });
    it([[148, 44, 11], [157, 50, 0], [171, 50, 11], [185, 50, 17], [192, 42, 11]]); e("arbr", 160, 52, { h: 9 }); e("arbr", 181, 52, { h: 9 }); e("giribr", 156, 42, { x0: 148, x1: 163 }); e("giribr", 160, 46, { x0: 150, x1: 163, dir: -1 }); e("giribr", 172, 49, { x0: 164, x1: 178 }); e("giribr", 184, 44, { x0: 179, x1: 194 }); e("giribr", 189, 47, { x0: 179, x1: 194, dir: -1 }); vida([["salamv", 167, 52], ["salama", 175, 52], ["salamv", 187, 52]]); o(7, 153.6, 52); o(5, 178, 51.6);
    // 4. carona no caramujo
    e("goiambr", 208, A, { dir: -1 }); o(0, 205, A + .2); e("posto", 211, A); it([[203, A, 0], [213, A, 7]]); aviso(212, A, 40, "É UM CARAMUJO? SUBA PELAS FOLHAS E PULE NA CASCA!", "IS THAT A SNAIL? CLIMB THE LEAVES AND JUMP ON THE SHELL!"); folha(212, 37, 6); folha(216, 34, 5); folha(212, 31, 5); it([[214.5, 31, 11]]); e("caracbr", 226, A, { ate: 259 }); for (let x = 237; x < 266; x += 3.4) e("orvabr", x, A, {});
    folha(231, 28, 5); it([[233.5, 28, 17], [240, 27, 11], [246, 27.4, 0], [252, 27, 11], [257, 27.4, 11]]); e("gafabr", 262, A, { raio: 330 }); folha(242, 26, 7); e("pererbr", 246, 26.6, { teto: 1 }); pende([[231, 28.2], [235.6, 28.2], [242.6, 26.2]]); vida([["borba", 230, 25], ["beija", 250, 24], ["libel", 259, 26], ["gota", 238, 26.5], ["gota", 255, 24]]); o(3, 264.4, A + .1);
    // 5. a emboscada
    e("posto", 270, R); it([[272, R, 0], [274, R, 18]]); o(1, 273, R + .1); e("cercobr", 285, R, { x0: 274, x1: 299, ondas: [[["g", 1], ["g", -1]], [["o", 1], ["p", -1]]] }); o(0, 288, R + .2); vida([["ra", 279, R], ["borbl", 283, 26], ["besour", 296, R]]); folha(299, 28, 5); b(3, 302, R + .1);
    // 6. a bromélia funda
    e("posto", 306, Q); aviso(306, Q, 22, "ESSA É FUNDA. AS SALAMANDRAS ACENDEM O CAMINHO, E A BOLSA DE AR ENCHE O PEITO.", "THIS ONE IS DEEP. SALAMANDERS LIGHT THE WAY, AND AIR SACS REFILL YOUR LUNGS."); e("lagoaec", 345, 28, { x0: 308, x1: 382, n: 28, cor: AGUA_BR, risco: ["#f0ffd8", "#7cc84c"], facho: "rgba(248,255,160,.07)" }); e("escuroec", 345, 40, { x0: 320, x1: 374 });
    it([[312, 40, 11], [320, 48, 0], [328, 52, 11], [336.6, 40, 11], [343.4, 38, 7], [354, 50, 17], [364, 52, 0], [364, 50, 11], [376, 44, 11]]); e("arbr", 325, 54, { h: 9 }); e("arbr", 341, 38, { h: 6 }); e("arbr", 354, 54, { h: 10 }); e("arbr", 372, 54, { h: 10 }); for (const [x, y, a, z] of [[316, 40, 311, 321], [318, 45, 311, 321], [330, 50, 322, 337], [335, 44, 334, 338], [350, 44, 348, 357], [355, 48, 349, 358], [364, 51, 358, 372], [375, 45, 371, 380], [377, 38, 371, 380]]) e("giribr", x, y, { x0: a, x1: z, dir: x & 1 ? 1 : -1 });
    vida([["salama", 323, 54], ["salamv", 331, 54], ["salama", 337, 54], ["salamv", 340, 38], ["salama", 346.4, 38], ["salama", 351, 54], ["salamv", 359, 54], ["salama", 366, 54], ["salamv", 373, 54]]); o(7, 334, 54.1); o(7, 361.6, 54.1); o(5, 316, 47.6);
    // 7. folhas altas, broto e escorregador
    e("posto", 389, R); it([[391, R, 0], [393, R, 7]]); o(0, 394, R + .2); e("gafamo", 398, R, {}); folha(392, 21, 5); it([[394.5, 21, 19], [393, 21, 11]]); for (const [x, y] of [[404.6, 30], [414.6, 29], [424.4, 30]]) e("folhabr", x, y, {}); e("gafabr", 414.6, 29, {}); e("gafabr", 434, 22, { raio: 230 }); it([[404.6, 27, 11], [414.6, 25, 11], [424.4, 27, 0]]); e("brotobr", 431.6, R); folha(434, 21, 6); it([[436, 21, 2], [438, 21, 11]]); e("pererbr", 440, R, {}); aviso(443, R, 26, "FOLHA MOLHADA: ESCORREGA!", "WET LEAF: IT IS A SLIDE!"); e("escorbr", 450, 36, { x0: 445, x1: 455 }); b(0, 450, 40.2, { frente: true }); it([[448, 33, 11], [451, 36, 11]]); vida([["borba", 396, 26], ["beija", 420, 24], ["libel", 408, 26], ["borbl", 438, 27]]); pende([[400.4, 31.6], [428.4, 31.6]]);
    e("goiambr", 459, A, { toca: 1 }); e("goiambr", 464, A, {}); e("gafabr", 466, A, {}); it([[457, A, 11], [462, A, 0]]); o(1, 461, A + .1);
    // 8. ao pé da cachoeira
    e("posto", 469, A); it([[467.4, A, 7], [471, A, 1], [473, A, 20], [474.6, A, 0]]); o(6, 472, A + .1); aviso(471, A, 26, "OLHA AQUELAS TORRES LÁ EM CIMA... E OLHA O TAMANHO DESSA POÇA.", "LOOK AT THOSE TOWERS UP THERE... AND LOOK AT THE SIZE OF THIS POND.");
    for (const x of [488, 501, 514]) o(0, x, A + 1.1); folha(491, A - 3, 7); folha(504, A - 3, 7); folha(478, A - 3, 6); folha(518, A - 3, 6);
    e("arena", LUTA[0], A, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefebeelz", chefe: (x, y) => new BeelzBr(x, y + T, { B: [488, 501, 514] }) }); o(3, 530, A + .1); vida([["borba", 534, 34], ["beija", 541, 33], ["ra", 537, A], ["salama", 545, A]]); b(7, 543, A + .1); o(0, 549, A + .2); e("saida", 552, A, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
