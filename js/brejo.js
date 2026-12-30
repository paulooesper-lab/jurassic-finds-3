// Jurassic Finds 3, fase 4: o Pântano da Névoa. Trilha na névoa > trator de esteira na lama funda > jipe de lâminas > o trator atola > brejo à noite, a pé > Tanystropheus
"use strict";
const LAMA_P = ["#5a4a24", "#3a3018", "#8a7a44", "#241c0c"], MUSGO_P = ["#6c8c34", "#3c5c1c", "#a4c054", "#2c4414"], FAIXA_P = ["#ffd028", "#3a3a34", "#8a8a7c"];
Object.assign(CAPA, { 16: { arma: 42, fim: 40, espera: 70, ve: 200 }, 17: { arma: 34, fim: 26, espera: 60, ve: 230 } }); MULHER[16] = 1;

// ------------------------------------------------------------------ o trator de esteira: sobe em tronco, boia na lama funda, puxa com o guincho e abre a névoa com o farol
class TratorP extends Corpo {
  constructor(x, y, o) { super(x, y, 44, 60); Object.assign(this, { x0: (o.x0 || 0) * T, x1: o.x1 * T, est: "para", t: 0, an: 0, dir: 1, raio: 48, firme: true, trator: true, troca: true, sempre: true, largo: true, boia: 0, giro: 0, dx: 0 }); }
  usar(j) { if (j.monta || this.est !== "para" || j.nada) return false; j.monta = this; j.p0 = j.p; this.est = "leva"; this.t = 0; this.dx = 1; j.x = this.x; j.dir = this.dir = 1; j.vx = 0; Som.fx("motoral"); Som.fx("buzina", .3); if (!TratorP.disse) { TratorP.disse = 1; J.aviso(P("QUE MÁQUINA! ELE PASSA NA LAMA FUNDA. PULE PARA SACUDIR QUEM GRUDAR.", "WHAT A MACHINE! IT CROSSES DEEP MUD. JUMP TO SHAKE OFF WHATEVER LATCHES ON.")); } return true; }
  larga(j, pulo) { j.p = j.p0 || GENTE[j.quem]; j.monta = null; this.est = "para"; this.dx = 0; this.t = 0; this.vx = 0; if (pulo) { j.vy = -3.6; j.chao = false; } }
  lamaEm(x) { return J.ents.find(e => e.lama && x > e.x0 && x < e.x1); }
  passo() {
    this.t++; const j = J.jog;
    if (this.est === "leva") {
      if (!j.monta || j.est === "morto") { this.larga(j); return; } j.monta = this; this.x = j.x; this.y = j.y; this.vx = j.vx; this.chao = j.chao; this.dir = j.dir; this.an += Math.abs(j.vx) * .14;
      const L = this.lamaEm(this.x), G = J.ents.filter(e => e.grude === 1 && !e.fora); this.boia = aprox(this.boia, L && this.chao ? 1 : 0, .07); if (L) this.linha = L.y; j.p = Object.assign({}, j.p0, { vel: [.96, .72, .52, .38][Math.min(3, G.length)] * (L ? .86 : 1), pulo: .66 });
      if (j.vy < -2 && !this.subiu) { this.subiu = 1; Som.fx("motoral", .2); for (const g of G) { g.grude = 0; g.levar("chute", 9, g.x < this.x ? -1 : 1); g.vy = -4; g.vx = g.x < this.x ? -3 : 3; Som.fx("chute"); J.pontos++; } } if (j.chao && this.subiu && j.vy >= 0) { this.subiu = 0; Som.fx("lataria", .3); J.trem(3); }
      if (this.t % 18 === 0) Som.fx("motoral", .1); if (Math.abs(j.vx) > .4 && this.t % 7 === 0) { if (L) respingaL(this.x - this.dir * 40, L.y, 3, 1.8); else J.fx(0, this.x - this.dir * 44, this.y - 4, { cor: escolha(LAMA_P), tam: 2, vx: -this.dir * sorte(.4, 1.6), vy: -sorte(.6, 1.8), g: .12, vida: 26 }); } if (this.t % 26 === 0) J.fx(14, this.x + this.dir * 30, this.y - 96, { vy: -.7, vx: -this.dir * .5, vida: 34, esc: .6 });
      const m = J.mapa, h = s => m.piso(this.x + s * 30, this.y - 26, this.y + 30, true, true), a = h(1), b = h(-1), al = this.chao && !L && a != null && b != null ? lim(Math.atan2(a - b, 60), -.5, .5) : 0; this.giro = aprox(this.giro, al, .03);
      if (Math.abs(j.vx) > 1.2) for (const e of J.ents) if (e.inimigo && !e.grande && !e.chefe && !e.fora && !e.grude && e.levar && !e.voa && Math.abs(e.x - this.x - this.dir * 34) < 26 + e.mw && e.y > this.y - 40 && e.y - e.alt < this.y + 10) { e.levar("chute", 9, this.dir); e.vy = -4.4; e.vx = this.dir * 3.4; Som.fx("chute"); Som.fx("lataria", .3); jorra(e.x, e.y - 14, 8, 2.4, FAISCA, { tam: 2, vida: 26 }); J.pontos++; }
      if (this.t > 24 && j.chao && Ctl.ap.baixo) { if (L) J.aviso(P("DESCER AQUI, NÃO! A LAMA ENGOLE A GENTE.", "NOT HERE! THE MUD WOULD SWALLOW US.")); else { this.larga(j, 1); return; } }
      if (j.x < this.x0) { j.x = this.x0; j.vx = 0; } if (j.x >= this.x1) this.atola(j); return;
    }
    if (this.est === "atola") { this.dx = 0; if (this.t % 30 === 0 && Math.abs(j.x - this.x) < 260) J.fx(14, this.x + 26, this.y - 92, { vy: -.8, vida: 40, esc: .8 }); return; }
    this.boia = aprox(this.boia, 0, .07); if (!j.monta && Math.abs(j.x - this.x) < 44 && Math.abs(j.y - this.y) < 34) J.dicaUsar = { x: this.x, y: this.y - 62 };
  }
  atola(j) { this.larga(j, 1); this.est = "atola"; this.t = 0; this.x = this.x1; j.vx = 2.4; j.x = this.x1; this.giro = 0; Som.fx("lataria"); Som.fx("splash"); Som.fx("estalo"); J.trem(8); Ctl.vibra(120); respingaL(this.x, this.y, 24, 3.4); J.aviso(P("ATOLOU DE VEZ! VALEU, TRATOR. AGORA É A PÉ.", "STUCK FOR GOOD! THANKS, TRACTOR. ON FOOT FROM HERE.")); }
  desenhar(c) {
    const j = J.jog, leva = this.est === "leva", x = this.x - c.x, tr = leva ? (Math.abs(this.vx) > .4 ? this.t >> 1 & 1 : this.t >> 3 & 1) : 0, y = this.y - c.y + 3 - tr + this.boia * 14, v = this.dir < 0, f = () => { if (leva && j.est !== "morto" && !(j.inv > 0 && (j.inv >> 1) & 1)) spr(j.quem, j.miraT > 0 ? 13 : 11, x - this.dir * 15, y - 39, v); spr("trator", this.est === "atola" ? 6 : leva ? Math.floor(this.an) & 3 : 0, x, y + (this.est === "atola" ? 10 : 0), v, this.giro ? { giro: this.giro } : undefined); };
    if (this.boia > .04 && this.linha != null) { sobreAgua(c, this.linha + 3, f); if (!V.tinta) { const k = V.c, Y = Math.round(this.linha - c.y) + 2; k.fillStyle = "#b8a868"; for (let i = -58; i < 58; i += 8) k.fillRect(Math.round(x + i + Math.sin(this.t * .1 + i) * 2), Y + (i >> 3 & 1), 6, 1); } } else f();
    if (this.est === "para" && !V.tinta && (J.t >> 5) & 1 && Math.abs(j.x - this.x) < 300) txt(P("SUBA!", "HOP ON!"), x, y - 116, "ouro", 1, "c");
  }
}
const respingaL = (x, y, n, f) => { for (let i = 0; i < n; i++) J.fx(0, x + sorte(-26, 26), y - sorte(0, 6), { cor: escolha(LAMA_P), tam: 2 + (i & 1), vx: sorte(-f, f) * .7, vy: -sorte(.6, 1) * f, g: .17, vida: sorte(24, 44) | 0 }); };

function pintaLama(a, cam, t) { // o barro grosso no lugar da água, com placas secas e bolhas estourando
  const k = V.c, y = Math.round(a.y * T - cam.y) + 4, wx0 = a.x0 * T, wx1 = (a.x1 + 1) * T, X0 = Math.max(0, Math.round(wx0 - cam.x)), X1 = Math.min(V.W, Math.round(wx1 - cam.x)); if (X1 <= X0 || y > V.H) return; const C_ = ["#b49a5c", "#8c7440", "#6e5a30", "#574624", "#46381c", "#382c16"]; let Y = y; [2, 3, 7, 12, 18, 200].forEach((h, i) => { k.fillStyle = C_[i]; k.fillRect(X0, Y, X1 - X0, h); Y += h; });
  for (let i = Math.floor((cam.x + X0) / 11) - 1; i * 11 - cam.x < X1 + 14; i++) for (let b = 0; b < 7; b++) { const z = Math.abs(Math.sin(i * 12.9898 + b * 78.233) * 43758.5453) % 1; if (z < .42) continue; const w = 3 + (z * 97 % 6 | 0) + (b < 2 ? 3 : 0), h = 1 + (z * 31 % 3 | 0), x = Math.round(i * 11 + z * 53 % 9 + Math.sin(t * .012 + i * .7 + b) * 1.6 - cam.x), q = y + 4 + b * 9 + (z * 211 % 8 | 0), q0 = Math.max(X0, x), q1 = Math.min(X1, x + w); if (q1 - q0 < 3) continue; const lv = Math.min(4, 1 + (b >> 1)); k.fillStyle = C_[Math.min(5, lv + 1)]; k.fillRect(q0, q, q1 - q0, h + 1); k.fillStyle = C_[lv]; k.fillRect(q0 + 1, q - 1, q1 - q0 - 2, 1); k.fillRect(q0, q, q1 - q0 - 1, h > 1 ? 1 : 0); if (z > .8 && b < 3) { k.fillStyle = C_[lv - 1]; k.fillRect(q0 + 1, q - 1, 2, 1); } }
  for (let i = 0, n = (wx1 - wx0) / 34 | 0; i < n; i++) { const x = Math.round(wx0 + 18 + i * 34 + (i * 53 % 17) - cam.x); if (x < -10 || x > V.W + 10) continue; const f = (t + i * 47) % 150; if (f > 60) continue; const r = f < 46 ? 1 + (f >> 4) : 4; k.fillStyle = "#382c16"; if (f < 46) { k.fillRect(x - r - 1, y - r, r * 2 + 2, r + 1); k.fillStyle = "#d0b878"; k.fillRect(x - r, y - r + 1, r * 2, r); } else { k.fillStyle = "#b49a5c"; k.fillRect(x - 5, y - 2, 3, 1); k.fillRect(x + 3, y - 2, 3, 1); k.fillRect(x - 1, y - 5, 2, 2); } }
}
class LamaP { // lama funda: a pé a gente afunda, de trator passa boiando
  constructor(x, y, o) { Object.assign(this, { x: (o.x0 + o.x1 + 1) / 2 * T, y, x0: o.x0 * T, x1: (o.x1 + 1) * T, lama: true, troca: true, largo: true, sempre: true, t: o.x0 * 7, dx: 0 }); }
  passo() { this.t++; const j = J.jog; if (j.monta || j.x < this.x0 - 8 || j.x > this.x1 + 8) return; j.semFino = 3; j.fino = false; if (Math.abs(j.y - this.y) < 26 && !(LamaP.av > J.t)) { LamaP.av = J.t + 500; J.aviso(P("LAMA FUNDA! SÓ O TRATOR DE ESTEIRA PASSA.", "DEEP MUD! ONLY THE CRAWLER CAN CROSS.")); } }
  desenhar() {} // quem pinta o barro é o cenário (pintaLama)
}
class PilhaP { // troncos empilhados fechando a trilha: o guincho do trator arranca
  constructor(x, y, o) { Object.assign(this, { x, y, est: 0, t: 0, raio: 180, premio: o.premio || [], largo: true, sempre: true }); }
  fecha(v) { const m = J.mapa, a0 = Math.round(this.x / T) - 1, b0 = Math.round(this.y / T); for (let a = 0; a < 3; a++) for (let b = 1; b < 7; b++) m.pôr(a0 + a, b0 - b, v); }
  usar(j) { if (this.est || !j.monta || !j.monta.trator || j.x > this.x) return false; this.est = 1; this.t = 0; j.dir = 1; Som.fx("lanca"); Som.fx("corrente"); return true; }
  passo() {
    this.t++; const j = J.jog, dx = this.x - j.x; if (!this.posta) { this.posta = 1; if (dx < -40) this.est = 3; else { this.fecha(CHEIO); const m = J.mapa, L = m.oculto = m.oculto || [], a0 = Math.round(this.x / T) - 1, b0 = Math.round(this.y / T); for (let a = 0; a < 3; a++) for (let b = 1; b < 7; b++) L.push(m.i(a0 + a, b0 - b)); } }
    if (this.est < 3 && j.monta && dx > 0 && dx < 92) { j.x = this.x - 92; j.vx = Math.min(0, j.vx); }
    if (this.est === 0) { if (dx > 0 && dx < 180 && Math.abs(j.y - this.y) < 60) { if (j.monta) J.dicaUsar = { x: j.x, y: j.y - 72 }; if (!(this.av > J.t)) { this.av = J.t + 600; J.aviso(j.monta ? P("TRONCOS NA TRILHA! APERTE PARA CIMA E USE O GUINCHO.", "LOGS ON THE TRAIL! PRESS UP TO USE THE WINCH.") : P("SÓ O GUINCHO DO TRATOR TIRA ESSES TRONCOS DAQUI.", "ONLY THE CRAWLER'S WINCH CAN MOVE THESE LOGS.")); } } return; }
    if (this.est === 1 && this.t > 16) { this.est = 2; this.t = 0; Som.fx("caixa"); Som.fx("motoral"); } if (this.est === 2) { if (this.t % 12 === 0) { Som.fx("rangeg", .2); J.trem(2); } if (this.t % 6 === 0) J.fx(0, this.x + sorte(-26, 26), this.y - sorte(10, 80), { cor: escolha(MUSGO_P), tam: 2, vx: -1, vy: -1, g: .1, vida: 30 }); if (this.t > 66) { this.est = 3; this.t = 0; this.fecha(VAZIO); Som.fx("estrondo"); Som.fx("quebra"); J.trem(10); Ctl.vibra(120); jorra(this.x, this.y - 40, 26, 3.4, [...LASCA, ...MUSGO_P], { tam: 3, vida: 50 }); J.pontos += 4; this.premio.forEach((q, i) => J.novo(new Item(this.x + 10 + i * 24, this.y - 60 - i * 8, q, { cai: 1 }))); } }
  }
  desenhar(c) {
    const x = this.x - c.x, y = this.y - c.y + 3, e = this.est, tr = e === 2 ? (this.t >> 1 & 1 ? 2 : -1) - this.t * .22 : 0; if (e === 3) { const k = Math.min(1, this.t / 30); spr("obj_pant3", 1, x - 14, y + 7, false, { giro: -.05 }); if (k < 1) for (const [a, b, g] of [[6, 26, .3], [-10, 52, -.4], [2, 78, .2]]) spr("obj_pant3", 1, x + a - k * 46, y - b * (1 - k * k), a < 0, { giro: g * 4 * k, alfa: 1 - k * .6 }); return; }
    for (const [a, b, g] of [[-6, 0, .03], [9, 0, -.06], [0, 21, -.05], [-4, 42, .07], [6, 62, -.04], [-2, 80, .05]]) spr("obj_pant3", 1, x + a + tr * (b / 40 + .4), y - b, b % 4 === 2, { giro: g, esc: .84 });
    if (e > 0 && !V.tinta) { const j = J.jog, x0 = j.x + 54 - c.x, y0 = j.y - 40 - c.y, u = e === 1 ? this.t / 16 : 1, x1 = x0 + (x - 34 + tr - x0) * u, y1 = y0 + (y - 46 - y0) * u, k = V.c, n = Math.max(1, Math.ceil((x1 - x0) / 3)); for (let i = 0; i < n; i++) { const X = Math.round(x0 + (x1 - x0) * i / n), Y = Math.round(y0 + (y1 - y0) * i / n + (e === 1 ? Math.sin(i / n * 3.14) * 7 : 0)); k.fillStyle = "#14140c"; k.fillRect(X, Y - 1, 3, 4); k.fillStyle = i & 2 ? "#d0d0c8" : "#8c8c84"; k.fillRect(X, Y, 3, 2); } spr("trator", 7, x1, y1 + 7); }
  }
}

// ------------------------------------------------------------------ o jipe de lâminas (luta do meio): tesoura na frente, guindaste atrás
class JipeP {
  constructor(x, y, o) { Object.assign(this, { x, y, y0: y, A: [o.x0 * T, o.x1 * T], est: "espera", t: 0, seq: 0, mw: 66, alt: 62, vx: 0, dir: -1, pisca: 0, tan: 0, inimigo: true, grande: true, sempre: true, largo: true, nome: P("JIPE DE LÂMINAS", "BLADE TRUCK"), vidaMax: [28, 46, 48][J.dif] }); this.vd = this.vidaMax; if (J.jog && J.jog.x > this.A[1] - 40) { this.est = "fim"; this.vd = 0; this.x = this.A[1] - 92; this.t = 999; } }
  get fora() { return this.vd <= 0 || this.est === "espera"; } get furia() { return this.vd < this.vidaMax * .5 ? 1 : 0; }
  vai(e) { this.est = e; this.t = 0; }
  partes() { return this.fora ? [] : [[this.x + 6, this.y, 66, 66], [this.x - 74, this.y - 8, 18, 34]]; }
  levar(t, f) { if (this.fora || this.est === "entra") return false; if (/rede|flash/.test(t)) { if (this.cego > J.t) return true; this.cego = J.t + 500; this.vai("cansa"); return true; } this.vd -= Math.min(f, 3) * (this.est === "cansa" ? 1.4 : .75); this.pisca = 7; Som.fx("caixa", .1); jorra(this.x - 30, this.y - 40, 3, 1.8, FAISCA, { tam: 1, vida: 18 }); if (this.vd <= 0) this.quebra(); return true; }
  quebra() { this.vd = 0; this.vai("fim"); J.trava = null; J.cena = false; J.foco = null; J.chefe = this.antes || null; this.inimigo = false; Som.fx("estrondo"); Som.fx("lataria"); J.trem(12); Ctl.vibra(180); J.novo(new BumCr(this.x - 40, this.y - 30)); jorra(this.x - 40, this.y - 40, 26, 3.6, [...FAIXA_P, "#ff9434"], { tam: 3, vida: 56 }); Som.jingle("chefe"); J.musicaT = 260; J.musicaV = null; J.pontos += 8; J.novo(new Fujao(this.x + 20, this.y, { k: 17, dir: 1, fala: P("MEU JIPE NOVINHO!", "MY BRAND NEW TRUCK!") })); J.novo(new Item(this.x - 90, J.cam.y + 20, 7, { cai: 1 })); J.novo(new Item(this.x - 120, J.cam.y + 10, 20, { cai: 1 })); J.aviso(P("O JIPE PIFOU! TRILHA LIVRE.", "THE TRUCK IS WRECKED! THE TRAIL IS CLEAR.")); }
  corta(X, d) { const j = J.jog, h = j.monta ? 40 : j.mw; return Math.abs(j.x - X) < 26 + h && j.y > this.y - 46 && j.ferir(d, this.x, true); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, e = this.est, t = this.t, v = DIFI[J.dif].vel, [A, B] = this.A, casa = B - 96, F = this.furia;
    if (e === "espera") { if (j.x < A + 150 || j.x > B || !j.chao || j.est === "morto" || Math.abs(j.y - this.y0) > 90) return; this.antes = J.chefe; J.chefe = this; J.trava = this.A.slice(); Som.musica("tensoh"); for (const q of J.ents) if (q.inimigo && q !== this && !q.chefe && Math.abs(q.x - this.x) < 900) q.morto = true; this.x = B + 150; this.vai("entra"); Som.fx("buzina"); Som.fx("motoral"); return; }
    if (e === "fim") { if (t % 34 === 0 && Math.abs(j.x - this.x) < 300) J.fx(14, this.x - 48, this.y - 60, { vy: -.8, vida: 44, esc: .8 }); return; }
    if (t % 20 === 0) Som.fx("motoral", .1); if (e !== "entra") { muniCai(this); J.foco = { x: lim(j.x + 118, A + 190, B - 176) }; }
    if (e === "entra") { J.cena = true; J.foco = { x: B - 170, y: this.y0 - 70 }; if (this.x > casa) { this.x -= 3.4; this.an_(4); } else { if (t % 1 === 0) this.fr = (this.fr || 0) + 1; if (this.fr === 6) { Som.fx("buzina"); this.tan = 1; Som.fx("lanca"); } if (this.fr > 62) { J.cena = false; J.foco = null; this.tan = 0; this.vai("mira"); J.aviso(P("LÂMINAS! SAIA DE PERTO DA MARCA NO CHÃO.", "BLADES! KEEP AWAY FROM THE MARK ON THE GROUND.")); } } return; }
    if (e === "mira") { const M = Math.round([60, 50, 44][J.dif] / v); if (t === 1) { this.al = lim(j.x - 4, casa - 96 - 216, casa - 96 - 84); Som.fx("maquina"); } this.x += (casa - this.x) * .1; if (t % 14 === 5) Som.fx("maquina", .2); if (t > M) { this.vai("investe"); Som.fx("motoral"); Som.fx("lanca"); } return; }
    if (e === "investe") { this.x -= 7.2 * v; this.an_(6); if (!this.pego && this.corta(this.x - 96, 12)) this.pego = 1; if (this.x - 96 <= this.al) { this.x = this.al + 96; Som.fx("lataria"); Som.fx("serra", .3); J.trem(8); Ctl.vibra(90); jorra(this.al, this.y - 24, 12, 2.6, ["#ffee9c", "#ffb03c", "#ffffff"], { tam: 2, vida: 24 }); if (!this.pego) this.corta(this.al, 12); this.pego = 0; this.vai("cansa"); } return; }
    if (e === "cansa") { if (t % 22 === 4) J.fx(14, this.x - 48, this.y - 58, { vy: -.9, vida: 34, esc: .7 }); if (t > [104, 84, 72][J.dif]) this.vai("volta"); return; }
    if (e === "volta") { this.x += 3.6 * v; this.an_(-3); if (t % 24 === 1) Som.fx("alerta", .5); if (this.x >= casa) { this.x = casa; this.seq++; this.vai(this.seq % 2 ? "joga" : "mira"); } return; }
    if (e === "joga") { const n = 2 + F, k = Math.round(30 / v); for (let i = 0; i < n; i++) if (t === k + i * 38) { J.novo(new BarrilN(this.x + 34, this.y - 96, lim(j.x + (i % 2 ? -1 : 1) * i * 34 + j.vx * 14, A + 20, B - 210), this.y0)); Som.fx("corrente", .3); } if (t === 4 && !this.disse) { this.disse = 1; J.aviso(P("BARRIS! SAIA DE CIMA DAS MARCAS.", "BARRELS! GET OFF THE MARKS.")); } if (t > k + n * 38 + 40) this.vai("mira"); }
  }
  an_(v) { this.roda = (this.roda || 0) + v; if (this.t % 6 === 0) J.fx(0, this.x + Math.sign(v) * 60, this.y - 4, { cor: escolha(LAMA_P), tam: 2, vx: Math.sign(v) * sorte(.5, 2), vy: -sorte(1, 2.4), g: .14, vida: 28 }); }
  desenhar(c) {
    const e = this.est; if (e === "espera") return; const x = this.x - c.x, y = this.y - c.y + 3, t = this.t, tr = /entra|mira|investe|volta/.test(e) ? (J.t & 2 ? 1 : 0) : 0; if (Math.abs(x - V.W / 2) > V.W / 2 + 130) return;
    if (e === "mira" && !V.tinta && t % 8 < 5) { const k = V.c, X = Math.round(this.al - c.x), X1 = Math.round(this.x - 96 - c.x), Y = Math.round(this.y - c.y); k.fillStyle = "#ff5a34"; for (let a = X; a < X1; a += 12) k.fillRect(a, Y - 1, 7, 2); k.fillRect(X - 1, Y - 34, 2, 33); k.fillRect(X - 7, Y - 34, 13, 2); }
    const q = e === "fim" ? 3 : e === "investe" ? 2 : e === "mira" && t > 10 || this.tan ? 1 : 0; spr("jipec", q, x, y - tr, true, this.pisca & 1 ? { tinta: "#ffffff" } : undefined); if (e === "cansa" && !V.tinta) spr("fx", 5, x - 40, y - 82 + Math.sin(J.t * .1) * 2, false, { esc: .7 });
  }
}

// ------------------------------------------------------------------ Diplocaulus: cabeça de bumerangue. Escondido na lama, dá o bote ou gruda na esteira
class Diploc extends Bicho {
  constructor(x, y, o) { super(x, y, 16, 15, 1.6); Object.assign(this, { raioR: 60, est: o && o.solto ? "ronda" : "toca", folga: 0, dir: (o && o.dir) || -1 }); }
  passo() {
    const j = J.jog; if (this.grude === 1) { this.t++; const M = j.monta; if (!M || this.dorme > 0) { this.grude = 0; return; } this.x = M.x + this.gx; this.y = M.y - 4; this.vx = this.vy = 0; this.dir = this.gx < 0 ? 1 : -1; if (this.t % 34 === 0) Som.fx("morde", .2); if (this.pisca > 0) this.pisca--; return; }
    if (this.est === "toca") { this.t++; if (this.pisca > 0) this.pisca--; if (j.est !== "morto" && !J.calmos && Math.abs(j.x - this.x) < (j.monta ? 104 : 74) && Math.abs(j.y - this.y) < 44) { espera_(this, "treme"); } return; }
    if (this.base()) return; const dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "treme") { this.vx = 0; this.dir = Math.sign(dx) || 1; this.grav(); if (this.t % 8 === 1) respingaL(this.x, this.y, 3, 1.4); if (this.t > 24 / v) { espera_(this, "bote"); this.vy = -3.9; this.vx = lim(dx / 26, -3.2, 3.2) * v; this.chao = false; Som.fx("diploc"); respingaL(this.x, this.y, 10, 2.6); } return; }
    if (e === "bote") {
      this.grav(); if (j.monta && j.monta.trator && a < 62 && Math.abs(j.y - this.y) < 50) { const n = J.ents.filter(q => q.grude === 1).length; if (n < 3) { this.grude = 1; this.gx = [-36, 34, -2][n]; Som.fx("lataria", .3); if (!Diploc.disse) { Diploc.disse = 1; J.aviso(P("O DIPLOCAULUS TRAVOU A ESTEIRA! PULE PARA SACUDIR.", "THE DIPLOCAULUS JAMMED THE TRACKS! JUMP TO SHAKE IT OFF.")); } return; } }
      if (!j.monta && this.toca(12, 24) && j.ferir(8, this.x)) this.vx *= -.4; if (this.chao && this.t > 4) espera_(this, "volta"); return;
    }
    if (e === "volta") { this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > 60 / v) { espera_(this, "ronda"); this.folga = J.t + 90; } return; }
    if (this.isca(130)) return; if (J.t > this.folga && this.ve(84, 40) && this.chao) { espera_(this, "treme"); return; } this.ronda(.55);
  }
  desenhar(c) { let q; const e = this.est; if (this.grude === 1) return this.ponto("diploc", 8, c, null, { esc: .82, giro: Math.sin(this.t * .5) * .1 }); if (this.dorme > 0) q = 11; else if (this.tonto > 0) q = 10; else if (e === "toca") { if (this.t % 160 > 146) q = 9; else return this.ponto("diploc", 9, { x: c.x, y: c.y - 4 }); q = 9; } else if (e === "treme") q = 9; else if (e === "bote") q = 8; else if (Math.abs(this.vx) > .1) q = Math.floor(this.an * 2) & 3; else q = 0; this.ponto("diploc", q, { x: c.x, y: c.y - 3 }); }
}

// ------------------------------------------------------------------ Halszkaraptor: o raptor-pato. Nada feito pato, salta da água e estoca com o pescoço
class Halsz extends Bicho {
  constructor(x, y, o) { super(x, y, 9, 30, 1.6); o = o || {}; Object.assign(this, { raioR: 60, folga: 0, W: o.x1 ? [o.x0 * T, (o.x1 + 1) * T, y] : null, est: o.x1 ? "nada" : "ronda", dir: o.dir || -1 }); if (this.W) this.molha = 1; }
  grav() { if (this.molha) { this.vy = 0; this.y = this.W[2] + 9 + Math.sin(this.t * .06) * 1.5; this.x = lim(this.x + this.vx * .5, this.W[0] + 12, this.W[1] - 12); return; } super.grav(); if (this.W && this.y > this.W[2] + 10 && this.x > this.W[0] && this.x < this.W[1]) { this.molha = 1; this.chao = false; this.vx = 0; Som.fx("splash", .3); respinga(this.x, this.W[2], 8, 1.8); if (!(this.dorme > 0)) { espera_(this, "nada"); this.folga = J.t + 80; } } }
  passo() {
    if (this.base()) return; const j = J.jog, dx = j.x - this.x, a = Math.abs(dx), v = vel_(), e = this.est;
    if (e === "nada") { if (!this.molha) { espera_(this, "ronda"); return; } const ve = this.ve(210, 120); this.dir = ve && a > 30 ? Math.sign(dx) : this.dir; const lim_ = this.dir > 0 ? this.x > this.W[1] - 20 : this.x < this.W[0] + 20; if (lim_ && !ve) this.dir *= -1; this.vx = lim_ || a < 74 && ve ? 0 : this.dir * (ve ? 1.9 : .8); this.grav(); this.an += .06; if (this.t % 200 === 60 && ve) Som.fx("halsz", .5); if (J.t > this.folga && ve && a < 118 && this.t > 40 && !J.calmos) espera_(this, "mira"); return; }
    if (e === "mira") { this.vx = 0; this.dir = Math.sign(dx) || this.dir; this.grav(); if (this.t === 3) Som.fx("halsz"); if (this.t > 30 / v) { espera_(this, "pula"); this.molha = 0; const p = j.y < this.y - 40 ? 1 : 0; this.vy = p ? -6.6 : -5.4; this.y -= 6; this.vx = lim(dx / (p ? 42 : 34), -3.1, 3.1); this.chao = false; Som.fx("splash", .3); respinga(this.x, this.W ? this.W[2] : this.y, 9, 2.2); } return; }
    if (e === "pula") { this.grav(); if (this.molha) return; if (this.toca(11, 26) && j.ferir(8, this.x)) this.vx *= -.3; if (this.chao && this.t > 4) espera_(this, "volta"); return; }
    if (e === "arma") { this.vx = 0; this.encara(dx, 6); this.grav(); if (this.t > 20 / v) { espera_(this, "estoca"); Som.fx("lanca", .2); } return; }
    if (e === "estoca") { this.vx = this.t < 8 && !this.beira(this.dir, 6) ? this.dir * 2.6 : 0; this.grav(); if (this.t < 12 && Math.sign(dx) === this.dir && a < 40 + j.mw && j.y > this.y - 34 && j.y - j.alt < this.y - 4) j.ferir(8, this.x); if (this.t > 24) espera_(this, "volta"); return; }
    if (e === "volta") { this.vx = aprox(this.vx, 0, .3); this.grav(); if (this.t > 46 / v) { espera_(this, "ronda"); this.folga = J.t + 70; } return; }
    if (this.isca(150)) return; if (J.t > this.folga && this.chao && this.ve(170, 50)) { this.encara(dx, 6); if (a < 50) { espera_(this, "arma"); return; } this.vx = this.beira(this.dir, 6) || this.parede ? 0 : this.dir * 1.9 * v; if (!this.vx && a < 120) { espera_(this, "mira"); return; } this.grav(); this.an += Math.abs(this.vx) * .07; return; } this.ronda(.7);
  }
  desenhar(c) {
    const e = this.est; let q; if (this.dorme > 0) q = this.molha ? 5 : 10; else if (this.tonto > 0) q = 9; else if (this.molha) q = e === "mira" ? 6 : 5; else if (e === "arma" || e === "mira") q = 9; else if (e === "estoca") q = this.t < 14 ? 7 : 4; else if (!this.chao) q = 8; else if (e === "volta") q = 11; else if (Math.abs(this.vx) > .2) q = Math.floor(this.an * 2) & 3; else q = 4;
    if (this.molha) { sobreAgua(c, this.W[2] + 5, () => this.ponto("halsz", q, c)); if (!V.tinta) { const k = V.c, x = Math.round(this.x - c.x), y = Math.round(this.W[2] + 5 - c.y); k.fillStyle = "#c8e4e0"; for (const d of [-22, -12, 10, 20]) k.fillRect(x + d + Math.round(Math.sin(this.t * .08 + d) * 2), y, 7, 1); } } else this.ponto("halsz", q, { x: c.x, y: c.y - 1 });
  }
}

// ------------------------------------------------------------------ Nigersaurus: o aspirador de plantas. Acorde, e ele come a parede de mato
class NigerP {
  constructor(x, y, o) { Object.assign(this, { x, y, X: o.ate * T, est: "dorme", t: 0, an: 0, dir: 1, raio: 84, largo: true, sempre: true, longe: true }); if (J.jog && J.jog.x > this.X + 40) { this.est = "pronto"; this.x = this.X - 60; } }
  usar() { if (this.est !== "dorme") return false; this.est = "acorda"; this.t = 0; Som.fx("niger"); J.aviso(P("BOM DIA! QUINHENTOS DENTES E UMA FOME DANADA.", "GOOD MORNING! FIVE HUNDRED TEETH AND A HUGE APPETITE.")); return true; }
  passo() {
    this.t++; const j = J.jog, w = this.w = this.w || J.ents.find(e => e instanceof PlantaP && Math.abs(e.x - this.X) < 40), e = this.est; if (e === "dorme") { if (this.t % 90 === 40 && Math.abs(j.x - this.x) < 260) J.zzz(this.x + 100, this.y - 40); if (Math.abs(j.x - this.x) < 84 && Math.abs(j.y - this.y) < 40) { J.dicaUsar = { x: j.x, y: j.y - 8 }; if (!this.disse) { this.disse = 1; J.aviso(P("UM NIGERSAURUS DORMINDO. ELE ADORA PLANTA! ACORDE ELE.", "A SLEEPING NIGERSAURUS. IT LOVES PLANTS! WAKE IT UP.")); } } return; }
    if (e === "acorda") { if (this.t > 60) { this.est = "anda"; this.t = 0; } return; } const al = this.X - 126;
    if (e === "anda") { if (this.x < al) { this.x += 1.35; this.an += .05; if (this.t % 26 === 0) { Som.fx("passo", .1); J.trem(1.5); } } else { this.est = "come"; this.t = 0; } return; }
    if (e === "come") { if (this.t % 13 === 0) { Som.fx("palha", .2); jorra(this.x + 108, this.y - sorte(10, 60), 6, 2.2, MUSGO_P, { tam: 2, vida: 40 }); } if (w) w.k = Math.min(1, this.t / 170); if (this.t === 90) Som.fx("niger", .2); if (this.t > 170) { if (w) w.abre(); this.est = "pronto"; this.t = 0; Som.fx("niger"); J.aviso(P("COMEU TUDO! CAMINHO LIVRE.", "ATE THE WHOLE THING! THE WAY IS CLEAR.")); } }
  }
  desenhar(c) { const e = this.est, t = this.t, q = e === "dorme" ? 7 : e === "acorda" ? (t < 16 ? 7 : 6) : e === "anda" ? Math.floor(this.an * 2) & 3 : e === "come" ? 4 + (t >> 4 & 1) : t < 90 ? 6 : 0; if (Math.abs(this.x - c.x - V.W / 2) > V.W / 2 + 130) return; spr("niger", q, this.x - c.x, this.y - c.y + 3); }
}
class PlantaP { // parede de mato trançado, alta demais para subir
  constructor(x, y) { Object.assign(this, { x, y, k: 0, t: 0, largo: true, sempre: true }); }
  bota(v) { const m = J.mapa, a0 = Math.round(this.x / T) - 1, b0 = Math.round(this.y / T); for (let a = 0; a < 3; a++) for (let b = 1; b < 13; b++) { m.pôr(a0 + a, b0 - b, v); if (v) (m.oculto = m.oculto || []).push(m.i(a0 + a, b0 - b)); } }
  abre() { if (this.foi) return; this.foi = 1; this.bota(VAZIO); J.pontos += 4; J.novo(new Item(this.x, this.y - 40, 11, { cai: 1 })); }
  passo() { this.t++; const j = J.jog; if (!this.posta) { this.posta = 1; if (j.x > this.x + 40) this.foi = 1; else this.bota(CHEIO); } if (!this.foi && j.x < this.x && this.x - j.x < 40 && !(this.av > J.t)) { this.av = J.t + 420; J.aviso(P("MATO TRANÇADO, SEM PASSAGEM. SE ALGUÉM COMESSE ISSO...", "TANGLED PLANTS, NO WAY THROUGH. IF ONLY SOMEONE COULD EAT THIS...")); } }
  desenhar(c) { if (this.foi) return; const x = this.x - c.x, y = this.y - c.y + 4, tr = this.k > 0 ? (J.t >> 2 & 1) : 0; const k = V.c, alto = 184 * (1 - this.k); k.save(); k.beginPath(); k.rect(0, Math.round(y - alto - 6), V.W, Math.round(alto + 8)); k.clip(); spr("obj_pant3", 5, x + tr, y - 88, true); spr("obj_pant3", 5, x - tr, y); k.restore(); }
}

// ------------------------------------------------------------------ gente e bicho manso: Pterodaustro, sapo, tartaruga, libélula, vaga-lume
class PdausP { // bando filtrando água com a boca de vassoura. Voa junto quando a gente chega
  constructor(x, y, o) { Object.assign(this, { x, y, n: o.n || 5, q: o.q, t: x % 90 | 0, voo: 0, largo: true }); this.l = Array.from({ length: this.n }, (_, i) => ({ dx: (i - (this.n - 1) / 2) * 34 + (i * 37 % 13), u: i * 23 % 60, v: i % 3 === 1 })); }
  passo() { this.t++; const j = J.jog; if (!this.voo && Math.abs(j.x - this.x) < 110 && Math.abs(j.y - this.y) < 90) { this.voo = 1; Som.fx("asa"); Som.fx("ptera2", .3); respinga(this.x, this.y, 16, 2); if (this.q != null) J.novo(new Item(this.x + 20, this.y - 70, this.q, { cai: 1 })); } if (this.voo && ++this.voo > 260) this.morto = true; if (this.voo % 24 === 12) Som.fx("asa", .3); }
  desenhar(c) { for (const b of this.l) { const f = Math.max(0, this.voo - b.u * .4), x = this.x + b.dx + f * 2.1 - c.x, y = this.y - f * 1.25 - Math.sin(f * .05) * 6 - c.y + 3; const q = !f ? ((this.t + b.u * 3) % 120 < 80 ? 1 : 0) : f < 8 ? 2 : f < 16 ? 3 : 4 + ((f + b.u >> 2) & 3); spr("pdaus", q, x, y, f ? false : b.v); } }
}
class FaunaP { // k: sapo (pula quando a gente chega), tart, libe, ave
  constructor(x, y, o) { Object.assign(this, { x, y, x0: x, y0: y, k: o.k, t: Math.random() * 200 | 0, dir: Math.random() < .5 ? 1 : -1, p: 0, largo: true }); }
  passo() {
    this.t++; const j = J.jog, d = this.x - j.x, a = Math.abs(d); if (this.k === "libe") { if (this.t % 70 === 0 || a < 40) { this.ax = this.x0 + sorte(-50, 50); this.ay = this.y0 - sorte(0, 40); } if (this.ax != null) { const n = this.ax - this.x; if (Math.abs(n) > 16) this.dir = Math.sign(n); this.x += lim(n * .1, -2, 2); this.y += lim((this.ay - this.y) * .1, -1.6, 1.6); } return; }
    if (this.k === "ave") { if (!this.voa && a < 70) { this.voa = 1; this.dir = Math.sign(d) || 1; Som.fx("asa", .4); } if (this.voa) { this.x += this.dir * 2.2; this.y -= 1.5; if (++this.voa > 200) this.morto = true; } return; }
    if (this.k === "sapo") { if (this.p > 0) { this.p--; const s = 1 - this.p / 26; this.x = this.xa + (this.xb - this.xa) * s; this.y = this.y0 - Math.sin(s * 3.14) * 26; return; } if (this.t % 260 === 120 && a < 240) { this.papo = 40; Som.fx("sapo", .3); } if (this.papo > 0) this.papo--; if (a < 44 && Math.abs(j.y - this.y) < 50 || this.t % 400 === 399) { const s = a < 44 ? Math.sign(d) || 1 : Math.sign(this.x0 - this.x) || 1, n = this.x + s * 40; if (J.mapa.piso(n, this.y0 - 6, this.y0 + 6, true, true) != null && Math.abs(n - this.x0) < 130) { this.xa = this.x; this.xb = n; this.dir = s; this.p = 26; Som.fx("mola", .3); } } return; }
    if (this.t % 240 < 130) { this.x += this.dir * .16; if (Math.abs(this.x - this.x0) > 20) this.dir = Math.sign(this.x0 - this.x); }
  }
  desenhar(c) { const t = this.t, k = this.k, x = this.x - c.x, y = this.y - c.y + 2; spr("fauna_pantano", k === "sapo" ? (this.p > 0 ? 5 : this.papo > 0 ? 5 : 4) : k === "tart" ? 6 + (t % 240 < 130 ? t >> 4 & 1 : 0) : k === "libe" ? 8 + (t & 1) : this.voa ? 11 : 10, x, y, this.dir < 0); }
}
class VagaP { // vaga-lumes: pontinhos de luz que vão e voltam
  constructor(x, y, o) { Object.assign(this, { x, y, t: x % 300 | 0, largo: true, naFrente: true }); this.l = Array.from({ length: o.n || 7 }, (_, i) => [(i * 61 % 150) - 75, -(i * 43 % 84) - 8, i * 1.7]); }
  passo() { this.t++; }
  desenhar(c) { if (V.tinta) return; const k = V.c, t = this.t; for (const [a, b, u] of this.l) { const f = Math.sin(t * .045 + u * 2.1); if (f < -.2) continue; const x = Math.round(this.x + a + Math.sin(t * .013 + u) * 18 - c.x), y = Math.round(this.y + b + Math.cos(t * .017 + u * 1.3) * 9 - c.y); if (x < -9 || x > V.W + 9) continue; if (f > .4) halo(x, y, 7, "#c8ff5a"); k.fillStyle = f > .4 ? "#f4ffb0" : "#8cb834"; k.fillRect(x, y, 2, 2); } }
}
class VitP extends Quebra { // vitória-régia: aguenta a gente um pouquinho e vai afundando
  constructor(x, y, o) { super(x, y, o); this.pw = 27; this.d = 0; }
  passo() { this.dy = 0; const em = J.jog.plat === this; if (this.atravessa) { if (--this.t < -150) { this.atravessa = false; this.t = 0; } this.d = Math.min(20, this.d + .8); return; } if (this.d > 4 && !em) this.d = Math.max(0, this.d - .6); if (em) { this.t++; if (this.t === 1) { respinga(this.x, this.y0, 5, 1.2); Som.fx("nada", .4); } this.d = this.t > 40 ? 2 + (this.t - 40) * .14 : 2; if (this.t > 78) { this.atravessa = true; this.t = 0; Som.fx("splash"); respinga(this.x, this.y0, 14, 2.2); } } else if (this.t > 0) this.t = Math.max(0, this.t - 2); }
  desenhar(c) { if (this.atravessa && this.t < -20 && this.t > -110) return; const x = this.x - c.x, y = this.y0 - c.y + 10 + (this.atravessa && this.t <= -110 ? Math.max(0, 150 + this.t) * .4 : this.d); sobreAgua(c, this.y0 + 12, () => spr("obj_pant3", 2, x + (this.t > 40 && !this.atravessa ? J.t >> 1 & 1 : 0), y)); if (!V.tinta) { const k = V.c, Y = Math.round(this.y0 + 11 - c.y); k.fillStyle = "#9cc4b4"; for (const d of [-34, 28]) k.fillRect(Math.round(x + d + Math.sin(J.t * .05 + d) * 2), Y, 7, 1); } }
}
class TroncoB extends Elevador { // tronco boiando de um lado para o outro
  des(c) { const x = this.x - c.x, y = this.y - c.y + 22 + (J.jog.plat === this ? 2 : 0) + Math.sin(J.t * .04) * 1; sobreAgua(c, this.y + 16, () => spr("obj_pant3", 1, x, y)); if (!V.tinta) { const k = V.c, Y = Math.round(this.y + 15 - c.y); k.fillStyle = "#9cc4b4"; for (let i = -58; i < 58; i += 9) k.fillRect(Math.round(x + i + Math.sin(J.t * .06 + i) * 2), Y, 6, 1); } }
}

// ------------------------------------------------------------------ os mercenários: a caçadora de balaclava que cai das árvores e o batedor do drone
class Redeira extends Capan {
  constructor(x, y, o) { super(x, y, Object.assign({ k: 16 }, o)); if (o.galho) { this.cai_ = 1; this.y0 = y; this.y = y - 420; this.perto = o.perto || 104; this.sempre = this.largo = true; } }
  get fora() { return this.cai_ === 1 || super.fora; }
  adormecer(n) { Guarda.prototype.adormecer.call(this, n); }
  levar(...a) { return this.cai_ === 1 ? false : super.levar(...a); }
  passo() {
    const j = J.jog; if (this.cai_ === 1) { const d = Math.abs(j.x - this.x); if (d < this.perto + 60 && Math.abs(j.y - this.y0) < 80 && J.t % 5 === 0) J.fx(0, this.x + sorte(-20, 20), J.cam.y + 2, { cor: escolha(MUSGO_P), tam: 2, vx: sorte(-.4, .4), vy: 1, g: .02, vida: 90 }); if (d < this.perto && Math.abs(j.y - this.y0) < 80) { this.cai_ = 2; this.y = J.cam.y - 10; this.vy = 1; this.dir = Math.sign(j.x - this.x) || -1; Som.fx("palha"); Som.fx("gritom"); if (!Redeira.disse) { Redeira.disse = 1; J.aviso(P("ELAS CAEM DAS ÁRVORES! OLHE AS FOLHAS CAINDO.", "THEY DROP FROM THE TREES! WATCH FOR FALLING LEAVES.")); } } return; }
    if (this.cai_ === 2) { if (this.dorme > 0 || this.tonto > 0) this.cai_ = 3; else { if (this.pisca > 0) this.pisca--; this.vy = Math.min(6, this.vy + .3); this.y += this.vy; if (this.y < this.y0) return; this.y = this.y0; this.vy = 0; this.cai_ = 3; this.agacha = 22; this.viu = true; this.susto = 0; this.est = "ronda"; this.chao = true; Som.fx("pouso"); jorra(this.x, this.y - 6, 10, 2, MUSGO_P, { tam: 2, vida: 30 }); return; } }
    if (this.agacha > 0 && !(this.dorme > 0) && !(this.tonto > 0)) { this.agacha--; this.vx = 0; this.grav(); this.t = 0; return; } super.passo();
  }
  solta() { Som.fx("rede"); J.novo(new RedeT(this.x + this.dir * 24, this.y - 40, this.dir * 3.9, -1.2, false)); J.fx(9, this.x + this.dir * 24, this.y - 40, { vida: 7, esc: .5 }); }
  desenhar(c) { if (this.cai_ !== 1) super.desenhar(c); }
  corpo(c) { if (this.cai_ === 2) return this.ponto("capa16", 15, c); if (this.agacha > 0 && !(this.dorme > 0) && !(this.tonto > 0)) return this.ponto("capa16", 9, c); super.corpo(c); }
}
class Batedor extends Capan { // solta o drone e fica só no controle. Dormiu, o drone cai
  constructor(x, y, o) { super(x, y, Object.assign({ k: 17 }, o)); }
  adormecer(n) { if (this.dr) this.dr.pane(); Guarda.prototype.adormecer.call(this, n); }
  solta() { if (this.dr && !this.dr.morto && !this.dr.caindo) return; if (this.sem > J.t) return; this.dr = J.novo(new DroneP(this.x + this.dir * 10, this.y - 56, this)); Som.fx("turbina", .3); if (!Batedor.disse) { Batedor.disse = 1; J.aviso(P("UM DRONE COM BALÃO DE GÁS! DERRUBE O DRONE OU QUEM CONTROLA.", "A DRONE WITH GAS BALLOONS! TAKE DOWN THE DRONE OR ITS PILOT.")); } }
  perdeu() { this.sem = J.t + 420; this.est = "foge"; this.t = 0; this.dir = -(Math.sign(J.jog.x - this.x) || 1); Som.fx("guarda"); }
}
class DroneP {
  constructor(x, y, dono) { Object.assign(this, { x, y, dono, vx: 0, vy: -1, t: 0, est: "vem", mw: 14, alt: 26, vd: [1, 2, 3][J.dif], pisca: 0, dir: 1, voa: 1, inimigo: true, sempre: true, largo: true }); }
  get fora() { return !!this.caindo; }
  partes() { return this.caindo ? [] : [[this.x, this.y + 14, 16, 28]]; }
  levar(t, f) { if (this.caindo) return false; this.vd -= /choque|raio|bomba|missil/.test(t) ? 9 : f; this.pisca = 8; Som.fx("caixa", .2); jorra(this.x, this.y, 5, 1.8, FAISCA, { tam: 1, vida: 20 }); if (this.vd <= 0) { this.pane(); if (this.dono && !this.dono.fora) this.dono.perdeu(); J.pontos += 2; } return true; }
  pane() { this.caindo = 1; this.t = 0; this.vy = -1.4; Som.fx("estalo"); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, t = this.t; if (this.caindo) { this.vy += .22; this.y += this.vy; this.x += this.vx * .6; if (t % 4 === 0) J.fx(14, this.x, this.y - 8, { vida: 14, esc: .4 }); if (J.mapa.cheio(this.x, this.y + 8) || J.mapa.piso(this.x, this.y - 4, this.y + 12, true, true) != null || t > 160) { this.morto = true; J.novo(new BumCr(this.x, this.y + 10)); Som.fx("estrondo", .3); J.trem(4); } return; }
    if (!this.dono || this.dono.morto || Math.abs(this.x - this.dono.x) > 520) { this.pane(); return; } if (t % 34 === 0) Som.fx("turbina", .1); const al = j.x + Math.sin(t * .02) * 26, Y = Math.max(J.cam.y + 40, j.y - 104);
    if (this.est === "vem") { this.vx = aprox(this.vx, lim((al - this.x) * .04, -2.6, 2.6), .09); this.vy = aprox(this.vy, lim((Y - this.y) * .05, -1.8, 1.8), .1); if (Math.abs(this.vx) > .5) this.dir = Math.sign(this.vx); if (t > 100 / DIFI[J.dif].vel && Math.abs(j.x - this.x) < 30) { this.est = "mira"; this.t = 0; Som.fx("ping", .3); } }
    else { this.vx = aprox(this.vx, 0, .16); this.vy = aprox(this.vy, 0, .1); if (t === 28) { J.novo(new BalaoP(this.x, this.y + 24, this.vx)); Som.fx("bolha"); } if (t > 50) { this.est = "vem"; this.t = 0; } }
    this.x += this.vx; this.y += this.vy + Math.sin(J.t * .1) * .3;
  }
  desenhar(c) { const q = this.caindo ? 5 : this.pisca > 0 ? 4 : this.est === "mira" ? 3 : Math.abs(this.vx) > 1.2 ? 2 : this.t >> 1 & 1; spr("drone", q, this.x - c.x, this.y - c.y, this.dir < 0, this.pisca & 1 ? { tinta: "#ffffff" } : this.caindo ? { giro: this.t * .12 } : undefined); if (!this.caindo && !V.tinta && J.t & 16) halo(this.x - c.x + this.dir * 12, this.y - c.y, 6, "#ff3a20"); }
}
class BalaoP {
  constructor(x, y, vx) { Object.assign(this, { x, y, vx: vx * .3, vy: .4, t: 0, proj: true, sempre: true }); }
  passo() { this.t++; this.vy = Math.min(4, this.vy + .12); this.x += this.vx; this.y += this.vy; const p = J.mapa.piso(this.x, this.y - 5, this.y + 5, true, true); if (p == null && !acertou(this, 8, 12) && !(J.mapa.cheio(this.x, this.y)) && this.t < 200) return; this.morto = true; Som.fx("estoura"); J.novo(new NuvemG(this.x, p != null ? p : this.y + 8)); jorra(this.x, this.y, 8, 2, ["#7cff34", "#c8ff8c", "#3c9c14"], { tam: 2, vida: 24 }); }
  desenhar(c) { spr("drone", 6, this.x - c.x, this.y - c.y, false, { esc: 1.2 }); }
}

// ------------------------------------------------------------------ a névoa: passa na frente de tudo; o farol do trator abre um buraco nela
class NevoaP {
  constructor() { Object.assign(this, { x: 0, y: 0, k: null, proj: true, sempre: true }); }
  passo() { const m = J.mapa, x = J.jog.x / T; let a = m.nevoaF ? m.nevoaF(x) : .6; if (m.semNevoa) a = 0; this.k = this.k == null ? a : aprox(this.k, a, .006); }
  desenhar(c) {
    if (V.tinta || !this.k) return; const k = V.c, t = J.t, M = J.jog.monta, y0 = V.H; k.save(); if (M && M.trator && J.jog.est !== "morto") { const d = M.dir, x = M.x + d * 48 - c.x, y = M.y - 62 + M.boia * 12 - c.y; k.fillStyle = "rgba(255,240,170,.15)"; k.beginPath(); k.moveTo(x, y - 3); k.lineTo(x + d * 250, y - 44); k.lineTo(x + d * 250, y + 74); k.lineTo(x, y + 5); k.closePath(); k.fill(); halo(x, y, 9, "#fff4b0"); k.beginPath(); k.rect(0, 0, V.W, V.H); k.moveTo(x, y - 5); k.lineTo(x + d * 270, y - 60); k.lineTo(x + d * 270, y + 92); k.lineTo(x, y + 8); k.closePath(); k.clip("evenodd"); }
    k.fillStyle = J.mapa.corNevoa && c.x > J.mapa.corNevoa[0] * T ? J.mapa.corNevoa[1] : "#d4e0d4"; for (let i = 0; i < 9; i++) { const W = V.W + 340, X = (((i * 137 - c.x * (.7 + i * .06) + t * (.16 + i * .05)) % W) + W) % W - 170, Y = 96 + (i * 53 % 118) - (c.y * .3 % 20); k.globalAlpha = this.k * (.13 + (i % 3) * .035); k.beginPath(); k.ellipse(Math.round(X), Math.round(Y), 120 + i * 9, 13 + (i * 7 % 13), 0, 0, 6.29); k.fill(); k.beginPath(); k.ellipse(Math.round(X + 40), Math.round(Y - 5), 70, 10, 0, 0, 6.29); k.fill(); }
    for (let i = 0; i < 9; i++) { k.globalAlpha = this.k * .055 * (i + 1); k.fillRect(0, y0 - 72 + i * 8, V.W, 8); } k.restore();
  }
}

// ------------------------------------------------------------------ chefão: Tanystropheus. O corpo fica na névoa; só o pescoço de três metros vem buscar a gente
Object.assign(FERA, { tany: { nome: P("TANYSTROPHEUS", "TANYSTROPHEUS") } });
class ArvoreP { // cipreste da arena: o pescoço dá a volta e trava
  constructor(x, y) { Object.assign(this, { x, y, usada: 0, lado: 0, t: x % 60 | 0, largo: true, longe: true, arvore: true }); }
  passo() { this.t++; if (this.usada > 0) this.usada--; if (this.treme > 0) { this.treme--; if (this.t % 7 === 0) J.fx(0, this.x + sorte(-60, 60), this.y - sorte(90, 180), { cor: escolha(MUSGO_P), tam: 2, vx: sorte(-.4, .4), vy: .4, g: .03, vida: 80 }); } }
  desenhar(c) { const s = this.treme > 0 ? (J.t & 2 ? .012 : -.012) : Math.sin(this.t * .01) * .004; spr("obj_pant3", 0, this.x - c.x, this.y - c.y + 5, this.x % 32 > 15, { giro: s, alfa: 1 }); const T_ = J.chefe; if (!V.tinta && T_ && T_.est === "caca" && this.lado && !this.usada && J.t & 8) halo(this.x - c.x, this.y - c.y - 40, 22, "#ffe45a"); }
}
const CORTE_T = [[9, 38], [10, 39], [11, 39], [9, 38], [30, 59], [16, 45], [11, 40], [12, 41]]; // em cada quadro da cabeça, primeira e última linha do corte do pescoço
class Tany {
  constructor(x, y) { Object.assign(this, { x: x + 200, y: y - 30, y0: y, vx: 0, vy: 0, t: 0, dir: -1, lado: 1, est: "espera", chefe: true, sempre: true, largo: true, grande: true, inimigo: true, pisca: 0, dorme: 0, seq: 0, raiva: 0, mw: 44, alt: 36, nome: FERA.tany.nome, caiu: P("O PESCOÇO CAIU NO SONO! OLHE O TAMANHO DO DONO DELE.", "THE NECK FELL ASLEEP! LOOK AT THE SIZE OF ITS OWNER."), vidaMax: [64, 100, 110][J.dif] }); this.vd = this.vidaMax; }
  get fora() { return this.vd <= 0 || /espera|some/.test(this.est); } get furia() { return this.vd < this.vidaMax / 3 ? 2 : this.vd < this.vidaMax * 2 / 3 ? 1 : 0; } get fraco() { return /enrosca|tonta/.test(this.est); }
  vai(e) { this.est = e; this.t = 0; }
  acorda() { this.vai("entra"); this.lado = 1; this.x = J.cam.x + V.W + 120; this.y = this.y0 - 60; Som.fx("tanys"); }
  boca() { return this.x + this.dir * 42; }
  borda(d) { return J.cam.x + (this.lado > 0 ? V.W - d : d); } // d para dentro da tela, do lado de onde ele vem
  partes() { return this.fora ? [] : [[this.x, this.y + 18, 46, 38], [this.x - this.dir * 58, this.y + 14, 22, 28]]; }
  levar(t, f) {
    if (/espera|entra|some/.test(this.est) || this.vd <= 0) return false; if (/flash|rede/.test(t)) { if (this.cego > J.t) return true; this.cego = J.t + 540; this.pisca = 8; this.vai("tonta"); return true; }
    this.vd -= Math.min(f, 3) * (this.fraco ? 1.5 : .7); this.pisca = 7; if (t !== "dardo") Som.fx("acerto"); if (this.vd <= 0) { this.vd = 0; this.vai("dorme"); this.dorme = 1e9; J.solto = true; J.dormiram++; Som.fx("tanyv"); J.cena = false; J.foco = null; J.mapa.semNevoa = 1; for (const a of J.ents) if (a.arvore) a.lado = 0; J.chefeCaiu(); } return true;
  }
  morde(d, r, alto) { const j = J.jog, X = this.boca(), h = j.monta ? 40 : j.mw; return Math.abs(j.x - X) < (r || 26) + h && j.y > this.y - 13 && j.y - j.alt < this.y + 14 && j.ferir(Math.round(d * [.75, .85, 1][J.dif]), this.x, true); }
  passo() {
    this.t++; if (this.pisca > 0) this.pisca--; const j = J.jog, t = this.t, e = this.est, F = this.furia, v = DIFI[J.dif].vel * (1 + F * .08), A = J.trava, y0 = this.y0;
    if (e === "espera") return; if (e === "dorme") { this.y = Math.min(y0 - 14, this.y + 1.4 + t * .04); if (t === 30) { J.trem(6); respinga(this.x, y0, 14, 2.4); Som.fx("splash"); } if (t % 60 === 40 && t < 400) J.zzz(this.x + this.dir * 30, this.y - 24); return; } if (!A) return; muniCai(this);
    if (F > this.raiva && !/enrosca|tonta|entra|bote|martelo|rasante/.test(e)) { this.raiva = F; this.vai("urro"); Som.fx("tanyv"); J.trem(9); Ctl.vibra(140); return; }
    if (e === "entra") { // primeiro os olhos, depois a cabeça, e o pescoço que não acaba nunca
      J.cena = true; J.foco = { x: (A[0] + A[1]) / 2 - 40, y: y0 - 70 }; const X = J.cam.x + V.W; if (t < 90) { this.x = X - 10; this.y = y0 - 84; return; } if (t === 90) Som.fx("tanys"); if (t < 200) { this.x += ((X - 250) - this.x) * .03; this.y = y0 - 84 + Math.sin(t * .05) * 10; return; } if (t === 204) { Som.fx("tanyv"); J.trem(11); Ctl.vibra(200); J.aviso(P("TANYSTROPHEUS! O PESCOÇO É MAIOR QUE O CORPO INTEIRO.", "TANYSTROPHEUS! ITS NECK IS LONGER THAN THE REST OF ITS BODY.")); } if (t > 270) { J.cena = false; J.foco = null; this.vai("recua"); } return;
    }
    if (e === "urro") { this.y += ((y0 - 80) - this.y) * .08; if (t > 54) { if (F === 1) { J.novo(new Item((A[0] + A[1]) / 2, J.cam.y + 10, 7, { cai: 1 })); J.novo(new Item((A[0] + A[1]) / 2 + 40, J.cam.y + 6, 19, { cai: 1 })); } else { J.novo(new Item((A[0] + A[1]) / 2 - 30, J.cam.y + 10, 1, { cai: 1 })); J.novo(new Item((A[0] + A[1]) / 2 + 30, J.cam.y + 6, 7, { cai: 1 })); } this.vai("recua"); } return; }
    if (e === "recua") { const X = this.borda(-90), d = X - this.x; this.dir = -this.lado; this.x += lim(d, -5.4, 5.4); this.y += ((y0 - 74) - this.y) * .05; if (Math.abs(d) < 8) this.vai("some"); return; }
    if (e === "some") { this.x = this.borda(-90); if (t === 1) for (const a of J.ents) if (a.arvore) a.lado = 0; if (t > [46, 34, 26][J.dif] - F * 6) { this.seq++; const n = [["bote", "caca"], ["caca", "martelo", "bote"], ["rasante", "caca", "martelo", "bote"]][F]; this.gol = n[this.seq % n.length]; const m = (A[0] + A[1]) / 2; this.lado = this.gol === "caca" ? (j.x < m ? 1 : -1) : -this.lado; this.dir = -this.lado; this.alto = this.gol === "bote" && (this.seq >> 1) & 1; this.vai("espia"); this.x = this.borda(-60); } return; }
    if (e === "espia") { // só a sombra e o olho na beirada: mostra o lado e a altura
      this.x += (this.borda(26) - this.x) * .12; this.y = y0 + (this.gol === "martelo" ? -96 : this.alto ? -46 : -18) + Math.sin(t * .12) * 1.5; if (t === 8) Som.fx("tanys"); if (t > [76, 64, 50][J.dif] / (1 + F * .08)) { this.vai(this.gol); this.pego = 0; if (this.gol === "bote") { this.al = lim(j.x - this.lado * 14, A[0] + 20, A[1] - 20) + this.lado * 42; Som.fx("tanyv", .3); } if (this.gol === "caca" && !this.disseC) { this.disseC = 1; J.aviso(P("ELE VAI SEGUIR VOCÊ! PULE A CABEÇA PERTO DA ÁRVORE E DÊ A VOLTA.", "IT WILL FOLLOW YOU! JUMP OVER THE HEAD NEAR A TREE AND DOUBLE BACK.")); } if (this.gol === "rasante" && !this.disseR) { this.disseR = 1; J.aviso(P("RASANTE! PULE.", "SWEEP! JUMP.")); } } return;
    }
    if (e === "bote") { const s = -this.lado; this.x += s * 8.4 * v; if (t % 3 === 0 && !this.alto) respinga(this.x, y0, 2, 1.2); if (!this.pego && this.morde(12)) this.pego = 1; if ((this.x - this.al) * s >= 0 || t > 60) { Som.fx("morde"); J.trem(4); this.vai("fica"); } return; }
    if (e === "fica") { this.x += this.lado * .25; if (t > [72, 62, 48][J.dif]) this.vai("recua"); return; }
    if (e === "caca") {
      const dx = j.x - this.x, s = Math.sign(dx) || this.dir; this.y += ((y0 - 18) - this.y) * .1; if (this.bo > 0) { // abocanha: abre a boca, espera e fecha
        this.bo--; if (this.bo === 12) { Som.fx("morde"); this.x += this.dir * 20; this.morde(10, 24); } if (this.bo === 0) this.fo = J.t + 40; } else { if (s !== this.dir && Math.abs(dx) > 26) this.dir = s; if (Math.abs(dx) > 34) this.x += s * Math.min(Math.abs(dx), (t < 40 ? 3 : 1.62) * v); if (Math.abs(j.x - this.boca()) < 40 && s === this.dir && j.y > y0 - 40 && !(this.fo > J.t)) { this.bo = Math.round(34 / v); Som.fx("tanys", .3); } }
      for (const a of J.ents) if (a.arvore && !a.usada) { const q = Math.sign(this.x - a.x); if (!a.lado) { if (q === -this.lado) a.lado = 1; } else if (q === this.lado && this.dir === this.lado) return this.enrola(a); }
      if (t > [420, 380, 340][J.dif]) this.vai("recua"); return;
    }
    if (e === "enrosca") { const a = this.arv; this.x = a.x + this.lado * (74 + (t % 26 < 8 ? 5 : 0)); this.y += ((y0 - 52) - this.y) * .1; this.dir = this.lado; if (t % 26 === 0) { Som.fx("rangeg", .4); J.trem(2); a.treme = 10; } if (t > [250, 205, 170][J.dif]) { a.usada = 480; a.lado = 0; this.arv = null; this.dir = -this.lado; this.vai("recua"); } return; }
    if (e === "tonta") { this.y += ((y0 - 24) - this.y) * .06; if (t > [130, 105, 90][J.dif]) this.vai("recua"); return; }
    if (e === "martelo") { // sobe, segue a gente pela sombra e despenca
      const K = Math.round(62 / v); if (t < K) { if (t < K - 14) this.x += lim((j.x + j.vx * 6 - this.dir * 30 - this.x) * .12, -4.4, 4.4); this.y += ((J.cam.y + 34) - this.y) * .14; if (t === K - 12) Som.fx("tanys"); return; }
      if (!this.bateu) { this.y += 9.5; if (this.y >= y0 - 16) { this.y = y0 - 16; this.bateu = t; J.trem(9); Ctl.vibra(100); Som.fx("estrondo"); respinga(this.x + this.dir * 20, y0, 18, 3); if (Math.abs(j.x - this.x - this.dir * 16) < 44 + j.mw && j.y > y0 - 34) j.ferir([10, 11, 13][J.dif], this.x, true); if (F > 1) for (const d of [-1, 1]) J.novo(new OndaN(this.x + d * 50, y0, d, 2.4 * v)); } return; }
      if (t > this.bateu + 34) { this.mar = (this.mar || 0) + 1; this.bateu = 0; if (this.mar > F) { this.mar = 0; this.vai("tonta"); } else this.t = 1; } return;
    }
    if (e === "rasante") { const s = -this.lado; this.y = y0 - 17; this.x += s * 5 * v; if (t % 4 === 0) respinga(this.x + s * 40, y0, 2, 1.4); if (!this.pego && this.morde(11)) this.pego = 1; if (s > 0 ? this.x > J.cam.x + V.W + 40 : this.x < J.cam.x - 40) { this.x = this.borda(-90); this.vai("some"); } }
  }
  enrola(a) { this.arv = a; this.bo = 0; this.vai("enrosca"); a.treme = 40; Som.fx("tanyv"); Som.fx("rangeg"); J.trem(9); Ctl.vibra(140); if (!this.disse) { this.disse = 1; J.aviso(P("O PESCOÇO ENROSCOU NA ÁRVORE! ATIRE AGORA!", "THE NECK IS TANGLED ON THE TREE! SHOOT NOW!")); } }
  pescoco(c, pts, corpo, cab, s0, vira) { // fatias do pescoço listrado ao longo da curva. corpo e cab = grossura em cada ponta; s0 = distância até a cabeça; vira = barriga do outro lado (quando a curva anda para a esquerda)
    const A = window.ARTE.spr.tanyp, im = V.tinta ? tinta("tanyp", V.tinta) : IMT("tanyp"); if (!A || !im) return; const [sx, sy, sw, sh] = A[0], k = V.c, P_ = []; for (let i = 0; i < pts.length - 3; i += 3) { const [a, b, d, f] = pts.slice(i, i + 4), L = Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(d[0] - b[0], d[1] - b[1]) + Math.hypot(f[0] - d[0], f[1] - d[1]), n = Math.max(2, Math.ceil(L / 2)); for (let q = 0; q < n; q++) { const u = q / n, r = 1 - u; P_.push([r * r * r * a[0] + 3 * r * r * u * b[0] + 3 * r * u * u * d[0] + u * u * u * f[0], r * r * r * a[1] + 3 * r * r * u * b[1] + 3 * r * u * u * d[1] + u * u * u * f[1]]); } } P_.push(pts[pts.length - 1]);
    const N = P_.length, S = [0]; for (let i = N - 2; i >= 0; i--) S.push(S[S.length - 1] + Math.hypot(P_[i + 1][0] - P_[i][0], P_[i + 1][1] - P_[i][1])); const tot = S[N - 1] || 1; // distância de cada ponto até a ponta da cabeça
    for (let i = 0; i < N - 1; i++) { const [x, y] = P_[i], [X, Y] = P_[i + 1], d = Math.hypot(X - x, Y - y); if (d < .01 || x < -30 || x > V.W + 30) continue; let s = (s0 || 0) + S[N - 1 - i]; while (s > sw - 6) s -= 240; const g = Math.ceil(d) + 1, h = cab + (corpo - cab) * S[N - 1 - i] / tot; k.save(); k.translate(x, y); k.rotate(Math.atan2(Y - y, X - x)); if (vira) k.scale(1, -1); k.drawImage(im, sx + sw - Math.floor(s) - 1, sy, g, sh, 0, -h / 2, g, h); k.restore(); }
  }
  encaixe(q, x, y, d, giro) { // onde o corte do pescoço desenhado na cabeça cai na tela, e para que lado ele aponta. O corte fica sempre no mesmo lugar, qualquer que seja o quadro
    const f = window.ARTE.spr.tanyc[q], [topo, base] = CORTE_T[q], cy = (topo + base + 1) / 2 - f[5], X = x + d * (f[4] - 45), Y = y - (cy - 4), g = giro || 0, a = Math.cos(g), b = Math.sin(g), lx = -d * f[4], ly = cy + f[3] / 2, vai = [d * a, d * b], jx = X + lx * a - ly * b, jy = Y - f[3] / 2 + lx * b + ly * a;
    return { X, Y, em: (r, w) => [jx + vai[0] * r - vai[1] * d * (w || 0), jy + vai[1] * r + vai[0] * d * (w || 0)] };
  }
  desenhar(c) {
    const e = this.est; if (/espera|some/.test(e)) return; const d = this.dir, x = this.x - c.x, y = this.y - c.y, t = this.t, y0 = this.y0 - c.y, k = V.c, B = (this.lado > 0 ? V.W + 70 : -70);
    if (this.vd <= 0) { const a = lim((t - 90) / 70, 0, 1); if (a > 0) { const m = this.meio = this.meio || J.cam.x + V.W / 2; spr("tany", 1, m - c.x, y0 - 2, false, { alfa: a }); } if (a >= 1) return; const q = t < 40 ? 5 : 6, E = this.encaixe(q, x, y, d); k.save(); k.globalAlpha = 1 - a; this.pescoco(c, [[B, y0 - 30], [B - this.lado * 90, y0 - 24], E.em(-90), E.em(-20), E.em(-14), E.em(-4), E.em(4)], 38, 30, 0, d < 0); spr("tanyc", q, E.X, E.Y, d < 0, { alfa: 1 - a }); k.restore(); return; }
    if (e === "martelo" && !this.bateu && !V.tinta) { const X = Math.round(x + d * 20), r = 16 + (t >> 2 & 3); k.fillStyle = "rgba(8,10,20,.55)"; k.fillRect(X - r - 10, Math.round(y0) - 3, r * 2 + 20, 4); k.fillStyle = "#ff5a34"; if (t & 4) { k.fillRect(X - r - 14, Math.round(y0) - 4, 6, 3); k.fillRect(X + r + 8, Math.round(y0) - 4, 6, 3); } }
    if (e === "espia" || e === "entra" && t < 90) { spr("tanyc", 7, x, y, d < 0, { alfa: .9 }); if (!V.tinta) { if (J.t & 8) halo(x + d * 6, y - 8, 11, "#ffd834"); if (t & 8 && e === "espia") txt("!", lim(x - this.lado * 40, 20, V.W - 20), y - 34, "verm", 2, "c"); } return; }
    let q = 0; if (e === "bote") q = 2; else if (e === "fica") q = t < 20 ? 3 : 1; else if (e === "caca") q = this.bo > 12 ? 2 : this.bo > 0 ? 3 : t % 50 < 12 ? 1 : 0; else if (e === "enrosca" || e === "tonta") q = this.pisca ? 4 : 5; else if (e === "martelo") q = this.bateu ? 3 : t > 40 ? 2 : 1; else if (e === "rasante" || e === "urro" || e === "entra") q = e === "entra" && t < 200 ? 0 : 2; else if (e === "recua") q = 1; if (this.pisca > 0 && q !== 5) q = 4;
    const giro = e === "martelo" ? d * (this.bateu ? .3 : .7) : 0, E = this.encaixe(q, x + (e === "enrosca" && J.t & 2 ? 1 : 0), y, d, giro), ponta = [E.em(-20), E.em(-14), E.em(-4), E.em(4)]; // a ponta entra reta na cabeça, no ângulo dela
    if (e === "enrosca") { // dá duas voltas de verdade: o que passa por trás é desenhado antes do tronco, e o tronco vai por cima
      const a = this.arv, X = a.x - c.x, L = this.lado, R = 19 * L, Q = (x, h) => [X + x, y0 - h]; this.pescoco(c, [[B, y0 - 106], [B - L * 60, y0 - 124], Q(R * 3, 112), Q(-R, 100)], 38, 33, 190, L > 0); this.pescoco(c, [Q(R, 80), Q(R * 1.5, 76), Q(-R * 1.5, 66), Q(-R, 60)], 32, 31, 84, L > 0); if (!V.tinta) a.desenhar(c);
      this.pescoco(c, [Q(-R * 1.1, 97), Q(-R * 1.5, 91), Q(R * .6, 88), Q(R * 1.15, 78)], 33, 32, 140, L < 0); this.pescoco(c, [Q(-R * 1.1, 62), Q(-R * 1.7, 50), E.em(-42), ...ponta], 31, 30, 0, d < 0);
    }
    else { const alto = e === "martelo" ? -150 : -104, volta = d === this.lado; this.pescoco(c, [...(volta ? [[B, y0 - 96], [B - this.lado * 120, y0 + alto - 20], E.em(-120)] : [[B, y0 - 90], [B - this.lado * 110, y0 + alto], E.em(-96)]), ...ponta], 38, 30, 0, d < 0); }
    spr("tanyc", q, E.X, E.Y, d < 0, this.pisca & 1 ? { tinta: "#ffffff", giro } : giro ? { giro } : undefined); if (V.tinta) return; if (this.fraco) for (const a of [0, 2.1, 4.2]) spr("fx", 5, x + d * 10 + Math.cos(J.t * .08 + a) * 30, y - 34 + Math.sin(J.t * .08 + a) * 7, false, { esc: .7 }); if (this.furia > 1 && J.t & 16) halo(x + d * 6, y - 8, 9, "#ff5a34");
  }
}

const jaFoiP = (e, f) => jaPassou(e, f) || new Nada_();
Object.assign(CRIAR, {
  tratorp: e => { const j = J.jog, x1 = e.x1 * T, p = j && j.x > e.X + 60 ? Math.min(j.x + 40, x1) : e.X; const m = J.mapa, y = m.piso ? m.piso(p, e.Y - 160, e.Y + 200, true, true) : null, t = new TratorP(p, y != null ? y : e.Y, e); if (p >= x1 - 4) { t.x = x1; t.est = "atola"; } return t; },
  lamap: e => new LamaP(e.X, e.Y, e), pilhap: e => new PilhaP(e.X, e.Y, e), jipep: e => new JipeP(e.X, e.Y, e), diploc: e => new Diploc(e.X, e.Y, e), halsz: e => new Halsz(e.X, e.Y, e), nigerp: e => new NigerP(e.X, e.Y, e), plantap: e => new PlantaP(e.X, e.Y, e), pdausp: e => jaFoiP(e, () => new PdausP(e.X, e.Y, e)), faunap: e => new FaunaP(e.X, e.Y, e), vagap: e => new VagaP(e.X, e.Y, e), vitp: e => new VitP(e.X, e.Y, e), troncob: e => new TroncoB(e.X, e.Y, e), redeira: e => new Redeira(e.X, e.Y, e), batedor: e => new Batedor(e.X, e.Y, e), nevoap: () => new NevoaP(), arvorep: e => new ArvoreP(e.X, e.Y), vidap: e => { if (J.vidaTany) return new Nada_(); const i = new Item(e.X, e.Y, 16), p = i.passo; i.passo = function () { p.call(this); if (this.morto) J.vidaTany = 1; }; return i; }
});

// ------------------------------------------------------------------ os fundos: Brachytrachelopan bebendo e Limusaurus na lama, meio apagados na névoa
const PASTO_P = [[260, 0, .5, 0], [330, 2, .7, 1], [372, 3, .6, 0], [700, 1, .42, 1], [840, 0, .56, 0], [1130, 2, .7, 0], [1180, 3, .7, 1], [1420, 0, .5, 1]];
const pastoP = (C, cam, t, sobe) => { const era = V.tom, y0 = Math.round(150 + sobe * .07); V.tom = "#b4c4b4"; for (const [x, q, e, vi] of PASTO_P) { const X = Math.round(x - cam.x * .2); if (X < -90 || X > V.W + 90) continue; const bebe = (t + x) % 420 < 210 ? 0 : 1; spr("fauna_pantano", q < 2 ? (q + bebe) % 2 : 2 + (q + bebe) % 2, X, y0 + (q > 1 ? 8 : 0), !!vi, { esc: e, alfa: .8 }); } V.tom = era; };
PECAS.pant3 = ["meio2_pant3", [[3, 10, 106, 125]], [[119, 33, 44, 102]], [[175, 7, 122, 43], [175, 50, 106, 85]], [[282, 50, 101, 85]], [[391, 91, 76, 44]], [[490, 0, 49, 135]]];
Object.assign(CENARIOS, {
  pant3: { chao: 42, l: [["pano", "pano_pant3", { y: -28, vy: .07 }], ["faz", pastoP], ["nevoa", "rgba(206,220,206,.16)"], ["solta", "pant3", { v: .44, base: 168, vy: .5, vao: [50, 170] }]] },
  brejo: { chao: 42, l: [["pano", "pano_brejo", { y: -28, vy: .07 }], ["solta", "pant3", { v: .44, base: 168, vy: .5, vao: [70, 200] }]] }
});

Object.assign(CONSTRUIR, {
  brejo() { if (!J.ponto) J.vidaTany = 0;
    TratorP.disse = Diploc.disse = Redeira.disse = Batedor.disse = LamaP.av = 0; const W = 552, H = 56, A = 42, D = 33, E = 41, LUTA = [462, 514], m = new Mapa(W, H, "pant3"); m.ini = [4, A]; m.fim = [540, E]; m.cor = ["#1c2410", "#54582c", "#b4b478"]; m.cacos = LASCA; m.quebra = "pant3"; m.suave = 1; m.malha = 0; m.fundoY = 40; m.soMonta = [68, 254];
    m.trechos = [{ x0: 0, x1: 262, terra: "pant3", cen: "pant3" }, { x0: 262, x1: W, terra: "pant3", cen: "brejo", mescla: 140 }]; m.corNevoa = [262, "#8ca8b8"];
    m.nevoaF = x => x < 30 ? .5 : x < 176 ? .95 : x < 218 ? .4 : x < 258 ? .95 : x < 440 ? .5 : .85;
    m.metas = [[22, 43], [44, A], [56, A], [80, 43], [100, 41], [118, A], [136, 43], [152, A], [176, A], [200, A], [222, A], [234, 43], [250, A], [264, A], [276, A], [288, 43], [302, A], [330, A], [346, A], [362, 36], [372, D], [396, D], [404, A], [414, A], [432, 43], [446, A], [456, E], [540, E, "arena"]];
    // 1. a trilha na névoa e a poça
    m.terreno([[0, A], [18, A], [20, 43], [28, 43], [30, A], [66, A], [68, 43], [70, 43]]).vau(19, 29, A, 1);
    // 2. a lama funda, só de trator: a superfície é um piso fino que afunda quem vai a pé
    const lama = (x0, x1) => { m.agua(x0, x1, 43).plat(x0, 43, x1 - x0 + 1, "nada"); m.aguas[m.aguas.length - 1].lama = 1; m.ent("lamap", x0, 43, { x0, x1 }); };
    lama(70, 87); m.terreno([[88, 43], [90, 43], [92, A], [97, A], [99, 41], [102, 41], [104, A], [124, A], [126, 43], [128, 43]]); lama(128, 145); m.terreno([[146, 43], [148, 43], [150, A], [166, A], [170, 40], [176, 40], [180, A], [222, A], [224, 43], [226, 43]]); lama(226, 241); m.terreno([[242, 43], [244, 43], [246, A], [277, A]]);
    // 3. o brejo à noite, a pé: vitórias-régias, o Nigersaurus e as passarelas
    m.agua(277, 300, 44).terreno([[301, A], [306, A], [308, 43], [318, 43], [320, A], [353, A]]).vau(307, 319, A, 1).agua(353, 397, 45); m.cipo(385, 391, 27);
    m.terreno([[398, A], [420, A]]).agua(420, 442, 44).terreno([[443, A], [450, A], [452, E], [W, E]]);

    const o = (n, x, y, q) => m.obj(n, x, y, q), de = f => (n, x, y, q) => m.obj(n, x, y, Object.assign({ f }, q)), b3 = de("pant3b"), nada = (x, y, n) => m.plat(Math.round(x - n / 2), y, n, "nada"), e = (t, x, y, q) => m.ent(t, x, y, q), it = l => { for (const [x, y, q] of l) e("item", x, y, { q }); }, galho = (x, y, w) => m.plat(x, y, w || 7, "pant3"), passa = (x, y, w) => m.plat(x, y, w || 7, "pant3b"), aviso = (x, y, raio, a, b) => e("aviso", x, y, { raio, txt: P(a, b) }), topo = (f, n, x, y, w, q) => { const h = altN("obj_" + f, n) / T, k = Math.max(1, Math.floor(h - .15)); m.obj(n, x, y + (h - k) + .1 + ((q && q.dy) || 0), Object.assign({ f }, q)); if (w) nada(x, y - k, w); return y - k; }, fauna = (k, l) => { for (const [x, y] of l) e("faunap", x, y, { k }); };
    e("nevoap", 1, A);

    // 1. trilha
    aviso(5, A, 60, "NÃO DÁ PARA VER UM PALMO NA FRENTE. E TEM COISA GRANDE BEBENDO ÁGUA ALI NO FUNDO.", "WE CAN BARELY SEE OUR HANDS. AND SOMETHING BIG IS DRINKING OUT THERE."); o(0, 11, A + .2); b3(3, 7, A); o(4, 17, A + .1); o(4, 31, A + .1); fauna("sapo", [[15, A], [33, A]]); fauna("tart", [[25, 43]]); fauna("libe", [[23, 39], [27, 38]]); it([[14, A, 0], [24, 43, 11]]);
    e("compyr", 27, 43, {}); e("compyr", 34, A, {}); e("compyr", 36, A, {}); it([[33, A, 0]]); const am = topo("pant3b", 0, 43, A, 8, { dy: -.25 }); it([[41, am, 11], [44, am, 16]]); aviso(38, A, 30, "UMA AMBULÂNCIA DE SEIS RODAS, ATOLADA. DEVE TER KIT AÍ DENTRO!", "A SIX-WHEELED AMBULANCE, STUCK IN THE MUD. THERE MUST BE A MEDKIT INSIDE!"); it([[37.6, A, 7]]);
    e("redeira", 52, A, { galho: 1 }); o(0, 50, A + .2, { vira: 1 }); it([[54, A, 0]]); e("posto", 56, A); aviso(58, A, 34, "UM TRATOR DE ESTEIRA! ESTÁ COM A CHAVE E O TANQUE CHEIO.", "A CRAWLER TRACTOR! KEYS IN IT AND A FULL TANK."); e("tratorp", 62, A, { x0: 58, x1: 256 }); b3(4, 66, A);

    // 2. de trator
    e("diploc", 80, 43, {}); e("diploc", 94, A, {}); o(1, 100.5, 41.4); it([[91, A, 0], [100, 39, 17], [106, A, 0]]); fauna("ave", [[90, 43], [120, A]]); o(4, 106, A + .1); o(0, 110, A + .2); e("posto", 108, A);
    e("compyr", 114, A, {}); e("compyr", 116, A, {}); e("compyr", 119, A, {}); b3(1, 121, A + .2); e("batedor", 122.6, A, { dir: -1 }); it([[112, A, 0], [124, A, 2]]); e("diploc", 133, 43, {}); e("diploc", 139, 43, {}); e("diploc", 143, 43, {}); fauna("libe", [[136, 39], [142, 38]]);
    e("pilhap", 160, A, { premio: [7, 0] }); it([[149, A, 0]]); e("posto", 152, A); fauna("sapo", [[150, A]]); o(1, 173, 40.4); e("diploc", 168, 41, { dir: -1 }); it([[173, 38, 11], [178, 41, 1]]); o(0, 183, A + .2, { vira: 1 });
    e("posto", 183, A); it([[185, A, 0]]); aviso(181, A, 26, "ESCUTA ESSE MOTOR... TEM ALGUÉM VINDO, E NÃO É AMIGO.", "HEAR THAT ENGINE... SOMEONE IS COMING, AND IT IS NOT A FRIEND."); e("jipep", 200, A, { x0: 186, x1: 219 }); o(4, 189, A + .1); b3(3, 187, A);
    e("posto", 222, A); it([[220.6, A, 0]]); e("diploc", 231, 43, {}); e("diploc", 236, 43, {}); it([[234, 41, 17]]); e("pilhap", 253, A, { premio: [1, 0] }); fauna("tart", [[245, 43]]); e("batedor", 249, A, { dir: -1 });

    // 3. o brejo, a pé
    o(7, 262, A); o(7, 270, A, { vira: 1 }); e("vagap", 264, A, { n: 8 }); aviso(262, A, 34, "ANOITECEU DE REPENTE? NESSA ILHA O TEMPO É TODO TORTO.", "NIGHT ALREADY? TIME RUNS CROOKED ON THIS ISLAND."); e("posto", 260.6, A); it([[265, A, 0]]); e("redeira", 270, A, { galho: 1 }); it([[273, A, 17]]); o(0, 274, A + .2);
    for (const x of [279.6, 284.4, 289.2, 294, 298.4]) e("vitp", x, 43, {}); aviso(275, A, 24, "VITÓRIAS-RÉGIAS! PASSE LIGEIRO, QUE ELAS AFUNDAM.", "GIANT LILY PADS! MOVE FAST, THEY SINK."); galho(285, 38, 6); it([[288, 38, 11], [284.4, 41, 0], [294, 41, 17]]); o(6, 292, 27, { topo: 1 }); e("halsz", 287, 44, { x0: 277, x1: 300 }); e("vagap", 290, 42, { n: 9 });
    e("posto", 302.6, A); e("pdausp", 313, 43, { n: 5, q: 0 }); fauna("sapo", [[305, A]]); o(4, 306, A + .1); o(4, 320, A + .1); e("halsz", 324, A, { dir: -1 }); it([[322, A, 0], [326, A, 20]]); o(7, 328, A); e("nigerp", 331, A, { ate: 350 }); e("plantap", 350, A, {}); e("compyr", 338, A, {}); e("compyr", 341, A, {}); galho(333, 37, 6); galho(339, 34, 5); it([[335, 37, 17], [341, 34, 18]]); e("vagap", 336, A, { n: 7 });
    galho(354, 39, 5); galho(360, 36, 5); e("posto", 352.4, A); passa(366, D, 7); passa(373, D, 7); passa(380, D, 5); passa(393, D, 7); m.escalar(400, D + 1, A - 1, 2); it([[356, 39, 0], [362, 36, 0], [369, D, 11], [396, D, 17]]); e("batedor", 377, D, { dir: -1, fixo: 1 }); for (const x of [368, 377, 396]) m.obj(3, x, D + .1, { f: "pant3b" }); aviso(381, D, 22, "A PONTE CAIU AQUI. VÁ PELO CIPÓ!", "THE BRIDGE IS OUT. TAKE THE VINE!"); e("halsz", 370, 45, { x0: 353, x1: 397 }); e("vagap", 388, 41, { n: 10 }); o(6, 388, 26, { topo: 1 });
    e("posto", 403, A); b3(6, 408, A); b3(7, 412.4, A); nada(412.4, A - 2, 3); it([[412.4, A - 2, 9], [405, A, 0], [410, A, 19]]); e("redeira", 411, A, { galho: 1 }); e("redeira", 417, A, { galho: 1, perto: 80 }); b3(3, 415, A); aviso(405, A, 26, "ACAMPAMENTO DELAS. O CAFÉ AINDA ESTÁ QUENTE.", "THEIR CAMP. THE COFFEE IS STILL HOT.");
    e("vitp", 422.8, 43, {}); e("troncob", 428, 43, { dx: 5, w: 6, per: 260 }); e("vitp", 440, 43, {}); galho(429, 38, 5); it([[431, 38, 16], [440, 41, 0]]); e("halsz", 432, 44, { x0: 420, x1: 442 }); e("halsz", 426, 44, { x0: 420, x1: 442 }); fauna("ave", [[431, 38]]);
    e("posto", 445, A); it([[447, A, 7], [449, A, 0], [451.6, E, 1], [453.6, E, 19]]); o(7, 452, E); o(7, 458, E, { vira: 1 }); e("vagap", 452, E, { n: 9 }); aviso(451, E, 26, "OS SAPOS PARARAM DE CANTAR. TODOS DE UMA VEZ.", "THE FROGS STOPPED SINGING. ALL AT ONCE."); e("posto", 455, E); e("vidap", 459, E, {});
    // 4. a clareira dos ciprestes
    for (const x of [474, 488, 502]) e("arvorep", x, E, {}); o(4, 468, E + .1); o(4, 481, E + .1); o(4, 508, E + .1); e("vagap", 488, E, { n: 12 }); e("arena", LUTA[0], E, { x0: LUTA[0], x1: LUTA[1], aberta: 1, musica: "chefebrejo", chefe: (x, y) => new Tany(x, y) });
    o(0, 522, E + .2); b3(3, 526, E); fauna("sapo", [[524, E], [530, E]]); o(4, 533, E + .1); e("vagap", 528, E, { n: 8 }); e("saida", 540, E, { invis: 1 }); return m;
  }
});
if (typeof module !== "undefined") module.exports = {};
