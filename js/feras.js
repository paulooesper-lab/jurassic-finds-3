// Os bichos da ilha: gigantes que levam carona, predadores, voadores, bichos do pântano e do cemitério
"use strict";
const lomboDe = n => (window.ARTE.lombo && window.ARTE.lombo[n]) || [[-60, 60], [60, 60]];
const vel_ = () => [.8, 1, 1.12][J.dif];
const espera_ = (e, n) => { e.est = n; e.t = 0; };

// ------------------------------------------------------------------ gigantes mansos: andam devagar e levam quem subir nas costas
class Colosso { // x0..x1: por onde passa, em blocos. Some fora da tela e volta pelo começo, então a carona nunca acaba
  constructor(x, y, o) {
    const L = lomboDe(o.n); Object.assign(this, { n: o.n, y, x0: o.x0 * T, x1: o.x1 * T, v: o.v || .8, dir: o.dir || 1, d: (o.fase || 0) * (o.x1 - o.x0) * T, an: (o.fase || 0) * 9, L, a: o.a == null ? L[0][0] : o.a, b: o.b == null ? L[L.length - 1][0] : o.b, voz: o.voz || o.n, q: o.q || 6, dx: 0, dy: 0, pa: 60, plataforma: true, longe: true, sempre: true, largo: true });
    this.pw = (this.b - this.a) / 2; this.meio = (this.a + this.b) / 2; this.pos();
  }
  pos() { this.cx = this.dir > 0 ? this.x0 + this.d : this.x1 - this.d; this.x = this.cx + this.meio * this.dir; }
  naTela() { return Math.abs(this.cx - J.cam.x - V.W / 2) < V.W / 2 + 260; }
  passo() {
    const L = this.x1 - this.x0, ox = this.x, j = J.jog; this.d += this.v; this.an += this.v * .02; if (this.d >= L) { if (this.naTela()) this.d = L; else this.d -= L; } this.pos(); this.dx = Math.abs(this.x - ox) > 9 ? 0 : this.x - ox;
    this.oculto = this.d < 60 && this.naTela() && !this.viu; if (!this.naTela()) this.viu = false; else if (!this.oculto) this.viu = true; this.atravessa = this.oculto;
    const a = Math.floor(this.an * 2); if (a !== this.pas) { this.pas = a; if (Math.abs(j.x - this.x) < 320 && !this.oculto) { if (a % 2 === 0) { Som.fx("passo", .5); if (this.dx) J.trem(1.5); } if (a % 14 === 0) Som.fx(this.voz, 6); } }
    this.pa = perfil(this.L, (j.x - this.cx) * this.dir);
  }
  desenhar(c) { if (this.oculto) return; spr(this.n, Math.floor(this.an * 1.6) % this.q, this.cx - c.x, this.y - c.y + 4, this.dir < 0); }
}
class Pastando { // bicho grande logo atrás do caminho, comendo ou andando devagar. Só enfeite. As patas ficam sempre no chão: anda só no trecho plano
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n, anda: o.anda || 0, dir: o.dir || 1, tom: o.tom || "#9fb4c8", t: Math.random() * 300 | 0, an: 0, sempre: true, largo: true, fundao: true, ini: x, vai: (o.vai || 0) * T, qs: o.qs || [4], qa: o.qa || 4 }); }
  passo() { this.t++; if (this.anda) { this.x += this.dir * this.anda; this.an += this.anda * .05; if (Math.abs(this.x - this.ini) > this.vai) { this.x = this.ini + Math.sign(this.x - this.ini) * this.vai; this.dir *= -1; } } }
  desenhar(c) {
    const x = this.x - c.x; if (x < -260 || x > V.W + 260) return; const t = V.tom, y = J.mapa.piso(this.x, this.y - 40, this.y + 40, true, true) || this.y; V.tom = this.tom; const q = this.anda ? Math.floor(this.an * 2) % this.qa : this.qs[Math.floor(this.t / 70) % this.qs.length];
    const w = this.n === "titano" ? 128 : 78, X = Math.round(x - w), Y = Math.round(y - c.y); V.c.fillStyle = xadrez(8, "#1c1408"); V.c.fillRect(X, Y - 3, w * 2, 6); spr(this.n, q, x, y - c.y + 5, this.dir < 0); V.tom = t; // a beira do capim cobre os dedos
  }
}
class Manso extends Montaria { // estegossauro, triceratops e diabloceratops: calmos até alguém incomodar
  constructor(x, y, o) { super(x, y, o.n, 40, 50, o); this.mw = 50; this.alt = 60; this.L = lomboDe(o.n); }
  passo() {
    this.t++; this.dy = 0; const ox = this.x, j = J.jog; if (this.dorme > 0) { this.dorme--; this.dx = 0; if (this.dorme % 60 === 30) J.zzz(this.x + this.dir * 40, this.y - 30); this.pa = perfil(this.L, (j.x - this.x) * this.dir) * .7; return; }
    if (this.bravo > 0) { this.bravo--; if (this.bravo > 230) { this.dx = 0; if (this.bravo === 270) Som.fx("trike"); if (this.t % 12 === 0) J.fx(14, this.x - this.dir * 30, this.y - 2); return; } this.x += this.dir * 3.3 * vel_(); this.an += .22; if (this.x < this.x0 || this.x > this.x1) { this.x = lim(this.x, this.x0, this.x1); this.dir *= -1; } if (Math.abs(j.x - this.x) < 60 && j.y > this.y - 34 && j.y - j.alt < this.y) j.ferir(18, this.x, true); this.dx = this.x - ox; return; }
    if (this.pausa > 0) { this.pausa--; this.dx = 0; } else { this.x += this.dir * this.v * .7; this.an += .05 * this.v; if (this.x < this.x0 || this.x > this.x1) { this.x = lim(this.x, this.x0, this.x1); this.dir *= -1; this.pausa = 130; } this.dx = this.x - ox; } this.pa = perfil(this.L, (j.x - this.x) * this.dir);
  }
  levar(t, f) { if (this.dorme > 0) return false; if (t === "gas") { this.dorme = 500; this.bravo = 0; J.dormiram++; return true; } if (!this.bravo) { this.bravo = 300; this.dir = Math.sign(J.jog.x - this.x) || 1; J.aviso(P("ELE FICOU BRAVO! SAIA DA FRENTE!", "IT IS ANGRY! GET OUT OF THE WAY!")); } return true; }
  desenhar(c) { let q; if (this.dorme > 0) q = 7; else if (this.bravo > 230) q = 6; else if (this.bravo > 0) q = Math.floor(this.an * 1.8) & 3; else q = this.pausa > 0 ? (this.pausa % 130 > 40 ? 5 : 4) : Math.floor(this.an * 2) & 3; spr(this.n, q, this.x - c.x, this.y - c.y + 2, this.dir < 0); }
}
Gali.prototype.desenhar = function (c) { spr(J.mapa.correm || "dryo", Math.floor(this.an * 1.5) % 8, this.x - c.x, this.y - c.y + 2, this.dir < 0); };
Gali.prototype.alt = 46;

// ------------------------------------------------------------------ onda no chão: pule por cima
class Abalo {
  constructor(x, y, dir, o) { Object.assign(this, { x, y, dir, v: (o && o.v) || 2.7, vida: (o && o.vida) || 74, dano: (o && o.dano) || 12, t: 0, proj: true }); }
  passo() { this.t++; this.x += this.dir * this.v; const m = J.mapa, p = m.piso(lim(this.x, 2, m.w * T - 3), this.y - 20, this.y + 20, true, true); if (p == null || m.cheio(this.x, this.y - 10) || this.t > this.vida) { this.morto = true; return; } this.y = p; if (this.t % 3 === 0) J.fx(14, this.x + sorte(-4, 4), this.y - 2, { vy: -.5, vida: 14 }); const j = J.jog; if (Math.abs(j.x - this.x) < 9 + j.mw * .6 && j.y > this.y - 13 && j.y < this.y + 8) { if (j.ferir(this.dano, this.x - this.dir * 6)) this.morto = true; } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), h = 7 + (this.t & 3); for (let i = -8; i <= 8; i += 2) { const a = Math.round(h * (1 - Math.abs(i) / 10)); k.fillStyle = "#5f5240"; k.fillRect(x + i, y - a, 2, a); k.fillStyle = "#d8c49a"; k.fillRect(x + i, y - a, 2, 2); } }
}

// ------------------------------------------------------------------ predadores grandes de duas patas. Quadros: 0-5 corre, 6 parado, 7 ruge, 8 abaixado, 9 bote, 10 tonto, 11 dormindo
const FERA = { // cab: distância e altura da boca. couro: quanto do golpe passa quando ele não está cansado
  carnot: { mw: 24, alt: 56, res: 6, v: 1.5, cor: 3.4, dano: 15, cab: [50, 44], salta: 1, corre: 1, vida: [9, 13, 18], couro: 1, voz: "carnot", nome: P("CARNOTAURO", "CARNOTAURUS") },
  trexv: { mw: 40, alt: 84, res: 13, v: 1.2, cor: 3, dano: 19, cab: [88, 62], pisa: 1, corre: 1, vida: [13, 19, 26], couro: .8, voz: "trexv", nome: P("TIRANOSSAURO DO VALE", "VALLEY TYRANNOSAUR") },
  trexa: { mw: 30, alt: 64, res: 9, v: 1.5, cor: 3.3, dano: 16, cab: [68, 48], salta: 1, corre: 1, vida: [8, 12, 16], couro: 1, voz: "trexa", nome: P("TIRANOSSAURO AZUL", "BLUE TYRANNOSAUR") },
  lagarto: { mw: 26, alt: 46, res: 9, v: 2, cor: 4, dano: 12, cab: [56, 34], salta: 1, corre: 1, vida: [8, 11, 15], couro: 1.1, voz: "lagarto", nome: P("LAGARTO MUTANTE", "MUTANT LIZARD") },
  sucho: { mw: 36, alt: 72, res: 12, v: 1.3, cor: 3, dano: 16, cab: [82, 46], salta: 1, corre: 1, vida: [11, 16, 22], couro: .9, voz: "sucho", nome: P("SUCHOMIMUS", "SUCHOMIMUS") },
  espinoa: { mw: 30, alt: 70, res: 12, v: 1.1, cor: 2.7, dano: 17, cab: [70, 50], corre: 1, vida: [11, 16, 22], couro: .9, voz: "espino", nome: P("ESPINOSSAURO AMARELO", "YELLOW SPINOSAUR"), q: { corre: [8, 9], parado: 6, ruge: 7, baixo: 5, bote: 4, tonto: 10, dorme: 11 } }
};
const FERA_Q = { corre: [0, 1, 2, 3, 4, 5], parado: 6, ruge: 7, baixo: 8, bote: 9, tonto: 10, dorme: 11 };
class Fera extends Bicho {
  constructor(x, y, o) {
    const f = FERA[o.n]; super(x, y, f.mw, f.alt, f.res); Object.assign(this, { n: o.n, f, Q: f.q || FERA_Q, grande: true, camu: !!o.camu, alfa: o.camu ? .12 : 1, nome: o.nome || f.nome, caiu: o.caiu, fim: o.fim, raioR: (o.raio || 5) * T, visao: (o.visao || 11) * T, ruge: null }); this.dir = o.dir || -1;
    if (o.chefe) { this.chefe = true; this.res = 1e9; this.vidaMax = (o.vida || f.vida)[J.dif]; this.vd = this.vidaMax; this.est = "espera"; }
  }
  get fora() { return this.dorme > 0 || this.tonto > 0 || this.caido || this.vd <= 0; }
  acorda() { espera_(this, "ruge"); this.dir = Math.sign(J.jog.x - this.x) || -1; Som.fx(this.f.voz); Ctl.vibra(140); }
  partes() { const [cx, cy] = this.f.cab, b = this.est === "volta" || this.est === "morde" || this.est === "agacha" ? 22 : 0; return [[this.x, this.y, this.mw + 6, this.alt], [this.x + this.dir * cx, this.y - cy + 22 + b, 20, 40]]; }
  zangar() { this.bravo = 420; }
  levar(t, f, dir) {
    if (this.camu) this.visto = 130; if (!this.chefe) { const ok = super.levar(t, f, dir); if (ok && this.est === "ronda" && !this.fora) espera_(this, "ruge"); return ok; }
    if (this.est === "espera" || this.vd <= 0) return false; if (t === "flash" || t === "rede") { espera_(this, "tonta"); this.pisca = 8; if (t === "rede") this.redeT = 110; return true; }
    const antes = this.vd, fraco = this.est === "tonta" || this.est === "volta"; this.vd -= Math.min(f, 3) * (fraco ? 1.5 : this.f.couro); this.pisca = 7; if (t !== "dardo" && t !== "fogo") Som.fx("acerto");
    if (this.vd <= 0) { this.vd = 0; espera_(this, "dormindo"); this.dorme = 1e9; J.solto = true; if (J.camp === "raptor") J.nocautes++; else J.dormiram++; Som.fx(this.f.voz); this.fim ? this.fim(this) : J.chefeCaiu(); } else if (Math.ceil(this.vd / this.vidaMax * 3) < Math.ceil(antes / this.vidaMax * 3) && this.chao) { espera_(this, "ruge"); Som.fx(this.f.voz); if (this.aoRugir) this.aoRugir(); } return true;
  }
  boca(dx, dy) { const j = J.jog, [cx, cy] = this.f.cab; return Math.abs(j.x - (this.x + this.dir * cx)) < (dx || 30) && j.y > this.y - cy - 8 && j.y - j.alt < this.y - cy + (dy || 50); }
  passo() {
    const e = this.est, j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_() * (this.chefe ? 1 + (1 - this.vd / this.vidaMax) * .2 : .94); if (this.visto > 0) this.visto--;
    if (this.chefe) { this.t++; if (this.pisca > 0) this.pisca--; if (this.redeT > 0) this.redeT--; if (this.vd <= 0) { this.vx = aprox(this.vx, 0, .2); this.grav(); this.alfa = 1; if (this.t % 60 === 30) J.zzz(this.x + this.dir * 40, this.y - 24); return; } if (e === "espera") return this.grav(); if (J.trava) this.x = lim(this.x, J.trava[0] + 26, J.trava[1] - 26); }
    else if (this.base()) { this.alfa = aprox(this.alfa, 1, .06); return; }
    if (this.camu) this.alfa = aprox(this.alfa, this.visto > 0 || /ruge|bote|corre|volta|tonta|morde/.test(e) ? 1 : e === "agacha" || e === "cisca" ? .5 : .12, .05); if (this.bravo > 0) this.bravo--;
    if (e === "ronda") { if (this.isca(220)) return; if (this.ve(this.bravo ? this.visao * 1.6 : this.visao, 90)) { espera_(this, "ruge"); Som.fx(this.f.voz); this.dir = Math.sign(dx) || 1; return; } return this.ronda(this.f.v * .45); }
    if (e === "ruge") { this.vx = 0; this.grav(); if (this.t < 36 && this.t % 7 === 0) J.trem(3); if (this.t > 52) espera_(this, "anda"); return; }
    if (e === "tonta") { this.vx = aprox(this.vx, 0, .15); this.grav(); if (this.t > 110) espera_(this, "anda"); return; }
    if (e === "volta") { this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > (this.chefe ? 56 : 48) / v) espera_(this, "anda"); return; }
    if (e === "morde") { this.vx = this.t < 10 ? this.dir * .8 : 0; this.grav(); if (this.t === 16) { Som.fx("morde"); if (this.boca()) j.ferir(this.f.dano, this.x); } if (this.t > 38) espera_(this, "volta"); return; }
    if (e === "agacha") { this.vx = 0; this.encara(dx); this.grav(); if (this.t > 38 / v) { espera_(this, "bote"); this.vy = -4.3; this.vx = lim(dx / 32, -4.3, 4.3); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; Som.fx(this.f.voz, .6); } return; }
    if (e === "bote") { this.grav(); if (this.toca(this.mw + 4, this.alt * .8) && j.ferir(this.f.dano, this.x, true)) this.vx *= -.3; if (this.chao && this.t > 5) { espera_(this, "volta"); J.trem(4); J.fx(15, this.x, this.y - 4); } return; }
    if (e === "pisa") { this.vx = 0; this.grav(); if (this.t === 30) { J.trem(9); Som.fx("passo"); Som.fx("pedra"); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 24, this.y, d, { dano: 12, v: 2.6 * v })); } if (this.t > 48) espera_(this, "volta"); return; }
    if (e === "cisca") { this.vx = 0; this.encara(dx); this.grav(); if (this.t % 13 === 0) { J.fx(14, this.x - this.dir * 18, this.y - 2); Som.fx("caixa", .1); } if (this.t > 50 / v) { espera_(this, "corre"); Som.fx(this.f.voz, .6); } return; }
    if (e === "corre") { this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 8 === 0) { J.fx(14, this.x - this.dir * 24, this.y - 2); if (this.mw > 30) J.trem(2); } if (this.toca(this.mw, 36) && Math.sign(dx) === this.dir && j.ferir(this.f.dano, this.x, true)) { espera_(this, "volta"); this.t = -30; return; } const fim = this.chefe && J.trava && (this.x <= J.trava[0] + 32 || this.x >= J.trava[1] - 32); if (this.parede || fim) { espera_(this, "tonta"); this.vx = -this.dir * 2; this.vy = -2; J.trem(7); Som.fx("pedra"); return; } if (!this.chefe && this.chao && this.beira(this.dir, 8)) { this.vx = 0; espera_(this, "volta"); return; } if (this.t > 80) espera_(this, "volta"); return; }
    // anda: chega perto e escolhe o ataque
    if (!this.chefe && a > this.visao * 1.9) { espera_(this, "ronda"); this.ini = this.x; return; } if (this.t > 14 || Math.sign(dx) === this.dir) this.encara(dx); const min = this.f.cab[0] + 4; this.vx = a > min ? this.dir * this.f.v * v : 0; if (!this.chefe && this.chao && this.beira(this.dir, 6)) this.vx = 0; if (this.parede && this.chao) this.vy = -5.4; this.grav(); this.an += Math.abs(this.vx) * .055;
    const p = Math.floor(this.an * 1.5); if (p !== this.pas) { this.pas = p; if (this.mw > 30 && p % 3 === 0) { Som.fx("passo", .2); J.trem(2.5); } }
    if (a < min + 22 && Math.abs(j.y - this.y) < 56 && this.t > 20) espera_(this, "morde"); else if (this.f.pisa && this.t > 84 / v && a < 170) { espera_(this, "pisa"); Som.fx(this.f.voz, 1.5); } else if (this.f.salta && this.t > 74 / v && a > 66 && a < 190) espera_(this, "agacha"); else if (this.f.corre && this.t > 128 / v && a > 110 && Math.abs(j.y - this.y) < 60) espera_(this, "cisca");
  }
  quadro() { const e = this.est, Q = this.Q, R = Q.corre; if (this.vd <= 0 || this.dorme > 0) return Q.dorme; if (e === "tonta" || this.tonto > 0) return Q.tonto; if (e === "ruge") return this.t < 44 ? Q.ruge : Q.parado; if (e === "pisa") return this.t < 24 ? Q.ruge : Q.baixo; if (e === "agacha") return Q.baixo; if (e === "cisca") return this.t % 13 < 7 ? Q.baixo : Q.parado; if (e === "bote") return Q.bote; if (e === "morde") return this.t < 13 ? Q.baixo : this.t < 24 ? Q.bote : Q.parado; if (e === "volta") return this.t % 28 < 16 ? Q.baixo : Q.parado; if (e === "corre") return R[Math.floor(this.an * 1.6) % R.length]; return Math.abs(this.vx) > .15 ? R[Math.floor(this.an * 1.5) % R.length] : Q.parado; }
  desenhar(c) {
    if (this.est === "espera" && !this.f.aparece && this.escondido) return; const o = {}; if (this.pisca & 1) o.tinta = "#fff"; if (this.alfa < .98) { if (V.tinta) return; o.alfa = this.alfa; } const x = this.x - c.x, y = this.y - c.y; spr(this.n, this.quadro(), x, y + 2, this.dir < 0, o);
    if (this.camu && this.alfa < .4 && this.t % 110 < 12) { const [cx, cy] = this.f.cab; V.c.fillStyle = "#ffee74"; V.c.fillRect(Math.round(x + this.dir * (cx - 4)), Math.round(y - cy - 8), 3, 2); } // o olho aparece no meio do mato
    if (this.est === "tonta" || (this.tonto > 40 && !(this.dorme > 0))) spr("fx", 5, x + this.dir * this.f.cab[0] * .8, y - this.alt - 2, (J.t >> 3) & 1, { esc: .7 }); if (this.redeT > 0) spr("fx", 11, x, y + 6, false, { esc: 1.9, alfa: .9 });
  }
}
Troodon.prototype.desenhar = function (c) { let q; if (this.dorme > 0) q = 11; else if (this.tonto > 0) q = 10; else if (this.est === "prepara" || this.est === "volta") q = 8; else if (this.ruge > 0) q = 7; else if (this.est === "salta" || !this.chao) q = 9; else if (this.est === "morde") q = this.t < 9 ? 8 : 9; else if (Math.abs(this.vx) > .25) q = Math.floor(this.an * 1.6) % 6; else q = 6; this.ponto(window.ARTE.spr[this.pele] && /^troodon/.test(this.pele) ? this.pele : "troodon", q, c); };
{ const antes = RaptorN.prototype.desenhar; RaptorN.prototype.desenhar = function (c) { if (this.pele !== "raptor2" && window.ARTE.spr[this.pele]) return antes.call(this, c); const t = V.tom; if (this.pele === "raptor2") this.pele = "raptor"; if (this.pele[0] === "#" || this.tomR) { this.tomR = this.tomR || this.pele; this.pele = "raptor"; } V.tom = this.tomR || J.mapa.raptorTom || "#c8a070"; antes.call(this, c); V.tom = t; }; }

// ------------------------------------------------------------------ anquilossauro: blindado na frente, a cauda é a arma
class Anquilo extends Bicho {
  constructor(x, y, o) { super(x, y, 34, 40, 5); this.grande = true; this.raioR = ((o && o.raio) || 5) * T; this.dir = (o && o.dir) || -1; this.pw = 34; this.pa = 48; }
  levar(t, f, dir) { if (this.dorme > 0) return false; if (J.calmos) return false; if ((t === "dardo" || t === "choque" || t === "mordida") && this.est === "defende") { J.fx(2, J.jog.x < this.x ? this.x - 36 : this.x + 36, this.y - 26, { vida: 6 }); Som.fx("caixa"); return true; } const ok = super.levar(t, f, dir); if (ok && !this.fora && t !== "gas") { espera_(this, "defende"); this.levou = (this.levou || 0) + 1; } return ok; }
  passo() {
    if (this.base()) { this.plataforma = false; return; } const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_();
    if (J.calmos) { this.ronda(.4); return; }
    if (this.est === "defende") { this.vx = 0; this.grav(); if (this.t > 70) espera_(this, "arma"); return; }
    if (this.est === "arma") { this.vx = 0; this.grav(); if (this.t < 6) this.dir = -(Math.sign(dx) || 1); if (this.t === 8) Som.fx("anquilo"); if (this.t > 34 / v) espera_(this, "gira"); return; } // vira a cauda para quem incomoda
    if (this.est === "gira") { this.vx = -this.dir * 1.6; if (this.beira(-this.dir)) this.vx = 0; this.grav(); if (this.t === 10) { Som.fx("chute"); J.trem(3); } if (this.t > 6 && this.t < 22 && dx * -this.dir > 6 && a < 92 && j.y > this.y - 30 && j.y - j.alt < this.y) j.ferir(17, this.x, true); if (this.t > 26) { espera_(this, "bate"); J.trem(6); Som.fx("pedra"); J.novo(new Abalo(this.x - this.dir * 74, this.y, -this.dir, { vida: 46, dano: 10 })); } return; }
    if (this.est === "bate") { this.vx = 0; this.grav(); if (this.t > 60 / v) espera_(this, "ronda"); return; }
    if (this.est === "carga") { this.vx = this.dir * 2.7 * v; this.grav(); this.an += .18; if (this.t % 9 === 0) J.fx(14, this.x - this.dir * 26, this.y - 2); if (this.toca(40, 30) && j.ferir(15, this.x, true)) espera_(this, "ronda"); if (this.parede || this.beira(this.dir, 8) || this.t > 80) { this.vx = 0; espera_(this, "ronda"); } return; }
    if (this.ve(150, 60) && this.t > 60) { if (a < 96) espera_(this, "arma"); else { this.dir = Math.sign(dx) || 1; espera_(this, "carga"); Som.fx("anquilo"); } return; } this.ronda(.5);
  }
  desenhar(c) { let q; const e = this.est; if (this.dorme > 0) q = 11; else if (e === "defende") q = 10; else if (this.tonto > 0) q = 10; else if (e === "arma") q = this.t < 8 ? 9 : 5; else if (e === "gira") q = 6; else if (e === "bate") q = 7; else if (e === "carga") q = 8; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2.2) & 3 : 4; this.ponto("anquilo", q, c); }
}

// ------------------------------------------------------------------ voadores
Ptera.prototype.desenhar = function (c) { let q; if (this.dorme > 0) q = this.chao ? 10 : 9; else if (this.tonto > 0) q = 9; else if (this.est === "mergulha") q = this.t > 16 ? 8 : 5; else if (this.est === "sobe") q = Math.floor(this.an * 1.6) & 3; else q = this.t % 130 > 84 ? 4 : Math.floor(this.an * 1.1) & 3; this.ponto("ptera", q, c); if (this.est === "mira" && this.t & 8 && !(this.dorme > 0 || this.tonto > 0)) { const k = V.c; k.save(); k.translate(Math.round(this.x - c.x), Math.max(40, Math.round(this.y - c.y + 8))); k.scale(2, 2); txt("!", 0, 3, "ouro", 1, "c"); k.restore(); } };
class Pterinho extends Bicho { // fica no galho, grita e mergulha. Volta para o mesmo galho
  constructor(x, y) { super(x, y, 9, 14, 1); this.casa = [x, y]; this.est = "galho"; this.semZ = false; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, dy = j.y - 20 - this.y; if (this.dorme > 0 || this.tonto > 0) { if (this.dorme > 0) this.dorme--; else this.tonto--; this.vy = Math.min(4, this.vy + .18); this.vx *= .96; this.mover(J.mapa, null); if (!this.fora) espera_(this, "casa"); return; }
    this.an += .16; if (this.est === "galho") { this.encara(dx); if (Math.abs(dx) < 112 && dy > -20 && dy < 190 && this.t > 30 && j.firme > 20) { espera_(this, "grita"); Som.fx("pterinho", .3); } return; }
    if (this.est === "grita") { if (j.escala || j.est === "morto") { espera_(this, "galho"); return; } if (this.t > 26 / vel_()) { espera_(this, "mergulha"); const n = 34 / vel_(); this.vx = lim(dx / n, -4, 4); this.vy = lim(dy / n, .5, 5); this.dir = Math.sign(this.vx) || this.dir; } return; }
    if (this.est === "mergulha") { if (j.escala) { espera_(this, "casa"); return; } this.x += this.vx; this.y += this.vy; if (this.toca(9, 14) && j.ferir(9, this.x)) espera_(this, "casa"); if (this.t > 46 || J.mapa.cheio(this.x, this.y)) espera_(this, "casa"); return; }
    const hx = this.casa[0] - this.x, hy = this.casa[1] - this.y, L = Math.hypot(hx, hy); if (L < 5) { [this.x, this.y] = this.casa; espera_(this, "galho"); this.t = -[200, 150, 100][J.dif]; return; } this.dir = Math.sign(hx) || 1; this.x += hx / L * 2; this.y += hy / L * 2 + Math.sin(this.t * .2) * .4;
  }
  desenhar(c) { let q; if (this.fora) q = 7; else if (this.est === "galho") q = 4; else if (this.est === "grita") q = 5; else if (this.est === "mergulha") q = 6; else q = [0, 1, 2, 1][Math.floor(this.an * 1.6) & 3]; this.ponto("pterinho", q, c); }
}
class Alado extends Bicho { // raptor alado: plana do teto, cai de garras e morde
  constructor(x, y, o) { super(x, y, 18, 42, 1e9); Object.assign(this, { chefe: !!(o && o.par), par: o && o.par, est: "plana", vidaMax: [1.8, 2.6, 3.4][J.dif], grande: true, sempre: true }); this.vd = this.vidaMax; this.dir = (o && o.dir) || -1; this.alvoX = x; }
  get fora() { return this.vd <= 0; }
  partes() { return [[this.x, this.y, 24, 44], [this.x + this.dir * 32, this.y - 20, 16, 34]]; }
  levar(t, f) { if (this.vd <= 0) return false; if (t === "flash" || t === "rede") { espera_(this, "tonta"); this.pisca = 8; if (t === "rede") this.redeT = 110; return true; } this.vd -= Math.min(f, 3) * (this.est === "tonta" ? 1.6 : 1); this.pisca = 7; if (t !== "dardo") Som.fx("acerto"); if (this.vd <= 0) { this.vd = 0; this.dorme = 1e9; espera_(this, "dormindo"); J.dormiram++; Som.fx("alado"); if (this.par) this.par.caiuUm(this); } return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; if (this.redeT > 0) this.redeT--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est; if (this.vd <= 0) { this.vx = aprox(this.vx, 0, .1); this.grav(); if (this.t % 70 === 40) J.zzz(this.x + this.dir * 24, this.y - 18); if (this.par && this.t > 420) this.morto = true; return; } if (J.trava) this.x = lim(this.x, J.trava[0] + 22, J.trava[1] - 22);
    this.an += .1; if (e === "plana") { this.encara(dx); this.x += lim(dx * .02, -1.7, 1.7) * v; const alto = j.y - 120; this.y += lim((alto - this.y) * .04, -2, 2.4); if (this.t > 84 / v && a < 110) { espera_(this, "mira"); Som.fx("alado"); } return; }
    if (e === "mira") { this.y -= .5; if (this.t > 22 / v) { espera_(this, "garra"); const n = 26 / v; this.vx = dx / n; this.vy = Math.max(2, (j.y - 6 - this.y) / n); this.dir = Math.sign(dx) || this.dir; } return; }
    if (e === "garra") { this.x += this.vx; const p = J.mapa.piso(this.x, this.y - 4, this.y + this.vy + 2, true, true); this.y += this.vy; if (this.toca(18, 34) && j.ferir(14, this.x, true)) this.vx *= -.2; if (p != null && this.t > 4) { this.y = p; this.vy = 0; this.vx = 0; espera_(this, "chao"); J.trem(3); J.fx(15, this.x, this.y - 3); } if (this.t > 70) espera_(this, "plana"); return; }
    if (e === "tonta") { this.vx = aprox(this.vx, 0, .1); this.grav(); if (this.t > 120) espera_(this, "chao"); return; }
    if (e === "morde") { this.vx = this.t < 10 ? this.dir * 1.8 : 0; this.grav(); if (this.t === 12) { Som.fx("morde"); if (Math.abs(j.x - (this.x + this.dir * 34)) < 28 && j.y > this.y - 46 && j.y - j.alt < this.y) j.ferir(11, this.x); } if (this.t > 32) espera_(this, "chao"); return; }
    if (this.t > 24) { this.encara(dx); this.vx = a > 40 ? this.dir * 2.1 * v : 0; this.an += .06; if (a < 48 && Math.abs(j.y - this.y) < 44) { this.grav(); return espera_(this, "morde"); } } else this.vx = 0; this.grav(); if (this.t > 170) { espera_(this, "sobe"); } if (this.est === "sobe") { this.vy = -5; this.chao = false; espera_(this, "plana"); this.t = -40; Som.fx("alado", .6); }
  }
  desenhar(c) { const e = this.est; let q; if (this.vd <= 0) q = 11; else if (e === "tonta") q = 10; else if (e === "plana") q = Math.floor(this.an * 1.3) & 1 ? 5 : 4; else if (e === "mira") q = 8; else if (e === "garra") q = 6; else if (e === "morde") q = this.t < 8 ? 8 : 9; else q = Math.abs(this.vx) > .2 ? Math.floor(this.an * 2) & 3 : 7; this.ponto("alado", q, c); }
}
class Bando { // emboscada: os raptores alados chegam em ondas. Todos têm de dormir para a porta abrir
  constructor(x, y, o) { Object.assign(this, { x, y, chefe: true, est: "espera", t: 0, ondas: o.ondas, k: 0, soma: 0, nome: P("RAPTORES ALADOS", "WINGED RAPTORS"), caiu: o.caiu || P("O BANDO TODO DORMIU! A PORTA ABRIU!", "THE WHOLE PACK IS ASLEEP! THE DOOR IS OPEN!"), par: [], prox: 0 }); this.tot = o.ondas.reduce((a, b) => a + b, 0); this.vidaMax = this.tot; this.vd = this.tot; }
  acorda() { this.est = "luta"; this.t = 0; this.prox = 30; }
  caiuUm() { this.vd--; if (this.vd <= 0) { J.solto = true; J.chefeCaiu(); } else if (!this.par.some(p => p.vd > 0)) { this.prox = 90; if (J.camp !== "raptor" && J.trava) { const x = (J.trava[0] + J.trava[1]) / 2, l = J.mapa.piso(x, this.y - 40, this.y + 20, true, true); J.novo(new Item(x, (l == null ? this.y : l), { q: this.k & 1 ? 0 : 7 })); } } }
  passo() { this.t++; if (this.est !== "luta" || this.vd <= 0) return; if (this.prox > 0 && --this.prox === 0 && this.k < this.ondas.length) { const n = this.ondas[this.k++]; for (let i = 0; i < n; i++) { const lado = i % 2 ? 1 : -1, p = J.novo(new Alado(lim(J.jog.x + lado * (120 + i * 40), J.trava[0] + 30, J.trava[1] - 30), J.jog.y - 190 - i * 34, { par: this, dir: -lado })); p.t = -i * 46; this.par.push(p); } Som.fx("alado"); J.aviso(this.k === 1 ? P("ELES ESTAVAM NO TETO!", "THEY WERE ON THE CEILING!") : P("MAIS UM GRUPO!", "ANOTHER GROUP!")); } }
  desenhar() {}
}
class Quetz extends Bicho { // 9 metros de asa a asa: passa rasante, sopra vento e pousa para bicar
  constructor(x, y, o) { super(x, y, 30, 96, 1e9); Object.assign(this, { chefe: true, grande: true, est: "espera", nome: P("QUETZALCOATLUS", "QUETZALCOATLUS"), chaoY: y, caiu: o && o.caiu, fim: o && o.fim, largo: true, sempre: true }); this.vidaMax = [10, 16, 23][J.dif]; this.vd = this.vidaMax; this.y = y - 260; this.k = 0; }
  get fora() { return this.vd <= 0; } get noChao() { return /pousado|bica|grita|tonta/.test(this.est); }
  acorda() { espera_(this, "voa"); this.dir = -1; this.x = Math.min(J.trava[1] - 40, J.jog.x + V.W * .62); Som.fx("quetz"); J.trem(4); }
  partes() { return this.noChao ? [[this.x, this.y, 22, 90], [this.x + this.dir * 40, this.y - 50, 24, 60]] : [[this.x, this.y, 60, 44], [this.x + this.dir * 56, this.y, 24, 34]]; }
  levar(t, f) { if (this.est === "espera" || this.vd <= 0) return false; if (t === "flash" || t === "rede") { this.pisca = 8; if (this.noChao) espera_(this, "tonta"); else { this.vy = 3; espera_(this, "desce"); } return true; } const a = this.vd; this.vd -= Math.min(f, 3) * (this.noChao ? 1.35 : .7); this.pisca = 7; if (t !== "dardo") Som.fx("acerto"); if (this.vd <= 0) { this.vd = 0; this.dorme = 1e9; espera_(this, "dormindo"); J.solto = true; J.dormiram++; Som.fx("quetz"); this.fim ? this.fim(this) : J.chefeCaiu(); } return a > 0; }
  passo() {
    this.t++; this.an += .075; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est, A = J.trava || [this.x - 200, this.x + 200], alto = this.chaoY - 124;
    if (this.vd <= 0) { this.vx = 0; this.grav(); if (this.t % 60 === 30) J.zzz(this.x + this.dir * 40, this.y - 24); return; } if (e === "espera") return;
    if (e === "voa") { this.x += this.dir * 2.3 * v; this.y += lim((alto + Math.sin(this.t * .06) * 10 - this.y) * .05, -3, 3); const rd = V.W * .5 + 16; if (this.x < Math.max(A[0] + 30, j.x - rd)) this.dir = 1; else if (this.x > Math.min(A[1] - 30, j.x + rd)) this.dir = -1; if (this.t > 110 / v) { this.k++; if (this.k % 3 === 0) espera_(this, "vento"); else if (this.k % 3 === 1) { this.dir = Math.sign(dx) || 1; espera_(this, "mira"); Som.fx("quetz"); } else espera_(this, "desce"); } return; }
    if (e === "mira") { this.y -= .4; this.x -= this.dir * .8; if (this.t > 34 / v) { espera_(this, "rasante"); this.alvo = j.y - 14; Som.fx("quetz", 1); } return; }
    if (e === "rasante") { this.x += this.dir * 4.6 * v; this.y += lim((this.alvo - this.y) * .09, -4, 4.4); if (Math.abs(j.x - this.x - this.dir * 20) < (this.R || 60) && j.y > this.y - 26 && j.y - j.alt < this.y + 2) j.ferir(15, this.x, true); if (this.x < A[0] + 26 || this.x > A[1] - 26 || this.t > 90) { espera_(this, "voa"); this.dir *= -1; } return; }
    if (e === "vento") { this.encara(dx); this.y += lim((alto + 36 - this.y) * .05, -2, 2); this.an += .12; if (this.t % 16 === 1) Som.fx("lanca"); if (a < 260) { j.x += this.dir * .85 * v; if (this.t % 4 === 0) J.fx(14, this.x + this.dir * sorte(30, 120), this.chaoY - sorte(4, 60), { vx: this.dir * 3, vida: 26 }); } if (this.t > 110) espera_(this, "desce"); return; }
    if (e === "desce") { this.y += 2.6; if (a > 80) this.x += Math.sign(dx) * 1.5; if (this.y >= this.chaoY) { this.y = this.chaoY; espera_(this, "pousado"); J.trem(5); Som.fx("passo"); for (const d of [-30, 30]) J.fx(15, this.x + d, this.y - 3); } return; }
    this.y = this.chaoY; if (e === "pousado") { this.encara(dx); if (a > 78) { this.x += this.dir * 1.2 * v; this.anda = 1; } else this.anda = 0; if (a < 96 && this.t > 34) { espera_(this, "bica"); this.n = 0; } if (this.t > 190) espera_(this, "sobe"); return; }
    if (e === "bica") { if (this.t === 24) { Som.fx("morde"); if (Math.abs(j.x - (this.x + this.dir * 62)) < 36 && j.y > this.y - 50) j.ferir(14, this.x, true); J.fx(15, this.x + this.dir * 66, this.y - 3); } if (this.t > 50) { espera_(this, ++this.n >= 2 ? "grita" : "bica"); this.dir = Math.sign(dx) || 1; } return; }
    if (e === "grita") { if (this.t === 4) Som.fx("quetz"); if (this.t > 70) espera_(this, "sobe"); return; } if (e === "tonta") { if (this.t > 130) espera_(this, "sobe"); return; }
    if (e === "sobe") { this.y = this.chaoY - Math.min(124, this.t * 3); if (this.t > 42) { this.y = alto; espera_(this, "voa"); } }
  }
  desenhar(c) { const e = this.est; if (e === "espera") return; let q; if (this.vd <= 0) q = 11; else if (e === "rasante" || e === "mira") q = e === "mira" ? 4 : 5; else if (e === "pousado") q = this.anda ? 7 + (Math.floor(this.an * 1.6) & 1) : 6; else if (e === "bica") q = this.t > 18 && this.t < 38 ? 9 : 6; else if (e === "grita") q = 10; else if (e === "tonta") q = 6; else q = e === "voa" && this.t % 100 > 70 ? 4 : Math.floor(this.an * (e === "vento" ? 2 : 1.4)) & 3; spr("quetz", q, this.x - c.x, this.y - c.y + 3, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); if (e === "tonta" || e === "grita") spr("fx", 5, this.x - c.x + this.dir * 30, this.y - c.y - 104, (J.t >> 3) & 1, { esc: .7 }); }
}

// ------------------------------------------------------------------ Híbrido do aviário: Quetzalcoatlus com cabeça de Triceratops, 16 metros de asa a asa
class Chifrudo extends Quetz { // começa comendo um Pteranodon no ninho; além de voar, chifra correndo pelo chão e fica tonto quando bate na borda
  constructor(x, y, o) { super(x, y, o); Object.assign(this, { n: "hibrido", nome: P("HÍBRIDO DO AVIÁRIO", "AVIARY HYBRID"), y, dir: -1, R: 74 }); this.vidaMax = [11, 15, 20][J.dif]; this.vd = this.vidaMax; }
  acorda() { espera_(this, "come"); this.dir = -1; J.cena = true; J.foco = { x: this.x - 60 }; Som.fx("morde"); }
  get noChao() { return /pousado|bica|grita|tonta|raspa|chifra|come/.test(this.est); }
  partes() { return this.noChao ? [[this.x, this.y, 28, 76], [this.x + this.dir * 58, this.y - (this.est === "chifra" ? 14 : 44), 28, 60]] : super.partes(); }
  levar(t, f, d) { if (this.est === "come") return false; if (this.est === "chifra" && t === "dardo") { Som.fx("acerto"); this.pisca = 3; return true; } return super.levar(t, f, d); }
  passo() {
    const e = this.est, v = vel_(), j = J.jog, A = J.trava || [this.x - 300, this.x + 300];
    if (this.vd > 0 && e === "come") { this.t++; if (this.t % 26 === 10 && this.t < 100) { Som.fx("morde", .7); J.trem(1); } if (this.t === 150) { Som.fx("trice"); Som.fx("quetz"); J.trem(10); Ctl.vibra(220); } if (this.t > 156 && this.t < 210 && this.t % 5 === 0) J.fx(14, this.x + this.dir * sorte(50, 130), this.y - sorte(4, 50), { vx: this.dir * 3, vida: 24 }); if (this.t > 220) { J.cena = false; J.foco = null; J.novo(new Presa(this.x + 26, this.y)); espera_(this, "pousado"); this.t = 20; } return; }
    if (this.vd > 0 && e === "raspa") { this.t++; this.an += .075; if (this.t % 12 === 1) { Som.fx("passo", .6); J.fx(15, this.x - this.dir * 20, this.y - 3); } if (this.t > 40 / v) { espera_(this, "chifra"); Som.fx("trice"); } if (this.pisca > 0) this.pisca--; return; }
    if (this.vd > 0 && e === "chifra") { this.t++; this.an += .16; if (this.pisca > 0) this.pisca--; this.x += this.dir * Math.min(4.3, 1 + this.t * .16) * v; if (this.t % 9 === 0) { Som.fx("passo", .7); J.trem(2); J.fx(15, this.x - this.dir * 30, this.y - 3); } if (Math.abs(j.x - this.x - this.dir * 46) < 46 && j.y > this.y - 38) j.ferir(16, this.x, true); if (this.x < A[0] + 60 || this.x > A[1] - 60) { this.x = lim(this.x, A[0] + 60, A[1] - 60); espera_(this, "tonta"); Som.fx("pedra"); J.trem(9); for (let i = 0; i < 6; i++) J.fx(16, this.x + this.dir * 50 + sorte(-30, 30), this.y - sorte(60, 130), { vx: sorte(-1, 1), g: .2, vida: 50 }); } return; }
    super.passo(); if (this.vd > 0 && this.est === "pousado" && this.t > 36 && this.t < 180 && Math.abs(j.x - this.x) > 120) { this.dir = Math.sign(j.x - this.x) || 1; espera_(this, "raspa"); }
  }
  desenhar(c) {
    const e = this.est, X = this.x - c.x, Y = this.y - c.y + 3, z = this.dir < 0, o = this.pisca & 1 ? { tinta: "#fff" } : null; if (e === "espera") { spr("hibridoc", (J.t >> 5) % 5 === 4 ? 1 : 0, X, Y + ((J.t >> 3) & 1), z); return; }
    if (e === "come") { spr("hibridoc", this.t < 80 ? (this.t % 44 < 26 ? 0 : 1) : this.t < 150 ? 2 : 3, X + (this.t > 150 && this.t < 210 ? (this.t & 2) - 1 : 0), Y, z); return; }
    let q; if (this.vd <= 0) q = 11; else if (e === "rasante") q = 5; else if (e === "mira") q = 4; else if (e === "pousado") q = this.anda ? 7 + (Math.floor(this.an * 1.6) & 1) : 6; else if (e === "raspa") q = 9; else if (e === "chifra") q = this.t % 14 < 5 ? 9 : 7 + (Math.floor(this.an * 1.6) & 1); else if (e === "bica") q = this.t > 18 && this.t < 38 ? 9 : 6; else if (e === "grita") q = !window.ARTE.spr.hibrido[13] ? 10 : this.t < 12 ? 12 : (this.t >> 3) & 1 ? 13 : 10; else if (e === "tonta") q = 6; else q = e === "voa" && this.t % 100 > 70 ? 4 : Math.floor(this.an * (e === "vento" ? 2 : 1.3)) & 3;
    spr("hibrido", q, X + (e === "raspa" ? (this.t & 2) - 1 : 0), Y, z, o); if (e === "tonta") spr("fx", 5, X + this.dir * 60, Y - 104, (J.t >> 3) & 1, { esc: .7 });
  }
}
class Presa { constructor(x, y) { Object.assign(this, { x, y, sempre: true, longe: true }); } passo() {} desenhar(c) { spr("ptera", 10, this.x - c.x, this.y - c.y + 2, true); } } // o Pteranodon que ele estava comendo
// ------------------------------------------------------------------ água: quem espreita embaixo e sobe de boca aberta
const FUNDO_Q = { suchon: { nada: [0, 1, 2, 3], sobe: 4, fecha: 5, alt: 150, mw: 26, dano: 18, voz: "sucho", dx: 30, forte: 1 }, espinoa: { nada: [0, 1, 2, 3], sobe: 4, fecha: 5, alt: 118, mw: 26, dano: 20, voz: "espino", dx: 30 }, espinop: { nada: [0, 1, 2, 3], sobe: 4, fecha: 5, alt: 128, mw: 28, dano: 20, voz: "espino", dx: 30 }, enguia: { nada: [0, 1, 2, 3], sobe: 5, fecha: 5, alt: 0, mw: 26, dano: 11, voz: "enguia", dx: 0 } };
class Espreita extends Bicho { // dá para ver a sombra nadando antes do ataque
  constructor(x, y, o) { super(x, y, 14, 60, 99); const f = FUNDO_Q[o.n]; Object.assign(this, { n: o.n, f, y0: y + 6, x0: o.x0 * T, x1: (o.x1 + 1) * T, est: "nada", invulneravel: o.n !== "enguia", fu: o.fundo || 44, per: o.per || 1, largo: true, naFrente: true }); this.res = 1.5; this.an = Math.random() * 6; }
  perigo() { return this.est === "avisa" || this.est === "salta" ? this.x : null; }
  levar(t, f, d) { if (this.n !== "enguia" || this.est !== "salta") return false; this.pisca = 6; this.acum += f; if (this.acum >= this.res) { espera_(this, "boia"); J.dormiram++; Som.fx("dorme"); } return true; }
  passo() {
    this.t++; this.an += .12; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, v = vel_();
    if (this.est === "boia") { this.y = this.y0 + 12 + Math.sin(this.t * .06) * 2; if (this.t % 60 === 30) J.zzz(this.x, this.y - 20); return; }
    if (this.est === "nada") { this.y = this.y0 + this.fu; const perto = j.x > this.x0 - 80 && j.x < this.x1 + 80 && j.y < this.y0 + 30 && j.y > this.y0 - 170, alvo = perto ? lim(j.x + j.vx * 16, this.x0 + 24, this.x1 - 24) : this.x + this.dir * 30; if (!perto && (this.x < this.x0 + 30 || this.x > this.x1 - 30)) this.dir = this.x < this.x0 + 30 ? 1 : -1; const d = alvo - this.x; if (Math.abs(d) > 4) { this.encara(d, 8); this.x += Math.sign(d) * Math.min(Math.abs(d), (perto ? 2 : .8) * v); } if (this.t % 18 === 0) Fauna.bolha(this.x, this.y0 + this.fu - 20); if (perto && this.t > 100 / v / this.per && Math.abs(dx) < 46 && j.est !== "morto") { espera_(this, "avisa"); } return; }
    if (this.est === "avisa") { this.y = this.y0 + this.fu - this.t * .5; if (this.t % 4 === 0) Fauna.bolha(this.x + sorte(-18, 18), this.y0 + sorte(16, 40)); if (this.t % 8 === 1) J.fx(12, this.x + sorte(-16, 16), this.y0 - 2); if (this.t > 34 / v) { espera_(this, "salta"); this.vy = this.n === "enguia" ? -5.2 : -5.6; this.vx = this.n === "enguia" ? lim(dx / 34, -2.4, 2.4) || .5 : 0; this.dir = Math.sign(this.n === "enguia" ? this.vx : dx) || 1; this.y = this.y0 + (this.n === "enguia" ? 10 : 112); Som.fx("splash"); Som.fx(this.f.voz, .6); for (const d of [-18, 0, 18]) J.fx(13, this.x + d, this.y0); J.trem(this.n === "enguia" ? 2 : 6); } return; }
    this.vy += .2; this.y += this.vy; this.x = lim(this.x + this.vx, this.x0 + 14, this.x1 - 14); const topo = this.y - (this.n === "enguia" ? 26 : this.f.alt); if (Math.abs(j.x - this.x - this.dir * this.f.dx * .4) < this.f.mw + 4 && j.y > topo && j.y - j.alt < this.y - 6 && this.vy < 3.4) j.ferir(this.f.dano, this.x, true); if (this.t === 24 && this.n !== "enguia") Som.fx("morde"); if (this.vy > 0 && this.y > this.y0 + (this.n === "enguia" ? 70 : 116)) { espera_(this, "nada"); Som.fx("splash"); J.fx(13, this.x, this.y0); }
  }
  arte(c) { const e = this.est, q = e === "salta" ? (this.vy < 1 ? this.f.sobe : this.f.fecha) : e === "boia" ? 7 : this.f.nada[Math.floor(this.an * 1.3) & 3]; return [q, this.x - c.x, this.y - c.y, this.dir < 0]; }
  desenhar(c) { if (this.est === "nada" || this.est === "avisa") return; const k = V.c, y = this.y0 - c.y; k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, y)); k.clip(); const g = this.n === "enguia" && this.est === "salta" ? { giro: Math.atan2(this.vy, Math.abs(this.vx) + 1.4) * .7 * this.dir } : null; spr(this.n, ...this.arte(c), this.pisca & 1 ? { tinta: "#fff" } : g); k.restore(); if (this.est === "avisa") return; }
  nadar(c) { sprAgua(this.n, ...this.arte(c), this.n === "enguia" ? 3 : 1); }
}
class Salam extends Bicho { // salamandra gigante: não quer briga, mas morde quem encosta
  constructor(x, y, o) { super(x, y, 20, 16, 2); this.raioR = 60; this.dir = (o && o.dir) || this.dir; this.tomS = o && o.verm ? "#ff9a8a" : null; this.v = o && o.verm ? .8 : .4; }
  zangar() { this.bravo = 240; }
  passo() { if (this.base()) return; const j = J.jog, dx = j.x - this.x; if (this.bravo > 0) this.bravo--; if (this.est === "morde") { this.vx = this.t < 8 ? this.dir * 2.4 : 0; if (this.beira(this.dir)) this.vx = 0; this.grav(); if (this.t === 10) { Som.fx("morde", .3); if (this.toca(30, 18) && Math.sign(dx) === this.dir) j.ferir(11, this.x); } if (this.t > 40) { espera_(this, "ronda"); } return; } if (this.ve(this.bravo ? 130 : 46, 26) && this.t > 40) { this.encara(dx); if (Math.abs(dx) < 52) { espera_(this, "morde"); return; } this.vx = this.dir * 1.3; if (this.chao && this.beira(this.dir)) this.vx = 0; this.grav(); this.an += .08; return; } this.ronda(this.v); }
  desenhar(c) { const t = V.tom; if (this.tomS) V.tom = this.tomS; let q; if (this.dorme > 0) q = 7; else if (this.est === "morde") q = 5; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 3.4) & 3 : 4; this.ponto("salam", q, c); V.tom = t; }
}
class Lacraia extends Bicho { // corre rente ao chão, ergue a frente e dá o bote
  constructor(x, y) { super(x, y, 18, 14, 2); this.raioR = 90; }
  passo() { if (this.base()) return; const j = J.jog, dx = j.x - this.x, v = vel_(); if (this.est === "ergue") { this.vx = 0; this.encara(dx); this.grav(); if (this.t > 30 / v) { espera_(this, "bote"); this.vy = -2.6; this.vx = this.dir * 3.1; this.chao = false; Som.fx("inseto"); } return; } if (this.est === "bote") { this.grav(); if (this.toca(16, 20) && j.ferir(9, this.x)) this.vx *= -.4; if (this.chao && this.t > 5) espera_(this, "ronda"); return; } if (this.ve(140, 40)) { this.encara(dx); this.vx = this.dir * 1.5 * v; if (this.chao && this.beira(this.dir)) this.vx = 0; this.grav(); this.an += .1; if (this.t % 24 === 0) Som.fx("inseto", .4); if (Math.abs(dx) < 66 && this.t > 40) espera_(this, "ergue"); return; } this.ronda(.9); }
  desenhar(c) { let q; if (this.dorme > 0) q = 7; else if (this.tonto > 0) q = 6; else if (this.est === "ergue") q = 4; else if (this.est === "bote") q = 5; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 3) & 3 : 0; this.ponto("lacraia", q, c); }
}
Libelula.prototype.desenhar = function (c) { const f = this.mosca ? 4 : 0; this.ponto("insetos", f + (this.fora ? 0 : (this.t >> 1) & 3), c, null, this.mosca ? { esc: .8 } : null); };
class Besouro extends Bicho { // casca dura: pise em cima para pular alto
  constructor(x, y) { super(x, y, 13, 18, 2); this.raioR = 70; }
  passo() { if (this.base()) return; const j = J.jog; if (j.vy > 1 && Math.abs(j.x - this.x) < 18 && j.y > this.y - 24 && j.y < this.y - 6) { j.vy = -6.4; j.y = this.y - 24; j.chao = false; this.tonto = 60; Som.fx("pulo"); J.fx(9, this.x, this.y - 20, { vida: 8 }); return; } if (this.toca(12, 14) && j.y > this.y - 8) j.ferir(7, this.x); this.ronda(.7); }
  desenhar(c) { this.ponto("insetos", 8 + (this.fora ? 0 : Math.floor(this.an * 3) & 3), c, null, this.dorme > 0 ? { giro: 3.1 } : null); }
}
class Cogumelo { // chapéu laranja: quem cai nele dá um salto grande, de uma vez só. Se cair de novo no mesmo, fica em cima até apertar o pulo
  constructor(x, y) { Object.assign(this, { x, y, t: 0, mola: true, plataforma: true, pw: 24, pa: tam("obj_pantano", 7)[1] - 4, dx: 0, dy: 0 }); }
  lanca(j) { Object.assign(j, { vy: -8.3, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 14; Som.fx("pulo"); Som.fx("bolha"); J.fx(14, this.x, this.y - this.pa); }
  passo() { if (this.t > 0) this.t--; const j = J.jog; if (j.plat === this) { if (j.cogu !== this.x && j.est !== "morto") this.lanca(j); } else if (j.cogu === this.x && (j.chao || /corda|escada|sobe/.test(j.est))) j.cogu = null; }
  desenhar(c) { const k = V.c, e = this.t > 0 ? 1 - Math.sin(this.t / 14 * Math.PI) * .28 : 1, x = this.x - c.x, y = this.y - c.y + 3; if (e === 1) return spr("obj_pantano", 7, x, y); k.save(); k.translate(Math.round(x), Math.round(y)); k.scale(1 + (1 - e) * .5, e); spr("obj_pantano", 7, 0, 0); k.restore(); }
}

// ------------------------------------------------------------------ máquina de terraformar: anda sozinha, destruindo tudo; dá para subir nela
class Maquina extends Colosso {
  constructor(x, y, o) { super(x, y, { n: "maquina", voz: "motor", q: 1, ...o }); this.longe = false; this.d = 0; this.fimX = o.x1 * T; this.v0 = o.v || .7; this.v = 0; this.lig = o.liga * T; this.pos(); this.est = "espera"; J.maq = this; this.parou = false; }
  ligar() { this.parou = true; Som.fx("alavanca"); J.calmos = true; J.aviso(P("MÁQUINA DESLIGADA! OS BICHOS SE ACALMARAM.", "MACHINE OFF! THE CREATURES CALMED DOWN.")); Som.musica("mapa"); J.musicaV = "mapa"; }
  passo() {
    const j = J.jog, ox = this.x; this.t = (this.t || 0) + 1; if (this.est === "espera") { if (j.x > this.lig) { this.est = "anda"; this.t = 0; J.aviso(P("A MÁQUINA AINDA ESTÁ LIGADA! SUBA NELA!", "THE MACHINE IS STILL RUNNING! CLIMB ON IT!")); Som.fx("maquina"); Som.musica("suspense"); J.musicaV = "suspense"; } }
    else { const alvo = this.parou || this.d >= this.x1 - this.x0 ? 0 : j.est === "morto" ? 0 : this.x - j.x > 190 ? .2 : this.v0; this.v = aprox(this.v, alvo, .02); this.d = Math.min(this.x1 - this.x0, this.d + this.v); if (this.v > .1) { if (this.t % 10 === 0) Som.fx("motor", .1); if (this.t % 90 === 0) Som.fx("maquina"); if (this.t % 24 === 0) J.trem(2); if (this.t % 6 === 0) J.fx(15, this.frente() - sorte(0, 30), this.y - 6, { vy: -1, vx: 1 }); if (this.t % 5 === 0) J.fx(14, this.cx - 60, this.y - this.pa0(-60) - 4, { vy: -1.2, vida: 34, esc: 1.2 }); this.derruba(); } }
    this.pos(); this.dx = this.x - ox; this.pa = perfil(this.L, (j.x - this.cx) * this.dir); const f = this.frente(); if (this.v > .1 && j.x > f - 40 && j.x < f + 6 && j.y > this.y - 60 && j.plat !== this) j.ferir(20, this.x, true);
  }
  pa0(x) { return perfil(this.L, x); } frente() { return this.cx + this.L[this.L.length - 1][0]; }
  derruba() { const f = this.frente(), m = J.mapa; m.objs = m.objs.filter(o => { if (o.t !== "obj" || o.topo || o.fica || o.x * T > f || o.x * T < f - 40) return true; jorra(o.x * T, o.y * T - 20, 10, 2.6, ["#6a4a24", "#a87a3a", "#3a5a24"]); Som.fx("quebra", .2); return false; }); }
  desenhar(c) { const tr = this.v > .1 ? (J.t >> 1) & 1 : 0; spr("maquina", 0, this.cx - c.x, this.y - c.y + 4 + tr, false); if (!this.parou && J.t & 16) halo(this.cx - c.x + 20, this.y - c.y - this.pa0(20) - 6, 18, "#ffb040"); }
}

// ------------------------------------------------------------------ batalha final: o mutante na base
class MutanteF extends Bicho {
  constructor(x, y, o) { super(x, y, 54, 112, 1e9); Object.assign(this, { chefe: true, grande: true, largo: true, sempre: true, est: "espera", nome: P("O MUTANTE", "THE MUTANT"), caiu: o && o.caiu, fim: o && o.fim, k: 0 }); this.vidaMax = [18, 26, 32][J.dif]; this.vd = this.vidaMax; this.dir = -1; }
  get fora() { return this.vd <= 0; }
  acorda() { espera_(this, "ruge"); Som.fx("mutante"); J.trem(9); }
  partes() { const b = this.est === "presa" || this.est === "volta" ? 34 : 0; return [[this.x, this.y, 58, 104], [this.x + this.dir * 84, this.y - 40 + b, 30, 60]]; }
  levar(t, f) {
    if (this.est === "espera" || this.vd <= 0) return false; const fraco = this.est === "presa" || this.est === "tonta"; if (t === "flash") { if (this.est !== "tonta") espera_(this, "tonta"); this.pisca = 8; return true; } if (t === "raio") { this.vd -= 6; espera_(this, "tonta"); this.pisca = 20; Som.fx("mutante2"); J.trem(8); } else { this.vd -= Math.min(f, 3) * (fraco ? 1.5 : .55); this.pisca = 6; }
    if (this.vd <= 0) { this.vd = 0; this.dorme = 1e9; espera_(this, "caido"); J.solto = true; Som.fx("mutante"); J.trem(12); this.fim ? this.fim(this) : J.chefeCaiu(); } return true;
  }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = [.8, 1, 1.12][J.dif] * (1 + (1 - this.vd / this.vidaMax) * .22), e = this.est; if (this.vd <= 0 || e === "espera") { this.vx = 0; this.grav(); return; } if (J.trava) this.x = lim(this.x, J.trava[0] + 60, J.trava[1] - 60);
    if (e === "ruge") { this.vx = 0; this.encara(dx); this.grav(); if (this.t < 60 && this.t % 6 === 0) J.trem(5); if (this.t > 76) espera_(this, "anda"); return; }
    if (e === "ergue") { this.vx = 0; this.grav(); if (this.t < 10) this.dir = Math.sign(dx) || 1; if (this.t === 6) Som.fx("mutante2"); if (this.t > 46 / v) { espera_(this, "presa"); J.trem(11); Som.fx("pedra"); Som.fx("passo"); if (Math.abs(j.x - this.x - this.dir * 80) < 46 && j.y > this.y - 60) j.ferir(20, this.x, true); for (const d of [-1, 1]) J.novo(new Abalo(this.x + this.dir * 80 + d * 10, this.y, d, { vida: 110, v: 2.8 * v, dano: 12 })); if (this.vd < this.vidaMax * .6) for (let i = 0; i < 2; i++) J.novo(new Pedra(lim(j.x + sorte(-90, 90), J.trava ? J.trava[0] + 20 : 0, J.trava ? J.trava[1] - 20 : 1e9), this.y - 210, { raio: 9999 })); } return; }
    if (e === "presa") { this.vx = 0; this.grav(); if (this.t > 78 / v) espera_(this, "anda"); return; } if (e === "tonta") { this.vx = 0; this.grav(); if (this.t > 120) espera_(this, "anda"); return; }
    if (e === "morde") { this.vx = this.t < 14 ? this.dir * 2.4 : 0; this.grav(); if (this.t === 14) { Som.fx("morde"); J.trem(5); if (Math.abs(j.x - this.x - this.dir * 92) < 40 && j.y > this.y - 70) j.ferir(18, this.x, true); } if (this.t > 40) espera_(this, "volta"); return; } if (e === "volta") { this.vx = 0; this.grav(); if (this.t > 44 / v) espera_(this, "anda"); return; }
    if (e === "carga") { if (this.t < 34) { this.vx = -this.dir * .4; this.grav(); return; } this.vx = this.dir * 3.3 * v; this.grav(); this.an += .09; if (this.t % 12 === 0) { J.trem(5); Som.fx("passo", .15); } if (Math.abs(dx - this.dir * 30) < 70 && j.y > this.y - 46) j.ferir(18, this.x, true); if (J.trava && (this.x <= J.trava[0] + 64 && this.dir < 0 || this.x >= J.trava[1] - 64 && this.dir > 0)) { espera_(this, "tonta"); J.trem(10); Som.fx("pedra"); this.vx = 0; } return; }
    if (this.t > 20) this.encara(dx); this.vx = a > 96 ? this.dir * 1.15 * v : 0; this.grav(); this.an += Math.abs(this.vx) * .026; const p = Math.floor(this.an * 1.5); if (p !== this.pas) { this.pas = p; if (p % 2 === 0) { J.trem(4); Som.fx("passo", .15); } }
    if (a < 116 && this.t > 26 && j.y > this.y - 70) espera_(this, "morde"); else if (this.t > 88 / v) { this.k++; espera_(this, this.k % 3 === 0 ? "carga" : "ergue"); if (this.est === "carga") { this.dir = Math.sign(dx) || 1; Som.fx("mutante"); } }
  }
  desenhar(c) { const e = this.est; let q; if (e === "espera" && this.some) return; if (this.vd <= 0) q = 11; else if (e === "ruge") q = this.t < 62 ? 7 : 6; else if (e === "ergue") q = 8; else if (e === "presa") q = 9; else if (e === "tonta") q = 11; else if (e === "morde") q = this.t < 10 ? 6 : 10; else if (e === "carga" && this.t < 34) q = 7; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 1.5) % 6 : 6; spr("mutante", q, this.x - c.x + (e === "tonta" && J.t & 2 ? 1 : 0), this.y - c.y + 3, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); if (e === "tonta" || e === "presa") spr("fx", 5, this.x - c.x + this.dir * 80, this.y - c.y - 96, (J.t >> 3) & 1); }
}
class Gerador { // puxe a alavanca quando o mutante estiver perto: choque nele
  constructor(x, y, o) { Object.assign(this, { x, y, raio: 20, carga: 0, id: o && o.id, sempre: true }); }
  usar() { if (this.carga > 0) { Som.fx("nao"); J.aviso(P("O GERADOR ESTÁ CARREGANDO!", "THE GENERATOR IS RECHARGING!")); return true; } this.carga = 620; this.t = 40; Som.fx("alavanca"); Som.fx("choque"); J.golpe(this.x, this.y - 30, 120, 80, "raio", 6, 0); return true; }
  passo() { if (this.carga > 0) this.carga--; if (this.t > 0) { this.t--; if (this.t % 6 === 0) Som.fx("choque", .05); } if (!this.carga && Math.abs(J.jog.x - this.x) < 24 && Math.abs(J.jog.y - this.y) < 34) J.dicaUsar = this; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_base", 1, x, y + 3); if (this.carga > 0) { V.c.fillStyle = "#000"; V.c.fillRect(x - 14, y - 54, 28, 4); V.c.fillStyle = "#ffac34"; V.c.fillRect(x - 13, y - 53, 26 * (1 - this.carga / 620), 2); } else if (J.t & 16) spr("fx", 2, x, y - 34, false, { esc: .6 }); if (this.t > 0) { const k = V.c; for (let i = 0; i < 5; i++) { k.strokeStyle = i & 1 ? "#74ceff" : "#ffffff"; k.lineWidth = 1 + (i & 1); k.beginPath(); let X = x, Y = y - 30; k.moveTo(X, Y); const s = i % 2 ? 1 : -1; for (let p = 0; p < 7; p++) { X += s * 17; Y += sorte(-11, 11); k.lineTo(X, Y); } k.stroke(); } } }
}

// ------------------------------------------------------------------ Dimetrodon: toma sol, chia e só corre em linha curta
class Dimetro extends Bicho {
  constructor(x, y, o) { super(x, y, 22, 26, 3); this.raioR = 50; this.dir = (o && o.dir) || this.dir; }
  passo() { if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(); if (this.est === "chia") { this.vx = 0; this.encara(dx); this.grav(); if (this.t === 2) Som.fx("dimetro", .5); if (this.t > 34 / v) espera_(this, "avanca"); return; } if (this.est === "avanca") { this.vx = this.dir * 2.6 * v; if (this.beira(this.dir)) this.vx = 0; this.grav(); this.an += .14; if (this.toca(26, 22) && Math.sign(dx) === this.dir) { espera_(this, "morde"); return; } if (this.t > 44 || this.parede) espera_(this, "ronda"); return; } if (this.est === "morde") { this.vx = 0; this.grav(); if (this.t === 5) { Som.fx("morde"); if (this.toca(38, 26)) j.ferir(12, this.x); } if (this.t > 46) espera_(this, "ronda"); return; } if (this.ve(104, 34) && this.t > 50) { espera_(this, "chia"); return; } this.ronda(.4); }
  desenhar(c) { let q; if (this.dorme > 0) q = 7; else if (this.est === "chia") q = 5; else if (this.est === "morde") q = this.t < 16 ? 6 : 4; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2.8) & 3 : 4; this.ponto("dimetro", q, c); }
}
// ------------------------------------------------------------------ Coritossauros: mansos. Quando sentem o Suchomimus, chamam e fogem: é o aviso
class Corito extends Montaria {
  constructor(x, y, o) { super(x, y, "corito", 38, 60, o); this.L = lomboDe("corito"); this.t = (o.fase || 0); this.sempre = true; }
  passo() {
    this.t++; this.dy = 0; const ox = this.x, j = J.jog; if (J.medoC > 0 && !this.foge && Math.abs(J.medoX - this.x) < 520) { this.foge = 1; this.f = 0; }
    if (this.foge) { this.f++; if (this.f === 12) Som.fx("corito", .4); if (this.f > 66) { this.dir = Math.sign(this.x - J.medoX) || 1; this.x += this.dir * 2.6; this.an += .17; if (this.x < this.x0 || this.x > this.x1) { this.x = lim(this.x, this.x0, this.x1); this.foge = 0; this.pausa = 200; } } }
    else if (this.pausa > 0) this.pausa--; else { this.x += this.dir * this.v * .6; this.an += .045; if (this.x < this.x0 || this.x > this.x1) { this.x = lim(this.x, this.x0, this.x1); this.dir *= -1; this.pausa = 160; } } if (this.t % 700 === 350 && Math.abs(j.x - this.x) < 260) Som.fx("corito", 5); this.dx = this.x - ox; this.pa = perfil(this.L, (j.x - this.x) * this.dir);
  }
  levar(t) { if (this.foge) return false; this.foge = 1; this.f = 0; J.medoX = J.jog.x; return t === "dardo"; }
  desenhar(c) { let q; if (this.foge) q = this.f < 20 ? 7 : this.f < 66 ? 6 : 8 + (Math.floor(this.an * 1.6) & 3); else if (this.pausa > 0) q = this.t % 700 > 350 && this.t % 700 < 400 ? 6 : this.pausa % 160 > 50 ? 5 : 4; else q = Math.floor(this.an * 2) & 3; spr("corito", q, this.x - c.x, this.y - c.y + 2, this.dir < 0); }
}
class Nadador extends Colosso { // Coritossauro nadando: o corpo aparece pela água e as costas servem de balsa
  constructor(x, y, o) { super(x, y, { n: "coriton", v: .9, ...o }); this.sup = o.sup; }
  desenhar() {} get nadarSim() { return true; }
  quadro() { return J.medoC > 0 ? 6 : Math.floor(this.an * 1.7) & 3; }
  nadar(c) { if (!this.oculto) sprAgua(this.n, this.quadro(), this.cx - c.x, this.y - c.y + 4 + Math.round(Math.sin(J.t * .05) * 1.5), this.dir < 0, 3); }
  passo() { super.passo(); this.dy = 0; }
}
Object.defineProperty(Nadador.prototype, "longe", { get: () => false, set() {} });
Nadador.prototype.desenhar = function (c) { if (this.oculto) return; const a = this.sup * T - c.y + 6, k = V.c; k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, a)); k.clip(); spr(this.n, this.quadro(), this.cx - c.x, this.y - c.y + 4 + Math.round(Math.sin(J.t * .05) * 1.5), this.dir < 0); k.restore(); };

// ------------------------------------------------------------------ Suchomimus que sai da água e arrebenta a passarela
class Arrebenta {
  constructor(x, y, o) { Object.assign(this, { x, y, agua: o.agua * T, x0: o.x0, x1: o.x1, est: "espera", t: 0, sempre: true, largo: true, naFrente: true, dir: -1, Y: o.agua * T + 90, an: 0, nome: o.n || "suchon", gat: (o.gatilho || x / T - 12) * T, restos: o.restos || [] }); }
  passo() {
    const j = J.jog, m = J.mapa; this.t++; this.an += .12; if (this.est === "fim") return; if (this.est === "espera") { this.sx = this.x + Math.sin(this.t * .012) * 90; this.dir = Math.cos(this.t * .012) > 0 ? 1 : -1; this.Y = this.agua + 74; if (j.x > this.gat && Math.abs(j.y - this.y) < 60 && j.chao && j.est !== "morto") { this.est = "avisa"; this.t = 0; J.cena = true; J.foco = { x: this.x - 50 }; J.medoC = 240; J.medoX = this.x; Som.fx("coriton"); J.aviso(P("TEM ALGO EMBAIXO DA PASSARELA!", "THERE IS SOMETHING UNDER THE WALKWAY!")); } return; }
    if (this.est === "avisa") { this.sx = aprox(this.sx, this.x, 5); this.Y = this.agua + 74 - this.t * .5; if (this.t % 3 === 0) Fauna.bolha(this.x + sorte(-30, 30), this.agua + sorte(20, 60)); if (this.t % 9 === 0) J.trem(3); if (this.t > 46) { this.est = "salta"; this.t = 0; this.vy = -7.8; this.Y = this.agua + 150; this.dir = -1; Som.fx("splash"); Som.fx("sucho"); Ctl.vibra(160); for (const d of [-26, 0, 26]) J.fx(13, this.x + d, this.agua + 4); } return; }
    this.vy += this.Y < this.agua + 62 && this.vy > -1.4 ? .07 : .24; this.Y += this.vy; if (!this.feito && this.Y - 156 < this.y) { this.feito = true; J.trem(12); Som.fx("quebra"); Som.fx("pedra"); m.plats = m.plats.filter(p => { if (p.x + p.w <= this.x0 || p.x >= this.x1 || Math.abs(p.y * T - this.y) > 20 || p.fica) return true; for (let k = p.x; k < p.x + p.w; k++) if (m.em(k, p.y) && m.g[m.i(k, p.y)] === FINO) m.pôr(k, p.y, VAZIO); return false; }); for (const [a, b, w] of this.restos) m.plat(a, b, w); if (j.seguro[0] > this.x0 * T - 8 && j.seguro[0] < this.x1 * T) j.seguro = [(this.x0 - 2) * T, this.y]; for (let i = 0; i < 9; i++) J.fx(17, (this.x0 + (this.x1 - this.x0) * (i + .5) / 9) * T, this.y, { vy: -2 - Math.random() * 3, vx: sorte(-2, 2), g: .2, giro: i, vida: 60 }); jorra(this.x, this.y, 26, 4, ["#ceceea", "#90909c", "#ff8a24", "#ffffff"], { tam: 3 }); J.aviso(P("PULE NO CABO OU NOS PEDAÇOS QUE SOBRARAM!", "GRAB THE CABLE OR JUMP ACROSS THE PIECES!")); }
    if (Math.abs(j.x - this.x) < 34 && j.y > this.Y - 156 && j.y - j.alt < this.Y && this.vy < 3) j.ferir(18, this.x, true); if (this.vy > 0 && this.Y > this.agua + 150) { this.est = "fim"; J.cena = false; J.foco = null; Som.fx("splash"); J.fx(13, this.x, this.agua + 4); const e = J.novo(new Espreita(this.x, this.agua - 6, { n: this.nome, x0: this.x0 - 3, x1: this.x1 + 3, per: .7 })); e.t = -60; }
  }
  arte(c) { return this.est === "salta" ? [this.vy < 1 ? 4 : 5, this.x - c.x, this.Y - c.y, true] : [Math.floor(this.an * 1.3) & 3, (this.sx || this.x) - c.x, this.Y - c.y, this.dir < 0]; }
  desenhar(c) { if (this.est !== "salta") return; const k = V.c; k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, this.agua + 6 - c.y)); k.clip(); spr(this.nome, ...this.arte(c)); k.restore(); }
  nadar(c) { if (this.est !== "fim") sprAgua(this.nome, ...this.arte(c), 1); }
}
class Sombra { // bicho enorme passando devagar no fundo da água. Não ataca: só mete medo
  constructor(x, y, o) { Object.assign(this, { x, y: y + (o.fundo || 60), n: o.n, x0: o.x0 * T, x1: o.x1 * T, v: o.v || .9, dir: 1, an: 0, sempre: true, largo: true }); }
  passo() { this.an += .1; this.x += this.dir * this.v; if (this.x > this.x1) this.dir = -1; else if (this.x < this.x0) this.dir = 1; }
  desenhar() {} nadar(c) { sprAgua(this.n, Math.floor(this.an) & 3, this.x - c.x, this.y - c.y, this.dir < 0, 2); }
}
class Cascata { // cachoeira caindo atrás do caminho: a textura desce em duas camadas, a borda ondula e dá para ver o fundo através dela
  constructor(x, y, o) { Object.assign(this, { x, y0: o.y0 * T, y: y, w: (o.w || 3) * T, lado: o.lado || 0, longe: true, sempre: true, largo: true, t: 0 }); }
  passo() { this.t++; if (this.t % 9 === 0 && Math.abs(this.x - J.cam.x - V.W / 2) < V.W && Math.abs(this.y - J.cam.y - V.H / 2) < V.H) J.fx(12, this.x + sorte(-this.w / 2, this.w / 2), this.y + 2, { vida: 14, esc: sorte(.5, .9) }); }
  desenhar(c) { queda(this.x - this.w / 2 - c.x, this.y0 - c.y, this.w, this.y - this.y0, this.t, this.x); if (this.lado) fio(this.x + this.lado * this.w / 2 - c.x, this.y0 - c.y, this.lado, this.t); }
}
function queda(x, y, w, h, t, s) { // desenha uma queda d'água de qualquer tamanho
  x = Math.round(x); y = Math.round(y); if (x > V.W + 10 || x + w < -10 || y > V.H || y + h < 0) return; const k = V.c, im = IM.queda; if (!im) return; const y0 = Math.max(y, -8), y1 = Math.min(y + h, V.H + 8), b = (Y, l) => Math.sin((Y - y) * .07 - t * .16 + l * 2 + s) * 1.6 + Math.sin((Y - y) * .19 - t * .31 + l * 5) * 1.1;
  k.save(); k.beginPath(); for (let Y = y0; Y <= y1; Y += 6) k.lineTo(Math.round(x + 2 + b(Y, 0) - Math.min(4, (Y - y) * .02)), Y); k.lineTo(x, y1); k.lineTo(x + w, y1); for (let Y = y1; Y >= y0; Y -= 6) k.lineTo(Math.round(x + w - 2 + b(Y, 1) + Math.min(4, (Y - y) * .02)), Y); k.closePath(); k.clip();
  const camada = (v, dx, alfa) => { k.globalAlpha = alfa; const d = Math.floor(t * v) % 128; for (let Y = y + d - 128; Y < y1; Y += 128) { if (Y + 128 < y0) continue; for (let X = x - dx; X < x + w; X += 64) k.drawImage(im, X, Y); } }; k.fillStyle = "rgba(22,84,108,.34)"; k.fillRect(x - 4, y0, w + 8, y1 - y0); camada(3, 0, .9); camada(4.6, 27, .5); k.globalAlpha = 1;
  k.fillStyle = "rgba(255,255,255,.6)"; for (let Y = y0; Y < y1; Y += 6) { k.fillRect(Math.round(x + 2 + b(Y, 0) - Math.min(4, (Y - y) * .02)), Y, 1, 5); k.fillRect(Math.round(x + w - 3 + b(Y, 1) + Math.min(4, (Y - y) * .02)), Y, 1, 5); } if (y > -8) { k.fillStyle = "#ffffff"; k.fillRect(x, y, w, 2); k.fillStyle = "rgba(206,240,240,.8)"; k.fillRect(x, y + 2, w, 3); } k.restore();
  const p = y + h; if (p < V.H + 20) for (let i = 0; i < w + 18; i += 6) { const r = ruido1(i * 7.1 + s), a = (t * (.02 + r * .02) + r) % 1, R = 3 + a * 7; k.globalAlpha = .75 * (1 - a); k.fillStyle = r > .5 ? "#ffffff" : "#ceeaea"; k.fillRect(Math.round(x - 9 + i - R / 2), Math.round(p - 2 - a * 13 - R / 2), Math.round(R), Math.round(R * .7)); k.globalAlpha = 1; k.fillStyle = "#e8ffff"; k.fillRect(Math.round(x - 9 + i), p - 2 - ((t >> 2) + i & 1), 5, 3); }
}
function fio(x, y, l, t) { const k = V.c; for (let i = 0; i < 54; i += 2) { const h = Math.max(1, Math.round((1 - i / 54) * 4)), r = Math.sin((i + t * 1.4) * .5); k.fillStyle = r > .5 ? "#ffffff" : r > -.3 ? "#94dede" : "#34808e"; k.globalAlpha = .85 * (1 - i / 70); k.fillRect(Math.round(x + l * i - (l < 0 ? 2 : 0)), Math.round(y - h + 2), 2, h); } k.globalAlpha = 1; } // a água correndo em cima da pedra antes de cair
class QuetzV { // Quetzalcoatlus de passagem: grita, e logo depois cruza a tela na altura de quem joga
  constructor(x, y, o) { Object.assign(this, { x: -999, y, y0: o.y0 * T, y1: o.y1 * T, x0: o.x0 * T, x1: o.x1 * T, t: 200, est: "longe", per: o.per || 520, sempre: true, largo: true, an: 0, mw: 40, alt: 40, dir: 1 }); }
  levar(t, f) { if (this.est !== "passa") return false; this.pisca = 8; this.dor = (this.dor || 0) + f; if (t !== "dardo" || this.dor >= 3) { this.dor = 0; this.vy = -3; this.sobe = true; } return true; }
  passo() { const j = J.jog; this.t++; this.an += .08; if (this.pisca > 0) this.pisca--; const dentro = j.x > this.x0 && j.x < this.x1 && j.y > this.y0 && j.y < this.y1; if (this.est === "longe") { if (!dentro) this.t = Math.min(this.t, this.per - 120); else if (this.t > this.per / vel_() && j.firme > 30 && !noAr(this)) { this.est = "avisa"; this.t = 0; this.dir = Math.random() < .5 ? 1 : -1; Som.fx("quetz"); } return; } if (this.est === "avisa") { if (j.escala) { this.est = "longe"; this.t = this.per - 90; return; } this.alvo = j.y - 16; if (this.t > 60) { this.est = "passa"; this.t = 0; this.x = J.cam.x + (this.dir > 0 ? -120 : V.W + 120); this.y = this.alvo - 30; this.vy = 0; this.sobe = false; } return; } if (j.escala && !this.sobe) { this.sobe = true; this.vy = -3; } this.x += this.dir * 4.4 * vel_(); if (this.sobe) this.y += this.vy; else this.y += lim((this.alvo - this.y) * .06, -2, 2); if (!this.sobe && Math.abs(j.x - this.x - this.dir * 20) < 62 && j.y > this.y - 22 && j.y - j.alt < this.y + 4) j.ferir(14, this.x, true); if (this.t > 60 && (this.x < J.cam.x - 200 || this.x > J.cam.x + V.W + 200)) { this.est = "longe"; this.t = 0; } }
  desenhar(c) { if (this.est === "avisa" && this.t & 8) txt("!", this.dir > 0 ? 12 : V.W - 18, lim(this.alvo - c.y - 10, 44, V.H - 30), "verm", 1); if (this.est === "passa") spr("quetz", this.sobe ? Math.floor(this.an * 2) & 3 : 4, this.x - c.x, this.y - c.y + 10, this.dir < 0, this.pisca & 1 ? { tinta: "#fff" } : null); }
}
class Aviso { constructor(x, y, o) { Object.assign(this, { x, y, s: o.txt, r: o.raio || 30, ry: o.ry || 70, faz: o.faz, sempre: true }); } passo() { const j = J.jog; if (Math.abs(j.x - this.x) < this.r && Math.abs(j.y - this.y) < this.ry && j.est !== "morto") { this.morto = true; if (this.s) J.aviso(this.s); if (this.faz) this.faz(); } } desenhar() {} }
if (typeof module !== "undefined") module.exports = {};
