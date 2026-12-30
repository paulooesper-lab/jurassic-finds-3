// Jurassic Finds 3, fase 2: o Cemitério de Navios. Praia > galeão partido > barco de patrulha > porão do cargueiro (Concavenator) > docas alagadas (Amargospino)
"use strict";
const AREIA_N = ["#d8b878", "#b08c50", "#f0d8a0", "#7a5c34"], TABUA_N = ["#7a4c28", "#b07a44", "#4a2c14", "#d8a868"], FERRUGEM_N = ["#b04c24", "#6a5c58", "#e08a4c", "#3a3434"], AGUA_N = ["#ffffff", "#a8e4ec", "#4ca8bc"];
const altN = (f, q) => { const A = window.ARTE.spr[f]; return A && A[q] ? A[q][3] : 48; }, largN = (f, q) => { const A = window.ARTE.spr[f]; return A && A[q] ? A[q][2] : 64; };
const respinga = (x, y, n, f) => { for (let i = 0; i < n; i++) J.fx(0, x + sorte(-26, 26), y - sorte(0, 6), { cor: escolha(AGUA_N), tam: 2 + (i & 1), vx: sorte(-f, f) * .7, vy: -sorte(.6, 1) * f, g: .17, vida: sorte(24, 46) | 0 }); };
// desenha só o que está acima da linha da água
function sobreAgua(c, linha, f) { const k = V.c, y = Math.round(linha - c.y); if (y <= 0) return; k.save(); k.beginPath(); k.rect(0, 0, V.W, y); k.clip(); f(); k.restore(); }

// ------------------------------------------------------------------ Masiakasaurus: dentes para a frente. Caça caranguejo na maré; de boca cheia, não vê ninguém chegar
class Masia extends Bicho {
  constructor(x, y, o) { super(x, y, 9, 26, 1.8); Object.assign(this, { raioR: ((o && o.r) || 4) * T, folga: 0, fome: Math.random() * 260 | 0 }); if (o && o.dir) this.dir = o.dir; }
  zangar() { if (this.est === "ronda" || this.est === "come") { espera_(this, "nota"); this.dir = Math.sign(J.jog.x - this.x) || this.dir; } }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est; if (e === "ronda" && this.isca(160)) return;
    if (e === "come") { this.vx = 0; this.grav(); if (this.t % 26 === 5) Som.fx("estalo", .2); if (this.t > 110) { this.fome = 0; espera_(this, "ronda"); } else if (this.ve(44, 40)) espera_(this, "nota"); return; }
    if (e === "nota") { this.vx = 0; this.encara(dx, 4); this.grav(); if (this.t === 2) Som.fx("masia", .2); if (this.t > 30 / v) espera_(this, a < 74 ? "baixa" : "agacha"); return; }
    if (e === "baixa") { this.vx = 0; this.encara(dx, 6); this.grav(); if (this.t > 20 / v) { espera_(this, "estoca"); Som.fx("lanca", .2); } return; } // dentes na altura da canela: pule por cima
    if (e === "estoca") { this.vx = this.chao && this.beira(this.dir, 6) ? 0 : this.dir * 3.3 * v; this.grav(); this.an += .2; if (this.t % 5 === 0) J.fx(14, this.x - this.dir * 12, this.y - 2); if (this.toca(16, 22) && Math.sign(dx) === this.dir && j.ferir(8, this.x)) { espera_(this, "volta"); return; } if (this.t > 22 || this.parede) espera_(this, "volta"); return; }
    if (e === "agacha") { this.vx = 0; this.encara(dx, 6); this.grav(); if (this.t > 24 / v) { espera_(this, "bote"); this.vy = -4.1; this.vx = lim(dx / 30, -3.1, 3.1); this.chao = false; Som.fx("masia", .3); } return; }
    if (e === "bote") { this.grav(); if (this.toca(11, 26) && j.ferir(9, this.x)) this.vx *= -.4; if (this.chao && this.t > 4) espera_(this, "volta"); return; }
    if (e === "volta") { this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > 54 / v) { espera_(this, "ronda"); this.folga = J.t + 100; } return; }
    if (J.t > this.folga && this.ve(128, 48) && this.chao) { espera_(this, "nota"); return; } if (++this.fome > 420 && this.chao && !this.ve(170, 60)) { espera_(this, "come"); return; } this.ronda(.75);
  }
  desenhar(c) { let q; const e = this.est; if (this.dorme > 0) q = 10; else if (this.tonto > 0) q = 9; else if (e === "come") q = this.t % 40 < 30 ? 8 : 4; else if (e === "nota") q = 11; else if (e === "baixa" || e === "agacha") q = 5; else if (e === "bote" || !this.chao) q = 6; else if (e === "estoca") q = 7; else if (e === "volta") q = 4; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 1.9) & 3; else q = 4; this.ponto("masia", q, { x: c.x, y: c.y - 1 }); }
}

// ------------------------------------------------------------------ os mansos da praia
class Ferrad { // caranguejo-ferradura. Alguns estão de barriga para cima: desvire e ganhe um presente
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, q: o && o.q, vir: !!(o && o.vir), dir: Math.random() < .5 ? 1 : -1, t: Math.random() * 200 | 0, raio: 22, largo: true }); }
  usar() { if (!this.vir) return false; this.vir = false; this.t = 0; this.pulo = 26; Som.fx("item"); J.pontos += 2; respinga(this.x, this.y, 6, 1.6); if (this.q != null) J.novo(new Item(this.x, this.y - 26, this.q, { cai: 1 })); if (!Ferrad.disse) { Ferrad.disse = 1; J.aviso(P("BOA AÇÃO! ELE EXISTE HÁ MAIS TEMPO QUE OS DINOSSAUROS.", "GOOD DEED! ITS KIND IS OLDER THAN THE DINOSAURS.")); } return true; }
  passo() { this.t++; if (this.pulo > 0) this.pulo--; if (this.vir) { if (Math.abs(J.jog.x - this.x) < 22 && Math.abs(J.jog.y - this.y) < 30) J.dicaUsar = { x: this.x, y: this.y - 6 }; return; } if (this.t % 200 < 120) this.x += this.dir * .22; if (Math.abs(this.x - this.x0) > 26) this.dir = Math.sign(this.x0 - this.x); }
  desenhar(c) { const q = this.vir ? 2 : this.t >> 4 & 1, b = this.vir && this.t % 90 < 24 ? this.t >> 2 & 1 : 0; spr("fauna_navios", q, this.x - c.x + b, this.y - c.y + 2 - (this.pulo > 0 ? Math.sin(this.pulo * .12) * 9 : 0), this.dir < 0); }
}
class Carang { // caranguejo azul: corre de lado quando a gente chega
  constructor(x, y) { Object.assign(this, { x, y, x0: x, dir: 1, t: Math.random() * 90 | 0, largo: true }); }
  passo() { this.t++; const d = this.x - J.jog.x, ax = this.x; if (Math.abs(d) < 46 && Math.abs(J.jog.y - this.y) < 40) { const n = this.x + (Math.sign(d) || 1) * 1.7; if (Math.abs(n - this.x0) < 90 && J.mapa.piso(n, this.y - 8, this.y + 8, true, true) != null) this.x = n; } else if (this.t % 150 < 40) this.x += Math.sign(this.x0 - this.x) * .4; this.mexe = this.x !== ax; }
  desenhar(c) { const m = this.mexe; spr("fauna_navios", 3, this.x - c.x, this.y - c.y + 2 - (m ? this.t >> 2 & 1 : 0), false, { giro: m ? (this.t >> 2 & 1 ? .07 : -.07) : 0 }); }
}
class AveN { // ave de mar pousada no mastro: levanta voo quando a gente chega
  constructor(x, y) { Object.assign(this, { x, y, t: Math.random() * 100 | 0, dir: -1, largo: true, naFrente: true }); }
  passo() { this.t++; const j = J.jog; if (!this.voa) { if (Math.abs(j.x - this.x) < 74 && Math.abs(j.y - this.y) < 90) { this.voa = 1; this.t = 0; this.dir = Math.sign(this.x - j.x) || 1; Som.fx("asa", .4); } return; } this.x += this.dir * 2.1; this.y += this.t < 50 ? -1.5 : Math.sin(this.t * .05) * .5 - .2; if (this.t > 320) this.morto = true; }
  desenhar(c) { const t = this.t; spr("fauna_navios", this.voa ? t % 100 > 60 ? 7 : t % 14 < 7 ? 5 : 6 : 4, this.x - c.x, this.y - c.y + 2, this.dir < 0); }
}
class EnfN { // tartaruguinha indo para o mar e o polvo que mora no pote
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, q: o.q, t: Math.random() * 200 | 0, largo: true }); }
  passo() { this.t++; if (this.q === 10 && this.t % 60 < 34) { this.x -= .3; if (this.x < this.x0 - 60) this.x = this.x0; } }
  desenhar(c) { spr("fauna_navios", this.q, this.x - c.x, this.y - c.y + 2 - (this.q === 11 && Math.abs(J.jog.x - this.x) < 60 ? this.t >> 4 & 1 : 0), this.q === 10); }
}

// ------------------------------------------------------------------ os mercenários: a moça do gancho e o homem do escudo
Object.assign(CAPA, { 14: { arma: 40, fim: 54, espera: 74, ve: 190 }, 15: { arma: 40, fim: 40, espera: 40, ve: 180 } }); MULHER[14] = 1;
class GanchoN { // o gancho vai, engata e puxa a gente para perto dela
  constructor(x, y, dir, dono) { Object.assign(this, { x, y, x0: x, dir, dono, t: 0, vx: dir * 5, proj: true, sempre: true, est: "vai" }); }
  passo() {
    this.t++; const j = J.jog, d = this.dono; if (!d || d.morto || d.fora || this.t > 130) { this.morto = true; return; }
    if (this.est === "vai") { this.x += this.vx; this.y += .06 * this.t * .3; if (acertou(this, 6, 10) && j.ferir(5, this.x)) { this.est = "puxa"; this.t = 0; Som.fx("corrente"); J.aviso(P("ELA FISGOU VOCÊ!", "SHE HOOKED YOU!")); return; } if (Math.abs(this.x - this.x0) > 168 || J.mapa.cheio(this.x, this.y)) this.est = "volta"; return; }
    if (this.est === "puxa") { const n = j.x - this.dir * 2.5; if (Math.abs(n - d.x) < 36 || j.est === "morto" || this.t > 44) { this.est = "volta"; return; } if (!J.mapa.cheio(n - this.dir * j.mw, j.y - 12)) j.x = n; this.x = j.x; this.y = j.y - 24; return; }
    this.x -= this.dir * 6; if ((this.x - d.x) * this.dir < 14) this.morto = true;
  }
  desenhar(c) { const k = V.c, d = this.dono, x0 = d.x + d.dir * 16 - c.x, y0 = d.y - 34 - c.y, x1 = this.x - c.x, y1 = this.y - c.y, n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / 4)); if (!V.tinta) for (let i = 0; i <= n; i++) { const X = Math.round(x0 + (x1 - x0) * i / n), Y = Math.round(y0 + (y1 - y0) * i / n + Math.sin(i / n * 3.14) * (this.est === "puxa" ? 0 : 5)); k.fillStyle = "#1c140c"; k.fillRect(X - 1, Y - 1, 4, 3); k.fillStyle = i & 1 ? "#e0b070" : "#a87c44"; k.fillRect(X, Y, 3, 1); } spr("capa14x", 6, x1, y1 + 14, this.dir < 0, { esc: .42 }); }
}
class Gancheira extends Capan { // desce do mastro pela corda. Verde-azulado com laranja
  constructor(x, y, o) { super(x, y, Object.assign({ k: 14 }, o)); if (o.corda) { this.corda = 1; this.y0 = y; this.y = y - 420; this.perto = o.perto || 116; this.sempre = this.largo = true; } }
  get fora() { return this.corda === 1 || super.fora; }
  adormecer(n) { Guarda.prototype.adormecer.call(this, n); }
  levar(...a) { return this.corda === 1 ? false : super.levar(...a); }
  passo() {
    const j = J.jog; if (this.corda === 1) { if (Math.abs(j.x - this.x) < this.perto && Math.abs(j.y - this.y0) < 80) { this.corda = 2; this.y = J.cam.y - 24; this.dir = Math.sign(j.x - this.x) || -1; Som.fx("rangeg"); Som.fx("gritom"); if (!Gancheira.disse) { Gancheira.disse = 1; J.aviso(P("MERCENÁRIA NOS MASTROS! CUIDADO COM O GANCHO.", "MERCENARY IN THE MASTS! WATCH OUT FOR HER HOOK.")); } } return; }
    if (this.sobe > 0) this.sobe--; if (this.corda === 2) { if (this.dorme > 0 || this.tonto > 0) { this.corda = 3; this.sobe = 40; } else { this.an += .12; if (this.pisca > 0) this.pisca--; this.y += 3; this.vx = this.vy = 0; if (this.y < this.y0) return; this.y = this.y0; this.corda = 3; this.sobe = 40; this.agacha = 18; this.viu = true; this.susto = 0; this.est = "ronda"; this.chao = true; Som.fx("pouso"); for (const s of [-1, 1]) J.fx(14, this.x + s * 16, this.y - 1, { vx: s * 1.1, vida: 12, esc: .6 }); return; } }
    if (this.agacha > 0 && !(this.dorme > 0) && !(this.tonto > 0)) { this.agacha--; this.vx = 0; this.grav(); this.t = 0; return; } super.passo();
  }
  solta() { Som.fx("lanca"); J.novo(new GanchoN(this.x + this.dir * 18, this.y - 32, this.dir, this)); }
  desenhar(c) { if (this.corda === 1) return; if ((this.corda === 2 || this.sobe > 0) && !V.tinta) { const k = V.c, x = Math.round(this.x - c.x) + this.dir * 2, b = this.corda === 2 ? this.y - c.y - 50 : (this.y0 - c.y - 50) * (this.sobe / 40) - 8; for (let y = 0; y < b; y += 4) { k.fillStyle = "#1c140c"; k.fillRect(x - 1, y, 4, 4); k.fillStyle = y & 4 ? "#e0b070" : "#a87c44"; k.fillRect(x, y, 2, 3); } } super.desenhar(c); }
  corpo(c) { if (this.corda === 2) return this.ponto("capa14x", Math.floor(this.an) & 1, c); if (this.agacha > 0 && !(this.dorme > 0) && !(this.tonto > 0)) return this.ponto("capa14x", 2, c); super.corpo(c); }
}
class Escudeiro extends Capan { // dardo bate no escudo e volta. Choque passa, porque o escudo é de metal; bomba e míssil abrem a guarda
  constructor(x, y, o) { super(x, y, Object.assign({ k: 15 }, o)); this.res = 3; }
  adormecer(n) { Guarda.prototype.adormecer.call(this, n); }
  levar(t, f, d) {
    const j = J.jog, frente = (j.x - this.x) * this.dir > 0; if (/dardo|rede|mordida/.test(t) && frente && !this.fora && !(this.aberto > 0)) { J.fx(2, this.x + this.dir * 17, this.y - 30, { vida: 7 }); Som.fx("caixa"); this.viu = true; if (!Escudeiro.disse) { Escudeiro.disse = 1; J.aviso(P("O ESCUDO SEGURA O DARDO! USE CHOQUE, BOMBA OU ACERTE POR TRÁS.", "THE SHIELD STOPS DARTS! USE SHOCK, BOMBS OR HIT HIM FROM BEHIND.")); } return true; }
    if (/bomba|missil/.test(t)) this.aberto = 90; return super.levar(t, f, d);
  }
  passo() {
    if (this.aberto > 0) this.aberto--; if (this.est !== "investe") { if (this.aberto > 0 && !this.fora) { this.t++; this.vx = aprox(this.vx, 0, .2); this.grav(); if (this.pisca > 0) this.pisca--; return; } return super.passo(); }
    if (this.base()) { this.est = "ronda"; return; } const j = J.jog; this.vx = this.dir * 3.1 * DIFI[J.dif].vel; this.an += .2; if (this.t % 6 === 0) J.fx(14, this.x - this.dir * 12, this.y - 2); if (this.toca(14, 40) && j.ferir(11, this.x, true)) { Som.fx("caixa"); this.est = "ronda"; this.t = 0; this.vx = 0; return; }
    const cai = this.chao && this.beira(this.dir, 8); if (cai) this.vx = 0; this.grav(); if (this.parede || cai || this.t > 44) { this.est = "ronda"; this.t = 0; this.aberto = this.parede ? 96 : 62; if (this.parede) { Som.fx("pedra"); J.trem(4); } }
  }
  solta() { this.est = "investe"; this.t = 0; Som.fx("guarda"); }
  corpo(c) { if (this.est === "investe") return this.ponto("capa15", 10, c); if (this.aberto > 0 && !this.fora) return this.ponto("capa15", 12, c); if (!this.fora && this.viu && this.est === "ronda" && !(this.susto > 0) && Math.abs(this.vx) < .1) return this.ponto("capa15", 9, c); super.corpo(c); }
}

// ------------------------------------------------------------------ o canhão do galeão e a barricada
class BalaN {
  constructor(x, y, dir) { Object.assign(this, { x, y, dir, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.x += this.dir * 6.5; this.y += this.t * .012; if (this.t % 2) J.fx(14, this.x - this.dir * 8, this.y, { vida: 10, esc: .5 }); const b = J.ents.find(e => e instanceof ParedeN && !e.foi && Math.abs(e.x - this.x) < 20 && Math.abs(e.y - 24 - this.y) < 40); if (b) { b.abre(); this.fim(); return; } J.golpe(this.x, this.y, 12, 14, "bomba", 6, this.dir); if (J.mapa.cheio(this.x + this.dir * 6, this.y) || this.t > 90) this.fim(); }
  fim() { this.morto = true; Som.fx("estrondo"); J.trem(8); J.novo(new BumCr(this.x, this.y + 10)); }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); for (const [r, q] of [[6, "#0c0c14"], [5, "#3a3a48"], [2, "#8a8aa0"]]) { k.fillStyle = q; for (let i = -r; i <= r; i++) { const w = Math.round(Math.sqrt(r * r - i * i)); k.fillRect(x - w - (r === 2 ? 1 : 0), y + i - (r === 2 ? 2 : 0), w * 2, 1); } } }
}
class CanhaoN { // aperte para cima: o pavio queima e a bala leva tudo o que estiver na frente
  constructor(x, y, o) { Object.assign(this, { x, y, dir: (o && o.dir) || 1, pav: 0, rec: 0, carga: 0, raio: 28, largo: true, sempre: true }); }
  usar() { if (this.pav > 0 || this.carga > 0) return false; this.pav = 52; Som.fx("mini"); return true; }
  passo() { if (this.rec > 0) this.rec--; if (this.carga > 0) this.carga--; if (this.pav > 0) { if (this.pav % 12 === 0) Som.fx("mini", .1); J.fx(0, this.x - this.dir * 18, this.y - 34, { cor: escolha(["#ffee74", "#ff9434"]), tam: 2, vx: sorte(-.8, .8), vy: -sorte(.4, 1.4), g: .06, vida: 16 }); if (--this.pav === 0) { this.rec = 26; this.carga = 200; Som.fx("bomba3"); J.trem(9); Ctl.vibra(90); J.fx(9, this.x + this.dir * 34, this.y - 22, { vida: 10 }); jorra(this.x + this.dir * 34, this.y - 22, 14, 2.4, ["#e8e4dc", "#a8a098", "#ffb43c"], { tam: 3, vida: 40 }); J.novo(new BalaN(this.x + this.dir * 34, this.y - 22, this.dir)); } } else if (this.carga <= 0 && Math.abs(J.jog.x - this.x) < 28 && Math.abs(J.jog.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 10 }; }
  desenhar(c) { const r = this.rec > 0 ? this.rec * .4 : 0; spr("obj_navios", 2, this.x - c.x - this.dir * r, this.y - c.y + 3, this.dir < 0); }
}
class ParedeN { // barris empilhados na porta do camarote. Ocupa blocos de verdade até a bala chegar
  constructor(x, y, o) { Object.assign(this, { x, y, premio: o.premio || [11], bx: Math.round(x / T) - 1, by: Math.round(y / T) - 3, largo: true, sempre: true }); if (J.mapa.semPortaN) { this.foi = 1; } else this.poe(CHEIO); }
  poe(v) { const m = J.mapa; for (let a = 0; a < 2; a++) for (let b = 0; b < 3; b++) m.pôr(this.bx + a, this.by + b, v); }
  abre() { this.foi = 1; J.mapa.semPortaN = 1; this.poe(VAZIO); Som.fx("quebra"); J.pontos += 5; jorra(this.x, this.y - 24, 30, 4, TABUA_N, { tam: 3, vida: 60 }); J.aviso(P("O CAMAROTE DO CAPITÃO ESTÁ ABERTO!", "THE CAPTAIN'S CABIN IS OPEN!")); }
  passo() { }
  desenhar(c) { if (!this.foi) spr("obj_navios", 3, this.x - c.x, this.y - c.y + 3); }
}

// ------------------------------------------------------------------ o que boia: bote virado e contêiner
class Flut {
  constructor(x, y, o) { const f = o.cont ? "obj_navios2" : "obj_navios", q = o.cont ? 0 : 7; Object.assign(this, { x, x0: x, f, q, y0: y + 5, y: y + 5, pa: 0, h: altN(f, q), fora_: o.cont ? 26 : Math.min(24, altN(f, q) - 8), pw: largN(f, q) / 2 - (o.cont ? 3 : 9), ax: (o.dx || 0) * T, t: x % 200 | 0, peso: 0, dx: 0, dy: 0, plataforma: true, largo: true, sempre: true, vira: o.vira }); this.y = this.y0 - this.fora_; }
  passo() { this.t++; const ox = this.x, oy = this.y, em = J.jog.plat === this; if (em && !this.em) { Som.fx("splash", .4); respinga(this.x, this.y0, 7, 1.6); } this.em = em; this.peso = aprox(this.peso, em ? 5 : 0, .3); this.y = this.y0 - this.fora_ + this.peso + Math.sin(this.t * .035) * 1.6; if (this.ax) { this.x = this.x0 + this.ax * (.5 - .5 * Math.cos(this.t * .011)); } this.dx = this.x - ox; this.dy = this.y - oy; }
  desenhar(c) { const x = this.x - c.x; if (x < -110 || x > V.W + 110) return; sobreAgua(c, this.y0 + 1, () => spr(this.f, this.q, x, this.y - c.y + this.h, this.vira)); if (!V.tinta) { const k = V.c, y = Math.round(this.y0 - c.y); k.fillStyle = "#e8fbff"; for (let i = -this.pw - 2; i < this.pw + 2; i += 6) k.fillRect(Math.round(x + i + Math.sin(this.t * .06 + i) * 1.5), y, 4, 1); } }
}

// ------------------------------------------------------------------ o barco de patrulha: holofote na água e barril que explode
class BarrilN {
  constructor(x, y, X, Y) { const n = 62; Object.assign(this, { x, y, X, Y, n, vx: (X - x) / n, vy: (Y - y) / n - .15 * n / 2, t: 0, proj: true, sempre: true, largo: true }); Som.fx("lanca"); }
  passo() { this.t++; this.vy += .15; this.x += this.vx; this.y += this.vy; const j = J.jog; if (this.t < this.n && !(this.t > 12 && acertou(this, 10, 18)) && !(this.t > 20 && J.mapa.cheio(this.x, this.y))) return; this.morto = true; Som.fx("estrondo"); J.trem(7); J.novo(new BumCr(this.x, this.y + 8)); respinga(this.x, this.y, 12, 3.4); if (Math.abs(j.x - this.x) < 34 + j.mw && Math.abs(j.y - 20 - this.y) < 48) j.ferir(11, this.x, true); }
  desenhar(c) { if (!V.tinta && this.t % 12 < 7) { const k = V.c, x = Math.round(this.X - c.x), y = Math.round(this.Y - c.y); k.fillStyle = "#ff5a34"; for (let i = -30; i < 30; i += 8) k.fillRect(x + i, y - 1, 5, 2); } spr("patrulha", 3, this.x - c.x, this.y - c.y + 10, false, { giro: this.t * .12 }); }
}
class Patrulha {
  constructor(x, y, o) { Object.assign(this, { x, y: y + 5, x0: o.x0 * T, x1: o.x1 * T, est: "espera", t: 0, dir: -1, mw: 84, alt: 40, vd: [7, 10, 12][J.dif], pisca: 0, luz: 0, fx_: 0, fy_: 0, inimigo: true, humano: false, longe: true, largo: true, sempre: true, invulneravel: true }); }
  partes() { return [[this.x, this.y - 6, 78, 44]]; }
  levar(t, f) { if (this.est === "espera" || this.est === "afunda" || t === "flash") return false; this.vd -= Math.min(f, 5); this.pisca = 7; Som.fx("lataria"); if (this.vd <= 0) { this.est = "afunda"; this.t = 0; this.invulneravel = true; J.nocautes += 2; J.pontos += 8; Som.fx("estrondo"); J.trem(9); J.novo(new BumCr(this.x, this.y - 10)); J.aviso(P("O BARCO DE PATRULHA VIROU!", "THE PATROL BOAT CAPSIZED!")); J.novo(new Item(J.jog.x + J.jog.dir * 34, J.cam.y + 14, 18, { cai: 1 })); } return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, v = vel_(); if (this.est === "espera") { if (j.x < this.x0 + 40 || j.x > this.x1 || j.y > this.y + 40) return; this.est = "chega"; this.t = 0; this.x = J.cam.x + V.W + 150; this.invulneravel = false; this.fx_ = this.x - 90; this.fy_ = this.y - 20; Som.fx("motoral"); Som.fx("sirenep"); J.aviso(P("BARCO DE PATRULHA! FUJA DA LUZ, OU ATIRE NELE.", "PATROL BOAT! STAY OUT OF THE LIGHT, OR SHOOT IT.")); return; }
    if (this.est === "afunda") { this.y += this.t > 30 ? .5 : 0; if (this.t % 7 === 0) respinga(this.x + sorte(-60, 60), this.y0_ || this.y, 3, 2); if (this.t > 170) this.morto = true; return; }
    if (j.x > this.x1 + 30 || j.x < this.x0 - 200) { this.x += 2.6; this.dir = 1; this.luz = 0; if (this.x > J.cam.x + V.W + 260) this.morto = true; return; }
    const lado = this.lado || 1, al = lim(j.x + lado * 118, this.x0 + 60, this.x1 + 40), d = al - this.x; if (this.t % 520 === 519) this.lado = -lado; this.vx = aprox(this.vx || 0, lim(d * .03, -1.9, 1.9), .05); this.x += this.vx; if (Math.abs(this.vx) > .5) this.dir = Math.sign(this.vx); if (this.t % 26 === 0) Som.fx("motoral", .3); if (this.t % 10 === 0 && Math.abs(this.vx) > .8) respinga(this.x - this.dir * 80, this.y, 2, 1.4);
    if (this.est === "chega") { if (this.t > 70) { this.est = "caca"; this.t = 0; } return; }
    const V0 = [1, 1.35, 1.6][J.dif]; if (this.est === "caca") { const a = j.x - this.fx_, b = j.y - 22 - this.fy_, D = Math.hypot(a, b) || 1; this.fx_ += a / D * Math.min(D, V0); this.fy_ += b / D * Math.min(D, V0 * .8); if (D < 24) { if (++this.luz === 8) Som.fx("alerta"); } else this.luz = Math.max(0, this.luz - 1); if (this.luz > 46 / v) { this.est = "atira"; this.t = 0; this.luz = 0; J.novo(new BarrilN(this.x + this.dir * 20, this.y - 40, j.x + j.vx * 14, Math.min(j.y, this.y))); } return; }
    if (this.est === "atira") { if (J.dif && this.t === 34) J.novo(new BarrilN(this.x + this.dir * 20, this.y - 40, j.x + j.vx * 30, Math.min(j.y, this.y))); if (this.t > 150 / v) { this.est = "caca"; this.t = 0; this.fx_ = this.x - this.dir * 60; this.fy_ = this.y - 60; } }
  }
  desenhar(c) {
    if (this.est === "espera") return; const x = this.x - c.x, y = this.y - c.y + 12 + Math.sin(this.t * .05) * 1.5, q = this.est === "afunda" ? 2 : Math.abs(this.vx || 0) > 1.2 ? 1 : 0; sobreAgua(c, this.est === "afunda" ? 1e6 : this.y + 3, () => spr("patrulha", q, x, y, this.dir < 0, this.pisca & 1 ? { tinta: "#ffffff" } : null)); if (V.tinta || this.est !== "caca") return;
    const k = V.c, X = x + this.dir * 8, Y = y - 52, fx = this.fx_ - c.x, fy = this.fy_ - c.y, a = Math.atan2(fy - Y, fx - X), r = 24, quente = this.luz > 6; k.save(); k.globalAlpha = quente ? .34 : .2; k.fillStyle = quente ? "#ffb060" : "#fff4b8"; k.beginPath(); k.moveTo(X, Y); k.lineTo(fx - Math.sin(a) * r, fy + Math.cos(a) * r); k.lineTo(fx + Math.sin(a) * r, fy - Math.cos(a) * r); k.fill(); k.beginPath(); k.ellipse(fx, fy, r, r * .8, 0, 0, 6.3); k.fill(); k.restore(); halo(X, Y, 10, "#fff4b8"); if (quente && J.t & 4) txt("!", fx, fy - 40, "verm", 2, "c");
  }
}

// ------------------------------------------------------------------ sustos: a corcova que passa atrás dos cascos, o contêiner que bate, a vela no canal
class Corcova { // passa inteiro lá atrás; os cascos na frente (tampas) só deixam ver a corcova e a cabeça
  constructor(x, y, o) { Object.assign(this, { x, y, o, t: 0, on: 0, longe: true, largo: true, sempre: true }); this.tampas = (o.tampas || []).map(([f, q, bx, vira]) => { const X = bx * T, c = J.mapa.piso(X, y - 40, y + 90, false, true); return [f, q, X, (c == null ? y : c) + 5, vira]; }); }
  passo() { const j = J.jog; if (this.on === 0) { if (Math.abs(j.x - this.x) > 90 || Math.abs(j.y - this.y) > 90) return; this.on = 1; this.X = J.cam.x + V.W + 110; Som.fx("concav2"); J.trem(2); if (this.o.txt) J.aviso(this.o.txt); return; } if (this.on > 1) return; this.t++; this.X -= 1.7; if (this.t % 26 === 0) { J.trem(2); Som.fx("passo", .3); } if (this.X < J.cam.x - 140) this.on = 2; }
  desenhar(c) { const e = V.tom; V.tom = "#93a8b4"; if (this.on === 1) { const k = V.c, a = (this.o.de || 0) * T - c.x; k.save(); k.beginPath(); k.rect(a, 0, (this.o.ate || 1e4) * T - c.x - a, V.H); k.clip(); spr("concav", Math.floor(this.t * .11) & 7, this.X - c.x, this.y - c.y + 6, true, { esc: .92 }); k.restore(); } V.tom = "#b4c2c8"; for (const [f, q, X, Y, v] of this.tampas) if (Math.abs(X - c.x - V.W / 2) < V.W / 2 + 130) spr(f, q, X - c.x, Y - c.y, v); V.tom = e; }
}
class ContN { // tem alguma coisa batendo dentro do contêiner...
  constructor(x, y, o) { Object.assign(this, { x, y, o, t: 0, est: 0, longe: true, largo: true, sempre: true, h: altN("obj_navios2", 0), mw: largN("obj_navios2", 0) / 2 }); }
  passo() { const j = J.jog; this.t++; if (this.est === 0) { if (Math.abs(j.x - this.x) < 190 && Math.abs(j.y - this.y) < 110 && this.t % 74 < 2) { Som.fx("lataria", .2); this.tr = 10; } if (this.tr > 0) this.tr--; if (Math.abs(j.x - this.x) < (this.o.raio || 4.4) * T && Math.abs(j.y - this.y) < 90) { this.est = 1; this.t = 0; } return; } if (this.est !== 1) return; if (this.t % 12 === 1) { Som.fx("lataria"); J.trem(3); } if (this.t < 44) return; this.est = 2; Som.fx("quebra"); Som.fx("velo"); J.trem(7); const d = Math.sign(j.x - this.x) || -1; jorra(this.x + d * this.mw * .7, this.y - 24, 22, 3.4, FERRUGEM_N, { tam: 3, vida: 50 }); for (let i = 0; i < (this.o.n || 1); i++) { const e = J.novo(new Velo(this.x + d * (this.mw * .6 - i * 24), this.y, { dir: d, fraco: this.o.fraco || i, casa: 20 })); e.viu = true; e.vy = -3 - i * .6; e.vx = d * 1.8; e.chao = false; } }
  desenhar(c) { const s = this.est === 1 || this.tr > 0 ? (this.t >> 1 & 1) * 2 - 1 : 0; spr("obj_navios2", this.est === 2 ? 1 : 0, this.x - c.x + s, this.y - c.y + (this.o.dy || 0)); }
}
class VelaN { // a vela de verdade passando por baixo da ponte: esta é muito maior
  constructor(x, y, o) { Object.assign(this, { x, y: y + 5, x0: o.x0 * T, x1: o.x1 * T, t: 0, on: 0, longe: true, largo: true, sempre: true }); }
  passo() { const j = J.jog; if (!this.on) { if (j.x < this.x || Math.abs(j.y - this.y) > 140) return; this.on = 1; this.X = this.x1 + 170; Som.fx("chacoalha"); J.trem(3); J.aviso(P("ESSA VELA AÍ É MUITO MAIOR...", "THAT SAIL IS MUCH BIGGER...")); return; } this.t++; this.X -= 1.8; if (this.t % 8 === 0) respinga(lim(this.X + 130, this.x0, this.x1), this.y, 2, 1); if (this.t === 90) Som.fx("amarg2"); if (this.X < this.x0 - 180) this.morto = true; }
  desenhar(c) { if (!this.on) return; const k = V.c; k.save(); k.beginPath(); k.rect(Math.round(this.x0 - c.x), 0, this.x1 - this.x0, V.H); k.clip(); sobreAgua(c, this.y, () => spr("amarg", 21, this.X - c.x, this.y - c.y + 34 + Math.sin(this.t * .06) * 2, true)); k.restore(); }
}

// ------------------------------------------------------------------ guindaste: a âncora gigante corre no trilho; a alavanca solta
class GuindN {
  constructor(x, y, o) { Object.assign(this, { x, y, X: x, amp: (o.amp || 12) * T, alto: o.alto || 112, h: o.alto || 112, t: 0, est: "anda", vy: 0, largo: true, sempre: true, naFrente: true, ligado: false }); }
  solta() { if (this.est !== "anda") return false; this.est = "treme"; this.k = 0; Som.fx("corrente"); return true; }
  passo() {
    this.t++; const b = J.chefe; if (this.est === "anda") { this.x = this.X + Math.sin(this.t * .0075) * this.amp; if (this.t % 90 === 0 && Math.abs(J.jog.x - this.x) < 240) Som.fx("rangeg", .2); return; }
    if (this.est === "treme") { if (++this.k > 16) { this.est = "cai"; this.vy = 1; Som.fx("assobio"); } return; }
    if (this.est === "cai") { this.vy += .55; this.h -= this.vy; if (this.h > 0) return; this.h = 0; this.est = "chao"; this.k = 0; J.trem(14); Ctl.vibra(180); Som.fx("estrondo"); Som.fx("sino"); respinga(this.x, this.y - 8, 26, 4.4); const j = J.jog; if (Math.abs(j.x - this.x) < 24 + j.mw && j.y > this.y - 60) j.ferir(10, this.x, true); if (b && b.vd > 0 && !b.escondido && b.partes && !/entra|fundo|mergulha/.test(b.est) && b.partes().some(p => Math.abs(p[0] - this.x) < p[2] + 26)) { b.levar("lustre", 2.4, 1); if (b.vd > 0) { espera_(b, "tonta"); b.t = 0; J.aviso(P("ÂNCORA NA CABEÇA! ATIRE AGORA!", "ANCHOR TO THE HEAD! SHOOT NOW!")); } } return; }
    if (this.est === "chao") { if (++this.k > 50) this.est = "sobe"; return; } this.h += .9; if (this.t % 30 === 0) Som.fx("corrente", .3); if (this.h >= this.alto) { this.h = this.alto; this.est = "anda"; this.X = this.x - Math.sin(this.t * .0075) * this.amp; if (Math.abs(this.X - this.X0) > 1) this.X += (this.X0 - this.X) * .5; }
  }
  desenhar(c) {
    if (this.X0 == null) this.X0 = this.X; const x = this.x - c.x + (this.est === "treme" ? (this.k & 2 ? 2 : -2) : 0), y = this.y - c.y - this.h + 2, A = altN("obj_navios3", 0), k = V.c; if (x < -90 || x > V.W + 90) return; if (!V.tinta && /anda|treme|cai/.test(this.est)) { const Y = Math.round(this.y - c.y); k.fillStyle = this.est === "anda" ? "rgba(8,12,24,.4)" : J.t & 4 ? "#ff5a34" : "#ffee74"; for (let i = -28; i < 28; i += 7) k.fillRect(Math.round(x + i), Y - 2, 5, 3); }
    if (!V.tinta) for (let q = y - A + 6; q > -8; q -= 6) { k.fillStyle = "#1c1418"; k.fillRect(Math.round(x) - 2, q - 5, 5, 6); k.fillStyle = q & 2 ? "#a08c80" : "#6c5c54"; k.fillRect(Math.round(x) - 1, q - 4, 3, 4); } spr("obj_navios3", 0, x, y);
  }
}

// ------------------------------------------------------------------ Concavenator: a luta do meio. Corcova, cauda de chicote e ombrada nas pilhas de carga
Object.assign(FERA, {
  concav: { mw: 28, alt: 74, res: 1e9, v: 1.7, cor: 4, dano: 12, cab: [64, 58], corpo: 88, vida: [36, 58, 60], couro: .8, voz: "concav", voz2: "concav2", nome: P("CONCAVENATOR", "CONCAVENATOR"), q: CHQ },
  amarg: { mw: 62, alt: 60, res: 1e9, v: 1.5, cor: 3.9, dano: 14, cab: [128, 46], corpo: 156, vida: [80, 132, 114], couro: .75, voz: "amarg", voz2: "amarg2", nome: P("AMARGOSPINO", "AMARGOSPINUS"), q: CHQ }
});
class CargaN { // caixa que despenca da pilha: a sombra avisa
  constructor(x, y) { Object.assign(this, { x, y: J.cam.y - 30, Y: y, t: 0, vy: 0, proj: true, sempre: true }); }
  passo() { this.t++; if (this.t < 34) return; this.vy += .24; this.y += this.vy; const b = acertou(this, 10, 18) && J.jog.ferir(9, this.x); if (this.y < this.Y && !b) return; this.morto = true; Som.fx("quebra"); J.trem(3); jorra(this.x, this.y - 6, 14, 3, TABUA_N, { tam: 3, vida: 44 }); }
  desenhar(c) { if (!V.tinta) { const k = V.c; k.fillStyle = this.t & 4 ? "#ff5a34" : "#5a1c10"; for (let i = -14; i < 14; i += 6) k.fillRect(Math.round(this.x - c.x + i), Math.round(this.Y - c.y) - 1, 4, 2); } if (this.t > 30) spr("trecos", 0, this.x - c.x, this.y - c.y, false, { giro: this.t * .06 }); }
}
class ConcavN extends Chefao {
  constructor(x, y, o) { super(x, y, "concav", { fim: b => b.dormiuN() }); Object.assign(this, { A: [o.x0 * T, o.x1 * T], y0: y, calma: 58, semCauda: 1, margem: 92, largo: true, sempre: true, lascas: FERRUGEM_N, avisoCorre: P("ELE VAI CORRER! SUBA NO CONTÊINER!", "HE IS GOING TO CHARGE! GET ON THE CONTAINER!") }); }
  get fora() { return this.vd <= 0; }
  levar(t, f, d) { if (this.est === "espera") return false; if (this.est === "cansa") f *= 1.4; return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && this.est !== "espera") muniCai(this); super.passo(); }
  e_espera(dx, a, v, j) { if (j.x < this.A[0] + 150 || j.x > this.A[1] || !j.chao || j.est === "morto" || Math.abs(j.y - this.y0) > 90) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const e of J.ents) if (e.inimigo && e !== this && !e.chefe && Math.abs(e.x - this.x) < 900) e.morto = true; this.escondido = false; this.x = this.A[1] + this.f.corpo + 30; this.dir = -1; espera_(this, "entra"); Som.fx("concav2"); }
  aoEntrar() { J.aviso(P("ERA SÓ ELE! O CONCAVENATOR, COM AQUELA CORCOVA.", "IT WAS JUST HIM! THE CONCAVENATOR, WITH THAT HUMP.")); J.novo(new Fujao(this.x - 70, this.y, { k: 14, dir: -1, fala: P("DEIXA O SAQUE! CORRE!", "FORGET THE LOOT! RUN!") })); }
  escolhe() { return [["chicote", "ombro", "cisca"], ["ombro", "chicote", "cisca", "bote"], ["cisca", "bote", "chicote", "ombro"]][this.furia][this.seq % (this.furia ? 4 : 3)]; }
  aoRugir() { if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item((J.trava[0] + J.trava[1]) / 2, J.cam.y + 10, 0, { cai: 1 })); } }
  e_corre(dx, a, v, j) { this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .22; if (this.t % 8 === 0) { J.fx(14, this.x - this.dir * 30, this.y - 2); J.trem(2.5); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 20) < 62 + j.mw && j.y > this.y - 40) j.ferir(this.f.dano, this.x, true); const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L + 6 : this.x >= J.trava[1] - L - 6) { espera_(this, "tonta"); this.t = 30; this.vx = -this.dir * 1.5; J.trem(11); Som.fx("lataria"); Som.fx("estrondo"); jorra(this.x + this.dir * (L - 8), this.y - 50, 18, 3, FERRUGEM_N, { tam: 3, vida: 46 }); this.chuvaDe((x, i) => new CargaN(x, this.y0), 2); } }
  e_chicote(dx, a, v, j) { const k = Math.round(38 / v), t = this.t; if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("concav2", .4); } this.vx = t > k - 5 && t < k + 5 ? this.dir * 1.6 : 0; this.grav(); if (t === k) { Som.fx("lanca"); Som.fx("asa"); J.trem(4); for (const s of [-1, 1]) J.fx(14, this.x + s * 70, this.y - 4, { vx: s }); } if (t >= k && t < k + 9 && a < 116 && j.y > this.y - 34) j.ferir(11, this.x, true); if (t > k + 34) espera_(this, "cansa"); }
  q_chicote() { const k = Math.round(38 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 13 : this.t < k + 18 ? 14 : 8; }
  e_ombro(dx, a, v, j) { const k = Math.round(32 / v), t = this.t; if (t < k) { this.vx = 0; this.encara(dx, 8); this.grav(); if (t === 2) Som.fx("concav2", .3); return; } this.vx = t < k + 18 ? this.dir * 3.7 : aprox(this.vx, 0, .4); this.grav(); if (t < k + 20 && Math.abs(dx - this.dir * 24) < 56 + j.mw && j.y > this.y - 40) j.ferir(11, this.x, true); if (t === k + 18) { J.trem(9); Som.fx("lataria"); this.chuvaDe((x, i) => new CargaN(x, this.y0), this.furia + 2); } if (t > k + 44) espera_(this, "cansa"); }
  q_ombro() { const k = Math.round(32 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 10 : this.t < k + 24 ? 15 : 12; }
  e_bote(dx, a, v, j) { const t = this.t, K = Math.round(38 / v); if (t < K) { this.vx = 0; this.encara(dx, 6); this.grav(); if (t === 3) Som.fx("concav2"); return; } if (t === K) { this.vy = -5; this.vx = lim(dx / 38, -4.4, 4.4); this.dir = Math.sign(this.vx) || this.dir; this.chao = false; this.y -= 2; Som.fx("concav", .4); } this.grav(); if (this.toca(44, 60) && j.ferir(this.f.dano, this.x, true)) this.vx *= .3; if (this.chao && t > K + 5) { J.trem(8); Som.fx("passo"); espera_(this, "cansa"); } }
  q_bote() { return this.t < Math.round(38 / vel_()) ? 10 : 11; }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [74, 60, 50][J.dif]) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : this.t < 12 ? 12 : 17; }
  dormiuN() { J.solto = false; J.cena = false; J.foco = null; J.trava = null; J.chefe = this.antes || null; this.inimigo = false; Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.novo(new Item(this.x - this.dir * 60, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 40, J.cam.y + 10, 1, { cai: 1 })); J.aviso(P("DORMIU! ENTÃO ERA ELE A VELA ATRÁS DOS CASCOS... NÉ?", "ASLEEP! SO HE WAS THE SAIL BEHIND THE HULLS... RIGHT?")); }
  desenhar(c) { if (this.est === "espera" || this.escondido) return; super.desenhar(c); if (/chicote|ombro|bote/.test(this.est) && this.t < 30 && J.t & 4 && !V.tinta) txt("!", this.x - c.x, this.y - c.y - 122, "verm", 2, "c"); }
}

// ------------------------------------------------------------------ AMARGOSPINO, o chefão. Corpo de barcaça, uma vela só da testa à ponta da cauda de remo
class EspinhoN { // espinho da vela: sobe em leque e cai na marca
  constructor(x, y, X, Y, i) { const n = 58 + i * 5; Object.assign(this, { x, y, X, Y, n, vx: (X - x) / n, vy: (Y - y) / n - .19 * n / 2, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; if (this.no) { if (this.t > this.no + 46) this.morto = true; return; } this.vy += .19; this.x += this.vx; this.y += this.vy; if (this.t > 14 && acertou(this, 4, 22)) J.jog.ferir(8, this.x); if (this.t >= this.n) { this.y = this.Y; this.no = this.t; Som.fx("osso", .1); respinga(this.x, this.Y - 8, 4, 1.6); } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (!this.no && !V.tinta && this.t % 10 < 6) { k.fillStyle = "#ff5a34"; for (const d of [-9, -3, 3]) k.fillRect(Math.round(this.X - c.x) + d, Math.round(this.Y - c.y) - 1, 4, 2); } k.save(); k.translate(x, y - (this.no ? 0 : 0)); k.rotate(this.no ? this.g || 0 : Math.atan2(this.vy, this.vx) - Math.PI / 2); if (!this.no) this.g = Math.atan2(this.vy, this.vx) - Math.PI / 2; for (let i = 0; i < 24; i++) { const w = i < 8 ? 1 + (i >> 2) : 2; k.fillStyle = "#0c0808"; k.fillRect(-w - 1, -i, w * 2 + 2, 1); k.fillStyle = i < 9 ? "#2c2020" : i & 4 ? "#ffd028" : "#d8a010"; k.fillRect(-w, -i, w * 2, 1); } k.restore(); }
}
class OndaN { // onda baixa que corre pela doca alagada: pule
  constructor(x, y, dir, v) { Object.assign(this, { x, y, dir, v, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.x += this.dir * this.v; const j = J.jog; if (this.t % 3 === 0) J.fx(0, this.x, this.y - 12, { cor: escolha(AGUA_N), tam: 2, vx: this.dir * .6, vy: -1.4, g: .14, vida: 20 }); if (Math.abs(j.x - this.x) < 9 + j.mw * .6 && j.y > this.y - 15 && j.y < this.y + 8) j.ferir(9, this.x - this.dir * 6); if (this.t > 96 || (J.trava && (this.x < J.trava[0] || this.x > J.trava[1]))) this.morto = true; }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); for (let i = -12; i <= 12; i += 2) { const a = Math.round(20 * Math.max(0, 1 - Math.abs(i - this.dir * 3) / 13) + 4 + (this.t + i & 3)); k.fillStyle = "#2c7c94"; k.fillRect(x + i, y - a, 2, a); k.fillStyle = "#7cd0dc"; k.fillRect(x + i, y - a, 2, 5); k.fillStyle = "#ffffff"; k.fillRect(x + i, y - a, 2, 2); } }
}
class Amarg extends Chefao {
  constructor(x, y) { super(x, y, "amarg", { caiu: P("O AMARGOSPINO DORMIU! DENTRO DO NAVIO AO LADO TEM ROUPA DE MERGULHO.", "THE AMARGOSPINUS IS ASLEEP! THERE IS DIVING GEAR IN THE SHIP NEXT TO YOU.") }); Object.assign(this, { calma: 64, semCauda: 1, margem: 150, funda: 0, largo: true, lascas: TABUA_N, avisoCorre: P("ELE VAI INVESTIR! SUBA NA PASSARELA!", "HE IS GOING TO CHARGE! GET ON THE CATWALK!") }); }
  get agua() { return this.y0 - 11; }
  acorda() { this.escondido = false; this.y0 = this.y; this.x = J.trava[1] + 190; this.dir = -1; this.funda = 58; espera_(this, "entra"); Som.fx("chacoalha"); Ctl.vibra(160); }
  partes() { if (/fundo|mergulha/.test(this.est) && this.funda > 30) return []; const e = this.est, b = /volta|morde|cisca|tonta|cansa/.test(e) ? 16 : 0, [cx, cy] = this.f.cab, d = this.dir; return [[this.x, this.y, this.mw + 12, this.alt + 26], [this.x + d * cx, this.y - cy + 30 + b, 32, 48], [this.x - d * (this.mw + 46), this.y - 14, 42, 46]]; }
  levar(t, f, d) { if (/fundo|mergulha/.test(this.est)) return false; if (this.est === "cansa") f *= 1.4; return super.levar(t, f, d); }
  passo() { if (this.vd > 0 && !/entra|espera/.test(this.est)) muniCai(this); if (!/fundo|mergulha|entra/.test(this.est)) this.funda = 0; const antes = this.est; super.passo(); if (this.est === "morde" && antes !== "morde" && J.trava) { const j = J.jog, c = j.x < J.trava[0] + 110 || j.x > J.trava[1] - 110; if (c && this.canto) { this.canto = 0; espera_(this, "mergulha"); } else this.canto = c ? 1 : 0; } } // nunca morde duas vezes seguidas quem está no canto: mergulha e abre espaço
  e_entra() { // primeiro só a vela cortando a água; depois ele salta entre os dois navios
    const [A, B] = J.trava, t = this.t, m = (A + B) / 2; J.cena = true; J.foco = { x: lim(this.x - 60, A + 190, B - 150), y: this.y0 - 70 }; this.vy = 0;
    if (t < 120) { this.x -= 2.6; this.y = this.y0; this.funda = 58; if (t % 6 === 0) respinga(this.x - 120, this.agua, 3, 1.6); if (t === 60) Som.fx("chacoalha"); return; }
    if (t === 120) { this.sx = this.x; Som.fx("amarg"); Som.fx("splash"); respinga(this.x - 60, this.agua, 40, 5); J.trem(8); } if (t < 166) { const k = (t - 120) / 46; this.funda = 0; this.x = this.sx + (m + 110 - this.sx) * k; this.y = this.y0 - Math.sin(k * Math.PI) * 74; return; }
    if (t === 166) { this.y = this.y0; J.trem(14); Ctl.vibra(220); Som.fx("estrondo"); respinga(this.x - 60, this.agua, 30, 4); respinga(this.x + 60, this.agua, 30, 4); } if (t === 196) { Som.fx("amarg"); J.trem(11); J.aviso(P("AMARGOSPINO! METADE ESPINOSSAURO, METADE AMARGASSAURO!", "AMARGOSPINUS! HALF SPINOSAURUS, HALF AMARGASAURUS!")); } if (t > 280) { J.cena = false; J.foco = null; espera_(this, "anda"); }
  }
  q_entra() { const t = this.t; return t < 120 ? 21 : t < 166 ? 20 : t < 190 ? 12 : t < 270 ? 9 : 8; }
  escolhe(a) { if (a < 84) return this.seq & 1 ? "garra" : "mergulha"; return [["pancada", "mergulha", "cisca", "leque"], ["leque", "pancada", "mergulha", "cisca", "garra"], ["mergulha", "leque", "cisca", "pancada", "leque"]][this.furia][this.seq % (this.furia ? 5 : 4)]; }
  aoRugir() { const [a, b] = J.trava, m = (a + b) / 2; if (this.furia === 1 && !this.deu) { this.deu = 1; J.novo(new Item(J.jog.x < m ? b - 170 : a + 170, J.cam.y + 16, 7, { cai: 1 })); J.novo(new Item(m, J.cam.y + 10, 0, { cai: 1 })); J.novo(new Item(m + 60, J.cam.y + 4, 19, { cai: 1 })); J.aviso(P("A VELA ACENDEU! OLHE AS MARCAS NO CHÃO.", "HIS SAIL LIT UP! WATCH THE MARKS ON THE FLOOR.")); } if (this.furia === 2 && !this.deu2) { this.deu2 = 1; J.novo(new Item(m, J.cam.y + 10, 1, { cai: 1 })); J.novo(new Item(m - 60, J.cam.y + 4, 18, { cai: 1 })); J.aviso(P("ELE ESTÁ FURIOSO! USE O GUINDASTE!", "HE IS FURIOUS! USE THE CRANE!")); } }
  chocalho(k) { if (this.t === 3) Som.fx("chacoalha"); if (this.t < k && this.t % 5 === 0) J.fx(0, this.x + this.dir * sorte(60, 110), this.y - sorte(70, 92), { cor: escolha(["#ffd028", "#ff3a20", "#ffffff"]), tam: 2, vx: 0, vy: -.6, g: 0, vida: 14 }); }
  e_pancada(dx, a, v, j) { // o pescoço desce como um martelo e levanta onda para os dois lados
    const k = Math.round(44 / v), t = this.t, X = this.x + this.dir * 128; this.vx = t > k - 8 && t < k ? this.dir * 2 : 0; if (t < k - 12) this.encara(dx, 10); this.grav(); this.chocalho(k); if (t === k) { J.trem(11); Ctl.vibra(110); Som.fx("estrondo"); respinga(X, this.agua, 22, 3.6); if (Math.abs(j.x - X) < 48 + j.mw && j.y > this.y - 54) j.ferir(13, this.x, true); for (const d of [-1, 1]) J.novo(new OndaN(X + d * 24, this.y0, d, 2.5 * v)); }
    if (this.furia === 2 && t === k + 30) { Som.fx("splash"); J.novo(new OndaN(X + this.dir * 24, this.y0, this.dir, 2.5 * v)); J.novo(new OndaN(X - this.dir * 24, this.y0, -this.dir, 2.5 * v)); } if (t > k + 42) espera_(this, "cansa");
  }
  q_pancada() { const k = Math.round(44 / (vel_() * (1 + this.furia * .09))); return this.t < k ? 13 : this.t < k + 30 ? 14 : 12; }
  e_leque(dx, a, v, j) { // a vela atira espinhos: cada marca é um lugar para não ficar
    const k = Math.round(48 / v), t = this.t, n = [3, 5, 6][this.furia]; this.vx = 0; if (t < 20) this.encara(dx, 10); this.grav(); this.chocalho(k); if (t >= k && t < k + n * 5 && (t - k) % 5 === 0) { const i = (t - k) / 5, X = lim(j.x + (i - (n - 1) / 2) * 60 + sorte(-6, 6), J.trava[0] + 16, J.trava[1] - 16); if (i === 0) Som.fx("lanca"); J.novo(new EspinhoN(this.x + this.dir * (70 - i * 26), this.y - 92, X, this.y0, i)); Som.fx("cospe", .1); } if (t > k + 76) espera_(this, "cansa");
  }
  q_leque() { return this.t < Math.round(48 / (vel_() * (1 + this.furia * .09))) + 30 ? 13 : 8; }
  e_garra(dx, a, v, j) { const k = Math.round(34 / v), n = Math.floor(this.t / k), f = this.t % k; if (f === 1) { if (n === 0 || Math.sign(dx) === this.dir) this.dir = Math.sign(dx) || this.dir; Som.fx(n ? "lanca" : "amarg2", .4); } this.vx = f > k * .6 && f < k * .85 ? this.dir * 3.4 : 0; this.grav(); if (f === Math.round(k * .72)) { Som.fx("lanca"); respinga(this.x + this.dir * 90, this.agua, 8, 2.4); if ((j.x - this.x) * this.dir > -20 && a < 140 && j.y > this.y - 52) j.ferir(11, this.x, true); } if (n >= 2) espera_(this, "cansa"); }
  q_garra() { const k = Math.round(34 / (vel_() * (1 + this.furia * .09))); return this.t % k < k * .6 ? 10 : 15; }
  e_mergulha() { const t = this.t; this.vx = 0; this.grav(); if (t === 6) { Som.fx("splash"); respinga(this.x - 70, this.agua, 16, 3); respinga(this.x + 70, this.agua, 16, 3); if (!this.disse) { this.disse = 1; J.aviso(P("ELE MERGULHOU! SIGA A VELA E SAIA DA FRENTE.", "HE DIVED! FOLLOW THE SAIL AND GET OUT OF ITS WAY.")); } } this.funda = Math.min(58, t * 2.1); if (t > 32) { espera_(this, "fundo"); this.lado = 0; } }
  q_mergulha() { return this.t < 10 ? 10 : 21; }
  e_fundo(dx, a, v, j) { // persegue por baixo, para de um lado, borbulha e salta
    const [A, B] = J.trava, M = this.margem, t = this.t, F = Math.round([150, 130, 112][J.dif]); this.y = this.y0; this.funda = 58; this.vy = 0; if (!this.lado) this.lado = j.x < (A + B) / 2 ? 1 : -1; if (t < F) { const al = lim(j.x + this.lado * 210, A + M, B - M), d = al - this.x; if (Math.abs(d) > 10) this.dir = Math.sign(d); this.x += lim(d * .05, -3.3 * v, 3.3 * v); if (t % 7 === 0 && Math.abs(d) > 12) respinga(this.x + this.dir * 110, this.agua, 2, 1.4); if (t % 40 === 0) Som.fx("nada", .3); return; }
    if (t === F) { this.dir = Math.sign(dx) || this.dir; Som.fx("chacoalha"); Som.fx("bolha"); } if (t % 4 === 0) respinga(this.x + this.dir * sorte(20, 120), this.agua, 3, 1.8); if (t > F + 40 / v) { espera_(this, "salta"); this.sx = this.x; this.al = lim(j.x + j.vx * 6 + this.dir * [40, 14, 6][J.dif], A + M, B - M); /* passa um pouco do alvo: dá para correr por baixo */ if (!this.disse2) { this.disse2 = 1; J.aviso(P("CORRA POR BAIXO DO SALTO!", "RUN UNDER HIS LEAP!")); } this.funda = 0; Som.fx("amarg"); Som.fx("splash"); respinga(this.x, this.agua, 34, 5); }
  }
  q_fundo() { return 21; }
  e_salta(dx, a, v, j) { const n = 50, k = this.t / n; this.vx = this.vy = 0; if (k < 1) { this.x = this.sx + (this.al - this.sx) * k; this.y = this.y0 - Math.sin(k * Math.PI) * 78; if (k > .12 && Math.abs(j.x - this.x - this.dir * 20) < 108 + j.mw && j.y > this.y - 58 && j.y - j.alt < this.y - 6) j.ferir(this.f.dano, this.x, true); return; } this.y = this.y0; this.chao = true; J.trem(13); Ctl.vibra(150); Som.fx("estrondo"); for (const d of [-1, 1]) { respinga(this.x + d * 80, this.agua, 18, 4); if (this.furia) J.novo(new OndaN(this.x + d * 120, this.y0, d, 2.5 * v)); } espera_(this, "cansa"); }
  q_salta() { return 20; }
  e_corre(dx, a, v, j) { this.vx = this.dir * this.f.cor * v; this.grav(); this.an += .22; if (this.t % 8 === 0) { respinga(this.x + this.dir * 100, this.agua, 4, 2.4); J.trem(3); Som.fx("passo", .1); } if (Math.abs(dx - this.dir * 40) < 118 + j.mw && j.y > this.y - 38) j.ferir(this.f.dano, this.x, true); const L = this.f.corpo; if (this.dir < 0 ? this.x <= J.trava[0] + L + 4 : this.x >= J.trava[1] - L - 4) { espera_(this, "tonta"); this.t = 10; this.vx = -this.dir * 1.5; J.trem(13); Som.fx("estrondo"); Som.fx("quebra"); jorra(this.x + this.dir * (L - 4), this.y - 40, 24, 3.4, TABUA_N, { tam: 3, vida: 50 }); } }
  e_cansa() { this.vx = aprox(this.vx, 0, .25); this.grav(); if (this.t > [84, 68, 56][J.dif] - this.furia * 6) espera_(this, "anda"); }
  q_cansa() { return this.dor > 0 ? 16 : this.t < 14 ? 12 : 17; }
  quadro() { if (this.est === "ruge" && this.furia) return this.t < 20 ? 9 : 22; return super.quadro(); }
  desenhar(c) {
    if (this.est === "espera" || this.escondido) return; const f = this.funda, s = /pancada|leque/.test(this.est) && this.t < 44 ? (J.t & 2 ? 1 : -1) : 0, C = s ? { x: c.x + s, y: c.y } : c; if (f > 0) { const y = this.y; this.y = y + f; sobreAgua(c, this.agua + 2, () => super.desenhar(C)); this.y = y; if (!V.tinta && f > 40) { const k = V.c, Y = Math.round(this.agua - c.y) + 1; k.fillStyle = "#e8fbff"; for (let i = -150; i < 150; i += 9) k.fillRect(Math.round(this.x - c.x + i + Math.sin(J.t * .1 + i) * 2), Y, 6, 1); } } else super.desenhar(C);
    if (V.tinta || this.vd <= 0 || !this.furia || f > 0) return; const p = .5 + .5 * Math.sin(J.t * .16); if (this.furia === 2 || p > .3) for (let i = 0; i < 6; i++) { const X = this.x - c.x + this.dir * (96 - i * 44), Y = this.y - c.y - [76, 84, 104, 112, 82, 72][i]; if ((J.t >> 2) + i & 1) halo(X, Y, this.furia === 2 ? 13 : 9, this.furia === 2 ? "#ff5a20" : "#ffd028"); } if (/pancada|leque|garra/.test(this.est) && this.t < 34 && J.t & 4) txt("!", this.x - c.x + this.dir * 100, this.y - c.y - 128, "verm", 2, "c");
  }
}

const meioNav = (e, f) => jaPassou(e, f) || new Nada_();
Object.assign(CRIAR, {
  masia: e => new Masia(e.X, e.Y, e), ferrad: e => new Ferrad(e.X, e.Y, e), carang: e => new Carang(e.X, e.Y), aven: e => new AveN(e.X, e.Y), enfn: e => new EnfN(e.X, e.Y, e), gancheira: e => new Gancheira(e.X, e.Y, e), escudeiro: e => new Escudeiro(e.X, e.Y, e), canhaon: e => new CanhaoN(e.X, e.Y, e), pareden: e => new ParedeN(e.X, e.Y, e), flut: e => new Flut(e.X, e.Y, e),
  patrulha: e => meioNav(Object.assign({}, e, { X: e.x1 * T }), () => new Patrulha(e.X, e.Y, e)), corcova: e => meioNav(e, () => new Corcova(e.X, e.Y, e)), contn: e => new ContN(e.X, e.Y, e), velan: e => meioNav(e, () => new VelaN(e.X, e.Y, e)), guindn: e => (J.guindN = new GuindN(e.X, e.Y, e)), concavn: e => meioNav(e, () => new ConcavN(e.X, e.Y, e)), alavn: e => new Botao(e.X, e.Y, { f: "obj_navios3", q: 1, dy: -40, espera: 560, txt: P("A ALAVANCA SOLTA A ÂNCORA DO GUINDASTE!", "THE LEVER DROPS THE CRANE'S ANCHOR!"), faz: () => J.guindN ? J.guindN.solta() : false })
});

// ------------------------------------------------------------------ os fundos: cascos de toda época até o horizonte e pescoços de plesiossauro no mar
const PLESIOS = [[250, 8, .24], [620, 9, .27], [980, 8, .21], [1320, 9, .25], [1700, 8, .28]];
const plesiosN = (C, cam, t, sobe) => { const era = V.tom, k = V.c, y0 = Math.round(108 + sobe * .07); V.tom = "#a8c0cc"; for (const [x, q, e] of PLESIOS) { const X = Math.round(x - cam.x * .17 + Math.sin(t * .003 + x) * 14), a = Math.sin(t * .006 + x), y = Math.round(y0 + (a < -.4 ? (-.4 - a) * 44 : 0)); if (X < -40 || X > V.W + 40) continue; k.save(); k.beginPath(); k.rect(0, 0, V.W, y0); k.clip(); spr("fauna_navios", q, X, y, x % 3 > 1, { esc: e }); k.restore(); k.fillStyle = "#d8f0f4"; k.fillRect(X - 8, y0, 16, 1); } V.tom = era; };
PECAS.navios = ["meio2_navios", [[3, 16, 80, 108]], [[84, 0, 58, 124]], [[143, 0, 83, 124], [226, 0, 22, 84]], [[226, 88, 80, 36]], [[297, 40, 81, 46], [307, 86, 71, 38]], [[378, 40, 89, 84]], [[468, 66, 81, 58]]];
Object.assign(CENARIOS, {
  navios: { chao: 42, l: [["pano", "pano_navios", { y: -28, vy: .07 }], ["faz", plesiosN], ["nevoa", "rgba(196,214,216,.12)"], ["solta", "navios", { v: .44, base: 164, vy: .5, vao: [40, 150] }]] },
  porao3: { chao: 42, l: [["pano", "pano_cargueiro", { y: -26, vy: .1 }]] },
  docas: { chao: 38, l: [["pano", "pano_docas", { y: -26, vy: .1 }]] }
});

Object.assign(CONSTRUIR, {
  navios() {
    const W = 606, H = 56, A = 42, D = 34, F = 42, E = 38, LUTA = [510, 562], m = new Mapa(W, H, "navios"); m.ini = [4, A]; m.fim = [597, E]; m.cor = ["#0c3440", "#2c8094", "#c8f0f4"]; m.cacos = TABUA_N; m.quebra = "navios"; m.suave = 1; m.malha = 1; m.fundoA = "pano_naufragio"; m.fundoY = 26; m.peixes = "cardume";
    m.trechos = [{ x0: 0, x1: 112, terra: "navios", cen: "navios", p0: 0, p1: 298 }, { x0: 112, x1: 207, terra: "tabuas", cen: "navios", p0: 0, p1: 298 }, { x0: 207, x1: 298, terra: "navios", cen: "navios", p0: 0, p1: 298 }, { x0: 298, x1: 432, terra: "casco", cen: "porao3", mescla: 90 }, { x0: 432, x1: W, terra: "tabuas", cen: "docas", mescla: 120 }];
    m.metas = [[24, A], [48, A], [76, A], [84, 43], [100, A], [110, D], [130, D], [148, D], [170, D], [185, 31], [200, 28], [212, 31], [222, 43], [230, 42], [244, A], [256, 43], [264, 42], [274, 43], [284, 42], [293, 43], [306, F], [330, F], [350, 40], [372, F], [400, F], [409, F], [412, D], [430, D], [448, E], [468, E], [492, E], [597, E, "arena"]];
    // 1. a praia, com poças de maré
    m.terreno([[0, A], [24, A], [26, 43], [36, 43], [38, A], [50, A], [54, 40], [66, 40], [70, A], [79, A]]).vau(25, 36, A, 1); m.terreno([[89, A], [96, A], [98, 43], [104, 43], [106, A], [112, A]]).vau(97, 104, A, 1).agua(79, 88, 44);
    // 2. o galeão partido ao meio e o castelo de popa, com o camarote por baixo
    m.escalar(109, D + 1, A - 1, 3).plat(109, D, 3, "nada").terreno([[112, D], [150, D]]).agua(150, 165, 46).terreno([[166, D], [207, D]]); m.cipo(159, 164, 28); m.bloco(188, 28, 19, 3).bloco(199, 28, 8, 6);
    // 3. o canal entre os navios, com um banco de areia no meio
    m.agua(207, 236, 44).terreno([[237, A], [252, A]]).agua(252, 297, 44);
    // 4. o porão do cargueiro
    m.terreno([[298, F], [344, F]]).agua(344, 357, 46).terreno([[358, F], [411, F]]).escalar(408, D + 1, F - 1, 3).plat(408, D, 3, "nada");
    // 5. as docas
    m.terreno([[411, D], [434, D], [442, E], [460, E]]).agua(460, 471, 44).terreno([[472, E], [W, E]]).vau(LUTA[0], LUTA[1] - 1, E - 1, 1);

    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), n2 = de("navios2"), n3 = de("navios3"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, verga = (x, y, w) => m.plat(x, y, w || 7, "navios"), passa = (x, y, w) => m.plat(x, y, w || 7, "navios2");
    // peça em que dá para subir: o desenho afunda um pouquinho no chão para o topo bater com a linha dos blocos
    const topo = (f, n, x, y, w, q) => { const h = altN("obj_" + f, n) / T, k = Math.max(1, Math.floor(h - .15)); m.obj(n, x, y + (h - k) + .1, Object.assign({ f }, q)); if (w) nada(x, y - k, w); return y - k; }, aviso = (x, y, raio, a, b) => e("aviso", x, y, { raio, txt: P(a, b) }), barris = (x, y, q) => topo("navios", 3, x, y, 2, q), pedraN = (x, y, q) => { n3(4, x, y, q); };

    // 1. praia
    aviso(5, A, 60, "NAVIO DE VELA, CARGUEIRO, SUBMARINO... TUDO NA MESMA PRAIA. QUEM TROUXE ISSO PARA CÁ?", "A SAILING SHIP, A FREIGHTER, A SUBMARINE... ALL ON THE SAME BEACH. WHO BROUGHT THEM HERE?"); o(4, 9, A); o(5, 17, A); e("enfn", 13, A, { q: 10 }); for (const [x, q] of [[12, null], [22, 17]]) e("ferrad", x, A, { vir: q != null, q }); e("carang", 20, A); e("aven", 9, A - 3.6); it([[15, A, 0], [31, 43, 11], [42, A, 0]]);
    aviso(20, A, 30, "ESSE CARANGUEJO-FERRADURA VIROU. QUE TAL DESVIRAR O COITADO?", "THIS HORSESHOE CRAB IS UPSIDE DOWN. HOW ABOUT GIVING IT A HAND?"); pedraN(31, 43.2); e("ferrad", 28, 43, {}); e("ferrad", 34, 43, {}); e("masia", 41, A, { dir: -1 }); o(7, 46, A + .2); nada(46, A - 1, 3); it([[46, A - 1, 17]]); e("carang", 49, A);
    o(5, 58, 40, { vira: 1 }); e("masia", 58, 40, { dir: -1 }); e("masia", 63, 40, { dir: -1 }); barris(55, 40); it([[55, 37, 1], [61, 40, 0]]); e("posto", 67, 41.5); m.ents[m.ents.length - 1].x = 71.6; m.ents[m.ents.length - 1].y = A; n3(3, 75, A); aviso(72, A, 30, "A ÁGUA AQUI É FUNDA. VÁ PELO BOTE VIRADO!", "THE WATER IS DEEP HERE. USE THE OVERTURNED BOAT!"); e("flut", 84.2, 44, {});
    e("corcova", 92, A, { de: 89.6, ate: 112, tampas: [["obj_navios", 5, 84.5], ["obj_navios", 7, 90.6, 1], ["obj_navios2", 0, 96.4], ["obj_navios", 7, 102.4]], txt: P("TEM UMA VELA PASSANDO ATRÁS DOS CASCOS... E NÃO É DE BARCO.", "THERE IS A SAIL MOVING BEHIND THE HULLS... AND IT IS NOT A SHIP'S.") }); it([[92, A, 0], [101, 43, 19]]); e("ferrad", 100, 43, { vir: 1, q: 11 }); e("masia", 104, A, { dir: -1 }); o(6, 110, D + .4, { topo: 1 }); aviso(106, A, 28, "UM GALEÃO! SUBA PELA REDE.", "A GALLEON! CLIMB THE NET.");

    // 2. galeão
    o(0, 121, D + .2); barris(117.6, D); verga(119, 28); verga(126, 26, 5); verga(119, 23, 5); it([[122, 28, 0], [128, 26, 17], [121, 23, 11], [122.6, 23, 18]]); e("aven", 124, 28); e("aven", 120, 23); e("posto", 114.4, D); it([[126, D, 0]]); e("gancheira", 131, D, { corda: 1 }); barris(137, D); it([[137, D - 3, 20]]); o(0, 143, D + .2, { vira: 1 }); verga(140, 28, 6); it([[142.6, 28, 9]]); e("escudeiro", 145, D, { dir: -1 }); o(4, 148.4, D);
    e("quebra", 153, D - 1, { w: 4 }); e("quebra", 157, D - 2, { w: 3 }); it([[153, D - 3, 17], [161.6, 31, 0]]); aviso(148, D, 26, "O NAVIO PARTIU NO MEIO. PULE NAS VERGAS E AGARRE O CABO.", "THE SHIP BROKE IN HALF. JUMP ON THE SPARS AND GRAB THE ROPE.");
    e("posto", 168.6, D); e("canhaon", 173, D, { dir: 1 }); aviso(171, D, 30, "O CANHÃO AINDA TEM PÓLVORA! ACENDA O PAVIO.", "THE CANNON STILL HAS POWDER! LIGHT THE FUSE."); e("velo", 180, D, { dir: -1, fraco: 1 }); e("velo", 183.6, D, { dir: -1 }); e("pareden", 189, D, { premio: [] }); it([[192, D, 7], [194, D, 11], [196, D, 18], [197.6, D, 1]]); n3(2, 195, D); e("enfn", 192.6, D, { q: 11 }); aviso(194, D, 24, "DIÁRIO DO CAPITÃO, 1650: O CÉU ABRIU E O MAR SUMIU.", "CAPTAIN'S LOG, 1650: THE SKY OPENED AND THE SEA WAS GONE.");
    verga(182, 31, 6); it([[185, 31, 0]]); o(3, 191, 28); nada(191, 25, 2); it([[191, 25, 16], [197, 28, 17]]); e("gancheira", 198, 28, { corda: 1, perto: 96 }); e("posto", 204, 28); e("aven", 201, 28);

    // 3. o canal e o barco de patrulha
    verga(210, 31, 5); verga(216, 35, 5); it([[212, 31, 0]]); e("patrulha", 230, 44, { x0: 210, x1: 296 }); e("flut", 224, 44, {}); e("flut", 231.6, 44, { cont: 1 }); it([[231, 41, 17]]); e("aven", 233, 41.6);
    e("posto", 240, A); n3(4, 246, A); e("masia", 247, A, { dir: -1 }); e("masia", 250, A, { dir: -1 }); e("ferrad", 243, A, { vir: 1, q: 7 }); it([[242, A, 0], [248.4, A, 19]]); e("carang", 251, A); o(5, 246, A);
    e("flut", 256, 44, { vira: 1 }); e("flut", 264, 44, { cont: 1, vira: 1 }); e("flut", 271.4, 44, { dx: 4 }); e("flut", 284, 44, { cont: 1 }); e("flut", 293, 44, {}); it([[264, 41, 0], [267, 41, 11], [283, 41, 17]]); e("aven", 286, 41.6);

    // 4. o porão do cargueiro
    aviso(300, F, 34, "O PORÃO DE UM CARGUEIRO. ESSES CONTÊINERES ESTÃO SE MEXENDO?", "A FREIGHTER'S HOLD. ARE THOSE CONTAINERS MOVING?"); e("posto", 300.6, F); it([[304, F, 0]]); n2(6, 303, F); e("contn", 313, F, { n: 1, raio: 5 }); const c1 = topo("navios2", 1, 326, F, 9); barris(320, F); it([[326, c1, 1], [329, c1, 17]]); e("escudeiro", 333, F, { dir: -1 }); passa(331, c1 - 3, 7); it([[334, c1 - 3, 11]]); m.obj(5, 332, c1 - 8, { f: "navios2", topo: 1 }); n2(7, 338, F); e("corcova", 338, F, { de: 299, ate: 341, tampas: [["obj_navios2", 0, 333.4], ["obj_navios2", 0, 340.6, 1]] }); it([[340, F, 0]]);
    e("elevador", 347, 41, { dx: 0, dy: -3, w: 4, per: 260 }); e("elevador", 351.4, 38, { dx: 3, w: 4, per: 240 }); it([[351, 36, 16]]); aviso(341, F, 24, "PORÃO ALAGADO! USE AS PLATAFORMAS.", "FLOODED HOLD! USE THE PLATFORMS.");
    e("posto", 360, F); it([[361.6, F, 0]]); const G = [365, 406]; for (const x of [375, 396]) topo("navios2", 0, x, F, 9); barris(369.6, F); barris(390, F); barris(381, F); barris(401.6, F); e("concavn", 386, F, { x0: G[0], x1: G[1] }); o(6, 409.4, D + .4, { topo: 1 });

    // 5. o convés e as docas
    aviso(413, D, 30, "AR PURO! O CAIS É LOGO ALI, ENTRE OS DOIS NAVIOS.", "FRESH AIR! THE DOCK IS RIGHT THERE, BETWEEN THE TWO SHIPS."); e("posto", 414, D); it([[417, D, 7], [420, D, 0]]); n2(3, 424, D); e("gancheira", 422, D, { corda: 1 }); e("escudeiro", 430, D, { dir: -1 }); n2(4, 432.6, D); barris(446, E); it([[446, E - 3, 17], [451, E, 20]]); e("contn", 454, E, { n: 2, raio: 5.4 }); n2(4, 459, E); passa(460, E, 6); e("quebra", 468.4, E, { w: 4 }); e("velan", 461, 44, { x0: 460, x1: 472 }); it([[463, E, 0]]);
    e("posto", 475, E); n3(5, 480, E); n3(6, 485, E); e("escudeiro", 484, E, { dir: -1 }); e("gancheira", 489, E, { corda: 1, perto: 84 }); barris(480.6, E - 0); it([[487, E, 0]]); e("aviso", 494, E, { raio: 26, txt: P("SILÊNCIO DEMAIS. ATÉ AS GAIVOTAS FORAM EMBORA...", "TOO QUIET. EVEN THE SEAGULLS ARE GONE...") }); e("posto", 497, E); it([[499.4, E, 7], [501.6, E, 0], [503.6, E, 1], [505.4, E, 19]]); n2(4, 507.6, E);
    // 6. a doca alagada entre os dois navios
    passa(516, E - 3); passa(532.5 | 0, E - 3, 8); passa(549, E - 3); e("alavn", LUTA[0] + 2.6, E, {}); e("alavn", LUTA[1] - 2.6, E, {}); e("guindn", (LUTA[0] + LUTA[1]) / 2, E, { amp: 13, alto: 112 });
    e("arena", LUTA[0], E, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefenavios", chefe: (x, y) => new Amarg(x, y) }); n2(4, 566, E); n3(7, 572, E); n3(2, 580, E); o(7, 588, E); e("saida", 597, E, { invis: 1 });
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
