// Fase 8: museu em forma de disco, em Niterói (desenho nosso, inspirado no museu de verdade). Rampa vermelha por fora, salão redondo com fósseis por dentro
"use strict";
PLAT_Q.museu = 0; SOBRA.museu = 0; PLAT_Q.expo = 4; SOBRA.expo = 19;
const VIDRO = ["#ffffff", "#ceeaff", "#74ceff", "#90b4ce"], OSSO = ["#e0c890", "#b08c50", "#7a5a2c", "#f4e8c0"], REBOCO = ["#e8e4dc", "#a8a49c", "#747068", "#c8c4bc"];
FERA.carnotr.q = { corre: [0, 1, 2, 3, 4, 5], parado: 6, ruge: 7, baixo: 8, bote: 9, tonto: 10, dorme: 11 };

// ------------------------------------------------------------------ o fundo troca quando entra no salão
{ const antes = Cenario.prototype.fundo; Cenario.prototype.fundo = function (cam, t) {
  const s = this.m.salao; if (!s) return antes.call(this, cam, t); const c = V.c, a = Math.round(s.x0 * T - cam.x), b = Math.round(s.x1 * T - cam.x), faz = (x0, x1, dentro) => { if (x1 <= x0) return; c.save(); c.beginPath(); c.rect(x0, 0, x1 - x0, V.H); c.clip(); const tt = this.t, f = this.f1; if (dentro) { this.t = "expo"; this.f1 = null; const y = cam.y; this.fundo0({ x: cam.x, y: lim((cam.y - s.y) + (this.m.h * T - V.H) * .5, 0, this.m.h * T - V.H) }, t); cam.y = y; } else this.fundo0(cam, t); this.t = tt; this.f1 = f; c.restore(); };
  V.tom = this.m.tom; faz(0, Math.min(V.W, a), false); faz(Math.max(0, a), Math.min(V.W, b), true); faz(Math.max(0, b), V.W, false); V.tom = null; for (const x of [a, b]) if (x > -20 && x < V.W + 20) { c.fillStyle = "#100c14"; c.fillRect(x - 11, 0, 22, V.H); c.fillStyle = "#c8c4bc"; c.fillRect(x - 10, 0, 20, V.H); c.fillStyle = "#f0ece4"; c.fillRect(x - 10, 0, 5, V.H); c.fillStyle = "#8c8880"; c.fillRect(x + 5, 0, 5, V.H); }
}; }

// ------------------------------------------------------------------ peças do museu
class Amonite { // amonite gigante da exposição que desce a rampa rolando: pule por cima
  constructor(x, y, dir) { Object.assign(this, { x, y, dir, t: 0, giro: 0, v: 2.6 * vel_(), proj: true, sempre: true }); }
  passo() {
    this.t++; this.x += this.dir * this.v; this.giro += this.dir * .12; const j = J.jog, m = J.mapa, p = m.piso(lim(this.x, 2, m.w * T - 3), this.y - 20, this.y + 60, false, true); if (p != null) this.y = aprox(this.y, p, 5); if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 14, this.y - 2); Som.fx("pedra", .05); if (Math.abs(j.x - this.x) < 160) J.trem(1.6); }
    if (Math.abs(j.x - this.x) < 13 + j.mw && j.y > this.y - 28 && j.y - j.alt < this.y && j.ferir(8, this.x, true)) return this.some(); for (const e of J.ents) if (e.inimigo && !e.grande && !e.chefe && !e.fora && Math.abs(e.x - this.x) < 16 + e.mw && Math.abs(e.y - this.y) < 26) e.levar("choque", 5, this.dir); if (this.t > 330 || m.cheio(this.x + this.dir * 16, this.y - 14)) this.some();
  }
  some() { this.morto = true; Som.fx("quebra"); jorra(this.x, this.y - 16, 16, 3, OSSO, { tam: 3, vida: 40 }); }
  desenhar(c) {
    const k = V.c; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y - 17)); k.rotate(this.giro); k.fillStyle = "#2a1c0c"; k.beginPath(); k.arc(0, 0, 18, 0, 7); k.fill(); k.fillStyle = "#b08c50"; k.beginPath(); k.arc(0, 0, 16.5, 0, 7); k.fill(); k.fillStyle = "#e0c890"; k.beginPath(); k.arc(-1, -2, 13.5, 0, 7); k.fill(); k.lineWidth = 2; k.strokeStyle = "#5a3e18"; k.beginPath(); for (let a = 0; a < 15; a += .3) { const r = 1 + a; k.lineTo(Math.cos(a) * r, Math.sin(a) * r); } k.stroke(); k.strokeStyle = "#8a6830"; k.lineWidth = 1; for (let a = 0; a < 6.28; a += .42) { k.beginPath(); k.moveTo(Math.cos(a) * 11, Math.sin(a) * 11); k.lineTo(Math.cos(a) * 16, Math.sin(a) * 16); k.stroke(); } k.restore();
  }
}
class Rampeiro { // de tempos em tempos solta um amonite do alto da rampa. Para quando o jogador chega lá em cima
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, dir: o.dir || -1, t: 60, sempre: true, longe: true }); }
  passo() { const j = J.jog, d = (j.x - this.x) * this.dir; if (d < 40 || (j.x - this.x0) * this.dir > 0) return; this.t++; if (this.t === 110) { Som.fx("pedra"); if (!this.dito) { this.dito = 1; J.aviso(P("OS FÓSSEIS ESTÃO ROLANDO! PULE POR CIMA!", "THE FOSSILS ARE ROLLING DOWN! JUMP OVER THEM!")); } } if (this.t > 170) { this.t = 0; J.novo(new Amonite(this.x, this.y, this.dir)); } }
  desenhar(c) { spr("obj_expo", 3, this.x - c.x + 26, this.y - c.y + 2); }
}
class MuroM { // parede do museu: o Paquicefalossauro do outro lado derruba
  constructor(x, y, o) { Object.assign(this, { x, y, h: o.h || 5, id: o.id, est: 0, t: 0, raio: o.raio || 84, largo: true, sempre: true }); this.pôr(CHEIO); this.cx = x >> 4; esconde({ y }, (x >> 4) - 1, 3); }
  get muro() { return true; }
  pôr(v) { const m = J.mapa, c = this.x >> 4, b = (this.y >> 4) - 1; for (let k = 0; k < (v === CHEIO ? b + 1 : this.h); k++) for (const d of [-1, 0]) m.pôr(c + d, b - k, v); }
  ligar() { if (this.est < 2) this.cai(); }
  passo() { const j = J.jog; this.t++; if (this.est === 0) { if (this.x - j.x < this.raio && this.x - j.x > 0 && Math.abs(j.y - this.y) < 60 && j.est !== "morto") { this.est = 1; this.t = 0; } } else if (this.est === 1) { if (this.t === 10 || this.t === 46) { J.trem(7); Som.fx("pedra"); jorra(this.x - 14, this.y - 26, 8, 1.8, REBOCO, { tam: 2, vida: 30 }); this.rac = (this.rac || 0) + 1; } if (this.t === 24) Som.fx("paquib"); if (this.t > 84) this.cai(); } }
  cai() { this.est = 2; this.pôr(VAZIO); J.trem(11); Som.fx("pedra"); Som.fx("quebra"); Ctl.vibra(120); jorra(this.x, this.y - 34, 34, 4, REBOCO, { tam: 4, vida: 60 }); for (const d of [-14, 6]) J.fx(15, this.x + d, this.y - 20); const p = J.novo(new PaquiB(this.x + 14, this.y, { cor: "paquib" })); p.dir = -1; p.est = "carga"; p.t = 40; p.viu = true; }
  desenhar(c) {
    const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), k = V.c, top = y - this.h * T; if (x < -60 || x > V.W + 60) return; const bloco = (a, b, h) => { k.fillStyle = "#100c14"; k.fillRect(a - 1, b - 1, 34, h + 1); k.fillStyle = "#c8c4bc"; k.fillRect(a, b, 32, h); k.fillStyle = "#f0ece4"; k.fillRect(a, b, 32, 2); k.fillRect(a, b, 3, h); k.fillStyle = "#8c8880"; k.fillRect(a + 29, b, 3, h); }; bloco(x - 16, -2, top + 2); k.fillStyle = "#ce1f1f"; k.fillRect(x - 17, top - 7, 34, 6); k.fillStyle = "#7a0c14"; k.fillRect(x - 17, top - 2, 34, 2);
    if (this.est < 2) { const s = this.est ? (this.t % 36 < 14 ? (this.t & 2 ? 1 : -1) : 0) : 0; bloco(x - 16 + s, top, this.h * T); k.fillStyle = "#57534b"; const n = this.rac || 0; for (let i = 0; i < 5 + n * 9; i++) { const a = i * 2.4, r = i * (1 + n * .4); k.fillRect(Math.round(x + s + Math.cos(a) * r * .5), Math.round(y - 32 + Math.sin(a) * r), 3, 1); k.fillRect(Math.round(x + s + Math.cos(a) * r * .5), Math.round(y - 32 + Math.sin(a) * r), 1, 3); } if (this.est && !V.tinta) txt("!", x - 26, y - 60, "verm", 1, "c"); } else for (const [a, h] of [[-13, 9], [-4, 5], [6, 11], [13, 6]]) { k.fillStyle = "#100c14"; k.fillRect(x + a - 5, y - h - 1, 11, h + 1); k.fillStyle = "#c8c4bc"; k.fillRect(x + a - 4, y - h, 9, h); k.fillStyle = "#f0ece4"; k.fillRect(x + a - 4, y - h, 9, 1); }
  }
}
class PaquiB extends Paqui { ponto(n, q, c, v, o) { super.ponto(n === "paqui" ? "paquib" : n, q, c, v, o); } }
class JanelaR { // janela inclinada: o raptor entra quebrando o vidro
  constructor(x, y, o) { Object.assign(this, { x, y, r: o.raio || 60, est: 0, t: 0, longe: true, quem: o.quem || "raptorl", lado: o.lado || 1, forte: o.forte }); }
  passo() { const j = J.jog; if (this.est === 0) { if (Math.abs(j.x - this.x) < this.r && Math.abs(j.y - this.y) < 90) { this.est = 1; this.t = 0; Som.fx("raptor", .4); } } else if (this.est === 1 && ++this.t > 40) { this.est = 2; Som.fx("vidro"); Som.fx("quebra"); J.trem(5); jorra(this.x, this.y - 40, 34, 3.4, VIDRO, { tam: 3, vida: 60 }); const r = J.novo(new RaptorN(this.x, this.y - 26, { cor: this.quem, dir: Math.sign(j.x - this.x) || 1, casa: 13, fraco: !this.forte })); r.vy = -3.6; r.viu = true; r.est = "ronda"; Som.fx("raptor"); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, k = V.c; if (x < -80 || x > V.W + 80) return; if (this.est < 2) { spr("obj_expo", 7, x + (this.est ? (this.t & 2 ? 1 : -1) : 0), y + 2, this.lado < 0); if (this.est) spr(this.quem, 11, x + this.lado * 16 - (40 - this.t) * this.lado * .8, y - 12, this.lado > 0, { tinta: "#0c1c34", alfa: .5 }); } else { k.fillStyle = "#28242c"; for (const [a, b, w, h] of [[-48, -4, 96, 4], [-48, -48, 4, 44], [44, -104, 4, 104]]) k.fillRect(Math.round(x + a * this.lado - (this.lado < 0 ? w : 0)), Math.round(y + b), w, h); k.fillStyle = "#ceeaff"; for (let i = 0; i < 9; i++) { const h = 4 + (i * 7 % 9); k.fillRect(Math.round(x - 40 + i * 10), Math.round(y - 4 - h), 3, h); k.fillRect(Math.round(x - 39 + i * 10), Math.round(y - 7 - h), 1, 3); } } }
}
const PERFIL = { // costas dos esqueletos: [distância do meio, altura em blocos, largura em blocos]
  rex: [[-112, 5, 3], [-66, 6, 3], [-20, 7, 6], [78, 8, 4]], sauro: [[-150, 5, 3], [-104, 7, 3], [-58, 9, 7], [54, 11, 2], [84, 13, 2], [112, 15, 3]]
};
class Ossada { // esqueleto montado que dá para escalar. Na luta, o Carnotauro derruba e os ossos caem
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n, vira: o.vira ? -1 : 1, est: 0, t: 0, longe: true, largo: true, sempre: true, fixo: o.fixo }); this.p = PERFIL[o.n].map(([d, h, w]) => ({ x: Math.round((x + d * this.vira - (this.vira < 0 ? w * T : 0)) / T), y: (y / T | 0) - h, w })); for (const p of this.p) J.mapa.plat(p.x, p.y, p.w, "nada"); }
  abala() { if (this.est || this.fixo) return; this.est = 1; this.t = 0; Som.fx("quebra"); }
  passo() { if (this.est !== 1) return; this.t++; if (this.t % 8 === 0) { J.trem(3); Som.fx("caixa", .2); jorra(this.x + sorte(-80, 80), this.y - sorte(40, 110), 3, 1.4, OSSO, { tam: 3, vida: 40 }); } if (this.t > 52) { this.est = 2; const m = J.mapa, L = this.p; for (const p of L) for (let k = p.x; k < p.x + p.w; k++) if (m.em(k, p.y) && m.g[m.i(k, p.y)] === FINO) m.pôr(k, p.y, VAZIO); m.plats = m.plats.filter(q => !L.some(p => p.x === q.x && p.y === q.y)); J.trem(13); Som.fx("pedra"); Som.fx("quebra"); for (let i = 0; i < 9; i++) J.novo(new OssoCai(this.x - 104 + i * 26 + sorte(-6, 6), this.y - 60 - sorte(0, 70), this.y, i)); } }
  desenhar(c) { if (this.est === 2) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); k.fillStyle = "#1c1814"; k.fillRect(x - 86, y - 8, 172, 9); k.fillStyle = "#4a4238"; k.fillRect(x - 85, y - 8, 170, 2); return; } const q = this.n === "rex" ? 0 : 1; spr("obj_expo", q, this.x - c.x + (this.est ? Math.round(Math.sin(this.t * 1.3) * 2) : 0), this.y - c.y + 2, this.vira < 0); }
}
class OssoCai { // osso do esqueleto: cai girando, quica e some
  constructor(x, y, fim, i) { Object.assign(this, { x, y, fim, t: -i * 3, vy: -1, vx: sorte(-.7, .7), q: 0, w: 14 + (i * 7) % 13, proj: true, giro: i }); }
  passo() { if (++this.t < 0) return; this.vy += .2; this.y += this.vy; this.x += this.vx; this.giro += .13; const j = J.jog; if (!this.q && Math.abs(j.x - this.x) < 9 + j.mw && this.y > j.y - j.alt && this.y - 8 < j.y) j.ferir(8, this.x); if (this.y > this.fim - 3) { this.y = this.fim - 3; this.vy *= -.4; if (++this.q > 2) { this.morto = true; jorra(this.x, this.y, 5, 1.4, OSSO, { tam: 2, vida: 24 }); } else Som.fx("caixa", .2); } }
  desenhar(c) { const k = V.c, w = this.w; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y)); k.rotate(this.giro); for (const [d, cor] of [[1, "#2a1c0c"], [0, "#e0c890"]]) { k.fillStyle = cor; k.fillRect(-w / 2 - d, -2 - d, w + d * 2, 4 + d * 2); for (const a of [-w / 2, w / 2]) { k.fillRect(a - 3 - d, -5 - d, 6 + d * 2, 5 + d * 2); k.fillRect(a - 3 - d, d ? -1 : 0, 6 + d * 2, 5 + d); } } k.fillStyle = "#f4e8c0"; k.fillRect(-w / 2, -2, w, 1); k.restore(); }
}
class Caco { // vidro que cai do teto quando ele ruge: a sombra avisa
  constructor(x, y) { Object.assign(this, { x, y: J.cam.y - 20, fim: y, t: 0, vy: 0, proj: true, sempre: true }); }
  passo() { const j = J.jog; if (++this.t < 44) { if (this.t === 4) Som.fx("vidro", .3); return; } this.vy = Math.min(6.4, this.vy + .32); this.y += this.vy; if (Math.abs(j.x - this.x) < 9 + j.mw && this.y > j.y - j.alt && this.y - 24 < j.y) j.ferir(8, this.x); if (this.y > this.fim) { this.morto = true; Som.fx("vidro"); jorra(this.x, this.fim - 6, 9, 2.4, VIDRO, { tam: 2, vida: 34 }); } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), w = Math.min(12, 3 + this.t * .22); k.fillStyle = xadrez(9, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.fim - c.y) - 2, Math.round(w * 2), 4); if (this.t < 44) return; const y = Math.round(this.y - c.y); for (let i = 0; i < 24; i++) { const l = i < 6 ? i : Math.round((24 - i) / 3); k.fillStyle = "#34577c"; k.fillRect(x - l - 1, y - 24 + i, l * 2 + 2, 1); k.fillStyle = "#ceeaff"; k.fillRect(x - l, y - 24 + i, Math.max(1, l), 1); k.fillStyle = "#90ceff"; k.fillRect(x, y - 24 + i, l, 1); } }
}

// ------------------------------------------------------------------ o Carnotauro Relâmpago: o chefe mais rápido. Os chifres prendem no vidro
class Relampago extends Chefao {
  constructor(x, y) { super(x, y, "carnotr", { caiu: P("O RELÂMPAGO DORMIU! OBRIGADO, FÓSSEIS!", "THE LIGHTNING FELL ASLEEP! THANK YOU, FOSSILS!") }); Object.assign(this, { semCauda: true, calma: 52, margem: 30, lascas: VIDRO, avisoCorre: P("ELE É MUITO RÁPIDO! PULE E DEIXE OS CHIFRES PRENDEREM NO VIDRO!", "HE IS VERY FAST! JUMP AND LET HIS HORNS GET STUCK IN THE GLASS!"), sombras: [] }); }
  escolhe(a, dx) { const n = this.furia, s = this.seq; if (J.jog.y < this.y - 60 && s % 2) return "agacha"; return n === 0 ? ["cisca", "agacha"][s % 2] : n === 1 ? ["cisca", "agacha", "berra"][s % 3] : ["cisca", "berra", "agacha", "cisca"][s % 4]; }
  passo() { super.passo(); if (this.est === "corre" && J.t % 2 === 0) { this.sombras.push([this.x, this.y, this.quadro(), this.dir]); if (this.sombras.length > 5) this.sombras.shift(); } else if (this.est !== "corre" && this.sombras.length) this.sombras.shift(); }
  e_cisca(dx, a, v) { if (this.t === 1) this.idas = 1 + this.furia; super.e_cisca(dx, a, v * 1.25); }
  e_corre(dx, a, v, j) { for (const o of J.ents) if (o instanceof Ossada && this.furia > 0 && Math.abs(o.x - this.x) < 26) o.abala(); super.e_corre(dx, a, v, j); }
  bateu() { this.idas--; Som.fx("vidro"); if (this.idas > 0) { espera_(this, "derrapa"); this.vx = 0; } else J.aviso(P("OS CHIFRES PRENDERAM! ATIRE AGORA!", "HIS HORNS ARE STUCK! SHOOT NOW!")); }
  e_derrapa(dx, a, v) { this.vx = 0; this.grav(); if (this.t === 12) { this.dir *= -1; Som.fx("passo"); } if (this.t > 26 / v) { espera_(this, "corre"); Som.fx(this.f.voz, .5); } }
  e_tonta() { this.vx = 0; this.grav(); if (this.t % 24 === 12) { J.trem(2); jorra(this.x + this.dir * 70, this.y - 60, 4, 1.6, VIDRO, { tam: 2, vida: 26 }); } if (this.t > 132) { this.dir *= -1; espera_(this, "anda"); } }
  e_agacha(dx, a, v) { this.vx = 0; this.encara(dx); this.grav(); if (this.t > 36 / v) { espera_(this, "bote"); const alto = J.jog.y < this.y - 60; this.vy = alto ? -7.4 : -4.8; this.vx = lim(dx / (alto ? 50 : 34), -5, 5); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; this.fino = alto; Som.fx(this.f.voz, .6); } }
  e_bote(dx, a, v, j) { const x = this.vx; this.fino = false; this.grav(); this.vx = x; if (this.toca(this.mw + 26, 62)) j.ferir(this.f.dano, this.x, true); if (this.chao && this.t > 6) { J.trem(8); Som.fx("passo"); Som.fx("pedra"); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 30, this.y, d, { dano: 9, v: 2.9 * v })); espera_(this, "volta"); this.vx = 0; } }
  e_berra() { this.vx = 0; this.grav(); if (this.t === 16) { Som.fx(this.f.voz); J.trem(9); this.chuvaDe(x => new Caco(x, this.y), 3 + this.furia); } if (this.t > 70) espera_(this, "anda"); }
  quadro() { const e = this.est, t = this.t; if (this.vd <= 0) return t < 26 ? 10 : 11; if (e === "entra") return this.vx ? Math.floor(this.an * 1.8) % 6 : this.urro > 11 && this.urro < 74 ? 7 : 6; if (e === "tonta") return t % 24 < 12 ? 8 : 10; if (e === "derrapa") return t < 14 ? 8 : 6; if (e === "morde") return t < 24 ? 8 : t < 34 ? 9 : 6; if (e === "berra") return t < 12 ? 8 : t < 56 ? 7 : 6; if (e === "agacha") return 8; if (e === "bote") return 9; if (e === "volta") return t < 16 ? 8 : 6; if (e === "corre") return Math.floor(this.an * 2.2) % 6; return Fera.prototype.quadro.call(this); }
  desenhar(c) { if (!V.tinta) this.sombras.forEach(([x, y, q, d], i) => spr("carnotr", q, x - c.x, y - c.y + 2, d < 0, { alfa: .08 + i * .07, tinta: "#ff5734" })); super.desenhar(c); }
}
class Vitral { // parede de vidro nas pontas do salão do chefe
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir, longe: true, largo: true, sempre: true }); }
  passo() { }
  desenhar(c) { const x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), k = V.c; if (x < -30 || x > V.W + 30) return; const b = J.chefe, r = b && (b.corridas || 0), on = J.trava && !J.solto; if (!on) return; k.fillStyle = "rgba(116,206,255,.3)"; k.fillRect(x - 4, y - 112, 8, 112); k.fillStyle = "#28242c"; k.fillRect(x - 6, y - 116, 12, 5); k.fillRect(x - 6, y - 4, 12, 5); k.fillStyle = "#ffffff"; k.fillRect(x - 3, y - 110, 1, 104); for (let i = 0; i < Math.min(26, r * 5); i++) k.fillRect(x - 4 + (i * 5 % 8), y - 50 + ((i * 17) % 40) - 20, 3, 1); }
}
class PortaoS { // porta de carga ao fundo, no lugar da saída
  constructor(x, y, o) { Object.assign(this, { x, y, longe: true, largo: true, q: o && o.q || 9 }); }
  passo() { }
  desenhar(c) { spr("extra", this.q, this.x - c.x, this.y - c.y + 2); }
}
class ComenteUma { // o herói comenta a exposição quando chega perto
  constructor(x, y, o) { Object.assign(this, { x, y, r: o.raio || 40, s: o.txt, sempre: true }); }
  passo() { const j = J.jog; if (Math.abs(j.x - this.x) < this.r && Math.abs(j.y - this.y) < 60 && j.chao) { this.morto = true; fala(j, j.quem === "henrique" && this.s[1] ? this.s[1] : this.s[0], 150); } }
  desenhar() { }
}

Object.assign(CRIAR, { rampeiro: e => new Rampeiro(e.X, e.Y, e), murom: e => new MuroM(e.X, e.Y, e), paquib: e => new PaquiB(e.X, e.Y, e), janelar: e => new JanelaR(e.X, e.Y, e), ossada: e => new Ossada(e.X, e.Y, e), vitral: e => new Vitral(e.X, e.Y, e), portao: e => new PortaoS(e.X, e.Y, e), comente: e => new ComenteUma(e.X, e.Y, e) });

Object.assign(CONSTRUIR, {
  // jardim e espelho d'água > a rampa vermelha em duas voltas > a entrada > o salão dos esqueletos > a galeria das janelas > os muros do Paqui > o Relâmpago
  museu() {
    const W = 344, H = 64, A = 52, B = 40, F = 28, m = new Mapa(W, H, "museu"); m.ini = [4, A]; m.fim = [336, F]; m.cacos = REBOCO; m.quebra = "expo"; m.salao = { x0: 118, x1: 322, y: 0 };
    m.terreno([[0, A], [22, A]]).terreno([[22, A + 2], [36, A + 2]]).terreno([[36, A], [46, A], [70, B], [82, B], [106, F], [182, F]]).terreno([[182, F + 6], [204, F + 6]]).terreno([[204, F], [W, F]]); m.vau(22, 35, A, 2); m.fosso(182, 203, F); m.espinho(182, 203, F + 6);
    const o = (n, x, y, q) => m.obj(n, x, y == null ? F : y, q), x_ = (n, x, y, q) => m.obj(n, x, y == null ? F : y, Object.assign({ f: "expo" }, q)), so = (n, x, up, w, y) => { y = y == null ? F : y; x_(n, x, y); m.plat(Math.round(x - w / 2), y - up, w, "nada"); }, vitrine = (x, y) => so(2, x, 3, 7, y), amon = (x, y) => so(3, x, 3, 3, y), sacada = (x, y, w) => m.plat(x, y, w, "expo"), e = (t, x, y, q) => m.ent(t, x, y == null ? F : y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); };
    m.metas = [[60, A - 7], [90, B - 4], [120, F], [150, F - 7], [200, F - 10], [227, F, "m1"], [250, F, "m2"], [264, F], [330, F, "arena"]];
    // 1. jardim e espelho d'água
    for (const x of [6, 40]) o(2, x, A); o(3, 11, A); o(5, 15, A); o(4, 19, A); o(6, 29, A + 2); m.plat(27, A - 1, 4, "nada"); o(7, 37.6, A); o(5, 43.6, A); for (const x of [50, 58, 66]) o(5, x, A - (x - 46) / 2); o(2, 76, B); o(4, 73, B); o(3, 79, B); for (const x of [86, 94, 102]) o(5, x, B - (x - 82) / 2);
    it([[13, A, 0], [28.6, A - 1, 11], [33, A + 1, 17], [41, A, 9]]); e("raptor", 38, A, { cor: "raptorl", dir: -1, fraco: 1, casa: 10 }); e("aviso", 7, A, { raio: 30, txt: P("O DISCO LÁ EM CIMA É O MUSEU. SUBA PELA RAMPA VERMELHA!", "THE DISC UP THERE IS THE MUSEUM. TAKE THE RED RAMP!") });
    // 2. a rampa vermelha
    e("rampeiro", 70, B, { x0: 46 }); it([[54, A - 8, 17], [64, A - 13, 11], [77, B, 0]]); e("posto", 73.4, B); e("paquib", 80, B); e("rampeiro", 106, F, { x0: 83 }); it([[90, B - 8, 17], [99, B - 12, 9]]); e("pterab", 92, B - 13, {}); e("raptor", 110, F, { cor: "raptorl", dir: -1, fraco: 1, casa: 9 });
    // 3. entrada e salão dos esqueletos
    e("posto", 114, F); x_(6, 122); x_(5, 126.4); vitrine(131); e("ossada", 143, F, { n: "rex", fixo: 1 }); e("comente", 134, F, { raio: 30, txt: [P("OLHA O TAMANHO DESSE ESQUELETO!", "LOOK AT THE SIZE OF THAT SKELETON!"), P("TEM FÓSSIL AQUI!", "THERE ARE FOSSILS HERE!")] }); it([[131, F - 3, 0], [143, F - 7, 11], [148.6, F - 8, 17]]); e("raptor", 154, F, { cor: "raptorl", dir: -1, fraco: 1, casa: 9 });
    vitrine(159); e("ossada", 172, F, { n: "sauro", fixo: 1 }); e("aviso", 156, F, { raio: 30, txt: P("O CHÃO AFUNDOU LÁ NA FRENTE. SUBA PELO ESQUELETO E PASSE PELAS SACADAS!", "THE FLOOR CAVED IN AHEAD. CLIMB THE SKELETON AND CROSS THE BALCONIES!") }); it([[172, F - 9, 9], [177, F - 11, 17], [180, F - 15, 16], [160, F - 3, 9]]);
    sacada(184, F - 11, 5); e("quebra", 192, F - 10, { w: 4 }); sacada(196, F - 10, 5); e("quebra", 204, F - 7, { w: 4 }); it([[186, F - 11, 0], [192, F - 11, 11], [198, F - 10, 7]]); e("raptor", 199, F - 10, { cor: "raptorl", dir: -1, fraco: 1, casa: 3 });
    // 4. a galeria das janelas
    e("posto", 208, F); e("janelar", 215, F, { raio: 66 }); amon(220.6); x_(6, 225); e("murom", 230, F, { id: "m1", h: 5 }); it([[211, F, 0], [220.6, F - 3, 9]]); vitrine(237); e("janelar", 243, F, { raio: 54, lado: -1, forte: 1 }); it([[237, F - 3, 11], [248, F, 7]]); x_(5, 247); e("murom", 253, F, { id: "m2", h: 5 }); e("raptor", 263, F, { cor: "raptorl", dir: -1, fraco: 1, casa: 9 }); amon(258); it([[258, F - 3, 9], [265, F, 0], [267, F, 1]]); e("posto", 269, F);
    // 5. o salão do Relâmpago
    e("vitral", 272, F, { dir: -1 }); e("vitral", 321, F, { dir: 1 }); sacada(275, F - 4, 5); sacada(281, F - 7, 5); sacada(308, F - 7, 5); sacada(314, F - 4, 5); e("ossada", 297, F, { n: "rex" }); it([[277, F - 4, 0], [316, F - 4, 0], [310, F - 7, 7], [283, F - 7, 1]]); e("arena", 272, F, { x0: 272, x1: 321, aberta: 1, musica: "chefe8", dentro: 90, chefe: (x, y) => new Relampago(x, y) });
    o(4, 326, F); o(5, 330, F); o(2, 340, F); e("portao", 336, F); e("saida", 336, F, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};