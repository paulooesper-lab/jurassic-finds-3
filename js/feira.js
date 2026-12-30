// Jurassic Finds, fase 6: Feira da Glória (barracas, churrasquinho, a turista, laranja como arma, o Ovirraptor) e Praça Paris (o mamute sem pelos)
"use strict";
PLAT_Q.feira = 3; SOBRA.feira = 3;
const SUCO = ["#ff8c1a", "#ffb43c", "#ffd86a", "#e8601a"], LAR = ARMAS.findIndex(a => a.id === "laranja");
Object.assign(CABECUDO, { penta: { anda: [0, 1, 2, 3], corre: [4, 5, 6], bate: 7, parado: 8, ruge: 9, tonto: 10, dorme: 11, frente: 76, voz: "penta", txt: P("A TESTA DE CINCO CHIFRES SEGURA O DARDO! JOGUE LARANJA OU ACERTE POR TRÁS!", "THE FIVE-HORNED FACE STOPS DARTS! THROW ORANGES OR HIT HIM FROM BEHIND!") } });
Object.assign(CALMO, { camara: { anda: [0, 1, 2, 3], parado: 5, come: 4, chama: 5, susto: 5, corre: [0, 1, 2, 3], voz: "camara", nome: P("CAMARASSAURO", "CAMARASAURUS") } });
Object.assign(FERA, { mamute: { mw: 50, alt: 122, res: 1e9, v: 1.3, cor: 3.8, dano: 14, cab: [96, 86], corpo: 114, vida: [42, 60, 62], couro: .7, voz: "mamute", voz2: "mamute2", nome: P("O MAMUTE SEM PELOS", "THE HAIRLESS MAMMOTH"), q: CHQ } });

// ------------------------------------------------------------------ laranja: arremesso em arco, estoura em quem acertar
class Laranja {
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true, giro: 0 }); }
  passo() {
    this.t++; this.vy += .2; this.giro += this.vx * .08; const m = J.mapa, nx = this.x + this.vx, ny = this.y + this.vy, bate = J.golpe(nx, ny, 7, 7, "laranja", 1.4, Math.sign(this.vx) || 1, true), p = !bate && this.vy > 0 ? m.piso(nx, this.y - 1, ny, true, true) : null; this.x = nx; this.y = p != null ? p : ny;
    if (bate || p != null || m.cheio(nx, ny)) { this.morto = true; J.novo(new Bagaco(this.x, this.y - (p != null ? 5 : 0))); jorra(this.x, this.y - 4, 12, 2.6, SUCO, { tam: 2, vida: 26 }); Som.fx("gosma"); if (bate) Som.fx("acerto"); } else if (this.t > 170 || this.y > m.h * T + 40) this.morto = true;
  }
  desenhar(c) { spr("frutas", 0, this.x - c.x, this.y - c.y + 5, false, { giro: this.giro, esc: .95 }); }
}
class Bagaco { constructor(x, y) { Object.assign(this, { x, y, t: 0, proj: true }); } passo() { if (++this.t > 12) this.morto = true; } desenhar(c) { spr("frutas", 1, this.x - c.x, this.y - c.y + 10, false, { esc: .6 + this.t * .05, alfa: this.t > 7 ? .6 : 1 }); } }
class CaixaL { // caixote de laranjas: enche a mão. volta = quadros até encher de novo
  constructor(x, y, o) { Object.assign(this, { x, y, t: 0, n: (o && o.n) || 10, volta: o && o.volta, cai: o && o.cai, some: 0, vy: 0 }); }
  passo() {
    this.t++; if (this.some > 0) { this.some--; return; } if (this.cai) { this.vy += .2; const p = J.mapa.piso(this.x, this.y - 1, this.y + this.vy, true, true); if (p != null) { this.y = p; this.cai = 0; } else this.y += this.vy; }
    const j = J.jog; if (!j.muni || j.est === "morto" || Math.abs(j.x - this.x) > 16 + j.mw || j.y < this.y - 26 || j.y - j.alt > this.y || !((j.muni[LAR] || 0) < ARMAS[LAR].max)) return; const antes = j.muni[LAR] || 0; j.muni[LAR] = Math.min(ARMAS[LAR].max, antes + this.n); Som.fx("item");
    if (antes < 1) { j.arma = LAR; j.carga = 0; J.mostraArma = 150; } if (!J.sabeLar) { J.sabeLar = 1; J.aviso(P("LARANJA NA MÃO! O BOTÃO DE TIRO JOGA NELES!", "ORANGES! THE FIRE BUTTON THROWS THEM!")); } else J.aviso(`+${j.muni[LAR] - antes} ${T_(ARMAS[LAR].nome)}`); if (this.volta) this.some = this.volta; else this.morto = true;
  }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; if (this.some > 0) { if (this.some < 40 && this.some & 2) spr("frutas", 11, x, y + 2); return; } spr("frutas", 11, x, y + 2); if (this.t % 90 < 8) halo(x, y - 14, 12, "#ffd86a"); }
}
class BancaF extends Barraca { // banca de frutas: tomba quando o Pentaceratops bate (ou sozinha, se ninguém bater) e espalha laranja
  constructor(x, y, o) { super(x, y, Object.assign({ f: "feira", q: 0 }, o)); this.sempre = true; }
  quebra(d) { if (this.foi) return; super.quebra(d); this.tq = J.t; this.dq = d; jorra(this.x, this.y - 40, 40, 4.4, SUCO, { tam: 4, vida: 70 }); for (const [dx, n] of [[-50, 12], [50, 12]]) J.novo(new CaixaL(this.x + dx, this.y - 40, { n, cai: 1, volta: 1500 })); J.aviso(P("A BANCA TOMBOU! PEGUE AS LARANJAS E JOGUE NELES!", "THE STALL FELL! GRAB THE ORANGES AND THROW THEM!")); }
  passo() { const j = J.jog; if (!this.foi && j.x > this.x + 70 && j.x < this.x + 300 && Math.abs(j.y - this.y) < 200) this.quebra(1); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y + 3, t = J.t - this.tq; if (!this.foi) return spr("obj_feira", 0, x, y); if (t < 9) return spr("obj_feira", 0, x, y, false, { giro: this.dq * t * .05 }); spr("obj_banca", 0, x, y + (t < 13 ? -3 : 0), this.dq < 0); }
}
class Penta extends Paquir { // Pentaceratops: laranja no olho deixa tonto
  constructor(x, y, o) { super(x, y, Object.assign({}, o, { n: "penta" })); this.res = 8; this.alt = 72; }
  levar(t, f, d) { if (t === "laranja" && !this.fora) { this.tonto = 110; espera_(this, "ronda"); Som.fx("penta", .4); if (!this.suco) { this.suco = 1; J.aviso(P("SUCO DE LARANJA NO OLHO! ELE FICOU TONTO!", "ORANGE JUICE IN THE EYES! HE IS DIZZY!")); } } return super.levar(t, f, d); }
}

// ------------------------------------------------------------------ compys de cena: só atuam (pulam na banca, puxam vestido, dançam)
const compyF = (x, y) => { const b = new Compy(x, y); b.pele = "compyf"; return b; };
class Churras { // churrasquinho: ele chama a freguesia, os compys pulam na banca e comem tudo
  constructor(x, y) { Object.assign(this, { x, y, est: 0, t: 0, largo: true, sempre: true, b: [], comidos: [] }); }
  passo() {
    this.t++; const j = J.jog, d = Math.abs(j.x - this.x), perto = d < 270 && Math.abs(j.y - this.y) < 130; this.fala = null;
    if (this.comidos.length < 6 && this.t % 9 === 0 && perto) J.fx(0, this.x + sorte(-34, 14), this.y - 56, { cor: escolha(["#c8c8d0", "#a8a8b4", "#e8e8f0"]), tam: 2, vx: sorte(-.1, .25), vy: -.55, g: 0, vida: 44 });
    if (this.est === 0) { if (perto) this.fala = P("OLHA O CHURRASQUINHO! TRÊS POR DEZ!", "BARBECUE! THREE FOR TEN!"); if (perto && d < 150) { this.est = 1; this.t = 0; this.b = Array.from({ length: 7 }, (_, i) => ({ x: this.x + 190 + i * 24, y: this.y, vx: -2.9 - (i % 3) * .2, vy: 0, i, e: "corre", t: -i * 3, a: this.x - 34 + (i % 6) * 10 })); Som.fx("compy"); } return; }
    if (this.est === 1) {
      const em = this.b.filter(b => b.e === "come").length; if (this.t > 34) this.fala = em > 2 ? P("XÔ! XÔ, BICHO! ISSO É PICANHA!", "SHOO! SHOO! THAT'S PRIME BEEF!") : P("EPA! EPA! OLHA A FILA!", "HEY! HEY! THERE'S A LINE!"); for (const b of this.b) this.anda(b);
      if (this.comidos.length >= 6 && this.t > 250) { this.est = 2; this.t = 0; this.b.forEach((b, i) => { b.e = "foge"; b.vy = -3 - i % 3 * .5; b.vx = (i % 2 ? 2.8 : -2.8) * (1 + i * .05); }); Som.fx("compy"); Som.fx("papel"); } return;
    }
    for (const b of this.b) this.anda(b); if (this.est === 2 && this.t === 50) { this.b = this.b.filter(b => b.i > 1); for (const s of [150, 185]) J.novo(compyF(this.x + s, this.y - 4)); } if (this.t > 260) this.b = [];
    if (this.est === 2) { if (perto) this.fala = P("COMERAM TUDO! ATÉ A FAROFA!", "THEY ATE IT ALL! EVEN THE SIDES!"); if (this.t > 170) { this.est = 3; this.t = 0; } } else if (this.est === 3) { if (perto) this.fala = P("SOBROU O PALITO... AH, ESSE EU TINHA ESCONDIDO! É SEU!", "JUST THE STICK LEFT... OH, I HID THIS ONE! IT'S YOURS!"); if (this.t === 60) { J.novo(new Item(this.x + 60, this.y - 50, 9, { cai: 1 })); J.novo(new Item(this.x + 82, this.y - 50, 9, { cai: 1 })); Som.fx("vida"); } if (this.t > 170) { this.est = 4; this.t = 0; } } else if (perto && this.t % 420 < 130) this.fala = P("DOMINGO QUE VEM TEM MAIS!", "COME BACK NEXT SUNDAY!");
  }
  anda(b) {
    b.t++; if (b.t < 0) return; if (b.e === "corre") { b.x += b.vx; if (Math.abs(b.x - b.a) < 74) { b.e = "pula"; b.t = 0; b.vy = -5.4; const n = 32; b.vx = (b.a - b.x) / n; Som.fx("compy", .2); } return; }
    if (b.e === "pula") { b.x += b.vx; b.vy += .24; b.y += b.vy; if (b.vy > 0 && b.y > this.y - 47) { b.y = this.y - 47; b.e = "come"; b.t = 0; b.x = b.a; Som.fx("comer"); } return; }
    if (b.e === "come") { if (b.t % 34 === 20 && this.comidos.length < 6) { const n = [0, 1, 2, 3, 4, 5].filter(i => !this.comidos.includes(i)).sort((p, q) => Math.abs(p - (b.a - this.x + 34) / 10) - Math.abs(q - (b.a - this.x + 34) / 10))[0]; this.comidos.push(n); Som.fx("comer"); jorra(b.x, b.y - 8, 6, 2.4, ["#c86a2a", "#7a3410", "#f0c878"], { tam: 2, vida: 34 }); J.novo(new Voa(b.x, b.y - 10, b.i % 2 ? 6 : 7, sorte(-2, 2), -3.4)); } return; }
    if (b.e === "foge") { b.vy += .26; b.x += b.vx; b.y = Math.min(this.y, b.y + b.vy); if (b.y >= this.y) { b.vy = b.t % 40 === 0 ? -2.4 : 0; if (b.t % 46 === 20) Som.fx("cospe", .3); } }
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y, k = V.c, e = this.est, t = this.t; if (x < -330 || x > V.W + 330) return;
    const X = Math.round(x) - 40, Y = Math.round(y) - 55; k.save(); k.beginPath(); k.rect(X - 2, Y + 7, 90, 60); for (let i = 0; i < 7; i++) if (!this.comidos.includes(i)) k.rect(X + i * 10, Y - 2, i === 6 ? 30 : 10, 10); k.clip(); spr("obj_feira", 5, x, y + 3); k.restore(); if (this.comidos.length < 6 && !V.tinta) halo(x - 8, y - 44, 13, "#ff8c1a");
    const v = e === 0 ? (t % 200 < 120 ? (t >> 3 & 1 ? 0 : 0) : 1) : e === 1 ? (t < 34 ? 1 : t % 80 < 30 ? 2 : 3) : e === 2 ? 4 : e === 3 ? 5 : t % 420 < 130 ? 6 : 5, tr = (e === 1 && t > 34 && t & 4) || (e === 2 && t & 8) ? 1 : 0; spr("churras", v, x - 62 + tr + (e === 0 && v === 0 ? t >> 3 & 1 : 0), y + 2);
    for (const b of this.b) if (b.t >= 0) spr(["compyv", "compyc", "compyf"][b.i % 3], b.e === "come" ? (b.t + b.i * 7) % 22 < 14 ? 7 : 10 : b.e === "pula" || b.y < this.y - 2 ? 5 : (b.t >> 2) & 3, b.x - c.x, b.y - c.y, b.e === "come" ? b.i % 2 : b.vx < 0); if (this.fala && !V.tinta) balao(x - 62, y - 62, this.fala);
  }
}
class Voa { constructor(x, y, q, vx, vy) { Object.assign(this, { x, y, q, vx, vy, t: 0, proj: true }); } passo() { this.t++; this.vy += .16; this.x += this.vx; this.y += this.vy; if (this.t > 60) this.morto = true; } desenhar(c) { spr("frutas", this.q, this.x - c.x, this.y - c.y + 8, false, { giro: this.t * .22 }); } }

class Turista { // fotografa a feira; um compy puxa a saia do vestido e sai correndo com ele. Por baixo, roupa de ginástica
  constructor(x, y, o) { Object.assign(this, { x, y, est: 0, t: 0, dir: -1, sempre: true, largo: true, ate: ((o && o.ate) || x / T + 20) * T, an: 0 }); }
  vai(e) { this.est = e; this.t = 0; }
  passo() {
    this.t++; const j = J.jog, d = Math.abs(j.x - this.x), perto = d < 270 && Math.abs(j.y - this.y) < 130; this.fala = null;
    switch (this.est) {
      case 0: if (perto) { this.fala = P("SORRIA, GLÓRIA! QUE FEIRA LINDA!", "SMILE! WHAT A BEAUTIFUL MARKET!"); if (this.t % 100 === 50) { this.luz = 7; Som.fx("luz", .3); } if (d < 140) { this.vai(1); this.cx = this.x + 230; Som.fx("compy"); } } break;
      case 1: this.cx -= 3.6; if (this.cx <= this.x + 27) { this.cx = this.x + 27; this.vai(2); Som.fx("papel"); } break;
      case 2: this.fala = this.t < 50 ? P("UÉ? QUEM TÁ PUXANDO A MINHA SAIA?", "HUH? WHO'S PULLING MY DRESS?") : P("LARGA! LARGA, BICHINHO!", "LET GO! LET GO, YOU!"); if (this.t > 50) { this.cx = this.x + 30 + Math.sin(this.t * .3) * 3; if (this.t % 18 === 0) { Som.fx("caixa", .1); J.fx(14, this.cx + 8, this.y - 2); } if (this.t % 40 === 0) Som.fx("compy", .2); } if (this.t > 140) { this.vai(3); Som.fx("mola"); jorra(this.x + 14, this.y - 26, 26, 3.4, ["#ffd23c", "#e85a90", "#ff9ab8", "#4aa85a"], { tam: 3, vida: 46 }); this.c = J.novo(new CompyVest(this.x + 34, this.y - 6, this.ate)); } break;
      case 3: this.fala = P("AAAI! MEU VESTIDO!", "EEEK! MY DRESS!"); if (this.t > 110) this.vai(4); break;
      case 4: this.dir = Math.sign(j.x - this.x) || this.dir; if (perto) this.fala = P("AINDA BEM QUE EU VIM PRONTA PRA GINÁSTICA!", "GOOD THING I CAME READY FOR THE GYM!"); if (this.t > 130) this.vai(5); break;
      case 5: this.dir = Math.sign(j.x - this.x) || this.dir; if (perto) this.fala = P("PEGA AQUELE LADRÃOZINHO PRA MIM? TOMA ISSO!", "CATCH THAT LITTLE THIEF FOR ME? TAKE THIS!"); if (this.t === 40) { J.novo(new Item(this.x + this.dir * 26, this.y - 46, 7, { cai: 1 })); J.novo(new Item(this.x + this.dir * 48, this.y - 46, 4, { cai: 1 })); Som.fx("vida"); } if (this.t > 140) this.vai(6); break;
      case 6: this.dir = Math.sign(j.x - this.x) || this.dir; if (this.c && this.c.solto && Math.abs(j.x - this.c.sx) < 330) { this.vai(7); if (Math.abs(this.x - this.c.sx) > V.W * .7) this.x = this.c.sx - V.W * .62; } break;
      case 7: { const a = this.c.sx - 12 - this.x; this.dir = Math.sign(a) || 1; this.an += .16; this.x += this.dir * Math.min(Math.abs(a), 2.9); if (this.t % 12 === 0) Som.fx("passo", .4); if (Math.abs(a) < 4) { this.vai(8); this.c.pego = 1; this.dir = Math.sign(j.x - this.x) || 1; J.novo(new Item(this.x + this.dir * 24, this.y - 46, 16, { cai: 1 })); Som.fx("vida"); J.resgates++; } break; }
      case 8: this.dir = Math.sign(j.x - this.x) || this.dir; if (perto && this.t < 260) this.fala = P("MEU VESTIDO! VALEU! FICA COM ESSE BRINQUEDO!", "MY DRESS! THANK YOU! KEEP THIS TOY!");
    }
    if (this.luz > 0) this.luz--; const p = J.mapa.piso(lim(this.x, 2, J.mapa.w * T - 3), this.y - 24, this.y + 90, false, true); if (p != null) this.y += lim(p - this.y, -6, 6);
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y + 2, e = this.est, t = this.t; let q = 0; if (e === 2) q = t < 50 ? 1 : 2; else if (e === 3) q = 3; else if (e === 4) q = 6; else if (e === 5) q = 7; else if (e === 6) q = t % 400 < 90 ? 6 : 7; else if (e === 7) q = 4 + (Math.floor(this.an) & 1); else if (e === 8) q = 7;
    const tr = e === 2 && t > 50 ? Math.round(Math.sin(t * .3) * 1.5) : e === 3 && t & 4 ? 1 : 0; if (e === 1 || e === 2) spr("compyv", e === 1 ? (t >> 2) & 3 : t < 50 ? 10 : 7, this.cx - c.x, y, true); if (e === 8) spr("frutas", 10, x + this.dir * 14, y - 12, false, { esc: .8 }); spr("turista", q, x + tr, y, this.dir < 0); if (this.luz > 0 && !V.tinta) halo(x + this.dir * 10, y - 40, 22, "#ffffff"); if (this.fala && !V.tinta) balao(x, y - 62, this.fala);
  }
}
class CompyVest extends Compy { // foge com o vestido na cabeça, sem enxergar direito
  constructor(x, y, ate) { super(x, y); Object.assign(this, { pele: "compyv", ate, dir: 1, sempre: true, vy: -3 }); }
  larga() { if (this.solto) return; this.solto = 1; this.sx = this.x; this.sy = this.y; J.aviso(P("VOCÊ RECUPEROU O VESTIDO!", "YOU GOT THE DRESS BACK!")); }
  passo() {
    if (this.dorme > 0 || this.tonto > 0) this.larga(); if (this.solto) { const p = J.mapa.piso(this.sx, this.sy - 8, this.sy + 60, true, true); if (p != null) this.sy = aprox(this.sy, p, 3); return super.passo(); }
    if (this.base()) return; const j = J.jog, dx = this.x - j.x, foge = this.x < this.ate || Math.abs(dx) < 80; if (foge) { const s = this.x < this.ate ? 1 : this.x > this.ate + 90 ? -1 : Math.sign(dx) || 1; this.dir = s; this.vx = s * (this.x < this.ate - 60 ? 2.9 : 1.9); if (this.chao && (this.parede || this.beira(s, 8) || this.t % 46 === 0)) this.vy = this.parede || this.beira(s, 8) ? -5 : -2.6; } else this.vx = 0; this.grav(); this.an += Math.abs(this.vx) * .09;
  }
  desenhar(c) { super.desenhar(c); if (this.pego) return; if (this.solto) return spr("frutas", 10, this.sx - c.x, this.sy - c.y + 3); const k = Math.sin(this.t * .3) * .12; spr("frutas", 10, this.x - c.x + this.dir * 5, this.y - c.y + 1 - (this.chao ? 0 : 4), this.dir < 0, { giro: (Math.abs(this.vx) > .3 ? -this.dir * .5 : 0) + k, esc: .82 }); if (Math.abs(this.vx) < .3 && this.t % 200 < 90) balao(this.x - c.x, this.y - c.y - 34, "?"); }
}

// ------------------------------------------------------------------ Ovirraptor: foge com um ovo. No fim se descobre que o ovo é dele
class Ovir extends Bicho {
  constructor(x, y, o) { super(x, y, 12, 44, 1e9); Object.assign(this, { inimigo: false, sempre: true, largo: true, rota: o.rota.map(v => v * T), i: 0, est: "espera", dir: 1, vil: [] }); }
  levar(t) { if (ESPECIAL.test(t) || /ninho|choca/.test(this.est)) return false; if (this.est !== "susto") { espera_(this, "susto"); this.vy = -2.2; Som.fx("ovir"); J.aviso(P("CUIDADO! ASSIM ELE DEIXA O OVO CAIR!", "CAREFUL! HE'LL DROP THE EGG!")); } return true; }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, dx = j.x - this.x, e = this.est, fim = this.rota[this.rota.length - 1];
    if (e === "susto") { this.vx = aprox(this.vx, 0, .1); this.grav(); if (this.t > 44) espera_(this, "foge"); return; }
    if (e === "espera") { this.vx = 0; this.dir = 1; this.grav(); if (dx > -130 && Math.abs(j.y - this.y) < 200) { espera_(this, "foge"); Som.fx("ovir"); } return; }
    if (e === "foge") { const alvo = this.rota[this.i]; this.dir = 1; this.vx = dx > -60 ? 3.5 : 2.7; if (this.chao) { if (this.parede || this.beira(1, 6)) this.vy = -5.6; else if (this.t % 70 === 40) this.vy = -3.4; if (this.t % 9 === 0) { J.fx(14, this.x - 12, this.y - 2); } } this.grav(); this.an += .17; if (this.x >= alvo) { this.i++; if (this.x >= fim) { espera_(this, "ninho"); this.x = fim; } else if (dx < -90) espera_(this, "espera"); } if (this.t > 900) { this.x = alvo; this.y = J.mapa.chao(alvo / T | 0, 20) * T; } return; }
    this.vx = 0; this.grav(); if (e === "ninho") {
      if (!this.veio && Math.abs(dx) < 250) { this.veio = 1; this.t = 0; Som.fx("troodon"); J.aviso(P("OS TROODONTES QUEREM O OVO! PROTEJA O NINHO!", "THE TROODONS WANT THE EGG! PROTECT THE NEST!")); for (const s of [150, 185, 225]) { const t = CRIAR.troodon({ X: this.x + s, Y: this.y - 30, cor: "troodonf", dir: -1, casa: 14 }); this.vil.push(J.novo(t)); } }
      if (this.veio && this.t > 60 && this.vil.every(v => v.dorme > 0 || v.morto || v.jaDormiu)) { espera_(this, "choca"); Som.fx("vida"); J.resgates++; } return; }
    if (e === "choca" && this.t === 50) { J.novo(new Item(this.x + 44, this.y - 60, 16, { cai: 1 })); J.novo(new Item(this.x - 44, this.y - 60, 17, { cai: 1 })); Som.fx("ovir"); }
  }
  desenhar(c) {
    const e = this.est, x = { x: c.x, y: c.y - 2 }, X = this.x - c.x, Y = this.y - c.y; if (e === "ninho" || e === "choca") spr("frutas", 9, X + (e === "choca" ? 0 : 24), Y + 3, false, { esc: 1.25 }); const q = e === "susto" ? (this.t < 26 ? 6 : 4) : e === "espera" ? 4 : e === "ninho" ? 10 : e === "choca" ? 11 : !this.chao ? 5 : Math.floor(this.an * 1.6) & 3; if (e === "choca") spr("ovir", 11, X, Y - 4); else this.ponto("ovir", q, x); if (V.tinta || X < -30 || X > V.W + 30) return;
    if (e === "espera" && this.t % 200 < 80) balao(X, Y - 62, "!"); if (e === "ninho" && this.veio) balao(X, Y - 62, P("AJUDA!", "HELP!")); if (e === "choca" && this.t < 420) balao(X, Y - 56, P("NÃO ERA LADRÃO! O OVO É DELE!", "NOT A THIEF! THE EGG IS HIS!"));
  }
}

// ------------------------------------------------------------------ Kentrossauro: calmo de frente, perigoso por trás
class Kentro extends Bicho {
  constructor(x, y, o) { super(x, y, 36, 54, 6); Object.assign(this, { grande: true, largo: true, dir: (o && o.dir) || -1, est: "come", raioR: 26 }); }
  zangar() { if (this.est !== "bate" && this.est !== "avisa") { this.dir = -(Math.sign(J.jog.x - this.x) || 1); espera_(this, "avisa"); Som.fx("kentro"); } }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), e = this.est, v = vel_(), atras = Math.sign(dx) !== this.dir && a > 10 && a < 118 && Math.abs(j.y - this.y) < 44 && j.est !== "morto"; this.vx = 0;
    if (e === "avisa") { this.grav(); if (this.t % 8 === 0) Som.fx("caixa", .1); if (this.t > 46 / v) { espera_(this, "bate"); Som.fx("lanca"); } return; }
    if (e === "bate") { this.grav(); if (this.t > 3 && this.t < 15 && atras && j.y > this.y - 62) j.ferir(15, this.x, true); if (this.t === 6) { J.fx(14, this.x - this.dir * 74, this.y - 4); J.trem(3); } if (this.t > 24) espera_(this, "folga"); return; }
    if (e === "folga") { this.grav(); if (this.t > 70 / v) espera_(this, "come"); return; }
    if (atras && this.t > 14) { espera_(this, "avisa"); Som.fx("kentro"); if (!this.disse) { this.disse = 1; J.aviso(P("NÃO FIQUE ATRÁS DO KENTROSSAURO! OLHA O RABO!", "DON'T STAND BEHIND THE KENTROSAURUS! MIND THE TAIL!")); } return; }
    if (a < 200 && this.t % 420 === 300) { this.chama = 40; Som.fx("kentro", 2); } if (this.chama > 0) this.chama--; this.grav();
  }
  desenhar(c) { const e = this.est; this.ponto("kentro", this.dorme > 0 ? 11 : this.tonto > 0 ? 10 : e === "avisa" ? 6 : e === "bate" ? (this.t < 16 ? 7 : 4) : e === "folga" ? 4 : this.chama > 0 ? 9 : this.t % 260 < 170 ? 5 : 4, { x: c.x, y: c.y - 2 }); if (e === "avisa" && this.t & 4 && !V.tinta) txt("!", this.x - this.dir * 50 - c.x, this.y - c.y - 104, "verm", 1, "c"); }
}

// ------------------------------------------------------------------ roda de samba: ninguém para de tocar por causa de dinossauro
class Samba {
  constructor(x, y, o) { Object.assign(this, { x, y, q: o.q || 0, dir: o.dir || 1, t: (o.q || 0) * 9, fala0: o.fala, largo: true, compy: o.compy }); }
  passo() { this.t++; }
  desenhar(c) { const b = Math.floor(J.t / 15), y = this.y - c.y + 2, x = this.x - c.x; if (this.compy) return spr("compyf", [4, 5, 10, 5][(b + this.q) & 3], x + ((b + this.q) & 2 ? 3 : 0), y - ((b + this.q) & 1 ? 5 : 0), b & 4); const par = this.q === 6, q = this.q + (b & 1); spr("samba", q, x + (par ? Math.sin(J.t * .03) * 14 : 0), y - (b & 1 && !par ? 1 : 0), par ? Math.sin(J.t * .012) < 0 : this.dir < 0); if (this.fala0 && !V.tinta && Math.abs(J.jog.x - this.x) < 230 && this.t % 380 < 170) balao(x, y - 62, this.fala0); }
}
class Toldo { // hastes que seguram as lonas do alto
  constructor(x, y, o) { Object.assign(this, { x, y, w: o.w * T, largo: true, longe: true }); this.p = [6, this.w - 6].map(d => [x + d, J.mapa.chao((x + d) / T | 0, (y / T | 0) + 1) * T]); }
  passo() { }
  desenhar(c) { const k = V.c; for (const [x, b] of this.p) { const X = Math.round(x - c.x), Y = Math.round(this.y - c.y) + 12; if (X < -4 || X > V.W + 4) continue; k.fillStyle = "#1c1008"; k.fillRect(X - 2, Y, 5, b - c.y - Y); k.fillStyle = "#8a5a2c"; k.fillRect(X - 1, Y, 3, b - c.y - Y); k.fillStyle = "#c08a4c"; k.fillRect(X - 1, Y, 1, b - c.y - Y); } }
}

// ------------------------------------------------------------------ o mamute sem pelos, na Praça Paris
class Moita extends SomRola { // bola de cerca viva arremessada: rola, pule por cima
  some() { this.morto = true; Som.fx("quebra"); jorra(this.x, this.y - 14, 18, 3, ["#1c5a1c", "#349034", "#7ac83c", "#c8f074"], { tam: 3, vida: 44 }); }
  desenhar(c) { const k = V.c, f = window.ARTE.spr.obj_praca[6], im = IMT("obj_praca"); if (!im) return; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y - 14)); k.rotate(Math.round(this.giro / .4) * .4); k.drawImage(im, f[0], f[1], f[2], 23, -16, -16, 32, 32); k.restore(); }
}
class JatoT { // água esguichada da tromba
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true }); }
  passo() { this.t++; this.vy += .12; this.x += this.vx; this.y += this.vy; const j = J.jog, p = this.vy > 0 ? J.mapa.piso(lim(this.x, 2, J.mapa.w * T - 3), this.y - 8, this.y + 2, false, true) : null; if (Math.abs(j.x - this.x) < 8 + j.mw && this.y > j.y - j.alt - 4 && this.y < j.y + 4) { if (j.ferir(7, this.x - this.vx * 4, true)) j.vx = Math.sign(this.vx) * 3.4; this.fura(); } else if (p != null || this.t > 120) this.fura(); }
  fura() { this.morto = true; J.fx(13, this.x, this.y + 2); if (this.t % 2) Som.fx("splash", .4); jorra(this.x, this.y - 4, 6, 2, GOTA, { tam: 2, vida: 22 }); }
  desenhar(c) { const k = V.c, x = this.x - c.x, y = this.y - c.y; for (let i = 0; i < 5; i++) { const X = Math.round(x - this.vx * i * 1.3), Y = Math.round(y - this.vy * i * 1.3), r = 6 - i; k.fillStyle = i < 2 ? "#e8fbff" : i < 4 ? "#74ceff" : "#3a94e0"; k.fillRect(X - r / 2, Y - r / 2, r, r); } }
}
class Mamute extends Chefao {
  constructor(x, y) { super(x, y, "mamute", { caiu: P("O MAMUTE DORMIU NA PRAÇA! O CAMINHO DA BARCA ESTÁ LIVRE!", "THE MAMMOTH FELL ASLEEP IN THE SQUARE! THE WAY TO THE FERRY IS CLEAR!") }); this.avisoCorre = P("ELE VAI INVESTIR! PULE NA CERCA VIVA!", "HE IS GOING TO CHARGE! JUMP ON THE HEDGE!"); this.lascas = ["#f0ead8", "#c8bca0", "#8a8070", "#ffffff"]; this.semCauda = true; this.margem = 40; this.calma = 70; }
  aoRugir() { const [a, b] = J.trava || [this.x - 300, this.x + 300], j = J.jog, x = lim(j.x, a + 60, b - 60); J.novo(new Item(x + (x < (a + b) / 2 ? 40 : -40), this.y - 170, 7, { cai: 1 })); for (const e of J.ents) if (e instanceof CaixaL && e.some > 0) e.some = 1; J.aviso(P("CAIU UM KIT DA ÁRVORE! E TEM MAIS LARANJA!", "A MED KIT FELL FROM THE TREE! AND THERE ARE MORE ORANGES!")); }
  escolhe(a) { const f = this.furia, L = f === 0 ? ["moita", "cisca", "pisa", "cisca"] : f === 1 ? ["bebe", "cisca", "moita", "cisca", "pisa"] : ["bebe", "moita", "cisca", "pisa", "cisca"], n = L[this.seq % L.length]; return n; }
  bateu() { J.aviso(P("BATEU NA MURETA! AGORA, LARANJA NELE!", "HE HIT THE WALL! ORANGES, NOW!")); }
  e_morde(dx, a, v, j) { // varre com a tromba rente ao chão: pule
    this.vx = 0; this.grav(); if (this.t === 4) Som.fx("mamute2"); if (this.t === 30) { Som.fx("lanca"); J.fx(14, this.x + this.dir * 110, this.y - 4); } if (this.t > 29 && this.t < 40 && Math.sign(dx) === this.dir && a < 142 && j.y > this.y - 40) j.ferir(13, this.x, true); if (this.t > 52) espera_(this, "volta");
  }
  q_morde() { return this.t < 28 ? 10 : this.t < 42 ? 15 : 12; }
  lancaM(v) { const j = J.jog; Som.fx("lanca"); Som.fx("chute"); J.novo(new Moita(this.x + this.dir * 66, this.y, this.dir, v)); }
  e_moita(dx, a, v) { this.vx = 0; if (this.t < 20) this.dir = Math.sign(dx) || this.dir; this.grav(); if (this.t === 2) { Som.fx("quebra"); jorra(this.x + this.dir * 60, this.y - 20, 10, 2.4, ["#1c5a1c", "#349034", "#7ac83c"], { tam: 3 }); if (!this.disseM) { this.disseM = 1; J.aviso(P("ELE ARRANCOU A MOITA! PULE QUANDO ELA VIER!", "HE RIPPED OUT A BUSH! JUMP WHEN IT ROLLS!")); } } if (this.t === 46) this.lancaM(3.3 * v); const f = this.furia; if (f > 0 && this.t === 92) this.lancaM((f > 1 ? 3.8 : 3.5) * v); if (this.t > (f > 0 ? 116 : 70)) espera_(this, "volta"); }
  q_moita() { const t = this.furia > 0 && this.t > 58 ? this.t - 46 : this.t; return t < 46 ? 22 : 23; }
  e_bebe(dx, a, v, j) { // vai até o chafariz, enche a tromba e esguicha de perto para longe
    const [p, q] = J.trava || [this.x - 200, this.x + 200], c = (p + q) / 2; this.grav(); if (this.fb == null || this.t < 2) { this.fb = 0; this.lado = Math.sign(c - this.x) || 1; }
    if (this.fb === 0) { const al = c - this.lado * 104, d = al - this.x; if (Math.abs(d) > 6 && this.t < 190) { this.vx = Math.sign(d) * 2.3 * v; this.dir = Math.sign(d); this.an += .14; if (this.t % 16 === 0) { Som.fx("passo", .2); J.trem(2); } return; } this.fb = 1; this.t = 2; this.dir = this.lado; if (!this.disseB) { this.disseB = 1; J.aviso(P("ELE ESTÁ ENCHENDO A TROMBA! VAI ESGUICHAR!", "HE IS FILLING HIS TRUNK! HE WILL SPRAY!")); } }
    this.vx = 0; if (this.fb === 1) { if (this.t % 14 === 0) { Som.fx("nada"); J.fx(12, this.x + this.dir * 84, this.y - 22, { vida: 12 }); } if (this.t > 64 / v) { this.fb = 2; this.t = 2; this.dir = Math.sign(dx) || this.dir; Som.fx("mamute"); } return; }
    if (this.t > 16 && this.t < 78 && this.t % 5 === 0) { const X = this.x + this.dir * 128, Y = this.y - 72, k = (this.t - 16) / 62; J.novo(new JatoT(X, Y, this.dir * (.6 + k * (5.4 + this.furia * .6)), -1.1)); if (this.t % 10 === 0) Som.fx("splash", .3); } if (this.t > 96) { this.fb = null; espera_(this, "volta"); }
  }
  q_bebe() { return this.fb === 1 ? 20 : this.fb === 2 ? (this.t < 84 ? 21 : 8) : Math.floor(this.an * 1.5) % 8; }
}

Object.assign(CRIAR, {
  laranjas: e => new CaixaL(e.X, e.Y, e), bancaf: e => new BancaF(e.X, e.Y, e), penta: e => new Penta(e.X, e.Y, e), churras: e => new Churras(e.X, e.Y), turista: e => new Turista(e.X, e.Y, e), ovir: e => new Ovir(e.X, e.Y, e), kentro: e => new Kentro(e.X, e.Y, e), samba: e => new Samba(e.X, e.Y, e), toldo: e => new Toldo(e.X, e.Y, e),
  troodon: e => { const t = new Troodon(e.X, e.Y, e); t.pele = e.cor || "troodon"; return t; }
});
Object.assign(CONSTRUIR, {
  // chegada e caminhão > churrasquinho > turista > Pentaceratops e a banca de frutas > ladeira atrás do Ovirraptor > Kentrossauro > rua afundada, no lombo do Camarassauro, com os Tapejaras > roda de samba > Praça Paris
  feira() {
    const W = 396, H = 56, F = 40, P3 = F - 3, B = F + 5, m = new Mapa(W, H, "feira"); m.ini = [3, F]; m.fim = [390, F]; m.cor = ["#1c4a6a", "#3a94c4", "#d8f4ff"]; m.cacos = ["#c8643c", "#e8a060", "#8a4a2c", "#d8c49a", "#5a3420"]; m.semPeixe = true;
    m.metas = [[44, F], [68, F], [100, F], [132, F], [149, P3], [170, F], [198, F], [224, F], [252, B], [280, F], [310, F], [330, F], [388, F, "arena"]];
    m.terreno([[0, F], [140, F], [146, P3], [162, P3], [168, F], [226, F], [231, B], [271, B], [276, F], [W, F]]);
    const A = window.ARTE.spr, D = { feira: "feira", banca: "banca", praca: "praca" }, o = (f, n, x, y, q) => m.obj(n, x, y == null ? F : y, Object.assign(f === "feira" ? {} : { f: D[f] }, q || {})), nada = (x, y, w) => m.plat(Math.round(x - w / 2), y, w, "nada"), sobe = (f, n, x, up, w, y) => { y = y == null ? F : y; const s = (A["obj_" + f] || [])[n]; o(f, n, x, y); nada(x, y - up, w || Math.max(2, Math.round((s ? s[2] : 64) / T - .9))); }, e = (t, x, y, q) => m.ent(t, x, y == null ? F : y, q), it = l => l.forEach(([x, y, q]) => e("item", x, y, { q }));
    const lona = (x, y, w) => { m.plat(x, y, w); e("toldo", x, y, { w }); }, fruta = (x, y) => sobe("feira", 0, x, 5, 5, y), pastel = (x, y) => sobe("feira", 1, x, 5, 5, y), flores = (x, y) => sobe("feira", 2, x, 5, 5, y), roupa = (x, y) => sobe("banca", 1, x, 5, 6, y), antigo = (x, y) => sobe("feira", 4, x, 2, 4, y), caixas = (x, y) => sobe("feira", 7, x, 2, 3, y), melancia = (x, y) => sobe("banca", 5, x, 2, 2, y), carrinho = (x, y) => sobe("banca", 6, x, 2, 2, y), mesa = (x, y) => o("banca", 7, x, y), poste = (x, y) => o("banca", 3, x, y), arv = (x, y, q) => o("feira", 6, x, y, q), caminhao = (x, y) => { y = y == null ? F : y; o("banca", 2, x, y); m.plat(Math.round(x - 5.5), y - 4, 6, "nada"); m.plat(Math.round(x + .6), y - 5, 2, "nada"); };
    // 1. chegada: o caminhão que descarregou a feira
    poste(1.4); arv(6.4); caminhao(16); caixas(24); pastel(29); lona(25, F - 8, 7); roupa(36.4); melancia(41.6); poste(33); arv(44.4); mesa(47.4);
    e("compyx", 19, F, { cor: "compyf" }); e("compyx", 26, F, { cor: "compyf" }); e("cosp", 21.6, F, { n: 13, fala: P("MEU FILHO, TEM LAGARTO NO MEU PASTEL!", "SON, THERE'S A LIZARD IN MY PASTRY!"), obrigado: P("OBRIGADO, CRAQUE! LEVA UM TROCADO!", "THANKS, CHAMP! TAKE THIS!"), premio: [0, 9] }); e("raptor", 38, F, { cor: "raptorf", fraco: 1, dir: -1, casa: 10 }); e("compyx", 41, F, { cor: "compyf" });
    it([[13.6, F - 4, 0], [28.5, F - 8, 11], [36.4, F - 5, 17], [32.6, F, 9]]); e("posto", 45.6);
    // 2. churrasquinho
    e("churras", 57, F); arv(50.4); mesa(62.4); mesa(65); poste(67.2); it([[68, F, 0]]);
    // 3. antiguidades e a turista
    antigo(71); roupa(77); lona(80, F - 8, 6); poste(82.4); e("turista", 86.6, F, { ate: 104 }); flores(93); arv(98.4); caixas(99.6); e("raptor", 79, F, { cor: "raptorf", fraco: 1, dir: -1, casa: 9 }); it([[71, F - 2, 1], [82.5, F - 8, 11], [93, F - 5, 0]]); e("posto", 101.4);
    // 4. Pentaceratops, a banca de frutas e a chuva de laranja
    e("bancaf", 115, F); e("penta", 122.6, F, { dir: -1, raio: 5 }); poste(108); mesa(105); melancia(110.4); arv(126.6); carrinho(119.6); for (const [x, q] of [[129.6, 1], [132, 0], [135.4, 0]]) e("compyx", x, F, { cor: q ? "compyv" : "compyf" }); e("raptor", 137.4, F, { cor: "raptorf", fraco: 1, dir: -1, casa: 8 }); fruta(132.6); it([[132.6, F - 5, 17], [111, F - 2, 7], [141.4, F, 7]]);
    e("cosp", 128.4, F, { n: 12, fala: P("AQUELE ALI ROUBOU UM OVO! PEGA!", "THAT ONE STOLE AN EGG! GET HIM!"), obrigado: P("ELE SUBIU A LADEIRA! CORRE!", "HE WENT UP THE HILL! RUN!"), premio: [0, 7] }); e("posto", 138.4);
    // 5. ladeira atrás do Ovirraptor, com um buraco no meio
    e("ovir", 139.6, F, { rota: [149, 160, 178, 196.6] }); m.vazio(152, P3, 4, 4); m.espinho(152, 155, F); m.fosso(152, 155, P3); m.painel(151, P3, 6, 4); poste(144.4, F - 2); caixas(148.4, P3); lona(150, P3 - 5, 7); flores(159, P3); arv(147, P3); e("compyx", 158, P3, { cor: "compyf" }); e("troodon", 160.6, P3, { cor: "troodonf", dir: -1, casa: 9 }); it([[153, P3 - 5, 11], [149, P3 - 2, 0], [159, P3 - 5, 17], [165.4, F, 9]]);
    pastel(171); lona(174, F - 8, 7); roupa(183.4); carrinho(178.4); poste(167.6); mesa(188); arv(191.6); melancia(187); e("raptor", 176, F, { cor: "raptorf", fraco: 1, dir: -1, casa: 10 }); e("troodon", 185, F, { cor: "troodonf", dir: -1, casa: 9 }); e("laranjas", 173.6, F, { n: 10 }); it([[177, F - 8, 7], [183.4, F - 5, 0], [189.6, F, 9]]); arv(199); e("posto", 202.4);
    // 6. Kentrossauro: passe por cima ou espere a cauda descer
    caixas(205); fruta(209); lona(212, F - 7, 7); flores(222); poste(203.4); arv(217); e("kentro", 215, F, { dir: -1 }); e("aviso", 206, F, { raio: 34, txt: P("O KENTROSSAURO É CALMO, MAS O RABO DELE NÃO!", "THE KENTROSAURUS IS CALM. HIS TAIL IS NOT!") }); it([[215, F - 7, 16], [209, F - 5, 1], [220, F, 0]]); e("posto", 224.6);
    // 7. a rua afundou: o Camarassauro passeia lá embaixo e serve de ponte; os Tapejaras mergulham
    m.painel(227, F, 48, 5, { reto: 1 }); lona(229, F - 3, 6); lona(264, F - 3, 7); e("calmo", 246, B, { n: "camara", x0: 246, x1: 257, v: .7 }); e("aviso", 228, F, { raio: 40, txt: P("A RUA AFUNDOU! VÁ NO LOMBO DO CAMARASSAURO!", "THE STREET SANK! RIDE THE CAMARASAURUS!") }); e("raptor", 243, B, { cor: "raptorf", dir: -1, casa: 9 }); e("troodon", 254, B, { cor: "troodonf", dir: -1, casa: 9 }); e("troodon", 260, B, { cor: "troodonf", dir: -1, casa: 9 }); carrinho(236, B); melancia(249, B); caixas(263.4, B); arv(233.4, B); arv(268, B);
    for (const x of [238, 246, 256, 264]) e("tapej", x, F - 11); it([[241, F - 7, 0], [248, F - 7.6, 11], [255, F - 7.6, 17], [267, F - 3, 7], [249, B - 2, 9], [263.4, B - 2, 1]]); e("laranjas", 239, B, { n: 10 }); e("posto", 278.6);
    // 8. roda de samba
    poste(281.4); mesa(284); sobe("banca", 4, 294, 3, 9); e("samba", 290.8, P3, { q: 4 }); e("samba", 294, P3, { q: 0, fala: P("A RODA NÃO PARA NEM COM DINOSSAURO!", "NOT EVEN DINOSAURS STOP THE SAMBA!") }); e("samba", 297, P3, { q: 2, dir: -1 }); e("samba", 286.6, F, { q: 6 }); e("samba", 301.6, F, { q: 6 }); for (const [x, q] of [[289, 0], [299.6, 1], [303.6, 2]]) e("samba", x, F, { q, compy: 1 }); mesa(304.6); arv(307.4); flores(312); lona(314, F - 8, 6);
    e("raptor", 308, F, { cor: "raptorf", dir: -1, casa: 8 }); e("troodon", 310, F, { cor: "troodonf", dir: -1, casa: 8 }); e("raptor", 317, F, { cor: "raptorf", fraco: 1, dir: -1, casa: 8 }); e("cosp", 315.4, F, { n: 14, fala: P("AS MINHAS FLORES! ELES PISARAM TUDO!", "MY FLOWERS! THEY TRAMPLED THEM ALL!"), obrigado: P("LEVE ESTE BUQUÊ. E CUIDADO COM A PRAÇA!", "TAKE THIS BOUQUET. AND MIND THE SQUARE!"), premio: [0, 7] }); it([[294, P3, 17], [316.6, F - 8, 11], [306, F, 9]]);
    // 9. entrada da Praça Paris
    o("praca", 6, 321); o("praca", 1, 324.4); o("praca", 7, 328); o("praca", 2, 330.6); o("praca", 5, 333); e("posto", 326.4); e("laranjas", 329, F, { n: 14 }); it([[322.6, F, 0], [331.6, F, 7]]);
    // 10. arena
    e("arena", 336, F, { x0: 335, x1: 381, aberta: 1, musica: "chefeg", chefe: (x, y) => new Mamute(x, y) }); o("praca", 0, 358); e("repuxo", 358, F); for (const x of [338.4, 377.6]) o("praca", 4, x); for (const x of [341, 375]) o("praca", 1, x); for (const x of [349.4, 366.6]) o("praca", 2, x); o("praca", 5, 352.6); o("praca", 5, 363.4); sobe("praca", 3, 345, 2, 6); sobe("praca", 3, 371, 2, 6); e("laranjas", 339.6, F, { n: 10, volta: 620 }); e("laranjas", 376.4, F, { n: 10, volta: 620 }); arv(384.6); o("praca", 6, 388); o("praca", 5, 392.4); it([[345, F - 2, 0], [371, F - 2, 1]]);
    for (const [x, n] of [[10, "borboleta"], [94, "borboleta"], [326, "borboleta"], [350, "borboleta"], [369, "borboleta"]]) e("natur", x, F - 5, { n }); for (const [x, y, q] of [[52, F - 11, 6], [128, F - 11, 6], [218, F - 11, 5], [386, F - 11, 7]]) e("natur", x, y, { n: "periquito", q }); e("insetos", 93, F - 2, { b: 3, a: 2 }); e("insetos", 222, F - 2, { b: 3, a: 1 }); e("insetos", 312, F - 2, { b: 3, a: 2 }); e("saida"); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
