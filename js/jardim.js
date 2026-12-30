// Jurassic Finds, fase 5: Jardim Botânico do Rio. Alameda das palmeiras, chafariz, estufa, lago das vitórias-régias, jardim alagado e o Postossuco no portão de trás
"use strict";
PLAT_Q.jardim = 3; SOBRA.jardim = 8;
const FOLHA = ["#74ce34", "#349034", "#ceee74", "#ff5774"], GOTA = ["#aceaea", "#ffffff", "#57aca8"];

// ------------------------------------------------------------------ bichinhos: enfeite. Ninguém ataca, ninguém leva tiro
class Natureza { // n: macaco, pendura, tucano, periquito, borboleta, capivara
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n, t: Math.random() * 200 | 0, est: 0, dir: o.dir || 1, x0: x, y0: y, casa: [x, y], para: o.para ? [o.para[0] * T, o.para[1] * T] : null, fruta: o.fruta, longe: o.n !== "borboleta", vx: 0, vy: 0, l: null, q: o.q || 5, raio: (o.raio || 5) * T }); if (o.n === "periquito") this.l = Array.from({ length: this.q }, (_, i) => ({ x: (i % 3) * 13 + sorte(-3, 3), y: (i / 3 | 0) * -9 + sorte(-3, 3), f: i * 5 })); }
  passo() {
    this.t++; const j = J.jog, dx = j.x - this.x, d = Math.hypot(dx, (j.y - 24 - this.y) * .7), n = this.n;
    if (n === "borboleta") { this.x = this.x0 + Math.sin(this.t * .021) * 46 + Math.sin(this.t * .008) * 30; this.y = this.y0 + Math.sin(this.t * .057) * 12; this.dir = Math.cos(this.t * .021) > 0 ? 1 : -1; return; }
    if (n === "capivara") { if (this.est > 0) { this.est--; this.x += this.dir * .5; } else if (this.t % 260 === 0) { if (Math.abs(this.x - this.x0) > 30) this.dir = Math.sign(this.x0 - this.x); else this.dir *= -1; this.est = 90; } if (d < 120 && this.t % 300 === 40) Som.fx("capivara", 4); return; }
    if (n === "macaco" || n === "pendura") {
      if (this.est === 0) { if (d < 190 && Math.abs(dx) > 9) this.dir = Math.sign(dx) || 1; if (this.fruta != null && d < 110 && this.t > 40) { this.est = 2; this.t = 0; Som.fx("macaco", 1); return; } if (d < 58 && this.para) { this.est = 1; this.t = 0; this.de = [this.x, this.y]; this.dir = Math.sign(this.para[0] - this.x) || 1; Som.fx("macaco", 1); } return; }
      if (this.est === 2) { if (this.t === 16) J.novo(new Item(this.x + this.dir * 18, this.y - 26, this.fruta, { cai: 1 })); if (this.t > 34) { this.est = 0; this.fruta = null; this.t = 0; } return; }
      const k = Math.min(1, this.t / 38); this.x = this.de[0] + (this.para[0] - this.de[0]) * k; this.y = this.de[1] + (this.para[1] - this.de[1]) * k - Math.sin(k * Math.PI) * 34; if (k >= 1) { this.est = 0; this.t = 0; const p = this.para; this.para = this.casa; this.casa = p; } return;
    }
    if (!this.est) { if (d < this.raio + (n === "tucano" ? 30 : 0)) { this.est = 1; this.t = 0; this.dir = -Math.sign(dx) || 1; this.vx = this.dir * 1.6; Som.fx(n, 1); } else if (d < 220 && this.t % 420 === 210) Som.fx(n, 4); return; }
    this.vx = aprox(this.vx, this.dir * 2.4, .05); this.vy = aprox(this.vy, -1.7, .05); this.x += this.vx; this.y += this.vy; if (this.y < J.cam.y - 90 || Math.abs(this.x - J.cam.x - V.W / 2) > V.W) this.morto = true;
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y, v = this.dir < 0, n = this.n, p = (q, X, Y, o) => spr("bichinhos", q, X, Y, v, o);
    if (n === "borboleta") return p(this.t % 10 < 6 ? 11 : 12, x, y); if (n === "capivara") return p(this.est && this.t & 8 ? 14 : 13, x, y + 2); if (n === "tucano") return p(!this.est ? (this.t % 420 > 210 && this.t % 420 < 250 ? 7 : 4) : this.t >> 3 & 1 ? 5 : 6, x, y + (this.est && !(this.t >> 3 & 1) ? 5 : 0));
    if (n === "periquito") { for (const b of this.l) p(!this.est ? 8 : (this.t + b.f) >> 2 & 1 ? 9 : 10, x + b.x + (this.est ? Math.sin((this.t + b.f) * .06) * 12 : 0), y + (this.est ? b.y * 1.6 : 0)); return; }
    if (this.est === 2) return p(3, x, y); if (this.est === 1) return p(2, x, y); if (n === "pendura") { const k = V.c; k.save(); k.translate(Math.round(x), Math.round(y - 32)); k.rotate(Math.sin(this.t * .045) * .16); spr("bichinhos", 1, 0, 32, v); k.restore(); return; } p(0, x, y + 2);
  }
}
class Garca { // garça-branca: pesca parada na água rasa e sai voando quando alguém chega perto
  constructor(x, y, o) { Object.assign(this, { x, y, t: Math.random() * 300 | 0, dir: (o && o.dir) || (Math.random() < .5 ? 1 : -1), raio: ((o && o.raio) || 6) * T, est: "parada", vx: 0, vy: 0, longe: true, an: 0 }); }
  passo() { this.t++; const dx = J.jog.x - this.x; if (this.est === "parada") { if (Math.abs(dx) < this.raio && Math.abs(J.jog.y - this.y) < 110) { this.est = "voa"; this.t = 0; this.dir = -Math.sign(dx) || 1; Som.fx("garcab", 1); J.fx(12, this.x, this.y - 2); } return; } if (this.t < 14) return; this.an += .11; this.vx = aprox(this.vx, this.dir * 1.9, .06); this.vy = aprox(this.vy, -1.1, .05); this.x += this.vx; this.y += this.vy; if (this.y < J.cam.y - 60 || Math.abs(this.x - J.cam.x - V.W / 2) > V.W) this.morto = true; }
  desenhar(c) { let q; if (this.est === "parada") { const a = this.t % 260; q = a < 150 ? 0 : a < 220 ? 1 : a < 236 ? 2 : 1; } else q = this.t < 14 ? 3 : 4 + (Math.floor(this.an) & 3); const s = { 5: 14, 7: 12 }[q] || 0; spr("lago", q, this.x - c.x, this.y - c.y - s, this.dir < 0); }
}
class Lagoa { // vida do lago: tambaquis em grupo, cascudos no fundo e os cágados tigre-d'água nadando e botando a cabeça para fora
  constructor(x, y, o) {
    Object.assign(this, { x: (o.x0 + o.x1 + 1) / 2 * T, y, a: o.x0 * T, b: (o.x1 + 1) * T, s: y + 5, f: o.fundo * T - 5, sempre: true, longe: true, t: 0, l: [] }); const n = (o.x1 - o.x0) / 8, raso = this.f < 40, poe = (k, z, v) => this.l.push({ k, x: sorte(this.a + 20, this.b - 20), z, dir: Math.random() < .5 ? 1 : -1, v, t: Math.random() * 400 | 0, est: 0 });
    for (let i = 0; i < Math.max(2, n * .9); i++) poe("tigre", raso ? sorte(13, 16) : sorte(14, 34), sorte(.35, .6)); if (!raso) for (let i = 0; i < n * .6; i++) { const z = sorte(34, Math.max(36, this.f - 14)), x = sorte(this.a + 60, this.b - 60), d = Math.random() < .5 ? 1 : -1, v = sorte(.4, .7); for (let k = 0; k < 3; k++) { poe("tamba", z + (k - 1) * 13 + sorte(-3, 3), v); Object.assign(this.l[this.l.length - 1], { x: x - Math.abs(k - 1) * 26 * d, dir: d }); } } for (let i = 0; i < n * .5; i++) poe("casc", raso ? this.f : this.f + 2, sorte(.15, .3));
  }
  passo() {
    this.t++; if (Math.abs(this.x - J.cam.x - V.W / 2) > (this.b - this.a) / 2 + V.W) return; const j = J.jog, na = j.x > this.a - 20 && j.x < this.b + 20 && j.y > this.s - 60;
    for (const p of this.l) { p.t++; const d = p.x - j.x, foge = na && Math.abs(d) < 60; if (p.k === "tigre") { const c = p.t % 560; p.boia = c > 400 && !foge; p.x += p.dir * p.v * (p.boia ? .12 : foge ? 2.6 : 1); if (foge) p.dir = Math.sign(d) || 1; } else if (p.k === "casc") { p.est = p.t % 500 > 330; if (!p.est) p.x += p.dir * p.v; } else { p.x += p.dir * p.v * (foge ? 2.4 : 1); if (foge) p.dir = Math.sign(d) || 1; } if (p.x < this.a + 16) { p.x = this.a + 16; p.dir = 1; } else if (p.x > this.b - 16) { p.x = this.b - 16; p.dir = -1; } }
  }
  nadar(c) { for (const p of this.l) { const x = p.x - c.x; if (x < -30 || x > V.W + 30) continue; if (p.k === "tigre") { if (!p.boia) sprAgua("tigre", Math.floor(p.t * .08) & 3, x, this.s + p.z + Math.sin(p.t * .03) * 3 - c.y, p.dir < 0, 3); } else if (p.k === "tamba") sprAgua("lago", 8 + (p.t >> 4 & 1), x, this.s + p.z + 12 + Math.sin(p.t * .04) * 2 - c.y, p.dir < 0, p.z > 60 ? 4 : 3); else sprAgua("lago", p.est ? 11 : 10, x, this.s + p.z - c.y, p.dir < 0, 3); } }
  desenhar(c) { for (const p of this.l) if (p.boia) { const x = p.x - c.x; if (x > -30 && x < V.W + 30) spr("tigre", 5, x, this.s + 10 + Math.sin(p.t * .06) - c.y, p.dir < 0); } }
}
class Tigre { // cágado tomando sol; mergulha a cabeça no casco quando alguém passa
  constructor(x, y, o) { Object.assign(this, { x, y, dir: (o && o.dir) || 1, longe: true }); } passo() { this.med = Math.abs(J.jog.x - this.x) < 44 && Math.abs(J.jog.y - this.y) < 60; } desenhar(c) { spr("tigre", this.med ? 7 : 6, this.x - c.x, this.y - c.y + 2, this.dir < 0); }
}
class Vitoria { // vitória-régia: aguenta um pouco, depois afunda
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y + 5, fixa: o && o.fixa, pw: 36, pa: 0, dx: 0, dy: 0, sink: 0, t: 0, f: x, plataforma: true, largo: true, flor: 1 }); }
  passo() { const oy = this.y; if (J.jog.plat === this) { this.t++; if (this.t === 2) Som.fx("nada", 1); if (this.t > 34 && !this.fixa) this.sink = Math.min(34, this.sink + .42); else this.sink = Math.max(this.sink, Math.min(4, this.t)); } else { this.t = 0; this.sink = Math.max(0, this.sink - .5); } this.y = this.y0 + this.sink; this.dy = this.y - oy; if (this.t % 12 === 6 && this.sink > 5) J.fx(12, this.x + sorte(-30, 30), this.y0, { vida: 12, esc: .7 }); }
  desenhar(c) { spr("obj_jardim", 0, this.x - c.x, this.y - c.y + 14 + Math.round(Math.sin(J.t * .04 + this.f) * .6)); }
}
class TartaG extends Colosso { // Stupendemys: vai e volta no lago com quem estiver no casco
  constructor(x, y, o) { super(x, y, Object.assign({ n: "tartav", voz: "tarta", q: 4, a: -56, b: 64, v: .8 }, o)); this.para = 0; this.d = (o.fase || 0) * (this.x1 - this.x0); this.sg = 1; this.t = 0; this.dir = 1; this.ps(); }
  ps() { this.cx = this.x0 + this.d; this.x = this.cx + this.meio * this.dir; }
  passo() { // vem buscar quem está na margem, espera subir e atravessa
    const ox = this.cx, j = J.jog, L = this.x1 - this.x0, em = j.plat === this, meio = this.x0 + L / 2; this.t++; let al;
    if (em) { if (!this.leva) { this.leva = 1; this.alvo = this.d < L / 2 ? L : 0; this.para = 26; } al = this.alvo; } else { this.leva = 0; al = j.x < meio ? 0 : L; }
    const dif = al - this.d; if (this.para > 0) this.para--; else if (Math.abs(dif) > 1) { const v = em ? 1.05 : 1.9, f = Math.min(1, Math.abs(dif) / 30 + .3); this.vel = aprox(this.vel || 0, Math.sign(dif) * v * f, .06); if (em || Math.abs(dif) > 60) this.dir = Math.sign(dif); this.d = lim(this.d + this.vel, 0, L); this.an += Math.abs(this.vel) * .035; } else this.vel = 0;
    this.anda = Math.abs(this.vel || 0) > .15; const od = this.x; this.ps(); this.dx = Math.abs(this.x - od) > 7 ? 0 : this.cx - ox; this.pa = perfil(this.L, (j.x - this.cx) * this.dir); if (this.t % 500 === 100 && Math.abs(j.x - this.cx) < 220) Som.fx("tarta", 4);
  }
  desenhar(c) { spr("tartav", !this.anda ? (this.t % 200 > 160 ? 5 : 4) : Math.floor(this.an * 2) & 3, this.cx - c.x, this.y - c.y + 4 + (this.anda ? 3 : 0), this.dir < 0); }
}
class Pende { // cipós que seguram os troncos lá em cima
  constructor(x, y, o) { Object.assign(this, { x, y, w: o.w * T, longe: true, largo: true }); } passo() { }
  desenhar(c) { const k = V.c; for (const l of [-1, 1]) for (const e of [0, 5]) { const X = this.x + l * (this.w / 2 - 9) + e * l; for (let i = 0; i < 210; i += 3) { const x = Math.round(X - c.x + Math.sin(i * .035 + l + e) * 3), y = Math.round(this.y - c.y - i); if (y < -4 || y > V.H) continue; k.fillStyle = "#1c2c10"; k.fillRect(x - 1, y, 4, 4); k.fillStyle = e ? "#4a6a24" : "#6a5a2c"; k.fillRect(x, y, 2, 3); if ((i + e * 7) % 27 === 0) { k.fillStyle = "#349034"; k.fillRect(x + 2, y, 5, 3); k.fillStyle = "#90ce34"; k.fillRect(x + 3, y, 3, 1); } if ((i + e * 5) % 33 === 3) { k.fillStyle = "#24701c"; k.fillRect(x - 5, y, 5, 3); } } } }
}
class Repuxo { // água do chafariz
  constructor(x, y) { Object.assign(this, { x, y, t: 0 }); } passo() { this.t++; if (Math.abs(J.jog.x - this.x) < 160 && this.t % 50 === 0) Som.fx("nada", 1); }
  desenhar(c) { if (V.tinta) return; const k = V.c, x = this.x - c.x, y = this.y - c.y; for (const [h, r, n] of [[88, 15, 5], [64, 26, 7], [44, 36, 8]]) for (let i = 0; i < n; i++) for (const l of [-1, 1]) for (let p = 0; p < 4; p++) { const a = ((this.t * .03 + i / n + p * .11) % 1), X = l * (r * .35 + a * r * .75), Y = -h - Math.sin(a * Math.PI * .72) * 9 + a * a * 22; k.fillStyle = GOTA[(i + p) % 3]; k.fillRect(Math.round(x + X), Math.round(y + Y), 1, 2 + (p & 1)); } }
}
class DimetroJ extends Dimetro { // vela vermelha com manchas de olho
  constructor(x, y, o) { super(x, y, o); this.mw = 32; this.alt = 34; this.res = 4; }
  desenhar(c) { let q; const e = this.est; if (this.dorme > 0) q = 11; else if (this.tonto > 0) q = 10; else if (e === "chia") q = this.t < 24 ? 5 : 6; else if (e === "avanca") q = 8 + (Math.floor(this.an * 1.6) & 1); else if (e === "morde") q = this.t < 16 ? 7 : 4; else q = Math.abs(this.vx) > .1 ? Math.floor(this.an * 2.8) & 3 : 4; this.ponto("dimetroj", q, { x: c.x, y: c.y - 2 }); }
}
class BauruA extends Fera { // Baurussúquio de tocaia: só os olhos fora d'água, e o bote na margem
  constructor(x, y, o) { super(x, y, { n: "bauru", raio: 4, visao: 9 }); Object.assign(this, { sup: y + 5, a: o.x0 * T + 40, b: (o.x1 + 1) * T - 40, est: "tocaia", largo: true }); this.res = 4; this.y = this.sup + 32; }
  partes() { return this.est === "tocaia" ? [] : super.partes(); } levar(t, f, d) { return this.est === "tocaia" ? false : super.levar(t, f, d); }
  passo() {
    const j = J.jog, dx = j.x - this.x, a = Math.abs(dx); if (this.est === "tocaia") { this.t++; this.y = this.sup + 32 + Math.sin(this.t * .05) * 1.5; if (a < 300) { const al = lim(j.x, this.a, this.b), d = al - this.x; if (Math.abs(d) > 3) { this.encara(d); this.x += Math.sign(d) * Math.min(Math.abs(d), 1.15 * vel_()); } else this.encara(dx); if (this.t % 24 === 0) Fauna.bolha(this.x, this.sup + 20); }
      if (a < 128 && j.y < this.sup + 20 && j.y > this.sup - 70 && this.t > 90 && j.est !== "morto") { espera_(this, "avisa"); Som.fx("bauru"); } return; }
    if (this.est === "avisa") { this.t++; this.y = this.sup + 32 + (this.t & 2 ? 1 : 0); if (this.t % 6 === 0) J.fx(12, this.x + sorte(-20, 20), this.sup); if (this.t > 32 / vel_()) { espera_(this, "pula"); this.dir = Math.sign(dx) || this.dir; this.vy = -5.8; this.vx = lim(dx / 34, -3.8, 3.8); this.y = this.sup + 8; this.chao = false; Som.fx("splash"); for (const d of [-16, 0, 16]) J.fx(13, this.x + d, this.sup); } return; }
    if (this.est === "pula") { this.t++; if (this.pisca > 0) this.pisca--; this.grav(); if (this.toca(this.mw, 32) && j.ferir(this.f.dano, this.x, true)) this.vx *= -.3; if (this.chao && this.t > 5) { espera_(this, "volta"); this.ini = this.x; J.trem(3); } } else super.passo(); // depois do bote vira caçador comum
    if (this.vy >= 0 && this.y > this.sup + 34 && this.x > this.a - 60 && this.x < this.b + 60 && J.mapa.celula(J.mapa.per, this.x, this.y - 12) === 2 && !this.fora) { espera_(this, "tocaia"); this.t = -40; this.vx = this.vy = 0; this.x = lim(this.x, this.a, this.b); Som.fx("splash"); J.fx(13, this.x, this.sup); }
  }
  quadro() { return /tocaia|avisa/.test(this.est) ? 8 : this.est === "pula" ? 9 : super.quadro(); }
}

class Insetos { // borboletas que pousam nas flores, abelhas, libélulas e vaga-lumes. Só enfeite
  constructor(x, y, o) { Object.assign(this, { x, y, t: Math.random() * 500 | 0, sempre: false, l: [] }); o = o || {}; const add = (k, n) => { for (let i = 0; i < n; i++) this.l.push({ k, x: x + sorte(-20, 20), y: y - sorte(6, 46), vx: 0, vy: 0, t: Math.random() * 300 | 0, c: BORB[Math.random() * BORB.length | 0], f: Math.random() * 6, pousa: 0, al: null }); }; add("b", o.b == null ? 2 : o.b); add("a", o.a == null ? 1 : o.a); add("l", o.l || 0); add("v", o.v || 0); }
  passo() {
    this.t++; const j = J.jog; for (const p of this.l) { p.t++; const foge = Math.abs(p.x - j.x) < 24 && Math.abs(p.y - j.y + 24) < 34;
      if (p.pousa > 0 && !foge) { p.pousa--; p.vx = p.vy = 0; continue; } if (foge) p.pousa = 0; if (!p.al || p.t % (p.k === "a" ? 34 : 70) === 0) p.al = [this.x + sorte(-34, 34) * (p.k === "l" ? 2.4 : 1), this.y - sorte(6, p.k === "v" ? 100 : 62)]; if (foge) p.al = [p.x + Math.sign(p.x - j.x) * 50, p.y - 40];
      const m = p.k === "b" ? .05 : p.k === "a" ? .12 : .16, mx = p.k === "b" ? .9 : p.k === "a" ? 1.3 : p.k === "v" ? .4 : 1.9; p.vx = lim(p.vx + Math.sign(p.al[0] - p.x) * m, -mx, mx); p.vy = lim(p.vy + Math.sign(p.al[1] - p.y) * m, -mx, mx); p.x += p.vx; p.y += p.vy + (p.k === "b" ? Math.sin(p.t * .35) * .9 : 0); if (p.k === "b" && p.t % 260 === 130 && !foge) { p.pousa = 90 + Math.random() * 90 | 0; } }
    if (this.t % 260 === 0 && Math.abs(j.x - this.x) < 90 && this.l.some(p => p.k === "a")) Som.fx("inseto", 3);
  }
  desenhar(c) {
    if (V.tinta) return; const k = V.c; for (const p of this.l) { const x = Math.round(p.x - c.x), y = Math.round(p.y - c.y); if (x < -9 || x > V.W + 9) continue;
      if (p.k === "l") { if (Math.abs(p.vx) > .7 && p.vx > 0 !== !!p.d && !(p.t - p.dt < 24)) { p.d = p.vx > 0; p.dt = p.t; } spr("insetos", (p.t >> 1) & 3, x, y, !!p.d, { esc: .8 }); continue; } if (p.k === "v") { if (Math.sin(p.t * .06 + p.f) > -.1) { halo(x, y, 9, "#ceff57"); k.fillStyle = "#f8ffce"; k.fillRect(x, y, 2, 2); } continue; }
      if (p.k === "a") { k.fillStyle = "#1c1408"; k.fillRect(x - 2, y, 5, 3); k.fillStyle = "#ffce34"; k.fillRect(x - 1, y, 1, 3); k.fillRect(x + 1, y, 1, 3); k.fillStyle = "#e8f4ff"; k.fillRect(x - (p.t & 1), y - 2, 3, 2); continue; }
      const ab = p.pousa > 0 ? (p.t % 50 < 12 ? 3 : 1) : [4, 3, 1, 3][(p.t >> 2) & 3], [a, b] = p.c; k.fillStyle = "#100808"; k.fillRect(x, y - 2, 1, 5); k.fillStyle = b; k.fillRect(x - ab - 1, y - 4, ab + 1, 4); k.fillRect(x + 1, y - 4, ab + 1, 4); k.fillRect(x - ab, y, ab, 3); k.fillRect(x + 1, y, ab, 3); k.fillStyle = a; if (ab > 1) { k.fillRect(x - ab, y - 3, ab - 1, 2); k.fillRect(x + 2, y - 3, ab - 1, 2); k.fillRect(x - ab + 1, y + 1, ab - 1, 1); k.fillRect(x + 1, y + 1, ab - 1, 1); } }
  }
}
const BORB = [["#ff9a34", "#5a1c08"], ["#ffee57", "#8a6a10"], ["#57ceff", "#103a7a"], ["#ff8ace", "#7a1c57"], ["#ffffff", "#74748a"], ["#b4ff74", "#2c5a1c"]];
class Carnivora extends Bicho { // tipo 0: papa-moscas gigante, fecha o caminho. 1: jarro que cospe. 2: moita que fecha no pé
  constructor(x, y, o) { super(x, y, [15, 15, 13][o.tipo || 0], [80, 58, 20][o.tipo || 0], o.vida || [6, 5, 2][o.tipo || 0]); Object.assign(this, { tipo: o.tipo || 0, grande: true, largo: true, semFlash: false, dir: -1, est: "quieta", morta: false, m: 0, teto: o.teto || 13 }); this.t = Math.random() * 40 | 0; }
  get fora() { return this.morta; } get barra() { return this.tipo === 0 && !this.morta; }
  partes() { return this.tipo === 0 ? [[this.x, this.y, 16, 80], [this.x + this.dir * (this.est === "morde" ? 48 : 22), this.y - (this.est === "morde" ? 4 : 46), 26, 44]] : [[this.x, this.y, this.mw + 5, this.alt]]; }
  levar(t, f) { if (this.morta) return false; this.pisca = 7; if (t === "flash" || t === "rede") { this.tonto = 150; f = 1; } this.acum += Math.max(.5, f || 1); jorra(this.x + this.dir * 14, this.y - this.alt * .6, 6, 2, FOLHA, { tam: 2, vida: 26 }); if (this.acum >= this.res) { this.morta = true; this.t = 0; J.pontos++; Som.fx("quebra"); Som.fx("gosma"); jorra(this.x, this.y - this.alt * .6, 26, 3.4, FOLHA.concat(["#ce3474"]), { tam: 3, vida: 50 }); if (this.tipo === 0) J.aviso(P("A PLANTA MURCHOU! CAMINHO LIVRE!", "THE PLANT WILTED! THE WAY IS CLEAR!")); } return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(); if (this.morta) { this.m = Math.min(1, this.m + .025); return; }
    if (this.barra && a < 21 + j.mw && j.y > this.y - this.teto * T && j.y < this.y + 20) { const l = dx < 0 ? -1 : 1; j.x = this.x + l * (21 + j.mw); if (Math.sign(j.vx) === -l) j.vx = 0; if (!(J.t < this.disse)) { this.disse = J.t + 420; J.aviso(P("A PLANTA FECHOU O CAMINHO! ATIRE ATÉ ELA MURCHAR!", "THE PLANT BLOCKS THE WAY! SHOOT UNTIL IT WILTS!")); } }
    if (this.tonto > 0) { this.tonto--; return; } if (this.est === "quieta" || this.est === "volta") this.encara(dx); const perto = j.est !== "morto" && Math.abs(j.y - this.y) < 90;
    if (this.est === "volta") { if (this.t > [62, 96, 80][this.tipo] / v) espera_(this, "quieta"); return; }
    if (this.tipo === 0) { if (this.est === "quieta") { if (perto && a < 104 && this.t > 20) { espera_(this, "arma"); Som.fx("caixa", .2); } } else if (this.est === "arma") { if (this.t > 34 / v) { espera_(this, "morde"); Som.fx("lanca"); } } else if (this.est === "morde") { if (this.t === 5) Som.fx("morde"); if (this.t > 3 && this.t < 14 && dx * this.dir > 0 && a < 92 && j.y > this.y - 62) j.ferir(8, this.x, true); if (this.t > 24) espera_(this, "volta"); } }
    else if (this.tipo === 1) { if (this.est === "quieta") { if (perto && a < 230 && a > 30 && this.t > 30) { espera_(this, "arma"); Som.fx("bolha"); } } else if (this.est === "arma") { if (this.t > 46 / v) { espera_(this, "morde"); Som.fx("cospe"); const t = 50; J.novo(new Gosma(this.x + this.dir * 20, this.y - 58, lim((dx - this.dir * 20) / t, -4.6, 4.6), -.085 * t + 50 / t)); } } else if (this.t > 26) espera_(this, "volta"); }
    else { if (this.est === "quieta") { if (a < 15 + j.mw && Math.abs(j.y - this.y) < 8) { espera_(this, "arma"); Som.fx("caixa", .1); } } else if (this.est === "arma") { if (this.t > 20 / v) { espera_(this, "morde"); Som.fx("morde"); if (a < 17 + j.mw && Math.abs(j.y - this.y) < 14) j.ferir(6, this.x); } } else if (this.t > 24) espera_(this, "volta"); }
  }
  desenhar(c) {
    const b = this.tipo * 4, q = this.morta ? 3 : this.est === "arma" ? 1 : this.est === "morde" ? 2 : this.tipo === 0 && this.est === "volta" && this.t < 20 ? 1 : 0;
    if (this.tipo === 0 && this.m < 1) { const k = V.c, x = this.x - c.x, y = this.y - c.y, h = this.teto * T, some = this.m * h; for (let l = -2; l <= 2; l++) for (let i = 58; i < h; i += 3) { if (h - i > h - some) continue; const X = Math.round(x + l * 6 + Math.sin(i * .05 + l * 2 + J.t * .012) * 5), Y = Math.round(y - i); if (Y < -4 || Y > V.H) continue; k.fillStyle = "#14240c"; k.fillRect(X - 1, Y, 5, 4); k.fillStyle = l & 1 ? "#4a7a24" : "#2c5a1c"; k.fillRect(X, Y, 3, 3); if ((i + l * 11) % 21 === 0) { k.fillStyle = "#349034"; k.fillRect(X + 3, Y, 5, 3); k.fillStyle = "#ce3474"; k.fillRect(X + 4, Y - 1, 2, 2); } if ((i + l * 7) % 27 === 5) { k.fillStyle = "#e8e8b4"; k.fillRect(X - 2, Y, 2, 1); } } }
    const g = this.morta || this.tipo === 2 ? null : { giro: Math.sin(this.t * .05 + this.x) * .035 }; this.ponto("carnivora", b + q, { x: c.x, y: c.y - 3 }, null, g); if (this.est === "arma" && this.tipo === 2 && J.t & 4) halo(this.x - c.x, this.y - c.y - 12, 14, "#ff3434");
  }
}
// ------------------------------------------------------------------ a luta no jardim alagado
class OndaA { // onda na superfície: pule, ou esteja em cima de uma vitória-régia
  constructor(x, dir, v, d) { Object.assign(this, { x, dir, v, d: d || 7, t: 0, proj: true, y: 0 }); }
  passo() { this.t++; this.x += this.dir * this.v; const w = J.raso(this.x), j = J.jog; if (!w || this.t > 190) { this.morto = true; J.fx(12, this.x, this.y); return; } this.y = w.y * T + 5; if (this.t % 5 === 0) J.fx(12, this.x, this.y - 6, { vida: 10, esc: .7 }); if (Math.abs(j.x - this.x) < 9 + j.mw && j.y > this.y - 9 && !(j.plat instanceof Vitoria) && this.t > 4) j.ferir(this.d, this.x - this.dir * 8); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); for (let i = -22; i <= 10; i += 2) { const h = Math.round(18 * Math.exp(-Math.pow(i / 10, 2)) + (i < 0 ? 5 * (1 + i / 22) : 0)), X = x + i * this.dir; k.fillStyle = "#1c5a44"; k.fillRect(X, y - h, 2, h + 4); k.fillStyle = "#57ac84"; k.fillRect(X, y - h, 2, Math.max(1, h * .5)); k.fillStyle = "#f0fff0"; k.fillRect(X, y - h, 2, 2); } }
}
class Postoso extends Chefao {
  constructor(x, y, o) { super(x, y, "posto", { caiu: P("O POSTOSSUCO DORMIU NA BEIRA DO LAGO! O PORTÃO ESTÁ LIVRE!", "THE POSTOSUCHUS FELL ASLEEP BY THE LAKE! THE GATE IS CLEAR!") }); this.lascas = ["#d8d0b8", "#8a8474", "#ff5774", "#349034"]; this.avisoCorre = P("ELE VAI INVESTIR! SUBA NUM TRONCO OU PULE!", "HE IS GOING TO CHARGE! CLIMB A TRUNK OR JUMP!"); this.of = 0; }
  acorda() { const [a, b] = J.trava; this.escondido = false; this.p0 = a + 14 * T; this.p1 = b - 14 * T; this.x = (a + b) / 2; this.of = 66; this.dir = -1; espera_(this, "entra"); }
  partes() { return this.of > 34 ? [] : super.partes(); }
  levar(t, f, d) { return this.of > 34 ? false : super.levar(t, f, d); }
  grav() { const w = this.mw; this.mw = 14; super.grav(); this.mw = w; } // sobe a margem sem enroscar o corpo comprido
  espirra(n) { const s = this.sup(); for (let i = 0; i < n; i++) J.fx(13, this.x + sorte(-70, 70), s); jorra(this.x, s, n * 5, 4, GOTA, { tam: 2, vida: 40 }); Som.fx("splash"); }
  sup() { const w = J.raso(this.x); return w ? w.y * T + 5 : this.y; }
  e_entra() { J.cena = true; J.foco = { x: this.x, y: this.y - 80 }; this.vx = 0; this.grav(); if (this.t < 90) { if (this.t % 5 === 0) Fauna.bolha(this.x + sorte(-60, 60), this.sup() + sorte(8, 26)); if (this.t % 20 === 0) J.trem(2); return; } if (this.of > 0) { if (this.of === 66) { this.espirra(6); J.trem(8); } this.of = Math.max(0, this.of - 4); return; } this.urro = (this.urro || 0) + 1; if (this.urro === 10) { Som.fx("posto"); J.trem(10); Ctl.vibra(200); } if (this.urro > 84) { J.cena = false; J.foco = null; espera_(this, "anda"); J.aviso(P("QUANDO ELE MERGULHAR, SAIA DA ÁGUA FUNDA!", "WHEN HE DIVES, GET OUT OF THE DEEP WATER!")); } }
  q_entra() { return this.urro > 9 && this.urro < 72 ? 9 : 8; }
  escolhe(a) { return ["mergulha", "pisa", "cisca", "mergulha", "varre"][this.seq % 5]; }
  e_mergulha() { const c = lim(this.x, this.p0, this.p1); if (Math.abs(c - this.x) > 4 && this.t < 150) { this.dir = Math.sign(c - this.x); this.vx = this.dir * 2.6; this.an += .15; this.grav(); return; } this.vx = 0; this.grav(); if (!this.desce) { this.desce = 1; this.espirra(3); Som.fx("posto2"); } this.of += 3; if (this.of >= 66) { this.of = 66; this.desce = 0; espera_(this, "fundo"); } }
  e_fundo(dx, a, v, j) { this.vx = 0; this.grav(); const al = lim(j.x, this.p0 - 20, this.p1 + 20), d = al - this.x; if (Math.abs(d) > 3) { this.encara(d); this.x += Math.sign(d) * Math.min(Math.abs(d), (2 + this.furia * .4) * v); } if (this.t % 7 === 0) Fauna.bolha(this.x + sorte(-40, 40), this.sup() + 20); if ((Math.abs(d) < 14 && this.t > 60) || this.t > 200) espera_(this, "sobe"); }
  e_sobe(dx, a, v, j) { this.vx = 0; this.grav(); if (this.t % 4 === 0) { J.fx(12, this.x + sorte(-40, 40), this.sup()); Fauna.bolha(this.x + sorte(-40, 40), this.sup() + 16); } if (this.t < 30 / v) return; if (this.of === 66) { this.dir = Math.sign(dx) || this.dir; this.espirra(5); Som.fx("posto"); J.trem(9); } this.of = Math.max(0, this.of - 9); if (this.of > 0 && a < 60 + j.mw && j.y > this.y - 120) j.ferir(10, this.x, true); if (!this.of) espera_(this, "pisa"); }
  e_pisa(dx, a, v) { this.vx = 0; this.grav(); if (this.t === 38) { J.trem(10); Som.fx("passo"); this.espirra(4); const w = J.raso(this.x); if (w) for (const d of [-1, 1]) { J.novo(new OndaA(this.x + d * 40 + this.dir * 30, d, 2.7 * v)); } else for (const d of [-1, 1]) J.novo(new Abalo(this.x + this.dir * 30 + d * 26, this.y, d, { dano: 10, v: 2.5 * v })); if (Math.abs(J.jog.x - this.x - this.dir * 60) < 60 && J.jog.y > this.y - 70) J.jog.ferir(9, this.x, true); } if (this.furia === 2 && this.t === 66 && J.raso(this.x)) for (const d of [-1, 1]) J.novo(new OndaA(this.x + d * 40, d, 3.2 * v)); if (this.t > (this.furia === 2 ? 80 : 60)) espera_(this, "volta"); }
  e_varre(dx, a, v, j) { this.vx = 0; this.grav(); if (this.t === 4) { Som.fx("posto2"); this.dir = Math.sign(dx) || this.dir; } if (this.t === 32) { Som.fx("lanca"); this.espirra(4); for (let i = 0; i <= this.furia; i++) J.novo(new OndaA(this.x + this.dir * (60 - i * 60), this.dir, (3 - i * .35) * v)); } if (this.t > 32 && this.t < 42 && a < 150 && Math.sign(dx) === this.dir && j.y > this.y - 50) j.ferir(9, this.x, true); if (this.t > 64) espera_(this, "volta"); }
  bateu() { J.aviso(P("BATEU NO PORTÃO! ATIRE AGORA!", "HE HIT THE GATE! SHOOT NOW!")); }
  q_mergulha() { return this.desce ? 10 : Math.floor(this.an * 1.5) % 8; } q_fundo() { return 10; } q_sobe() { return 13; } q_varre() { return this.t < 32 ? 10 : 15; }
  desenhar(c) { if (this.escondido) return; if (this.of <= 0) return super.desenhar(c); if (this.est === "entra" && this.t < 40) return; const k = V.c; k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, this.y - c.y + 3)); k.clip(); super.desenhar({ x: c.x, y: c.y - this.of }); k.restore(); }
}
Object.assign(CRIAR, {
  insetos: e => new Insetos(e.X, e.Y, e), carniv: e => new Carnivora(e.X, e.Y, e), natur: e => new Natureza(e.X, e.Y, e), garcas: e => new Garca(e.X, e.Y, e), lagoa: e => new Lagoa(e.X, e.Y, e), tigre: e => new Tigre(e.X, e.Y, e), vitoria: e => new Vitoria(e.X, e.Y, e), tartag: e => new TartaG(e.X, e.Y, e), pende: e => new Pende(e.X, e.Y, e), repuxo: e => new Repuxo(e.X, e.Y), dimetroj: e => new DimetroJ(e.X, e.Y, e), bauruv: e => new BauruA(e.X, e.Y, e),
  raptorv: e => { const r = new RaptorN(e.X, e.Y, Object.assign({ cor: "raptorr", forte: 1 }, e)); r.calma = .95; const p = r.passo; r.passo = function () { p.call(this); if (this.dorme > 0 && !this.deu) { this.deu = 1; J.novo(new Item(this.x, this.y - 30, 17, { cai: 1 })); J.novo(new Item(this.x + 18, this.y - 30, 1, { cai: 1 })); } }; return r; }
});
Object.assign(CONSTRUIR, {
  // portão e alameda > chafariz e o raptor vermelho > estufa > lago (vitórias-régias, ilha, tartaruga gigante) > jardim alagado > troncos no alto > luta
  jardim() {
    const K = 46, W = 330 + K, H = 58, F = 42, P2 = F - 2, m = new Mapa(W, H, "jardim"), A = F + 1; m.ini = [4, F]; m.fim = [324 + K, F]; m.cor = ["#143c2c", "#3a8a5c", "#c8f4c8"]; m.cacos = FOLHA; m.lagoa = true; m.semPeixe = true;
    m.metas = [[30, F], [66, P2], [112, F], [150, F], [184, F], [214, A], [246, F], [268, F], [258 + K, F], [322 + K, F, "arena"]];
    m.terreno([[0, F], [54, F], [58, P2], [82, P2], [86, F], [126, F]]).terreno([[126, F + 6], [146, F + 6]]).terreno([[146, F], [154, F]]).terreno([[154, F + 6], [180, F + 6]]).terreno([[180, F], [188, F], [190, A], [220, A], [222, F], [270 + K, F], [276 + K, F + 3], [302 + K, F + 3], [308 + K, F], [W, F]]);
    m.agua(126, 145, A).agua(154, 179, A).vau(189, 220, F, 1).vau(271 + K, 306 + K, A, 2);
    let D = 0; const o_ = (q, x, y, o) => m.obj(q, x + D, y == null ? F : y, o), nada = (x, y, n) => m.plat(Math.round(x + D - n / 2), y, n, "nada"), palma = (x, y, o) => o_(4, x, y, o), luz = (x, y) => o_(7, x, y), flor = (x, y, o) => { o_(6, x, y, o); if (!(o && o.so)) m.ent("insetos", x + D, (y == null ? F : y) - 1.4, { b: 3, a: 1 + (Math.round(x) & 1) }); }, portao = (x, y) => o_(5, x, y), tronco = (x, y, w) => m.plat(x + D, y, w).ent("pende", x + D + w / 2, y, { w }), deita = (x, y) => { y = y == null ? F : y; o_(3, x, y + .3); nada(x, y - 2, 6); };
    // 1. portão e alameda das palmeiras
    portao(8); portao(13); flor(10.5); for (let x = 17; x < 54; x += 6) palma(x); for (const x of [20, 32, 44]) luz(x); flor(26); flor(38, F, { frente: 1 }); flor(50); deita(41);
    // 2. chafariz
    o_(1, 69, P2); nada(69, P2 - 3, 4); luz(61, P2); luz(77, P2); palma(58.4, P2); palma(80.5, P2); flor(64, P2); flor(74, P2, { frente: 1 });
    // 3. estufa
    o_(2, 99, F); nada(99, F - 8, 8); tronco(88, F - 4, 4); tronco(105.4 | 0, F - 5, 4); palma(91.5); luz(93); flor(107); palma(110); deita(117); luz(123); flor(125, F, { frente: 1 }); palma(121);
    // 4. lago: ilha das garças no meio
    palma(150); flor(147.6); flor(153); deita(150.6, F); luz(182); palma(185.5);
    // 5. jardim alagado
    deita(197, A); deita(212, A); palma(193, A); palma(205, A); palma(217, A); flor(201, A); flor(209, A, { frente: 1 }); luz(222.6);
    // 5b. estufa das carnívoras: três papa-moscas gigantes fecham o caminho
    for (const x of [231, 240.6, 250.2, 259.8]) o_(2, x, F); flor(226, F, { so: 1 }); tronco(236, F - 4, 4); tronco(253.4 | 0, F - 5, 4); luz(224.6); luz(267.4); flor(268.6);
    // 6. troncos no alto
    D = K;
    palma(226); tronco(225, F - 4, 4); tronco(231, F - 7, 5); m.cipo(237 + K, 247 + K, F - 10); tronco(249, F - 7, 5); tronco(256, F - 4, 4); palma(236); palma(247); flor(230); flor(241, F, { frente: 1 }); flor(252); luz(260); flor(239); deita(243);
    // 7. arena e saída
    portao(264); portao(314); palma(266.4); tronco(272, F - 5, 5); tronco(301, F - 5, 5); palma(310.6); flor(268); flor(311.6); palma(318); palma(324); luz(321); flor(316);
    const e = (t, x, y, o) => m.ent(t, x >= 224 ? x + K : x, y, o), V_ = (...p) => p.forEach(([x, y, o]) => e("natur", x, y, x >= 224 && o.para ? Object.assign({}, o, { para: [o.para[0] + K, o.para[1]] }) : o));
    V_([13, F - 6, { n: "macaco", para: [20, F - 6] }], [23, F - 11, { n: "tucano" }], [35, F - 11, { n: "periquito", q: 6 }], [44.2, F - 6, { n: "macaco", fruta: 9, para: [41, F - 2.4] }], [28, F - 5, { n: "borboleta" }], [73, P2 - 5, { n: "borboleta" }], [61, P2 - 6, { n: "tucano" }], [96, F - 8.4, { n: "periquito", q: 5 }], [93, F - 6, { n: "macaco", para: [88.6, F - 4] }], [116, F - 2.4, { n: "macaco", fruta: 9 }], [121.5, F - 11, { n: "tucano" }], [150, F, { n: "capivara" }], [152, F, { n: "capivara", dir: -1 }], [182.2, F - 6, { n: "macaco", fruta: 9 }], [193, F - 10, { n: "tucano" }], [205, F - 9.6, { n: "periquito", q: 7 }], [201, F - 4, { n: "borboleta" }], [214, F - 5, { n: "borboleta" }], [240, F - 8, { n: "pendura", raio: 1 }], [244, F - 8, { n: "pendura" }], [226, F - 4, { n: "macaco", para: [232, F - 7] }], [251, F - 7, { n: "macaco", fruta: 9 }], [257, F - 9, { n: "tucano" }], [318, F - 10, { n: "periquito", q: 7 }], [314, F - 6, { n: "macaco" }]);
    e("compyx", 19, F, { cor: "compyv" }); e("compyx", 22, F, { cor: "compyv" }); e("calmo", 31, F, { n: "estegoj", x0: 27, x1: 36 }); e("aviso", 25, F, { txt: P("O ESTEGOSSAURO É MANSO. SÓ NÃO ENCOSTE NA CAUDA!", "THE STEGOSAURUS IS GENTLE. JUST MIND THE TAIL!") }); e("item", 31, F - 8, { q: 11 }); e("raptor", 48, F, { cor: "raptory", fraco: 1, dir: -1, casa: 12 }); e("compyx", 45, F, { cor: "compyv" }); e("posto", 55, F - .5);
    e("repuxo", 69, P2); e("item", 39, F, { q: 9 }); e("item", 80, P2, { q: 9 }); e("item", 114, F, { q: 9 }); e("item", 187, F, { q: 9 }); e("item", 220, F, { q: 7 }); e("item", 69, P2 - 3, { q: 16 }); e("raptorv", 75, P2, { dir: -1, casa: 14 }); e("raptor", 64, P2, { cor: "raptoryp", fraco: 1, dir: -1, casa: 9 });
    e("tapej", 90, F - 9); e("tapej", 104, F - 9); e("tapej", 108, F - 8); e("item", 97, F - 8, { q: 7 }); e("item", 101, F - 8, { q: 17 }); e("item", 89.6, F - 4, { q: 0 }); e("dimetroj", 111, F, { dir: -1 }); e("compyx", 103, F, { cor: "compyv" }); e("posto", 122, F); e("item", 117, F - 2, { q: 0 });
    e("lagoa", 126, A, { x0: 126, x1: 145, fundo: 5 }); e("vitoria", 129.5, A); e("vitoria", 135.5, A); e("vitoria", 141.8, A); e("aviso", 124.6, F, { raio: 30, txt: P("A VITÓRIA-RÉGIA AGUENTA POUCO TEMPO. NÃO PARE!", "THE GIANT LILY PADS SINK. KEEP MOVING!") }); e("item", 135.5, F - 3, { q: 11 }); e("bauruv", 138, A, { x0: 128, x1: 145 }); e("garcas", 147, F, { raio: 5 }); e("garcas", 153.4, F, { raio: 7, dir: 1 }); e("garcas", 148.6, F, { raio: 9 }); e("tigre", 151.6, F - 2, { dir: -1 }); e("posto", 148.5, F); e("item", 152, F, { q: 7 });
    e("lagoa", 154, A, { x0: 154, x1: 179, fundo: 5 }); e("tartag", 158, F + 4.7, { x0: 159, x1: 175.4 }); e("aviso", 153, F, { raio: 26, txt: P("SUBA NO CASCO DA TARTARUGA GIGANTE!", "HOP ON THE GIANT TURTLE'S SHELL!") }); e("item", 167, F - 3, { q: 17 }); e("pterinhov", 171, F - 9);
    e("posto", 183, F); e("garcas", 191, A, { raio: 4 }); e("garcas", 199.6, A, { raio: 5 }); e("garcas", 203, A, { raio: 8, dir: 1 }); e("garcas", 215, A, { raio: 6 }); e("lagoa", 189, F, { x0: 190, x1: 219, fundo: 1 }); e("tigre", 197.6, A - 2, { dir: 1 }); e("tigre", 211, A - 2, { dir: -1 }); e("calmo", 204, A, { n: "lambeo", x0: 200, x1: 207, v: .4 }); e("raptor", 210, A, { cor: "raptory", fraco: 1, dir: -1, casa: 10 }); e("compyx", 195, A, { cor: "compyv" }); e("item", 204, F - 7, { q: 11 }); e("item", 212, A - 2, { q: 1 }); e("fera", 219, A, { n: "bauru", raio: 3, visao: 9 });
    e("posto", 224, F); e("item", 233.5, F - 7, { q: 0 }); e("item", 242, F - 8.6, { q: 16 }); e("item", 251.5, F - 7, { q: 7 }); e("tapej", 246, F - 12); e("tapej", 236, F - 12); e("raptor", 234, F, { cor: "raptory", fraco: 1, casa: 9 }); e("dimetroj", 247, F, { dir: -1 }); e("compyx", 238, F, { cor: "compyv" }); e("compyx", 254, F, { cor: "compyv" }); e("item", 243, F - 2, { q: 17 });
    e("posto", 262, F); e("item", 261, F, { q: 0 }); e("lagoa", 276, A, { x0: 275 + K, x1: 302 + K, fundo: 2 }); e("arena", 267, F, { x0: 265 + K, x1: 313 + K, aberta: 1, musica: "chefe5", chefe: (x, y) => new Postoso(x, y) }); e("vitoria", 280, A, { fixa: 1 }); e("vitoria", 289, A, { fixa: 1 }); e("vitoria", 298, A, { fixa: 1 }); e("item", 274.5, F - 5, { q: 1 }); e("item", 303.5, F - 5, { q: 7 }); e("item", 289, F - 1, { q: 0 }); e("saida");
    // moradores da estufa das carnívoras
    const g = (t, x, y, o) => m.ent(t, x, y, o); g("posto", 225.6, F); g("aviso", 226, F, { raio: 40, txt: P("PLANTAS CARNÍVORAS! DESTRUA AS GRANDES PARA PASSAR!", "CARNIVOROUS PLANTS! DESTROY THE BIG ONES TO GET THROUGH!") }); g("item", 227.6, F, { q: 0 }); g("carniv", 229.6, F, { tipo: 2 }); g("carniv", 234, F, { tipo: 0, vida: 5 }); g("item", 238, F - 4, { q: 1 }); g("item", 240, F, { q: 11 });
    g("carniv", 239.4, F, { tipo: 2 }); g("carniv", 244.4, F, { tipo: 1 }); g("carniv", 248, F, { tipo: 2 }); g("carniv", 251.6, F, { tipo: 0, vida: 6 }); g("item", 255.4, F - 5, { q: 7 }); g("carniv", 256.6, F, { tipo: 1 }); g("carniv", 259.6, F, { tipo: 2 }); g("carniv", 263, F, { tipo: 0, vida: 8 }); g("item", 265.4, F, { q: 16 }); g("item", 246, F, { q: 0 }); g("posto", 268, F);
    for (const x of [232, 242, 250, 260]) g("insetos", x, F - 2, { b: 0, a: 0, v: 5 }); for (const x of [131, 140, 160, 172, 196, 208, 216]) g("insetos", x, F - 1.4, { b: x > 190 ? 1 : 0, a: 0, l: 2 });
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};