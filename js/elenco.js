// Jurassic Finds, elenco das fases 3 a 10: chefões com o mesmo esqueleto e golpes próprios, o Galimimo que se monta, bichos calmos, pterossauros e gente fantasiada
"use strict";
const CHQ = { corre: [0, 1, 2, 3, 4, 5, 6, 7], parado: 8, ruge: 9, baixo: 10, bote: 11, tonto: 17, dorme: 19 }; // ordem dos quadros de todos os chefões grandes
Object.assign(FERA, {
  espirap: { mw: 20, alt: 48, res: 4, v: 1.9, cor: 3.4, dano: 12, cab: [46, 46], salta: 1, vida: [6, 8, 11], couro: 1, voz: "espirap", nome: P("RAPTOR ESPINOSSAURO", "SPINO RAPTOR") },
  irrit: { mw: 28, alt: 60, res: 7, v: 1.4, cor: 3.2, dano: 14, cab: [74, 44], corre: 1, salta: 1, vida: [8, 12, 16], couro: 1, voz: "irrit", nome: P("IRRITATOR", "IRRITATOR") },
  bauru: { mw: 26, alt: 36, res: 5, v: 1.7, cor: 4.1, dano: 12, cab: [54, 22], corre: 1, salta: 1, vida: [7, 10, 13], couro: 1, voz: "bauru", nome: P("BAURUSSÚQUIO", "BAURUSUCHUS") },
  trexc: { mw: 52, alt: 122, res: 1e9, v: 1.25, cor: 3.6, dano: 17, cab: [122, 104], corpo: 150, vida: [36, 50, 54], couro: .75, voz: "trexc", voz2: "trexc2", nome: P("TIRANOSSAURO DO PALCO", "TYRANNOSAUR ON STAGE"), q: CHQ },
  muta: { mw: 40, alt: 100, res: 1e9, v: 1.7, cor: 3.6, dano: 13, cab: [96, 80], corpo: 112, vida: [36, 50, 56], couro: .75, voz: "muta", voz2: "muta2", nome: P("O QUE VEIO DA AREIA", "THE THING FROM THE SAND"), q: CHQ },
  posto: { mw: 52, alt: 104, res: 1e9, v: 1.4, cor: 3.9, dano: 12, cab: [116, 46], corpo: 140, vida: [36, 46, 50], couro: .75, voz: "posto", voz2: "posto2", nome: P("POSTOSSUCO", "POSTOSUCHUS"), q: CHQ },
  oxa: { mw: 56, alt: 118, res: 1e9, v: 1.25, cor: 3.7, dano: 17, cab: [142, 88], corpo: 166, vida: [38, 58, 64], couro: .75, voz: "oxa", voz2: "oxa2", nome: P("OXALAIA QUILOMBENSIS", "OXALAIA QUILOMBENSIS"), q: CHQ },
  trexf: { mw: 52, alt: 122, res: 1e9, v: 1.35, cor: 3.9, dano: 15, cab: [124, 104], corpo: 152, vida: [42, 58, 61], couro: .72, voz: "trexf", voz2: "trexf2", nome: P("O REI ACORRENTADO", "THE CHAINED KING"), q: CHQ },
  carnotr: { mw: 28, alt: 74, res: 1e9, v: 2, cor: 4.9, dano: 13, cab: [66, 60], corpo: 80, vida: [34, 46, 52], couro: .8, voz: "carnotr", voz2: "carnotr", nome: P("CARNOTAURO RELÂMPAGO", "LIGHTNING CARNOTAURUS") }
});
const PEDRISCO = ["#d8c49a", "#a88c5c", "#74603c", "#f0e0b8"], FAISCA = ["#ffffff", "#ffee74", "#74ffe8", "#ffac34"];
const anel = (x, y, r, cor) => { const c = V.c; c.fillStyle = cor; const n = Math.max(12, Math.round(r * 1.1)); for (let i = 0; i < n; i++) { const a = i / n * 6.283; c.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * .8), 2, 2); } };
const corre0 = (e, x0, x1) => e.x > x0 && e.x < x1;

// ------------------------------------------------------------------ chefão: entra em cena, morde, pisa, varre com a cauda e corre. Cada um acrescenta os seus golpes com e_<nome>
class Chefao extends Fera {
  constructor(x, y, n, o) { super(x, y, Object.assign({ n, chefe: 1, dir: -1 }, o || {})); Object.assign(this, { escondido: true, olho: .8, seq: 0, corridas: 0, margem: 34, dano0: this.f.dano }); }
  get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; }
  acorda() { this.escondido = false; this.x = J.trava[1] + this.f.corpo + 30; this.dir = -1; espera_(this, "entra"); Som.fx(this.f.voz); Ctl.vibra(160); }
  partes() { const e = this.est, b = /volta|morde|cisca|tonta/.test(e) ? 26 : 0, [cx, cy] = this.f.cab; return [[this.x, this.y, this.mw + 10, this.alt], [this.x + this.dir * cx, this.y - cy + 26 + b, 26, 46], [this.x - this.dir * (this.mw + 34), this.y - this.alt * .5, 34, 32]]; }
  levar(t, f, d) { if (/entra|some|fundo|sai$/.test(this.est)) return false; const v = this.vd, ok = super.levar(t, f, d); if (ok && this.vd < v) this.dor = 10; if (ok && /flash|rede/.test(t) && this.vd > 0) this.t = 30; return ok; }
  chuvaDe(cria, n) { const [a, b] = J.trava || [this.x - 200, this.x + 200], j = J.jog; for (let i = 0; i < n; i++) J.novo(cria(lim(j.x + (i - (n - 1) / 2) * 76 + sorte(-10, 10), a + 20, b - 20), i)); }
  bateu() { } // quando a corrida termina na parede
  escolhe() { return this.seq % 2 ? "pisa" : "cisca"; }
  passo() {
    const e = this.est, j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_() * (1 + this.furia * .09), g = this["e_" + e]; if (this.dor > 0) this.dor--; if (this.vd <= 0 || !g) return super.passo();
    if (this.t > 1500 && e !== "espera" && this.e_anda && J.trava) espera_(this, "anda"); // segurança: chefe nenhum fica preso no mesmo golpe
    this.t++; if (this.pisca > 0) this.pisca--; if (this.redeT > 0) this.redeT--; if (e !== "entra" && e !== "some" && e !== "fundo" && J.trava) this.x = lim(this.x, J.trava[0] + this.margem, J.trava[1] - this.margem); g.call(this, dx, a, v, j);
  }
  e_entra() { // entra andando; a câmera vai até ele e volta
    J.cena = true; J.foco = { x: this.x - 40, y: this.y - 70 }; if (this.x > J.trava[1] - this.f.corpo - 40) { this.x -= 3; this.vx = -3; this.vy = 0; this.an += .18; if (this.t % 13 === 0) { J.trem(5); Som.fx("passo", .1); } return; }
    this.vx = 0; this.grav(); this.urro = (this.urro || 0) + 1; if (this.urro === 12) { Som.fx(this.f.voz); J.trem(10); Ctl.vibra(200); this.aoEntrar && this.aoEntrar(); } if (this.urro > 84) { J.cena = false; J.foco = null; espera_(this, "anda"); }
  }
  e_tonta() { this.vx = aprox(this.vx, 0, .15); this.grav(); if (this.t > 150) espera_(this, "anda"); }
  e_morde(dx, a, v, j) { this.vx = this.t < 24 ? 0 : this.t < 34 ? this.dir * 2 : 0; this.grav(); if (this.t === 4) Som.fx(this.f.voz2); if (this.t === 29) { Som.fx("morde"); if (this.boca(38, 80)) j.ferir(this.f.dano, this.x); } if (this.t > 46) espera_(this, "volta"); }
  e_pisa(dx, a, v) { this.vx = 0; this.grav(); if (this.t === 38) { J.trem(9); Som.fx("passo"); Som.fx("pedra"); for (const d of [-1, 1]) J.novo(new Abalo(this.x + this.dir * 30 + d * 26, this.y, d, { dano: 11, v: 2.5 * v })); this.aoPisar && this.aoPisar(); } if (this.t > 60) espera_(this, "volta"); }
  e_cauda(dx, a, v, j) { const L = this.f.corpo; this.vx = 0; this.grav(); if (this.t === 30) { this.dir *= -1; Som.fx("lanca"); J.fx(14, this.x + this.dir * L * .8, this.y - 6); } if (this.t > 30 && this.t < 40 && Math.abs(j.x - (this.x + this.dir * L * .62)) < L * .5 && j.y > this.y - 44) j.ferir(12, this.x, true); if (this.t > 60) espera_(this, "anda"); }
  e_cisca(dx, a, v) { this.vx = 0; this.encara(dx); this.grav(); if (this.t === 2 && this.corridas < 2 && this.avisoCorre) J.aviso(this.avisoCorre); if (this.t % 13 === 0) { J.fx(14, this.x - this.dir * 20, this.y - 2); Som.fx("caixa", .1); J.trem(1.5); } if (this.t > (this.corridas < 2 ? 78 : 60) / v) { this.corridas++; espera_(this, "corre"); Som.fx(this.f.voz); } }
  e_corre(dx, a, v, j) {
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(3); Som.fx("passo", .1); } if (this.toca(this.mw + 34, 62) && Math.abs(dx + this.dir * -20) < this.mw + 44) j.ferir(this.f.dano, this.x, true);
    const L = this.f.corpo; if (J.trava && (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L)) { espera_(this, "tonta"); this.vx = -this.dir * 1.5; J.trem(12); Som.fx("pedra"); Som.fx("quebra"); jorra(this.x + this.dir * (L - 8), this.y - 60, 20, 3, this.lascas || ESTILHACO, { tam: 3, vida: 50 }); this.bateu(); }
  }
  e_anda(dx, a, v, j) { // vira devagar, usa a cauda em quem passa para trás e escolhe o próximo golpe
    const atras = Math.sign(dx) !== this.dir && a > 16; if (atras && this.t > 18) { if (a < this.f.corpo + 40 && a > 40 && j.y > this.y - 60 && (this.seq + this.corridas) % 2 === 0 && !this.semCauda) { this.seq++; espera_(this, "cauda"); Som.fx(this.f.voz2); return; } this.dir = Math.sign(dx) || 1; this.t = 0; }
    const min = this.f.cab[0]; this.vx = !atras && a > min ? this.dir * this.f.v * v : 0; this.grav(); this.an += Math.abs(this.vx) * .055; const p = Math.floor(this.an * 1.5); if (p !== this.pas) { this.pas = p; if (p % 4 === 0) { Som.fx("passo", .2); J.trem(2.5); } } if (atras) return;
    const perto = a < min + 34 && Math.abs(j.y - this.y) < 70; if (perto && this.t > 26 && !(this.mordeu > 1)) { this.mordeu = (this.mordeu || 0) + 1; espera_(this, "morde"); } else if (this.t > (perto ? 40 : this.calma || 88) / v - this.furia * 12) { this.mordeu = 0; this.seq++; const n = this.escolhe(a, dx); if (n === "pisa") Som.fx(this.f.voz2); espera_(this, n); }
  }
  quadro() {
    const e = this.est, c = this["q_" + e]; if (this.vd <= 0) return this.t < 26 ? 18 : 19; if (c) return c.call(this); if (e === "entra") return this.vx ? Math.floor(this.an * 1.5) % 8 : this.urro > 11 && this.urro < 74 ? 9 : 8; if (e === "tonta") return this.dor > 0 ? 16 : 17; if (e === "morde") return this.t < 24 ? 10 : this.t < 34 ? 11 : 12;
    if (e === "pisa") return this.t < 38 ? 13 : 14; if (e === "cauda") return this.t < 30 ? 10 : 15; if (e === "volta") return this.t < 12 ? 12 : 8; if (e === "ruge") return 9; return super.quadro();
  }
}

// ------------------------------------------------------------------ raptor-espinossauro: salta mais alto que os outros
class Espirap extends Fera {
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { n: "espirap" })); if (o && o.fraco) this.res = 3; }
  passo() { const a = this.est; super.passo(); if (a === "agacha" && this.est === "bote") { this.vy = -6; this.vx *= .82; } }
}

// ------------------------------------------------------------------ paquirrinossauro: o osso do focinho segura dardo. Faça ele bater nas barracas ou acerte por trás
const CABECUDO = {
  paquir: { anda: [0, 1, 2, 3], corre: [4, 5, 6], bate: 7, parado: 8, ruge: 9, tonto: 10, dorme: 11, frente: 74, voz: "paquir", txt: P("O OSSO DO FOCINHO SEGURA O DARDO! ACERTE POR TRÁS OU QUANDO ELE BATER!", "THE NOSE BONE STOPS DARTS! HIT HIM FROM BEHIND OR WHEN HE CRASHES!") },
  estirap: { anda: [0, 1, 2, 3, 4, 5], corre: [0, 1, 2, 3, 4, 5], bate: 8, parado: 6, ruge: 9, tonto: 10, dorme: 11, frente: 54, voz: "estiraco", txt: P("A COROA DE CHIFRES SEGURA O DARDO! ACERTE POR TRÁS OU QUANDO ELE BATER!", "THE CROWN OF HORNS STOPS DARTS! HIT HIM FROM BEHIND OR WHEN HE CRASHES!") }
};
class Paquir extends Bicho {
  constructor(x, y, o) { super(x, y, 32, 60, 7); this.n = (o && o.n) || "paquir"; this.k = CABECUDO[this.n]; Object.assign(this, { grande: true, raioR: ((o && o.raio) || 5) * T, dir: (o && o.dir) || -1, est: "ronda", largo: true }); }
  levar(t, f, d) { if (this.dorme > 0) return false; const j = J.jog; if (t === "dardo" && !(this.tonto > 0) && !/freia/.test(this.est) && Math.sign(j.x - this.x) === this.dir) { J.fx(2, this.x + this.dir * this.k.frente, this.y - 40, { vida: 6 }); Som.fx("caixa"); if (this.est === "ronda") espera_(this, "cisca"); if (!(J.t < this.disse)) { this.disse = J.t + 400; J.aviso(this.k.txt); } return true; } return super.levar(t, f, d); }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, v = vel_(), e = this.est;
    if (e === "cisca") { this.vx = 0; this.encara(dx); this.grav(); if (this.t === 3) Som.fx(this.k.voz); if (this.t % 14 === 0) { J.fx(14, this.x - this.dir * 24, this.y - 2); Som.fx("caixa", .1); } if (this.t > 54 / v) { espera_(this, "carga"); Som.fx(this.k.voz, .5); } return; }
    if (e === "carga") {
      this.vx = this.dir * 4.1 * v; this.grav(); this.an += .3; if (this.t % 8 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(2.5); Som.fx("passo", .1); } if (this.toca(44, 46) && Math.sign(dx) === this.dir && j.ferir(17, this.x, true)) { espera_(this, "freia"); return; }
      const b = J.ents.find(q => q instanceof Barraca && !q.foi && Math.abs(q.x - this.x - this.dir * 60) < 34 && Math.abs(q.y - this.y) < 40); if (b) { b.quebra(this.dir); this.tonto = 200; this.vx = -this.dir * 1.4; this.vy = -2; espera_(this, "ronda"); J.trem(9); return; }
      if (this.parede) { this.tonto = 200; this.vx = -this.dir * 2; this.vy = -2; J.trem(8); Som.fx("pedra"); espera_(this, "ronda"); return; } if (this.t > 78 || (this.chao && this.beira(this.dir, 12))) espera_(this, "freia"); return;
    }
    if (e === "freia") { this.vx = aprox(this.vx, 0, .22); if (this.beira(this.dir, 6)) this.vx = 0; this.grav(); if (this.t > 70 / v) { espera_(this, "ronda"); this.t = 10; } return; }
    if (this.ve(210, 60) && this.t > 40) { espera_(this, "cisca"); return; } this.ronda(.7);
  }
  desenhar(c) { let q; const e = this.est, K = this.k; if (this.dorme > 0) q = K.dorme; else if (this.tonto > 0) q = K.tonto; else if (e === "cisca") q = this.t < 24 ? K.ruge : this.t % 14 < 7 ? K.bate : K.parado; else if (e === "carga") q = K.corre[Math.floor(this.an * (K.corre.length > 3 ? 1.6 : 1)) % K.corre.length]; else if (e === "freia") q = this.t < 26 ? K.bate : K.parado; else q = Math.abs(this.vx) > .1 ? K.anda[Math.floor(this.an * 2.2) % K.anda.length] : K.parado; this.ponto(this.n, q, { x: c.x, y: c.y - 2 }); }
}
class Barraca { // estande que o Paquirrinossauro atravessa: vira pedaço e aparece o que tinha dentro
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q || 0, f: o.f, premio: o.premio, id: o.id, largo: true }); }
  ligar() { this.quebra(1); }
  quebra(d) { if (this.foi) return; this.foi = 1; Som.fx("quebra"); Som.fx("pedra"); J.trem(8); for (let i = 0; i < 4; i++) jorra(this.x + d * i * 8, this.y - 14 - i * 20, 12, 4, ESTILHACO.concat(TINTA_B), { tam: 3, vida: 60 }); (this.premio || []).forEach((q, i) => J.novo(new Item(this.x + d * (10 + i * 22), this.y - 50, q, { cai: 1 }))); }
  passo() { }
  desenhar(c) { const n = "obj_" + (this.f || J.mapa.tema), x = this.x - c.x, y = this.y - c.y; if (!this.foi) return spr(n, this.q, x, y + 3); const f = window.ARTE.spr[n][this.q], k = V.c, h = 20; k.save(); k.beginPath(); k.rect(x - 90, y - h, 180, h + 4); k.clip(); spr(n, this.q, x, y + 3); k.restore(); k.fillStyle = "#100c14"; for (let i = -f[2] / 2; i < f[2] / 2; i += 7) k.fillRect(Math.round(x + i), Math.round(y - h - 3 + ruido1(i * 7 + this.x) * 6), 6, 3); }
}

// ------------------------------------------------------------------ miragaia: deitada, dá para subir; de pé, o pescoço vira ponte
class Mira {
  constructor(x, y, o) { const A = lomboDe("mira_deita"), B = lomboDe("mira_ponte"); Object.assign(this, { x0: x, y, dir: (o && o.dir) || 1, A, B, t: 0, k: 0, fica: 0, plataforma: true, largo: true, dx: 0, dy: 0, a: -78, b: 148, aviso: o && o.aviso }); this.pw = (this.b - this.a) / 2; this.x = x + (this.a + this.b) / 2 * this.dir; this.pa = 50; }
  passo() {
    this.t++; const j = J.jog, em = j.plat === this; if (em) this.fica = 240; else if (this.fica > 0) this.fica--; const era = this.k; this.k = lim(this.k + (this.fica > 0 ? .022 : -.016), 0, 1); if (era === 0 && this.k > 0) { Som.fx("mira"); if (this.aviso) J.aviso(this.aviso); } if (this.k > 0 && this.k < 1 && this.t % 9 === 0) J.fx(14, this.x0 + sorte(-40, 40), this.y - 2);
    const x = (j.x - this.x0) * this.dir; this.pa = perfil(this.A, x) * (1 - this.k) + perfil(this.B, x) * this.k;
  }
  levar(t) { return false; }
  desenhar(c) { const x = this.x0 - c.x, y = this.y - c.y + 3, k = this.k; if (x < -260 || x > V.W + 260) return; if (k < .12) return spr("mira", this.t % 700 > 420 && Math.abs(J.jog.x - this.x0) > 260 ? 11 : 10, x, y, this.dir < 0); const s = V.c; s.save(); s.beginPath(); s.rect(0, 0, V.W, y + 1); s.clip(); spr("mira", 6, x, y + Math.round((1 - k) * 34), this.dir < 0); s.restore(); }
}

// ------------------------------------------------------------------ calmos: passeiam, comem, chamam e levam quem subir. Se levarem um susto, saem correndo
const CALMO = {
  lambeo: { anda: [0, 1, 2, 3], parado: 4, come: 5, chama: 6, susto: 7, corre: [8, 9, 10, 11], voz: "lambeo", nome: P("LAMBEOSSAURO", "LAMBEOSAURUS") }, paraa: { anda: [0, 1, 2, 3], parado: 4, come: 5, chama: 6, susto: 7, corre: [8, 9, 10, 11], voz: "parassa", nome: P("PARASSAUROLOFO", "PARASAUROLOPHUS") },
  deino: { anda: [0, 1, 2, 3], parado: 4, come: 5, chama: 6, susto: 7, corre: [0, 1, 2, 3], voz: "deinoq", oi: 7, extra: 10, nome: P("DEINOQUEIRO", "DEINOCHEIRUS") }, estegoj: { anda: [0, 1, 2, 3], parado: 4, come: 5, chama: 4, susto: 6, corre: [0, 1, 2, 3], voz: "estego", nome: P("ESTEGOSSAURO", "STEGOSAURUS") }, estegoa: { anda: [0, 1, 2, 3], parado: 4, come: 5, chama: 4, susto: 6, corre: [0, 1, 2, 3], voz: "estego", nome: P("ESTEGOSSAURO", "STEGOSAURUS") }
};
class Calmo {
  constructor(x, y, o) { const L = lomboDe(o.n); Object.assign(this, { n: o.n, k: CALMO[o.n], cx: x, y, L, a: L[0][0], b: L[L.length - 1][0], x0: (o.x0 || x / T - 5) * T, x1: (o.x1 || x / T + 5) * T, dir: o.dir || 1, v: o.v || .55, t: Math.random() * 300 | 0, an: 0, pausa: 60, foge: 0, plataforma: true, largo: true, sempre: true, dx: 0, dy: 0, pa: 60, id: o.id }); this.pw = (this.b - this.a) / 2; this.pos(); }
  pos() { this.x = this.cx + (this.a + this.b) / 2 * this.dir; }
  levar(t) { if (ESPECIAL.test(t)) return false; if (this.foge <= 0) { this.foge = 170; Som.fx(this.k.voz); J.aviso(P("CALMA! ESSE É MANSO!", "EASY! THIS ONE IS GENTLE!")); } return t === "dardo"; }
  ligar() { this.solto = true; this.x1 += 400 * T; this.foge = 1e9; this.dir = 1; }
  passo() {
    this.t++; const j = J.jog, ox = this.cx, od = this.dir, perto = Math.abs(j.x - this.cx) < 260;
    if (this.foge > 0) { this.foge--; if (this.foge < 130 || this.solto) { this.cx += this.dir * 2.4; this.an += .11; if (this.t % 10 === 0) { J.fx(14, this.cx - this.dir * 30, this.y - 2); if (perto) Som.fx("passo", .1); } } } else if (this.pausa > 0) this.pausa--; else { this.cx += this.dir * this.v; this.an += this.v * .05; if (this.t % 400 === 0) this.pausa = 200; }
    if (this.cx < this.x0 || this.cx > this.x1) { this.cx = lim(this.cx, this.x0, this.x1); this.dir *= -1; this.pausa = 200; if (this.foge > 0) this.foge = 0; }
    if (perto && this.t % 640 === 300) Som.fx(this.k.voz, 5); if (this.k.oi != null && !this.oi && Math.abs(j.x - this.cx) < 130 && Math.abs(j.y - this.y) < 90) { this.oi = 70; this.pausa = Math.max(this.pausa, 80); this.dir = Math.sign(j.x - this.cx) || this.dir; Som.fx(this.k.voz); } if (this.oi > 1) this.oi--;
    this.pos(); this.dx = this.dir === od ? this.cx - ox : 0; this.pa = perfil(this.L, (j.x - this.cx) * this.dir);
  }
  desenhar(c) { const K = this.k, t = this.t; let q; if (this.oi > 1 && !this.foge) q = K.oi; else if (this.foge > 0) q = this.foge >= 130 && !this.solto ? K.susto : K.corre[Math.floor(this.an * 1.6) % K.corre.length]; else if (this.pausa > 0) q = t % 640 > 300 && t % 640 < 350 ? K.chama : K.extra != null && t % 900 > 700 ? K.extra : this.pausa % 200 > 60 ? K.come : K.parado; else q = K.anda[Math.floor(this.an * 2) % K.anda.length]; spr(this.n, q, this.cx - c.x, this.y - c.y + 3, this.dir < 0); }
}
// corpo sólido desenhado por um objeto (carro, pedra, contêiner): bloqueia, mas não aparece como terreno
const solido = (m, x, y, w, h) => { m.bloco(x, y, w, h); const L = m.oculto = m.oculto || []; for (let a = x; a < x + w; a++) for (let b = y; b < y + h; b++) L.push(m.i(a, b)); return m; };

// ------------------------------------------------------------------ galimimo de corrida: suba, corra o dobro, salte longe e passe por cima dos pequenos
class GaliM extends Corpo {
  constructor(x, y, o) { super(x, y, 12, 46); Object.assign(this, { casa: [x, y], x0: (o.x0 || x / T - 10) * T, x1: (o.x1 || x / T + 40) * T, est: "para", t: 0, an: 0, sempre: true, largo: true, raio: 30, dir: o.dir || 1, firme: !!o.firme }); }
  usar(j) { if (j.monta || this.est !== "para" || J.camp === "raptor" || j.nada) return false; j.monta = this; j.p0 = j.p; j.p = Object.assign({}, j.p, { vel: 1.72, pulo: 1.2 }); this.est = "leva"; this.t = 0; j.x = this.x; j.dir = this.dir; Som.fx("galim"); J.aviso(P("SEGURA FIRME! PARA DESCER, APERTE PARA BAIXO.", "HOLD TIGHT! PRESS DOWN TO HOP OFF.")); return true; }
  solta(j, susto) { if (j.monta !== this) return; j.p = j.p0; j.monta = null; this.t = 0; this.est = susto ? "foge" : "folga"; this.dir = j.dir; this.x = j.x; this.y = j.y; if (!susto) { j.vy = -3.6; j.chao = false; } Som.fx("galim", .3); }
  passo() {
    this.t++; const j = J.jog;
    if (this.est === "leva") {
      if (j.monta !== this || j.est === "morto") { this.est = "foge"; this.t = 0; j.monta = null; return; } this.x = j.x; this.y = j.y; this.dir = j.dir; this.chao = j.chao; this.vx = j.vx; if (j.chao) this.an += Math.abs(j.vx) * .046; const r = Math.abs(j.vx) > 2.2; if (r && j.chao && this.t % 9 === 0) { J.fx(14, this.x - this.dir * 16, this.y - 3); Som.fx("trote", .1); }
      if (r || j.vy > 1) for (const e of J.ents) if (e.inimigo && !e.grande && !e.chefe && !e.fora && e.levar && Math.abs(e.x - this.x - this.dir * 10) < 26 + e.mw && e.y > this.y - 40 && e.y - e.alt < this.y + 10) { e.levar("chute", 9, this.dir); Som.fx("chute"); jorra(e.x, e.y - 10, 8, 2.4, FAISCA, { tam: 2, vida: 26 }); J.pontos++; }
      if (this.t > 20 && j.chao && Ctl.ap.baixo) return this.solta(j); if (this.x > this.x1 || this.x < this.x0) { j.x = lim(j.x, this.x0, this.x1); this.solta(j); J.aviso(P("DAQUI ELE NÃO PASSA. VALEU, AMIGO!", "HE WON'T GO ANY FURTHER. THANKS, BUDDY!")); } return;
    }
    if (this.est === "foge") { this.vx = -(Math.sign(j.x - this.x) || 1) * 4; this.dir = Math.sign(this.vx); this.x += this.vx; this.an += .2; const p = J.mapa.piso(lim(this.x, 2, J.mapa.w * T - 3), this.y - 24, this.y + 90, false, true); if (p != null) this.y += lim(p - this.y, -7, 7); if (this.t > 120) { [this.x, this.y] = this.casa; this.est = "para"; this.dir = 1; this.t = 0; } return; }
    if (this.est === "folga") { this.vx = 0; this.vy += .3; this.mover(J.mapa, null); if (this.t > 30) this.est = "para"; return; }
    if (Math.abs(this.x - this.casa[0]) > 120 && Math.abs(j.x - this.x) > 700 && Math.abs(j.x - this.casa[0]) < 700) [this.x, this.y] = this.casa; if (this.t % 260 === 100 && Math.abs(j.x - this.x) < 240) Som.fx("galim", 3); if (!j.monta && Math.abs(j.x - this.x) < 34 && Math.abs(j.y - this.y) < 40) J.dicaUsar = { x: this.x, y: this.y - 62 };
  }
  desenhar(c) {
    let q; const e = this.est, j = J.jog, leva = e === "leva"; if (leva && j.inv > 0 && j.est !== "dor" && (j.inv >> 1) & 1) return; if ((leva || e === "folga") && !this.chao) q = this.vy > 1 || j.vy > 1 ? 7 : 6; else if (e === "para" || Math.abs(this.vx) < .3) q = leva ? 8 : this.t % 420 > 300 ? 9 : this.t % 420 > 220 ? 11 : Math.abs(j.x - this.x) < 60 ? 10 : 8; else q = Math.floor(this.an * 1.5) % 6;
    const x = this.x - c.x, y = this.y - c.y + 2, s = this.dir < 0; spr("galim", q, x, y, s); if (leva) { const h = [66, 62, 60, 62, 64, 61][q] || (q === 6 ? 44 : q === 7 ? 54 : 64); spr(j.quem, j.miraT > 0 ? 13 : 11, x - this.dir * 10, y - h, s); } else if (e === "para" && (J.t >> 5) & 1 && Math.abs(j.x - this.x) < 300 && !V.tinta) txt(P("SUBA!", "HOP ON!"), x, y - 134, "ouro", 1, "c");
  }
}
{ // quem está montado não agarra beirada, escada nem corda; uma pancada derruba; o tiro sai do alto e desce
  const passo = Humano.prototype.passo, fere = Humano.prototype.ferir, beira = Humano.prototype.beirada, atira = Humano.prototype.atirar, des = Humano.prototype.desenhar;
  Humano.prototype.passo = function (k, ap) { if (this.monta) { this.semCipo = this.semEsc = 3; this.agachado = false; this.alt = 42; if (k.baixo) k = Object.assign({}, k, { baixo: 0 }); } return passo.call(this, k, ap); };
  Humano.prototype.ferir = function (d, x, f) { if (this.monta && this.monta.firme) { const [vx, vy, e] = [this.vx, this.vy, this.est], r = fere.call(this, d * .6, x, f); if (this.est === "dor") { this.est = e; this.vx = vx * .5; this.vy = vy; } return r; } if (this.monta && !(this.inv > 0) && !J.fimT && !J.semDano) { this.monta.solta(this, true); d *= .6; } return fere.call(this, d, x, f); };
  Humano.prototype.beirada = function (k) { return this.monta ? false : beira.call(this, k); };
  Humano.prototype.atirar = function (k, ap) { if (!this.monta) return atira.call(this, k, ap); const n = J.ents.length; this.y -= 40; atira.call(this, k, ap); this.y += 40; for (let i = n; i < J.ents.length; i++) { const e = J.ents[i]; if (e instanceof Dardo && !(k.mouse || this.rato) && !this.mira) e.vy = 1.5; } };
  Humano.prototype.desenhar = function (c) { if (this.monta && this.est !== "morto" && this.est !== "dor") return; return des.call(this, c); };
}

// ------------------------------------------------------------------ tapejara: bando ladrão. Mergulha, leva dardos e devolve quando dorme
class Tapej extends Pterinho {
  constructor(x, y, o) { super(x, y); this.arte = (o && o.cor) || "tapej"; this.mw = 14; this.alt = 20; this.res = 1.5; this.t = Math.random() * 40 | 0; }
  passo() {
    const j = J.jog, a = this.est, v = j.inv; super.passo(); if (a === "mergulha" && this.est === "casa" && v <= 0 && j.inv > 0 && j.muni && !this.leva && j.est !== "morto") { const n = Math.min(4, Math.floor(j.muni[0])); if (n > 0) { j.muni[0] -= n; this.leva = n; J.aviso(P("O TAPEJARA ROUBOU SEUS DARDOS! ACERTE ELE!", "THE TAPEJARA STOLE YOUR DARTS! HIT IT!")); } }
    if (this.leva && this.dorme > 0) { J.novo(new Item(this.x, this.y - 6, 0, { cai: 1 })); this.leva = 0; }
  }
  desenhar(c) { let q; if (this.fora) q = 6; else if (this.est === "galho") q = 6; else if (this.est === "grita") q = 7; else if (this.est === "mergulha") q = 5; else q = Math.floor(this.an * 1.2) & 3; const o = this.fora ? { giro: this.chao ? 1.5 : this.t * .1 } : null; this.ponto(this.arte, q, this.fora && this.chao ? { x: c.x, y: c.y + 8 } : c, null, o); if (this.leva && !this.fora) spr("itens", 0, this.x - c.x, this.y - c.y + 12, false, { esc: .7 }); }
}
class Tupan extends Ptera { // tupandátilo: enorme, espera pousado na placa, grita e levanta voo
  constructor(x, y, o) { super(x, y); Object.assign(this, { mw: 24, alt: 34, res: 4, grande: true, poleiro: [x, y], pele: (o && o.pele) || "tupan", raioR: 150, largo: true }); this.est = "pousado"; this.y0 = y - ((o && o.sobe) || 60); }
  passo() {
    const j = J.jog; if (this.dorme > 0 || this.tonto > 0) { this.voou = 1; return super.passo(); } if (this.est === "pousado") { this.t++; if (this.pisca > 0) this.pisca--; this.encara(j.x - this.x); if ((Math.abs(j.x - this.x) < 170 && Math.abs(j.y - this.y) < 200 && this.t > 30) || this.acum > 0) { espera_(this, "avisa"); Som.fx("tupan"); } return; }
    if (this.est === "avisa") { this.t++; if (this.pisca > 0) this.pisca--; if (this.t > 44) { this.est = "sobe"; this.t = 0; this.ini = this.x; } return; } super.passo();
  }
  desenhar(c) { let q; const e = this.est, B = this.pele === "pterab"; if (this.dorme > 0) q = B ? (this.chao ? 10 : 9) : this.chao ? 11 : 10; else if (this.tonto > 0) q = B ? 9 : 10; else if (B && e === "pousado") q = 6; else if (B && e === "avisa") q = 7; else if (B && e === "mergulha") q = this.t > 16 ? 8 : 5; else if (e === "pousado") q = 6; else if (e === "avisa") q = 7; else if (e === "mergulha") q = 5; else if (e === "sobe") q = Math.floor(this.an * 1.6) & 3; else q = this.t % 130 > 84 ? 4 : Math.floor(this.an * 1.1) & 3; this.ponto(this.pele, q, c); if (e === "mira" && this.t & 8 && !this.fora) txt("!", this.x - c.x, Math.max(40, this.y - c.y - 40), "ouro", 1, "c"); }
}
{ // pterossauros que vieram de outros jogos, com outra pele
  for (const K of [Ptera, Pterinho, Espreita]) { const des = K.prototype.desenhar; K.prototype.desenhar = function (c) { if (!this.troca) return des.call(this, c); const p = this.ponto; this.ponto = (n, q, k, v, o) => p.call(this, this.troca, q, k, v, o); des.call(this, c); delete this.ponto; }; }
}

// ------------------------------------------------------------------ gente da convenção: fantasiada, apavorada, e agradecida depois
class Cosp extends Corpo { // n: 0 a 5, uma pessoa por linha das folhas cosp e cosp2
  constructor(x, y, o) { super(x, y, 9, 44); Object.assign(this, { n: o.n || 0, est: o.corre ? "panico" : "medo", t: Math.random() * 60 | 0, an: 0, dir: o.dir || -1, premio: o.premio, fala0: o.fala, obrigado: o.obrigado, sempre: true, casa: x }); this.fo = ["cosp", "cosp2", "cosp3", "cosp4", "cosp5"][this.n / 3 | 0]; }
  perigo() { return J.ents.some(e => e.inimigo && !e.fora && !e.morto && Math.abs(e.x - this.x) < 170 && Math.abs(e.y - this.y) < 90); }
  passo() {
    this.t++; const j = J.jog, d = Math.abs(j.x - this.x), perto = d < 280 && Math.abs(j.y - this.y) < 110; this.vy += .28; this.vx = 0; this.fala = null; const vai = e => { this.est = e; this.t = 0; };
    if (this.est === "panico") { if (d < 230 || this.foi) { this.foi = 1; this.vx = this.dir * 2.7; this.an += .16; this.fala = this.fala0; if (this.parede && this.chao) this.vy = -5; if (this.chao && J.mapa.piso(this.x + this.dir * 14, this.y - 12, this.y + 30, true, true) == null) this.vy = -5; if (this.x < J.cam.x - 80) this.morto = true; } }
    else if (this.est === "medo") { if (perto && this.t % 280 < 130) this.fala = this.fala0; this.calmo = d < 70 && Math.abs(j.y - this.y) < 50 && !this.perigo() ? (this.calmo || 0) + 1 : 0; if (this.calmo > 16) { vai("ufa"); J.resgates++; Som.fx("vida"); this.vy = -2.4; } }
    else if (this.est === "ufa") { this.dir = Math.sign(j.x - this.x) || 1; this.fala = this.obrigado; if (this.t < 120) J.avisoT = 0; if (this.t === 26) (this.premio || [0]).forEach((q, i) => J.novo(new Item(this.x + this.dir * (20 + i * 22), this.y - 46, q, { cai: 1 }))); if (this.t > 130) vai("vai"); }
    else { this.dir = -1; this.vx = -2.4; this.an += .15; if (this.parede && this.chao) this.vy = -5; if (this.x < J.cam.x - 60 || this.t > 400) this.morto = true; } this.mover(J.mapa, null);
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, e = this.est, b = (this.n % 3) * 4, q = e === "medo" ? 0 : e === "ufa" ? 3 : Math.abs(this.vx) > .1 ? 1 + (Math.floor(this.an * 1.2) & 1) : 0; spr(this.fo, b + q, x + (e === "medo" && this.t & 4 && this.fala ? 1 : 0), y + 2, this.dir < 0); if (this.fala && !V.tinta) balao(x, y - (e === "medo" ? 40 : 60), this.fala); if (e === "medo" && !this.fala && this.t >> 5 & 1) txt("!", x, y - 46, "verm", 1, "c"); }
}
class Inflavel { // dinossauro inflável: a barriga joga longe para cima
  constructor(x, y, o) { const f = window.ARTE.spr.obj_conv[4]; Object.assign(this, { x, y, t: 0, mola: true, plataforma: true, pw: 26, pa: 46, dx: 0, dy: 0, largo: true, h: f[3] }); }
  lanca(j) { Object.assign(j, { vy: -8.6, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 40; Som.fx("mola"); Som.fx("inflavel"); }
  passo() { CaixaSurpresa.prototype.passo.call(this); }
  desenhar(c) { const k = V.c, a = this.t > 0 ? Math.sin(this.t * .7) * this.t * .005 : Math.sin(J.t * .05) * .008; k.save(); k.translate(Math.round(this.x - c.x + 10), Math.round(this.y - c.y + 3)); k.scale(1 - a, 1 + a); spr("obj_conv", 4, 0, 0, true); k.restore(); }
}
class Telao { // o telão mostra a luta ao vivo
  constructor(x, y, o) { Object.assign(this, { x, y, w: o.w || 168, h: o.h || 82, largo: true, fundao: true, sempre: true }); }
  passo() { }
  desenhar(c) {
    const k = V.c, X = Math.round(this.x - c.x - this.w / 2), Y = Math.round(this.y - c.y), w = this.w, h = this.h, b = J.chefe, j = J.jog, t = J.t; if (X > V.W || X + w < 0) return; k.fillStyle = "#08080c"; k.fillRect(X - 6, Y - 6, w + 12, h + 12); k.fillStyle = "#57575f"; k.fillRect(X - 5, Y - 5, w + 10, 1); k.fillStyle = "#24083a"; k.fillRect(X, Y, w, h);
    k.save(); k.beginPath(); k.rect(X, Y, w, h); k.clip(); for (let i = 0; i < 7; i++) { k.fillStyle = i & 1 ? "#741f74" : "#3a1057"; const q = X + ((i * 40 + t * .7) % (w + 80)) - 40; k.beginPath(); k.moveTo(q, Y + h); k.lineTo(q + 18, Y + h); k.lineTo(q + 58, Y); k.lineTo(q + 40, Y); k.fill(); }
    if (b && b.quadro && b.est !== "espera") spr(b.n, b.quadro(), X + w * .5 - b.dir * 30, Y + h + 26, b.dir < 0, { esc: .8 }); spr(j.quem, j.est === "dor" ? 19 : j.miraT > 0 ? 12 : 8, X + w * (b && b.x > j.x ? .16 : .84), Y + h + 6, j.dir < 0, { esc: .9 });
    k.fillStyle = "rgba(0,0,0,.28)"; for (let y = 0; y < h; y += 2) k.fillRect(X, Y + y, w, 1); k.restore(); if (t & 32) { k.fillStyle = "#ff3434"; k.fillRect(X + 5, Y + 6, 4, 4); } txt(P("AO VIVO", "LIVE"), X + 12, Y + 5, "branco");
  }
}
class Refletor extends Lustre { // refletor do teto: pisca, avisa e cai
  desenhar(c) {
    if (this.est === 3) return; const x = Math.round(this.x - c.x + (this.est === 1 ? Math.round(Math.sin(this.t * .9) * 2) : 0)), y = Math.round(this.y - c.y), k = V.c, cor = this.cor || (this.cor = escolha(["#ff74ce", "#74ceff", "#ffee74", "#74ffac"])); if (x < -60 || x > V.W + 60) return; if (this.est !== 2 && y > 0) { k.fillStyle = "#100c14"; k.fillRect(x - 1, 0, 3, y + 6); k.fillStyle = "#90909c"; k.fillRect(x, 0, 1, y + 6); }
    if (this.est === 1 || this.est === 2) { const p = this.piso() - c.y, w = this.est === 1 ? 8 + this.t * .6 : 28; k.fillStyle = xadrez(9, "#000008"); k.fillRect(Math.round(x - w), Math.round(p) - 3, Math.round(w * 2), 5); }
    if (this.est === 0 || this.est === 4) { const p = Math.min(V.H, this.piso() - c.y), a = Math.sin(J.t * .02 + this.x) * 34; k.fillStyle = xadrez(2, cor); k.beginPath(); k.moveTo(x - 6, y + 36); k.lineTo(x + 6, y + 36); k.lineTo(x + a + 34, p); k.lineTo(x + a - 34, p); k.fill(); } if (!(this.est === 1 && J.t & 4)) halo(x, y + 36, 18, cor); spr("obj_conv", 5, x, y, false, { topo: true });
  }
}
class Botao { // um botão grande que recarrega: usado nas lutas (mesa de som, painel, alavanca)
  constructor(x, y, o) { Object.assign(this, { x, y, f: o.f, q: o.q, cor: o.cor || "#ff3434", dx: o.dx || 0, dy: o.dy || -34, espera: o.espera || 780, carga: 0, faz: o.faz, raio: 26, largo: true, sempre: true, dizer: o.txt }); }
  usar(j) { if (this.carga > 0) return false; if (this.faz(this, j) === false) return false; this.carga = this.espera; Som.fx("alavanca"); return true; }
  passo() { if (this.carga > 0) { this.carga--; if (this.carga === 0 && Math.abs(J.jog.x - this.x) < 400) Som.fx("posto"); } const j = J.jog, p = Math.abs(j.x - this.x); if (this.carga <= 0 && p < 26 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 6 }; if (this.dizer && p < 60 && !this.disse && this.carga <= 0) { this.disse = 1; J.aviso(this.dizer); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr(this.f, this.q, x, y + 3); if (V.tinta) return; if (this.carga <= 0) { if ((J.t >> 3) & 1) halo(x + this.dx, y + this.dy, 14, this.cor); } else { const k = V.c, w = 26; k.fillStyle = "#000"; k.fillRect(Math.round(x - w / 2), Math.round(y - 54), w, 4); k.fillStyle = "#74ceff"; k.fillRect(Math.round(x - w / 2) + 1, Math.round(y - 53), Math.round((w - 2) * (1 - this.carga / this.espera)), 2); } }
}
class Onda3 { // estrondo das caixas de som: anéis que derrubam quem estiver na frente
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, r: (o && o.r) || 210, cor: (o && o.cor) || "#74ffe8", f: (o && o.f) || 3, proj: true, sempre: true, pegou: new Set() }); Som.fx("estrondo"); J.trem(9); }
  passo() { this.t++; const r = this.t * 7; if (r > this.r) { this.morto = true; return; } for (const e of J.ents) if (e.levar && e.inimigo && !this.pegou.has(e) && Math.hypot(e.x - this.x, e.y - 30 - this.y) < r + (e.mw || 10)) { this.pegou.add(e); if (e.chefe) { if (e.est === "entra" || e.vd <= 0) continue; e.levar("choque", this.f, 1); if (e.vd > 0) { espera_(e, "tonta"); e.t = 20; } } else e.levar("choque", 4, Math.sign(e.x - this.x)); } }
  desenhar(c) { for (const d of [0, 18, 36]) { const r = this.t * 7 - d; if (r > 4) anel(this.x - c.x, this.y - c.y, r, d ? (d > 20 ? "#ff74ce" : "#ffffff") : this.cor); } }
}
Object.assign(CRIAR, {
  espirap: e => new Espirap(e.X, e.Y, e), paquir: e => new Paquir(e.X, e.Y, e), estirap: e => new Paquir(e.X, e.Y, Object.assign(e, { n: "estirap" })), calmo: e => new Calmo(e.X, e.Y, e), barraca: e => new Barraca(e.X, e.Y, e), mira: e => new Mira(e.X, e.Y, e), galim: e => new GaliM(e.X, e.Y, e), tapej: e => new Tapej(e.X, e.Y, e), tupan: e => new Tupan(e.X, e.Y, e), cosp: e => new Cosp(e.X, e.Y, e), inflavel: e => new Inflavel(e.X, e.Y, e), telao: e => new Telao(e.X, e.Y, e), refletor: e => new Refletor(e.X, e.Y, e), botao: e => new Botao(e.X, e.Y, e),
  compyx: e => { const b = new Compy(e.X, e.Y); b.pele = e.cor; return b; }, pterab: e => { const p = new Tupan(e.X, e.Y, { sobe: e.sobe || 40 }); p.pele = "pterab"; return p; }, pterinhov: e => { const p = new Pterinho(e.X, e.Y); p.troca = "pterinhov"; return p; }
});
if (typeof module !== "undefined") module.exports = {};
