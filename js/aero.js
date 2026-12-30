// Fase 10: o aeroporto Santos Dumont, onde a empresa da pegada vermelha embarca os bichos. Jaulas, esteira de bagagem, Braquiossauro, asas de avião, o Rei Acorrentado, a corrida na pista e o final
"use strict";
PLAT_Q.aero = 2; SOBRA.aero = 4;
FERA.dilofoc = FERA.dilofoc || FERA.dilofo;
const FAGULHA = ["#ffffff", "#ffee74", "#ffac34", "#ceceea"], VERDE_A = ["#74ffe8", "#34ceb4", "#ffffff", "#ceff90"], MALA_COR = ["#34577c", "#a03c28", "#ce9034", "#28483a", "#d8d0c0"];
const FILHO = { paraa: [[8, 9, 10, 11], 4, .5, "parassa"], estegoa: [[0, 1, 2, 3], 4, .5, "estego"], braquia: [[0, 1, 2, 3], 5, .3, "braqui"], lambeo: [[8, 9, 10, 11], 4, .5, "lambeo"], compyg: [[0, 1, 2, 3], 6, 1, "compy"] };

// ------------------------------------------------------------------ jaulas e filhotes
class Filhote { // sai da jaula pulando de alegria
  constructor(x, y, n, dir, o) { Object.assign(this, { x, y, n, dir: dir || 1, t: 0, an: Math.random() * 3, vy: -3.4, v: sorte(2.2, 2.8), sempre: true, alvo: o && o.alvo, naFrente: !!(o && o.frente) }); }
  passo() { this.t++; this.an += .17; this.x += this.dir * this.v; this.vy += .26; this.y += this.vy; const m = J.mapa, p = m.piso(lim(this.x, 2, m.w * T - 3), this.y - 22, this.y + 6, false, true); if (p != null && this.vy >= 0) { this.y = p; this.vy = Math.random() < .04 ? -2.8 : 0; } if (this.y > m.h * T || this.t > 420) this.morto = true; if (this.alvo != null && (this.alvo - this.x) * this.dir < 0) { this.morto = true; Portal.engole(this.x, this.y); } }
  desenhar(c) { const [R, , e] = FILHO[this.n]; spr(this.n, R[Math.floor(this.an * 1.6) % R.length], this.x - c.x, this.y - c.y + 2, this.dir < 0, { esc: e }); }
}
class Jaula { // aperte para cima para abrir
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n, aberta: false, t: Math.random() * 90 | 0, longe: true, largo: true, sempre: true, raio: 44, premio: o.premio || [0] }); }
  usar() {
    if (this.aberta) return false; this.aberta = true; Som.fx("jaula"); Som.fx("corrente"); J.trem(4); J.resgates++; const L = J.ents.filter(e => e instanceof Jaula), n = L.filter(e => e.aberta).length; J.aviso(n === L.length ? P("TODOS OS FILHOTES ESTÃO LIVRES! VOCÊ É DEMAIS!", "ALL THE BABIES ARE FREE! YOU ROCK!") : P(`FILHOTE LIVRE! ${n} DE ${L.length}`, `BABY FREED! ${n} OF ${L.length}`));
    for (let i = 0; i < (this.n === "compyg" ? 3 : 1); i++) J.novo(new Filhote(this.x - i * 14, this.y - 10, this.n, 1)); Som.fx(FILHO[this.n][3]); jorra(this.x, this.y - 40, 16, 2.4, FAGULHA, { tam: 2, vida: 34 }); this.premio.forEach((q, i) => J.novo(new Item(this.x - 20 + i * 24, this.y - 60, q, { cai: 1 }))); if (n === L.length) J.novo(new Item(this.x + 40, this.y - 60, 16, { cai: 1 })); return true;
  }
  passo() { this.t++; const j = J.jog; if (!this.aberta && Math.abs(j.x - this.x) < 40 && Math.abs(j.y - this.y) < 40) J.dicaUsar = { x: this.x, y: this.y - 50 }; if (!this.aberta && this.t % 300 === 100 && Math.abs(j.x - this.x) < 240) Som.fx(FILHO[this.n][3], 3); }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, [, P_, e] = FILHO[this.n]; if (!this.aberta) { for (let i = 0; i < (this.n === "compyg" ? 3 : 1); i++) spr(this.n, P_, x + (this.n === "compyg" ? i * 22 - 22 : -2), y - 10 + (this.t % 90 < 10 ? -1 : 0), this.t % 240 > 120, { esc: e }); } spr("obj_jaula", this.aberta ? 1 : 0, x, y + 2); if (!this.aberta && !V.tinta && (J.t >> 5) & 1 && Math.abs(J.jog.x - this.x) > 42) txt(P("ABRA!", "OPEN!"), x, y - 92, "ouro", 1, "c"); }
}

// ------------------------------------------------------------------ bagagem e vento
class Malote extends Pacote { // mala ou caixote que vem quicando
  constructor(x, y, vx, vy, o) { super(x, y, vx, vy, o); this.k = (o && o.k) || 0; this.cor = escolha(MALA_COR); this.max = (o && o.max) || 1; }
  passo() { this.t++; this.vy += this.g; this.x += this.vx; const j = J.jog, p = this.vy > 0 ? J.mapa.piso(this.x, this.y - 1, this.y + this.vy, true, true) : null, w = this.k ? 17 : 11; if (Math.abs(j.x - this.x) < w + j.mw && this.y > j.y - j.alt && this.y - w * 1.4 < j.y && j.ferir(this.d, this.x, true)) return this.abre(); if (p != null) { this.y = p; if (this.q++ >= this.max) return this.abre(); this.vy = -Math.max(2, this.vy * .62); Som.fx("caixa"); } else this.y += this.vy; if (this.t > 300 || this.y > J.mapa.h * T) this.morto = true; }
  abre() { this.morto = true; if (J.jog.muni[0] < 8 && J.chefe && J.chefe.vd > 0 && J.trava && !J.ents.some(e => e.item && e.brinde)) { const i = J.novo(new Item(this.x, this.y - 8, 0, { cai: 1 })); i.brinde = 1; } Som.fx("quebra", .1); jorra(this.x, this.y - 8, 12, 2.4, this.k ? PAPELAO : [this.cor, "#ffffff", "#ff8ace", "#74ceff"], { tam: 3, vida: 36 }); }
  desenhar(c) { const g = { giro: this.t * .1 * Math.sign(this.vx || 1) }; if (this.k) return spr("obj_jaula", 6, this.x - c.x, this.y - c.y, false, Object.assign(g, { esc: .62 })); const k = V.c; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y - 9)); k.rotate(g.giro); k.fillStyle = "#100c14"; k.fillRect(-12, -9, 24, 18); k.fillRect(-5, -13, 10, 4); k.fillStyle = this.cor; k.fillRect(-11, -8, 22, 16); k.fillStyle = "rgba(255,255,255,.35)"; k.fillRect(-11, -8, 22, 2); k.fillStyle = "#e8d8a8"; k.fillRect(-7, -8, 2, 16); k.fillRect(5, -8, 2, 16); k.fillStyle = "#ce1f1f"; k.fillRect(-2, -2, 4, 4); k.restore(); }
}
class Calha { // calha que joga mala na esteira
  constructor(x, y, o) { Object.assign(this, { x, y, t: o.fase || 0, per: o.per || 150, vx: o.vx || -1.2, longe: true }); }
  passo() { const j = J.jog; if (Math.abs(j.x - this.x) > 300) return; if (++this.t % this.per === 0) { J.novo(new Malote(this.x, this.y + 10, this.vx, 0, { d: 6, max: 2 })); Som.fx("esteira", .2); } }
  desenhar(c) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.y - c.y); if (x < -40 || x > V.W + 40) return; const p = this.t % this.per > this.per - 34; k.fillStyle = "#100c14"; k.fillRect(x - 21, y - 200, 42, 204); k.fillStyle = "#57606e"; k.fillRect(x - 20, y - 200, 40, 202); k.fillStyle = "#8a94a4"; k.fillRect(x - 20, y - 200, 5, 202); k.fillStyle = "#1c2028"; k.fillRect(x - 14, y - 16, 28, 18); for (let i = 0; i < 5; i++) { k.fillStyle = i & 1 ? "#100c14" : "#ffce34"; k.fillRect(x - 20 + i * 8, y - 24, 8, 5); } if (p && J.t & 4) halo(x, y - 34, 12, "#ff5734"); k.fillStyle = p ? "#ff5734" : "#5a1c14"; k.fillRect(x - 3, y - 36, 6, 6); }
}
class Turbina { // sopra forte de tempos em tempos: agache ou espere passar
  constructor(x, y, o) { Object.assign(this, { x, y, dir: o.dir || -1, per: o.per || 260, t: o.fase || 0, al: (o.al || 11) * T, largo: true }); }
  passo() { const j = J.jog, f = ++this.t % this.per; if (Math.abs(j.x - this.x) > 340) return; if (f === this.per - 150) Som.fx("turbina"); this.on = f > this.per - 110; if (!this.on) return; const d = (j.x - this.x) * this.dir; if (this.t % 2 === 0) J.fx(0, this.x + this.dir * sorte(10, 60), this.y + sorte(-34, 12), { cor: escolha(["#ceeaff", "#ffffff", "#90b4ce"]), tam: 1, vx: this.dir * sorte(5, 7), vy: sorte(-.2, .2), vida: 26 }); if (this.t % 12 === 0) J.fx(14, this.x + this.dir * 40, this.y + 14, { vx: this.dir * 4, vida: 26 }); if (d > 0 && d < this.al && Math.abs(j.y - 16 - this.y) < 44 && j.est !== "morto" && !j.agachado) { const nx = j.x + this.dir * 1.7; if (!J.mapa.cheio(nx + this.dir * 8, j.y - 8) && !J.mapa.cheio(nx + this.dir * 8, j.y - 30)) j.x = nx; if (!this.disse) { this.disse = 1; J.aviso(P("O VENTO DA TURBINA EMPURRA! AGACHE!", "THE ENGINE BLAST PUSHES YOU! CROUCH!")); } } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y, f = this.t % this.per; if (f > this.per - 150 && !V.tinta) halo(x, y, this.on ? 24 : 12, this.on ? "#ffac57" : "#ce5734"); }
}

// ------------------------------------------------------------------ o Rei Acorrentado
class Tropel { // o bicho solto da jaula atravessa e empurra o Tiranossauro
  constructor(x, y, dir, n) { Object.assign(this, { x, y, dir, n, t: 0, an: 0, sempre: true, largo: true, naFrente: true }); Som.fx(CALMO[n].voz); }
  passo() { this.t++; this.x += this.dir * 4.4; this.an += .2; if (this.t % 7 === 0) { J.fx(14, this.x - this.dir * 50, this.y - 3); J.trem(3); Som.fx("passo", .1); } const b = J.chefe; if (b && b.vd > 0 && !this.foi && Math.abs(b.x - this.x) < 90) { this.foi = 1; b.levar("tropel", 3, this.dir); if (b.vd > 0) b.levar("tropel", 3, this.dir); if (b.vd > 0) { espera_(b, "tonta"); b.vx = this.dir * 3; b.t = -60; } J.trem(14); Som.fx("pedra"); jorra(b.x, b.y - 60, 24, 4, FAGULHA, { tam: 3, vida: 44 }); J.aviso(P("BOA, AMIGO! ELE FICOU TONTO: ATIRE!", "GOOD JOB, BUDDY! HE IS DIZZY: SHOOT!")); } if (this.t > 260) this.morto = true; }
  desenhar(c) { const R = CALMO[this.n].corre; spr(this.n, R[Math.floor(this.an * 1.6) % R.length], this.x - c.x, this.y - c.y + 3, this.dir < 0); }
}
class PainelL { // painel da jaula grande: funciona uma vez, da metade da luta em diante
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n, dir: o.dir, feito: false, raio: 26, longe: true }); }
  get pronto() { const b = J.chefe; return !this.feito && b && b.vd > 0 && b.furia > 0 && !J.cena && !/entra|solta/.test(b.est); }
  usar() { if (!this.pronto) return false; this.feito = true; Som.fx("alavanca"); Som.fx("jaula"); const [a, b] = J.trava; J.novo(new Tropel(this.dir > 0 ? a - 110 : b + 110, this.y, this.dir, this.n)); return true; }
  passo() { const j = J.jog; if (this.pronto) { if (Math.abs(j.x - this.x) < 30 && Math.abs(j.y - this.y) < 30) J.dicaUsar = this; if (!PainelL.disse && !(J.avisoT > 0)) { PainelL.disse = 1; J.aviso(P("O PAINEL ACENDEU! SOLTE UM BICHO PARA AJUDAR!", "THE PANEL IS LIT! FREE A DINOSAUR TO HELP YOU!")); } } }
  desenhar(c) { const x = this.x - c.x, y = this.y - c.y; spr("obj_jaula", 5, x, y + 2); if (this.pronto && !V.tinta) { halo(x, y - 38, 14 + (J.t >> 3 & 1) * 4, "#57ff74"); if ((J.t >> 4) & 1 && Math.abs(J.jog.x - this.x) > 32) txt(P("SOLTE!", "FREE!"), x, y - 66, "ouro", 1, "c"); } }
}
class Rei extends Chefao {
  constructor(x, y) { super(x, y, "trexf", { caiu: P("O REI DORMIU! MAS O AVIÃO VAI FUGIR: SUBA NO GALIMIMO!", "THE KING IS ASLEEP! BUT THE PLANE IS GETTING AWAY: HOP ON THE GALLIMIMUS!") }); Object.assign(this, { preso: true, lascas: ["#8a94a4", "#ceceea", "#ffce34", "#57606e"], avisoCorre: P("ELE VAI INVESTIR! PULE OU SUBA NA CARGA!", "HE IS GOING TO CHARGE! JUMP OR CLIMB THE CARGO!") }); PainelL.disse = 0; }
  escolhe(a) { return (this.furia === 0 ? ["corrente", "pisa", "joga", "cisca"] : this.furia === 1 ? ["cisca", "corrente", "berra", "pisa", "joga"] : ["corrente", "berra", "cisca", "pisa", "joga"])[this.seq % (this.furia ? 5 : 4)]; }
  aoRugir() { if (this.preso) { espera_(this, "solta"); this.preso = false; } }
  e_solta() { // arrebenta a corrente que prendia no avião
    this.vx = 0; this.grav(); if (this.t === 20) { Som.fx("corrente"); Som.fx("quebra"); J.trem(12); jorra(this.x - this.dir * 20, this.y - 16, 26, 4, FAGULHA, { tam: 3, vida: 44 }); J.aviso(P("A CORRENTE ARREBENTOU! AGORA ELE ANDA PARA TODO LADO!", "THE CHAIN SNAPPED! NOW HE CAN GO ANYWHERE!")); } if (this.t === 34) Som.fx("trexf"); if (this.t > 92) espera_(this, "anda"); }
  q_solta() { return this.t < 20 ? 13 : this.t < 32 ? 14 : 9; }
  // corrente: primeiro rente ao chão (pule); depois, na altura da cabeça (agache)
  e_corrente(dx, a, v, j) {
    this.vx = 0; this.grav(); const t = this.t, n = this.furia ? 2 : 1; if (t === 1) { this.dir = Math.sign(dx) || this.dir; Som.fx("corrente"); } this.cor = null; for (let i = 0; i < n; i++) { const f = t - 40 / v - i * 54; if (f >= 0 && f < 30) { const alto = i === 1, k = f / 30, al = 60 + Math.sin(k * Math.PI) * 190, y = this.y - (alto ? 42 : 8); this.cor = [al, y]; if (f < 1.5) { Som.fx("lanca"); Som.fx("corrente"); } const d = (j.x - this.x) * this.dir; if (d > 20 && d < al + 8 && y > j.y - j.alt && y < j.y + 4) j.ferir(9, this.x, true); if (!alto && t % 4 === 0) J.fx(14, this.x + this.dir * al, this.y - 3); } }
    if (n > 1 && Math.round(t - 40 / v) === 34 && !this.agachou) { this.agachou = 1; J.aviso(P("A SEGUNDA VEM ALTA: AGACHE!", "THE SECOND ONE COMES HIGH: DUCK!")); } if (t > 40 / v + (n - 1) * 54 + 40) espera_(this, "volta"); }
  q_corrente() { const f = this.t; return f < 36 ? 13 : this.cor ? 14 : 10; }
  e_berra() { this.vx = 0; this.grav(); if (this.t === 14) { Som.fx("trexf"); J.trem(12); Ctl.vibra(160); this.chuvaDe(x => new QuedaM(x, this.y), 3 + this.furia); } if (this.t > 76) espera_(this, "anda"); }
  q_berra() { return this.t < 12 ? 8 : this.t < 64 ? 9 : 8; }
  e_joga(dx, a, v, j) { this.vx = 0; this.grav(); if (this.t === 1) this.dir = Math.sign(dx) || this.dir; if (this.t === 10) Som.fx("morde"); for (let i = 0; i < 1 + this.furia; i++) if (this.t === 36 + i * 22) { Som.fx("lanca"); const x = this.x + this.dir * 118, y = this.y - 112, [vx, vy] = lancar([x, y], [j.x + j.vx * 12, j.y - 8], 46, .16); J.novo(new Malote(x, y, lim(vx, -5, 5), vy, { d: 10, k: i & 1 ? 0 : 1 })); } if (this.t > 60 + this.furia * 22) espera_(this, "volta"); }
  q_joga() { const f = (this.t - 14) % 22; return this.t < 14 ? 10 : f < 11 ? 9 : 11; }
  bateu() { J.aviso(P("BATEU NA CARGA! ATIRE AGORA!", "HE HIT THE CARGO! SHOOT NOW!")); }
  desenhar(c) {
    super.desenhar(c); if (this.escondido || V.tinta || this.vd <= 0) return; const k = V.c, elo = (x0, y0, x1, y1, barriga) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 7)); for (let i = 0; i <= n; i++) { const q = i / n, x = Math.round(x0 + (x1 - x0) * q - c.x), y = Math.round(y0 + (y1 - y0) * q + Math.sin(q * Math.PI) * barriga - c.y); k.fillStyle = "#100c14"; k.fillRect(x - 4, y - 3, 8, 6); k.fillStyle = i & 1 ? "#8a94a4" : "#ceceea"; k.fillRect(x - 3, y - 2, 6, i & 1 ? 2 : 4); if (!(i & 1)) { k.fillStyle = "#28303c"; k.fillRect(x - 1, y - 1, 2, 2); } } };
    if (this.cor) elo(this.x + this.dir * 10, this.y - 12, this.x + this.dir * this.cor[0], this.cor[1], this.cor[1] < this.y - 20 ? -8 : 0); else if (this.preso && J.trava) elo(this.x - this.dir * 8, this.y - 8, J.trava[1] + 30, this.y - 12, 6);
  }
}
class QuedaM { // mala que cai do céu quando ele ruge: a sombra avisa
  constructor(x, y) { Object.assign(this, { x, y: J.cam.y - 24, fim: y, t: -(Math.random() * 18 | 0), vy: 0, proj: true, sempre: true, cor: escolha(MALA_COR) }); }
  passo() { const j = J.jog; if (++this.t < 44) return; this.vy = Math.min(6.2, this.vy + .3); this.y += this.vy; if (Math.abs(j.x - this.x) < 11 + j.mw && this.y > j.y - j.alt && this.y - 18 < j.y) j.ferir(7, this.x); if (this.y >= this.fim) { this.morto = true; Som.fx("caixa"); jorra(this.x, this.fim - 8, 10, 2.4, [this.cor, "#ffffff", "#ff8ace", "#74ceff"], { tam: 3, vida: 34 }); if (J.jog.muni[0] < 8 && !J.ents.some(e => e.item && e.brinde)) { const i = J.novo(new Item(this.x, this.fim - 8, 0, { cai: 1 })); i.brinde = 1; } } }
  desenhar(c) { const k = V.c, x = this.x - c.x, w = lim(this.t * .3, 2, 13); k.fillStyle = xadrez(9, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.fim - c.y) - 2, Math.round(w * 2), 4); if (this.t >= 44) Malote.prototype.desenhar.call({ x: this.x, y: this.y, t: this.t, vx: 1, cor: this.cor, k: 0 }, c); }
}

// ------------------------------------------------------------------ o avião, o portal e o final
class Aviao { // parado atrás da luta; depois foge pela pista deixando cair caixote. A turma fecha a pista e ele para
  constructor(x, y, o) { Object.assign(this, { x, y, ini: x, fimX: o.fim * T, est: 0, t: 0, v: 0, fundao: true, largo: true, sempre: true }); }
  passo() {
    const j = J.jog; this.t++; if (this.est === 0) { if (J.solto && j.x > this.ini - 260) { this.est = 1; this.t = 0; Som.fx("turbina"); } return; } if (this.est === 2) return; if (this.t === 40) J.aviso(P("O AVIÃO ESTÁ FUGINDO COM OS BICHOS! ATRÁS DELE!", "THE PLANE IS LEAVING WITH THE DINOSAURS! AFTER IT!"));
    const alvo = lim(j.x + 330, this.ini, this.fimX); this.v = aprox(this.v, lim((alvo - this.x) * .04, 0, 6.4), .12); this.x += this.v; if (this.v > 1) { if (this.t % 5 === 0) J.fx(14, this.x - 60, this.y - 4, { vx: -2 }); if (this.t % 50 === 0) Som.fx("turbina", 1); if (this.t % 92 === 60 && this.x - j.x < 420) J.novo(new Malote(this.x - 180, this.y - 34, -sorte(.6, 1.6), -2.6, { d: 6, k: 1, max: 4 })); } if (this.x >= this.fimX - 2) { this.est = 2; this.v = 0; J.trem(8); Som.fx("buzina"); }
  }
  desenhar(c) { spr("obj_jaula", 2, this.x - c.x + (this.v > 1 ? (J.t & 2 ? 1 : 0) : 0), this.y - c.y + 3); }
}
const Portal = { // a rachadura: uma janela para a selva
  engole(x, y) { jorra(x, y - 24, 16, 2.6, VERDE_A, { tam: 2, vida: 36 }); Som.fx("glow", .1); },
  desenhar(x, y, r) { const k = V.c, im = IMT("fundo_jardim"), h = r * 1.35; if (r < 3) return; halo(x, y - h * .8, r + 26, "#34ceb4"); k.save(); k.beginPath(); k.ellipse(x, y - h * .82, r, h, 0, 0, 7); k.clip(); k.fillStyle = "#0c5a48"; k.fillRect(x - r, y - h * 2, r * 2, h * 2 + 8); if (im) k.drawImage(im, Math.round(x - 160), Math.round(y - 224)); k.fillStyle = "rgba(116,255,232,.16)"; k.fillRect(x - r, y - h * 2, r * 2, h * 2 + 8); k.restore(); for (const [d, cor, w] of [[4, "#0c5a57", 3], [2, "#34ceb4", 3], [0, "#ceffee", 1.5]]) { k.strokeStyle = cor; k.lineWidth = w; k.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.2832, z = 1 + Math.sin(a * 7 + J.t * .16) * .025 + Math.sin(a * 13 - J.t * .23) * .018; k.lineTo(x + Math.cos(a) * (r + d) * z, y - h * .82 + Math.sin(a) * (h + d) * z); } k.stroke(); } }
};
class Final { // o último painel: solta todo mundo e o jogo termina
  constructor(x, y, o) { Object.assign(this, { x, y, px: o.portal * T, est: 0, t: 0, raio: 30, r: 0, longe: true, largo: true, sempre: true, am: HUMANOS.filter(q => ARTE.spr[q]) }); }
  usar(j) { if (this.est || !J.solto) return false; this.est = 1; this.t = 0; j.monta && j.monta.solta && j.monta.solta(j); Som.musica("fimfesta"); J.cena = true; J.foco = { x: this.x - 70, y: this.y - 60 }; Som.fx("alavanca"); Som.fx("jaula"); J.semDano = true; for (const g of J.ents) if (g instanceof GaliM) { g.morto = true; if (Math.abs(g.x - this.x) < 500) this.gal = g.x; } return true; }
  passo() {
    const j = J.jog; this.t++; if (j.x > this.x + 44) { j.x = this.x + 44; if (j.vx > 0) j.vx = 0; } if (!this.est) { const perto = Math.abs(j.x - this.x); if (perto < 330 && !this.disse) { this.disse = 1; J.aviso(P("A TURMA FECHOU A PISTA! PUXE A ALAVANCA E SOLTE TODOS!", "THE GANG BLOCKED THE RUNWAY! PULL THE LEVER AND FREE THEM ALL!")); Som.fx("buzina"); } if (perto < 34 && Math.abs(j.y - this.y) < 40) J.dicaUsar = this; return; }
    const t = this.t, rx = this.x + 130, solta = (n, fr) => J.novo(new Filhote(rx, this.y - 10, n, -1, { alvo: this.px, frente: fr })); if (t < 90) this.r = Math.min(64, this.r + 1.1); if (t === 12) { Som.fx("trovao"); J.trem(8); Ctl.vibra(200); } if (t % 8 === 0 && t < 700) J.fx(0, this.px + sorte(-40, 40), this.y - sorte(0, 120), { cor: escolha(VERDE_A), tam: 2, vy: -.6, vida: 40 });
    [["compyg", 90], ["compyg", 100], ["compyg", 112], ["paraa", 130], ["lambeo", 160], ["estegoa", 190], ["braquia", 220], ["compyg", 236], ["paraa", 262]].forEach(([n, q], i) => { if (t === q) solta(n, i & 1); }); for (const [n, q] of [["paraa", 300], ["estegoa", 370], ["paraa", 430]]) if (t === q) J.novo(new Vai(rx + 40, this.y, n, this.px)); if (t === 480) J.novo(new Vai(rx + 150, this.y, "braquia", this.px)); if (t % 90 === 30 && t < 640) Som.fx(escolha(["parassa", "estego", "braqui", "lambeo"]));
    if (t === 100 && this.gal) { J.novo(new Vai(this.gal, this.y, "galim", this.px)); Som.fx("galim"); } if (t === 120) { J.semTxt = 1; fala(j, P("VAI, VAI, VAI! TODO MUNDO PARA CASA!", "GO, GO, GO! EVERYBODY GO HOME!"), 130); } if (t === 660) { fala(j, falaDe(j.quem, "achei") || "FINDS!", 200); Som.fx("vida"); for (let i = 0; i < 5; i++) jorra(this.x - 160 + i * 70, this.y - 110, 14, 3, ["#ffee74", "#ff8ace", "#74ffe8", "#ffffff"], { tam: 2, vida: 80, g: .05 }); } if (t > 690) this.r = Math.max(0, this.r - .5); if (t === 830) { J.cena = false; J.foco = null; J.semDano = false; J.vencer(); }
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y; if (this.r > 0) Portal.desenhar(this.px - c.x, y, this.r); let i = 0; for (const q of this.am) { if (q === J.jog.quem) continue; const X = x - 92 + [-46, -22, 2, 26, 50][i], pula = this.est && this.t > 640 ? Math.abs(Math.sin((this.t + i * 14) * .12)) * 12 : 0; spr(q, this.est ? (this.t + i * 23) % 80 < 40 ? 20 : 21 : i % 2 ? 20 : 8, X, y + 2 - pula, i > 2); if (!V.tinta) { if (!this.est && i === 0 && Math.abs(J.jog.x - this.x) < 330) balao(X - 8, y - 62, P("AQUI ELE NÃO PASSA!", "IT WON'T GET PAST US!")); if (this.est && this.t > 660 && this.t < 820 && i === (Math.floor((this.t - 660) / 34) % 5)) balao(X, y - 70, "FINDS!"); } i++; }
    spr("obj_jaula", 5, x, y + 2, false, { esc: 1.1 }); if (!this.est && !V.tinta) { halo(x, y - 42, 14 + (J.t >> 3 & 1) * 4, "#57ff74"); if ((J.t >> 4) & 1 && Math.abs(J.jog.x - this.x) > 36) txt(P("SOLTE TODOS!", "FREE THEM ALL!"), x, y - 78, "ouro", 1, "c"); }
  }
}
class Vai { // bicho grande que atravessa a rachadura
  constructor(x, y, n, alvo) { Object.assign(this, { x, y, n, alvo, an: 0, t: 0, sempre: true, largo: true }); }
  passo() { this.t++; const g = this.n === "braquia"; this.x -= g ? 1.75 : 2.6; this.an += g ? .05 : .13; if (this.t % (g ? 26 : 10) === 0) { J.fx(14, this.x + 40, this.y - 3); if (g) { J.trem(3); Som.fx("passo"); } } if (Math.abs(this.x - this.alvo) < (g ? 30 : 20) || this.x < this.alvo) { this.morto = true; Portal.engole(this.alvo, this.y - 30); Portal.engole(this.alvo, this.y - 80); } }
  desenhar(c) { const R = this.n === "braquia" ? [0, 1, 2, 3] : this.n === "galim" ? [0, 1, 2, 3, 4, 5] : CALMO[this.n].corre, d = this.x - this.alvo, e = lim(d / 170, .25, 1); spr(this.n, R[Math.floor(this.an * 1.6) % R.length], this.x - c.x, this.y - c.y + 3, true, { esc: e }); }
}

Object.assign(CRIAR, { jaula: e => new Jaula(e.X, e.Y, e), calha: e => new Calha(e.X, e.Y, e), turbina: e => new Turbina(e.X, e.Y, e), painell: e => new PainelL(e.X, e.Y, e), aviao: e => new Aviao(e.X, e.Y, e), final: e => new Final(e.X, e.Y, e) });

Object.assign(CONSTRUIR, {
  // o cais > pátio das jaulas > esteiras de bagagem > o Braquiossauro > asas e turbinas > o Rei Acorrentado > a pista > o final
  aero() {
    const W = 486, H = 56, F = 42, m = new Mapa(W, H, "aero"), LUTA = [312, 364]; m.ini = [5, F]; m.fim = [452, F]; m.cor = ["#28183a", "#57408a", "#ceb4ff"]; m.cacos = ["#8a94a4", "#ffce34", "#ffffff", "#57606e"]; m.quebra = "base";
    m.metas = [[40, F], [84, F], [112, F], [144, F - 3], [170, F], [184, F], [222, F], [262, F - 5], [304, F], [366, F, "arena"], [410, F]];
    m.terreno([[0, F], [128, F]]).terreno([[128, F + 7], [164, F + 7]]).terreno([[164, F], [190, F]]).terreno([[190, F + 8], [214, F + 8]]).terreno([[214, F], [246, F]]).terreno([[246, F + 6], [290, F + 6]]).terreno([[290, F], [388, F]]).terreno([[388, F + 6], [391, F + 6]]).terreno([[391, F], [420, F]]).terreno([[420, F + 6], [423, F + 6]]).terreno([[423, F], [W, F]]);
    m.fosso(128, 163, F).fosso(190, 213, F + 2).fosso(246, 289, F + 2).fosso(388, 390, F).fosso(420, 422, F); m.agua(190, 213, F + 1).agua(246, 289, F + 1).agua(388, 390, F + 1).agua(420, 422, F + 1); m.mar = true;
    const o = (n, x, y, q) => m.obj(n, x, y == null ? F : y, q), jl = (n, x, y, q) => m.obj(n, x, y == null ? F : y, Object.assign({ f: "jaula" }, q)), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), ponte = (x, y, w) => m.plat(x, y, w, "base"), caixote = (x, y) => { y = y == null ? F : y; jl(6, x, y); nada(x, y - 3, 4); }, conteiner = (x, y) => { y = y == null ? F : y; o(4, x, y + .1); nada(x, y - 4, 5); }, trator = x => { o(0, x); nada(x - 1, F - 2, 3); }, carreta = x => { o(1, x); nada(x, F - 2, 5); }, luz = x => o(6, x), malas = x => { o(5, x); nada(x, F - 2, 3); }, barreira = x => o(7, x), blindado = x => { jl(4, x); solido(m, Math.round(x) - 1, F - 6, 6, 6); solido(m, Math.round(x) - 4, F - 3, 3, 3); }, escadaria = (x, y) => { y = y == null ? F : y; o(3, x, y); for (let i = 1; i <= 5; i++) nada(x - 3.4 + i * 1.05, y - i, i === 5 ? 4 : 2); }, asa = (x, y) => { jl(3, x, y); nada(x + 1, y - 4, 14); }, e = (t, x, y, q) => m.ent(t, x, y == null ? F : y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); };
    // 1. o cais e a entrada de carga
    m.obj(3, -1, F + 2, { f: "pedra" }); barreira(8.4); barreira(11); luz(14); trator(19); carreta(25); barreira(30); malas(34); luz(41); caixote(46); blindado(54); caixote(64);
    e("aviso", 7, F, { raio: 30, txt: P("O AVIÃO DA EMPRESA SAI HOJE. ABRA AS JAULAS NO CAMINHO!", "THE COMPANY PLANE LEAVES TONIGHT. OPEN THE CAGES ALONG THE WAY!") }); e("guarda", 28, F, { dir: -1 }); e("compyx", 36, F, { cor: "compyg" }); e("compyx", 38, F, { cor: "compyg" }); e("guarda", 44, F, { dir: -1 }); it([[19, F - 2, 0], [25, F - 2, 17], [34, F - 2, 11], [46, F - 3, 9], [55, F - 6, 17], [64, F - 3, 0]]);
    // 2. o pátio das jaulas
    e("posto", 67); e("jaula", 74, F, { n: "paraa", premio: [0, 9] }); luz(80); e("guarda", 85, F, { dir: -1 }); e("raptor", 92, F, { cor: "raptora", dir: -1, fraco: 1, casa: 9 }); caixote(88); conteiner(92.6); ponte(97, F - 6, 6); it([[92.6, F - 4, 11], [99, F - 6, 16]]); e("jaula", 104, F, { n: "estegoa", premio: [17, 1] }); e("guarda", 109, F, { dir: -1 }); e("calmo", 116, F, { n: "estegoa", x0: 112, x1: 119 }); it([[116, F - 7, 11], [120, F, 7]]); luz(121.4); barreira(110.6);
    // 3. as esteiras de bagagem
    e("posto", 125); e("aviso", 124, F, { raio: 28, txt: P("TRITURADOR DE MALA PERDIDA? ENTÃO É AQUI QUE ELAS VÊM PARAR!", "A LOST LUGGAGE SHREDDER? SO THIS IS WHERE THEY END UP!") }); e("tritura", 146, F + 7, { x0: 128, x1: 163 }); e("esteira", 133, F, { w: 9, v: 1.2, alto: 7 }); e("esteira", 144, F - 3, { w: 9, v: -1.2, alto: 7 }); e("esteira", 155.5, F - 1, { w: 10, v: 1.4, alto: 7 }); e("calha", 140, F - 9, { vx: -1.1, per: 170 }); e("calha", 160, F - 8, { vx: -1.4, per: 150, fase: 60 }); it([[133, F - 1, 17], [144, F - 5, 11], [150, F - 5, 17], [155, F - 2, 0]]); e("jaula", 170, F, { n: "compyg", premio: [7] }); e("raptor", 178, F, { cor: "raptora", dir: -1, fraco: 1, casa: 7 }); malas(175); it([[181, F, 9]]);
    // 4. o Braquiossauro
    e("posto", 185); e("aviso", 186, F, { raio: 30, txt: P("O GIGANTE ESTÁ INDO PARA O AVIÃO. PEGUE CARONA NAS COSTAS DELE!", "THE GIANT IS BEING TAKEN TO THE PLANE. RIDE ON ITS BACK!") }); for (const f of [0, .5]) m.ent("colosso", 192, F + 4.6, { n: "braquia", x0: 176, x1: 228, v: 1, fase: f, voz: "braqui", q: 4 }); it([[202, F - 8, 11], [218, F, 7], [222, F, 9]]);
    e("posto", 216); e("jaula", 230, F, { n: "braquia", premio: [0, 17] }); e("guarda", 236, F, { dir: -1, gas: 1 }); luz(219); carreta(226);
    // 5. as asas e as turbinas
    escadaria(243); asa(255, F - 1); e("turbina", 252, F - 2, { al: 8, fase: 40 }); asa(272.5, F - 1); e("turbina", 269.4, F - 7, { al: 11, fase: 160 }); m.plat(280, F - 7, 5, "base"); it([[251, F - 5, 17], [257, F - 5, 0], [268, F - 5, 11], [276, F - 5, 17], [282, F - 7, 16]]); e("pterab", 262, F - 10, { sobe: 24 }); e("guarda", 273, F - 5, { dir: -1, fixo: 1 }); e("quebra", 287, F - 4, { w: 4 });
    e("jaula", 295, F, { n: "lambeo", premio: [9, 1] }); e("raptor", 301, F, { cor: "raptora", dir: -1, fraco: 1, casa: 6 }); luz(299); e("posto", 306); it([[304, F, 7], [308, F, 0], [309.4, F, 1]]);
    // 6. o Rei Acorrentado
    e("aviao", 372, F, { fim: 470 }); caixote(319); conteiner(323.4); caixote(357); conteiner(352.6); m.plat(334, F - 7, 8, "base"); luz(315); jl(7, 344); it([[323.4, F - 4, 0], [352.6, F - 4, 0], [338, F - 7, 7], [329, F, 1], [347, F, 0]]); e("painell", 316, F, { n: "estegoa", dir: 1 }); e("painell", 360.4, F, { n: "paraa", dir: -1 });
    e("arena", LUTA[0], F, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefef", chefe: (x, y) => new Rei(x, y) });
    // 7. a pista
    e("posto", 367); e("galim", 371, F, { x0: 366, x1: 453, firme: 1 }); for (const x of [381, 399, 411, 431]) { barreira(x); solido(m, x - 1, F - 1, 2, 1); } it([[376, F, 17], [389, F - 3, 17], [395, F, 11], [405, F - 3, 17], [415, F, 9], [421, F - 3, 17], [427, F, 7], [436, F - 3, 11]]);
    // 8. o final
    o(0, 440.6); e("final", 452, F, { portal: 442 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};