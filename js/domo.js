// Fase 11: o Domo de Gelo. Neve de mentira no meio dos trópicos: trenó, Platybelodonte que abre caminho, chão que escorrega, o tigre-dentes-de-sabre e o Cryolophosaurus, que derruba gelo no grito
"use strict";
Object.assign(CAPA, { 24: { arma: 42, fim: 36, espera: 130, ve: 190 }, 25: { arma: 44, fim: 40, espera: 125, ve: 175 } }); MULHER[24] = 1;
const NEVE_D = ["#ffffff", "#dcecf8", "#a8c8e4", "#f4faff"], GELO_D = ["#c8f0ff", "#6cb8e4", "#ffffff", "#2c6ca4"];
const jaFoiDo = (e, f) => jaPassou(e, f) || new Nada_();
const poDo = (x, y, n, f) => jorra(x, y, n, f || 2.4, NEVE_D, { tam: 3, vida: 40 }), cacoDo = (x, y, n, f) => jorra(x, y, n, f || 3, GELO_D, { tam: 3, vida: 44 });

// ------------------------------------------------------------------ o tempo dentro do domo
class FlocoDo { // neve caindo na frente de tudo
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n || 34, t: 0, proj: true, sempre: true, largo: true }); }
  passo() { this.t++; }
  desenhar(c) { if (V.tinta) return; const k = V.c, w = V.W + 24, h = V.H + 12, t = this.t, vento = J.ventoD || 0; this.ac = (this.ac || 0) + .35 + vento; k.fillStyle = "#ffffff"; for (let i = 0; i < this.n; i++) { const s = i * 37 % 41 / 41, z = .5 + s, x = ((i * 83.7 - this.ac * z * 1.2 - c.x * (.5 + s * .6) + Math.sin(t * .02 + i) * 9) % w + w) % w - 12, y = ((i * 57.3 + t * (.5 + s * .8) - c.y * .8) % h + h) % h - 6; k.globalAlpha = .45 + s * .5; k.fillRect(Math.round(x), Math.round(y), s > .7 ? 2 : 1, s > .55 ? 2 : 1); } k.globalAlpha = 1; J.ventoD = 0; }
}
class GeloDo { // chão liso: demora para arrancar e para parar
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, k: o.k || .085, v: 0, t: 0, troca: true, largo: true, sempre: true }); }
  passo() { const j = J.jog; this.t++; if (!j || !j.chao || j.plat || j.x < this.x0 || j.x > this.x1 || /dor|morto/.test(j.est)) { this.v = j ? j.vx : 0; return; } this.v += lim(j.vx - this.v, -this.k, this.k); if (Math.abs(this.v - j.vx) > .5 && this.t % 6 === 0) J.fx(0, j.x, j.y - 1, { cor: "#ffffff", tam: 1, vx: -this.v * .4, vy: -.6, g: .06, vida: 16 }); j.vx = this.v; }
  desenhar() { }
}
class VentiDo { // ventilador gigante: sopra neve e empurra. O vento é outra entidade
  constructor(x, y, o) { Object.assign(this, { x, y, v: o.v || VentoTo.prototype, vira: o.vira, t: 0, largo: true, longe: true }); }
  passo() { if (++this.t % 90 === 1 && Math.abs(J.jog.x - this.x) < 260) Som.fx("turbina", .06); if (this.t % 5 === 0 && Math.abs(J.jog.x - this.x) < 300) J.fx(0, this.x + (this.vira ? -40 : 40), this.y - sorte(30, 100), { cor: "#ffffff", tam: 2, vx: (this.vira ? -1 : 1) * sorte(2, 4), vy: sorte(-.4, .4), g: .01, vida: 40 }); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -70 || x > V.W + 70) return; spr("obj_domob", 0, x, y, this.vira); if (V.tinta) return; const k = V.c, a = this.t * .5, X = x + (this.vira ? -18 : 18), Y = y - 70; k.globalAlpha = .4; k.fillStyle = "#dcecf8"; for (let i = 0; i < 3; i++) for (let r = 6; r < 34; r += 3) { const b = a + i * 2.09; k.fillRect(Math.round(X + Math.cos(b) * r * .42), Math.round(Y + Math.sin(b) * r), 2, 2); } k.globalAlpha = 1; }
}
class PingDo { // ponta de gelo pendurada: treme e cai
  constructor(x, y, o) { Object.assign(this, { x, y, est: 0, t: x % 40 | 0, vy: 0, H: 46, q: o && o.q, largo: true }); }
  levar(t, f) { if (this.est === 2) return false; this.est = 1; this.t = Math.max(this.t, 24); return true; }
  partes() { return this.est === 2 ? [] : [[this.x, this.y + 44, 8, 40]]; }
  passo() {
    this.t++; const j = J.jog, m = J.mapa; if (this.est === 0) { if (Math.abs(j.x - this.x) < 40 && j.y > this.y && j.y - this.y < 220) { this.est = 1; this.t = 0; Som.fx("gelo", .3); } return; }
    if (this.est === 1) { if (this.t % 6 === 0) J.fx(0, this.x + sorte(-6, 6), this.y + 8, { cor: escolha(GELO_D), tam: 2, vy: 1, g: .14, vida: 36 }); if (this.t > 36 / vel_()) this.est = 2; return; }
    this.vy = Math.min(6.4, this.vy + .3); this.y += this.vy; if (Math.abs(j.x - this.x) < 7 + j.mw && j.y > this.y + 6 && j.y - j.alt < this.y + this.H && j.est !== "morto") { j.ferir(7, this.x); return this.quebra(this.y + this.H); }
    const p = m.piso(this.x, this.y + this.H - 12, this.y + this.H + 8, false, true); if (p != null || this.y > m.h * T) this.quebra(p);
  }
  quebra(p) { this.morto = true; if (p == null) return; Som.fx("vidro", .3); cacoDo(this.x, p - 8, 12, 2.4); if (this.q != null) J.novo(new Item(this.x, p - 26, this.q, { cai: 1 })); }
  desenhar(c) { const tr = this.est === 1 ? (J.t & 2 ? 1 : -1) : 0; spr("coisg", 3, this.x - c.x + tr, this.y - c.y, false, { topo: true }); }
}
class BlocoDo { // bloco de gelo com alguma coisa escura dentro: pode ser uma caixa, pode ser um bicho
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q, bicho: o.bicho, hp: 4, tr: 0, pw: 23, pa: 50, dx: 0, dy: 0, plataforma: true, largo: true }); }
  partes() { return this.foi ? [] : [[this.x, this.y, 24, 50]]; }
  levar(t, f) { if (this.foi) return false; this.hp -= t === "fogo" ? f * 2.4 : Math.min(f, 4); this.tr = 8; if (t !== "fogo" || J.t % 7 === 0) { Som.fx("gelo", .3); cacoDo(this.x + sorte(-16, 16), this.y - sorte(8, 44), 4, 1.8); } if (this.hp <= 0) this.abre(); return true; }
  abre() { this.foi = 1; this.t = 0; this.atravessa = true; Som.fx("vidro"); J.trem(3); cacoDo(this.x, this.y - 26, 22, 3.4); J.pontos += 5; if (this.q != null) J.novo(new Item(this.x, this.y - 30, this.q, { cai: 1 })); else if (this.bicho === "comp") for (const d of [-1, 1]) J.novo(new CompyR(this.x + d * 8, this.y - 6, {})); else { const e = J.novo(new VelnDo(this.x, this.y - 2, { dir: Math.sign(J.jog.x - this.x) || -1, fraco: 1 })); e.tonto = 60; Som.fx("velo"); if (!BlocoDo.disse) { BlocoDo.disse = 1; J.aviso(P("TINHA UM VELOCIRAPTOR CONGELADO AÍ DENTRO!", "THERE WAS A FROZEN VELOCIRAPTOR IN THERE!")); } } }
  passo() { if (this.tr > 0) this.tr--; if (this.foi && ++this.t > 14) this.morto = true; }
  desenhar(c) { const x = this.x - c.x + (this.tr ? (J.t & 2 ? 1 : -1) : 0), y = this.y - c.y + 3; if (this.foi) { spr("coisgp", 7, x, y, false, { alfa: 1 - this.t / 16, esc: .8 + this.t * .03 }); return; } spr("coisgp", this.hp > 2 ? 5 : 6, x, y); if (!V.tinta && (J.t + this.x) % 110 < 6) { V.c.fillStyle = "#ffffff"; V.c.fillRect(Math.round(x - 14 + (J.t + this.x) % 110 * 4), Math.round(y - 40), 2, 5); } }
}
class ParedeDo extends ParedeKi { // muralha de gelo: o fogo derrete
  constructor(x, y, o) { super(x, y, o); this.cor = GELO_D; this.som = "gelo"; }
  desenhar(c) { if (this.foi) return; const x = this.x - c.x + (this.tr ? (J.t & 2 ? 1 : -1) : 0), y = this.y - c.y + 3; spr("obj_domo", 3, x, y); if (V.tinta) return; const n = Math.floor((1 - this.hp / this.H) * 9), k = V.c; k.fillStyle = "#0c2c54"; for (let i = 0; i < n; i++) { let a = x - 36 + i * 31 % 70, b = y - 84 + i * 23 % 54; for (let q = 0; q < 6; q++) { k.fillRect(Math.round(a), Math.round(b), 2, 4); a += (q + i) % 2 ? 3 : -2; b += 4; } } }
}
class LajeDo extends Quebra { // gelo fino por cima do buraco
  passo() { const a = this.atravessa, t = this.t; super.passo(); if (!a && t === 0 && this.t === 1) Som.fx("gelo", .4); if (!a && this.atravessa) { Som.fx("vidro"); cacoDo(this.x, this.y, 16, 2.4); } if (a && !this.atravessa) J.fx(14, this.x, this.y); }
  desenhar(c) { if (this.atravessa && this.t < -34) return; const tr = this.t > 0 ? (J.t & 2 ? 1 : -1) : 0; spr("obj_domo", 2, this.x - c.x + tr, this.y - c.y + 27 * this.pw * 2 / 110, false, { esc: this.pw * 2 / 110 }); }
}

// ------------------------------------------------------------------ os transportes: o trenó e o Platybelodonte
class TrenoDo extends VagoEc { // encostou, subiu. Se a pessoa passa direto a pé, ele desce atrás e a pega antes do buraco. Pancada não derruba
  constructor(x, y, o) { super(x, y, o); this.H = 15; const [a, b] = this.tr.em(this.s); this.x = a; this.y = b - this.H; this.pw = 27; this.X0 = this.tr.R[0][0]; this.X1 = this.tr.R[this.tr.R.length - 1][0]; this.volta0 = [this.X0 - 40, this.tr.R[0][1]]; }
  passo() {
    const s = this.s, j = J.jog, dx = j.x - this.x, vivo = j.est !== "morto";
    if (this.est !== 2 && vivo && j.x > this.X0 - 30 && j.x < this.X1 - 30) j.seguro = this.volta0; // quem cair volta para o lado do trenó, e não para a beira do buraco
    if (this.est !== 2 && j.est === "livre" && j.plat !== this && j.vy >= 0 && Math.abs(dx) < 24 && j.y > this.y - 2 && j.y < this.y + this.H + 14) { j.y = this.y; j.vy = 0; j.chao = true; j.plat = this; }
    if (this.est === 0 && j.plat === this && !TrenoDo.disse) { TrenoDo.disse = VagoEc.disse = 1; J.aviso(P("SEGURA! TRONCO NA PISTA? PULE!", "HOLD ON! LOG ON THE TRACK? JUMP!")); }
    if (this.est === 0 && j.plat !== this && vivo && dx > 24 && j.x < this.X1 - 60) { this.est = 1; this.t = this.fora = 0; }
    if (this.est === 1 && j.plat !== this && !this.leva && dx > 10) this.s += 2; // vai buscar quem desceu na frente
    super.passo();
    if (this.est === 1 && j.plat === this) this.leva = 1; else if (this.est !== 1 || !vivo || Math.abs(j.x - this.x) > 90) this.leva = 0;
    if (this.leva) { j.x = lim(j.plat === this ? j.x : j.x + this.dx, this.x - 14, this.x + 12); this.fora = 0; } // no pulo e na pancada a pessoa segue por cima dele
    if (this.est === 1 && this.s > s) { if (this.t % 2 === 0) J.fx(0, this.x - 24, this.y + this.H - 1, { cor: escolha(NEVE_D), tam: 2, vx: -sorte(.6, 2), vy: -sorte(.6, 2), g: .1, vida: 24 }); J.ventoD = 2.4; }
  }
  desenhar(c) { const x = this.x - c.x, y = this.y + this.H - c.y; if (x < -80 || x > V.W + 80) return; spr("coisgp", 11, x, y + 4, true, { giro: this.g }); if (this.est === 0 && !V.tinta && J.t & 16 && J.jog.x < this.x + 30 && J.jog.x > this.x - 200) J.seta(Math.round(x), Math.round(y - 50), true); }
}
class PistaDo { // no caminho do trenó. q 4: monte de neve, estoura e não machuca; q 5: tronco, pule ou leve um tranco
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q || 5, largo: true, naFrente: true }); }
  passo() {
    const j = J.jog, tr = J.ents.find(e => e instanceof TrenoDo); if (!tr || tr.est !== 1 || Math.abs(tr.x + 26 - this.x) > 16) return; this.morto = true; const tora = this.q === 5;
    poDo(this.x, this.y - 12, tora ? 14 : 34, tora ? 2.6 : 3.6); J.trem(tora ? 5 : 3); Som.fx(tora ? "estrondo" : "areia"); if (tora) jorra(this.x, this.y - 12, 18, 3.4, ["#6a4a30", "#4a3220", "#94704c", "#ffffff"], { tam: 3, vida: 40 });
    if (tora && j.plat === tr && j.inv <= 0 && j.est !== "morto" && !J.semDano) { j.vida = Math.max(1, j.vida - 5 * DIFI[J.dif].dano * J.leve); j.inv = 50; Som.fx("dor"); Ctl.vibra(60); }
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (x < -90 || x > V.W + 90) return; spr("obj_domo", this.q, x, y + 5, false, { giro: .464, esc: this.q === 5 ? .72 : .62 }); const d = this.x - J.jog.x; if (this.q === 5 && !V.tinta && d > 0 && d < 210 && J.t & 8 && J.jog.plat instanceof TrenoDo) txt(P("PULE", "JUMP"), x, y - 52, "verm", 1, "c"); }
}
class PoDo { // neve fofa de três metros: quem pisa some nela
  constructor(x, y, o) { Object.assign(this, { x, y, x0: o.x0 * T, x1: o.x1 * T, t: 0, proj: true, largo: true, sempre: true }); }
  passo() { this.t++; }
  desenhar(c) { const a = Math.max(0, Math.floor(this.x0 - c.x)), b = Math.min(V.W, Math.ceil(this.x1 - c.x)); if (b <= a) return; const k = V.c, y0 = this.y - c.y; for (let x = a; x < b; x += 4) { const X = x + c.x, h = Math.round(Math.sin(X * .045) * 3 + Math.sin(X * .11) * 2), y = Math.round(y0 + h), w = Math.min(4, b - x); k.fillStyle = "#ffffff"; k.fillRect(x, y, w, 5); k.fillStyle = "#e4f0fa"; k.fillRect(x, y + 5, w, 9); k.fillStyle = "#c4dcf0"; k.fillRect(x, y + 14, w, 14); k.fillStyle = "#9cc0e0"; k.fillRect(x, y + 28, w, 60); } }
}
class MonteDo { // monte de neve no caminho: só o Platybelodonte empurra
  constructor(x, y) { Object.assign(this, { x, y, monteD: 1, largo: true, naFrente: true }); }
  passo() { }
  some() { this.morto = true; Som.fx("areia"); J.trem(3); for (let i = 0; i < 3; i++) poDo(this.x + (i - 1) * 22, this.y - 16, 14, 3.4); }
  desenhar(c) { spr("obj_domo", 4, this.x - c.x, this.y - c.y + 8); }
}
class PlatyDo { // pá na boca, calma na alma: leva a gente nas costas
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, X1: o.ate * T, M: (o.montes || []).map(q => q * T), v: 0, est: 0, t: 0, an: 0, fora: 0, pa_: 0, pw: 34, pa: 66, dx: 0, dy: 0, plataforma: true, troca: true, largo: true, sempre: true }); if (J.jog && J.jog.x > this.X1 + 60) { this.x = this.X1; this.est = 2; this.M = []; } }
  passo() {
    const j = J.jog, em = j.plat === this, x = this.x; this.t++; this.fora = em ? 0 : this.fora + 1; if (this.cava > 0) this.cava--;
    if (this.est === 0) { this.v = 0; if (em) { this.est = 1; this.t = 0; Som.fx("platy"); if (!PlatyDo.disse) { PlatyDo.disse = 1; J.aviso(P("O PLATYBELODONTE ABRE CAMINHO COM A PÁ DA BOCA. SEGURA!", "THE PLATYBELODON CLEARS THE WAY WITH ITS SHOVEL JAW. HOLD ON!")); } } }
    else if (this.est === 1) { const m = this.M.find(q => q > this.x && q - this.x < 104); this.v = aprox(this.v, m ? .7 : 1.45, .03); this.x += this.v; if (m) { this.cava = 12; if (m - this.x < 84) { this.M = this.M.filter(q => q !== m); const e = J.ents.find(q => q.monteD && Math.abs(q.x - m) < 4); if (e) e.some(); } } if (this.x >= this.X1) { this.x = this.X1; this.est = 2; this.t = 0; this.v = 0; Som.fx("platy"); } else if (this.fora > 110) this.est = 3; }
    else if (this.est === 2) { if (this.t > 60 && j.x < this.x0 - 40 && !em) this.est = 3; }
    else { this.x = Math.max(this.x0, this.x - 4.5); if (em) this.est = 1; if (this.x <= this.x0) { this.est = 0; this.t = 0; } }
    this.dx = this.x - x; this.an += Math.abs(this.dx) * .06; if (this.dx && this.t % 22 === 0 && Math.abs(j.x - this.x) < 300) { Som.fx("passo", .12); poDo(this.x + sorte(-40, 40), this.y - 22, 4, 1.6); }
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3; if (x < -100 || x > V.W + 100) return; spr("platy", this.cava > 0 ? 5 : this.est === 2 ? (this.t < 90 ? 6 : 4) : this.dx ? Math.floor(this.an * 1.6) & 3 : 4, x, y, this.est === 3); if (this.est === 0 && !V.tinta && J.t & 16 && J.jog.x < this.x + 40 && J.jog.x > this.x - 220) J.seta(Math.round(x - 10), Math.round(y - 112), true); }
}
class DoediDo { // o tatu gigante: o casco serve de degrau. Se levar tiro, bate a clava da cauda
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, r: ((o && o.r) || 3) * T, dir: 1, t: 0, an: 0, est: "anda", pw: 28, pa: 52, dx: 0, dy: 0, mw: 34, alt: 56, plataforma: true, troca: true, largo: true }); }
  levar(t) { if (this.est === "bate") return false; Som.fx("lataria", .3); J.fx(2, this.x, this.y - 50, { vida: 6, esc: .7 }); this.est = "bate"; this.t = 0; if (!DoediDo.disse) { DoediDo.disse = 1; J.aviso(P("NÃO ATIRE NO TATU GIGANTE! ELE SÓ QUER PASSEAR.", "DO NOT SHOOT THE GIANT ARMADILLO! IT JUST WANTS A WALK.")); } return true; }
  passo() {
    this.t++; const x = this.x, j = J.jog; if (this.est === "bate") { if (this.t === 34) { const X = this.x - this.dir * 52; J.trem(8); Som.fx("estrondo", .3); poDo(X, this.y - 4, 18, 3); for (const d of [-1, 1]) J.novo(new Abalo(X, this.y, d, { v: 2.2, vida: 34, dano: 7 })); J.golpe(X, this.y - 10, 26, 20, "bomba", 4, -this.dir); } if (this.t > 70) { this.est = "anda"; this.t = 0; } }
    else if (this.est === "anda") { if (this.t > 200) { this.est = "para"; this.t = 0; } this.x += this.dir * .45; this.an += .03; if (Math.abs(this.x - this.x0) > this.r) this.dir = Math.sign(this.x0 - this.x); } else if (this.t > 110) { this.est = "anda"; this.t = 0; } this.dx = this.x - x;
  }
  desenhar(c) { spr("doedi", this.est === "bate" ? (this.t < 34 ? 5 : 6) : this.est === "para" ? 4 : Math.floor(this.an * 2) & 3, this.x - c.x, this.y - c.y + 3, this.dir < 0); }
}

// ------------------------------------------------------------------ os bichos e os mercenários da neve
class VelnDo extends RaptorN { // o Velociraptor da neve: branco de listras pretas e cabeça azul-gelo
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { cor: "veln" })); }
  get v1() { return "velo"; } get v2() { return "velo2"; }
  desenhar(c) { if (!this.fora && this.est === "ronda" && this.chao && !(this.ruge > 0) && Math.abs(this.vx) < .2 && this.t % 260 > 190) return this.ponto("veln", 19, c); super.desenhar(c); }
}
class TocaiaDo extends Tocaia { // o monte de neve que balança
  passo() { const n = J.ents.length, e = this.est; super.passo(); if (this.est === 2 && e !== 2) { for (const q of J.ents.slice(n)) if (q instanceof Velo) { q.morto = true; const v = J.novo(new VelnDo(q.x, q.y, { dir: q.dir, fraco: this.o.fraco, casa: 22 })); Object.assign(v, { est: "salta", t: 0, vy: q.vy, vx: q.vx, chao: false, viu: true }); } poDo(this.x, this.y - 24, 26, 3.2); } }
  desenhar(c) { if (this.est === 2) return spr("obj_domo", 4, this.x - c.x, this.y - c.y + 22, false, { esc: .8 }); const s = this.est === 1 ? Math.round(Math.sin(this.t * .9) * 2.4) : 0, x = this.x - c.x, y = this.y - c.y + 5; spr("obj_domo", 4, x + s, y); if (this.est === 0 && this.t % 190 < 24 && !V.tinta) { const k = V.c, a = this.t % 190 > 9 && this.t % 190 < 13; k.fillStyle = "#28384c"; k.fillRect(Math.round(x) - 8, Math.round(y) - 34, 15, 6); k.fillStyle = a ? "#28384c" : "#ff9c20"; k.fillRect(Math.round(x) - 6, Math.round(y) - 33, 3, 3); k.fillRect(Math.round(x) + 2, Math.round(y) - 33, 3, 3); } }
}
class PatinaDo extends Capan { // ela não anda: desliza. Para, mira e joga a bola prateada
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 24 })); this.X = x; this.R = (o.r || 6) * T; this.vv = 0; this.ti = 60; }
  passo() {
    if (this.base()) { this.vv = 0; return; } if (this.est === "mira" || this.est === "foge") return super.passo(); const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(); if (!this.sent) this.sent = this.dir; if (this.x > this.X + this.R || this.parede && this.vv > 0) this.sent = -1; else if (this.x < this.X - this.R || this.parede && this.vv < 0) this.sent = 1; if (this.beira(this.sent, 16)) this.sent *= -1;
    this.vv = aprox(this.vv, this.sent * 1.9 * v, .07); this.dir = Math.sign(this.vv) || this.dir; this.vx = this.vv; this.grav(); this.an += .045; if (this.t % 24 === 0 && a < 260) { Som.fx("areia", .05); J.fx(0, this.x - this.dir * 8, this.y - 1, { cor: "#ffffff", tam: 1, vx: -this.dir, vy: -.8, g: .07, vida: 18 }); }
    if (--this.ti < 0 && this.ve(CAPA[24].ve, 70) && !J.calmos && a > 30) { if (!this.viu) { this.viu = true; Som.fx("gritom"); } this.est = "mira"; this.t = 0; this.vx = 0; this.vv = 0; this.dir = Math.sign(dx) || 1; this.ti = CAPA[24].espera; }
  }
  solta(dx, a, j) { Som.fx("lanca", .5); J.novo(new PrataDo(this.x + this.dir * 18, this.y - 40, lim(j.x + j.vx * 12, this.x - 230, this.x + 230), j.y)); }
}
class PrataDo { // bola prateada: estoura num clarão e deixa a pessoa vendo estrelas
  constructor(x, y, X, Y) { const n = 48, p = J.mapa.piso(X, Y - 60, Y + 90, true, true); Object.assign(this, { x, y, X, Y: p == null ? Y : p, n, t: 0, vx: (X - x) / n, proj: true, sempre: true }); this.vy = (this.Y - 8 - y) / n - .2 * n / 2; }
  passo() { this.t++; if (this.fim) { if (this.t > this.n + 12) this.morto = true; return; } this.vy += .2; this.x += this.vx; this.y += this.vy; if (this.t > 8 && acertou(this, 6, 12)) { J.jog.ferir(6, this.x); return this.bum(); } if (this.t >= this.n) this.bum(); }
  bum() { this.fim = 1; this.t = this.n; Som.fx("estalo"); Som.fx("vidro", .2); jorra(this.x, this.y, 12, 3, ["#ffffff", "#c8d4e0"], { tam: 2, vida: 30 }); const j = J.jog; if (Math.abs(j.x - this.x) < 26 + j.mw && Math.abs(j.y - this.Y) < 40 && j.est !== "morto") { j.ferir(5, this.x); J.clarao && J.clarao(8, "#ffffff"); } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.fim) { if (!V.tinta) halo(x, y - 8, 34 - (this.t - this.n) * 2, "#6c8098"); return; } if (!V.tinta && J.t & 4) { V.c.fillStyle = "#ffffff"; for (const d of [-16, -6, 4, 14]) V.c.fillRect(Math.round(this.X - c.x) + d, Math.round(this.Y - c.y) - 2, 6, 2); } sprM("coisg", 0, x, y, false, { giro: this.t * .2 }); }
}
class PaDo extends Capan { // pá cheia de neve na cara
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { k: 25 })); }
  solta(dx, a, j) { Som.fx("areia"); poDo(this.x + this.dir * 24, this.y - 20, 8, 2); J.novo(new BolaDo(this.x + this.dir * 28, this.y - 34, lim(dx / 46, -4.4, 4.4), -3.6 + Math.max(0, (this.y - j.y)) * -.012)); }
}
class BolaDo { // bola de neve: dói pouco, mas gela as pernas por um tempo
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; if (this.gela) { const j = J.jog; if (this.gela-- > 1 && j.est !== "morto") { J.lento = .55; if (this.t % 8 === 0) J.fx(0, j.x + sorte(-6, 6), j.y - sorte(2, 14), { cor: "#dcecf8", tam: 2, vy: .3, g: .03, vida: 20 }); } else this.morto = true; return; } this.vy += .16; this.x += this.vx; this.y += this.vy; const hit = acertou(this, 11, 22), p = J.mapa.piso(this.x, this.y - Math.max(3, this.vy) - 3, this.y + 10, true, true); if (hit) { if (J.jog.ferir(5, this.x)) { this.gela = 70; if (!BolaDo.disse) { BolaDo.disse = 1; J.aviso(P("GELOU AS PERNAS! LOGO PASSA.", "YOUR LEGS ARE FROZEN! IT WILL WEAR OFF.")); } } else this.morto = true; } if (hit || p != null && this.vy > 0 || J.mapa.cheio(this.x, this.y) || this.t > 160) { Som.fx("areia", .3); poDo(this.x, this.y, 14, 2.6); if (!this.gela) this.morto = true; } }
  desenhar(c) { if (!this.gela) sprM("coisg", 1, this.x - c.x, this.y - c.y, false, { giro: this.t * .12, esc: .9 }); }
}
class VidaDo {
  constructor(x, y, o) { Object.assign(this, { x, y, k: o.k, x0: x, y0: y, t: x * 7 % 300 | 0, dir: x & 1 ? 1 : -1, est: 0, vy: 0, largo: true, longe: true }); }
  passo() {
    this.t++; const j = J.jog, a = Math.abs(j.x - this.x), b = Math.abs(j.y - this.y), k = this.k, t = this.t; if (k === "coruja") { this.x = this.x0 + Math.sin(t * .008 + this.x0) * 90; this.y = this.y0 + Math.sin(t * .03) * 10; this.dir = Math.cos(t * .008 + this.x0) > 0 ? 1 : -1; return; }
    if (this.est) { const v = k === "cervo" ? 3 : 2.5; this.x += this.dir * v; const p = J.mapa.piso(this.x, this.y - 14, this.y + 18, false, true); if (p == null) { this.morto = Math.abs(this.x - j.x) > 200; this.x -= this.dir * v; this.dir *= -1; } else this.y = p; if (Math.abs(this.x - this.x0) > 420) this.morto = true; return; }
    if (k !== "rino" && a < 70 && b < 60) { this.est = 1; this.dir = Math.sign(this.x - j.x) || 1; Som.fx(k === "kulin" ? "compy" : "passinho", .3); return; }
    if (t % 460 < 200 && k !== "raposa") { this.x += this.dir * (k === "rino" ? .3 : .24); this.anda = 1; if (Math.abs(this.x - this.x0) > 30) this.dir = Math.sign(this.x0 - this.x); } else this.anda = 0;
  }
  desenhar(c) { const x = this.x - c.x, t = this.t, k = this.k; if (x < -70 || x > V.W + 70) return; const q = k === "rino" ? (this.anda ? t >> 4 & 1 : t % 460 < 340 ? 2 : 3) : k === "cervo" ? (this.est ? (t >> 3 & 1 ? 7 : 5) : this.anda ? 4 + (t >> 4 & 1) : 6) : k === "kulin" ? (this.est ? 8 + (t >> 2 & 1) : this.anda ? 8 + (t >> 4 & 1) : t % 460 < 330 ? 10 : 11) : k === "raposa" ? (this.est ? 12 + (t >> 2 & 1) : 14) : 15; spr("fauna_domo", q, x, this.y - c.y + 3 - (this.est && k !== "rino" ? Math.abs(Math.sin(t * .2)) * 3 : 0), this.dir < 0); }
}

// ------------------------------------------------------------------ Smilodon: o tigre-dentes-de-sabre. No gelo, até tigre escorrega
Object.assign(FERA, {
  smilo: { mw: 34, alt: 70, res: 1e9, v: 1.6, cor: 4.1, dano: 12, cab: [50, 62], corpo: 70, vida: [28, 44, 48], couro: .75, voz: "smilo", voz2: "smilo2", nome: P("TIGRE-DENTES-DE-SABRE", "SABER-TOOTHED CAT"), q: CHQ },
  cryo: { mw: 34, alt: 104, res: 1e9, v: 1.4, cor: 3.6, dano: 13, cab: [72, 100], corpo: 92, vida: [92, 138, 126], couro: .55, voz: "cryo", voz2: "cryo2", nome: P("CRYOLOPHOSAURUS", "CRYOLOPHOSAURUS"), q: CHQ }
});
class SmiloDo extends Chefao {
  constructor(x, y, o) { super(x, y, "smilo", { fim: b => b.dormiuD() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], L: [o.g0 * T, o.g1 * T], y0: y, calma: 44, semCauda: 1, margem: 66, largo: true, sempre: true, lascas: NEVE_D, seq: -1, avisoCorre: P("ELE VAI CORRER! PULE POR CIMA!", "HE IS GOING TO CHARGE! JUMP OVER HIM!") }); }
  get fora() { return this.vd <= 0; }
  noGelo() { return this.x > this.L[0] && this.x < this.L[1]; }
  levar(t, f, d) { if (this.est === "espera") return false; return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && this.est !== "espera") muniCai(this); super.passo(); }
  e_espera(dx, a, v, j) { if (j.x < this.A[0] + 150 || j.x > this.A[1] || !j.chao || j.est === "morto" || Math.abs(j.y - this.y0) > 90) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 900) e.morto = true; this.escondido = false; this.x = this.A[1] + this.f.corpo + 30; this.dir = -1; espera_(this, "entra"); Som.fx("smilo2"); }
  aoEntrar() { J.aviso(P("SMILODON! O TIGRE-DENTES-DE-SABRE. TRÊS VEZES MAIS FORTE QUE UM LEÃO.", "SMILODON! THE SABER-TOOTHED CAT. THREE TIMES STRONGER THAN A LION.")); }
  escolhe(a) { return [["salto", "pata", "cisca"], ["salto", "cisca", "salto", "pata"], ["cisca", "salto", "pata", "salto"]][this.furia][this.seq % (this.furia ? 4 : 3)]; }
  aoRugir() { if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item((J.trava[0] + J.trava[1]) / 2, J.cam.y + 10, 0, { cai: 1 })); } }
  escorrega() { espera_(this, "liso"); Som.fx("smilo2"); if (!this.disse) { this.disse = 1; J.aviso(P("ESCORREGOU NO GELO! ATÉ TIGRE CAI. AGORA!", "HE SLIPPED ON THE ICE! EVEN TIGERS FALL. NOW!")); } }
  e_salto(dx, a, v, j) { const K = Math.round(36 / v), t = this.t; if (t < K) { this.vx = 0; this.encara(dx, 6); this.grav(); if (t === 3) Som.fx("smilo2", .4); return; } if (t === K) { this.vy = -5; this.vx = lim(dx / 36, -4.8, 4.8); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; this.y -= 2; Som.fx("smilo", .5); } this.grav(); if (this.toca(42, 52) && j.ferir(this.f.dano, this.x, true)) this.vx *= .4; if (this.chao && t > K + 5) { J.trem(6); poDo(this.x, this.y - 4, 12, 2.2); if (this.noGelo()) this.escorrega(); else espera_(this, "cansa"); } }
  q_salto() { const K = Math.round(36 / (vel_() * (1 + this.furia * .09))); return this.t < K ? 13 : 14; }
  e_liso(dx, a, v, j) { if (this.t === 1) this.vx = this.dir * 3.4; this.vx = aprox(this.vx, 0, .035); this.grav(); this.an += .5; if (this.t % 5 === 0) cacoDo(this.x + this.dir * 30, this.y - 3, 2, 1.4); if (Math.abs(this.vx) < .3 || this.t > 90 || this.x < this.A[0] + 80 || this.x > this.A[1] - 80) { espera_(this, "tonta"); this.t = [0, 20, 40][J.dif]; } }
  q_liso() { return this.t >> 2 & 1 ? 12 : 16; }
  e_pata(dx, a, v, j) { const k = Math.round(26 / v), t = this.t, R = this.furia ? 2 : 1; if (this.n2 == null || t === 1 && !this.rep) this.n2 = 0; if (t < k - 6) { this.encara(dx, 8); this.vx = a > 74 ? this.dir * 2 : 0; this.an += .12; } else this.vx = t < k + 5 ? this.dir * 2 : 0; this.grav(); if (t === k) { Som.fx("lanca"); Som.fx("asa", .3); } const q = dx * this.dir; if (t >= k && t < k + 9 && q > -10 && q < 76 + j.mw && j.y > this.y - 56) j.ferir(10, this.x, true); if (t > k + 22) { if (++this.n2 < R && a < 150) { this.rep = 1; espera_(this, "pata"); } else { this.rep = 0; this.n2 = 0; espera_(this, "cansa"); } } }
  q_pata() { const k = Math.round(26 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 10 : this.t < k + 14 ? 15 : 8; }
  e_corre(dx, a, v, j) {
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .24; if (this.t % 7 === 0) { poDo(this.x - this.dir * 40, this.y - 3, 4, 1.6); Som.fx("passo", .08); } if (Math.abs(dx - this.dir * 10) < 40 + j.mw && j.y > this.y - 30) j.ferir(this.f.dano, this.x, true);
    const L = this.f.corpo, fim = this.dir < 0 ? this.x <= J.trava[0] + L + 24 : this.x >= J.trava[1] - L - 24; if (fim) { this.vx = 0; espera_(this, "cansa"); poDo(this.x + this.dir * 40, this.y - 6, 16, 2.6); Som.fx("areia"); } else if (this.noGelo() && this.t > 14 && this.furia && dx * this.dir < -40) this.escorrega();
  }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [60, 48, 40][J.dif]) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : 12; }
  dormiuD() { J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new Item(this.x - this.dir * 60, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 40, J.cam.y + 10, 1, { cai: 1 })); J.aviso(P("DORMIU. DE PERTO, PARECE UM GATINHO DE 300 QUILOS.", "ASLEEP. UP CLOSE, HE LOOKS LIKE A 700-POUND KITTEN.")); }
}

// ------------------------------------------------------------------ Cryolophosaurus: o grito que derruba o teto
class PontaDo { // ponta de gelo que o grito solta, com a marca no chão
  constructor(x, y, d) { Object.assign(this, { x, Y: y, y: -999, vy: 0, t: -(d || 0), proj: true, sempre: true }); }
  passo() { const t = ++this.t; if (t < 46) return; if (t === 46) this.y = J.cam.y - 40; this.vy = Math.min(5.6, this.vy + .2); this.y += this.vy; const j = J.jog; if (Math.abs(j.x - this.x) < 7 + j.mw && this.y + 40 > j.y - j.alt && this.y < j.y && j.est !== "morto") { j.ferir(8, this.x); this.y = this.Y; } if (this.y + 40 >= this.Y) { this.morto = true; Som.fx("vidro", .3); cacoDo(this.x, this.Y - 6, 12, 2.8); } }
  desenhar(c) { const x = this.x - c.x, y = this.Y - c.y, t = this.t; if (t < 0) return; if (!V.tinta) { const w = Math.min(13, 4 + t * .2), k = V.c; k.globalAlpha = .5; k.fillStyle = "#0c2c54"; k.fillRect(Math.round(x - w), Math.round(y - 2), Math.round(w * 2), 3); k.globalAlpha = 1; if (t < 46 && J.t & 4) txt("!", x, y - 24, "verm", 1, "c"); } if (t >= 46) spr("coisg", 3, x, this.y - c.y, false, { topo: true }); }
}
class CachoDo { // cacho enorme de gelo no teto. Cai em cima de quem estiver embaixo, até do dono da casa
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, ch: o.chao, est: "pende", t: 0, hp: 3, vy: 0, tr: 0, largo: true, sempre: true, cachoD: 1, mw: 30, alt: 90 }); }
  get baixo() { return this.y + 92; }
  partes() { return this.est === "pende" ? [[this.x, this.y + 88, 30, 84]] : []; }
  levar(t, f) { if (this.est !== "pende") return false; this.hp -= Math.min(3, f) * (t === "fogo" ? 2 : 1); this.tr = 8; cacoDo(this.x + sorte(-20, 20), this.y + 40, 4, 1.8); Som.fx("gelo", .3); if (this.hp <= 0) this.solta(); return true; }
  solta() { if (this.est !== "pende") return; this.est = "treme"; this.t = 0; Som.fx("estalo"); }
  passo() {
    this.t++; if (this.tr > 0) this.tr--; if (this.est === "treme") { this.tr = 2; if (this.t > 22) { this.est = "cai"; this.vy = 0; } return; }
    if (this.est === "cai") { this.vy = Math.min(7, this.vy + .32); this.y += this.vy; const j = J.jog, b = J.chefe; if (b && b.cryoD && !this.deu && b.vd > 0 && b.est !== "entra" && Math.abs(b.x + b.dir * 16 - this.x) < 74 && this.baixo > b.y - 100) { this.deu = 1; b.soterra(this); return this.quebra(b.y - 60); } if (Math.abs(j.x - this.x) < 28 + j.mw && this.baixo > j.y - j.alt && this.y < j.y && j.est !== "morto") j.ferir(9, this.x, true); if (this.baixo >= this.ch) this.quebra(this.ch - 10); return; }
    if (this.est === "foi" && this.t > [520, 600, 680][J.dif]) { this.est = "pende"; this.t = 0; this.y = this.y0; this.hp = 3; this.deu = 0; this.novo = 40; Som.fx("gelo", .2); } if (this.novo > 0) this.novo--;
  }
  quebra(y) { this.est = "foi"; this.t = 0; J.trem(10); Ctl.vibra(100); Som.fx("vidro"); Som.fx("quebra"); for (let i = 0; i < 4; i++) cacoDo(this.x + (i - 1.5) * 18, y, 12, 4); }
  desenhar(c) { if (this.est === "foi") return; const x = this.x - c.x + (this.tr ? (J.t & 2 ? 1 : -1) : 0), y = this.y - c.y; spr("obj_domob", 6, x, y, false, { topo: true, alfa: this.novo > 0 ? 1 - this.novo / 44 : 1 }); }
}
class EspDo { // lasca de gelo que sobe do chão, depois do aviso
  constructor(x, y, d) { Object.assign(this, { x, y, t: -(d || 0), proj: true, sempre: true }); }
  passo() { const t = ++this.t, j = J.jog; if (t === 32) { Som.fx("gelo", .3); cacoDo(this.x, this.y - 6, 8, 2.4); } if (t > 32 && t < 56 && Math.abs(j.x - this.x) < 7 + j.mw && j.y > this.y - 32 && j.est !== "morto") j.ferir(8, this.x); if (t > 80) this.morto = true; }
  desenhar(c) { const t = this.t, x = this.x - c.x, y = this.y - c.y; if (t < 0) return; const k = V.c; if (t < 32) { if (!V.tinta) { k.fillStyle = t & 4 ? "#ffffff" : "#2c6ca4"; for (let i = -9; i <= 9; i += 6) k.fillRect(Math.round(x + i), Math.round(y - 2 - (t + i & 3)), 3, 2); } return; } const h = t < 38 ? (t - 32) / 6 : t > 66 ? Math.max(0, 1 - (t - 66) / 14) : 1; k.save(); k.beginPath(); k.rect(x - 30, y - 90, 60, 91); k.clip(); k.translate(Math.round(x), Math.round(y + 2 + (1 - h) * 44)); k.scale(1, -1); spr("coisg", 3, 0, 0, false, { topo: true }); k.restore(); }
}
class CryoDo extends Chefao {
  constructor(x, y, o) { super(x, y, "cryo", { caiu: P("O CRYOLOPHOSAURUS DORMIU! E O DOMO FICOU EM SILÊNCIO.", "THE CRYOLOPHOSAURUS IS ASLEEP! AND THE DOME WENT QUIET.") }); Object.assign(this, { y0: y, B: o.B.map(q => q * T), C: null, cryoD: 1, calma: 46, margem: 80, semCauda: 1, lascas: GELO_D, largo: true, sempre: true, seq: -1, olho: .8, avisoCorre: P("ELE VAI CORRER! SUBA NA PEDRA E PULE POR CIMA!", "HE IS GOING TO CHARGE! GET ON THE ROCK AND JUMP OVER!") }); }
  acorda() { super.acorda(); if (!this.C) this.C = this.B.map(x => J.novo(new CachoDo(x, this.y0 - 212, { chao: this.y0 }))); }
  partes() { const e = this.est, d = this.dir; if (e === "entra") return []; return e === "grito" ? [[this.x, this.y, 44, 96], [this.x + d * 34, this.y - 60, 22, 92]] : [[this.x, this.y, 50, 88], [this.x + d * 68, this.y - (e === "tonta" || e === "folego" ? 20 : 56), 30, 54]]; }
  levar(t, f, d) { if (/folego|neve/.test(this.est) && this.vd > 0) { const E = this.est, T0 = this.t; this.est = "volta"; if (/flash|rede/.test(t)) { this.est = E; return true; } const ok = super.levar(t, f, d); if (this.est === "volta") { this.est = E; this.t = T0; } return ok; } return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && !/entra|espera/.test(this.est)) muniCai(this); super.passo(); }
  soterra() { this.vd = Math.max(1, this.vd - 5); this.pisca = 8; espera_(this, "neve"); Som.fx("cryo2"); if (!this.disseN) { this.disseN = 1; J.aviso(P("O GELO DO TETO CAIU NELE! AGORA!", "THE ICE FROM THE CEILING FELL ON HIM! NOW!")); } }
  escolhe(a) { const L = [["grito", "rabo", "cisca"], ["pisao", "grito", "cisca", "rabo", "bote"], ["grito", "bote", "pisao", "cisca", "rabo"]][this.furia], n = L[this.seq % L.length]; if (n === "rabo" && a > 190) return "bote"; return n; }
  aoEntrar() { J.aviso(P("CRYOLOPHOSAURUS! O PREDADOR DA ANTÁRTIDA, COM TOPETE E TUDO.", "CRYOLOPHOSAURUS! THE HUNTER OF ANTARCTICA, HAIRDO AND ALL.")); }
  aoRugir() { const m = (J.trava[0] + J.trava[1]) / 2; if (this.furia >= 1 && !this.deu) { this.deu = 1; J.novo(new Item(m, J.cam.y + 10, 7, { cai: 1 })); J.novo(new Item(m + 40, J.cam.y + 4, 0, { cai: 1 })); } if (this.furia === 2 && !this.deu2) { this.deu2 = 1; J.novo(new Item(m - 40, J.cam.y + 10, 1, { cai: 1 })); J.novo(new Item(m - 80, J.cam.y + 4, 7, { cai: 1 })); } }
  e_grito(dx, a, v, j) { // enche o peito, grita para cima e o teto despenca. Depois fica sem ar
    const K = Math.round(34 / v), F = K + 58, t = this.t; this.vx = 0; this.grav(); if (t < K) { this.encara(dx, 8); if (t % 6 === 0) J.fx(0, this.x + this.dir * 90 + sorte(-10, 20) * this.dir, this.y - sorte(70, 110), { cor: "#ffffff", tam: 2, vx: -this.dir * 1.4, vy: 0, g: 0, vida: 20 }); return; }
    if (t === K) { Som.fx("cryo"); J.trem(12); Ctl.vibra(220); if (!this.disseG) { this.disseG = 1; J.aviso(P("O GRITO DERRUBA O GELO DO TETO! SAIA DAS MARCAS.", "HIS SCREAM SHAKES THE ICE LOOSE! STAY OFF THE MARKS.")); } this.chuvaDe((x, i) => new PontaDo(x, this.y0, i * 13), 3 + this.furia); for (const c of this.C) if (c.est === "pende" && Math.abs(c.x - this.x - this.dir * 16) < 78) c.solta(); else if (c.est === "pende") c.tr = 50; }
    if (t < F && t % 8 === 0) J.trem(4); if (t > F) { espera_(this, "folego"); if (!this.disseF) { this.disseF = 1; J.aviso(P("FICOU SEM AR DE TANTO GRITAR!", "HE SCREAMED HIMSELF OUT OF BREATH!")); } }
  }
  q_grito() { return this.t < Math.round(34 / (vel_() * (1 + this.furia * .09))) ? 10 : 13; }
  e_folego() { this.vx = 0; this.grav(); if (this.t % 24 === 6) { for (let i = 0; i < 3; i++) J.fx(0, this.x + this.dir * 84, this.y - 40 + i * 3, { cor: "#ffffff", tam: 3, vx: this.dir * sorte(.4, 1), vy: -.2, g: 0, vida: 26 }); Som.fx("cryo2", .12); } if (this.t > [120, 96, 80][J.dif]) espera_(this, "anda"); }
  q_folego() { return this.dor > 0 ? 16 : 17; }
  e_neve() { this.vx = 0; this.grav(); if (this.t > [170, 140, 118][J.dif]) { espera_(this, "anda"); poDo(this.x, this.y - 60, 24, 3); } }
  q_neve() { return this.dor > 0 ? 16 : 17; }
  e_rabo(dx, a, v, j) { const k = Math.round(36 / v), t = this.t; if (t < k - 8) { this.encara(dx, 8); this.vx = a > 118 ? this.dir * 1.9 : 0; this.an += .1; } else this.vx = 0; this.grav(); if (t === 3) Som.fx("cryo2", .3); if (t === k) { Som.fx("lanca"); Som.fx("asa"); poDo(this.x + this.dir * 70, this.y - 6, 14, 2.6); } const q = dx * this.dir; if (t >= k && t < k + 10 && q > -30 && q < 118 + j.mw && j.y > this.y - 26) j.ferir(this.f.dano - 1, this.x, true); if (t > k + 34) espera_(this, "cansa"); }
  q_rabo() { const k = Math.round(36 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 10 : this.t < k + 20 ? 14 : 12; }
  e_pisao(dx, a, v, j) { const k = Math.round(42 / v), t = this.t; this.vx = 0; this.grav(); if (t < k - 10) this.encara(dx, 10); if (t === k) { J.trem(12); Ctl.vibra(130); Som.fx("estrondo"); Som.fx("gelo"); const X = this.x + this.dir * 40, A = J.trava; for (let i = 0; i < 4 + this.furia; i++) { const q = X + this.dir * (36 + i * 34); if (q > A[0] + 10 && q < A[1] - 10) J.novo(new EspDo(q, this.y0, i * 7)); } J.novo(new Abalo(this.x - this.dir * 30, this.y, -this.dir, { v: 2.5, vida: 60, dano: 9 })); if (a < 40 && j.y > this.y - 40) j.ferir(10, this.x, true); } if (t > k + 40) espera_(this, "cansa"); }
  q_pisao() { return this.t < Math.round(42 / (vel_() * (1 + this.furia * .09))) ? 9 : 15; }
  e_bote(dx, a, v, j) { const t = this.t, K = Math.round(36 / v); if (t < K) { this.vx = 0; this.encara(dx, 6); this.grav(); if (t === 3) Som.fx("cryo2"); return; } if (t === K) { this.vy = -4.6; this.vx = lim(dx / 36, -4.4, 4.4); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; this.y -= 2; } this.grav(); if (this.toca(44, 60) && j.ferir(this.f.dano, this.x, true)) this.vx *= .3; if (this.chao && t > K + 5) { J.trem(8); Som.fx("passo"); cacoDo(this.x, this.y - 4, 10, 2); espera_(this, "cansa"); } }
  q_bote() { return this.t < Math.round(36 / (vel_() * (1 + this.furia * .09))) ? 10 : 11; }
  e_corre(dx, a, v, j) { this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { cacoDo(this.x - this.dir * 20, this.y - 3, 3, 1.6); J.trem(2.5); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 20) < 56 + j.mw && j.y > this.y - 40) j.ferir(this.f.dano, this.x, true); const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L : this.x >= J.trava[1] - L) { espera_(this, "tonta"); this.t = [40, 64, 84][J.dif]; this.vx = -this.dir * 2; J.trem(11); Som.fx("quebra"); Som.fx("cryo2"); cacoDo(this.x + this.dir * (L - 8), this.y - 60, 24, 3.4); this.chuvaDe((x, i) => new PontaDo(x, this.y0, i * 14), 1 + this.furia); if (!this.disseE) { this.disseE = 1; J.aviso(P("NÃO CONSEGUIU FREAR NO GELO!", "HE COULD NOT STOP ON THE ICE!")); } } }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [70, 56, 46][J.dif]) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : 12; }
  desenhar(c) { super.desenhar(c); if (this.est === "grito" && !V.tinta) { const n = this.t - Math.round(34 / (vel_() * (1 + this.furia * .09))); if (n > 0) for (let i = 0; i < 3; i++) { const r = (n * 2.4 + i * 34) % 102; anel(this.x + this.dir * 42 - c.x, this.y - 156 - c.y, 8 + r, r < 60 ? "#ffffff" : "#8cc4ec"); } } }
}

Object.assign(CRIAR, {
  flocodo: e => new FlocoDo(e.X, e.Y, e), gelodo: e => new GeloDo(e.X, e.Y, e), ventido: e => new VentiDo(e.X, e.Y, e), pingdo: e => new PingDo(e.X, e.Y, e), blocodo: e => new BlocoDo(e.X, e.Y, e), parededo: e => new ParedeDo(e.X, e.Y, e), lajedo: e => new LajeDo(e.X, e.Y, e), trenodo: e => new TrenoDo(e.X, e.Y, e), pistado: e => new PistaDo(e.X, e.Y, e), podo: e => new PoDo(e.X, e.Y, e), montedo: e => new MonteDo(e.X, e.Y), platydo: e => new PlatyDo(e.X, e.Y, e), doedido: e => new DoediDo(e.X, e.Y, e),
  velndo: e => new VelnDo(e.X, e.Y, e), tocaiado: e => new TocaiaDo(e.X, e.Y, e), patinado: e => new PatinaDo(e.X, e.Y, e), pado: e => new PaDo(e.X, e.Y, e), vidado: e => new VidaDo(e.X, e.Y, e), smilodo: e => jaFoiDo(e, () => new SmiloDo(e.X, e.Y, e))
});

// ------------------------------------------------------------------ os fundos
const longeDo = LONGE_M([[140, 0, .7, .14], [620, 4, .7, .2], [700, 4, .66, .2], [1180, 0, .66, -.12], [1620, 4, .72, -.2]], null, 170, (X, y, q, e, v, t, x) => spr("fauna_domo", (q ? 4 : 0) + (t >> 4 & 1), X, y, v < 0, { esc: e }));
PECAS.domo = ["meio2_domo", [[2, 0, 77, 135]], [[86, 79, 75, 56]], [[168, 30, 67, 105]], [[242, 76, 105, 59]], [[357, 50, 88, 85]], [[454, 105, 94, 30]]];
{ const solta = ["solta", "domo", { v: .5, base: 158, vy: .85, vao: [80, 220] }];
  Object.assign(CENARIOS, { domo1: { chao: 60, l: [["pano", "pano_domo", { y: -28, vy: .04 }], ["faz", longeDo], ["nevoa", "rgba(224,240,252,.14)"], solta] }, domo2: { chao: 60, l: [["pano", "pano_gelo", { y: -28, vy: .04 }], ["nevoa", "rgba(120,150,230,.12)"], solta] } }); }

Object.assign(CONSTRUIR, {
  domo() {
    BlocoDo.disse = TrenoDo.disse = PlatyDo.disse = DoediDo.disse = BolaDo.disse = 0; const W = 452, H = 74, G = 60, A = 40, LUTA = [382, 430], SM = [198, 246], GE = [214, 230], m = new Mapa(W, H, "domo"); m.ini = [5, G]; m.fim = [444, G]; m.cor = ["#1c3454", "#6ca4d4", "#ffffff"]; m.cacos = GELO_D; m.quebra = "domo"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: GE[0], terra: "neve", cen: "domo1", p0: 0, p1: 318 }, { x0: GE[0], x1: GE[1], terra: "gelo", cen: "domo1", p0: 0, p1: 318 }, { x0: GE[1], x1: 318, terra: "neve", cen: "domo1", p0: 0, p1: 318 }, { x0: 318, x1: W, terra: "gelo", cen: "domo2", mescla: 60, tom: "#c4d0f8" }];
    m.metas = [[24, G], [44, 57], [62, G], [84, G], [98, G], [112, 58], [121, 58], [136, G], [146, 57], [152, 57], [166, 58], [180, 58], [190, G], [220, G], [250, G], [272, A], [276, A], [296, 48], [312, 56], [319, G], [332, G], [345, G], [356, G], [367, G], [378, G], [444, G, "arena"]];
    m.terreno([[0, G], [30, G], [36, 57], [50, 57], [56, G], [106, G]]).terreno([[106, 66], [128, 66]]).terreno([[128, G], [153, G]]).terreno([[153, 63], [183, 63]]).terreno([[183, G], [252, G], [272, A], [279, A], [291, 46]]).terreno([[291, 72], [301, 72]]).terreno([[301, 51], [319, G], [330, G]]).terreno([[330, 67], [342, 67]]).terreno([[342, G], [352, G]]).terreno([[352, 67], [362, 67]]).terreno([[362, G], [W, G]]);
    m.agua(330, 341, G + 2).agua(352, 361, G + 2); for (const a of m.aguas) a.cor = ["#0c2c5c", "#2c74b0", "#d8f4ff"];
    const morte = (x0, x1, y0, y1) => { for (let x = x0; x < x1; x++) for (let y = y0; y <= y1; y++) if (!m.g[m.i(x, y)]) m.per[m.i(x, y)] = 2; }; morte(106, 128, 64, 65); morte(153, 183, 62, 62); morte(291, 301, 66, 71);
    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), b = de("domob"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, aviso = (x, y, raio, a, c) => e("aviso", x, y, { raio, txt: P(a, c) }), vida = l => { for (const [q, x, y] of l) e("vidado", x, y, { k: q }); };
    const pinho = (x, y, v) => o(0, x, y + .15, { vira: v }), pedra = (x, y, v) => { o(1, x, y + .1, { vira: v }); nada(x, y - 3, 4); }, moita = (x, y) => o(7, x, y + .1), tora = (x, y) => { o(5, x, y + .1); nada(x, y - 2, 5); }, grade = (x, y, n) => m.plat(x, y, n, "domob");
    e("flocodo", 5, G, { n: 40 });

    // 1. a porta do domo
    b(2, 3, G + .1); aviso(7, G, 60, "NEVE? A GENTE ESTAVA NUMA SELVA HÁ DOIS MINUTOS!", "SNOW? WE WERE IN A JUNGLE TWO MINUTES AGO!"); it([[10, G, 0], [13, G, 11]]); pinho(9, G); pinho(15.4, G, 1); vida([["kulin", 18, G], ["kulin", 20, G], ["coruja", 14, 52]]); moita(21, G); e("compyr", 26, G, {}); b(4, 29.4, G + .1); it([[24, G, 11], [33, 58, 11]]);
    aviso(35, 57, 30, "OS MERCENÁRIOS FIZERAM UM INVERNO SÓ PARA GUARDAR BICHO DA ERA DO GELO.", "THE POACHERS BUILT A WINTER JUST TO KEEP ICE-AGE ANIMALS."); pinho(37, 57); pedra(41, 57); it([[41, 54, 11], [39, 57, 0]]); e("tocaiado", 47, 57, { fraco: 1 }); it([[50, 57, 11]]); vida([["cervo", 53, 58], ["cervo", 57, G]]);
    // 2. o acampamento
    pinho(60, G); e("pado", 66, G, { dir: -1 }); b(1, 73, G + .1); nada(73, G - 5, 6); it([[73, G - 5, 21], [70.6, G - 5, 11]]); e("blocodo", 80, G, { q: 7 }); aviso(78, G, 20, "TEM ALGUMA COISA CONGELADA AQUI DENTRO.", "THERE IS SOMETHING FROZEN IN HERE."); it([[62, G, 11], [77, G, 0]]); o(6, 87, G + .1); it([[84, G, 11], [90, G, 11]]); e("posto", 92, G); vida([["raposa", 94, G], ["coruja", 82, 50]]);
    e("blocodo", 97, G, { bicho: "velo" }); it([[100, G, 11]]); pinho(102, G, 1);
    // 3. os ventiladores
    aviso(104, G, 20, "VENTILADORES DO TAMANHO DE UMA CASA. ESPERE O VENTO PARAR.", "FANS AS BIG AS A HOUSE. WAIT FOR THE WIND TO STOP."); grade(108, 59, 4); e("lajedo", 114.4, 58, { w: 4 }); grade(118, 58, 4); e("lajedo", 124.6, 59, { w: 4 }); e("ventido", 133, G, { vira: 1 }); e("ventoto", 118, G, { x0: 105, x1: 130, f: -.7, per: 330, dura: 100 }); m.plat(110, 48, 14, "domob"); for (const x of [112.5, 117, 121.5]) e("pingdo", x, 49.4, {}); it([[110, 58, 11], [114.4, 57, 11], [120, 57, 0], [124.6, 58, 11], [130, G, 11]]);
    // 4. o tatu gigante e a ponte de carona
    e("posto", 137, G); e("doedido", 141, G, { r: 2 }); grade(143, 53, 5); it([[144, 53, 19], [146, 53, 11], [147, 53, 7]]); aviso(138, G, 26, "UM DOEDICURUS! O CASCO DELE É UM BELO DEGRAU.", "A DOEDICURUS! THAT SHELL MAKES A FINE STEP."); vida([["rino", 134, G], ["coruja", 144, 47]]);
    pedra(149, G); aviso(148, G, 26, "NEVE FOFA DE TRÊS METROS. QUEM PISAR SOME. MAS O PLATYBELODONTE PASSA!", "TEN FEET OF SOFT SNOW. STEP ON IT AND YOU ARE GONE. BUT THE PLATYBELODON CAN CROSS!"); e("platydo", 154.4, G + 2, { ate: 180.4, montes: [163, 172] }); e("podo", 168, G + .5, { x0: 153, x1: 183 }); e("montedo", 163, G + 1); e("montedo", 172, G + 1); it([[160, 53, 11], [168, 53, 11], [176, 53, 11]]); vida([["coruja", 166, 49]]); pinho(185, G);
    // 5. a clareira do tigre
    e("posto", 189, G); it([[187, G, 0], [191, G, 7], [193, G, 11]]); vida([["raposa", 194, G]]); pinho(SM[0] + .8, G); pinho(SM[0] + 4, G, 1); pinho(SM[1] - .8, G, 1); pinho(SM[1] - 4, G); moita(209, G); moita(236, G); e("gelodo", 222, G, { x0: GE[0], x1: GE[1], k: .11 }); e("smilodo", 236, G, { x0: SM[0], x1: SM[1], g0: GE[0], g1: GE[1] }); it([[218, G, 11], [226, G, 11]]);
    // 6. a subida e o trenó
    e("posto", 249, G); it([[251, G, 0], [257, 55, 11], [262, 50, 11], [267, 45, 11]]); e("velndo", 262, 50, { dir: -1, fraco: 1 }); pinho(270, 42); o(6, 273, A + .1); aviso(272, A, 30, "SUBA NO TRENÓ! A PONTE CAIU, MAS ELE PASSA VOANDO.", "HOP ON THE SLED! THE BRIDGE IS OUT, BUT IT FLIES RIGHT OVER."); e("trenodo", 277, A, { rota: [[277, A], [279, A], [303, 52], [319, G]] }); it([[284, 41.4, 11], [288, 43.4, 11], [296, 47.4, 11], [301, 49.6, 11], [307, 52.8, 11], [314, 56.4, 11]]); e("pistado", 287, 44, { q: 4 }); e("pistado", 304, 52.5, { q: 5 }); e("pistado", 314.8, 57.9, { q: 5 }); it([[274.4, A, 7], [304, 47.4, 11], [314.8, 52.8, 11]]);
    // 7. o lago congelado
    e("posto", 322, G); it([[324, G, 0], [326, G, 11]]); e("gelodo", 370, G, { x0: 324, x1: 382 }); aviso(325, G, 26, "AGORA É GELO PURO. DEMORA PARA PARAR!", "PURE ICE NOW. IT TAKES A WHILE TO STOP!"); e("lajedo", 333, G, { w: 4 }); m.plat(335, G, 3, "domo"); e("lajedo", 339.4, G, { w: 4 }); it([[333, 59, 11], [339.4, 59, 11]]); e("patinado", 347, G, { dir: -1, r: 4 }); it([[346, G, 0]]); e("lajedo", 354.4, G, { w: 4 }); e("lajedo", 359.4, G, { w: 4 }); it([[357, 58, 11]]);
    e("blocodo", 365, G, { q: 21 }); e("parededo", 372, G, { q: 11 }); e("compyr", 368, G, {}); e("blocodo", 377, G, { bicho: "comp" }); e("posto", 379.4, G); it([[375, G, 1], [380.4, G, 0]]); vida([["raposa", 364, G], ["coruja", 350, 51]]);
    // 8. a arena do grito
    pedra(394, G); pedra(418, G, 1); e("gelodo", 406, G, { x0: 383, x1: 431, k: .13 }); e("arena", LUTA[0], G, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefecryo", chefe: (x, y) => new CryoDo(x, y, { B: [391, 406, 421] }) }); it([[434, G, 11]]); b(7, 437, G + .1); aviso(435, G, 30, "UMA ESCADA PARA BAIXO, CHEIRO DE MAR E... AQUILO É UM SUBMARINO?", "STAIRS GOING DOWN, THE SMELL OF SEA AND... IS THAT A SUBMARINE?"); b(2, 446, G + .1); vida([["kulin", 440, G], ["kulin", 442, G]]); e("saida", 444, G, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
