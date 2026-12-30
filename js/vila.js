// Jurassic Finds 2, fase 5: o vilarejo ribeirinho. Canoas > passarelas > escola e campinho > Amazonsauro e a caixa d'água > praça > a fuga > Purussauro
"use strict";
const AGUA_VILA = ["#2c1c10", "#9a6430", "#ffd890"], TABUA_V = ["#2c1e14", "#a08464", "#e4d0ac"], PENAS_V = ["#d8743c", "#fff0d0", "#8a3c1c", "#ffce74"];

Object.assign(CENARIOS, {
  vila: { chao: 44, l: [["pano", "pano_vila", { y: -26, vy: .1 }], ["solta", "vilam", { v: .45, base: 157, vy: .6, vao: [60, 170] }]] },
  quintal: { chao: 44, l: [["pano", "pano_quintal", { y: -26, vy: .1 }], ["solta", "quintalm", { v: .45, base: 157, vy: .6, vao: [50, 150] }]] },
  vilan: { chao: 44, l: [["pano", "pano_vilan", { y: -26, vy: .1 }]] }
});
PECAS.vilam = ["meio2_vila", [[365, 36, 71, 93]], [[64, 0, 60, 48], [72, 48, 52, 82]], [[130, 51, 80, 78]], [[212, 60, 81, 69]], [[1, 48, 70, 81]], [[299, 75, 63, 54]], [[439, 96, 63, 33]]];
PECAS.quintalm = ["meio2_quintal", [[372, 0, 130, 143]], [[77, 77, 65, 66]], [[114, 12, 108, 65], [142, 77, 55, 66]], [[197, 82, 84, 61]], [[3, 17, 96, 60], [3, 77, 74, 66]], [[283, 57, 75, 37], [283, 94, 64, 49]], [[347, 94, 59, 49]]];
Object.assign(PLAT_Q, { vila: 0 }); Object.assign(SOBRA, { vila: 3 });

// ------------------------------------------------------------------ peças da passarela
function tremeT(x, y, n, f, s) { // tábuas pulando: tem alguém muito grande embaixo
  const k = V.c; for (let i = -n; i <= n; i++) { const h = Math.round(Math.abs(Math.sin(f * .5 + i * 1.7)) * (s || 6) * (1 - Math.abs(i) / (n + 1))), X = Math.round(x + i * 15 - 7), Y = Math.round(y - h); k.fillStyle = TABUA_V[0]; k.fillRect(X, Y - 1, 14, 7); k.fillStyle = TABUA_V[1]; k.fillRect(X + 1, Y, 12, 4); k.fillStyle = TABUA_V[2]; k.fillRect(X + 1, Y, 12, 1); }
}
function quebraT(a, b) { // arranca as colunas a..b da passarela: a água que já estava embaixo aparece
  const m = J.mapa, D = m.deck, j = J.jog; let n = 0;
  for (let k = a; k <= b; k++) { if (!m.em(k, D) || m.g[m.i(k, D)] !== CHEIO) continue; n++; for (let y = D; y < m.h; y++) { m.pôr(k, y, VAZIO); if (y > D) m.per[m.i(k, y)] = 2; } jorra((k + .5) * T, D * T - 4, 4, 3.6, MADEIRA, { tam: 4, vida: 60 }); }
  if (!n) return; for (let k = a - 1; k <= b + 1; k++) J.cen.ch[Math.floor(k * T / J.cen.L)] = null; const s = j.seguro; if (!s) return; let k = s[0] >> 4; if (m.g[m.i(k, D)] === CHEIO) return; while (k < m.w - 4 && !(m.g[m.i(k, D)] === CHEIO && m.g[m.i(k + 1, D)] === CHEIO)) k++; j.seguro = [(k + 1) * T, D * T];
}
class ArrimoV { // estacas que seguram o barranco na beira da água
  constructor(x, y) { Object.assign(this, { x, y, largo: true }); } passo() { }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (x < -30 || x > V.W + 30) return; for (let i = 0; i < 3; i++) { const X = x - 9 + i * 7, h = [5, 9, 3][i]; k.fillStyle = "#1c120c"; k.fillRect(X, y - h, 7, V.H); k.fillStyle = "#6c4c30"; k.fillRect(X + 1, y - h + 1, 5, V.H); k.fillStyle = "#a07848"; k.fillRect(X + 1, y - h + 1, 2, V.H); k.fillStyle = "#c89c64"; k.fillRect(X + 1, y - h + 1, 5, 1); k.fillStyle = "#4c3420"; for (let q = 12 + i * 5; q < 190; q += 23) k.fillRect(X + 3, y + q, 2, 6); } for (const q of [14, 62]) { k.fillStyle = "#1c120c"; k.fillRect(x - 11, y + q, 25, 6); k.fillStyle = "#8a6440"; k.fillRect(x - 10, y + q + 1, 23, 3); } }
}
class SubVila { // o narcosubmarino encostado no começo da vila
  constructor(x, y) { Object.assign(this, { x, y, t: 0, largo: true, longe: true }); }
  passo() { this.t++; } desenhar(c) { sprM("subm", 0, this.x - c.x, this.y - c.y + Math.sin(this.t * .04) * 1.4); }
}
class CanoaV { // canoa que serve de ponte. vai: um morador rema de um lado para o outro
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, cx: x, amp: (o.amp || 0) * T, per: o.per || 420, k: o.k || 3, t: o.fase || 0, pw: 46, pa: 0, dx: 0, dy: 0, af: 0, plataforma: true, largo: true }); if (this.amp) this.x = this.cx - this.amp * Math.cos(this.t / this.per * Math.PI * 2); }
  passo() { this.t++; const x = this.x, y = this.y, em = J.jog.plat === this; this.af = aprox(this.af, em ? 3 : 0, .25); this.y = this.y0 + this.af + Math.sin(this.t * .045) * 1.2; if (this.amp) { this.x = this.cx - this.amp * Math.cos(this.t / this.per * Math.PI * 2); if (this.t % 46 === 0 && Math.abs(J.jog.x - this.x) < 230) { Som.fx("nada", .4); J.fx(12, this.x - 44, this.y0 + 6, { vida: 12, esc: .6 }); } } this.dx = this.x - x; this.dy = this.y - y; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -90 || x > V.W + 90) return; if (this.amp) spr("morador", this.t % 46 < 23 ? 6 : 7, x - 34, y + 3); spr("obj_vila", this.k, x, y + 12, this.k === 4); }
}
class JacareV { // jacaré-açu boiando: aguenta um pouquinho e afunda
  constructor(x, y) { Object.assign(this, { x, y, y0: y, t: 0, est: "boia", pw: 38, pa: 0, dx: 0, dy: 0, plataforma: true, largo: true }); }
  passo() {
    this.t++; const y = this.y, em = J.jog.plat === this, e = this.est; if (e === "boia") { this.y = this.y0 + Math.sin(this.t * .05) * 1.2; this.peso = em ? (this.peso || 0) + 1 : 0; if (this.peso > 26) { espera_(this, "avisa"); Som.fx("purus2", .5); } }
    else if (e === "avisa") { if (this.t > 34) { espera_(this, "afunda"); Som.fx("splash"); for (const d of [-30, 0, 30]) J.fx(12, this.x + d, this.y0 + 4); } } else if (e === "afunda") { this.atravessa = this.t > 16; this.y = Math.min(this.y0 + 44, this.y + 1.5); if (this.t > 130) espera_(this, "volta"); } else { this.y = aprox(this.y, this.y0, .8); if (this.y === this.y0) { this.atravessa = false; espera_(this, "boia"); this.peso = 0; } } this.dy = this.y - y;
  }
  desenhar(c) { if (this.y > this.y0 + 40) return; const tr = this.est === "avisa" ? (this.t & 2 ? 1 : -1) : 0; spr("faunav", this.est === "avisa" ? 7 : 6, this.x - c.x + tr, this.y - c.y + 13); }
}

// ------------------------------------------------------------------ os moradores
class JanelaV { // a janela abre quando a gente passa. panela: quem passar embaixo leva; senhor: joga um presente
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k || "senhor", q: o.q == null ? 9 : o.q, t: 0, ab: 0, bate: 0, chao: o.chao * T, largo: true, longe: false }); }
  passo() {
    this.t++; const j = J.jog, d = Math.abs(j.x - this.x); if (d < 120 && !this.ab) { this.ab = 1; this.t = 0; Som.fx("porta", .3); } if (!this.ab) return; if (this.bate > 0) this.bate--;
    if (this.k === "senhor") { if (d < 60 && this.t > 30 && !this.deu) { this.deu = 1; const i = J.novo(new Item(this.x + 18, this.y - 10, this.q, { cai: 1 })); i.vy = -2; Som.fx("item"); J.aviso(P("PRESENTE DE QUEM MORA AQUI!", "A GIFT FROM THE LOCALS!")); } return; }
    if (this.bate <= 0) for (const e of J.ents) { if (!e.inimigo || !e.levar || e.fora || e.chefe || e.preso || Math.abs(e.x - this.x) > 24 || Math.abs(e.y - this.chao) > 20) continue; this.bate = 70; const s = Math.sign(e.x - j.x) || 1; e.levar("chute", 9, s); e.vy = -4.4; e.vx = s * 2.4; e.chao = false; if (e.humano) J.nocautes++; Som.fx("panela"); J.trem(3); J.fx(4, e.x, this.chao - 44, { vida: 8, esc: .6 }); if (!JanelaV.disse) { JanelaV.disse = 1; J.aviso(P("PANELADA! ATRAIA ELES PARA BAIXO DA JANELA.", "FRYING PAN! LURE THEM UNDER THAT WINDOW.")); } break; }
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -60 || x > V.W + 60) return; if (!this.ab) return spr("obj_vila2", 0, x, y); if (this.k === "senhor") return spr("obj_vila2", this.t < 90 || this.t % 200 < 50 ? 3 : 3, x, y - (this.t % 60 < 30 && this.t < 180 ? 1 : 0)); if (this.bate > 50) spr("obj_vila2", 2, x, y + 15); else spr("obj_vila2", 1, x, y); }
}
const GENTE_V = { pescador: { para: 0, acena: 2, foge: 3 }, vovo: { para: 4, acena: 4, foge: 5 }, menino: { para: 8, acena: 8, foge: 9 }, pai: { para: 10, acena: 10, foge: 11 } };
class MoradorV { // morador: acena, corre na hora do susto e faz festa quando o bicho dorme
  constructor(x, y, o) { Object.assign(this, { x, y, k: GENTE_V[o.k], dir: o.dir || 1, id: o.id, fala: o.fala, fuga: o.fuga || 0, festa: o.festa, t: x % 60 | 0, est: "para", vy: 0, largo: true, sempre: !!o.id }); }
  ligar() { if (this.est === "para") { this.est = "susto"; this.t = -this.fuga; } }
  passo() { this.t++; if (this.est === "susto" && this.t > 0) { this.est = "corre"; this.dir = 1; } if (this.est !== "corre") return; this.x += 2.9; corteV(this); if (this.x > J.cam.x + V.W + 60 && this.t > 60) this.morto = true; }
  desenhar(c) {
    const K = this.k, x = this.x - c.x; let y = this.y - c.y + 2, q = K.para; if (x < -60 || x > V.W + 60) return; const d = Math.abs(J.jog.x - this.x); if (this.est === "corre") { q = K.foge; y -= Math.round(Math.abs(Math.sin(this.t * .32)) * 5); } else if (this.est === "susto") q = K.acena; else if (this.festa && J.solto) { q = this.t % 50 < 25 ? K.acena : K.para; y -= Math.round(Math.abs(Math.sin(this.t * .16)) * 6); } else if (d < 90 && this.t % 60 < 34) q = K.acena; spr("morador", q, x, y, this.dir < 0);
    if (this.fala && d < 64 && !V.tinta && this.est === "para" && !(J.avisoT > 0)) T_(this.fala).split("/").forEach((s, i, l) => txt(s, x, y - 66 - (l.length - 1 - i) * 9, "branco", 1, "c"));
  }
}
function corteV(e) { // corre pela passarela e pula os vãos
  const m = J.mapa, no = x => m.piso(lim(x, 3, m.w * T - 4), e.y - 14, e.y + 14, true, true); const p = no(e.x); if (e.vy === 0 && p != null) { e.y = p; if (no(e.x + 16) == null) e.vy = -4.7; else return; } e.vy += .27; e.y += e.vy; if (e.vy > 0) { const s = m.piso(lim(e.x, 3, m.w * T - 4), e.y - e.vy - 2, e.y + 1, true, true); if (s != null) { e.y = s; e.vy = 0; } else if (e.y > (m.deck + 1) * T + 12) { e.morto = true; Som.fx("splash", .2); J.fx(13, e.x, e.y - 12); } }
}
class VovoV { // a vó varre a varanda, e varre quem mais aparecer
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, bate: 0, dir: o.dir || 1, largo: true }); }
  passo() { this.t++; if (this.bate > 0 && --this.bate) return; for (const e of J.ents) { if (!e.inimigo || !e.levar || e.fora || e.chefe || e.preso || Math.abs(e.x - this.x) > 40 || Math.abs(e.y - this.y) > 26) continue; this.dir = Math.sign(e.x - this.x) || 1; this.bate = 54; e.levar("chute", 9, this.dir); e.vy = -4.8; e.vx = this.dir * 3; e.chao = false; if (e.humano) J.nocautes++; Som.fx("chute"); Som.fx("vovo"); jorra(e.x, e.y - 20, 8, 2.4, PALHA, { tam: 2, vida: 30 }); if (!VovoV.disse) { VovoV.disse = 1; J.aviso(P("COM A VÓ NINGUÉM MEXE!", "NOBODY MESSES WITH GRANDMA!")); } return; } }
  desenhar(c) { spr("morador", this.bate > 24 ? 5 : 4, this.x - c.x + (this.bate ? 0 : Math.sin(this.t * .1) * 2), this.y - c.y + 2, this.dir < 0); }
}
class BolaV { // a bola do campinho: derruba um e volta para o pé do dono
  constructor(x, y, vx, vy, dono) { Object.assign(this, { x, y, vx, vy, dono, t: 0, g: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vy += .16; this.x += this.vx; this.y += this.vy; this.g += this.vx * .1; const p = this.vy > 0 ? J.mapa.piso(this.x, this.y - this.vy - 1, this.y + 1, true, true) : null; if (p != null) { this.y = p; this.vy = -Math.abs(this.vy) * .62; this.vx *= .93; } if (!this.foi) for (const e of J.ents) { if (!e.inimigo || !e.levar || e.fora || e.chefe || Math.abs(e.x - this.x) > 12 + e.mw || this.y < e.y - e.alt - 8 || this.y - 8 > e.y) continue; this.foi = 1; e.levar("chute", 3, Math.sign(this.vx)); this.vx *= -.5; this.vy = -3; Som.fx("bola"); break; } if (this.t > 110 || Math.abs(this.vx) < .3) { this.morto = true; this.dono.bola = 1; this.dono.t = 0; } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y - 4); k.fillStyle = "#1c1c24"; k.fillRect(x - 4, y - 3, 9, 7); k.fillRect(x - 3, y - 4, 7, 9); k.fillStyle = "#f4f4ec"; k.fillRect(x - 3, y - 3, 7, 7); k.fillStyle = "#30303c"; const a = Math.floor(this.g) & 1; k.fillRect(x - (a ? 2 : 0), y - (a ? 0 : 2), 2, 2); k.fillRect(x + (a ? 1 : -2), y + (a ? -2 : 1), 2, 2); }
}
class MeninoV { // menino do campinho: chuta a bola em quem ameaça
  constructor(x, y) { Object.assign(this, { x, y, t: 0, bola: 1, dir: 1, ch: 0 }); }
  passo() { this.t++; if (this.ch > 0) this.ch--; if (!this.bola || this.t < 70) return; const e = J.ents.filter(e => e.inimigo && e.levar && !e.fora && !e.chefe && Math.abs(e.x - this.x) < 200 && Math.abs(e.y - this.y) < 40).sort((a, b) => Math.abs(a.x - this.x) - Math.abs(b.x - this.x))[0]; if (!e || Math.abs(J.jog.x - this.x) > 230) return; this.dir = Math.sign(e.x - this.x) || 1; this.bola = 0; this.ch = 26; J.novo(new BolaV(this.x + this.dir * 14, this.y - 8, this.dir * 4.4, -1.9, this)); Som.fx("bola"); if (!MeninoV.disse) { MeninoV.disse = 1; J.aviso(P("QUE CHUTE! O CAMPINHO ESTÁ DO SEU LADO.", "WHAT A KICK! THE HOME TEAM HAS YOUR BACK.")); } }
  desenhar(c) { spr("morador", this.ch > 0 || !this.bola && this.ch > 0 ? 9 : 8, this.x - c.x, this.y - c.y + 2, this.dir < 0); }
}

// ------------------------------------------------------------------ bichos da vila
class GalinhaV { // cisca, passeia e sai voando baixinho quando alguém chega
  constructor(x, y) { Object.assign(this, { x, y, x0: x, t: x * 7 % 200 | 0, dir: x % 2 > 1 ? 1 : -1, vy: 0, foge: 0 }); }
  passo() { this.t++; const j = J.jog, a = Math.abs(j.x - this.x), m = J.mapa; if (this.foge > 0) { this.foge--; this.vy += .12; this.y += this.vy; const nx = this.x + this.dir * 1.9, p = m.piso(nx, this.y - 10, this.y + 12, true, true); if (m.piso(nx, this.y - 20, this.y + 60, true, true) != null) this.x = nx; else this.dir *= -1; if (p != null && this.vy > 0) { this.y = p; this.vy = this.foge > 14 ? -1.7 : 0; } if (this.t % 7 === 0) J.fx(0, this.x, this.y - 8, { cor: escolha(PENAS_V), tam: 2, vx: sorte(-1, 1), vy: -.6, g: .03, vida: 40 }); if (this.foge === 0) { const q = m.piso(this.x, this.y - 16, this.y + 50, true, true); if (q != null) this.y = q; this.x0 = this.x; } return; } if (a < 26 && Math.abs(j.y - this.y) < 40) { this.foge = 58; this.vy = -2.2; this.dir = Math.sign(this.x - j.x) || 1; Som.fx("galinha", .3); return; } if (this.t % 200 > 130) { this.x += this.dir * .35; if (Math.abs(this.x - this.x0) > 26) this.dir = Math.sign(this.x0 - this.x) || 1; } }
  desenhar(c) { spr("faunav", this.foge > 0 ? 5 : this.t % 200 > 130 ? (this.t >> 3 & 1 ? 5 : 4) : this.t % 50 < 24 ? 4 : 5, this.x - c.x, this.y - c.y + 1, this.dir < 0); }
}
class CaoV { // cachorro caramelo: anda junto e late para quem aparecer na frente
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, t: 0, est: "senta", dir: -1, an: 0, late: 0, vy: 0, largo: true, sempre: true }); }
  passo() {
    this.t++; const j = J.jog, m = J.mapa; if (this.late > 0) this.late--; if (this.est === "senta") { if (Math.abs(j.x - this.x) < 60) { this.est = "junto"; Som.fx("cao"); J.aviso(P("O CARAMELO VEM JUNTO! ELE LATE E ASSUSTA OS BICHOS.", "THE CARAMEL DOG TAGS ALONG! HIS BARK SCARES THEM.")); } return; }
    const al = lim(j.x + j.dir * 44, this.x0, this.x1), d = al - this.x; if (this.late > 34) return; if (Math.abs(d) > 14) { this.dir = Math.sign(d); const v = Math.min(3, Math.abs(d) * .05 + .8); this.x += this.dir * v; this.an += v * .09; this.anda = 1; } else { this.anda = 0; this.dir = j.dir; } const p = m.piso(this.x, this.y - 26, this.y + 30, false, true); if (p != null) this.y = p;
    if (this.late <= 0) for (const e of J.ents) { if (!e.inimigo || !e.levar || e.fora || e.chefe || e.latiu > J.t || Math.abs(e.x - this.x) > 84 || Math.abs(e.y - this.y) > 40) continue; e.latiu = J.t + 420; e.tonto = Math.max(e.tonto, 66); this.dir = Math.sign(e.x - this.x) || 1; this.late = 60; Som.fx("cao"); break; }
  }
  desenhar(c) { const q = this.est === "senta" ? 0 : this.late > 34 ? 1 : this.anda ? 2 + (Math.floor(this.an * 2) & 1) : 0; spr("faunav", q, this.x - c.x, this.y - c.y + 1 - (this.late > 34 && this.t & 4 ? 2 : 0), this.dir < 0); if (this.late > 40 && !V.tinta) txt(P("AU!", "WOOF!"), this.x - c.x + this.dir * 24, this.y - c.y - 34, "ouro", 1, "c"); }
}
class AraraV { // duas araras cruzando o céu de vez em quando
  constructor(x, y) { Object.assign(this, { x, y, t: x % 300 | 0, on: 0, longe: true, largo: true }); }
  passo() { this.t++; const c = J.cam; if (!this.on) { if (this.t > 420 && Math.abs(J.jog.x - this.x) < 260) { this.on = 1; this.t = 0; this.X = c.x - 40; this.Y = c.y + sorte(26, 60); Som.fx("arara", 2); } return; } this.X += 1.9; if (this.X > c.x + V.W + 80) { this.on = 0; this.t = 0; } }
  desenhar(c) { if (this.on) for (const [a, b, f] of [[0, 0, 0], [-34, 13, 7]]) spr("faunav", (this.t + f) % 18 < 9 ? 8 : 9, this.X + a - c.x, this.Y + b - c.y + Math.sin((this.t + f) * .07) * 4); }
}
class MicoV { // macaco roubando banana: chegou perto, larga o lanche e pula fora
  constructor(x, y) { Object.assign(this, { x, y, t: 0, vx: 0, vy: 0, largo: true }); }
  passo() { this.t++; const j = J.jog; if (!this.foi) { if (Math.abs(j.x - this.x) < 74 && Math.abs(j.y - this.y) < 110) { this.foi = 1; this.t = 0; this.vx = 2.4 * (Math.sign(this.x - j.x) || 1); this.vy = -3.4; Som.fx("macaco", 1); J.novo(new Item(this.x, this.y - 10, 17, { cai: 1 })); } return; } this.vy += .12; this.x += this.vx; this.y += this.vy; if (this.t > 120) this.morto = true; }
  desenhar(c) { spr("faunav", this.foi ? 11 : 10, this.x - c.x, this.y - c.y + 1, this.foi ? this.vx < 0 : false); }
}
class Ubira extends Bicho { // Ubirajara: abre a juba e as fitas do ombro, dança e só então vem correndo
  constructor(x, y, o) { super(x, y, 8, 27, 1.7); this.raioR = ((o && o.raio) || 5) * T; if (o && o.dir) this.dir = o.dir; this.come = o && o.come; this.esp = 0; }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = DIFI[J.dif].vel, e = this.est; if (this.esp > 0) this.esp--;
    if (e === "mostra") { this.vx = 0; this.encara(dx); this.grav(); if (this.t === 2) Som.fx("ubira", .4); if (this.t > 46 / v) { espera_(this, "corre"); this.dir = Math.sign(dx) || 1; this.deu = 0; } return; }
    if (e === "corre") { this.vx = this.dir * 2.9 * v; if (this.chao && (this.parede || this.beira(this.dir))) { this.vx = 0; espera_(this, "volta"); } if (!this.deu && this.chao && a < 34 && Math.sign(dx) === this.dir) { this.vy = -2.9; this.deu = 1; } this.grav(); this.an += .16; if (this.toca(9, 30) && j.ferir(7, this.x, true)) espera_(this, "volta"); if (this.t > 64) espera_(this, "volta"); return; }
    if (e === "volta") { this.vx = aprox(this.vx, 0, .18); this.grav(); if (this.t > 46 / v) { espera_(this, "ronda"); this.esp = 56; } return; }
    if (this.isca(200)) return; if (this.esp <= 0 && this.ve(this.come ? 96 : 130, 50)) { this.come = 0; espera_(this, "mostra"); return; } if (this.come && this.t % 260 < 170) { this.vx = 0; this.grav(); return; } this.ronda(.75);
  }
  desenhar(c) { let q; const e = this.est; if (this.dorme > 0) q = 9; else if (this.tonto > 0) q = 8; else if (e === "mostra") q = this.t < 14 ? 5 : this.t >> 3 & 1 ? 10 : 5; else if (!this.chao) q = e === "corre" ? (this.vy < 0 ? 6 : 11) : 6; else if (e === "volta") q = 4; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 2) & 3; else q = this.come || this.comendo ? 7 : 4; this.ponto("ubira", q, c); }
}

// ------------------------------------------------------------------ o Amazonsauro: suba na cabeça dele e ele leva até a caixa d'água
const PESCO_A = [ // a linha do meio do pescoço em quatro posturas: [à frente do corpo, altura]
  [[50, 76], [75, 73], [100, 62], [121, 44], [138, 25]], [[50, 77], [75, 79], [100, 86], [122, 97], [142, 105]], [[50, 78], [75, 100], [95, 130], [105, 158], [122, 180]], [[50, 78], [76, 102], [91, 135], [94, 165], [107, 189]]
], CABA = [-.95, 0, 0, 0];
const curvaA = (P4, u) => { const s = Math.min(3.999, u * 4), i = Math.floor(s), f = s - i, g = k => P4[lim(k, 0, 4)], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)], r = k => .5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f * f * f); return [r(0), r(1)]; };
const poseA = k => { const i = Math.min(2, Math.floor(k)), f = k - i; return PESCO_A[i].map((p, n) => [p[0] + (PESCO_A[i + 1][n][0] - p[0]) * f, p[1] + (PESCO_A[i + 1][n][1] - p[1]) * f]); };
function caudaAm(im, q, x, y, ate) { // o corpo parado e a cauda comprida balançando devagar, cada vez mais para a ponta; ate = até onde desenha para a frente
  const f = window.ARTE.spr.amazo[q], k = V.c, Q = 62, n = f[4] - Q; k.drawImage(im, f[0] + n, f[1], ate == null ? f[2] - n : ate + Q, f[3], x - Q, y - f[5], ate == null ? f[2] - n : ate + Q, f[3]);
  for (let i = 0; i < n; i += 3) { const w = Math.min(3, n - i), u = 1 - i / n, o = Math.round(Math.sin(J.t * .03 - u * 2.4) * 8 * u * u); k.drawImage(im, f[0] + i, f[1], w, f[3], x - f[4] + i, y - f[5] + o, w, f[3]); }
}
class Amazo {
  constructor(x, y) { Object.assign(this, { cx: x, y0: y, x, y, L: lomboDe("amazo"), k: 0, est: "come", t: 0, livre: 0, plataforma: true, largo: true, sempre: true, longe: false, dx: 0, dy: 0, pa: 60, pw: 46 }); this.pos(); }
  pos() { if (this.est === "come" || this.est === "leva") { this.x = this.cx + 106; this.pw = 46; this.y = this.y0; this.pa = perfil(this.L, J.jog ? J.jog.x - this.cx : 100); } else { const P4 = poseA(this.k), [a, b] = P4[4]; this.x = this.cx + a + 9; this.pw = 17; this.pa = 0; this.y = this.y0 - b - (this.k < 1 ? this.k * 4 : this.k < 2 ? 4 : 4 + (this.k - 2) * 3); } }
  passo() {
    this.t++; const j = J.jog, e = this.est, em = j.plat === this, ox = this.x, oy = this.y - this.pa;
    if (e === "come") { if (this.t % 130 === 60 && Math.abs(j.x - this.cx) < 260) Som.fx("comer", .3); if (em && j.chao) { espera_(this, "leva"); J.pontos++; } }
    else if (e === "leva") { const X = this.cx + 145, d = X - j.x; if (!em) { if (this.t > 24) espera_(this, "come"); } else { j.x += lim(d, -1.7, 1.7); if (Math.abs(d) < 3 && this.t > 14) { espera_(this, "sobe"); Som.fx("amazo"); if (!this.disse) { this.disse = 1; J.aviso(P("SEGURE FIRME! VAI SUBIR!", "HOLD ON! GOING UP!")); } } } }
    else if (e === "sobe") { this.v = Math.min(.021, (this.v || 0) + .0007); this.k = Math.min(3, this.k + this.v); if (this.k >= 3) { this.v = 0; espera_(this, "alto"); } if (!em && this.t > 20) { this.livre++; if (this.livre > 50) { this.v = 0; this.livre = 0; espera_(this, "desce"); } } else this.livre = 0; }
    else if (e === "alto") { this.livre = em ? 0 : this.livre + 1; if (this.t === 20) Som.fx("amazo", 2); if (this.livre > 80) { this.livre = 0; espera_(this, "desce"); } }
    else if (e === "desce") { this.k = Math.max(0, this.k - .02); if (em) espera_(this, "sobe"); else if (this.k <= 0) espera_(this, "come"); }
    this.pos(); const liso = /sobe|alto|desce/.test(e) && /sobe|alto|desce/.test(this.est); this.dx = liso ? this.x - ox : 0; this.dy = liso ? this.y - this.pa - oy : 0; if (e === "leva" && this.est === "sobe" && em) { j.x = this.x; j.y = this.y; }
  }
  desenhar(c) {
    const x = Math.round(this.cx - c.x), y = Math.round(this.y0 - c.y) + 2, e = this.est; if (x < -200 || x > V.W + 270) return; const im = V.tinta ? tinta("amazo", V.tinta) : IMT("amazo"); if (!im) return; if (this.k <= 0) { caudaAm(im, e === "come" && this.t % 130 < 74 ? 4 : 0, x, y); if (e === "come" && !V.tinta && J.jog.x < this.cx + 14 * T && (J.t >> 4) & 1) { txt(P("SUBA NA CABEÇA!", "CLIMB ON HIS HEAD!"), x + 140, y - 84, "ouro", 1, "c"); J.seta(x + 144, y - 68, true); } return; }
    if (this.k >= 3) return caudaAm(im, 3, x, y);
    const f = window.ARTE.spr.amazo[1], k = V.c, P4 = poseA(this.k), B = PESCO_A[1], N = 26, X0 = f[0] + f[4], Y0 = f[1] + f[5];
    for (let i = N - 1; i >= 0; i--) { const u = i / N, w = (i + 1) / N, [a0, b0] = curvaA(B, u), [a1, b1] = curvaA(B, w), [p0, q0] = curvaA(P4, u), [p1, q1] = curvaA(P4, w), g = Math.atan2(b1 - b0, a1 - a0) - Math.atan2(q1 - q0, p1 - p0), l = Math.hypot(p1 - p0, q1 - q0), s = a1 - a0; k.save(); k.translate(x + (p0 + p1) / 2, y - (q0 + q1) / 2); k.rotate(g); k.drawImage(im, X0 + a0, Y0 - (b0 + b1) / 2 - 15, s, 30, -l / 2 - 1, -15, l + 2, 30); k.restore(); }
    const [a, b] = P4[4], gi = Math.min(2, Math.floor(this.k)), G = CABA[gi] + (CABA[gi + 1] - CABA[gi]) * (this.k - gi); k.save(); k.translate(Math.round(x + a), Math.round(y - b)); k.rotate(-G); k.drawImage(im, X0 + 138, Y0 - 121, f[2] - f[4] - 138, 30, -4, -16, f[2] - f[4] - 138, 30); k.restore();
    caudaAm(im, 1, x, y, 53);
  }
}
class Tirolesa { // corda da caixa d'água até a praça: encostou, desceu
  constructor(x, y, o) { Object.assign(this, { x, y: y - 58, x1: o.x1 * T, y1: o.y1 * T - 57, s: 0, v: 0, on: 0, esp: 0, t: 0, mola: true, largo: true, sempre: true }); }
  em(f) { return [this.x + (this.x1 - this.x) * f, this.y + (this.y1 - this.y) * f + Math.sin(f * Math.PI) * 12]; }
  passo() {
    this.t++; const j = J.jog; if (this.esp > 0) this.esp--; if (!this.on) { if (this.esp <= 0 && Math.abs(j.x - this.x) < 13 && Math.abs(j.y - this.y - 58) < 22 && j.est === "livre") { this.on = 1; this.s = .02; this.v = 0; Som.fx("mola"); j.miraT = 0; } else return; }
    if (this.on === 1) { this.on = 2; j.est = "corda"; } if (j.est !== "corda") { this.on = 0; this.esp = 40; return; } this.v = Math.min(4.6, this.v + .075); this.s += this.v / (this.x1 - this.x); const [X, Y] = this.em(Math.min(1, this.s)); j.x = X; j.y = Y + 53; j.vx = j.vy = 0; j.dir = 1; j.agachado = false; j.alt = 42; if (this.t % 6 === 0) { Som.fx("corrente", .12); J.fx(14, X - 4, Y, { vida: 8, esc: .5 }); } if (this.s >= 1) { this.on = 0; this.esp = 60; j.est = "livre"; j.vx = 2.6; j.vy = -1.4; j.semCipo = 20; Som.fx("pulo"); }
  }
  desenhar(c) { const k = V.c; if (this.x1 - c.x < -20 || this.x - c.x > V.W + 20) return; k.fillStyle = "#2c1e14"; for (const [X, Y, h] of [[this.x - 6, this.y - 8, 66], [this.x1 + 8, this.y1 - 8, 65]]) { k.fillStyle = "#2c1e14"; k.fillRect(Math.round(X - c.x) - 3, Math.round(Y - c.y), 7, h); k.fillStyle = "#8a6a48"; k.fillRect(Math.round(X - c.x) - 2, Math.round(Y - c.y), 3, h); } const n = Math.ceil((this.x1 - this.x) / 3); for (let i = -2; i <= n + 2; i++) { const [X, Y] = this.em(lim(i / n, 0, 1)), a = Math.round(X - c.x), b = Math.round(Y - c.y); if (a < -4 || a > V.W + 4) continue; k.fillStyle = "#2c1e14"; k.fillRect(a, b - 1, 4, 3); k.fillStyle = i & 1 ? "#d8b888" : "#a88458"; k.fillRect(a, b - 1, 3, 1); } if (this.on) { const [X, Y] = this.em(Math.min(1, this.s)); k.fillStyle = "#1c1c24"; k.fillRect(Math.round(X - c.x) - 5, Math.round(Y - c.y) - 4, 11, 7); k.fillStyle = "#ceced8"; k.fillRect(Math.round(X - c.x) - 3, Math.round(Y - c.y) - 3, 7, 3); } else if (!V.tinta && J.jog.y < this.y + 90 && Math.abs(J.jog.x - this.x) < 160 && (J.t >> 4) & 1) { txt(P("TIROLESA!", "ZIP LINE!"), this.x - c.x, this.y - c.y - 24, "ouro", 1, "c"); } }
}

// ------------------------------------------------------------------ a fuga: o Purussauro arrebenta a passarela atrás da gente
function purusSobe(x, D, so, q, vira, funda) { // desenha a parte do bicho que passou do nível das tábuas
  const k = V.c; k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, Math.round(D + (funda || 4)))); k.clip(); spr("purusb", q, Math.round(x), Math.round(D + (funda || 4) + (1 - so) * 168), !!vira); k.restore();
}
class PurusC {
  constructor(x, y, o) { Object.assign(this, { x, y, fim: o.fim * T, fr: (o.frente || []).map(f => f * T), est: "espera", t: 0, bx: x, so: 0, vx: 1.4, ult: Math.floor(x / T) - 1, sempre: true, largo: true, corre: false, pausa: 0 }); }
  estoura(x, c1) { const j = J.jog, a = this.ult, b = Math.min(c1, (j.x >> 4) - 1); if (b >= a) { quebraT(a, b); this.ult = b + 1; } this.agua(x); }
  agua(x) { for (let i = 0; i < 5; i++) J.fx(13, x + sorte(-44, 44), this.y + 8); jorra(x, this.y - 4, 24, 4.4, RESPINGO, { tam: 2, vida: 50 }); jorra(x, this.y - 8, 12, 4.2, MADEIRA, { tam: 4, vida: 60 }); Som.fx("splash", .2); Som.fx("quebra", .2); J.trem(8); }
  morde(r) { const j = J.jog; if (this.so > .45 && Math.abs(j.x - this.bx) < (r || 38) + j.mw && j.y > this.y - 140 * this.so && j.ferir(11, this.bx - 6, true)) this.pausa = 50; }
  passo() {
    this.t++; const j = J.jog, e = this.est, v = Math.min(1.1, vel_()), t = this.t;
    if (e === "espera") { if (j.x > this.fim) { this.morto = true; return; } if (j.x > this.x + 76 && j.chao && j.est !== "morto") { espera_(this, "surge"); J.cena = true; J.acionar("sustov"); Som.fx("purus2"); } return; }
    if (e === "surge") { J.foco = { x: this.x + 66, y: this.y - 50 }; if (t < 62) { if (t % 8 === 0) { J.trem(3); Som.fx("caixa", .1); } return; } if (t === 62) { this.bx = this.x; this.estoura(this.x, Math.floor((this.x + 26) / T)); Som.fx("purus"); J.trem(14); Ctl.vibra(240); } this.so = lim((t - 61) / 9, 0, 1); if (t > 128) this.so = Math.max(0, 1 - (t - 128) / 14); if (t > 142) { J.cena = false; J.foco = null; espera_(this, "corre"); this.corre = true; J.perseg = this; j.dir = 1; Som.musica("fugavila"); J.aviso(P("CORRA PARA A DIREITA! A PASSARELA ESTÁ CAINDO!", "RUN RIGHT! THE WALKWAY IS COLLAPSING!")); } return; }
    if (e === "corre") {
      if (j.est === "morto") { this.so = Math.max(0, this.so - .1); return; } const gap = j.x - this.x, al = gap > 230 ? 2.9 : gap > 165 ? 2.1 : gap > 100 ? 1.75 : 1.4; this.vx = aprox(this.vx, al * v, .07); if (this.pausa > 0) { this.pausa--; this.vx = .5; } this.x += this.vx; if (gap > V.W * .64) this.x = j.x - V.W * .64;
      const c = t % 56; if (c === 28) { this.bx = this.x + 30; this.estoura(this.bx, Math.floor((this.bx + 24) / T)); Som.fx("purus2", .4); } this.so = c < 28 ? 0 : c < 35 ? (c - 27) / 8 : c < 44 ? 1 : Math.max(0, 1 - (c - 44) / 11); this.morde(); if (c < 28 && c % 9 === 0) J.trem(2);
      if (j.x > this.fim) { espera_(this, "fim"); this.corre = false; J.perseg = null; return; } if (this.fr.length && j.x > this.fr[0] - 10.5 * T) { this.alvo = this.fr.shift(); this.so = 0; espera_(this, "frente"); if (!this.disse) { this.disse = 1; J.aviso(P("AS TÁBUAS PULARAM ALI NA FRENTE! ESPERE ELE MORDER!", "THE PLANKS AHEAD ARE JUMPING! WAIT FOR THE BITE!")); } } return;
    }
    if (e === "frente") { const E = Math.round(56 / v); if (t < E) { if (t % 8 === 0) { J.trem(2.6); Som.fx("caixa", .1); } return; } if (t === E) { this.bx = this.alvo; const a = Math.floor(this.alvo / T); if (Math.abs(j.x - this.alvo) < 44) { j.ferir(9, this.alvo, true); j.x = this.alvo + (j.x < this.alvo ? -50 : 50); } quebraT(a - 1, a + 1); this.agua(this.alvo); Som.fx("purus", .3); } const u = t - E; this.so = u < 9 ? (u + 1) / 9 : u < 34 ? 1 : Math.max(0, 1 - (u - 34) / 12); this.morde(30); if (u > 50) { this.x = Math.max(this.x, Math.min(this.x + 60, j.x - 190)); espera_(this, "corre"); } if (j.x > this.fim) { espera_(this, "fim"); this.corre = false; J.perseg = null; } return; }
    if (e === "fim") { this.bx = this.fim - 62; if (t < 18) return; if (t === 18) { this.estoura(this.bx, Math.floor((this.fim - 26) / T)); Som.fx("purus"); } this.so = lim((t - 17) / 8, 0, 1); if (t === 34) { J.trem(14); Ctl.vibra(200); Som.fx("lataria"); Som.fx("estrondo"); Som.musica(FASES[J.id].musica); jorra(this.fim - 20, this.y - 20, 20, 3.4, MADEIRA, { tam: 4, vida: 60 }); J.aviso(P("AS TORAS DO PORTO SEGURARAM! ELE VOLTOU PARA O FUNDO...", "THE HARBOR LOGS HELD! HE SANK BACK UNDER...")); } if (t > 96) this.so = Math.max(0, 1 - (t - 96) / 26); if (t > 126) this.morto = true; }
  }
  desenhar(c) {
    const e = this.est, D = this.y - c.y, x = this.bx - c.x, t = this.t; if (e === "espera") return; if (e === "surge" && t < 62) return tremeT(this.x - 60 + t - c.x, D, 4, t, 7); if (e === "frente" && t < 60 && this.so <= 0) return tremeT(this.alvo - c.x, D, 3, t, 7 + t * .06);
    if (this.so > 0) { const sobe = e === "surge" ? 1 : e === "fim" ? t < 34 : this.so < 1 && t % 56 < 36; if (e === "fim" && t >= 34) purusSobe(x, D, .42 + this.so * .58, 5, false, 21); else purusSobe(x, D, this.so, sobe ? 2 : 3, false, 21); return; }
    if (e === "corre") { const k = V.c, B = this.ult * T - c.x; k.save(); k.beginPath(); k.rect(0, 0, Math.max(0, B - 2), V.H); k.clip(); spr("purusb", 0, Math.min(this.x, this.ult * T - 74) - c.x, D + 23 + Math.sin(t * .15) * 2); k.restore(); tremeT(this.x + 44 - c.x, D, 2, t, 4); }
  }
}
class CompyF { // Compsognato fugindo na frente: nem ele quer ficar
  constructor(x, y, o) { Object.assign(this, { x, y, id: "sustov", d: o.d || 0, t: 0, on: 0, vy: 0, v: o.v || 2.6, sempre: true }); }
  ligar() { this.on = 1; } passo() { if (!this.on) return; if (++this.t < 40 + this.d) return; this.x += this.v; corteV(this); if (this.t % 50 === 0) Som.fx("compy", .4); if (this.x > J.mapa.w * T - 60 * T) this.morto = true; }
  desenhar(c) { spr("compye", this.on && this.t > 40 + this.d ? (this.vy ? 6 : Math.floor(this.t * .3) & 3) : this.on ? 5 : 4, this.x - c.x, this.y - c.y, !this.on); }
}

// ------------------------------------------------------------------ Purussauro, o chefe
FERA.purus = { mw: 78, alt: 60, res: 1e9, v: 1.15, cor: 3.5, dano: 13, cab: [112, 34], corpo: 136, vida: [72, 104, 122], couro: .7, voz: "purus", voz2: "purus2", nome: P("PURUSSAURO", "PURUSSAURUS"), q: CHQ };
// em pé nas duas patas (pedido dele): mais alto, mais estreito, alcança a tábua alta. Quadros de purusp: 0-5 anda, 6 guarda, 7 ruge, 8 boca aberta, 9 garras no alto, 10 pancada, 11 bote, 12 levantando, 13 dor, 14 tonto, 15 na rede, 16 cauda, 17 bocejo
const PURUS_PE = { mw: 40, alt: 128, cab: [72, 132], corpo: 108, boca: [92, 90] }, PURUS_4 = { boca: [108, 62] };
class Tarrafa { // o pescador segura a corda: aperte para cima e a rede cai no meio do porto
  constructor(x, y, o) { Object.assign(this, { x, y, nx: o.nx * T, H: 8.4 * T, h: 8.4 * T, est: 0, t: 0, vy: 0, raio: 24, sempre: true, largo: true }); }
  get alvo() { const b = J.chefe; return b && b.vd > 0 && !b.escondido && !J.cena && ((b.fu <= 0 && !/entra|mergulha|sobe/.test(b.est)) || (b.est === "queixo" && b.so > .8)) && Math.abs(b.x - this.nx) < 104; }
  usar() { if (this.est || !J.trava) return false; this.est = 1; this.t = 0; this.vy = 0; Som.fx("corrente"); Som.fx("alavanca"); return true; }
  passo() {
    this.t++; const j = J.jog; if (this.est === 0) { if (J.trava && Math.abs(j.x - this.x) < 24 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 42 }; return; }
    if (this.est === 1) { this.vy += .34; this.h -= this.vy; if (this.h > 30) return; this.h = 0; this.est = 2; this.t = 0; Som.fx("rede"); J.trem(5); this.pegou = this.alvo; if (this.pegou) J.chefe.enrola(); else jorra(this.nx, this.y - 4, 10, 2, PALHA, { tam: 2, vida: 30 }); return; }
    if (this.est === 2) { if (this.t > (this.pegou ? 620 : 420)) { this.est = 3; this.t = 0; } return; } this.h = Math.min(this.H, this.t * 1.7); if (this.t % 20 === 0) Som.fx("corrente", .1); if (this.h >= this.H) { this.est = 0; J.aviso(P("A REDE ESTÁ ARMADA DE NOVO!", "THE NET IS READY AGAIN!")); }
  }
  desenhar(c) {
    const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), X = Math.round(this.nx - c.x), top = y - this.H - 40; k.fillStyle = "#2c1e14"; k.fillRect(x + 12, y - 74, 6, 76); k.fillStyle = "#8a6a48"; k.fillRect(x + 13, y - 74, 2, 76); const n = Math.abs(X - x - 14); for (let i = 0; i <= n; i += 3) { const f = i / n; k.fillStyle = i & 4 ? "#d8b888" : "#8a6a48"; k.fillRect(Math.round(x + 14 + (X - x - 14) * f), Math.round(y - 70 + (top - y + 70) * f + Math.sin(f * Math.PI) * 6), 3, 1); }
    if (this.est !== 2) { const Y = Math.round(y - this.h), b = Y - 66; for (let q = Math.round(top); q < b; q += 3) { k.fillStyle = "#b08c50"; k.fillRect(X, q, 2, 2); } spr("obj_vila2", 4, X, Y + (this.est === 0 ? Math.round(Math.sin(this.t * .03) * 1) : 0)); } else if (!this.pegou) malhaV(X, y, 56, 12, Math.max(0, 1 - this.t / 420));
    spr("morador", this.est === 1 || (this.est === 2 && this.t < 24) || this.est === 3 ? 1 : (this.est === 2 && this.pegou && this.t < 170) || J.solto ? 2 : 0, x + (this.est === 3 ? (this.t >> 3 & 1) : 0), y + 2); if (this.est === 0 && J.trava && this.alvo && !V.tinta && (J.t >> 3) & 1) { txt(P("PUXE A CORDA!", "PULL THE ROPE!"), x, y - 92, "ouro", 1, "c"); J.seta(x, y - 76, true); }
  }
}
const MALHA_V = {};
function malhaV(x, y, r, h, f) { // rede de corda em losangos, com boias na beirada (desenhada uma vez e guardada)
  if (f <= 0) return; const n = r + "x" + h; let m = MALHA_V[n]; if (!m) { const [c, k] = novaTela(r * 2 + 6, h + 8), topo = i => Math.round(h * Math.sqrt(Math.max(0, 1 - i * i / (r * r)))), P2 = (i, q, cor, l) => { k.fillStyle = cor; k.fillRect(r + 3 + i, h + 4 - q, l || 2, l || 2); }; for (const [dx, dy, cor] of [[1, -1, "#241810"], [0, 0, "#dcc490"]]) for (let i = -r; i <= r; i++) for (let q = 0, a = topo(i); q <= a; q++) if (((i + q) % 17 + 17) % 17 === 0 || ((i - q) % 17 + 17) % 17 === 0 || q === a) P2(i + dx, q + dy, cor, 1); for (let i = -r + 6; i < r; i += 16) { const q = topo(i); P2(i - 2, q + 3, "#3c1c0c", 7); P2(i - 1, q + 2, "#e8843c", 5); P2(i - 1, q + 2, "#ffc474", 2); } m = MALHA_V[n] = c; }
  const k = V.c; if (f < 1) k.globalAlpha = Math.min(1, f * 2); k.drawImage(m, Math.round(x) - r - 3, Math.round(y) - h - 4); k.globalAlpha = 1;
}

class Purus extends Chefao {
  constructor(x, y) { super(x, y, "purus", { caiu: P("O PURUSSAURO BOCEJOU E DORMIU! TEM UM BARCO CHEGANDO NO PORTO.", "PURUSSAURUS YAWNED AND FELL ASLEEP! A BOAT IS COMING TO THE PIER.") }); Object.assign(this, { largo: true, y0: y, fu: 1, so: 0, mira: null, vez: 0, calma: 62, lascas: MADEIRA, nado: 0, pe: 0, avisoCorre: P("ELE BAIXOU NAS QUATRO PATAS! SUBA NA TÁBUA!", "HE DROPPED TO ALL FOURS! CLIMB THE PLANK!") }); this.f4 = Object.assign({}, this.f, PURUS_4); this.f2 = Object.assign({}, this.f, PURUS_PE); this.f = this.f4; }
  postura() { // pe: 0 nas quatro patas, 1 em pé. Anda, morde, bate e sopra em pé; corre, gira e mergulha nas quatro
    const e = this.est; if (this.vd <= 0) { if (this.peF == null) this.peF = this.pe > .5 ? 1 : 0; if (this.t === 70) { J.trem(12); Som.fx("estrondo"); for (let i = -3; i < 4; i++) J.fx(14, this.x + i * 34, this.y - 3); } if (this.t >= 70) this.pe = 0; }
    else { const alvo = this.fu > 0 || this.afu ? 0 : e === "tonta" ? (this.pe > .5 ? 1 : 0) : e === "ergue" ? (this.t > 18 ? 1 : 0) : /^(anda|morde|garra|boca|cauda|volta|ruge)$/.test(e) ? 1 : 0; this.pe = this.fu > 0 ? 0 : aprox(this.pe, alvo, e === "mergulha" ? 1 / 15 : 1 / 24); }
    const f = this.pe > .5 ? this.f2 : this.f4; if (f !== this.f) { this.f = f; this.mw = f.mw; this.alt = f.alt; }
  }
  toca(mx, topo) { return super.toca(mx, this.pe > .5 ? topo : Math.min(topo, 42)); } // em cima da tábua alta ele passa por baixo
  acorda() { this.escondido = false; this.x = J.trava[1] - 120; this.dir = -1; this.fu = 1; this.so = 0; espera_(this, "entra"); Som.fx("bolha"); }
  partes() { if (this.fu > 0) return this.so > .5 ? [[this.x + this.dir * 14, this.y0, 54, this.est === "bote" ? 150 : 76]] : []; const [cx, cy] = this.f.cab; if (this.pe > .5) { const b = this.est === "boca" ? [78, 40, 36, 84] : /morde|garra/.test(this.est) ? [76, 0, 40, 104] : [58, 104, 30, 44]; return [[this.x, this.y, this.mw + 6, this.alt], [this.x + this.dir * b[0], this.y - b[1], b[2], b[3]], [this.x - this.dir * 76, this.y, 36, 40]]; } return [[this.x, this.y, this.mw + 8, this.alt], [this.x + this.dir * cx, this.y, 30, this.est === "boca" ? 92 : 58], [this.x - this.dir * 108, this.y, 40, 40]]; }
  levar(t, f, d) {
    if (this.fu > 0) { if (!/bote|queixo/.test(this.est) || this.so < .5) return false; const e = this.est; if (/flash|rede/.test(t)) { t = "choque"; f = 2; } if (e === "queixo") this.est = "volta"; if (this.redeT > 0) f *= 1.15; const ok = super.levar(t, f, d); if (this.est === "volta") this.est = e; return ok; }
    if (this.est === "boca" && this.t > 16) { if (Math.sign(J.jog.x - this.x) === this.dir) { f *= 1.7; J.fx(4, this.x + this.dir * this.f.boca[0], this.y - this.f.boca[1], { vida: 5, esc: .5 }); } if (/flash|rede/.test(t)) return super.levar(t, f, d); } return super.levar(t, f, d);
  }
  enrola() { Som.fx("purus2"); this.redeT = 200; if (this.fu > 0) { this.t = 10; this.presa = 90; } else { espera_(this, "tonta"); this.t = -50; } J.aviso(P("A REDE PEGOU! ATIRE AGORA!", "THE NET GOT HIM! SHOOT NOW!")); J.pontos++; }
  agua(n, x) { x = x == null ? this.x : x; for (let i = 0; i < n; i++) J.fx(13, x + sorte(-60, 60), this.y0 - 6); jorra(x, this.y0 - 8, n * 5, 4, RESPINGO, { tam: 2, vida: 46 }); jorra(x, this.y0 - 8, n * 2, 3.6, MADEIRA, { tam: 4, vida: 50 }); Som.fx("splash"); Som.fx("quebra", .3); }
  passo() { this.olho = .8 + Math.min(0, J.jog.y - this.y0) * .85 / V.H; if (this.vd <= 0 && !this.limpou) { this.limpou = 1; for (const e of J.ents) if (e instanceof CaixaV || e instanceof CocoV || e instanceof Abalo) e.morto = true; } if (this.vd <= 0 && (this.fu > 0 || this.afu)) { this.fu = this.so = this.afu = 0; this.mira = null; if (J.trava) this.x = lim(this.x, J.trava[0] + 150, J.trava[1] - 160); this.y = this.y0; this.agua(4); J.trem(10); } if (this.vd > 0) { muniCai(this); if (this.fu > 0) { this.y = this.y0; this.vy = 0; this.chao = true; } } super.passo(); this.postura(); }
  aoRugir() { const [a, b] = J.trava || [this.x - 200, this.x + 200], m = (a + b) / 2, x = J.jog.x < m ? m + 60 : m - 60; J.novo(new Item(x, J.cam.y + 16, 7, { cai: 1 })); J.novo(new Item(m, J.cam.y + 8, this.furia > 1 ? 1 : 0, { cai: 1 })); if (this.furia === 2) J.aviso(P("QUANDO ELE GIRAR, SUBA NA TÁBUA!", "WHEN HE STARTS TO ROLL, CLIMB THE PLANK!")); }
  escolhe() { return this.furia < 2 ? ["mergulha", "garra", "boca", "cisca", "garra"][this.seq % 5] : ["mergulha", "garra", "rola", "boca", "garra", "cisca"][this.seq % 6]; }
  e_anda(dx, a, v, j) { if (this.pe < 1) { this.vx = 0; this.grav(); this.t = Math.min(this.t, 8); if (this.pe < .2) this.encara(dx); return; } super.e_anda(dx, a, v, j); } // espera ficar de pé para andar
  e_ergue(dx, a, v, j) { // sai do buraco, levanta nas duas patas e ruge
    const t = this.t; this.vx = 0; this.grav(); if (J.cena) J.foco = { x: this.x - 30, y: this.y0 - 66 }; else if (t < 18) this.encara(dx); if (t === 20) Som.fx("purus2"); if (t > 18 && t < 44 && t % 6 === 0) J.trem(3);
    if (t === 46) { Som.fx("purus"); J.trem(12); Ctl.vibra(220); if (!this.disseP) { this.disseP = 1; J.aviso(P("ELE FICOU EM PÉ NAS DUAS PATAS!", "HE STOOD UP ON TWO LEGS!")); } } if (t > (J.cena ? 116 : 84)) { if (J.cena) { J.cena = false; J.foco = null; } espera_(this, "anda"); }
  }
  e_morde(dx, a, v, j) { // abre a boca e desce para morder; se a pessoa está na tábua alta, estica o corpo e morde lá em cima
    const t = this.t, f = (j.x - this.x) * this.dir; this.vx = t > 22 && t < 32 ? this.dir * 1.4 : 0; this.grav(); if (t === 4) Som.fx("purus2"); if (t === 18) this.alta = j.y < this.y - 36; if (t < 18) this.alta = false;
    if (t === 27) { Som.fx("morde"); J.trem(this.alta ? 3 : 7); if (!this.alta) for (let i = 0; i < 4; i++) J.fx(14, this.x + this.dir * (50 + i * 18), this.y - 3); if (this.alta ? f > 0 && f < 152 && j.y > this.y - 106 && j.y - j.alt < this.y - 70 : f > -6 && f < 116 && j.y > this.y - 60) j.ferir(this.f.dano, this.x, true); } if (t > 50) espera_(this, "volta");
  }
  e_garra(dx, a, v, j) { // levanta as garras e desaba em cima das tábuas: a onda corre para os dois lados
    const t = this.t, E = Math.round(48 / v), f = (j.x - this.x) * this.dir, X = this.x + this.dir * 88; this.vx = 0; this.grav(); if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("purus2"); if (!this.disseG) { this.disseG = 1; J.aviso(P("QUANDO ELE BATER NAS TÁBUAS, PULE A ONDA!", "WHEN HE SMASHES THE PLANKS, JUMP THE WAVE!")); } } if (t < E) { if (t % 8 === 0) J.trem(1.6); return; }
    if (t === E) { J.trem(13); Ctl.vibra(160); Som.fx("estrondo"); Som.fx("quebra"); if (f > -6 && f < 118 && j.y > this.y - 92) j.ferir(13, this.x, true); jorra(X, this.y - 6, 18, 3.6, MADEIRA, { tam: 3, vida: 50 }); for (const d of [-1, 1]) J.novo(new Abalo(X + d * 16, this.y, d, { dano: 9, v: 2.5 * v, vida: 120 })); if (this.furia + (J.dif > 1) > 0) J.novo(new CaixaV(X, this.y - 34, lim((j.x - X) / 66, -2.8, 2.8), -5.4, 8)); }
    if (t < E + 36) return; if (this.furia > 0 && !this.dobra) { this.dobra = 1; this.dir = Math.sign(dx) || this.dir; this.t = Math.round(E * .3); return; } this.dobra = 0; espera_(this, "volta");
  }
  e_entra() { // as lâmpadas balançam, as tábuas pulam em fila e ele sai com as patas em cima do porto
    const t = this.t, X = J.trava[1] - 250; J.cena = true; this.vx = 0; if (t < 110) { this.x = Math.max(X, this.x - 1.6); J.foco = { x: this.x - 30, y: this.y0 - 60 }; if (t % 9 === 0) { J.trem(2.5); Som.fx("caixa", .1); } if (t === 24) J.aviso(P("AS TÁBUAS ESTÃO PULANDO SOZINHAS...", "THE PLANKS ARE JUMPING ON THEIR OWN...")); return; }
    if (t === 110) { this.agua(8); Som.fx("estrondo"); J.trem(13); } this.so = lim((t - 109) / 10, 0, 1); if (t === 124) { Som.fx("purus"); J.trem(13); Ctl.vibra(240); } if (t > 176) { this.fu = this.so = 0; this.x += 30; this.agua(4); J.trem(13); Som.fx("estrondo"); espera_(this, "ergue"); } // sobe no porto e fica em pé
  }
  e_nada(dx, a, v, j) {
    const t = this.t, [A, B] = J.trava || [this.x - 300, this.x + 300]; this.vx = 0; if (this.mira == null) { this.dir = Math.sign(dx) || this.dir; this.x += Math.sign(dx) * Math.min(a, (2.4 + this.furia * .3) * v); if (t % 12 === 0) J.trem(1.6); if ((a < 12 && t > 46) || t > 150) { this.mira = lim(j.x + j.vx * 5, A + 60, B - 60); this.t = 0; Som.fx("purus2"); } return; }
    const E = Math.round((this.dupla ? 32 : 48) / v); this.x += lim(this.mira - this.x, -6, 6); if (t < E) { if (t % 7 === 0) { J.trem(2.4); Som.fx("caixa", .1); J.fx(14, this.mira + sorte(-30, 30), this.y0 - 4); } return; } this.x = this.mira; this.dir = Math.sign(j.x - this.x) || this.dir; this.furou = 0; this.agua(6); Som.fx("purus", .5); J.trem(11); Ctl.vibra(160); espera_(this, "bote");
  }
  e_bote(dx, a, v, j) { // a mordida que sai do chão
    const t = this.t; this.vx = 0; this.so = t < 8 ? t / 8 : 1; if (t < 17 && !this.furou && a < 42 + j.mw && j.y > this.y0 - 146 * this.so) this.furou = j.ferir(13, this.x, true); if (t === 9) Som.fx("morde"); if (t === 3 && this.furia + J.dif > 1) for (const d of [-1, 1]) J.novo(new CaixaV(this.x + d * 40, this.y0 - 30, d * (1 + Math.min(1.6, a / 110)) * .9, -4.6, 8)); if (t < 34) return; this.vez++;
    if (this.furia + (J.dif > 1) > 0 && this.vez % 3 !== 2 && (this.dupla || 0) < (J.dif > 1 && this.furia > 1 ? 2 : 1)) { this.so = lim(1 - (t - 34) / 10, 0, 1); if (t > 44) { this.dupla = (this.dupla || 0) + 1; this.mira = null; this.so = 0; espera_(this, "nada"); this.t = 30; } return; } this.dupla = 0; espera_(this, "queixo"); this.presa = 0;
  }
  e_queixo(dx, a, v, j) { // cansado, com o queixo em cima das tábuas: é a hora
    const t = this.t, F = [116, 98, 86][this.furia] + (this.presa || 0); this.vx = 0; if (t === 2) { J.trem(6); Som.fx("caixa"); } if (t === 14 && !this.disse) { this.disse = 1; J.aviso(P("ELE CANSOU! ATIRE AGORA!", "HE IS TIRED! SHOOT NOW!")); } if (t < F) { this.so = 1; return; } this.so = lim(1 - (t - F) / 24, 0, 1); if (t > F + 24) { this.so = 0; this.mira = null; this.redeT = 0; espera_(this, ++this.nado > 1 ? "sobe" : "nada"); if (this.est === "sobe") this.nado = 0; }
  }
  e_sobe(dx, a, v, j) { // sobe inteiro no porto
    const t = this.t, [A, B] = J.trava, m = (A + B) / 2, E = Math.round(40 / v); this.vx = 0; if (this.mira == null) { this.mira = lim(j.x < m ? j.x + 210 : j.x - 210, A + 160, B - 160); Som.fx("purus2"); } this.x += lim(this.mira - this.x, -5, 5); this.dir = Math.sign(j.x - this.x) || this.dir; if (t < E) { if (t % 8 === 0) J.trem(2.4); return; } if (t === E) { this.x = this.mira; this.agua(8); J.trem(12); Som.fx("purus"); if (a < 54 && j.y > this.y0 - 90) j.ferir(11, this.x, true); } this.so = lim((t - E) / 10, 0, 1); if (t < E + 40) return;
    this.fu = 0; this.so = 0; this.mira = null; this.x = lim(this.x - this.dir * 30, A + 140, B - 140); this.agua(3); J.trem(13); Som.fx("estrondo"); for (const d of [-1, 1]) J.novo(new Abalo(this.x + d * 90, this.y0, d, { dano: 8, v: 2.4 * v })); espera_(this, "ergue");
  }
  e_ruge(dx, a, v, j) { const t = this.t; if (this.fu > 0) { this.so = lim(1 - (t - 48) / 16, 0, 1); if (t % 7 === 0 && t < 44) J.trem(4); if (t > 66) { this.so = 0; this.mira = null; this.nado = 0; this.redeT = 0; espera_(this, "sobe"); } return; } this.vx = 0; this.grav(); if (t > 16 && t < 60 && t % 7 === 0) J.trem(3); if (t > 78) espera_(this, "anda"); }
  e_mergulha() { const t = this.t; this.vx = 0; if (t === 2) Som.fx("purus2"); if (t === 26 && !this.disseM) { this.disseM = 1; J.aviso(P("SAIA DE CIMA DAS TÁBUAS QUE TREMEM!", "GET OFF THE SHAKING PLANKS!")); } if (t < 22) { this.grav(); return; } if (t === 22) this.agua(7); this.afu = lim((t - 22) / 24, 0, 1); if (t % 5 === 0) J.fx(13, this.x + sorte(-90, 90), this.y0 - 4); if (t < 50) return; this.afu = 0; this.fu = 1; this.so = 0; this.mira = null; this.nado = 0; espera_(this, "nada"); }
  e_cauda(dx, a, v, j) { // a cauda levanta e joga caixote em quem ficou atrás
    const d = -this.dir; this.vx = 0; this.grav(); if (this.t === 2) Som.fx("purus2", .4); if (this.t === 30) { Som.fx("lanca"); Som.fx("quebra"); J.trem(6); J.fx(14, this.x + d * 120, this.y - 6); for (let i = 0; i < 1 + (this.furia > 0); i++) J.novo(new CaixaV(this.x + d * 104, this.y - 34, d * (1.5 + i * 1.3), -4.4 + i * .5, 8)); } if (this.t > 29 && this.t < 38 && (j.x - this.x) * d > 40 && a < (this.pe > .5 ? 128 : 168) && j.y > this.y - 38) j.ferir(11, this.x, true); if (this.t > 62) { this.dir = d; espera_(this, "anda"); }
  }
  e_boca(dx, a, v, j) { // boca escancarada: o bafo empurra e derruba coco, mas é o ponto fraco
    const t = this.t; this.vx = 0; this.grav(); if (t === 1) this.dir = Math.sign(dx) || this.dir; if (t === 16) { Som.fx("purus"); J.trem(8); if (!this.disse3) { this.disse3 = 1; J.aviso(P("BOCA ABERTA! ACERTE LÁ DENTRO!", "MOUTH WIDE OPEN! AIM INSIDE!")); } } if (t > 16 && t < 92) { if ((j.x - this.x) * this.dir > 0 && a < 270 && j.est !== "morto" && !J.mapa.cheio(j.x + this.dir * 9, j.y - 12)) j.x = lim(j.x + this.dir * .75, J.trava[0] + 12, J.trava[1] - 12); if (t % 6 === 0) J.fx(12, this.x + this.dir * (this.f.boca[0] + 16 + (t % 24) * 3), this.y - this.f.boca[1] + 10 + sorte(-12, 12), { vx: this.dir * 3, vida: 20, esc: .5 }); if (t % 30 === 28 && t / 30 < 2 + (this.furia > 1)) J.novo(new CocoV(lim(j.x + sorte(-20, 20), J.trava[0] + 20, J.trava[1] - 20), J.cam.y - 6, 0, .5)); } if (t > 112) espera_(this, "volta");
  }
  e_rola(dx, a, v, j) { // o giro da morte: atravessa o porto rolando
    const t = this.t, E = Math.round(50 / v); if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("purus2"); this.girou = 0; } if (t < E) { this.vx = 0; this.grav(); if (t % 7 === 0) { J.trem(2.6); Som.fx("caixa", .1); } return; } if (t === E) Som.fx("purus"); this.vx = this.dir * 3.7 * v; this.grav(); this.girou += .13; if (t % 8 === 0) { J.trem(4); Som.fx("passo", .1); J.fx(14, this.x - this.dir * 90, this.y - 3); } if (a < 100 && j.y > this.y - 44) j.ferir(12, this.x, true);
    if (this.dir < 0 ? this.x <= J.trava[0] + 122 : this.x >= J.trava[1] - 122) { espera_(this, "tonta"); this.vx = -this.dir; J.trem(12); Som.fx("quebra"); Som.fx("lataria"); jorra(this.x + this.dir * 120, this.y - 40, 20, 3, MADEIRA, { tam: 3, vida: 50 }); }
  }
  quadroPe() {
    const e = this.est, t = this.t; if (this.vd <= 0) return 17; if (this.pe < 1) return 12; if (e === "tonta") return this.redeT > 0 ? 15 : this.dor > 0 ? 13 : 14; if (e === "morde") return t < 8 ? 6 : t < 24 ? 8 : t < 40 ? (this.alta ? 11 : 10) : 6; if (e === "cauda") return t < 8 ? 6 : t < 30 ? 16 : t < 46 ? 12 : 6; if (e === "boca") return t > 16 && t < 98 ? 8 : 6; if (e === "garra") { const E = Math.round(48 / (vel_() * (1 + this.furia * .09))); return t < E ? 9 : t < E + 24 ? 10 : 6; }
    if (e === "ruge") return t < 70 ? 7 : 6; if (e === "ergue") return t > 44 && t < (J.cena ? 104 : 76) ? 7 : 6; if (this.dor > 4) return 13; return Math.abs(this.vx) > .2 ? Math.floor(this.an * .92) % 6 : 6;
  }
  quadro() {
    const e = this.est, t = this.t; if (this.vd <= 0) return t < 70 ? 14 : 15; if (e === "tonta") return this.redeT > 0 ? 11 : this.dor > 0 ? 9 : 10; if (e === "morde") return t < 24 ? 5 : t < 34 ? 6 : 4; if (e === "cauda") return t < 8 ? 4 : t < 30 ? 7 : 4; if (e === "boca") return t > 16 && t < 98 ? (t >> 3 & 3 ? 5 : 9) : 4; if (e === "ruge") return 5; if (e === "cisca") return t >> 3 & 1 ? 8 : 4; if (e === "corre") return t >> 2 & 1 ? 8 : 2; if (e === "mergulha") return t < 22 ? 4 : 8; if (e === "volta") return 4; if (e === "rola") return t < 50 / (vel_() * (1 + this.furia * .09)) ? 4 : [12, 13, 12, 4][Math.floor(this.girou * 2) & 3]; return Math.abs(this.vx) > .2 ? Math.floor(this.an * 1.5) & 3 : 4;
  }
  desenhar(c) {
    if (this.escondido) return; const x = this.x - c.x, D = this.y0 - c.y, e = this.est, t = this.t, o = this.pisca & 1 ? { tinta: "#ffffff" } : null, vira = this.dir < 0, k = V.c;
    if (this.fu > 0) {
      if (this.so <= 0) { const forte = this.mira != null; if (e === "nada" || e === "entra" || e === "sobe") tremeT(x, D, forte ? 4 : 3, t, forte ? 9 : 4); return; } let q = e === "bote" ? (t < 9 ? 2 : 3) : e === "queixo" ? (this.dor > 0 ? 5 : t > 80 + (this.presa || 0) ? 6 : 4) : 7, s = this.so; if (e !== "bote") s = .55 + s * .45 - (s <= 0 ? .55 : 0);
      k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, Math.round(D + 4))); k.clip(); spr("purusb", q, x, Math.round(D + 4 + (1 - this.so) * (e === "bote" ? 166 : 112)), vira, o); k.restore(); if (this.redeT > 0 && !V.tinta) malhaV(x, D - 1, 86, 72, 1); if (V.tinta) return; for (const s2 of [-1, 1]) { k.fillStyle = TABUA_V[0]; for (let i = 0; i < 4; i++) k.fillRect(Math.round(x + s2 * (62 + i * 9)) - 5, Math.round(D - 9 + i * 3), 11, 5); k.fillStyle = TABUA_V[2]; for (let i = 0; i < 4; i++) k.fillRect(Math.round(x + s2 * (62 + i * 9)) - 4, Math.round(D - 8 + i * 3), 9, 1); } return;
    }
    const tr = (e === "rola" && t < 50) || (e === "boca" && t > 16 && t < 98) ? (t & 2 ? 1 : -1) : 0, q = this.quadro(); if (this.afu > 0) { k.save(); k.beginPath(); k.rect(0, 0, V.W, Math.max(0, Math.round(D + 4))); k.clip(); spr("purus", q, x, D + 4 + this.afu * 84, vira, o); k.restore(); return; }
    if (this.vd <= 0 ? this.peF && t < 70 : this.pe > .3) { spr("purusp", this.quadroPe(), x + tr, this.y - c.y + 4, vira, o); if (e === "tonta" && this.redeT <= 0 && !V.tinta) spr("fx", 5, x + this.dir * 48, this.y - c.y - 154 + Math.sin(t * .2) * 2, (t >> 3) & 1, { esc: .7 }); return; }
    spr("purus", this.vd > 0 && this.pe > 0 && !/corre|rola/.test(e) ? 5 : q, x + tr, this.y - c.y + 4, vira, o); if (e === "tonta" && this.redeT <= 0 && !V.tinta) spr("fx", 5, x + this.dir * 96, this.y - c.y - 74 + Math.sin(t * .2) * 2, (t >> 3) & 1, { esc: .7 });
  }
}

// ------------------------------------------------------------------ luzes e barquinho
class LampV { // poste com lamparina e lampadinhas da festa
  constructor(x, y, o) { Object.assign(this, { x, y, v: !!(o && o.vira), t: x % 97 | 0, noite: o && o.noite, largo: true, longe: false }); }
  passo() { this.t++; }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 2, s = this.v ? -1 : 1; if (x < -70 || x > V.W + 70) return; spr("obj_vila", 7, x, y, this.v); if (V.tinta || !this.noite) return; halo(x - 27 * s, y - 73, 24, "#ffd880"); for (const [a, cor] of [[2, "#ff5c4c"], [14, "#ffe45c"], [28, "#5ce474"]]) if ((this.t >> 5) % 4 || a !== 14) halo(x + a * s, y - 77, 9, cor); }
}
class BarcoV { // o barco do pescador encosta quando o bicho dorme
  constructor(x, y) { Object.assign(this, { x, y, d: 320, t: 0, longe: true, largo: true, sempre: true }); }
  passo() { this.t++; if (!J.solto) return; if (this.d > 0) { this.d = Math.max(0, this.d - Math.max(.4, this.d * .02)); if (this.t % 12 === 0) Som.fx("popopo", .1); } else if (this.t % 60 === 0) Som.fx("popopo", .3); }
  desenhar(c) { if (!J.solto) return; const x = this.x + this.d - c.x, y = this.y - c.y + Math.sin(this.t * .06) * 1.4; spr("morador", 6, x + 6, y - 6, true); spr("obj_vila", 4, x, y); halo(x - 34, y - 26, 16, "#ffd880"); }
}

Object.assign(CRIAR, {
  subvila: e => new SubVila(e.X, e.Y), arrimov: e => new ArrimoV(e.X, e.Y), canoav: e => new CanoaV(e.X, e.Y, e), jacarev: e => new JacareV(e.X, e.Y), janelav: e => new JanelaV(e.X, e.Y, e), moradorv: e => new MoradorV(e.X, e.Y, e), vovov: e => new VovoV(e.X, e.Y, e), meninov: e => new MeninoV(e.X, e.Y), galinhav: e => new GalinhaV(e.X, e.Y), caov: e => new CaoV(e.X, e.Y, e), araras: e => new AraraV(e.X, e.Y), micov: e => new MicoV(e.X, e.Y), ubira: e => new Ubira(e.X, e.Y, e),
  amazo: e => new Amazo(e.X, e.Y), tirolesa: e => new Tirolesa(e.X, e.Y, e), purusc: e => new PurusC(e.X, e.Y, e), compyf: e => jaPassou(e, () => new CompyF(e.X, e.Y, e)) || new Nada_(), tarrafa: e => new Tarrafa(e.X, e.Y, e), lampv: e => new LampV(e.X, e.Y, e), barcov: e => new BarcoV(e.X, e.Y)
});

Object.assign(CONSTRUIR, {
  vila() {
    JanelaV.disse = VovoV.disse = MeninoV.disse = 0;
    const W = 394, H = 60, Q = 44, M = 42, LUTA = [330, 372], m = new Mapa(W, H, "vila"); m.deck = Q; m.ini = [13, Q]; m.fim = [380, Q]; m.cor = AGUA_VILA; m.cacos = MADEIRA; m.quebra = "vila";
    m.trechos = [{ x0: 0, x1: 122, terra: "vila", cen: "vila", p0: 0, p1: 322, dy: Q * T }, { x0: 122, x1: 214, terra: "quintal", cen: "quintal" }, { x0: 214, x1: 322, terra: "vila", cen: "vila", p0: 0, p1: 322, dy: Q * T }, { x0: 322, x1: W, terra: "vila", cen: "vilan", dy: Q * T }];
    m.metas = [[24, Q], [46, Q], [66, Q], [84, Q], [104, Q], [126, Q], [143, M], [174, Q], [203, Q - 12], [228, Q], [246, Q], [270, Q], [290, Q], [326, Q], [379, Q, "arena"]];
    m.terreno([[10, Q], [28, Q]]).terreno([[42, Q], [70, Q]]).terreno([[79, Q], [89, Q]]).terreno([[100, Q], [108, Q]]).terreno([[122, Q], [128, Q], [132, M], [154, M], [158, Q], [200, Q]]).terreno([[224, Q], [262, Q]]).terreno([[264, Q], [276, Q]]).terreno([[279, Q], [299, Q]]).terreno([[301, Q], [308, Q]]).terreno([[311, Q], [384, Q]]);
    m.agua(0, 121, Q + 1).agua(200, W - 1, Q + 1);
    const de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), ca = de("casas"), ob = de("vila"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, tab = (x, y, w) => m.plat(x, y, w, "vila"), fala = (a, b) => P(a, b), solta = (y, ...l) => { for (const [x, k, d] of l) e("capan", x, y, { k, dir: d || -1 }); };
    const casaA = (x, k, q) => { ca(0, x, Q + .25); if (k) e("janelav", x + 1.98, Q - 3.3, { k, q, chao: Q }); }, casaB = (x, k, q) => { ca(1, x, Q + .25); if (k) e("janelav", x, Q - 2.9, { k, q, chao: Q }); }, casaC = x => ca(2, x, Q + .25), flutua = x => ca(5, x, Q + 1.6);
    e("tronco", 122, Q); e("tronco", 214, Q + 1.4); e("tronco", 322, Q);

    // 1. as canoas: o submarino encosta e a vila toda vem ver
    e("subvila", 5.4, Q + .55); e("moradorv", 17, Q, { k: "pescador", dir: -1, fala: fala("AQUILO TEM/DENTE PINTADO?", "DOES THAT THING/HAVE TEETH?") }); ob(1, 21.4, Q + .1); e("compye", 22.6, Q, { come: 1 }); e("lampv", 25.6, Q); it([[27, Q, 0]]);
    e("aviso", 14, Q, { raio: 40, txt: P("UMA VILA INTEIRA EM CIMA D'ÁGUA! E TODO MUNDO SAIU PARA OLHAR O SUBMARINO.", "A WHOLE VILLAGE ON STILTS! AND EVERYONE CAME OUT TO SEE THE SUBMARINE.") });
    e("canoav", 31.6, Q + .55, { k: 3 }); e("canoav", 38.8, Q + .55, { k: 4, fase: 40 }); e("pulop", 35.2, Q + 1, { x0: 34, x1: 36 }); it([[31.6, Q - .6, 17], [35.2, Q - 3, 11]]); e("araras", 40, Q);
    casaA(48, "senhor", 7); ob(1, 55, Q + .1); for (const x of [53.6, 56.4]) e("compye", x, Q, { come: 1 }); e("tapej", 58, Q - 9, { cor: "tapeja" }); e("galinhav", 44.4, Q); e("micov", 59.4, Q - 2);
    casaB(63.6, "panela"); solta(Q, [66.6, 1]); it([[68.6, Q, 0], [51, Q, 9]]); e("moradorv", 44.8, Q, { k: "pai", dir: -1 });
    // 2. as passarelas: tábua solta, jacaré-açu e canoa a remo
    for (const x of [72.2, 76.4]) e("quebra", x, Q, { w: 3 }); e("pulop", 74, Q + 1, { x0: 70, x1: 78 }); it([[74.3, Q - 3, 11]]); casaC(84); e("vovov", 85.6, Q, { dir: -1 }); solta(Q, [80.6, 5]); e("lampv", 88, Q, { vira: 1 });
    e("jacarev", 94.2, Q + .4); e("aviso", 87, Q, { raio: 30, txt: P("JACARÉ-AÇU BOIANDO. ELE AGUENTA VOCÊ, MAS NÃO MUITO TEMPO!", "A BLACK CAIMAN. HE CAN HOLD YOU, BUT NOT FOR LONG!") }); it([[94.2, Q - 2.6, 17]]);
    e("posto", 101.6, Q); solta(Q, [106, 3]); it([[103.6, Q, 0], [104.8, Q, 7]]); flutua(114.6); e("canoav", 115, Q + .55, { k: 3, amp: 3.3, per: 460 }); e("bote", 109.4, Q + 1, { dir: -1 }); e("soco", 100.8, Q); e("bote", 121, Q + 1, { dir: 1 });

    // 3. a escola e o campinho
    e("arrimov", 122, Q); e("arrimov", 200, Q);
    e("caov", 125.6, Q, { x0: 123, x1: 180 }); e("galinhav", 129, Q - .5); ca(3, 137.4, M + .25); e("moradorv", 134.4, M, { k: "pai", dir: 1, fala: fala("CUIDADO COM O/DE FITA BRANCA!", "WATCH THE ONE/WITH RIBBONS!") }); e("natur", 131, Q - 5, { n: "borboleta" });
    e("aviso", 140, M, { raio: 40, txt: P("UBIRAJARA! ELE VOLTOU PARA CASA E ADORA SE EXIBIR ANTES DE ATACAR.", "UBIRAJARA! HE CAME BACK HOME, AND HE LOVES TO SHOW OFF BEFORE ATTACKING.") }); de("vila2")(7, 144.6, M + .15, { vira: 1 }); de("vila2")(7, 153, M + .15); e("meninov", 146, M); e("ubira", 149, M, { come: 1 }); e("ubira", 152, M, { dir: -1 }); for (const x of [142.4, 150.2]) e("galinhav", x, M); it([[151, M, 9], [147.6, M - 2.8, 11]]);
    ob(5, 160.4, Q + .1); nada(160.4, Q - 2, 3); tab(162, Q - 5, 7); tab(169, Q - 3, 3); it([[164, Q - 5, 0], [166.6, Q - 5, 16], [170.4, Q - 3, 17]]); e("micap_", 0, 0); e("vesp", 167, Q, { dir: -1 }); e("ubira", 174, Q, { dir: -1 }); e("galinhav", 158.6, Q); e("galinhav", 171.6, Q); solta(Q - 5, [167, 1]);

    // 4. o Amazonsauro
    e("posto", 178, Q); it([[179.6, Q, 7]]); e("amazo", 187.4, Q); e("galinhav", 183, Q); e("galinhav", 193, Q); e("natur", 186, Q - 9, { n: "periquito", q: 5 }); e("moradorv", 181.6, Q, { k: "vovo", dir: 1, fala: fala("ELE É MANSO!/SÓ GOSTA DE BANANA.", "HE IS GENTLE!/HE JUST LIKES BANANAS.") }); e("aviso", 186, Q, { raio: 50, txt: P("A ESCADA DA CAIXA D'ÁGUA APODRECEU. MAS O AMAZONSAURO É MAIS ALTO DO QUE ELA!", "THE WATER TOWER LADDER ROTTED AWAY. BUT AMAZONSAURUS IS TALLER THAN IT!") });
    ca(7, 202.8, Q + 1.06); m.plat(198, Q - 12, 10, "nada"); it([[199.6, Q - 12, 11], [201, Q - 12, 1], [202.6, Q - 12, 16], [204.2, Q - 12, 7]]); e("tirolesa", 206.6, Q - 12, { x1: 226, y1: Q }); e("pulop", 212, Q + 1, { x0: 206, x1: 222 }); e("garcap", 219, Q + .9); e("araras", 206, Q);

    // 5. a praça e a fuga
    e("posto", 229, Q); ca(4, 235, Q + .25); ca(6, 242.4, Q + .25); e("lampv", 230.8, Q); e("galinhav", 233, Q); e("galinhav", 238, Q); it([[240.4, Q, 0], [244.6, Q, 7]]); for (const [x, k, d, f] of [[231.6, "pescador", -1, 8], [237.8, "vovo", -1, 0], [240, "pai", -1, 14], [246, "menino", -1, 4]]) e("moradorv", x, Q, { k, dir: d, id: "sustov", fuga: f });
    e("aviso", 229, Q, { raio: 30, txt: P("A TURMA DA VILA ESTÁ TODA NA PRAÇA. QUE CALMARIA...", "THE WHOLE VILLAGE IS IN THE SQUARE. SO PEACEFUL...") }); e("purusc", 243, Q, { fim: 317.6, frente: [269.5, 288.5] }); [[249.4, 0], [251, 9], [252.6, 4]].forEach(([x, d], i) => e("compyf", x, Q, { d, v: 2.5 + i * .12 }));
    casaA(255); casaB(267); casaC(273); flutua(284); casaA(294); casaB(305); ob(1, 259.8, Q + .1); ob(2, 281.4, Q + .1); ob(2, 297.6, Q + .1); it([[258, Q - 1.4, 11], [277.4, Q - 3, 17], [296, Q - 1.4, 0], [309.5, Q - 3, 11]]);

    // 6. o porto à noite
    e("posto", 325, Q); it([[326.2, Q, 7], [327.4, Q, 0], [328.6, Q, 1]]); ob(6, 324, Q + .1); e("moradorv", 319.4, Q, { k: "pai", dir: -1 }); for (const x of [331.6, 345.6, 358, 371]) e("lampv", x, Q, { noite: 1, vira: x > 350 }); ob(6, 333.8, Q + .1); ob(6, 370, Q + .1, { vira: 1 }); tab(334, Q - 3, 7); tab(361, Q - 3, 7); it([[337, Q - 3, 0], [364, Q - 3, 17]]);
    e("tarrafa", 346.6, Q, { nx: 353 }); for (const [x, k] of [[375, "vovo"], [377, "menino"], [382, "pai"]]) e("moradorv", x, Q, { k, dir: -1, festa: 1 }); e("lampv", 379.4, Q, { noite: 1 }); e("barcov", 388, Q + 1.4);
    e("arena", LUTA[0], Q, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefevila", chefe: (x, y) => new Purus(x, y) }); e("saida", 0, 0, { trava: 1, invis: 1 }); m.ents = m.ents.filter(q => q.t !== "micap_");
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
