// Jurassic Finds 3, fase 1: a Mata das Samambaias Gigantes. Queda do vórtex > ninho do ladrão > calicotério > ponte roída > caminhão-jaula tombado > carona no mamenquissauro > Estemmenossuco
"use strict";
const LASCA = ["#7a4c28", "#b07a44", "#4a2c14", "#d8a868"], FOLHAS_S = ["#2c7a34", "#57b04a", "#1c5428", "#9ad860"], TERRA_S = ["#5a3018", "#7c4826", "#3a1e0e", "#9a6a3c"], IRIS = ["#74ffe8", "#ff74ce", "#ffee74", "#74ceff", "#c890ff"];

// ------------------------------------------------------------------ os clássicos, de cor nova
class CompyR extends CompyE { // Compsognato roxo de topete verde
  constructor(x, y, o) { super(x, y, o); this.pele = "compyr"; }
  desenhar(c) { let q; if (this.preso) q = 11; else if (this.dorme > 0) q = 9; else if (this.tonto > 0) q = 8; else if (this.comendo) q = this.t % 40 < 26 ? 7 : 4; else if (!this.chao) q = 6; else if (this.arma > 0) q = this.arma % 12 < 7 ? 5 : 10; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 2) & 3; else q = this.t % 160 < 30 ? 10 : 4; this.ponto("compyr", q, c); }
}
class Velo extends RaptorN { // Velociraptor marfim de cabeça azul. Parado, de vez em quando olha para trás
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { cor: "velo" })); }
  get v1() { return "velo"; } get v2() { return "velo2"; }
  desenhar(c) { if (!this.fora && this.est === "ronda" && this.chao && !(this.ruge > 0) && Math.abs(this.vx) < .2 && this.t % 260 > 190) return this.ponto("velo", 19, c); super.desenhar(c); }
}
class Tocaia { // samambaia que balança antes do Velociraptor saltar de dentro dela. Olhos amarelos piscam no escuro das folhas
  constructor(x, y, o) { Object.assign(this, { x, y, o, t: Math.random() * 200 | 0, est: 0, naFrente: true, largo: true, raio: (o.raio || 6) * T }); }
  passo() {
    this.t++; const j = J.jog; if (this.est === 0) { if (Math.abs(j.x - this.x) < this.raio && Math.abs(j.y - this.y) < 60 && j.est !== "morto" && !J.calmos) { this.est = 1; this.t = 0; Som.fx("palha"); } return; }
    if (this.est !== 1) return; if (this.t % 9 === 0) Som.fx("palha", .1); if (this.t % 5 === 0) J.fx(0, this.x + sorte(-18, 18), this.y - sorte(20, 44), { cor: escolha(FOLHAS_S), tam: 2, vx: sorte(-1, 1), vy: -1.2, g: .08, vida: 30 });
    if (this.t > 42 / vel_()) { this.est = 2; this.t = 0; const n = this.o.n || 1; for (let i = 0; i < n; i++) { const e = J.novo(new Velo(this.x + i * 12, this.y - 4, { dir: Math.sign(j.x - this.x) || -1, fraco: this.o.fraco, casa: 22 })); Object.assign(e, { est: "salta", t: 0, vy: -4.6 - i * .4, vx: lim((j.x - this.x) / 30, -3.4, 3.4), chao: false, viu: true }); } Som.fx("velo"); jorra(this.x, this.y - 24, 16, 2.6, FOLHAS_S, { tam: 2, vida: 44 }); }
  }
  desenhar(c) {
    const s = this.est === 1 ? Math.round(Math.sin(this.t * .9) * 2.4) : 0, x = this.x - c.x, y = this.y - c.y + 3; spr("obj_samam", 4, x - 15 - s, y, true); spr("obj_samam", 4, x + 15 + s, y);
    if (this.est === 0 && this.t % 190 < 22 && !V.tinta) { const k = V.c; k.fillStyle = "#1a1206"; k.fillRect(Math.round(x) - 7, Math.round(y) - 25, 13, 5); k.fillStyle = this.t % 190 > 9 && this.t % 190 < 12 ? "#1a1206" : "#ffd834"; k.fillRect(Math.round(x) - 5, Math.round(y) - 24, 3, 3); k.fillRect(Math.round(x) + 2, Math.round(y) - 24, 3, 3); }
  }
}

// ------------------------------------------------------------------ Epidexipteryx: o ladrãozinho. Rouba dardo, para longe para rir e guarda tudo num ninho
class NinhoR {
  constructor(x, y, o) { Object.assign(this, { x, y, n: 0, premio: (o && o.premio) || [11], largo: true, sempre: true, t: 0 }); }
  passo() {
    this.t++; const j = J.jog; if (Math.abs(j.x - this.x) > 26 || Math.abs(j.y - this.y) > 30 || !j.muni) return;
    if (!this.aberto) { this.aberto = 1; Som.fx("finds"); J.pontos += 2; J.aviso(this.n ? P("O NINHO DO LADRÃO! SEUS DARDOS ESTAVAM AQUI, E TEM MAIS COISA!", "THE THIEF'S NEST! YOUR DARTS WERE HERE, AND THERE IS MORE!") : P("O NINHO DO LADRÃO! OLHA QUANTA COISA ELE JUNTOU!", "THE THIEF'S NEST! LOOK AT EVERYTHING HE COLLECTED!")); this.premio.forEach((q, i) => J.novo(new Item(this.x - 18 + i * 20, this.y - 44 - i * 6, q, { cai: 1 }))); }
    if (this.n > 0) { j.muni[0] = Math.min(ARMAS[0].max, j.muni[0] + this.n); this.n = 0; Som.fx("item"); }
  }
  desenhar(c) { spr("obj_samam3", 1, this.x - c.x, this.y - c.y + 4); if (!this.aberto && this.t % 80 < 8) spr("fx", 9, this.x - c.x + Math.sin(this.t) * 12, this.y - c.y - 14, false, { esc: .5 }); }
}
class Epi extends Bicho {
  constructor(x, y) { super(x, y, 7, 20, 1); Object.assign(this, { raioR: 46, semZ: false, leva: 0, folga: 0, sempre: true }); }
  larga() { if (!this.leva) return; this.leva = 0; J.novo(new Item(this.x, this.y - 8, 0, { cai: 1 })); J.pontos++; J.aviso(P("PEGOU O LADRÃO! ELE LARGOU OS DARDOS.", "GOT THE THIEF! HE DROPPED THE DARTS.")); }
  anda(d, v) { this.dir = d; this.vx = d * v; if (this.chao && (this.parede || this.beira(d))) this.vy = -5; this.grav(); this.an += Math.abs(this.vx) * .1; }
  passo() {
    if (this.base()) { if (this.dorme > 0) this.larga(); return; } const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (!this.leva && e !== "ri" && this.isca(150)) return;
    if (e === "ri") { this.vx = 0; this.dir = Math.sign(dx) || 1; this.grav(); if (this.t % 24 === 1 && a < 260) Som.fx("epi", .2); if (this.t > 54 || (this.leva && a < 64)) espera_(this, this.leva ? "foge" : "ronda"); return; }
    if (e === "foge") {
      const N = this.ninho && !this.ninho.morto ? this.ninho : this.ninho = J.ents.filter(q => q instanceof NinhoR).sort((p, q) => Math.abs(p.x - this.x) - Math.abs(q.x - this.x))[0], nx = N ? N.x : this.ini; if (Math.abs(nx - this.x) < 12 || this.t > 900) { if (N) N.n += this.leva; this.leva = 0; this.folga = J.t + 900; this.ini = this.x; espera_(this, "ri"); return; }
      this.corrida = (this.corrida || 0) + 1; this.anda(Math.sign(nx - this.x), 2.45 * v); if (this.corrida > 90 && a > 96 && this.chao) { this.corrida = 0; espera_(this, "ri"); } return;
    }
    if (e === "espia") { this.vx = 0; this.dir = Math.sign(dx) || 1; this.grav(); if (this.t > 30 / v) espera_(this, "bote"); return; }
    if (e === "bote") {
      this.anda(a > 6 ? Math.sign(dx) : this.dir, 2.5 * v); if (this.toca(9, 26) && j.est !== "morto" && !J.fimT) {
        const n = j.muni ? Math.min(6, Math.floor(j.muni[0] / 2)) : 0; if (n < 1) { this.folga = J.t + 600; espera_(this, "ri"); return; } j.muni[0] -= n; this.leva = n; this.corrida = 0; espera_(this, "foge"); Som.fx("lanca"); Som.fx("epi", .1); Ctl.vibra(40); J.fx(9, j.x, j.y - 24, { vida: 8, esc: .7 });
        J.aviso(P("O EPIDEXIPTERYX ROUBOU SEUS DARDOS! ELE PARA PARA RIR: É A HORA!", "THE EPIDEXIPTERYX STOLE YOUR DARTS! HE STOPS TO LAUGH: THAT IS YOUR CHANCE!")); return;
      } if (this.t > 190 || a > 280) { this.folga = J.t + 260; espera_(this, "ronda"); } return;
    }
    if (J.t > this.folga && this.t > 40 && j.muni && j.muni[0] >= 4 && this.ve(140, 54)) { espera_(this, "espia"); this.vy = -2.4; this.chao = false; Som.fx("epi", .3); return; } this.ronda(.7);
  }
  desenhar(c) { let q; const e = this.est, m = Math.floor(this.an * 1.7); if (this.dorme > 0) q = 11; else if (this.tonto > 0) q = 10; else if (e === "ri") q = this.leva ? 8 : this.t % 20 < 12 ? 9 : 4; else if (e === "espia") q = 9; else if (e === "bote" && Math.abs(J.jog.x - this.x) < 40) q = 5; else if (!this.chao) q = this.leva ? 6 : 5; else if (Math.abs(this.vx) > .2) q = this.leva ? 6 + (m & 1) : m & 3; else q = 4; this.ponto("epi", q, { x: c.x, y: c.y - (e === "ri" && this.t % 16 < 6 ? -2 : 1) }); if (e === "ri" && this.leva && !V.tinta && !this.fora) txt(P("HÁ HÁ!", "HA HA!"), this.x - c.x, this.y - c.y - 42 + (this.t >> 3 & 1), "ouro", 0, "c"); }
}

// ------------------------------------------------------------------ Incisivosaurus: dentes de coelho, rói tudo o que é de madeira
class Inci extends Bicho {
  constructor(x, y, o) { super(x, y, 9, 26, 1.6); Object.assign(this, { raioR: 40, folga: 0 }); if (o && o.dir) this.dir = o.dir; }
  zangar() { if (this.est === "ronda" && !this.fora) espera_(this, "flagra"); }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, v = vel_(), e = this.est; if (e === "ronda" && this.isca(150)) return;
    if (e === "flagra") { this.vx = 0; this.dir = Math.sign(dx) || 1; this.grav(); if (this.t === 1) Som.fx("inci", .2); if (this.t > 34 / v) { espera_(this, "bica"); this.vy = -3.5; this.vx = lim(dx / 26, -2.8, 2.8); this.chao = false; Som.fx("lanca", .2); } return; }
    if (e === "bica") { this.grav(); if (this.toca(10, 26) && j.ferir(9, this.x)) this.vx *= -.4; if (this.chao && this.t > 4) espera_(this, "volta"); return; }
    if (e === "volta") { this.vx = 0; this.grav(); if (this.t > 52 / v) { espera_(this, "ronda"); this.folga = J.t + 110; } return; }
    if (J.t > this.folga && this.ve(82, 44) && this.chao) { espera_(this, "flagra"); return; } if (this.pausa > 0 && this.t % 26 === 0 && Math.abs(dx) < 220) Som.fx("estalo", .3); this.ronda(.65);
  }
  desenhar(c) { let q; const e = this.est; if (this.dorme > 0) q = 11; else if (this.tonto > 0) q = 10; else if (e === "roe") q = 5 + (this.t >> 2 & 1); else if (e === "flagra") q = this.t < 16 ? 7 : 8; else if (e === "bica" || !this.chao) q = 9; else if (e === "volta") q = 4; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 1.9) & 3; else q = 5 + (this.t >> 3 & 1); this.ponto("inci", q, { x: c.x, y: c.y - 1 }); }
}
class Tabua { // uma tábua da ponte: cede um pouco com o peso e cai quando a corda arrebenta
  constructor(x, y, p, i) { Object.assign(this, { x, y, y0: y, ponte: p, i, pw: 16, pa: 0, dx: 0, dy: 0, vy: 0, g: 0, t: 0, plataforma: true, largo: true }); }
  passo() { if (this.atravessa) { this.dy = 0; if (this.y > this.y0 + 380) return; this.vy += .24; this.y += this.vy; this.g += this.i & 1 ? .07 : -.06; return; } const al = this.y0 + (J.jog.plat === this ? 3 : 0), y = this.y; this.y += (al - this.y) * .25; this.dy = this.y - y; }
  cai() { this.atravessa = true; this.vy = .4; Som.fx("quebra", .12); for (let i = 0; i < 4; i++) J.fx(0, this.x + sorte(-14, 14), this.y, { cor: escolha(LASCA), tam: 2, vx: sorte(-1, 1), vy: -sorte(.4, 2), g: .15, vida: 36 }); }
  desenhar(c) {
    if (this.y > this.y0 + 300) return; const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), tr = this.ponte.on === 1 && !this.atravessa && this.ponte.perto(this) ? (J.t + this.i & 2 ? 1 : 0) : 0; if (x < -40 || x > V.W + 40) return; k.save(); k.translate(x, y + tr); if (this.g) k.rotate(this.g);
    for (let i = 0; i < 4; i++) { const X = -16 + i * 8, v = ruido1(this.i * 5.3 + i * 2.1); k.fillStyle = "#1c1008"; k.fillRect(X, -1, 8, 7); k.fillStyle = v > .66 ? "#a87a48" : v > .3 ? "#8c6036" : "#74502c"; k.fillRect(X + 1, 0, 6, 5); k.fillStyle = v > .5 ? "#d0a468" : "#b88c54"; k.fillRect(X + 1, 0, 6, 1); if (v < .24) { k.fillStyle = "#57a03c"; k.fillRect(X + 1, -1, 5, 2); } } k.fillStyle = "#3a2412"; k.fillRect(-16, 2, 32, 1); k.restore();
  }
}
class Ponte { // ponte de corda. Quando a gente passa do começo, o Incisivosaurus sai da moita e rói: as tábuas caem atrás de quem corre. Um dardo nele segura a ponte
  constructor(x, y, o) {
    Object.assign(this, { x0: o.x0 * T, x1: o.x1 * T, y, x: (o.x0 + o.x1) * T / 2, on: 0, t: 0, fr: 0, largo: true, sempre: true, longe: true }); this.L = this.x1 - this.x0; const n = Math.round(this.L / 32); this.tab = [];
    for (let i = 0; i < n; i++) this.tab.push(J.novo(new Tabua(this.x0 + 16 + i * 32, y + this.barriga(16 + i * 32), this, i)));
  }
  barriga(d) { const u = d / this.L; return Math.round(4 * u * (1 - u) * 12); }
  perto(b) { return b.x - this.x0 < this.fr + 90; }
  segura() { if (this.on !== 1) return; this.on = 2; Som.fx("vida"); J.pontos += 3; J.aviso(P("BOA! A CORDA AGUENTOU.", "NICE! THE ROPE HELD.")); J.novo(new Item(J.jog.x + J.jog.dir * 40, J.jog.y - 60, 11, { cai: 1 })); }
  passo() {
    const j = J.jog; if (!this.on) { if (j.plat && j.plat.ponte === this && j.x > this.x0 + 92) { this.on = 1; this.t = 0; this.inci = J.novo(new InciP(this.x0 - 14, this.y, this)); J.aviso(P("ELE ESTÁ ROENDO A CORDA! CORRA, OU ACERTE ELE!", "HE IS GNAWING THE ROPE! RUN, OR HIT HIM!")); } return; }
    if (this.on !== 1) return; this.t++; if (this.t < 76) return; this.fr += [1.25, 1.55, 1.75][J.dif]; if (this.t % 10 === 0) J.trem(1.4); for (const b of this.tab) if (!b.atravessa && b.x - this.x0 < this.fr) b.cai(); if (this.fr > this.L) { this.on = 3; if (j.x > this.x1 - 20 && j.y < this.y + 20) { J.aviso(P("PASSOU POR UM FIO!", "THAT WAS CLOSE!")); J.pontos += 2; } }
  }
  desenhar(c) { // as duas cordas de apoio e os tirantes
    const k = V.c, X = d => Math.round(this.x0 + d - c.x), Y = d => Math.round(this.y + this.barriga(d) - c.y), a0 = Math.max(0, this.on ? this.fr : 0); if (X(this.L) < -40 || X(0) > V.W + 40) return;
    for (let d = Math.ceil(a0 / 32) * 32; d <= this.L; d += 32) { const x = X(d), y = Y(d); if (x < -4 || x > V.W + 4) continue; k.fillStyle = "#1c1008"; k.fillRect(x - 1, y - 24, 3, 25); k.fillStyle = "#c8a468"; k.fillRect(x, y - 24, 1, 25); }
    for (let d = a0; d < this.L; d += 4) { const x = X(d), u = (d % 32) / 32, y = Y(d) - 25 + Math.round(4 * u * (1 - u) * 4); if (x < -6 || x > V.W + 6) continue; k.fillStyle = "#1c1008"; k.fillRect(x, y - 1, 4, 4); k.fillStyle = d % 8 < 4 ? "#e0c088" : "#a88450"; k.fillRect(x, y, 4, 2); }
    if (this.on === 3 || this.on === 1 && this.fr > 60) { const x = X(this.L) - 3, y = Y(this.L); k.fillStyle = "#a88450"; for (let i = 0; i < 60; i += 3) k.fillRect(x + Math.round(Math.sin(i * .12 + J.t * .03) * 2), y + i, 2, 2); }
    spr("obj_samam2", 3, X(0) - 4, Y(0) + 4); spr("obj_samam2", 3, X(this.L) + 4, Y(this.L) + 4, true);
  }
}
class InciP extends Inci {
  constructor(x, y, p) { super(x, y - 2); Object.assign(this, { ponte: p, sempre: true, dir: 1, est: "roe", vy: -3, chao: false }); this.res = 1; Som.fx("inci"); jorra(x, y - 14, 10, 2, FOLHAS_S, { tam: 2, vida: 34 }); }
  passo() { if (this.est !== "roe") return super.passo(); if (this.base()) { if (this.dorme > 0) this.ponte.segura(); this.est = "roe"; if (this.ponte.on !== 1) this.est = "ronda"; return; } this.vx = 0; this.dir = 1; this.grav(); if (this.t % 12 === 0) { Som.fx("estalo", .15); J.fx(0, this.x + 14, this.y - 16, { cor: escolha(LASCA), tam: 2, vx: sorte(-1, 1), vy: -1.4, g: .14, vida: 24 }); } if (this.ponte.on === 3) { this.est = "ronda"; this.t = 0; } }
}

// ------------------------------------------------------------------ mansos
class Psit { // Psittacosaurus: rebanho manso. Quem fica parado perto ganha um presente desenterrado
  constructor(x, y, o) { Object.assign(this, { x, y, dir: (o && o.dir) || 1, x0: x - ((o && o.r) || 4) * T, x1: x + ((o && o.r) || 4) * T, premio: o && o.q, t: Math.random() * 300 | 0, an: 0, pausa: Math.random() * 160 | 0, foge: 0, calmo: 0, largo: true, mw: 24, alt: 34, fala: 0 }); }
  levar(t) { if (ESPECIAL.test(t)) return false; if (this.foge <= 0) { this.foge = 150; this.dir = Math.sign(this.x - J.jog.x) || 1; Som.fx("psit"); J.aviso(P("CALMA! ESSE É MANSO!", "EASY! THIS ONE IS GENTLE!")); } return t === "dardo"; }
  passo() {
    this.t++; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), m = J.mapa, p = m.piso(lim(this.x, 2, m.w * T - 3), this.y - 26, this.y + 40, false, true); if (p != null) this.y += lim(p - this.y, -5, 5);
    if (this.foge > 0) { this.foge--; const n = this.x + this.dir * 2.5; if (n < this.x0 - 90 || n > this.x1 + 90) this.dir *= -1; this.x += this.dir * 2.5; this.an += .13; return; }
    if (this.t % 20 === 0) { const r = J.ents.find(e => e instanceof RaptorN && !e.fora && Math.abs(e.x - this.x) < 130 && Math.abs(e.y - this.y) < 50); if (r) { this.foge = 110; this.dir = Math.sign(this.x - r.x) || 1; Som.fx("psit", 2); return; } }
    if (this.feliz > 0) { this.feliz--; if (this.feliz === 40 && this.premio != null) { J.novo(new Item(this.x + this.dir * 26, this.y - 14, this.premio, { cai: 1 })); jorra(this.x + this.dir * 26, this.y - 4, 10, 2, TERRA_S, { tam: 2, vida: 30 }); this.premio = null; J.pontos++; J.aviso(P("O PSITACOSSAURO DESENTERROU UM PRESENTE!", "THE PSITTACOSAURUS DUG UP A GIFT!")); } return; }
    if (a < 62 && Math.abs(j.y - this.y) < 40 && Math.abs(j.vx) < .3) { this.dir = Math.sign(dx) || 1; if (++this.calmo > 34 && this.premio != null) { this.feliz = 110; this.calmo = -300; Som.fx("psit"); } return; } if (this.calmo > 0) this.calmo = 0; else if (this.calmo < 0) this.calmo++;
    if (this.pausa > 0) this.pausa--; else { this.x += this.dir * .45; this.an += .03; if (this.x < this.x0 || this.x > this.x1) { this.dir *= -1; this.x = lim(this.x, this.x0, this.x1); this.pausa = 160; } else if (this.t % 280 === 0) this.pausa = 200; } if (a < 220 && this.t % 700 === 350) Som.fx("psit", 5);
  }
  desenhar(c) { let q; if (this.foge > 0) q = this.foge > 136 ? 7 : Math.floor(this.an * 2) & 3; else if (this.feliz > 0) q = this.feliz > 74 ? 6 : this.feliz > 36 ? 5 : 6; else if (this.calmo > 0) q = 4; else if (this.pausa > 0) q = this.pausa % 200 > 60 ? 5 : 4; else q = Math.floor(this.an * 2.4) & 3; spr("psit", q, this.x - c.x, this.y - c.y + 2, this.dir < 0); if (this.premio != null && this.calmo > 0 && !V.tinta) txt("...", this.x - c.x, this.y - c.y - 46, "ouro", 0, "c"); }
}
class PsitF { // em disparada, fugindo do que vem lá da frente
  constructor(x, y, i) { Object.assign(this, { x, y, t: 0, an: i * .7, largo: true, sempre: true }); }
  passo() { this.t++; this.x -= 3.5; this.an += .17; const m = J.mapa, p = m.piso(lim(this.x, 2, m.w * T - 3), this.y - 40, this.y + 60, false, true); if (p != null) this.y += lim(p - this.y, -6, 6); if (this.t % 9 === 0) J.fx(14, this.x + 12, this.y - 2); if (this.t % 26 === 0) Som.fx("trote", .12); if (this.t > 330) this.morto = true; }
  desenhar(c) { spr("psit", Math.floor(this.an * 2) & 3, this.x - c.x, this.y - c.y + 2, true); }
}
class Debandada {
  constructor(x, y) { Object.assign(this, { x, y, largo: true }); }
  passo() { const j = J.jog; if (j.x < this.x || Math.abs(j.y - this.y) > 90) return; this.morto = true; J.trem(8); Som.fx("estem"); for (let i = 0; i < 7; i++) J.novo(new PsitF(J.cam.x + V.W + 60 + i * 44 + sorte(0, 20), this.y, i)); J.aviso(P("ELES ESTÃO FUGINDO DE ALGUMA COISA GRANDE...", "THEY ARE RUNNING FROM SOMETHING BIG...")); }
  desenhar() { }
}
const COLO = { baixo: 46, alto: 108, dx: 0 }; // altura do colo do calicotério sentado e de pé
class Chali { // Chalicotherium sentado, comendo. Quem sobe no colo ganha elevador: ele se ergue até o galho
  constructor(x, y, o) { Object.assign(this, { x, y, dir: (o && o.dir) || 1, t: 0, k: 0, fica: 0, susto: 0, plataforma: true, largo: true, pw: 20, pa: COLO.baixo, dx: 0, dy: 0 }); }
  levar(t) { if (ESPECIAL.test(t)) return false; if (this.susto <= 0) { this.susto = 90; Som.fx("chali"); J.aviso(P("CALMA! ESSE É MANSO!", "EASY! THIS ONE IS GENTLE!")); } return t === "dardo"; }
  passo() {
    this.t++; const j = J.jog, em = j.plat === this, era = this.k; if (this.susto > 0) this.susto--; if (em) this.fica = 130; else if (this.fica > 0) this.fica--; this.k = lim(this.k + (this.fica > 0 && !this.susto ? .016 : -.012), 0, 1); if (era === 0 && this.k > 0) { Som.fx("chali"); J.trem(2); }
    this.pa = COLO.baixo + (COLO.alto - COLO.baixo) * this.k * this.k * (3 - 2 * this.k); if (!em && Math.abs(j.x - this.x) < 260 && this.t % 560 === 280) Som.fx("chali", 5);
  }
  desenhar(c) { const k = this.k, q = this.susto > 0 ? 9 : k < .14 ? this.t % 420 > 340 ? 8 : 5 : k < .62 ? 6 : 7; spr("chali", q, this.x - c.x, this.y - c.y + 3, this.dir < 0); if (k === 0 && !this.susto && !V.tinta && (J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) < 240) txt(P("SUBA!", "HOP ON!"), this.x - c.x, this.y - c.y - 96, "ouro", 1, "c"); }
}
const CABECA_M = { topo: 6, dx: 34 }; // onde a cabeça do mamenquissauro fica no desenho: pixels abaixo do topo, e para a frente do meio
class MamenE extends Elevador { // o pescoço do mamenquissauro atravessa o abismo: vá em cima da cabeça dele
  constructor(x, y, o) { super(x, y, o); Object.assign(this, { pw: 22, largo: true, sempre: true, lado: 1 }); this.fundo_ = 1; }
  passo() { if (!this.vai) { this.dx = this.dy = 0; if (J.jog.plat !== this) return; this.vai = 1; } const x = this.x; this.t++; const k = lim((1 - Math.cos(this.t / this.per * Math.PI * 2)) / 2 * 1.16 - .08, 0, 1); this.x = this.x0 + this.ax * k; this.dx = this.x - x; this.dy = 0; if (Math.abs(this.dx) > .3) this.lado = Math.sign(this.dx); if (J.jog.plat === this && !this.oi) { this.oi = 1; Som.fx("mamen"); J.aviso(P("SEGURA! O MAMENQUISSAURO ESTÁ DANDO CARONA.", "HANG ON! THE MAMENCHISAURUS IS GIVING YOU A RIDE.")); } if (Math.abs(J.jog.x - this.x) < 300 && this.t % 620 === 200) Som.fx("mamen", 6); }
  desenhar(c) { const A = window.ARTE.spr.mamen; if (!A) return; const q = J.jog.plat === this ? 1 : (this.t >> 6) % 3 === 2 ? 2 : 0, f = A[q] || A[0]; spr("mamen", q, this.x - c.x - CABECA_M.dx, this.y - c.y + f[3] - CABECA_M.topo); }
}
// ------------------------------------------------------------------ enfeites vivos
class Caih { // Caihong: o arco-íris de penas. Exibe o peito e plana para longe quando a gente chega
  constructor(x, y, o) { Object.assign(this, { x, y, dir: (o && o.dir) || -1, t: Math.random() * 200 | 0, largo: true, naFrente: true }); }
  passo() { this.t++; const j = J.jog; if (!this.voa) { this.dir = Math.sign(j.x - this.x) || 1; if (Math.abs(j.x - this.x) < 66 && Math.abs(j.y - this.y) < 80) { this.voa = 1; this.t = 0; this.dir = 1; Som.fx("caih"); } return; } if (this.t > 10) { this.x += this.dir * 2.5; this.y += Math.sin(this.t * .06) * .9 - .5; if (this.t % 3 === 0) J.fx(0, this.x - this.dir * 14, this.y - 6 + sorte(-4, 4), { cor: escolha(IRIS), tam: 2, vx: -this.dir * .3, vy: .2, g: .01, vida: 34 }); } if (this.t > 300) this.morto = true; }
  desenhar(c) { const t = this.t, q = this.voa ? t < 10 ? 3 : 4 + (Math.floor(t / (t % 90 > 50 ? 20 : 6)) & 3) : t % 260 > 200 ? 2 : t % 260 > 130 ? 1 : 0; spr("caih", q, this.x - c.x, this.y - c.y + 2, this.dir < 0); if (!this.voa && t % 34 < 4 && !V.tinta) { V.c.fillStyle = IRIS[(t / 34 | 0) % 5]; V.c.fillRect(Math.round(this.x - c.x + Math.sin(t) * 9), Math.round(this.y - c.y - 14 + Math.cos(t * 3) * 6), 2, 2); } }
}
class BesouroS { // besourinho de metal: caminha, e levanta voo com um risco de luz
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, dir: 1, t: Math.random() * 100 | 0, cor: (o && o.q) || 0, largo: true }); }
  passo() { this.t++; if (this.voa) { this.x += this.dir * 2 + Math.sin(this.t * .3); this.y -= 1.5 + Math.sin(this.t * .2); if (this.t > 160) this.morto = true; return; } if (Math.abs(J.jog.x - this.x) < 34 && Math.abs(J.jog.y - this.y) < 40) { this.voa = 1; this.t = 0; this.dir = Math.sign(this.x - J.jog.x) || 1; Som.fx("inseto", .3); return; } if (this.t % 120 < 70) this.x += this.dir * .25; if (Math.abs(this.x - this.x0) > 26) this.dir = Math.sign(this.x0 - this.x); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), C = [["#0c4a34", "#34ce84", "#ceffe0"], ["#4a0c3a", "#d8489c", "#ffd0f0"], ["#4a340c", "#e0a02c", "#fff0b0"]][this.cor]; k.fillStyle = "#0a0a10"; k.fillRect(x - 4, y - 5, 8, 5); k.fillStyle = C[1]; k.fillRect(x - 3, y - 5, 6, 3); k.fillStyle = C[0]; k.fillRect(x - 3, y - 2, 6, 1); k.fillStyle = C[2]; k.fillRect(x - 2 + (this.t >> 4 & 3), y - 5, 2, 1); if (this.voa) { k.fillStyle = "rgba(230,250,255,.7)"; k.fillRect(x - 5, y - 8 - (this.t & 1) * 2, 4, 3); k.fillRect(x + 1, y - 8 - (this.t & 1) * 2, 4, 3); } }
}
class CoguS { // cogumelo-mola
  constructor(x, y) { Object.assign(this, { x, y, t: 0, mola: true, plataforma: true, pw: 21, pa: 47, dx: 0, dy: 0, largo: true }); }
  lanca(j) { Object.assign(j, { vy: -8.4, plat: null, chao: false, coiote: 0, pre: 0, impulso: true, cogu: this.x }); this.t = 34; Som.fx("mola"); jorra(this.x, this.y - 46, 8, 1.8, ["#fff4e0", "#ffd8b0", "#ff7460"], { tam: 2, vida: 34 }); }
  passo() { CaixaSurpresa.prototype.passo.call(this); }
  desenhar(c) { const a = this.t > 0 ? Math.sin(this.t * .7) * this.t * .008 : Math.sin(J.t * .05) * .01, k = V.c; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y + 3)); k.scale(1 + a, 1 - a); spr("obj_samam", 5, 0, 0); k.restore(); }
}
class Vortex { // por onde a turma caiu: fecha devagar, com a luz pulsando
  constructor(x, y) { Object.assign(this, { x, y, t: 0, largo: true, sempre: true, fundao: true }); }
  passo() { if (++this.t === 1) { Som.fx("ventania"); } if (this.t > 190) { this.morto = true; J.fx(10, this.x, this.y, { vida: 14 }); Som.fx("luz"); } if (this.t % 4 === 0) { const a = Math.random() * 6.28, r = 60; J.fx(0, this.x + Math.cos(a) * r, this.y + Math.sin(a) * r * .6, { cor: escolha(FAISCA), tam: 2, vx: -Math.cos(a) * 2, vy: -Math.sin(a) * 1.2, g: 0, vida: 26 }); } }
  desenhar(c) {
    if (V.tinta) return; const k = V.c, K = lim((192 - this.t) / 90, 0, 1), p = Fenda.forca(this.t), x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); k.save(); k.globalCompositeOperation = "lighter";
    for (let i = 0; i < 7; i++) { k.globalAlpha = (.16 + .3 * p) * (1 - i * .1); k.fillStyle = ["#0a5a54", "#0f8274", "#18a890", "#34d0b4", "#74f0d8", "#c0fff0", "#ffffff"][i]; k.beginPath(); k.ellipse(x, y, (62 - i * 9) * K, (38 - i * 5.4) * K, 0, 0, 6.3); k.fill(); }
    k.globalAlpha = .8; for (let b = 0; b < 3; b++) for (let i = 0; i < 26; i++) { const r = (6 + i * 2.5) * K, a = b * 2.094 + i * .17 - this.t * .09; k.fillStyle = i < 9 ? "#ffffff" : i < 18 ? "#a8ffec" : "#3ad8bc"; k.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * .6), 2, 2); } k.restore(); halo(x, y, Math.round((44 + p * 26) * K), "#74ffe8");
  }
}

// ------------------------------------------------------------------ Estemmenosuchus, o chefe: corre de chifre baixo e fica preso no tronco
class Torrao { // bolota de terra com raiz
  constructor(x, y, vx, vy, d) { Object.assign(this, { x, y, vx, vy, d: d || 9, t: 0, proj: true }); }
  passo() { this.t++; this.vy += .17; this.x += this.vx; this.y += this.vy; const j = J.jog; if (this.t > 3 && Math.abs(j.x - this.x) < 8 + j.mw && this.y > j.y - j.alt && this.y - 8 < j.y && j.ferir(this.d, this.x)) this.fim(); else if (this.t > 6 && J.mapa.cheio(this.x, this.y + 4) || this.t > 200) this.fim(); }
  fim() { this.morto = true; Som.fx("areia", .1); jorra(this.x, this.y - 2, 9, 2.2, TERRA_S, { tam: 2, vida: 30 }); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y), g = this.t >> 2 & 1; k.fillStyle = "#1c0e06"; k.fillRect(x - 7, y - 6, 14, 12); k.fillRect(x - 5, y - 8, 10, 16); k.fillStyle = "#7c4826"; k.fillRect(x - 6, y - 5, 12, 10); k.fillStyle = "#a86c3c"; k.fillRect(x - 4 + g * 2, y - 5, 5, 4); k.fillStyle = "#5a3018"; k.fillRect(x - 2, y + 1, 6, 3); k.fillStyle = "#57b04a"; k.fillRect(x - 5, y - 8, 9, 2); }
}
class Tora { // tora que ele arranca com o chifre: pule por cima
  constructor(x, y, dir, v) { Object.assign(this, { x, y, dir, v, t: 0, proj: true, a: 0 }); }
  passo() { this.t++; this.x += this.dir * this.v; this.a += this.dir * this.v / 14; const m = J.mapa, p = m.piso(lim(this.x, 2, m.w * T - 3), this.y - 20, this.y + 24, false, true), j = J.jog; if (p != null) this.y = p; if (this.t % 14 === 0) { Som.fx("rola", .1); J.fx(14, this.x - this.dir * 12, this.y - 2, { vida: 12 }); } if (Math.abs(j.x - this.x) < 11 + j.mw * .7 && j.y > this.y - 21 && j.y < this.y + 8 && j.ferir(11, this.x - this.dir * 6)) return this.fim(); if (J.trava && (this.x < J.trava[0] + 6 || this.x > J.trava[1] - 6) || this.t > 420) this.fim(); }
  fim() { this.morto = true; Som.fx("quebra", .1); jorra(this.x, this.y - 12, 16, 3, LASCA, { tam: 3, vida: 44 }); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y) - 13; for (const [r, q] of [[15, "#1c0e06"], [14, "#5a3a1c"], [11, "#c89458"], [8, "#a8743c"], [6, "#d8a868"], [3, "#8a5a2c"]]) { k.fillStyle = q; for (let i = -r; i <= r; i++) { const w = Math.round(Math.sqrt(r * r - i * i)); k.fillRect(x - w, y + i, w * 2, 1); } } k.fillStyle = "#57a03c"; for (let i = 0; i < 4; i++) { const a = this.a + i * .34; k.fillRect(Math.round(x + Math.cos(a) * 13) - 2, Math.round(y + Math.sin(a) * 13) - 2, 5, 4); } k.fillStyle = "#3a2210"; for (let i = 0; i < 9; i += 2) k.fillRect(Math.round(x + Math.cos(this.a + 2) * i), Math.round(y + Math.sin(this.a + 2) * i), 2, 2); }
}
class Coluna { // o tronco gigante: aguenta três chifradas; na terceira, quebra e tomba para fora da clareira
  constructor(x, y, o) { Object.assign(this, { x, y, lado: o.lado, premio: o.premio || [0], n: 0, t: 0, est: "pe", bate: 0, largo: true, sempre: true }); }
  golpe() { this.n++; this.bate = 20; const f = this.n >= 3; Som.fx("quebra"); for (let i = 0; i < 26; i++) J.fx(0, this.x + sorte(-70, 70), this.y - 190 + sorte(-20, 20), { cor: escolha(FOLHAS_S), tam: 2 + (i & 1), vx: sorte(-.6, .6), vy: sorte(.2, 1.4), g: .02, vida: sorte(60, 110) | 0 }); if (f) { espera_(this, "cai"); Som.fx("arvorecr"); J.aviso(P("O TRONCO RACHOU! DESTE LADO ELE NÃO PRENDE MAIS.", "THE TRUNK CRACKED! HE WILL NOT GET STUCK ON THIS SIDE ANYMORE.")); } return f; }
  passo() { this.t++; if (this.bate > 0) this.bate--; if (this.est === "cai" && this.t === 74) { this.est = "toco"; J.trem(13); Som.fx("estrondo"); Ctl.vibra(160); this.premio.forEach((q, i) => J.novo(new Item(this.x - this.lado * (70 + i * 26), J.cam.y + 10, q, { cai: 1 }))); } }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y + 5; if (x < -240 || x > V.W + 240) return; const s = this.bate > 0 ? (this.bate >> 1 & 1 ? 2 : -2) : 0; if (this.est === "pe") return spr("obj_samam2", 5, x + s, y, this.lado > 0); spr("obj_samam2", 6, x, y, this.lado > 0); if (this.est !== "cai") return;
    const f = window.ARTE.spr.obj_samam2[5], k = V.c, h = 128, u = this.t / 74; k.save(); k.translate(Math.round(x), Math.round(y - f[3] + h)); k.rotate(this.lado * u * u * 1.5); if (this.lado > 0) k.scale(-1, 1); k.drawImage(IMT("obj_samam2"), f[0], f[1], f[2], h, -(f[2] >> 1), -h, f[2], h); k.restore();
  }
}
FERA.estem = { mw: 40, alt: 76, res: 1e9, v: 1.35, cor: 4, dano: 14, cab: [74, 56], corpo: 88, vida: [70, 118, 122], couro: .75, voz: "estem", voz2: "estem2", nome: P("ESTEMMENOSSUCO", "ESTEMMENOSUCHUS"), q: CHQ };
class Estem extends Chefao {
  constructor(x, y) { super(x, y, "estem", { caiu: P("O ESTEMMENOSSUCO DORMIU! DÁ PARA OUVIR O MAR LOGO ALI.", "THE ESTEMMENOSUCHUS IS ASLEEP! YOU CAN HEAR THE SEA JUST AHEAD.") }); Object.assign(this, { seq: 5, calma: 76, semCauda: 1, margem: 112, lascas: LASCA, avisoCorre: P("ELE VAI INVESTIR! PULE POR CIMA NA HORA CERTA!", "HE IS GOING TO CHARGE! JUMP OVER HIM AT THE RIGHT MOMENT!") }); }
  partes() { const p = super.partes().slice(0, 2); if (this.est === "preso") p[1] = [this.x + this.dir * 62, this.y - 4, 34, 60]; return p; }
  levar(t, f, d) { if (this.est === "preso") { this.est = "volta"; const ok = super.levar(t, f, d); if (this.est === "volta") this.est = "preso"; return ok; } return super.levar(t, f, d); }
  escolhe() { return [["cisca", "chifra", "pisa", "cisca", "cava"], ["cisca", "tora", "cisca", "pisa", "cava"], ["tora", "cisca", "cava", "cisca", "pisa"]][this.furia][this.seq % 5]; }
  aoRugir() { const [a, b] = J.trava, m = (a + b) / 2; if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item(J.jog.x < m ? b - 190 : a + 190, J.cam.y + 16, 7, { cai: 1 })); J.novo(new Item(m, J.cam.y + 10, 0, { cai: 1 })); J.novo(new Item(m + 60, J.cam.y + 4, 20, { cai: 1 })); J.aviso(P("AGORA ELE ARRANCA TORAS DO CHÃO! PULE!", "NOW HE RIPS LOGS OUT OF THE GROUND! JUMP!")); } if (this.furia === 2 && !this.deu2) { this.deu2 = 1; J.novo(new Item(m, J.cam.y + 10, 1, { cai: 1 })); J.novo(new Item(m - 60, J.cam.y + 4, 18, { cai: 1 })); J.aviso(P("ELE FICOU FURIOSO! AGORA SÃO DUAS INVESTIDAS SEGUIDAS!", "HE IS FURIOUS! NOW HE CHARGES TWICE IN A ROW!")); } }
  passo() { if (this.vd > 0 && !/entra|espera/.test(this.est)) muniCai(this); super.passo(); }
  e_corre(dx, a, v, j) {
    this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .2; if (this.t % 9 === 0) { J.fx(14, this.x - this.dir * 34, this.y - 2); J.trem(3); Som.fx("passo", .1); } if (this.t > 2 && this.toca(this.mw + 12, 30)) j.ferir(this.f.dano, this.x, true);
    const C = J.ents.find(e => e instanceof Coluna && e.est === "pe" && (e.x - this.x) * this.dir > 0 && Math.abs(e.x - this.x) < this.f.corpo + 38), [A, B] = J.trava || [-1e9, 1e9], M = this.margem + 2; if (!C) { if (this.dir < 0 ? this.x <= A + M : this.x >= B - M) { espera_(this, "tonta"); this.t = 60; this.vx = 0; J.trem(11); Som.fx("pedra"); jorra(this.x + this.dir * 84, this.y - 40, 16, 3, LASCA, { tam: 3, vida: 46 }); } return; } this.vx = 0; this.x = C.x - this.dir * (this.f.corpo + 36); J.trem(12); Ctl.vibra(150); jorra(C.x - this.dir * 40, this.y - 60, 20, 3.2, LASCA, { tam: 3, vida: 50 });
    if (C.golpe()) { espera_(this, "tonta"); this.t = 20; return; } espera_(this, "preso"); if (!this.disse) { this.disse = 1; J.aviso(P("O CHIFRE PRENDEU NO TRONCO! ATIRE AGORA!", "HIS HORNS ARE STUCK IN THE TRUNK! SHOOT NOW!")); }
  }
  e_preso() { this.vx = 0; this.grav(); if (this.t % 22 === 0) { Som.fx("caixa", .1); J.fx(0, this.x + this.dir * 86, this.y - 62, { cor: escolha(LASCA), tam: 2, vx: -this.dir * sorte(.4, 1.6), vy: -1.6, g: .15, vida: 30 }); } if (this.t > [132, 112, 94][this.furia]) { espera_(this, "solta"); Som.fx("estem2"); J.trem(5); } }
  q_preso() { return this.t % 30 < 15 ? 20 : 21; }
  e_solta(dx) { this.vx = this.t < 16 ? -this.dir * 2.6 : 0; this.grav(); if (this.t < 30) return; if (this.furia === 2 && !this.dobro) { this.dobro = 1; this.dir = Math.sign(dx) || this.dir; espera_(this, "cisca"); this.t = 14; return; } this.dobro = 0; espera_(this, "anda"); }
  q_solta() { return this.t < 16 ? 23 : 8; }
  e_chifra(dx, a, v, j) { // cabeçada para cima: quem está perto voa; quem está longe leva um torrão (ou uma tora, quando ele está bravo)
    const k = Math.round(36 / v), t = this.t; if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("estem2"); } this.vx = t > k - 6 && t < k + 4 ? this.dir * 2.2 : 0; this.grav(); if (t < k && t % 10 === 0) J.fx(14, this.x + this.dir * 70, this.y - 3);
    if (t === k) { Som.fx("lanca"); J.trem(6); const X = this.x + this.dir * 92; jorra(X, this.y - 6, 16, 3.4, TERRA_S, { tam: 3, vida: 40 }); if ((j.x - this.x) * this.dir > 0 && a < 118 && j.y > this.y - 60) { if (j.ferir(13, this.x, true)) j.vy = -5; } if (this.est === "tora") J.novo(new Tora(X, this.y, this.dir, 2.5 * v)); else { const n = 44, D = lim(a - 92, 30, 300); J.novo(new Torrao(X, this.y - 30, this.dir * D / n, -(.17 * n / 2) + 10 / n)); } } if (t > k + 34) espera_(this, "volta");
  }
  q_chifra() { const k = Math.round(36 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 10 : this.t < k + 16 ? 15 : 12; }
  e_cava(dx, a, v, j) { // cava com as mãos e joga três torrões: ande entre as sombras
    this.vx = 0; this.grav(); const t = this.t, k = Math.round(40 / v); if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("estem2", .5); } if (t < k + 30 && t % 8 === 0) { J.fx(14, this.x + this.dir * 72, this.y - 3); Som.fx("areia", .2); jorra(this.x + this.dir * 72, this.y - 4, 3, 2.4, TERRA_S, { tam: 2, vida: 26 }); }
    for (let i = 0; i < 3; i++) if (t === k + i * 13) { const X = this.x + this.dir * 72, al = j.x + (i - 1) * 46, n = 50 + i * 4; J.novo(new Torrao(X, this.y - 16, (al - X) / n, -(.17 * n / 2) - .1)); Som.fx("cospe", .1); } if (t > k + 62) espera_(this, "volta");
  }
  q_cava() { return this.t % 16 < 9 ? 22 : 10; }
  desenhar(c) { if (this.est === "preso" && this.t & 8 && !V.tinta && !this.escondido) txt("!", this.x - c.x, this.y - c.y - 116, "ouro", 2, "c"); super.desenhar(c); }
}
Estem.prototype.e_tora = Estem.prototype.e_chifra; Estem.prototype.q_tora = Estem.prototype.q_chifra;

Object.assign(CRIAR, {
  compyr: e => new CompyR(e.X, e.Y, e), velo: e => new Velo(e.X, e.Y, e), tocaia: e => new Tocaia(e.X, e.Y, e), epi: e => new Epi(e.X, e.Y), ninhor: e => new NinhoR(e.X, e.Y, e), inci: e => new Inci(e.X, e.Y, e), ponte: e => new Ponte(e.X, e.Y, e), psit: e => new Psit(e.X, e.Y, e), debandada: e => new Debandada(e.X, e.Y), chali: e => new Chali(e.X, e.Y, e),
  mamene: e => new MamenE(e.X, e.Y, e), caih: e => new Caih(e.X, e.Y, e), besouro: e => new BesouroS(e.X, e.Y, e), cogus: e => new CoguS(e.X, e.Y), vortex: e => { const v = new Vortex(e.X, e.Y); if (J.ponto) v.morto = true; return v; }, coluna: e => new Coluna(e.X, e.Y, e)
});

// ------------------------------------------------------------------ o fundo: pescoços de mamenquissauro acima das copas, bem devagar
const PESCOCOS = [[250, 1, .62], [640, 0, .5], [1010, 1, .7], [1420, 1, .56], [1790, 0, .66], [2230, 1, .6], [2600, 0, .52]];
Object.assign(CENARIOS, {
  samam: { chao: 40, l: [["pano", "pano_samam", { y: -30, vy: .06 }], ["faz", (C, cam, t, sobe) => { const A = window.ARTE.spr.mamen; if (!A) return; const era = V.tom; V.tom = "#9cc4bc"; for (const [x, d, e] of PESCOCOS) { const X = x - cam.x * .3 + Math.sin(t * .004 + x) * 10, q = Math.floor(t / 90 + x) % 7 === 3 ? 2 : Math.floor(t / 90 + x) % 7 === 5 ? 3 : 0; if (X > -90 && X < V.W + 90) spr("mamen", q, X, 208 + sobe * .2 + Math.sin(t * .011 + x) * 4, !d, { esc: e }); } V.tom = era; }], ["nevoa", "rgba(150,214,196,.13)"], ["solta", "samam", { v: .46, base: 160, vy: .5, vao: [26, 104] }]] },
  toras: { chao: 33, l: [["pano", "pano_toras", { y: -26, vy: .1 }]] }
});
PECAS.samam = ["meio2_samam", [[3, 0, 97, 145]], [[100, 12, 55, 133]], [[161, 17, 40, 128]], [[204, 74, 116, 71]], [[325, 68, 86, 77]], [[390, 0, 118, 63], [412, 63, 55, 82], [467, 63, 39, 27]], [[467, 90, 83, 55], [506, 62, 44, 28]]];

Object.assign(CONSTRUIR, {
  samam() {
    const W = 580, H = 54, A = 40, B = 36, C = 26, G = 33, D = 33, E = 19, LUTA = [500, 552], m = new Mapa(W, H, "samam"); m.ini = [8, 30]; m.fim = [571, D]; m.cor = ["#0c3a3c", "#2c8a84", "#c8f8e8"]; m.cacos = LASCA; m.quebra = "samam"; m.suave = 1; m.semPeixe = 1;
    m.trechos = [{ x0: 0, x1: 484, terra: "samam", cen: "samam" }, { x0: 484, x1: W, terra: "samam", cen: "toras", mescla: 160 }];
    m.metas = [[30, 39], [60, A], [80, B], [112, 38], [128, B], [150, B], [184, C], [203, C], [243, C], [284, G], [302, 25], [326, G], [356, E], [382, E], [420, E], [447, 27], [466, 27], [490, D], [571, D, "arena"]];
    // 1. a clareira onde o vórtex largou a turma, e a subida
    m.terreno([[0, A], [18, A], [20, 39], [30, 39], [32, A], [46, A]]).terreno([[46, A + 4], [50, A + 4]]).terreno([[50, A], [64, A], [68, B], [84, B], [88, 38], [112, 38], [116, B], [130, B]]); m.espinho(46, 49, A + 3).fosso(46, 49, A);
    // 2. os galhos roídos, a clareira do calicotério e o paredão
    m.fosso(130, 143, B).terreno([[144, B], [178, B]]).terreno([[178, C], [206, C]]);
    // 3. a garganta da ponte de corda
    m.terreno([[206, 42], [240, 42]]).vau(211, 233, 41, 1); m.escalar(237, C + 1, 41, 3).plat(237, C, 3, "samam");
    // 4. a descida até o caminhão tombado
    m.terreno([[240, C], [262, C], [276, G], [352, G]]).terreno([[352, E], [386, E]]); solido(m, 297, 25, 11, 8);
    // 5. o abismo do mamenquissauro, a descida e o vão do cipó
    m.fosso(386, 415, E).terreno([[416, E], [422, E], [426, 23], [436, 23], [444, 27], [450, 27]]).fosso(450, 461, 27).cipo(451, 460, 22).terreno([[462, 27], [470, 27], [482, D], [W, D]]);

    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), s2 = de("samam2"), s3 = de("samam3"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, galho = (x, y, w) => m.plat(x, y, w, "samam");
    const pedra = (x, y) => { o(1, x, y); nada(x, y - 3, 4); }, tronco = (x, y, q) => { o(2, x, y, q); nada(x, y - 2, 6); }, caixote = (x, y) => { s2(4, x, y); nada(x, y - 2, 2); }, mato = (y, ...l) => { for (const x of l) o(4, x, y, { frente: 1, vira: x % 2 > 1 }); }, arv = (y, ...l) => { for (const x of l) o(0, x, y, { vira: x % 2 > 1 }); };

    // 1. a queda
    e("vortex", 8, 27); s3(7, 13, A); e("aviso", 9, A, { raio: 60, txt: P("QUE LUGAR É ESTE? AS SAMAMBAIAS SÃO MAIORES QUE UMA CASA...", "WHAT IS THIS PLACE? THE FERNS ARE BIGGER THAN A HOUSE...") }); arv(A, 2.4, 17.6, 40.4); o(7, 5, A); o(7, 43.4, A); s3(3, 21, 39); s3(4, 26.4, 39); mato(A, 1, 15, 35, 45); e("besouro", 11.6, A, { q: 0 }); e("besouro", 36, A, { q: 1 });
    it([[18, A, 0], [25, 39, 17], [37, A, 0], [44.6, A, 19]]); for (const [x, y, c] of [[24, 39, 1], [27.6, 39, 1], [34, A, 0]]) e("compyr", x, y, { come: c }); e("psit", 41, A, { r: 2, q: 9 }); e("caih", 30, 39);
    tronco(56, A); s3(5, 48, A + 4.2); it([[56, A - 2, 11], [48, A - 3, 17]]); e("compyr", 58.6, A, {}); e("compyr", 61.4, A, {}); arv(A, 52.6); o(7, 62.6, A);
    // o cogumelo-mola e os galhos altos
    arv(B, 70.4, 91); e("aviso", 71, B, { raio: 34, txt: P("ESSE COGUMELO PARECE UMA CAMA ELÁSTICA. PULE EM CIMA DELE!", "THAT MUSHROOM LOOKS LIKE A TRAMPOLINE. JUMP ON IT!") }); e("cogus", 77, B); galho(80, B - 8, 7); galho(89, B - 9, 6); galho(97, B - 7, 6); it([[83, B - 8, 11], [92, B - 9, 17], [100, B - 7, 1]]); e("caih", 86, B - 8); e("caih", 94, B - 9); m.obj(6, 83.4, B - 7.6, { topo: 1 }); m.obj(6, 99.6, B - 6.6, { topo: 1 });
    e("velo", 83, B, { fraco: 1, dir: -1 }); mato(B, 73.6, 81.4); mato(38, 90, 104, 110); o(7, 87.6, 38); pedra(95, 38); it([[95, 35, 0], [90.6, 38, 20]]); e("compyr", 98.6, 38, {}); e("posto", 102, 38);
    // o ladrão e o ninho dele
    e("epi", 109, 38); e("ninhor", 124, B, { premio: [11, 0, 5] }); s3(3, 121, B); s3(3, 126.6, B, { vira: 1 }); arv(B, 118.6); o(7, 128.4, B); e("aviso", 104.6, 38, { raio: 30, txt: P("CUIDADO COM A MUNIÇÃO: TEM LADRÃO DE PENAS POR AQUI!", "WATCH YOUR AMMO: THERE IS A FEATHERED THIEF AROUND!") });

    // 2. os galhos que o Incisivosaurus já roeu
    e("quebra", 133.4, B - 1, { w: 3 }); e("quebra", 137.6, B - 3, { w: 3 }); e("quebra", 141.4, B - 1, { w: 3 }); it([[137.6, B - 5, 17]]); e("inci", 147, B, { dir: -1 }); e("besouro", 145.6, B, { q: 2 });
    // a clareira dos mansos
    e("posto", 149, B); arv(B, 152, 164.6); for (const [x, q] of [[155, 0], [159, 17], [163.6, 7]]) e("psit", x, B, { r: 3, q, dir: x > 158 ? -1 : 1 }); s3(0, 161.4, B); s3(4, 157, B); mato(B, 151, 160, 167); e("aviso", 153, B, { raio: 34, txt: P("PSITACOSSAUROS! SÃO MANSOS. FIQUE PARADO PERTO DE UM DELES.", "PSITTACOSAURS! THEY ARE GENTLE. STAND STILL NEXT TO ONE.") });
    e("chali", 174.6, B, { dir: 1 }); m.obj(6, 179.4, C + .3, { topo: 1 }); e("aviso", 169.6, B, { raio: 30, txt: P("UM CALICOTÉRIO! SUBA NO COLO DELE: ELE SE ERGUE ATÉ O GALHO.", "A CHALICOTHERIUM! CLIMB ON HIS LAP: HE STANDS UP TO REACH THE BRANCHES.") }); it([[172, B, 0]]);
    // o alto do paredão: os Velociraptors caçando
    arv(C, 187, 199.4); mato(C, 180.6, 190, 201); e("velo", 191, C, { dir: -1, fraco: 1 }); e("tocaia", 197, C, { raio: 5.4 }); it([[183, C, 0], [194, C, 9]]); e("caih", 186, C); e("posto", 202.4, C);

    // 3. a ponte de corda, com a água lá embaixo
    e("ponte", 222, C, { x0: 206, x1: 237 }); mato(C, 204.6); it([[222, C - 1, 0], [231, C - 1, 17]]);
    o(1, 208.6, 42); s3(6, 214, 42.3); s3(6, 226, 42.4, { vira: 1 }); o(7, 220, 42); o(4, 235, 42); it([[213, 41, 7], [219, 41, 0], [224, 41, 16], [229, 41, 1]]); for (const x of [216, 222.6, 230]) e("compyr", x, 42, {}); e("caih", 210, 42);
    e("aviso", 216, 42, { raio: 90, txt: P("DÁ PARA SUBIR PELAS PEDRAS DO PAREDÃO, DO OUTRO LADO.", "YOU CAN CLIMB THE ROCKS ON THE WALL, ON THE FAR SIDE.") });

    // 4. o caminhão-jaula tombado: a primeira pista
    e("posto", 243, C); arv(C, 249, 259.6); e("velo", 254, C, { dir: -1 }); e("inci", 258, C, { dir: -1 }); it([[246, C, 0], [256, C, 18], [261, C, 17]]); mato(C, 252, 262);
    o(7, 279, G); arv(G, 282, 313.6, 325); s2(7, 287.6, G); e("aviso", 286, G, { raio: 44, txt: P("UM CAMINHÃO-JAULA TOMBADO, ENGOLIDO PELO MATO. TEM MAIS GENTE NESTA ILHA...", "AN OVERTURNED CAGE TRUCK, SWALLOWED BY THE JUNGLE. THERE ARE OTHER PEOPLE ON THIS ISLAND...") }); pedra(291.6, G); galho(291, G - 6, 5); s2(0, 302.4, G + .5); it([[292, G - 3, 0], [299, 25, 5], [302.6, 25, 11], [306, 25, 1]]); e("epi", 305, 25); m.ents[m.ents.length - 1].x = 281; m.ents[m.ents.length - 1].y = G; e("ninhor", 277.6, G - .2, { premio: [17, 0] });
    caixote(310.6, G); s2(1, 316, G); caixote(320, G); it([[310.6, G - 2, 7], [320, G - 2, 0]]); e("tocaia", 314, G, { raio: 5, fraco: 1 }); e("tocaia", 324.6, G, { raio: 5 }); mato(G, 309, 328); e("aviso", 315, G, { raio: 24, txt: P("A JAULA FOI ARREBENTADA DE DENTRO PARA FORA!", "THE CAGE WAS BROKEN FROM THE INSIDE OUT!") }); e("posto", 330.4, G);
    // a subida pelos galhos
    e("cogus", 334.6, G); galho(329, G - 9, 5); it([[331.6, G - 9, 16]]); galho(341, 30, 5); e("quebra", 348, 27, { w: 4 }); galho(340, 24, 5); galho(346, 22, 6); it([[343, 30, 0], [342, 24, 17], [349, 22, 11]]); arv(G, 338, 345.6); mato(G, 340, 349.6); e("inci", 343, 24, { dir: 1 }); e("compyr", 339.6, G, {}); e("compyr", 347, G, {}); m.obj(6, 342.6, 24.4, { topo: 1 }); m.obj(6, 353.2, E + .3, { topo: 1 });
    arv(E, 358, 371); mato(E, 355, 365, 379); e("velo", 362, E, { dir: -1 }); e("velo", 368.6, E, { dir: -1, fraco: 1 }); e("caih", 374, E); it([[360, E, 0], [365.4, E, 20], [370, E, 9], [373.4, E, 19]]); o(7, 376, E); e("posto", 379, E);

    // 5. a carona no mamenquissauro
    e("mamene", 391, E, { dx: 20, per: 520 }); e("aviso", 382, E, { raio: 36, txt: P("AQUILO NÃO É UMA PONTE. É UM PESCOÇO! PULE NA CABEÇA E SEGURE.", "THAT IS NOT A BRIDGE. IT IS A NECK! JUMP ON THE HEAD AND HANG ON.") }); it([[401, E - 3, 11]]);
    arv(E, 419); arv(23, 433); e("posto", 419.6, E); e("tocaia", 431, 23, { raio: 5 }); it([[421, E, 0], [434, 23, 17]]); e("caih", 428, 23); mato(23, 427, 435); e("inci", 446, 27, { dir: -1 }); o(7, 448.6, 27); m.obj(6, 455.6, 21.6, { topo: 1 }); it([[455.6, 25, 11]]);
    // 6. o que vem fugindo, e o respiro antes da clareira
    arv(27, 465); mato(27, 463, 469); e("debandada", 464, 27); e("posto", 487, D); it([[489.6, D, 7], [492, D, 0], [494.4, D, 1], [496.4, D, 18]]); s2(7, 484.6, D); mato(D, 483, 497); s3(5, 498, D + .2);
    // 7. a clareira das toras
    e("coluna", LUTA[0] + 2.4, D, { lado: -1, premio: [0, 7] }); e("coluna", LUTA[1] - 2.4, D, { lado: 1, premio: [1, 0] }); e("arena", LUTA[0], D, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefesamam", chefe: (x, y) => new Estem(x, y) }); arv(D, 558, 575); mato(D, 556, 573); s2(4, 562, D); s2(7, 566, D); e("saida", 571, D, { invis: 1 });
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
