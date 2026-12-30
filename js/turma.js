// Jurassic Finds: os golpes especiais da turma. O piano do Renan está em finds.js; aqui ficam o tubarão, o fóssil, o âmbar, o Guto e a caixa de miniaturas
"use strict";
const naAgua = (x, y) => J.mapa.aguas.some(a => x >= a.x0 * T && x <= (a.x1 + 1) * T && Math.abs(a.y * T - y) < 40);
const poeira = (x, y, n) => { for (const d of [-1, 1]) for (let i = 0; i < (n || 3); i++) J.fx(14, x + d * (14 + i * 14), y - 3, { vx: d * (1 + i * .5), vida: 24 }); };
const lancar = (de, ate, n, g) => [(ate[0] - de[0]) / n, (ate[1] - de[1]) / n - g * n / 2]; // velocidade para cair no ponto certo em n quadros

// ------------------------------------------------------------------ Cíntia: tubarão-branco de 5 metros, que cai do céu ou sai de baixo
class Tubarao {
  constructor(x, y, a, j) { const baixo = naAgua(x, y) || (J.tubaV = !J.tubaV) === false; Object.assign(this, { x, y, chaoY: y, alvo: a, dir: Math.sign(x - j.x) || j.dir, t: 0, est: baixo ? "sobe" : "cai", agua: naAgua(x, y), sempre: true, proj: true, q: 0 }); }
  bate(f, mw, mh, dx) { J.golpe(this.x + this.dir * (dx || 0), this.y, mw, mh, "tubarao", f, this.dir); }
  passo() {
    this.t++; const t = this.t, a = this.alvo, vai = e => { this.est = e; this.t = 0; }; if (a && !a.morto && t < 30 && /cai|sobe/.test(this.est)) this.x += lim(a.x - this.x, -3, 3);
    if (this.est === "cai") { this.q = t < 30 ? 0 : 1; if (t === 12) Som.fx("assobio"); if (t < 40) return; vai("morde"); this.y = this.chaoY; J.trem(12); Ctl.vibra(120); Som.fx("tubarao"); Som.fx(this.agua ? "splash" : "pedra"); this.bate(2, 74, 60); poeira(this.x, this.y); return; }
    if (this.est === "sobe") { // sai do chão ou da água de boca aberta, sobe em arco e cai mordendo
      if (t < 18) { if (t % 4 === 0) { J.trem(3); J.fx(this.agua ? 13 : 14, this.x + sorte(-40, 40), this.chaoY - 3); } return; } const n = t - 18; if (n === 0) { Som.fx("tubarao"); Som.fx(this.agua ? "splash" : "pedra"); jorra(this.x, this.chaoY - 6, 22, 4, this.agua ? ["#ffffff", "#90ceea", "#3490ce"] : ["#90909c", "#ceceea", "#742c0c"], { tam: 3, vida: 40 }); this.y = this.chaoY + 70; }
      this.y = this.chaoY + 70 - n * 7.6 + n * n * .148; this.q = n < 20 ? 4 : 0; if (n === 8) { this.bate(2, 60, 80); J.trem(8); Ctl.vibra(90); } if (n > 24 && this.y >= this.chaoY) { this.y = this.chaoY; vai("morde"); J.trem(9); poeira(this.x, this.y); } return;
    }
    if (this.est === "morde") { // morde quem ainda está acordado por perto; sem ninguém, vai embora logo
      const k = t % 16; this.q = k < 9 ? 2 : 3; if (!a || a.morto || a.fora && !a.chefe || a.vd <= 0) { const n = Esp.alvo(J.jog); this.alvo = n && Math.abs(n.x - this.x) < 170 && Math.abs(n.y - this.y) < 60 ? n : null; if (!this.alvo && t > 32) { vai("volta"); Som.fx("tubarao2"); return; } } if (this.alvo && a === this.alvo) { const d = a.x - this.x; if (Math.abs(d) > 30) this.dir = Math.sign(d); this.x += lim(d - this.dir * 34, -2.2, 2.2); } else this.x += this.dir * 1.6; if (k === 9) { Som.fx("morde"); this.bate(.35, 38, 46, 42); J.trem(3); } if (t > 62) { vai("volta"); Som.fx("tubarao2"); } return; }
    this.q = 4; this.x += this.dir * 4; this.y -= 2 + t * .5; if (this.y < J.cam.y - 60) this.morto = true; // salta de volta para o céu
  }
  desenhar(c) {
    const k = V.c, x = this.x - c.x, y = this.chaoY - c.y, t = this.t, v = this.dir < 0;
    if (this.est === "cai") { const p = lim(t / 40, .2, 1), w = Math.round(66 * p), q = t < 12 ? 0 : (t - 12) / 28, s = q * q; k.fillStyle = xadrez(9, "#000008"); k.fillRect(Math.round(x - w), Math.round(y) - 3, w * 2, 5); if (t >= 12) spr("tubarao", this.q, x - this.dir * (1 - s) * 130, y + 20 - (1 - s) * (y + 110), v); return; }
    if (this.est === "sobe") { if (t < 18) return; k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.round(y) + 2); k.clip(); spr("tubarao", this.q, x, this.y - c.y + 20, v); k.restore(); return; }
    spr("tubarao", this.q, x, this.y - c.y + (this.est === "morde" ? 3 : 0), v);
  }
}

// ------------------------------------------------------------------ Henrique: fóssil gigante que vai girando e volta como bumerangue
class Osso {
  constructor(x, y, a, j) { Object.assign(this, { x: j.x + j.dir * 14, y: j.y - 34, dono: j, dir: j.dir, alvo: a, t: 0, giro: 0, sempre: true, proj: true }); const n = 26, X = a ? a.x + this.dir * 50 : j.x + j.dir * 190, Y = a ? a.y - (a.alt || 30) * .5 : j.y - 26; if (a) this.dir = j.dir = Math.sign(a.x - j.x) || j.dir; this.v = [lim((X - this.x) / n * 2, -30, 30), lim((Y - this.y) / n * 2, -9, 9)]; this.bateu = 0; }
  passo() {
    const t = ++this.t, j = this.dono, n = 30; this.giro += this.dir * .42; if (t % 9 === 1) Som.fx("lanca");
    if (this.bateu > 0) this.bateu--; if (t <= n) { const k = 1 - t / n, a = this.alvo; this.x += this.v[0] * k; this.y += this.v[1] * k; if (a && !a.morto) { this.x += lim(a.x + this.dir * 34 - this.x, -1, 1) * 2.2; this.y += lim(a.y - (a.alt || 30) * .5 - this.y, -1.5, 1.5); } } else { const dx = j.x - this.x, dy = j.y - 26 - this.y, d = Math.hypot(dx, dy) || 1, v = Math.min(8.5, (t - n) * .32); this.x += dx / d * Math.min(v, d); this.y += dy / d * Math.min(v, d); if (d < 16) { this.morto = true; Som.fx("item"); return; } }
    if (!this.bateu && J.golpe(this.x, this.y + 8, 30, 20, "osso", 1.5, Math.sign(t <= n ? this.v[0] : j.x - this.x))) { this.bateu = 16; Som.fx("osso"); J.trem(5); jorra(this.x, this.y, 8, 3, ["#ceac74", "#906434", "#ffeec0"], { tam: 2, vida: 30 }); } if (t > 170) this.morto = true;
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + (tam("golpes", 0)[1] >> 1); spr("golpes", 0, x, y, false, { giro: this.giro }); }
}

// ------------------------------------------------------------------ André: a pedra de âmbar estoura e prende quem está perto
class Ambar {
  constructor(x, y, a, j) { Object.assign(this, { x: j.x + j.dir * 12, y: j.y - 40, alvo: a, t: 0, est: "voa", n: 28, presos: [], sempre: true, proj: true, dir: j.dir }); [this.vx, this.vy] = lancar([this.x, this.y], [x, a ? a.y - (a.alt || 20) * .4 : y], this.n, .3); }
  passo() {
    this.t++; if (this.est === "voa") {
      this.x += this.vx; this.y += this.vy; this.vy += .3; if (this.t % 3 === 0) J.fx(0, this.x, this.y, { cor: "#ffce34", tam: 2, vida: 14 }); if (this.t < this.n) return;
      this.est = "preso"; this.t = 0; Som.fx("ambar"); J.trem(6); Ctl.vibra(70); jorra(this.x, this.y - 6, 18, 3.4, ["#ffee74", "#ffac34", "#ce7400"], { tam: 3, vida: 34 });
      for (const e of J.ents) { if (!e.levar || !e.inimigo || e.morto || e.preso || e.est === "espera" || Math.abs(e.x - this.x) > 70 + (e.mw || 10) || Math.abs(e.y - (this.alvo ? this.alvo.y : this.y)) > 70) continue; if (!e.levar("ambar", e.vd != null ? 1.5 : .1, 0)) continue; if (e.vd == null) { e.dorme = 0; e.tonto = 30; } if (this.presos.length < 5) this.presos.push(e); } if (this.presos.length) diz(J.jog, "preso", 90); return;
    }
    for (const e of this.presos) { e.vx = 0; if (e.vd != null) { if (e.vd > 0) { e.est = "tonta"; e.t = Math.min(e.t, 20); } } else if (!(e.dorme > 0)) e.tonto = Math.max(e.tonto || 0, 20); }
    if (this.t >= 170) { this.morto = true; if (this.presos.length) { Som.fx("vidro"); for (const e of this.presos) { e.levar("ambar", e.vd != null ? 1.5 : 4, 0); jorra(e.x, e.y - 20, 12, 3, ["#ffee74", "#ffac34", "#ce7400"], { tam: 3, vida: 34 }); } } }
  }
  desenhar(c) {
    if (this.est === "voa") { spr("golpes", 2, this.x - c.x, this.y - c.y + 8, false, { giro: this.t * .3 }); return; } if (this.t < 12) spr("golpes", 4, this.x - c.x, this.y - c.y + 26, false, { esc: .6 + this.t * .05 });
    const [w, h] = tam("golpes", 3); for (const e of this.presos) { const k = lim(Math.max((e.mw * 2 + 34) / w, ((e.alt || 20) + 28) / h), .4, 1.8) * Math.min(1, .4 + this.t * .1), treme = this.t > 130 && this.t & 2 ? 1 : 0; spr("golpes", 3, e.x - c.x + treme, e.y - c.y + 3, false, { esc: k, alfa: .58 }); }
  }
}

// ------------------------------------------------------------------ Paulo Márcio: o Guto voa, dá patada, cai de pé e vai embora sem pressa
class Guto {
  constructor(x, y, a, j) { Object.assign(this, { x: j.x + j.dir * 14, y: j.y - 30, chaoY: y, alvo: a, dir: Math.sign(x - j.x) || j.dir, t: 0, est: "voa", tapas: 0, sempre: true, proj: true, n: 24 }); [this.vx, this.vy] = lancar([this.x, this.y], [x, a ? a.y - (a.alt || 14) * .6 : y - 4], this.n, .3); Som.fx("gato"); }
  bom() { const a = this.alvo; return a && !a.morto && !(a.dorme > 0) && !(a.vd != null && a.vd <= 0); }
  passo() {
    const t = ++this.t, a = this.alvo, vai = e => { this.est = e; this.t = 0; }, chao = () => J.mapa.piso(this.x, this.y - 8, this.y + 400, true, true);
    if (this.est === "voa") { this.x += this.vx; this.y += this.vy; this.vy += .3; if (t >= this.n) vai("bate"); return; }
    if (this.est === "bate") { // sequência de patadas, grudado no bicho
      if (this.bom()) { this.x = a.x + (a.partes ? (a.dir || 1) * 26 : 0) - this.dir * 6; this.y = a.y - (a.alt || 14) * .62; } if (t % 8 === 4) { this.tapas++; Som.fx("tapa"); const ult = this.tapas === 6; if (this.bom() && a.vd == null && !ult) a.tonto = Math.max(a.tonto || 0, 24); J.golpe(this.x + this.dir * 8, this.y, 18, 18, "guto", ult ? 2.6 : .28, ult ? this.dir : 0); if (ult) J.trem(5); J.fx(0, this.x + this.dir * 12, this.y - 10, { cor: "#ffffff", tam: 3, vida: 8 }); } if (this.tapas >= 6 && t % 8 === 7) { vai("cai"); this.vy = -3; this.vx = -this.dir * 1.4; } return;
    }
    if (this.est === "cai") { const p = chao(); this.vy += .28; this.x += this.vx; this.y += this.vy; if (this.vy > 0 && (p == null || this.y >= p)) { if (p != null) this.y = p; vai("senta"); Som.fx("pouso"); } if (t > 120) this.morto = true; return; }
    if (this.est === "senta") { if (t === 20) Som.fx("gato2"); if (t > 62) { vai("anda"); this.dir = J.jog.x < this.x ? -1 : 1; } return; }
    this.x += this.dir * .7; const p = J.mapa.piso(this.x, this.y - 12, this.y + 14, true, true); if (p != null) this.y = p; else this.morto = true; if (t > 130) this.morto = true;
  }
  desenhar(c) { const t = this.t, e = this.est; if (e === "anda" && t > 100 && t & 2) return; const q = e === "voa" ? 4 : e === "bate" ? (t >> 2 & 1 ? 5 : 6) : e === "cai" ? 7 : e === "senta" ? 10 : 8 + (t >> 4 & 1); spr("guto", q, this.x - c.x, this.y - c.y + 2, this.dir < 0); }
}

// ------------------------------------------------------------------ Patrick: caixa de entrega cheia de dinossauros em miniatura
class Entrega {
  constructor(x, y, a, j) { const d = Math.sign(x - j.x) || j.dir, X = lim(x - d * 34, Math.min(j.x + d * 26, x), Math.max(j.x + d * 26, x)); Object.assign(this, { x: j.x + j.dir * 14, y: j.y - 34, dir: d, t: 0, est: "voa", n: 26, sempre: true, proj: true, alvoX: X, chaoY: J.mapa.piso(X, y - 40, y + 90, true, true) || y }); [this.vx, this.vy] = lancar([this.x, this.y], [X, this.chaoY], this.n, .3); }
  passo() {
    const t = ++this.t; if (this.est === "voa") { this.x += this.vx; this.y += this.vy; this.vy += .3; if (t >= this.n) { this.est = "treme"; this.t = 0; this.y = this.chaoY; Som.fx("caixa"); J.trem(4); poeira(this.x, this.y, 2); J.golpe(this.x, this.y, 20, 26, "caixa", 1.5, this.dir); } return; }
    if (this.est === "treme") { if (t % 7 === 0) Som.fx("caixa"); if (t > 28) { this.est = "abre"; this.t = 0; Som.fx("entrega"); J.trem(6); Ctl.vibra(80); jorra(this.x, this.y - 18, 16, 4, ["#ceac74", "#ffeec0", "#ffffff"], { tam: 3, vida: 40 }); const rara = Math.random() < .3 ? 4 : -1; for (let i = 0; i < 9; i++) J.novo(new Mini(this.x + sorte(-6, 6), this.y - 16, i === 8 && rara > 0 ? 4 : [0, 1, 2, 3, 5, 6, 0, 1, 2][i], i % 3 === 2 ? -this.dir : this.dir)); } return; }
    if (t > 130) this.morto = true;
  }
  desenhar(c) { const t = this.t, x = this.x - c.x, y = this.y - c.y + 2; if (this.est === "voa") spr("golpes", 5, x, y, false, { giro: this.dir * t * .12 }); else if (this.est === "treme") spr("golpes", 5, x + (t & 2 ? 2 : -2), y - (t % 7 < 3 ? 2 : 0), false); else if (!(t > 100 && t & 2)) spr("golpes", t < 16 ? 6 : 7, x, y, false); }
}
class Mini extends Corpo { // cada miniatura corre, pula em quem encontra e depois fica parada no chão, como brinquedo
  constructor(x, y, k, d) { super(x, y, 5, 10); Object.assign(this, { k, dir: d, t: 0, espera: 0, golpes: 0, proj: true, sempre: true, v: sorte(1.7, 2.9), voa: k === 3, fim: 150 + Math.random() * 40 | 0 }); this.vx = d * this.v; this.vy = -sorte(3, 5.4); this.alto = sorte(26, 50); }
  passo() {
    const t = ++this.t; if (t > this.fim + 50) { this.morto = true; return; } if (this.espera > 0) this.espera--; const anda = t < this.fim;
    if (anda) { let a = null, md = 170; for (const e of J.ents) { if (!e.levar || !e.inimigo || e.morto || e.fora || e.est === "espera") continue; const d = Math.abs(e.x - this.x); if (d < md && Math.abs(e.y - this.y) < 80) { md = d; a = e; } } if (a && !this.espera && t > 14) this.dir = Math.sign(a.x - this.x) || this.dir; }
    this.vx = anda ? aprox(this.vx, this.dir * this.v, .2) : aprox(this.vx, 0, .1); if (this.voa && anda) { const j = J.mapa.piso(this.x, this.y - 20, this.y + 120, true, true); this.vy = aprox(this.vy, j == null ? 0 : lim((j - this.alto - this.y) * .08, -2, 2), .3); this.x += this.vx; this.y += this.vy; }
    else { this.vy += .28; this.mover(J.mapa, null); if (this.chao && anda) { this.vy = -sorte(1.2, 2.6); this.chao = false; if (this.parede) { this.dir *= -1; this.vx = this.dir * this.v; } } }
    const chefao = J.trava && !J.solto; if (anda && !this.espera && this.golpes < (chefao ? 2 : 3) && t > 8 && J.golpe(this.x, this.y, 9, 9, "caixa", (this.k === 4 ? 1.4 : .5) * (chefao ? .25 : 1), this.dir, true)) { this.golpes++; this.espera = 26; this.vx = -this.dir * 2.4; this.vy = -3; this.dir *= -1; Som.fx("mini"); }
  }
  desenhar(c) { if (this.t > this.fim + 20 && this.t & 2) return; const anda = this.t < this.fim, q = [0, 2, 4, 6, 8, 10, 11][this.k] + (this.k > 4 ? 0 : anda ? this.t >> 2 & 1 : 1); spr("minis", q, this.x - c.x, this.y - c.y + 1, this.dir < 0, this.k === 4 && this.t % 14 < 3 ? { tinta: "#ffffff" } : null); }
}

Object.assign(Esp.lista, {
  tubarao: { nome: P("TUBARÃO", "SHARK"), cria: Tubarao }, osso: { nome: P("FÓSSIL", "FOSSIL"), cria: Osso }, ambar: { nome: P("ÂMBAR", "AMBER"), cria: Ambar }, guto: { nome: P("GUTO", "GUTO"), cria: Guto }, caixa: { nome: P("CAIXA", "BOX"), cria: Entrega }
});
