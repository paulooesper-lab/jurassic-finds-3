// Jurassic Finds 3, fase 5: o Vale dos Mamutes. Campo com a manada > o filhote preso no caminhão > travessia no lombo > Qianzhousaurus no meio da manada > cemitério de marfim > Mamute Ancião
"use strict";
const CAPIM_M = ["#d8b454", "#a8842c", "#f0dc8c", "#7c6420"], POEIRA_M = ["#c8a870", "#a08450", "#e4cc9c"], MARFIM_M = ["#f0e4bc", "#c8b47c", "#8c7848"];
Object.assign(CAPA, { 18: { arma: 30, fim: 40, espera: 62, ve: 200, perto: 130 }, 19: { arma: 46, fim: 30, espera: 72, ve: 215 } }); MULHER[18] = 1;

// ------------------------------------------------------------------ a manada: mamutes que andam no caminho deles. O lombo é ponte
const COSTAS_M = [11, 10, 11, 12, 12, 32]; // a que altura fica a linha das costas em cada quadro do mamute nadando
class MamutM extends Elevador {
  constructor(x, y, o) { super(x, y - 78, { dx: o.dx || 0, per: o.per || 420, fase: o.fase, w: 5 }); Object.assign(this, { pw: 38, chaoY: y, an: 0, dir: (o.dx || 0) < 0 ? -1 : 1, largo: true, sempre: true, bravo: 0, molha: o.molha ? o.molha * T : 0 }); }
  passo() { const y0 = this.y; super.passo(); if (this.molha) { this.y = this.y0 + Math.round(Math.sin(this.t * .04) * 2); this.dy = this.y - y0; } if (Math.abs(this.dx) > .12) { this.dir = Math.sign(this.dx); this.an += Math.abs(this.dx) * .055; } if (this.bravo > 0) this.bravo--; const n = Math.floor(this.an * 2); if (n !== this.np) { this.np = n; if (Math.abs(J.jog.x - this.x) < 260) { if (n % 2 === 0 && !this.molha) Som.fx("passo", .08); if (this.molha) respinga(this.x + this.dir * 40, this.molha, 4, 1.4); } } if (J.jog.plat === this && !MamutM.disse) { MamutM.disse = 1; Som.fx("manada"); J.aviso(P("ELE NEM LIGOU. SEGURE NO PELO E APROVEITE A CARONA!", "HE DOES NOT MIND. HOLD ON TO THE FUR AND ENJOY THE RIDE!")); } }
  nadando(c, x) { // corpo inteiro: as patas remam debaixo d'água e a tromba fica de fora, como o elefante de verdade. O apoio da figura é a linha das costas
    if (!this.rio) this.rio = J.mapa.aguas.find(a => this.x0 >= a.x0 * T && this.x0 < (a.x1 + 1) * T); const q = this.bravo > 0 ? 5 : Math.abs(this.dx) > .12 ? (this.t >> 4) & 3 : this.t % 128 < 64 ? 4 : 1, A = window.ARTE.spr.mamutn; if (!A) return; const k = V.c, r = this.rio; k.save(); if (r) { k.beginPath(); k.rect(0, 0, V.W, r.y * T - 16 - c.y); k.rect(r.x0 * T - c.x, 0, (r.x1 + 1 - r.x0) * T, V.H); k.clip(); } /* na beirada, o barranco fica na frente dele */ spr("mamutn", q, x, this.y - c.y + 3 + A[q][3] - (COSTAS_M[q] || 0), this.dir < 0);
    if (V.tinta) return k.restore(); const Y = Math.round(this.molha + 5 - c.y); k.fillStyle = "#e4f4ec"; for (let i = -58; i < 54; i += 9) k.fillRect(Math.round(x + i * 1 + Math.sin(this.t * .09 + i) * 2), Y, 6, 1); k.restore(); if (this.t % 26 === 0) Fauna.bolha(this.x - this.dir * sorte(20, 50), this.y + sorte(60, 84));
  }
  des(c) { const x = this.x - this.dir * 2 - c.x; if (Math.abs(x - V.W / 2) > V.W / 2 + 100) return; if (this.molha) return this.nadando(c, x); const anda = Math.abs(this.dx) > .12; spr("mamut", this.bravo > 0 ? 6 : anda ? Math.floor(this.an * 2) & 3 : this.t % 400 < 170 ? 5 : 4, x, this.chaoY - c.y + 3, this.dir < 0); }
}

// ------------------------------------------------------------------ o filhote: solto da jaula, segue a gente e empurra pedra
class MamfiM {
  constructor(x, y) { Object.assign(this, { x, y, vx: 0, vy: 0, dir: 1, t: 0, an: 0, est: "segue", chao: true, parado: 0, feliz: 0, largo: true, sempre: true }); J.mamfi = this; }
  passo() {
    this.t++; if (this.feliz > 0) this.feliz--; if (this.est !== "segue") return; const j = J.jog, m = J.mapa, L = this.alvo; let al = this.tarefa ? this.tarefa.costas() : L != null ? L : j.x - j.dir * 40;
    if (!this.tarefa && L == null && (Math.abs(j.x - this.x) > 330 || Math.abs(j.y - this.y) > 170) && j.chao) { const nx = J.cam.x + (this.x < j.x ? -26 : V.W + 26), p = nx > 20 ? m.piso(nx, j.y - 100, j.y + 110, true, true) : null; if (p != null && !m.cheio(nx, p - 12)) { this.x = nx; this.y = p; this.vy = 0; } }
    const d = al - this.x, q = Math.abs(d) > 24 || this.tarefa && Math.abs(d) > 3 ? Math.sign(d) * Math.min(2.7, .5 + Math.abs(d) * .05) : 0; this.vx = aprox(this.vx, q, .22); if (Math.abs(this.vx) > .25) { this.dir = Math.sign(this.vx); this.an += Math.abs(this.vx) * .1; this.parado = 0; } else this.parado++;
    const par = m.cheio(this.x + this.dir * 15, this.y - 10); if (par) { if (this.chao && Math.abs(d) > 20) { this.vy = -6; this.chao = false; } else if (this.vx * this.dir > 0) this.vx = 0; } this.x += this.vx; this.vy = Math.min(7, this.vy + .27); const p = this.vy >= 0 ? m.piso(this.x, this.y - 8, this.y + this.vy + 3, true, true) : null; if (p != null) { this.y = p; this.vy = 0; this.chao = true; } else { this.y += this.vy; this.chao = false; }
    if (this.parado === 240 || this.t % 700 === 350) { this.feliz = 50; if (Math.abs(j.x - this.x) < 200) Som.fx(this.som || "mamfi", .3); }
  }
  desenhar(c) { const e = this.est, q = e === "dorme" ? 7 : this.empurra ? 6 : this.feliz > 0 ? 5 : !this.chao ? 1 : Math.abs(this.vx) > .25 ? Math.floor(this.an * 2) & 3 : this.parado > 90 ? 4 : 0; if (!/preso|sai/.test(e)) spr("mamfi", q, this.x - c.x, this.y - c.y + 3, this.dir < 0); }
}
class CaminhaoM { // caminhão-jaula dos caçadores de marfim, com o filhote dentro. Alavanca atrás
  constructor(x, y) { Object.assign(this, { x, y, est: 0, t: 0, largo: true, sempre: true, longe: true }); }
  passo() {
    this.t++; const j = J.jog, bx = this.x - 122, d = Math.abs(j.x - bx); if (!this.posta) { this.posta = 1; const f = J.novo(new MamfiM(this.x - 34, this.y)); if (j.x > this.x + 130) { this.est = 1; this.t = 900; f.x = j.x - 44; f.y = j.y; } else f.est = "preso"; this.f = f; }
    if (this.est === 0) { if (this.t % 130 === 60 && Math.abs(j.x - this.x) < 260) Som.fx("mamfi", .2); if (d < 30 && Math.abs(j.y - this.y) < 26 && j.chao) { J.dicaUsar = { x: bx, y: this.y - 44 }; if (Ctl.ap.cima) { this.est = 1; this.t = 0; Som.fx("maquina"); Som.fx("jaula"); J.trem(4); this.f.est = "sai"; this.f.x = this.x - 40; } } return; }
    if (this.t === 34) { const f = this.f; f.est = "segue"; f.x = this.x - 60; f.y = this.y - 44; f.vy = -4.6; f.vx = -2; f.chao = false; f.feliz = 90; Som.fx("mamfi"); jorra(f.x, f.y - 10, 12, 2.4, CAPIM_M, { tam: 2, vida: 36 }); J.pontos += 6; J.aviso(P("O FILHOTE GRUDOU NA GENTE! QUE CABEÇADA FORTE ELE TEM.", "THE CALF IS FOLLOWING US! AND WHAT A STRONG LITTLE FOREHEAD.")); J.novo(new Item(this.x - 90, this.y - 60, 11, { cai: 1 })); } if (this.t % 40 === 0 && this.t > 60 && Math.abs(j.x - this.x) < 260) J.fx(14, this.x + 84, this.y - 70, { vy: -.7, vida: 40, esc: .7 });
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y + 3; if (Math.abs(x - V.W / 2) > V.W / 2 + 140) return; if (this.est === 1) { spr("caminhao", this.t < 14 ? 0 : 2, x, y); if (this.t < 34) spr("mamfi", 5, x - 34 - Math.max(0, this.t - 14), y - 46, true); return; } spr("caminhao", 0, x, y); const A = window.ARTE.spr.caminhao, im = IMT("caminhao"), v = V.c; if (A && im && !V.tinta) { const [sx, sy, , , ox, oy] = A[3], X = Math.round(x - 102), Y = Math.round(y - 101), f = (a, w) => v.drawImage(im, sx + a, sy + 6, w, 48, X + a, Y + 6, w, 48); f(12, 132); spr("mamfi", this.t % 260 < 130 ? 4 : this.t >> 4 & 1, x - 34, y - 46); for (const [a, w] of [[47, 3], [54, 3], [62, 2], [69, 3], [76, 8], [86, 3], [93, 3]]) f(a, w); }
    if (!V.tinta && Math.abs(J.jog.x - this.x) < 230) { const k = V.c, X = Math.round(x - 119), Y = Math.round(y - 40); k.fillStyle = "#101010"; k.fillRect(X - 5, Y - 1, 10, 15); k.fillStyle = "#c8a020"; k.fillRect(X - 4, Y, 8, 13); k.fillStyle = "#d02818"; k.fillRect(X - 1, Y - 8, 3, 12); k.fillRect(X - 3, Y - 11, 7, 5); if (J.t & 16) halo(X, Y - 8, 8, "#ff5a34"); }
  }
}
class PedraM { // pedra (ou caveira) que o filhote empurra até virar degrau
  constructor(x, y, o) { const h = o.h || 38; Object.assign(this, { x, y: y - h, Y: y, h, x0: x, x1: o.ate * T, pw: o.pw || 21, pa: 0, dx: 0, dy: 0, f: o.f || "obj_mamu", q: o.q == null ? 1 : o.q, plataforma: true, troca: true, est: 0, t: 0, largo: true, sempre: true }); if (J.jog && J.jog.x > this.x1 + 30) { this.x = this.x1; this.est = 3; } }
  costas() { return this.x - this.pw - 19; }
  passo() {
    this.t++; this.dx = 0; const j = J.jog, d = this.x - j.x; if (this.est === 3) return; const C = J.ents.find(e => e instanceof CaminhaoM), F = J.mamfi && J.ents.includes(J.mamfi) ? J.mamfi : null;
    if (this.est === 0) {
      if (Math.abs(d) < 64 && Math.abs(j.y - this.Y) < 24 && j.chao) { J.dicaUsar = { x: this.x, y: this.Y - 52 }; if (!(this.av > J.t)) { this.av = J.t + 700; J.aviso(P("PEDRA PESADA. APERTE PARA CIMA E CHAME O FILHOTE!", "HEAVY ROCK. PRESS UP AND CALL THE CALF!")); } if (Ctl.ap.cima) { if (C && C.est === 0) J.aviso(P("O FILHOTE AINDA ESTÁ PRESO NO CAMINHÃO, LÁ ATRÁS.", "THE CALF IS STILL LOCKED IN THE TRUCK, BACK THERE.")); else { this.est = 1; this.t = 0; Som.fx("apitob"); if (F) F.tarefa = this; } } } return;
    }
    if (this.est === 1) { if (!F || this.t > 170 || this.t > 24 && Math.abs(F.x - this.costas()) < 6) { this.est = 2; this.t = 0; if (F) { F.x = this.costas(); F.empurra = 1; Som.fx("mamfi"); } } return; }
    this.dx = Math.min(1.1, this.x1 - this.x); this.x += this.dx; if (F) { F.x = this.costas(); F.dir = 1; F.empurra = 1; F.an += .1; } if (this.t % 16 === 0) { Som.fx("pedra", .1); J.fx(14, this.x + this.pw, this.Y - 3, { vx: .4 }); } if (this.x >= this.x1 - .01) { this.x = this.x1; this.est = 3; J.trem(5); Som.fx("estrondo", .2); if (F) { F.empurra = 0; F.tarefa = null; F.feliz = 70; Som.fx("mamfi"); } J.pontos += 3; }
  }
  desenhar(c) { const g = this.f === "obj_mamu" ? (this.x - this.x0) / 26 : 0; spr(this.f, this.q, this.x - c.x, this.Y - c.y + 4, false, g && this.est === 2 ? { giro: Math.sin(g) * .06 } : undefined); }
}

// ------------------------------------------------------------------ bichos: tocaia no capim alto, abutre, Ceratogaulus na toca
class TocaiaM extends Tocaia {
  desenhar(c) {
    const s = this.est === 1 ? Math.round(Math.sin(this.t * .9) * 2.4) : 0, x = this.x - c.x, y = this.y - c.y + 3; spr("obj_mamu", 3, x - 17 - s, y, true); spr("obj_mamu", 3, x + 17 + s, y);
    if (this.est === 0 && this.t % 190 < 22 && !V.tinta) { const k = V.c; k.fillStyle = "#1a1206"; k.fillRect(Math.round(x) - 7, Math.round(y) - 23, 13, 5); k.fillStyle = this.t % 190 > 9 && this.t % 190 < 12 ? "#1a1206" : "#ffd834"; k.fillRect(Math.round(x) - 5, Math.round(y) - 22, 3, 3); k.fillRect(Math.round(x) + 2, Math.round(y) - 22, 3, 3); }
  }
}
class AbutreM extends Bicho { // pousado na ossada. Levanta, mira e passa rasante na altura da cabeça: abaixe
  constructor(x, y, o) { super(x, y, 10, 24, .8); Object.assign(this, { est: "pousa", voa: 1, raioR: 60, n: 0, x0: x, y0: y, dir: (o && o.dir) || -1 }); }
  grav() { if (this.dorme > 0 || this.tonto > 0) return super.grav(); this.x += this.vx; this.y += this.vy; }
  passo() {
    if (this.base()) { if (this.tonto === 1) this.est = "sobe"; return; } const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est; if (e !== "pousa") { this.an += .16; if (this.t % 26 === 0) Som.fx("asa", .3); }
    if (e === "pousa") { this.vx = this.vy = 0; if (a < 150 && Math.abs(j.y - this.y) < 130 && j.est !== "morto" && !J.calmos) { this.dir = Math.sign(dx) || 1; espera_(this, "sobe"); Som.fx("abutre"); Som.fx("asa"); } return; }
    if (e === "sobe") { const X = j.x - this.dir * 96, Y = j.y - 104; this.vx = aprox(this.vx, lim((X - this.x) * .05, -2.6, 2.6), .14); this.vy = aprox(this.vy, lim((Y - this.y) * .06, -2.6, 2.6), .16); this.grav(); if (this.t > 60 / v && Math.abs(Y - this.y) < 26 && Math.abs(X - this.x) < 40) { espera_(this, "mira"); this.dir = Math.sign(j.x - this.x) || 1; Som.fx("abutre"); } if (this.t > 300) this.morto = true; return; }
    if (e === "mira") { this.vx = aprox(this.vx, 0, .2); this.vy = Math.sin(this.t * .3) * .4; this.grav(); if (this.t > 26 / v) { espera_(this, "rasa"); this.xa = this.x; this.ya = this.y; this.D = (j.x + j.vx * 10 - this.x) * 2; this.H = j.y - 27 - this.y; this.K = Math.round(74 / v); } return; }
    if (e === "rasa") { const u = this.t / this.K, X = this.xa + this.D * u, Y = this.ya + this.H * Math.sin(Math.min(1, u) * Math.PI); this.vx = X - this.x; this.vy = Y - this.y; this.grav(); if (acertou({ x: this.x, y: this.y - 8 }, 9, 10)) j.ferir(7, this.x); if (u >= 1) { this.n++; this.dir *= -1; if (this.n > 2) { this.est = "foi"; this.t = 0; } else espera_(this, "sobe"); } return; }
    this.vx = aprox(this.vx, this.dir * 2.4, .1); this.vy = -1.4; this.grav(); if (this.t > 160) this.morto = true;
  }
  desenhar(c) { const e = this.est; this.ponto("fauna_vale", this.dorme > 0 || this.tonto > 0 || e === "pousa" ? 12 : e === "rasa" ? (this.t > this.K * .2 && this.t < this.K * .7 ? 13 : 14) : 13 + (Math.floor(this.an) & 1), c, null, this.dorme > 0 ? { giro: 1.2 * this.dir } : undefined); }
}
class CeratoM { // Ceratogaulus: o roedor de chifre. Espia da toca e some quando a gente chega
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q, t: x % 200 | 0, h: 0, largo: true }); }
  passo() { this.t++; const a = Math.abs(J.jog.x - this.x), quer = a < 34 ? 0 : this.t % 300 < 200 ? 1 : 0; this.h = aprox(this.h, quer, .09); if (a < 30 && this.q != null && Math.abs(J.jog.y - this.y) < 30) { J.novo(new Item(this.x + 26, this.y - 40, this.q, { cai: 1 })); this.q = null; Som.fx("mola", .2); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; spr("obj_mamu", 4, x, y); if (this.h > .05) { const k = V.c; k.save(); k.beginPath(); k.rect(x - 30, y - 80, 60, 58); k.clip(); spr("fauna_vale", this.t % 90 < 60 ? 8 : 9, x, y - 22 + 24 * (1 - this.h), this.t % 300 > 100); k.restore(); } }
}

// ------------------------------------------------------------------ os caçadores: ela desliza e dá rasteira, ele gira as boleadeiras
class Rasteira extends Capan {
  constructor(x, y, o) { super(x, y, Object.assign({ k: 18 }, o)); this.desl = 0; }
  adormecer(n) { this.desl = 0; Guarda.prototype.adormecer.call(this, n); }
  solta() { this.desl = 32; Som.fx("areia"); Som.fx("gritom", .3); }
  passo() {
    if (this.desl > 0 && !this.caido && !(this.dorme > 0) && !(this.tonto > 0) && !(this.redeT > 0)) { this.t++; if (this.pisca > 0) this.pisca--; this.desl--; const j = J.jog, f = this.desl / 32; this.vx = this.parede || this.beira(this.dir, 12) ? 0 : this.dir * (1 + 3.4 * f); this.grav(); if (this.desl % 3 === 0) J.fx(0, this.x - this.dir * 20, this.y - 3, { cor: escolha(POEIRA_M), tam: 2, vx: -this.dir * sorte(.2, 1.2), vy: -sorte(.4, 1.6), g: .08, vida: 26 }); if (f > .15 && Math.abs(j.x - this.x - this.dir * 14) < 24 + j.mw * .5 && j.y > this.y - 16 && j.y < this.y + 10) j.ferir(9, this.x); if (this.desl <= 0) { this.est = "ronda"; this.t = 0; } return; }
    this.desl = 0; super.passo();
  }
  corpo(c) { if (this.desl > 0 && !this.caido && !(this.dorme > 0) && !(this.tonto > 0)) return this.ponto("capa18", 10, c); super.corpo(c); }
}
class BolasT extends RedeV { // boleadeira: enrola nas pernas. Aperte tudo para soltar
  passo() { super.passo(); const j = J.jog; if (this.morto && j.preso === 150) j.preso = 100; if (this.t % 16 === 0) Som.fx("asa", .3); }
  desenhar(c) { spr("bolas", this.t >> 2 & 1, this.x - c.x, this.y - c.y, this.vx < 0, { giro: this.t * .34 }); }
}
class Boleadeira extends Capan {
  constructor(x, y, o) { super(x, y, Object.assign({ k: 19 }, o)); }
  adormecer(n) { Guarda.prototype.adormecer.call(this, n); }
  solta() { Som.fx("lanca"); J.novo(new BolasT(this.x + this.dir * 20, this.y - 40, this.dir * 3.5, -1, false)); if (!Boleadeira.disse) { Boleadeira.disse = 1; J.aviso(P("BOLEADEIRAS! PULE OU ABAIXE, SENÃO ELAS ENROLAM NAS PERNAS.", "BOLAS! JUMP OR DUCK, OR THEY WILL TANGLE YOUR LEGS.")); } }
}

// ------------------------------------------------------------------ Qianzhousaurus: focinho de pinça. No meio da manada, quem corre sem olhar leva trombada
Object.assign(FERA, { qianz: { mw: 28, alt: 72, res: 1e9, v: 1.8, cor: 4.1, dano: 12, cab: [66, 70], corpo: 86, vida: [38, 60, 62], couro: .8, voz: "qianz", voz2: "qianz2", nome: P("QIANZHOUSAURUS", "QIANZHOUSAURUS"), q: CHQ } });
class QianzN extends Chefao {
  constructor(x, y, o, n) { super(x, y, n || "qianz", { fim: b => b.dormiuN() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], y0: y, calma: 56, margem: 90, largo: true, sempre: true, lascas: POEIRA_M, avisoCorre: P("ELE VAI CORRER! DEIXE UM MAMUTE ENTRE VOCÊS DOIS!", "HE IS GOING TO CHARGE! KEEP A MAMMOTH BETWEEN YOU!") }); }
  get fora() { return this.vd <= 0; }
  levar(t, f, d) { if (this.est === "espera") return false; if (/cansa|tonta/.test(this.est)) f *= 1.4; return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && this.est !== "espera") muniCai(this); super.passo(); }
  e_espera(dx, a, v, j) { if (j.x < this.A[0] + 150 || j.x > this.A[1] || !j.chao || j.est === "morto" || Math.abs(j.y - this.y0) > 100) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 900) e.morto = true; this.escondido = false; this.x = this.A[1] + this.f.corpo + 30; this.dir = -1; espera_(this, "entra"); Som.fx(this.f.voz2); }
  aoEntrar() { J.aviso(P("QIANZHOUSAURUS, O TIRANOSSAURO DE FOCINHO COMPRIDO!", "QIANZHOUSAURUS, THE LONG-SNOUTED TYRANNOSAUR!")); }
  escolhe() { return [["pesca", "cisca", "cauda"], ["cisca", "pesca", "bote", "cauda"], ["bote", "cisca", "pesca", "cisca"]][this.furia][this.seq % (this.furia ? 4 : 3)]; }
  aoRugir() { if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item((J.trava[0] + J.trava[1]) / 2, J.cam.y + 10, 0, { cai: 1 })); } }
  e_corre(dx, a, v, j) {
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .22; if (this.t % 8 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(2.5); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 20) < 60 + j.mw && j.y > this.y - 44) j.ferir(this.f.dano, this.x, true);
    const M = J.ents.find(m => m instanceof MamutM && Math.abs(m.chaoY - this.y0) < 30 && Math.abs(m.x - this.x - this.dir * 76) < 44); if (M && this.t > 5) { M.bravo = 80; espera_(this, "tonta"); this.vx = -this.dir * 3; this.vy = -3.6; this.chao = false; this.y -= 2; J.trem(12); Som.fx("manada"); Som.fx("estrondo"); Som.fx("qianz2"); jorra(this.x + this.dir * 70, this.y - 50, 20, 3, POEIRA_M, { tam: 3, vida: 46 }); if (!this.disse) { this.disse = 1; J.aviso(P("BEM NA MANADA! ATIRE ENQUANTO ELE ESTÁ TONTO!", "RIGHT INTO THE HERD! SHOOT WHILE HE IS DIZZY!")); } return; }
    const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L + 6 : this.x >= J.trava[1] - L - 6) { espera_(this, "cansa"); this.vx = -this.dir * .6; J.trem(4); }
  }
  e_pesca(dx, a, v, j) { const k = Math.round(36 / v), t = this.t; if (t < k) { this.vx = 0; this.encara(dx, 8); this.grav(); if (t === 2) Som.fx("qianz2", .3); return; } this.vx = t < k + 12 ? this.dir * 4.2 : aprox(this.vx, 0, .4); this.grav(); if (t === k) Som.fx("morde"); if (t < k + 14 && Math.sign(dx) === this.dir && a < 104 + j.mw && j.y > this.y - 34) j.ferir(11, this.x, true); if (t > k + 40) espera_(this, "cansa"); }
  q_pesca() { const k = Math.round(36 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 13 : this.t < k + 20 ? 14 : 12; }
  e_bote(dx, a, v, j) { const t = this.t, K = Math.round(36 / v); if (t < K) { this.vx = 0; this.encara(dx, 6); this.grav(); if (t === 3) Som.fx("qianz2"); return; } if (t === K) { this.vy = -5.2; this.vx = lim(dx / 38, -4.6, 4.6); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; this.y -= 2; } this.grav(); if (this.toca(40, 60) && j.ferir(this.f.dano, this.x, true)) this.vx *= .3; if (this.chao && t > K + 5) { J.trem(8); Som.fx("passo"); espera_(this, "cansa"); } }
  q_bote() { return this.t < Math.round(36 / vel_()) ? 10 : 11; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [74, 58, 48][J.dif]) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : this.t < 12 ? 12 : 8; }
  dormiuN() { J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new Item(this.x - this.dir * 60, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 40, J.cam.y + 10, 1, { cai: 1 })); J.aviso(this.f === FERA.qianz ? P("DORMIU! A MANADA AGRADECE.", "ASLEEP! THE HERD SAYS THANKS.") : P("DORMIU ENROSCADA NO NINHO. MÃE É MÃE.", "ASLEEP, CURLED AROUND HER NEST. A MOTHER IS A MOTHER.")); }
  desenhar(c) { if (this.est === "espera" || this.escondido) return; super.desenhar(c); if (/pesca|bote/.test(this.est) && this.t < 30 && J.t & 4 && !V.tinta) txt("!", this.x - c.x, this.y - c.y - 124, "verm", 2, "c"); }
}

// ------------------------------------------------------------------ chefão: o Mamute Ancião. Uma colina que anda, com um arpão velho nas costas
class CostelaM { // osso que salta do chão: primeiro a marca, depois a ponta, e aí vira degrau e apoio
  constructor(x, y, at) { Object.assign(this, { x, y, y0: y, pw: 12, pa: 0, dx: 0, dy: 0, h: 0, plataforma: true, atravessa: true, costela: true, K: Math.round([56, 46, 40][J.dif]), t: -(at || 0), sempre: true, largo: true }); }
  get firme() { return this.h > 34; }
  passo() {
    this.t++; const t = this.t, K = this.K, y = this.y, j = J.jog; if (t === K) { Som.fx("osso"); jorra(this.x, this.y0 - 4, 10, 2.6, [...MARFIM_M, ...POEIRA_M], { tam: 2, vida: 34 }); if (Math.abs(j.x - this.x) < 13 + j.mw && j.y > this.y0 - 40) j.ferir(7, this.x); } this.h = t < K ? 0 : t < K + 8 ? (t - K) / 8 * 46 : t < K + 330 ? 46 : 46 - (t - K - 330) * 1.6; if (t > K && this.h <= 0) { this.morto = true; if (j.plat === this) j.plat = null; return; }
    this.y = this.y0 - this.h; this.dy = this.y - y; this.atravessa = !this.firme;
  }
  desenhar(c) { const x = Math.round(this.x - c.x), y = Math.round(this.y0 - c.y), k = V.c, t = this.t; if (t < 0) return; if (t < this.K) { if (V.tinta) return; const s = t & 2 ? 1 : -1; k.fillStyle = t % 10 < 6 ? "#ff5a34" : "#f0e4bc"; for (const d of [-11, -4, 3, 10]) k.fillRect(x + d + s, y - 1 - (t >> 3 & 1), 4, 2); if (t % 6 === 0) J.fx(0, this.x + sorte(-9, 9), this.y0 - 2, { cor: escolha(POEIRA_M), tam: 2, vy: -1, g: .06, vida: 20 }); return; } k.save(); k.beginPath(); k.rect(x - 30, 0, 60, y + 1); k.clip(); spr("costela", 3, x + 3, y + 50 - this.h, false); k.restore(); }
}
class DegrauM { // as presas, a cabeça e o lombo do Ancião ajoelhado
  constructor(b, X, h, pw) { Object.assign(this, { b, X, h, pw, pa: 0, dx: 0, dy: 0, x: b.x, y: b.y0, plataforma: true, atravessa: true, sempre: true, largo: true }); }
  passo() { const b = this.b, y = this.y, x = this.x; this.x = b.x + b.dir * this.X; const some = b.est === "calma" ? Math.min(1, b.t / 60) : 0; this.y = b.y0 - this.h * (1 - some * .32); this.dx = this.atravessa ? 0 : this.x - x; this.dy = this.atravessa ? 0 : this.y - y; const era = this.atravessa; this.atravessa = !(b.est === "joelho" && b.t > 46 || b.est === "calma" && b.t < 130); if (this.atravessa && !era && J.jog.plat === this) J.jog.plat = null; }
  desenhar(c) { const b = this.b; if (V.tinta || b.est !== "joelho" || b.t < 50) return; const j = J.jog, n = b.deg.indexOf(this); if (b.nivel(j) !== n || !(J.t & 16)) return; spr("fx", 5, this.x - c.x, this.y - c.y - 14 + (J.t >> 3 & 1) * 2, false, { esc: .6 }); halo(this.x - c.x, this.y - c.y - 6, 12, "#ffe45a"); }
}
class ArpaoM { constructor(x, y, d) { Object.assign(this, { x, y, vx: d * 2.2, vy: -5, t: 0, proj: true, sempre: true }); } passo() { this.t++; this.vy += .2; this.x += this.vx; this.y += this.vy; if (this.t > 150) this.morto = true; } desenhar(c) { spr("bolas", 6, this.x - c.x, this.y - c.y, false, { giro: this.t * .16 }); } }
Object.assign(FERA, { anciao: { nome: P("MAMUTE ANCIÃO", "ANCIENT MAMMOTH") } });
class Anciao {
  constructor(x, y) { Object.assign(this, { x, y, y0: y, vx: 0, vy: 0, t: 0, an: 0, dir: -1, est: "espera", chefe: true, sempre: true, largo: true, grande: true, inimigo: true, longe: true, pisca: 0, dorme: 0, seq: 0, raiva: 0, atras: 0, eng: 0, mw: 80, alt: 150, nome: FERA.anciao.nome, caiu: P("O ARPÃO SAIU! ERA DOR, NÃO ERA RAIVA. DURMA BEM, VELHINHO.", "THE HARPOON IS OUT! IT WAS PAIN, NOT ANGER. SLEEP WELL, OLD ONE."), vidaMax: [80, 142, 138][J.dif] }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || this.est === "espera"; } get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; } get fraco() { return /tonta|espirra/.test(this.est); }
  vai(e) { this.est = e; this.t = 0; }
  acorda() { const A = J.trava; this.x = A[1] - 196; this.vai("entra"); this.deg = [[146, 38, 30], [98, 82, 32], [64, 126, 32], [-26, 170, 62]].map(([a, b, d]) => J.novo(new DegrauM(this, a, b, d))); if (J.mamfi) J.mamfi.alvo = A[0] + 26; }
  nivel(j) { const h = this.y0 - j.y; return h < 30 ? 0 : h < 76 ? 1 : h < 122 ? 2 : h < 166 ? 3 : 4; }
  partes() { const d = this.dir; return this.fora ? [] : [[this.x + d * 80, this.y0, 40, 150], [this.x - d * 20, this.y0 - 30, 84, 120], [this.x + d * 124, this.y0 - 14, 26, /aspira/.test(this.est) ? 130 : 96]]; }
  levar(t, f) {
    if (this.fora || this.est === "entra") return false; if (/flash|rede/.test(t)) { if (this.cego > J.t) return true; this.cego = J.t + 560; this.pisca = 8; this.vai("tonta"); this.t = 40; return true; }
    const F = Math.min(f, 3) * (this.fraco ? 1.6 : 1); this.vd -= F; this.pisca = 6; if (this.est === "aspira" && this.t > 20) { this.eng += /bomba|gas|missil/.test(t) ? 99 : F; if (this.eng > 9) { this.vai("espirra"); Som.fx("anciaog"); J.aviso(P("ENTALOU A TROMBA! ELE VAI ESPIRRAR!", "HIS TRUNK IS CLOGGED! HE IS GOING TO SNEEZE!")); } }
    if (this.vd <= 0) { this.vd = 0; this.vai("joelho"); J.cena = false; J.foco = null; Som.fx("anciao"); J.trem(14); Ctl.vibra(220); J.aviso(P("ELE AJOELHOU! SUBA PELAS PRESAS E ARRANQUE O ARPÃO DAS COSTAS.", "HE IS ON HIS KNEES! CLIMB THE TUSKS AND PULL OUT THE HARPOON.")); } return true;
  }
  caixa() { const j = J.jog, L = J.trava; if (J.t % 110 || j.muni[0] > 8 || j.muni[1] >= 2) return; const I = J.ents.find(e => e.sola && !e.morto); if (I && Math.abs(I.x - j.x) < 150 && Math.abs(I.x - this.x) > 90) return; if (I) I.morto = true; J.novo(Object.assign(new Item(lim(j.x + (Math.sign(j.x - this.x) || 1) * 34, L[0] + 18, L[1] - 18), J.cam.y + 10, 0, { cai: 1 }), { sola: 1 })); } // a caixa cai do lado de cá, nunca embaixo dele
  bate(a, b, alto, d) { const j = J.jog, q = (j.x - this.x) * this.dir; return q > a - j.mw && q < b + j.mw && (alto ? j.y - j.alt < this.y0 - 31 && j.y > this.y0 - 92 : j.y > this.y0 - 32) && j.ferir(d, this.x, true); }
  passada(v) { this.vx = this.dir * v; this.x = lim(this.x + this.vx, J.trava[0] + 194, J.trava[1] - 194); this.an += Math.abs(v) * .026; const n = Math.floor(this.an * 2); if (n !== this.np) { this.np = n; J.trem(4); Som.fx("passo", .05); for (const s of [70, -70]) J.fx(14, this.x + s, this.y0 - 3); } }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, t = this.t, e = this.est, F = this.furia, v = DIFI[J.dif].vel * (1 + F * .08), A = J.trava, y0 = this.y0; this.vx = 0; if (e === "espera") return;
    if (e === "joelho") { J.foco = { x: (j.x + this.x) / 2, y: Math.min(y0 - 70, j.y - 24) }; if (t % 90 === 60) Som.fx("anciaog", .3); if (t === 44) { J.trem(12); Som.fx("estrondo"); } const hx = this.x - this.dir * 49; if (t > 50 && this.nivel(j) === 4 && j.chao && Math.abs(j.x - hx) < 26) { J.dicaUsar = { x: hx, y: y0 - 232 }; if (Ctl.ap.cima) { this.vai("calma"); this.dorme = 1e9; J.novo(new ArpaoM(hx, y0 - 190, -this.dir)); Som.fx("quebra"); Som.fx("anciao"); J.trem(8); J.foco = null; jorra(hx, y0 - 182, 24, 3, MUSGO_P, { tam: 3, vida: 60 }); J.solto = true; J.dormiram++; if (J.mamfi) { J.mamfi.alvo = lim(this.x + this.dir * 176, A[0] + 24, A[1] - 24); J.mamfi.feliz = 80; } J.chefeCaiu(); } } return; }
    if (e === "calma") { if (t % 70 === 50 && t < 500) J.zzz(this.x + this.dir * 110, y0 - 110); if (t === 240 && J.mamfi) J.mamfi.est = "dorme"; return; } if (!A) return; this.caixa();
    if (e === "entra") { J.cena = true; J.foco = { x: this.x - 20, y: y0 - 84 }; if (t === 70) { Som.fx("pedra"); J.trem(6); J.aviso(P("A COLINA... SE MEXEU?", "DID THAT HILL... JUST MOVE?")); } if (t > 70 && t < 130 && t % 9 === 0) { J.trem(3); J.fx(0, this.x + sorte(-120, 90), y0 - sorte(90, 180), { cor: escolha(MUSGO_P), tam: 3, vy: 1, g: .1, vida: 60 }); } if (t === 150) { Som.fx("anciao"); J.trem(14); Ctl.vibra(300); } if (t > 226) { J.cena = false; J.foco = null; this.vai("anda"); J.aviso(P("QUATRO PRESAS! PRESA BAIXA, PULE. PRESA ALTA, ABAIXE.", "FOUR TUSKS! LOW TUSKS, JUMP. HIGH TUSKS, DUCK.")); } return; }
    J.foco = { x: lim((j.x + this.x + this.dir * 60) / 2, j.x - V.W / 2 + 60, j.x + V.W / 2 - 60), y: Math.min(y0 - 70, j.y - 30) }; // a câmera mostra o bicho inteiro
    if (F > this.raiva && !/espirra|tonta|vira/.test(e) && !(/baixa|alta|pisa/.test(e) && t < 80)) { this.raiva = F; this.vai("urro"); Som.fx("anciao"); J.trem(11); Ctl.vibra(180); return; }
    if (e === "urro") { if (t === 30) { const m = (A[0] + A[1]) / 2; J.novo(new Item(m - 30, J.cam.y + 10, F === 1 ? 7 : 1, { cai: 1 })); if (F === 1) J.novo(new Item(m + 30, J.cam.y + 8, 20, { cai: 1 })); } if (t > 66) this.vai("anda"); return; }
    const dx = j.x - this.x, fr = dx * this.dir;
    if (e === "vira") { if (t === 14) this.dir *= -1; if (t > 28) this.vai("anda"); return; }
    if (e === "anda") {
      this.atras = fr < -30 ? this.atras + 1 : 0; if (this.atras > 34 / v) { this.atras = 0; this.vai("vira"); return; } if (fr > 176) this.passada((fr > 260 ? 1.15 : .75) * v); else if (fr > 0 && fr < 150) this.passada(-.62 * v);
      if (t > [100, 80, 66][J.dif] - F * 8 && fr > -30) { this.seq++; let g = [["baixa", "pisa", "alta"], ["aspira", "baixa", "alta", "pisa"], ["alta", "aspira", "baixa", "pisa"]][F][this.seq % (F ? 4 : 3)]; if (/baixa|alta/.test(g) && fr > 215 || fr < 70) g = "pisa"; this.vai(g); this.pego = 0; this.combo = 0; if (g === "aspira") { this.eng = 0; if (!this.disseA) { this.disseA = 1; J.aviso(P("ELE PUXA O AR! CORRA PARA LONGE OU SEGURE NUMA COSTELA.", "HE IS SUCKING THE AIR IN! RUN AWAY OR HOLD ON TO A RIB.")); } } } return;
    }
    if (e === "baixa" || e === "alta") {
      const K = Math.round((this.combo ? 34 : [58, 47, 42][J.dif]) / (1 + F * .06)), alto = e === "alta"; this.K = K; if (t === 2) Som.fx("anciaog", .3); if (t === K) { Som.fx("ventania"); Som.fx("lanca"); J.trem(5); } if (t >= K && t < K + 15) { this.x = lim(this.x + this.dir * 3.1, A[0] + 194, A[1] - 194); if (!alto && t % 2 === 0) J.fx(14, this.x + this.dir * sorte(80, 170), y0 - 3); if (!this.pego && this.bate(52, 170, alto, 12)) this.pego = 1; }
      if (t > K + 44) { if (F > 0 && !this.combo && (this.seq & 1 || F > 1) && fr > 0) { this.vai(alto ? "baixa" : "alta"); this.combo = 1; this.pego = 0; } else this.vai("anda"); } return;
    }
    if (e === "pisa") { const K = Math.round([54, 44, 38][J.dif]); this.K = K; if (t === 4) Som.fx("anciaog", .3); if (t === K) { J.trem(14); Ctl.vibra(160); Som.fx("estrondo"); Som.fx("passo"); const X = this.x + this.dir * 62; if (Math.abs(j.x - X) < 46 + j.mw && j.y > y0 - 40) j.ferir(13, X, true); for (const d of [-1, 1]) J.novo(new Abalo(X + d * 46, y0, d, { dano: 8, v: 2.5 * v, vida: 100 })); const n = 2 + F; for (let i = 0; i < n; i++) J.novo(new CostelaM(lim(j.x + (i - (n - 1) / 2) * 62 + sorte(-8, 8), A[0] + 26, A[1] - 26), y0, 34 + i * 8)); } if (t > K + 46) this.vai("anda"); return; }
    if (e === "aspira") {
      if (t < 24) { if (t === 3) Som.fx("ventania"); return; } if (t % 50 === 0) Som.fx("ventania", .3); const X = this.x + this.dir * 176, d = (j.x - X) * this.dir, seg = J.ents.find(q => q.costela && q.firme && Math.abs(q.x - j.x) < 19); if (t % 2 === 0) J.fx(0, X + this.dir * sorte(60, 230), y0 - sorte(4, 130), { cor: escolha(POEIRA_M), tam: 2, vx: -this.dir * sorte(3, 5), vy: sorte(-1, .2), g: 0, vida: 34 });
      if (j.est !== "morto" && d > -90) { if (seg) { if (!this.disseS && t > 40) { this.disseS = 1; J.aviso(P("ISSO! SEGURE FIRME NA COSTELA.", "THAT'S IT! HOLD ON TO THE RIB.")); } } else { const n = j.x - this.dir * [1.05, 1.3, 1.5][J.dif]; if (!J.mapa.cheio(n - this.dir * j.mw, j.y - 12)) j.x = lim(n, A[0] + 8, A[1] - 8); } if (d < 16 && !seg && j.inv <= 0) { if (j.ferir(12, this.x, true)) { j.vx = this.dir * 5; j.vy = -4.4; j.chao = false; } this.vai("anda"); return; } }
      if (t > [150, 165, 180][J.dif]) this.vai("anda"); return;
    }
    if (e === "espirra") { if (t === 34) { Som.fx("estoura"); Som.fx("anciao"); J.trem(12); const X = this.x + this.dir * 150; jorra(X, y0 - 150, 40, 4.6, ["#c8e8f0", "#ffffff", ...POEIRA_M], { tam: 3, vida: 50 }); J.novo(new Item(X, y0 - 150, 0, { cai: 1 })); } if (t > 50) this.vai("tonta"); return; }
    if (e === "tonta" && t > [200, 165, 140][J.dif]) this.vai("anda");
  }
  desenhar(c) {
    const e = this.est, t = this.t, x = this.x - c.x, y = this.y0 - c.y + 4, d = this.dir, k = V.c; if (Math.abs(x - V.W / 2) > V.W / 2 + 220) return; let q, o;
    if (e === "espera" || e === "entra" && t < 96) q = 14; else if (e === "entra") q = t < 116 ? 13 : t < 150 ? 4 : t < 214 ? 5 : 4; else if (e === "urro") q = t < 58 ? 5 : 4; else if (e === "anda") q = this.vx ? Math.floor(this.an * 2) & 3 : 4; else if (e === "vira") q = t < 14 ? 1 : 3; else if (e === "baixa") q = t < this.K ? 6 : t < this.K + 26 ? 7 : 6; else if (e === "alta") q = t < this.K ? 12 : t < this.K + 26 ? 8 : 4; else if (e === "pisa") q = t < this.K ? 9 : 10; else if (e === "aspira") q = 11; else if (e === "espirra") q = t < 34 ? 12 : 5; else if (e === "tonta") q = 13; else if (e === "joelho") q = t < 20 ? 12 : t < 40 ? 13 : 14; else q = 15; if (this.pisca > 0 && e === "anda") q = 4;
    if (e === "vira") o = { escx: 1 }; if (this.pisca & 1) o = { tinta: "#ffffff" }; const tr = e === "aspira" && t > 24 || e === "tonta" ? (J.t >> 2 & 1) : 0; spr("anciao", q, x + tr, y, d < 0, o); if (V.tinta) return;
    if (/baixa|alta/.test(e) && t < this.K && t % 8 < 5) { const h = e === "baixa" ? 9 : 47, Y = Math.round(this.y0 - c.y - h); k.fillStyle = "#ff5a34"; for (let i = 60; i < 216; i += 13) k.fillRect(Math.round(x + d * i) - 4, Y, 8, 2); if (e === "alta" || t > this.K - 25) txt(e === "baixa" ? P("PULE!", "JUMP!") : P("ABAIXE!", "DUCK!"), lim(x + d * 150, 30, V.W - 30), Y - 14, "verm", 1, "c"); }
    if (this.fraco && e === "tonta") for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + d * 88 + Math.cos(J.t * .08 + a) * 34, y - 178 + Math.sin(J.t * .08 + a) * 7, false, { esc: .7 });
  }
}

const jaFoiM = (e, f) => jaPassou(e, f) || new Nada_();
Object.assign(CRIAR, {
  mamutm: e => new MamutM(e.X, e.Y, e), caminhaom: e => new CaminhaoM(e.X, e.Y), pedram: e => new PedraM(e.X, e.Y, e), tocaiam: e => jaFoiM(e, () => new TocaiaM(e.X, e.Y, e)), abutrem: e => new AbutreM(e.X, e.Y, e), ceratom: e => new CeratoM(e.X, e.Y, e), rasteira: e => new Rasteira(e.X, e.Y, e), boleadeira: e => new Boleadeira(e.X, e.Y, e), qianzn: e => jaFoiM(e, () => new QianzN(e.X, e.Y, e))
});

// ------------------------------------------------------------------ os fundos: a manada ao longe, Chilesaurus pastando e o pterossauro do tamanho de uma girafa
const LONGE_M = (lista, tom, y1, f) => (C, cam, t, sobe) => { const era = V.tom, y0 = Math.round(y1 + sobe * .07); V.tom = tom; for (const [x, q, e, v] of lista) { const X = Math.round(((x - cam.x * .2 + t * v) % 1700 + 1700) % 1700 - 140); if (X > V.W + 90) continue; f(X, y0, q, e, v, t, x); } V.tom = era; };
const manadaM = LONGE_M([[120, 0, .42, .05], [190, 0, .36, .05], [236, 1, .5, .05], [300, 0, .4, .05], [900, 0, .44, .05], [960, 1, .5, .05], [1010, 0, .38, .05]], "#d8b47c", 146, (X, y, q, e, v, t, x) => q ? spr("mamfi", (t + x >> 4) & 3, X, y + 1, false, { esc: e * 1.1, alfa: .9 }) : spr("mamut", (t + x >> 4) & 3, X, y, false, { esc: e, alfa: .9 }));
const pastoM = LONGE_M([[420, 2, .6, 0], [470, 0, .52, 0], [1240, 2, .6, 0], [1300, 3, .55, 0]], "#c8b078", 156, (X, y, q, e, v, t, x) => spr("fauna_vale", (t + x) % 380 < 200 ? q : (q + 1) & 3, X, y, x % 3 === 0, { esc: e, alfa: .92 }));
const ceuM = LONGE_M([[260, 0, .62, -.42], [980, 0, .8, -.5]], "#e4c8a0", 60, (X, y, q, e, v, t, x) => spr("fauna_vale", (t + x >> 3) % 24 > 8 ? 7 : 4 + ((t + x >> 3) & 3) % 3, X, y + Math.sin(t * .01 + x) * 9, true, { esc: e, alfa: .9 }));
const urubuM = LONGE_M([[200, 0, .5, .3], [260, 1, .44, .26], [840, 0, .5, .3], [1210, 1, .6, -.3]], "#8c5c8c", 54, (X, y, q, e, v, t, x) => spr("fauna_vale", 13 + ((t + x >> 4) & 1), X, y + Math.sin(t * .02 + x) * 14, v < 0, { esc: e, alfa: .85 }));
PECAS.mamu = ["meio2_mamu", [[10, 47, 41, 80]], [[65, 68, 72, 59]], [[150, 41, 80, 86]], [[239, 0, 118, 127]], [[375, 76, 103, 51]], [[496, 4, 35, 123]]];
Object.assign(CENARIOS, {
  mamu: { chao: 42, l: [["pano", "pano_mamu", { y: -28, vy: .07 }], ["faz", ceuM], ["faz", manadaM], ["faz", pastoM], ["solta", "mamu", { v: .44, base: 168, vy: .5, vao: [70, 200] }]] },
  ossar: { chao: 42, l: [["pano", "pano_ossar", { y: -28, vy: .07 }], ["faz", urubuM], ["nevoa", "rgba(190,150,200,.10)"]] }
});

Object.assign(CONSTRUIR, {
  mamutes() {
    MamutM.disse = Boleadeira.disse = 0; J.mamfi = null; const W = 560, H = 60, A = 42, B = 37, D = 44, E = 39, LUTA = [462, 516], m = new Mapa(W, H, "mamu"); m.ini = [4, A]; m.fim = [548, E]; m.cor = ["#1c4454", "#4c94a4", "#c4ecec"]; m.cacos = LASCA; m.quebra = "mamu"; m.suave = 1; m.peixes = "peixesv"; m.fundoA = "pano_riovale"; m.fundoY = 82;
    m.trechos = [{ x0: 0, x1: 262, terra: "mamu", cen: "mamu" }, { x0: 262, x1: W, terra: "ossar", cen: "ossar", mescla: 150, funde: 72 }];
    m.metas = [[22, 40], [40, A], [56, A], [82, A], [98, B], [112, B], [136, B], [150, B], [168, A], [204, A], [216, A], [232, B], [252, B], [270, 40], [286, D], [306, D], [326, D], [352, 40], [370, 40], [392, 40], [408, 35], [430, E], [452, E], [548, E, "arena"]];
    m.terreno([[0, A], [14, A], [18, 40], [28, 40], [32, A], [95, A]]).terreno([[95, B], [108, B]]).agua(108, 133, 38).terreno([[134, B], [150, B], [160, A], [228, A]]).terreno([[228, B], [240, B]]).agua(240, 251, 38).terreno([[252, B], [262, B], [276, D], [310, D]]).agua(310, 325, 45).terreno([[326, D], [340, D], [348, 40], [402, 40]]).terreno([[402, 35], [420, 35], [428, E], [W, E]]);
    for (const a of m.aguas) if (a.x0 > 300) a.cor = ["#2c1c4c", "#8464a4", "#e0c4ec"];

    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), s = de("ossar"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, laje = (x, y, w) => m.plat(x, y, w || 7, "mamu"), presa = (x, y, w) => m.plat(x, y, w || 7, "ossar"), aviso = (x, y, raio, a, b) => e("aviso", x, y, { raio, txt: P(a, b) }), topo = (f, n, x, y, w, q) => { const h = altN("obj_" + f, n) / T, k = Math.max(1, Math.floor(h - .15)); m.obj(n, x, y + (h - k) + .1 + ((q && q.dy) || 0), Object.assign({ f }, q)); if (w) nada(x, y - k, w); return y - k; };

    // 1. o campo
    aviso(5, A, 60, "MAMUTES! UMA MANADA INTEIRA, VIVINHA. A ILHA MISTURA TODAS AS ERAS.", "MAMMOTHS! A WHOLE LIVING HERD. THIS ISLAND MIXES EVERY AGE."); o(0, 9, A + .2); o(7, 6, A); e("ceratom", 13, A, { q: 0 }); o(6, 16, 41.1); it([[12, A, 0], [22, 40, 11]]);
    e("mamutm", 20, 40, { dx: 6, per: 760 }); laje(16, 36, 4); it([[26, 34, 11]]); e("compyr", 27, 40, {}); e("compyr", 30, 41, {}); o(3, 34, A); o(3, 36.6, A, { vira: 1 }); e("tocaiam", 40, A, { raio: 6 }); o(0, 44, A + .2, { vira: 1 }); it([[37, A, 0], [46, A, 17]]); e("tocaiam", 49, A, { raio: 5, n: 2, fraco: 1 }); o(6, 52, A); o(3, 53.4, A);
    // 2. o caminhão dos caçadores
    e("posto", 56, A); aviso(57, A, 30, "CAÇADORES DE MARFIM. E TEM UM FILHOTE PRESO NAQUELA JAULA!", "IVORY HUNTERS. AND THERE IS A CALF LOCKED IN THAT CAGE!"); e("boleadeira", 64, A, { dir: -1 }); e("caminhaom", 74, A, {}); it([[60, A, 0]]); e("rasteira", 84, A, { dir: -1 }); o(7, 82, A); it([[81, A, 2]]);
    e("pedram", 87.4, A, { ate: 93.4 }); o(3, 89.6, A + .1); o(6, 97, B); it([[98, B, 11], [101, B, 0]]); e("ceratom", 100, B, { q: 17 });
    // 3. a travessia no lombo
    e("posto", 104, B); aviso(104, B, 26, "O RIO É FUNDO, MAS PARA ELES É RASO. VÁ DE LOMBO EM LOMBO!", "THE RIVER IS DEEP, BUT NOT FOR THEM. HOP FROM BACK TO BACK!"); e("mamutm", 111, 42, { dx: 7, per: 460, molha: 38 }); e("mamutm", 124, 42, { dx: 7, per: 460, fase: 230, molha: 38 }); it([[115, 34, 0], [121, 33, 11], [128, 34, 0]]); e("abutrem", 138.4, B - 3, { dir: -1 }); o(5, 138.4, B + .2); laje(136, B - 3, 4);
    e("posto", 142, B); e("rasteira", 147, B, { dir: -1 }); o(0, 145, B + .2); it([[144, B, 0], [150, B, 1]]); e("tocaiam", 154, 39, { raio: 5 }); o(3, 158, 41);
    // 4. o Qianzhousaurus no meio da manada
    e("posto", 162, A); it([[164, A, 7], [165.6, A, 0]]); aviso(162, A, 26, "A MANADA FICOU QUIETA. MAU SINAL.", "THE HERD WENT QUIET. BAD SIGN."); e("mamutm", 181, A, { dx: 10, per: 900 }); e("qianzn", 196, A, { x0: 167, x1: 203 }); o(7, 170, A); o(0, 206, A + .2);
    e("posto", 209, A); it([[210.4, A, 0]]); e("compyr", 213, A, {}); e("compyr", 215, A, {}); e("boleadeira", 218, A, { dir: -1 }); e("pedram", 220.4, A, { ate: 226.4 }); o(4, 223, A); o(6, 231, B); it([[232, B, 11], [234, B, 17]]); o(3, 235, B); e("rasteira", 238, B, { dir: -1 });
    e("quebra", 243, B, { w: 4 }); e("quebra", 248.6, B, { w: 4 }); it([[246, 34, 0]]); e("posto", 254, B); aviso(255, B, 26, "AQUI É SILÊNCIO. É PARA CÁ QUE OS MAMUTES VÊM QUANDO FICAM VELHINHOS.", "IT IS QUIET HERE. THIS IS WHERE MAMMOTHS COME WHEN THEY GROW OLD.");
    // 5. o cemitério de marfim
    s(0, 262, B + .3); s(7, 268, 40.2); it([[272, 42, 0]]); const c1 = topo("ossar", 2, 281, D, 0, { dy: -.15 }); nada(279.5, c1, 3); e("abutrem", 279.5, c1, {}); it([[279.6, D, 17]]); s(0, 289, D + .3); e("tocaiam", 288, D, { raio: 5 }); const r1 = topo("ossar", 1, 299, D, 0, { dy: -.3 }); m.plat(295, r1, 4, "nada").plat(299, r1 + 1, 3, "nada").plat(302, r1 + 2, 1, "nada"); it([[297, r1, 11], [297, D, 0], [301, r1 + 1, 16]]); e("compyr", 298, D, {}); e("compyr", 301, D, {}); e("posto", 305, D);
    presa(311, 42, 5); e("quebra", 319.4, 40, { w: 4 }); presa(322, 42, 4); it([[314, 41, 0], [319.4, 37, 11]]); e("abutrem", 328.6, D, {}); s(3, 330, D + .1); e("posto", 332, D); e("tocaiam", 337, D, { raio: 5, n: 2, fraco: 1 }); s(0, 343, 43);
    // o acampamento do marfim
    s(5, 353, 40.1); s(4, 357, 40.1); nada(357, 38, 2); it([[357, 38, 9], [350, 40, 0]]); e("boleadeira", 360, 40, { dir: -1 }); s(6, 363, 40.1); presa(364, 36, 7); e("rasteira", 368, 40, { dir: -1 }); it([[367, 36, 11], [369, 36, 19]]); s(4, 372, 40.1); s(4, 374.2, 40.1); nada(373, 38, 4); it([[373, 38, 2]]); e("posto", 376, 40); aviso(377, 40, 26, "TONELADAS DE MARFIM. O SONO DESSES AÍ EU FAÇO QUESTÃO.", "TONS OF IVORY. I WILL ENJOY PUTTING THESE GUYS TO SLEEP."); e("boleadeira", 384, 40, { dir: -1 }); e("rasteira", 387, 40, { dir: -1 }); const c2 = topo("ossar", 2, 381, 40, 0, { dy: -.15 }); nada(379.5, c2, 3); it([[379.5, c2, 0]]);
    e("pedram", 393.4, 40, { ate: 400 }); s(0, 397, 40.3); s(7, 405, 35.1); it([[407, 35, 17], [404, 35, 0]]); e("abutrem", 411, 35, {}); s(3, 412, 35.1); e("abutrem", 418, 35, {}); s(3, 418, 35.1, { vira: 1 });
    // o silêncio antes da colina
    s(0, 430, E + .3); s(0, 438, E + .3, { vira: 1 }); s(0, 446, E + .3); e("posto", 434, E); it([[436, E, 7], [440, E, 0], [442, E, 1], [444, E, 20], [448, E, 18]]); aviso(441, E, 26, "QUE COLINA ESQUISITA. TEM MUSGO, TEM MARFIM... E ESTÁ RESPIRANDO.", "WHAT A STRANGE HILL. IT HAS MOSS, IT HAS IVORY... AND IT IS BREATHING."); e("posto", 454, E);
    // 6. a clareira do Ancião
    s(7, 470, E + .1); s(3, 486, E + .1); e("arena", LUTA[0], E, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefemamute", chefe: (x, y) => new Anciao(LUTA[1] * T - 196, E * T) });
    s(0, 524, E + .3); s(7, 531, E + .1); s(3, 537, E + .1); e("saida", 548, E, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
