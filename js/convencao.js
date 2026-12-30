// Jurassic Finds, fase 3: a convenção (FINDSCON) virando selva. Barracas, gente fantasiada, o Miragaia que serve de ponte, o Galimimo de corrida e o Tiranossauro no palco principal
"use strict";
PLAT_Q.conv = 3; SOBRA.conv = 4;
FERA.carnoc = { mw: 20, alt: 48, res: 4, v: 1.7, cor: 3.3, dano: 11, cab: [46, 40], corre: 1, salta: 1, vida: [6, 8, 11], couro: 1, voz: "carnoc", nome: P("CARNO RAPTOR", "CARNO RAPTOR"), q: { corre: [0, 1, 2, 3, 4, 5, 6, 7], parado: 8, ruge: 9, baixo: 10, bote: 12, tonto: 14, dorme: 15 } };

class SomRola { // caixa de som chutada: vem rolando, pule por cima
  constructor(x, y, dir, v) { Object.assign(this, { x, y, dir, v: v || 2.9, t: 0, proj: true, sempre: true, giro: 0 }); }
  passo() {
    this.t++; this.x += this.dir * this.v; this.giro += this.dir * .13; const j = J.jog, m = J.mapa, p = m.piso(lim(this.x, 2, m.w * T - 3), this.y - 20, this.y + 60, false, true); if (p != null) this.y = aprox(this.y, p, 4); if (this.t % 12 === 0) { J.fx(14, this.x - this.dir * 12, this.y - 2); Som.fx("caixa", .1); }
    if (Math.abs(j.x - this.x) < 13 + j.mw && j.y > this.y - 25 && j.y - j.alt < this.y && j.ferir(12, this.x, true)) return this.some(); if (this.t > 260 || (J.trava && (this.x < J.trava[0] + 14 || this.x > J.trava[1] - 14)) || m.cheio(this.x + this.dir * 14, this.y - 12)) this.some();
  }
  some() { this.morto = true; Som.fx("quebra"); jorra(this.x, this.y - 14, 14, 3, ["#34343c", "#57575f", "#90909c", "#ffee74"], { tam: 3, vida: 40 }); }
  desenhar(c) { const k = V.c; k.save(); k.translate(Math.round(this.x - c.x), Math.round(this.y - c.y - 14)); k.rotate(Math.round(this.giro / .4) * .4); for (const [r, cor] of [[15, "#08080c"], [14, "#34343c"], [12, "#1c1c24"]]) { k.fillStyle = cor; k.fillRect(-r, -r + 1, r * 2, r * 2 - 2); } for (const [r, cor] of [[10, "#57575f"], [9, "#100c14"], [6, "#34343c"], [3, "#90909c"]]) { k.fillStyle = cor; k.beginPath(); k.arc(0, 0, r, 0, 7); k.fill(); } k.restore(); }
}
class CaiRefletor extends Despenca { // no segundo e no terceiro tempo da luta, o rugido derruba refletores
  desenhar(c) { const x = this.x - c.x, w = Math.min(18, 3 + this.t * .3), k = V.c; k.fillStyle = xadrez(8, "#000008"); k.fillRect(Math.round(x - w), Math.round(this.fim - c.y) - 2, Math.round(w * 2), 4); if (this.t >= 46) spr("obj_conv", 5, x, this.y - c.y + 2); }
  quebra() {}
}
class ReiPalco extends Chefao {
  constructor(x, y) { super(x, y, "trexc", { caiu: P("DORMIU EM PLENO SHOW! A SAÍDA É ATRÁS DO PALCO!", "ASLEEP IN THE MIDDLE OF THE SHOW! THE EXIT IS BEHIND THE STAGE!") }); this.avisoCorre = P("ELE VAI CORRER! SUBA NO FLIPERAMA!", "HE IS GOING TO CHARGE! CLIMB THE ARCADE MACHINE!"); this.lascas = ["#34343c", "#57575f", "#ffee74", "#ffffff", "#ff74ce"]; }
  aoEntrar() { for (const d of [-1, 1]) J.novo(new Onda3((J.trava[0] + J.trava[1]) / 2 + d * 260, this.y - 60, { r: 90, cor: "#ff74ce", f: 0 })); }
  aoRugir() { this.chuvaDe((x, i) => new CaiRefletor(x, this.y, { premio: i === 0 ? (J.jog.vida < J.jog.vidaMax * .6 ? 7 : 0) : null }), 2 + this.furia); J.aviso(P("OLHE A SOMBRA: OS REFLETORES VÃO CAIR!", "WATCH THE SHADOWS: SPOTLIGHTS ARE FALLING!")); }
  escolhe(a) { const f = this.furia, n = (this.seq + f) % 4; return n === 0 ? "chuta" : n === 2 && a < 260 ? "pisa" : n === 3 && f === 0 ? "chuta" : "cisca"; }
  e_chuta(dx, a, v) { this.vx = 0; this.encara(dx); if (this.t > 30) this.dir = this.dc; else this.dc = this.dir; this.grav(); if (this.t === 4) Som.fx("trexc2"); if (this.t === 34) { Som.fx("chute"); J.trem(6); J.novo(new SomRola(this.x + this.dir * 70, this.y, this.dir, 2.7 * v)); } if (this.furia > 1 && this.t === 62) { Som.fx("chute"); J.novo(new SomRola(this.x + this.dir * 70, this.y, this.dir, 3.5 * v)); } if (this.t > (this.furia > 1 ? 84 : 58)) espera_(this, "volta"); }
  q_chuta() { const t = this.furia > 1 && this.t > 48 ? this.t - 28 : this.t; return t < 34 ? 13 : t < 44 ? 14 : 8; }
  bateu() { const l = J.ents.filter(q => q instanceof Refletor && q.est === 0).sort((p, q) => Math.abs(p.x - this.x) - Math.abs(q.x - this.x))[0]; if (l) { l.x = this.x + this.dir * 30; l.solta(); } Som.fx("choque"); J.aviso(P("ELE BATEU NAS CAIXAS DE SOM! ATIRE AGORA!", "HE HIT THE SPEAKERS! SHOOT NOW!")); }
}
Object.assign(CONSTRUIR, {
  // bilheteria > corredor dos artistas > Paquirrinossauro nas barracas > Miragaia e o andar de cima > corrida de Galimimo > raptores-espinossauro > palco principal
  conv() {
    const K = 62, W = 304 + K, H = 52, F = 38, U = F - 7, S = F - 2, m = new Mapa(W, H, "conv"), A = window.ARTE.spr; m.ini = [4, F]; m.fim = [299 + K, S]; m.cacos = ["#ffffff", "#ff74ce", "#ffee74", "#74ceff", "#90909c"];
    m.metas = [[41, F], [76, F], [104, F], [136, F], [172, F], [130 + K, U], [150 + K, U], [172 + K, F], [213 + K, F], [244 + K, F - 1], [298 + K, S, "arena"]];
    m.terreno([[0, F], [126 + K, F]]).terreno([[126 + K, U], [152 + K, U], [166 + K, F], [243 + K, F], [247 + K, S], [W, S]]);
    const larg = (f, q) => ((A[f] || [])[q] || [0, 0, 60])[2] / T, cv = (q, x, y, o) => m.obj(q, x, y == null ? F : y, o), pc = (q, x, y, o) => m.obj(q, x, y == null ? F : y, Object.assign({ f: "palco" }, o || {}));
    const sobe = (f, q, x, up, y) => { y = y == null ? F : y; const n = Math.max(2, Math.round(larg(f === "palco" ? "obj_palco" : "obj_conv", q) - 1)); (f === "palco" ? pc : cv)(q, x, y); m.plat(Math.round(x - n / 2), y - up, n, "nada"); };
    const banca = (x, y) => sobe("conv", 0, x, 6, y), mesa = (x, y) => sobe("conv", 1, x, 3, y), flip = (x, y) => sobe("palco", 5, x, 4, y), caixas = (x, y) => sobe("palco", 4, x, 2, y), som = (x, y) => sobe("conv", 2, x, 6, y), coluna = (x, y) => pc(7, x, y), samam = (x, y) => pc(6, x, y);
    // 1. bilheteria: todo mundo correndo para fora
    coluna(1.6); cv(7, 8); cv(7, 11.6); pc(1, 14.5); mesa(18.5); banca(24.5); samam(29); pc(3, 32); m.plat(38, F - 7, 6).plat(45, F - 10, 5); coluna(43);
    // 2. corredor dos artistas
    caixas(47); flip(50); pc(2, 55); mesa(60); samam(64); cv(6, 68.5); m.plat(57, F - 6, 6); coluna(74); 
    // 3. o corredor das fantasias: desfile interrompido, máquinas e um raptor-espinossauro no meio
    pc(1, 80); banca(84); caixas(88.6); flip(91); pc(2, 96); m.plat(87, F - 9, 5).plat(94, F - 7, 5).plat(101, F - 10, 5); samam(100); cv(7, 104); cv(7, 107.4); mesa(111.5); pc(3, 116); som(120.5); coluna(108); coluna(125);
    cv(6, 128.6); pc(1, 133); caixas(137.4); flip(139.6); samam(142); m.plat(127, F - 7, 5).plat(134, F - 9, 6);
    // 3b. o Paquirrinossauro e as barracas
    pc(1, 80 + K); caixas(91.5 + K); mesa(101 + K); samam(98 + K); pc(1, 109 + K); coluna(113 + K);
    // 4. Miragaia embaixo, mezanino em cima
    pc(1, 124.4 + K, F); caixas(130 + K, U); pc(1, 137.5 + K, U); mesa(142 + K, U); flip(147.5 + K, U); m.plat(131 + K, U - 6, 6).plat(140 + K, U - 8, 6); samam(151 + K, U); coluna(127.8 + K, U);
    // 5. corrida de Galimimo: dois buracos no piso
    for (const [a, b] of [[181 + K, 188 + K], [196 + K, 204 + K]]) { m.vazio(a, F, b - a + 1, 9).espinho(a, b, F + 8).fosso(a, b, F); } m.plat(190 + K, F - 7, 4).plat(207 + K, F - 7, 4); cv(7, 175 + K); samam(178.5 + K); pc(1, 193 + K); cv(6, 209.5 + K); coluna(168 + K);
    // 6. raptores-espinossauro
    banca(221 + K); caixas(216.6 + K); som(228 + K); flip(225.4 + K); pc(2, 234 + K); samam(238 + K); coluna(214 + K); m.plat(231 + K, F - 8, 5); coluna(242 + K);
    // 7. palco principal
    som(251.5 + K, S); som(294 + K, S); flip(258 + K, S); flip(286 + K, S); pc(1, 263 + K, S); pc(1, 281 + K, S); samam(249 + K, S); samam(297 + K, S); coluna(302 + K, S);
    m.ent("cosp", 21, F, { n: 1, corre: 1, dir: -1, fala: P("CORRE! NÃO É FANTASIA!", "RUN! IT IS NOT A COSTUME!") }).ent("cosp", 26, F, { n: 3, corre: 1, dir: -1, fala: P("ABANDONAR O NAVIO!", "ABANDON SHIP!") }).ent("cosp", 28.5, F, { n: 0, corre: 1, dir: -1 }).ent("item", 18.5, F - 3, { q: 11 }).ent("item", 24.5, F - 6, { q: 17 }).ent("compyx", 30, F, { cor: "compyc" }).ent("compyx", 34, F, { cor: "compyc" })
      .ent("inflavel", 36, F).ent("aviso", 31, F, { raio: 30, txt: P("PULE NA BARRIGA DO DINOSSAURO INFLÁVEL!", "JUMP ON THE BELLY OF THE INFLATABLE DINOSAUR!") }).ent("item", 41, F - 7, { q: 0 }).ent("item", 47.5, F - 10, { q: 16 })
      .ent("fera", 53, F, { n: "carnoc", raio: 3, visao: 8, fraco: 1 }).ent("cosp", 62.5, F, { n: 2, premio: [1, 7], fala: P("NÃO ATIRA! É FANTASIA!", "DON'T SHOOT! IT'S A COSTUME!"), obrigado: P("VALEU! VOU DEVOLVER ESTA ROUPA!", "THANKS! I'M RETURNING THIS SUIT!") }).ent("tapej", 60, F - 6).ent("tapej", 58, F - 6).ent("item", 60, F - 6, { q: 11 }).ent("item", 50, F - 4, { q: 0 }).ent("posto", 76, F)
      .ent("barraca", 85 + K, F, { f: "conv", q: 0, premio: [0, 9] }).ent("paquir", 95 + K, F, { raio: 5 }).ent("barraca", 106 + K, F, { f: "conv", q: 0, premio: [17, 1] }).ent("aviso", 83 + K, F, { raio: 34, txt: P("FAÇA O CABEÇUDO BATER NA BARRACA!", "MAKE THE BIG HEAD CRASH INTO THE BOOTH!") }).ent("item", 101 + K, F - 3, { q: 4 })
      .ent("mira", 118 + K, F, { dir: 1, aviso: P("O PESCOÇO DO MIRAGAIA VIROU PONTE!", "THE MIRAGAIA'S NECK IS NOW A BRIDGE!") }).ent("aviso", 112 + K, F, { raio: 36, txt: P("ESSE É MANSO: SUBA NAS COSTAS DELE!", "THIS ONE IS GENTLE: CLIMB ON ITS BACK!") }).ent("item", 118 + K, F - 9, { q: 11 })
      .ent("posto", 128 + K, U).ent("tupan", 137.5 + K, U - 7, { sobe: 30 }).ent("tapej", 133 + K, U - 6).ent("tapej", 143 + K, U - 8).ent("tapej", 144.5 + K, U - 8).ent("cosp", 145 + K, U, { n: 4, premio: [1, 4], fala: P("MEU CAJADO É DE ISOPOR!", "MY STAFF IS MADE OF FOAM!"), obrigado: P("TOMA! TEM UM GALIMIMO MANSO ALI NA FRENTE!", "TAKE THIS! THERE IS A TAME GALLIMIMUS AHEAD!") }).ent("item", 134 + K, U - 6, { q: 7 }).ent("item", 142 + K, U - 8, { q: 17 })
      .ent("galim", 171 + K, F, { x0: 167 + K, x1: 212.5 + K }).ent("aviso", 167 + K, F, { raio: 30, txt: P("CHEGUE PERTO DO GALIMIMO E APERTE PARA CIMA!", "GET CLOSE TO THE GALLIMIMUS AND PRESS UP!") }).ent("compyx", 176 + K, F, { cor: "compyc" }).ent("compyx", 178 + K, F, { cor: "compyc" }).ent("compyx", 191 + K, F, { cor: "compyc" }).ent("compyx", 193 + K, F, { cor: "compyc" }).ent("compyx", 194.5 + K, F, { cor: "compyc" }).ent("compyx", 207 + K, F, { cor: "compyc" }).ent("compyx", 209 + K, F, { cor: "compyc" })
      .ent("quebra", 184.8 + K, F, { w: 3 }).ent("quebra", 200.5 + K, F, { w: 3 }).ent("item", 185 + K, F - 6, { q: 17 }).ent("item", 200.5 + K, F - 6, { q: 16 }).ent("item", 192 + K, F - 7, { q: 11 }).ent("item", 209 + K, F - 7, { q: 1 })
      .ent("posto", 215 + K, F).ent("espirap", 223 + K, F, { raio: 3, visao: 9, fraco: 1 }).ent("cosp", 231 + K, F, { n: 5, premio: [0, 7], fala: P("EU SOU UM ARBUSTO. EU SOU UM ARBUSTO.", "I AM A BUSH. I AM A BUSH."), obrigado: P("O MAIOR DE TODOS SUBIU NO PALCO. CUIDADO!", "THE BIGGEST OF ALL IS ON STAGE. BE CAREFUL!") }).ent("espirap", 236 + K, F, { raio: 3, visao: 11 }).ent("item", 228 + K, F - 6, { q: 5 }).ent("item", 233 + K, F - 8, { q: 17 }).ent("refletor", 227 + K, F - 11).ent("posto", 244.5 + K, F - 1)
      .ent("arena", 249 + K, S, { x0: 249 + K, x1: 297 + K, aberta: 1, musica: "chefe3", chefe: (x, y) => new ReiPalco(x, y) }).ent("telao", 272 + K, S - 10.4, { w: 176, h: 84 }).ent("botao", 272 + K, S, { f: "obj_palco", q: 0, dx: 0, dy: -40, txt: P("MESA DE SOM: APERTE PARA CIMA E SOLTE O ESTRONDO!", "MIXING DESK: PRESS UP TO DROP THE BASS!"), faz: b => { J.novo(new Onda3(b.x, b.y - 30, { r: 420 })); } })
      .ent("refletor", 256 + K, S - 11, { quieto: 1, volta: 500 }).ent("refletor", 265 + K, S - 11, { quieto: 1, volta: 500 }).ent("refletor", 279 + K, S - 11, { quieto: 1, volta: 500 }).ent("refletor", 288 + K, S - 11, { quieto: 1, volta: 500 }).ent("quebra", 264 + K, S - 7, { w: 4 }).ent("quebra", 280 + K, S - 7, { w: 4 }).ent("item", 258 + K, S - 4, { q: 0 }).ent("item", 286 + K, S - 4, { q: 1 }).ent("item", 280 + K, S - 7, { q: 7 }).ent("saida");
    // gente e bichos do corredor novo
    m.ent("cosp", 72, F, { n: 6, corre: 1, dir: -1, fala: P("DECOLA! DECOLA!", "TAKE OFF! TAKE OFF!") }).ent("cosp", 78, F, { n: 9, corre: 1, dir: -1, fala: P("MULHERES, CRIANÇAS E PAPAGAIOS PRIMEIRO!", "PARROTS FIRST!") }).ent("compyx", 82, F, { cor: "compyc" }).ent("item", 84, F - 6, { q: 0 }).ent("item", 89.5, F - 9, { q: 11 }).ent("tapej", 90, F - 9).ent("tapej", 103, F - 10).ent("item", 103.5, F - 10, { q: 17 }).ent("item", 96.5, F - 7, { q: 4 })
      .ent("cosp", 98, F, { n: 7, premio: [1, 9], fala: P("SELVA DE VERDADE NÃO ESTAVA NO PROGRAMA!", "A REAL JUNGLE WAS NOT ON THE SCHEDULE!"), obrigado: P("VALEU, PARCEIRO! LEVA ISTO!", "THANKS, PARTNER! TAKE THIS!") }).ent("espirap", 106, F, { raio: 3, visao: 8, fraco: 1 }).ent("posto", 110, F).ent("cosp", 114, F, { n: 10, premio: [0, 4], fala: P("ESTRELAS, ME TIREM DAQUI!", "STARS, GET ME OUT OF HERE!"), obrigado: P("AS ESTRELAS TE MANDARAM! PEGA!", "THE STARS SENT YOU! HERE!") }).ent("compyx", 119, F, { cor: "compyc" }).ent("compyx", 122, F, { cor: "compyc" }).ent("item", 120.5, F - 6, { q: 7 })
      .ent("fera", 130, F, { n: "carnoc", raio: 3, visao: 8, fraco: 1 }).ent("item", 129.5, F - 7, { q: 0 }).ent("item", 137, F - 9, { q: 16 }).ent("cosp", 138, F, { n: 11, premio: [17, 1], fala: P("MINHAS ASAS SÃO DE PAPELÃO!", "MY WINGS ARE CARDBOARD!"), obrigado: P("ADIANTE TEM UM CABEÇUDO BRAVO. CUIDADO!", "THERE IS AN ANGRY BIG HEAD AHEAD. CAREFUL!") }).ent("aviso", 126, F, { raio: 30, txt: P("O DESFILE DE FANTASIAS VIROU CORRERIA!", "THE COSTUME PARADE TURNED INTO A STAMPEDE!") });
    return m;
  }
});
if (typeof module !== "undefined") module.exports = {};