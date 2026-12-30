// As três armas novas do Finds 3 (pedido por voz em 30/12/2026): míssil, raio de choque que acerta de longe e bomba tipo granada.
// Ninguém se machuca: quem leva cai tonto ou dorme, como em todas as outras armas.
"use strict";
ARMAS.push(
  { id: "missil", nome: P("MÍSSIL", "MISSILE"), item: 0, folha: "armas3", max: 12, vem: 2 },
  { id: "raio", nome: P("RAIO DE CHOQUE", "SHOCK RAY"), item: 1, folha: "armas3", max: 50, vem: 14 },
  { id: "bomba", nome: P("BOMBA", "BOMB"), item: 2, folha: "armas3", max: 12, vem: 3 },
  { id: "fogo", nome: P("LANÇA-CHAMAS", "FLAMETHROWER"), item: 7, folha: "coisc", max: 100, vem: 45, pct: 1 }
);
const FOGO3 = ARMAS.findIndex(a => a.id === "fogo");
for (const q in GENTE) if (GENTE[q].muni) GENTE[q].muni.push(1, 10, 1, 0); // todo mundo já começa com um pouco de cada, para experimentar
// itens do mapa: 18 míssil, 19 raio, 20 bomba
const DICA3 = [P("MÍSSEIS! ELES PROCURAM O BICHO SOZINHOS.", "MISSILES! THEY FIND THE CREATURE ON THEIR OWN."), P("RAIO DE CHOQUE! ACERTA DE LONGE E PULA DE UM BICHO PARA OUTRO.", "SHOCK RAY! IT HITS FROM AFAR AND JUMPS BETWEEN CREATURES."), P("BOMBAS! JOGUE NO MEIO DO BANDO E SE AFASTE.", "BOMBS! THROW THEM INTO THE PACK AND STEP BACK.")];
const meioDe = e => e.partes ? e.partes() : [[e.x, e.y, e.mw || 14, e.alt || 20]];
// o bicho mais perto na direção da mira, sem parede no caminho. ab = abertura (cosseno); fora = lista de quem já foi
function miraA(x, y, ux, uy, D, ab, fora) {
  let al = null, n = D; for (const e of J.ents) { if (!e.inimigo || !e.levar || e.morto || e.dorme > 0 || e.caido || e.invulneravel || e.escondido || e.preso === true || e.vd <= 0 || (fora && fora.includes(e))) continue;
    for (const p of meioDe(e)) { const X = p[0], Y = p[1] - p[3] * .5, dx = X - x, dy = Y - y, d = Math.hypot(dx, dy) || 1; if (d >= n || X < J.cam.x - 10 || X > J.cam.x + V.W + 10) continue; if (ab != null && d > 24 && (dx * ux + dy * uy) / d < ab) continue; if (!J.jog.limpo(x, y, X, Y)) continue; n = d; al = { e, x: X, y: Y }; } } return al;
}
const encosta3 = (x, y, r) => J.ents.some(e => e.inimigo && e.levar && !e.morto && !(e.dorme > 0) && !e.caido && !e.invulneravel && !e.escondido && !(e.vd <= 0) && meioDe(e).some(p => Math.abs(p[0] - x) <= r + p[2] && y + r >= p[1] - p[3] && y - r <= p[1]));

// a explosão pintada (folhas explo, de 106 pixels, e explop, de 76): clarão, bola de fogo, fogo com fuligem e fumaça que sobe e se desfaz
const QUADRO_E = [0, 0, 1, 1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 9, 9, 9, 9], FIM_E = QUADRO_E.length;
function pintaEstouro(x, y, R, t) { const q = QUADRO_E[t], n = R < 44 ? "explop" : "explo", e = R / (n === "explo" ? 50 : 36), mar = J.mapa.nado; if (q == null || (mar && q > 4)) return; if (t < 11) halo(x, y, Math.round(R + 20 - t * 3), "#ff8c24"); sprM(n, q, x, y - Math.max(0, t - 13) * .5, false, { esc: Math.abs(e - 1) < .13 ? 1 : e, agua: mar ? 3 : 0 }); }
class Fumo3 { // a fumacinha que o míssil deixa para trás
  constructor(x, y, vx) { Object.assign(this, { x, y, vx: vx || 0, t: 0, v: Math.random() < .5, proj: true }); }
  passo() { this.x += this.vx; this.y -= .18; if (++this.t > 24) this.morto = true; }
  desenhar(c) { if (this.t > 15 && this.t & 1) return; sprM("explop", 11, this.x - c.x, this.y - c.y, this.v, { esc: .7 + this.t * .035, alfa: this.t > 12 ? .55 : .85 }); }
}
class Estouro3 { // clarão, bola de fogo e fumaça. Derruba tudo o que estiver em volta, menos a turma
  constructor(x, y, R, f, dir) { Object.assign(this, { x, y, R, t: 0, proj: true }); J.trem(6); Som.fx("bomba3"); Ctl.vibra(70); J.golpe(x, y, R, R * .8, "bomba", f, dir || 0); if (J.mapa.nado) for (let i = 0; i < 12; i++) Mar.bolha(x + sorte(-24, 24), y + sorte(-20, 20)); else jorra(x, y, 16, 3.2, ["#ffc850", "#ff7a1a", "#d04410", "#38302c"], { tam: 1, vida: 30 }); /* brasas */ }
  passo() { if (++this.t >= FIM_E) this.morto = true; }
  desenhar(c) { pintaEstouro(this.x - c.x, this.y - c.y, this.R, this.t); }
}
class Missil3 { // sai devagar, acende e corrige o rumo sozinho
  constructor(x, y, ux, uy, va) { Object.assign(this, { x, y, g: Math.atan2(uy, ux), v: 2, va: va || 0, t: 0, proj: true }); }
  passo() {
    this.t++; this.v = Math.min(6, this.v + .24); let ux = Math.cos(this.g), uy = Math.sin(this.g);
    if (this.t > 5) { const a = miraA(this.x, this.y, ux, uy, 230, .5); if (a) { let d = Math.atan2(a.y - this.y, a.x - this.x) - this.g; d = Math.atan2(Math.sin(d), Math.cos(d)); this.g += lim(d, -.085, .085); ux = Math.cos(this.g); uy = Math.sin(this.g); } }
    this.x += ux * this.v + this.va; this.y += uy * this.v; if (J.mapa.nado) { if (this.t % 3 === 0) Mar.bolha(this.x - ux * 14, this.y); } else if (this.t % 3 === 0) J.novo(new Fumo3(this.x - ux * 20, this.y - uy * 20 + sorte(-1, 1), this.va * .8));
    if (J.mapa.cheio(this.x + ux * 8, this.y + uy * 8) || encosta3(this.x + ux * 8, this.y + uy * 8, 6) || this.t > 110) { this.morto = true; J.novo(new Estouro3(this.x + ux * 8, this.y + uy * 8, 36, 5, Math.sign(ux))); }
  }
  desenhar(c) { const e = Math.cos(this.g) < 0, g = e ? Math.PI - this.g : this.g, x = this.x - c.x, y = this.y - c.y; if (this.t > 3 && !J.mapa.nado) { const X = x - Math.cos(this.g) * 13, Y = y - Math.sin(this.g) * 13; halo(X, Y, 11, "#ff8c24"); sprM("explop", 10, X, Y, e, { giro: g, esc: this.t & 2 ? 1.1 : .85 }); } sprM("armas3", 4 + ((this.t >> 3) & 1), x, y, e, { giro: g }); }
}
class Raio3 { // acerta na hora o bicho mais perto da mira e pula para mais dois que estejam ao lado
  constructor(x, y, ux, uy) {
    Object.assign(this, { x, y, t: 0, proj: true, P: [[x, y]] }); const foi = []; let a = miraA(x, y, ux, uy, 200, .8);
    if (a) { for (let i = 0; a && i < 3; i++) { this.P.push([a.x, a.y]); foi.push(a.e); a.e.levar("choque", i ? 1.6 : 3, Math.sign(a.x - x) || 1); a = miraA(a.x, a.y, 0, 0, 84, null, foi); } }
    else { let X = x, Y = y; for (let i = 0; i < 24; i++) { X += ux * 7; Y += uy * 7; if (J.mapa.cheio(X, Y) || J.golpe(X, Y, 4, 5, "choque", 3, Math.sign(ux), true)) break; } this.P.push([X, Y]); }
    for (const p of this.P.slice(1)) J.fx(2, p[0], p[1] + 8, { vida: 12 });
  }
  passo() { if (++this.t > 13) this.morto = true; }
  desenhar(c) { // linha quebrada feita de quadradinhos, que muda a cada dois quadros
    const k = V.c, n = this.t >> 1; if (this.t > 9 && this.t & 1) return; for (let i = 1; i < this.P.length; i++) { const [x0, y0] = this.P[i - 1], [x1, y1] = this.P[i], d = Math.hypot(x1 - x0, y1 - y0) || 1, px = -(y1 - y0) / d, py = (x1 - x0) / d, S = Math.max(2, Math.round(d / 13)), L = [];
      for (let s = 0; s <= S; s++) { const w = s === 0 || s === S ? 0 : Math.sin((s * 12.9 + n * 7.7 + i * 3.1) * 43.7) * 7; L.push([x0 + (x1 - x0) * s / S + px * w - c.x, y0 + (y1 - y0) * s / S + py * w - c.y]); }
      for (const [tam, cor] of [[5, "#1c5ad8"], [3, "#58d8ff"], [1, "#ffffff"]]) { k.fillStyle = cor; for (let s = 1; s < L.length; s++) { const [a, b] = L[s - 1], [e, f] = L[s], m = Math.max(1, Math.ceil(Math.max(Math.abs(e - a), Math.abs(f - b)))); for (let q = 0; q <= m; q++) k.fillRect(Math.round(a + (e - a) * q / m) - (tam >> 1), Math.round(b + (f - b) * q / m) - (tam >> 1), tam, tam); } } }
    halo(this.P[0][0] - c.x, this.P[0][1] - c.y, 16, "#58d8ff"); const u = this.P[this.P.length - 1]; halo(u[0] - c.x, u[1] - c.y, 22, "#58d8ff");
  }
}
class Bomba3 { // quica e estoura no contato ou quando o pavio acaba
  constructor(x, y, vx, vy) { Object.assign(this, { x, y, vx, vy, t: 0, proj: true }); }
  passo() {
    this.t++; const m = J.mapa, na = m.nado ? .5 : 1; this.vy += .24 * na; let nx = this.x + this.vx * na, ny = this.y + this.vy * na; if (m.cheio(nx, this.y - 4)) { this.vx *= -.45; nx = this.x; }
    const p = this.vy > 0 ? m.piso(nx, this.y - 1, ny, true, true) : null; if (p != null) { ny = p; if (this.vy > 1.4) Som.fx("pouso"); this.vy *= -.38; this.vx *= .6; if (Math.abs(this.vy) < .8) this.vy = 0; } this.x = nx; this.y = ny;
    if (this.y > m.h * T + 40) { this.morto = true; return; } if (this.t > 54 || (this.t > 3 && encosta3(this.x, this.y - 6, 7))) { this.morto = true; J.novo(new Estouro3(this.x, this.y - 10, 50, 6, Math.sign(this.vx))); }
  }
  desenhar(c) { sprM("armas3", 3, this.x - c.x, this.y - c.y - 6, false, { giro: this.t * .22 * (Math.sign(this.vx) || 1) }); if (this.t > 34 && this.t & 2) halo(this.x - c.x, this.y - c.y - 7, 9, "#ff8c24"); }
}
class Chama3 { // labareda curta: assusta, tonteia e faz dormir. Quem leva sai chamuscado de desenho animado, nada mais
  constructor(x, y, ux, uy, va) { Object.assign(this, { x, y, ux, uy, va: va || 0, t: 0, proj: true, g: sorte(-.25, .25) }); }
  passo() { const t = ++this.t, v = 5.2 * (1 - t / 34); this.x += this.ux * v + this.va; this.y += this.uy * v - t * .02; if (t > 23 || J.mapa.cheio(this.x, this.y)) { this.morto = true; if (!this.deu) J.golpe(this.x + this.ux * 8, this.y, 6, 8, "fogo", .5, Math.sign(this.ux), true); return; } if (!this.deu && t > 1 && J.golpe(this.x, this.y, 6 + t * .4, 6 + t * .4, "fogo", .5, Math.sign(this.ux), true)) this.deu = 1; }
  desenhar(c) { const t = this.t, x = this.x - c.x, y = this.y - c.y; if (t < 14) halo(x, y, 12 + t, "#8c3c08"); sprM("coisc", t < 7 ? 8 : t < 18 ? 9 : 10, x, y, this.ux < 0, { esc: .5 + t * .034, alfa: t > 17 ? .7 : 1, giro: this.g + Math.atan2(this.uy, Math.abs(this.ux)) * (this.ux < 0 ? -1 : 1) }); }
}
// lança-chamas: sai enquanto o botão estiver apertado. Debaixo d'água não acende
function fogo3(j, k, ap, px, y, cima, M, ux, uy, va) {
  j.carga = 0; const a = j.arma; if (!k.b) { j.fogoT = 0; return; } if (j.nada) { if (ap.b) { Som.fx("nao"); Mar.bolha(px + j.dir * 18, y); J.aviso(P("DEBAIXO D'ÁGUA NÃO ACENDE!", "IT WILL NOT LIGHT UNDERWATER!")); } return; } if (!(j.muni[a] >= 1)) { if (ap.b) { Som.fx("nao"); j.acabou(); } return; }
  j.miraT = Math.max(j.miraT, 8); j.mira = cima ? 1 : 0; const n = j.fogoT = (j.fogoT || 0) + 1; if (n % 16 === 1) Som.fx("chama3"); if (n % 5 !== 1) return; j.muni[a]--; const X = M ? ux : cima ? j.dir * .72 : j.dir, Y = M ? uy : cima ? -.72 : 0; J.novo(new Chama3(px + X * 24, y + Y * 16, X, Y, va + j.vx * .5)); if (j.muni[a] < 1) j.acabou();
}
// chamado pelo jogador na hora do tiro. M = mirando com o mouse (ux, uy já são a direção)
function atira3(j, id, px, y, cima, baixo, M, ux, uy, va) {
  if (id === "bomba") { j.rec = 28; j.miraT = 16; j.mira = 2; Som.fx("lanca"); if (M) { const X = M[0] - j.dir * 10, Y = M[1] + 8, n = lim(Math.abs(X) / 3.6, 14, 42); J.novo(new Bomba3(px + j.dir * 10, y - 6, lim(X / n, -5.5, 5.5) + va, lim(Y / n - .12 * n, -7, 3))); } else J.novo(new Bomba3(px + j.dir * 10, y - 6, j.dir * (baixo ? 1.2 : cima ? 2.4 : 3.6) + j.vx * .4 + va, cima ? -5 : -3)); return; }
  j.rec = id === "raio" ? 24 : 32; j.miraT = 20; j.mira = cima ? 1 : 0; const X = M ? ux : cima ? j.dir * .72 : j.dir, Y = M ? uy : cima ? -.72 : 0; J.novo(id === "raio" ? new Raio3(px + X * 18, y + Y * 14, X, Y) : new Missil3(px + X * 18, y + Y * 14, X, Y, va)); Som.fx(id === "raio" ? "raio3" : "missil3");
}
