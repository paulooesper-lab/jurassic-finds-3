// Fases 3 a 7: vale de capim alto, floresta derrubada, vale alagado, estação suspensa e aviário
"use strict";
const altMedia = n => { const L = lomboDe(n); return L.reduce((s, p) => s + p[1], 0) / L.length / T; }; // altura das costas, em blocos
const sobre = (m, n, x, y, o) => { const [w, h] = tam("obj_" + m.tema, n), c = Math.max(2, Math.round(w * .8 / T)); m.obj(n, x, y, o); m.plat(Math.round(x - c / 2), Math.round(y - (h - 3) / T), c, "nada"); return m; }; // enfeite em que dá para subir
const degraus = (m, x, y0, y1) => { for (let y = y1 - 4, k = 0; y > y0; y -= 4, k++) m.plat(x + (k & 1 ? 2 : -3), y, 4); return m; }; // o Velociraptor não sobe escada: ganha degraus
const subida = (m, rap, x, y0, y1) => rap ? degraus(m, x, y0, y1) : m.escada(x, y0, y1 - 1);
const guardas = (m, l) => { for (const [x, y, gas] of l) m.ent("guarda", x, y, { dir: -1, gas: gas ? 1 : 0, ...D_ }); return m; }, carne = (m, l) => { for (const [x, y] of l) m.ent("item", x, y, { q: 9, ...D_ }); return m; };
const itens = (m, l) => { for (const [x, y, q] of l) m.ent("item", x, y, q === 7 || q === 11 ? { q } : { q, ...R_ }); return m; };
Object.assign(CONSTRUIR, {
  // ---------------------------------------------------------------- 3. vale de capim alto
  // capim e Compys > lago nas costas dos Titanossauros > algo escondido no mato > estouro dos Dryomimus > recinto do Triceratops > Bajadasauros e cabo > Carnotauro camuflado
  capim() {
    const W = 440, m = new Mapa(W, 46, "capim"), rap = J.camp === "raptor"; m.ini = [4, 34]; m.fim = [433, 34]; m.metas = [[62, 34], [120, 34], [180, 34], [276, 34], [318, 34], [359, 34]];
    m.terreno([[0, 34], [22, 34], [24, 33], [40, 33], [44, 31], [58, 31], [61, 34], [66, 34]]).terreno([[66, 41], [116, 41]]).terreno([[116, 34], [126, 34], [130, 32], [172, 32], [176, 34], [184, 34], [188, 36], [240, 36], [244, 34], [282, 34]]).terreno([[282, 41], [314, 41]]).terreno([[314, 34], [322, 34]]).terreno([[322, 41], [354, 41]]).terreno([[354, 34], [362, 34], [364, 33], [402, 33], [404, 34], [440, 34]]);
    m.agua(66, 115, 38).agua(282, 313, 38).agua(322, 353, 38);
    for (const f of [0, .34, .67]) m.ent("colosso", 66, 41, { n: "titano", x0: 48, x1: 134, v: 1.1, fase: f });
    for (const f of [0, .5]) m.ent("colosso", 282, 33 + altMedia("bajada"), { n: "bajada", x0: 268, x1: rap ? 370 : 330, v: .95, fase: f }); if (rap) m.ent("colosso", 282, 33 + altMedia("bajada"), { n: "bajada", x0: 268, x1: 370, v: .95, fase: .75 }); else m.cipo(319, 356, 28);
    for (const x of [192, 202, 212, 222, 232]) sobre(m, 2, x, 36); sobre(m, 2, 372, 33); sobre(m, 2, 394, 33); m.plat(143, 28, 6).plat(152, 25, 6).plat(16, 30, 5);
    for (const [n, x, y, o] of [[6, 12, 34], [4, 28, 33], [4, 34, 33], [0, 6, 34], [1, 20, 34, { frente: 1 }], [0, 26, 33], [1, 36, 33, { frente: 1 }], [0, 47, 31], [1, 54, 31, { frente: 1 }], [7, 124, 34], [0, 128, 33], [1, 134, 32, { frente: 1 }], [0, 139, 32], [1, 142, 32, { frente: 1 }], [0, 147, 32, { frente: 1 }], [1, 151, 32, { frente: 1 }], [0, 156, 32], [1, 158, 32, { frente: 1 }], [0, 164, 32], [1, 168, 32, { frente: 1 }], [0, 182, 34], [1, 198, 36], [1, 217, 36, { frente: 1 }], [0, 227, 36], [0, 246, 34], [4, 266, 34], [4, 269, 34], [4, 281, 34], [1, 274, 34, { frente: 1 }], [0, 316, 34], [1, 357, 34, { frente: 1 }], [0, 366, 33], [1, 376, 33, { frente: 1 }], [0, 383, 33], [1, 388, 33, { frente: 1 }], [0, 398, 33], [7, 410, 34], [0, 416, 34], [1, 421, 34, { frente: 1 }], [0, 428, 34]]) m.obj(n, x, y, o);
    m.ent("pasto", 51, 31, { n: "braqui", qs: [4, 5], qa: 4, dir: -1, tom: "#a8b088" }).ent("pasto", 212, 36, { n: "braqui", anda: .35, vai: 14, qa: 4, tom: "#a8b088" }).ent("pasto", 383, 33, { n: "titano", anda: .3, vai: 5, qa: 6, tom: "#a8b088" }); // cada um dentro de um trecho plano
    m.ent("cientista", 31, 33, { modo: "medo", dir: -1, item: 7, fala: P("OS GRANDES SÃO MANSOS. PULE NAS COSTAS DELES PARA ATRAVESSAR!", "THE BIG ONES ARE GENTLE. JUMP ON THEIR BACKS TO CROSS!"), ...R_ });
    m.ent("compy", 19, 34).ent("compy", 38, 33).ent("compy", 50, 31).ent("posto", 63, 34).ent("ptera", 92, 24).ent("posto", 119, 34).ent("compy", 132, 32).ent("aviso", 138, 32, { txt: P("O CAPIM SE MEXEU SOZINHO...", "THE GRASS MOVED ON ITS OWN...") }).ent("fera", 154, 32, { n: "carnot", camu: 1, raio: 10, visao: 8 }).ent("posto", 179, 34)
      .ent("manada", 195, 36, { n: 6, dir: 1 }).ent("manada", 224, 36, { n: 6, dir: -1 }).ent("manso", 253, 34, { n: "estego", x0: 247, x1: 262 }).ent("aviso", 264, 34, { txt: P("RECINTO DO TRICERATOPS. NÃO ATIRE NELE!", "TRICERATOPS PEN. DO NOT SHOOT IT!") }).ent("manso", 275, 34, { n: "trice", x0: 271, x1: 280, dir: -1 }).ent("ptera", 297, 25, R_).ent("posto", 317, 34).ent("ptera", 338, 22, R_).ent("compy", 320, 34)
      .ent("posto", 358, 34).ent("arena", 363, 33, { x0: 364, x1: 402, aberta: 1, dentro: 60, chefe: (x, y) => new Fera(x - 6 * T, y, { n: "carnot", camu: 1, chefe: 1, caiu: P("O CARNOTAURO DORMIU NO MEIO DO CAPIM!", "THE CARNOTAURUS FELL ASLEEP IN THE GRASS!") }) }).ent("compy", 412, 34).ent("compy", 420, 34);
    itens(m, [[18, 30, 11], [33, 33, 0], [64, 34, 0], [90, 30, 11], [122, 34, 0], [146, 28, 1], [155, 25, 11], [169, 32, 7], [202, 34, 0], [212, 34, 11], [258, 34, 0], [278, 34, 5], [298, 30, 11], [321, 34, 7], [338, 32, 11], [356, 34, 0], [372, 31, 7], [394, 31, 1], [418, 34, 11]]);
    guardas(m, [[34, 33], [122, 34], [166, 32, 1], [236, 36], [360, 34]]); carne(m, [[18, 30], [56, 31], [124, 34], [155, 25], [180, 34], [250, 34], [320, 34], [361, 34], [394, 31]]);
    m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 4. floresta derrubada
  // toras e Anquilossauros nervosos > guindaste caído > carona na máquina que anda sozinha > desligar a máquina > os bichos se acalmam
  floresta() {
    const W = 446, m = new Mapa(W, 50, "floresta"), rap = J.camp === "raptor", AM = Math.round(altMedia("maquina")), F = 38, L = F - Math.max(9, AM + 1); m.ini = [4, 36]; m.fim = [439, 36]; m.metas = [[56, 35], [124, L], [350, L], [363, L, "maq"], [402, 36]];
    m.terreno([[0, 36], [16, 36], [18, 35], [34, 35], [38, 33], [48, 33], [52, 35], [60, 35]]).terreno([[68, 35], [92, 35]]).terreno([[104, 36], [118, 36]]).terreno([[118, L], [128, L]]).terreno([[128, F], [346, F]]).terreno([[346, L], [374, L]]); m.bloco(366, L - 12, 3, 7);
    { let x = 374, y = L; const p = [[x, y]]; while (y < 36) { x += 2; y += 1; p.push([x, y]); if (y % 4 === 0 && y < 36) { x += 6; p.push([x, y]); } } p.push([W, 36]); m.terreno(p); m.descida = x; }
    m.fosso(60, 67, 35).fosso(92, 103, 35); m.plat(82, 31, 6).plat(24, 31, 5);
    { let y = 33, k = 0; while (y > L) { m.plat(106 + (k & 1) * 6, y, 6, "nada").obj(7, 109 + (k & 1) * 6, y, { topo: 1, fica: 1, frente: 0 }); y -= 3; k++; } } // guindaste tombado: sobe de treliça em treliça
    for (let y = F - 3, k = 0; y > L; y -= 3, k++) m.plat(k & 1 ? 338 : 342, y, 4);
    if (rap) m.plat(95, 34, 3).plat(100, 34, 2); else m.cipo(90, 105, 29);
    for (const [n, x, y, o] of [[0, 8, 36], [2, 13, 36], [1, 21, 35], [0, 31, 35], [2, 42, 33], [6, 46, 33], [0, 54, 35], [4, 58, 35], [1, 72, 35], [2, 80, 35], [0, 90, 35], [4, 105, 36], [6, 108, 36], [4, 121, L, { fica: 1 }], [4, 349, L], [6, 353, L], [1, 372, L], [0, 398, 36], [2, 406, 36], [1, 414, 36], [2, 424, 36], [0, 431, 36]]) m.obj(n, x, y, o); sobre(m, 1, 27, 35); sobre(m, 0, 75, 35);
    for (const x of [150, 158, 171, 180, 193, 205, 214, 228, 240, 251, 263, 276, 288, 300, 311, 322, 331]) m.obj(x % 3 === 0 ? 2 : x % 3 === 1 ? 0 : 1, x, F); for (const [x, y] of [[62, 30], [96, 28], [126, L - 12]]) m.obj(5, x, y, { topo: 1 });
    m.ent("quebra", 62.5, 35, { w: 3 }).ent("quebra", 66, 34, { w: 3 }).ent("compy", 14, 36).ent("anquilo", 42, 33, { raio: 3 }).ent("posto", 55, 35).ent("anquilo", 84, 35, { raio: 5 }).ent("cientista", 115, 36, { modo: "aponta", dir: 1, fala: P("A MÁQUINA ANDA SOZINHA! SUBA PELO GUINDASTE E PULE EM CIMA DELA.", "THE MACHINE RUNS ON ITS OWN! CLIMB THE CRANE AND JUMP ON TOP."), ...R_ }).ent("posto", 122, L)
      .ent("maquina", 128, F, { x0: 142, x1: 322, liga: 124, v: 1, id: "maq" });
    for (const [x, y] of [[176, -10], [214, -9], [252, -11], [290, -9]]) m.ent("ptera", x, L + y); for (const x of [165, 188, 201, 232, 246, 270, 284, 306]) m.ent("pedra", x, L - 11, { raio: 40 }); m.ent("anquilo", 168, F, { raio: 6 }).ent("anquilo", 226, F, { raio: 6 }).ent("anquilo", 282, F, { raio: 6 });
    m.ent("posto", 350, L).ent("alavanca", 357, L, { id: "maq" }).ent("aviso", 354, L, { txt: P("AÍ ESTÁ A CHAVE DA MÁQUINA!", "THERE IS THE MACHINE SWITCH!") }).ent("porta", 367.5, L, { id: "maq", h: 5 }).ent("manso", 408, 36, { n: "diablo", x0: 400, x1: 414 }).ent("anquilo", 388, 36 - 4, { raio: 4 }).ent("anquilo", 420, 36, { raio: 5 }).ent("raptor", 430, 36, { cor: "#b08a5a", fraco: 1 });
    itens(m, [[26, 31, 11], [32, 35, 0], [47, 33, 0], [58, 35, 7], [84, 31, 11], [90, 35, 1], [117, 36, 0], [126, L, 0], [184, L - 4, 11], [224, L - 4, 0], [262, L - 4, 11], [300, L - 4, 7], [352, L, 0], [371, L, 7], [399, 36, 1], [412, 36, 11], [426, 36, 0]]);
    guardas(m, [[30, 35], [56, 35], [117, 36, 1], [354, L], [400, 36, 1], [426, 36]]); carne(m, [[26, 31], [58, 35], [84, 31], [125, L], [224, L - 4], [351, L], [371, L], [412, 36]]);
    m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 5. vale alagado
  // poças com peixes > Parassauros em fuga > o Tiranossauro azul > lago fundo nas costas do Braquiossauro > o dono do vale
  alagado() {
    const W = 446, m = new Mapa(W, 50, "alagado"), rap = J.camp === "raptor"; m.ini = [4, 33]; m.fim = [439, 33]; m.correm = "parassauro"; m.metas = [[104, 34], [156, 34], [209, 34], [306, 34], [328, 33]];
    m.terreno([[0, 33], [14, 33], [16, 34], [20, 34], [24, 36], [42, 36], [46, 34], [56, 34], [60, 36], [84, 36], [88, 34], [112, 34], [114, 35], [150, 35], [152, 34], [160, 34], [164, 36], [200, 36], [204, 34], [212, 34]]).terreno([[212, 45], [300, 45]]).terreno([[300, 34], [316, 34], [318, 33], [330, 33], [334, 35], [386, 35], [390, 33], [W, 33]]);
    m.vau(20, 45, 34, 2).vau(56, 87, 34, 2).vau(160, 203, 34, 2).agua(212, 299, 36).vau(332, 387, 34, 1);
    m.plat(28, 31, 5).plat(64, 32, 4).plat(71, 30, 5).plat(166, 32, 4).plat(172, 30, 5).plat(180, 31, 4).plat(187, 29, 5).plat(195, 31, 4).plat(348, 31, 5).plat(366, 31, 5);
    for (const x of [118, 127, 136, 145]) sobre(m, 4, x, 35); sobre(m, 4, 342, 35); sobre(m, 4, 377, 35); m.obj(4, 38, 36);
    for (const f of [0, .34, .67]) m.ent("colosso", 212, 33.4 + altMedia("braqui"), { n: "braqui", x0: 190, x1: 320, v: 1.2, fase: f, q: 4 });
    for (const [n, x, y, o] of [[0, 7, 33], [2, 12, 33], [0, 19, 34, { frente: 1 }], [1, 33, 36], [0, 44, 35], [3, 50, 34], [0, 54, 34, { frente: 1 }], [2, 68, 36], [6, 78, 36], [0, 87, 34.5, { frente: 1 }], [7, 95, 34], [1, 101, 34], [0, 108, 34], [2, 111, 34], [0, 123, 35], [0, 141, 35, { frente: 1 }], [2, 154, 34], [0, 159, 34, { frente: 1 }], [2, 170, 36], [1, 178, 36], [2, 191, 36], [0, 203, 34.5], [6, 207, 34], [2, 303, 34], [0, 309, 34], [7, 313, 34], [0, 326, 33], [2, 337, 35], [1, 358, 35], [2, 383, 35], [0, 389, 33.5, { frente: 1 }], [6, 400, 33], [0, 410, 33], [2, 420, 33], [0, 428, 33, { frente: 1 }]]) m.obj(n, x, y, o);
    for (const [n, x] of [[1, 226], [6, 243], [2, 258], [1, 274], [0, 236], [0, 266], [0, 288]]) m.obj(n, x, 45, { agua: 1 }); for (const [x, y] of [[74, 20], [184, 18], [352, 20]]) m.obj(5, x, y, { topo: 1 });
    m.ent("compy", 11, 33).ent("dimetro", 50, 34, { dir: -1 }).ent("ptera", 70, 23).ent("raptor", 100, 34, { cor: "#9fc4a0", fraco: 1 }).ent("posto", 106, 34).ent("manada", 122, 35, { n: 5, dir: -1 }).ent("posto", 156, 34).ent("fera", 184, 36, { n: "trexa", raio: 9, visao: 9 }).ent("posto", 208, 34)
      .ent("espreita", 250, 36, { n: "espinoa", x0: 222, x1: 290, fundo: 84 }).ent("ptera", 262, 22).ent("posto", 306, 34).ent("dimetro", 314, 34).ent("aviso", 321, 33, { txt: P("PEGADAS FUNDAS... A ÁGUA ESTÁ TREMENDO.", "DEEP FOOTPRINTS... THE WATER IS SHAKING."), faz: () => { J.trem(8); Som.fx("passo"); Som.fx("trexv"); } }).ent("posto", 327, 33)
      .ent("arena", 333, 35, { x0: 334, x1: 386, aberta: 1, dentro: 70, chefe: (x, y) => new Fera(x - 8 * T, y, { n: "trexv", chefe: 1, caiu: P("O DONO DO VALE DORMIU!", "THE KING OF THE VALLEY IS ASLEEP!") }) }).ent("compy", 402, 33).ent("compy", 408, 33).ent("dimetro", 418, 33);
    itens(m, [[30, 31, 11], [44, 35, 0], [66, 32, 0], [73, 30, 11], [92, 34, 7], [127, 33, 11], [145, 33, 0], [158, 34, 1], [174, 30, 11], [189, 29, 0], [206, 34, 7], [240, 30, 11], [278, 30, 0], [304, 34, 0], [325, 33, 1], [350, 31, 0], [368, 31, 7], [406, 33, 11], [424, 33, 0]]);
    guardas(m, [[48, 34], [94, 34, 1], [152, 34], [310, 34, 1], [410, 33]]); carne(m, [[30, 31], [52, 34], [90, 34], [136, 33], [155, 34], [205, 34], [305, 34], [328, 33], [368, 31], [414, 33]]);
    m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 6. estação de pesquisa suspensa (parte seca, parte alagada)
  // recepção > passarela sobre o lago com o bando nadando > sala dos Coritossauros > o Suchomimus quebra a passarela > ala alagada nas costas de um Coritossauro > sala de controle > arena
  estacao() {
    const W = 430, D = 30, m = new Mapa(W, 50, "estacao"); m.ini = [5, D]; m.fim = [423, D]; m.olho = .52; m.metas = [[56, D], [118, 24, "cartao"], [145, D], [157, D], [198, D], [276, D], [314, D], [344, 22], [398, 32, "arena"]];
    m.agua(0, W - 1, 34).terreno([[0, 47], [W, 47]]);
    const sala = (x0, x1, piso, teto) => { m.bloco(x0, teto - 3, x1 - x0, 3); if (piso != null) m.bloco(x0, piso, x1 - x0, 2); for (let x = x0; x < x1; x += 14) { const w = Math.min(14, x1 - x), f = (piso || D) - teto; if (w < 14 || f < 11) { m.painel(x, teto, w, f, { reto: 1 }); continue; } m.painel(x, teto, 14, 2, { reto: 1 }).painel(x, teto + 2, 3, 5, { reto: 1 }).painel(x + 11, teto + 2, 3, 5, { reto: 1 }).painel(x, teto + 7, 14, f - 7, { reto: 1 }); m.objs.push({ t: "janela", x: x + 3, y: teto + 2, w: 8, h: 5 }); } for (let x = x0 + 4; x < x1; x += 12) m.cabo(x, 0, teto - 3); }, vao = (x, teto, piso) => m.bloco(x, teto, 1, piso - 5 - teto); // parede com abertura de 5 blocos
    const seco = (x0, x1, y0, y1) => { for (let x = x0; x < x1; x++) for (let y = y0; y < y1; y++) m.per[m.i(x, y)] = 0; };
    // 1. recepção
    sala(0, 60, D, 18); m.bloco(0, 18, 1, 12); vao(59, 18, D); m.plat(24, 25, 7).plat(42, 25, 6);
    // 2. passarela do lago
    m.plat(60, D, 42, "estacao"); for (let x = 63; x < 102; x += 9) m.cabo(x, 0, D);
    // 3. sala dos Coritossauros, com o cartão no mezanino
    sala(102, 150, D, 15); vao(102, 15, D); m.bloco(149, 15, 1, D - 20); m.plat(112, 24, 14).plat(134, 22, 8);
    // 4. passarela que quebra
    m.plat(150, D, 17, "estacao").plat(167, D, 10, "estacao").plat(177, D, 10, "estacao").plat(187, D, 19, "estacao"); for (let x = 153; x < 206; x += 9) m.cabo(x, 0, 24); m.cipo(164, 190, 24);
    // 5. ala alagada
    sala(206, 284, null, 17); vao(206, 17, D); m.terreno([[206, D], [212, D], [216, 32], [234, 32]], 36).terreno([[264, 32], [274, 32], [278, D], [284, D]], 36); m.bloco(234, 41, 30, 2).bloco(233, 32, 1, 11).bloco(264, 32, 1, 11); vao(283, 17, D); m.painel(234, 30, 30, 11); seco(206, 284, 29, 36); m.vau(212, 233, 30.4, 1.6).vau(264, 277, 30.4, 1.6); m.aguas.push({ x0: 234, x1: 263, y: 30.4 }); for (let x = 234; x < 264; x++) for (let y = 31; y < 41; y++) m.per[m.i(x, y)] = 2;
    m.plat(222, 26, 6).plat(268, 26, 5);
    // 6. sala de controle e subida
    sala(284, 332, D, 12); m.plat(296, 26, 6).plat(306, 22, 26).escada(322, 22, D - 1).plat(290, 19, 6); m.bloco(331, D - 8 + 0, 1, 8);
    // 7. passarela alta e arena
    m.plat(332, 22, 18, "estacao"); for (let x = 335; x < 350; x += 7) m.cabo(x, 0, 22);
    sala(350, 404, 32, 12); m.vazio(350, 17, 1, 5); m.bloco(350, 22, 1, 10).bloco(403, 12, 1, 15).plat(351, 22, 5).plat(357, 27, 5).plat(372, 25, 8).plat(390, 27, 5); seco(350, 404, 29, 36); m.vau(351, 402, 31, 1);
    m.terreno([[402, 32], [404, 32], [408, D], [W, D]], 36); sala(404, W, null, 18); seco(404, W, 29, 36);
    m.acesas = { 5: [[-22, 34, 24], [0, 36, 24], [22, 34, 24]], 0: [[0, -30, 16]] };
    for (const x of [8, 20, 36, 52]) m.obj(5, x, 18, { topo: 1 }); for (const x of [108, 122, 138]) m.obj(5, x, 15, { topo: 1 }); for (const x of [214, 230, 248, 266, 279]) m.obj(5, x, 17, { topo: 1 }); for (const x of [290, 304, 320]) m.obj(5, x, 12, { topo: 1 }); for (const x of [358, 376, 394]) m.obj(5, x, 12, { topo: 1 }); for (const x of [411, 424]) m.obj(5, x, 18, { topo: 1 });
    for (const [n, x, y, o] of [[0, 9, D], [1, 14, D], [4, 19, D], [1, 28, D], [0, 34, D], [1, 38, D], [7, 45, D], [4, 50, D], [2, 57, D], [2, 104, D], [1, 108, D], [0, 116, D], [6, 128, D], [4, 136, D], [1, 142, D], [0, 120, 24], [4, 137, 22], [2, 151, D], [7, 156, D], [2, 192, D], [7, 201, D], [1, 210, D], [0, 218, 32], [4, 229, 32], [1, 270, 32], [2, 281, D], [0, 288, D], [1, 293, D], [0, 300, D], [4, 311, D], [1, 316, D], [0, 312, 22], [7, 326, 22], [2, 348, 22], [1, 363, 32], [6, 380, 32], [1, 398, 32], [2, 408, D], [0, 414, D], [1, 419, D]]) m.obj(n, x, y, o); for (const [n, x] of [[1, 240], [4, 250], [0, 258]]) m.obj(n, x, 41, { agua: 1 });
    m.ent("cientista", 12, D, { modo: "trabalha", dir: -1, fala: P("BEM-VINDO À ESTAÇÃO! AQUI AINDA FUNCIONA QUASE TUDO.", "WELCOME TO THE STATION! ALMOST EVERYTHING STILL WORKS HERE.") }).ent("cientista", 40, D, { modo: "aponta", dir: 1, fala: P("O BANDO DE CORITOSSAUROS NADA NO LAGO. ELES SÃO MANSOS.", "THE CORYTHOSAUR HERD SWIMS IN THE LAKE. THEY ARE GENTLE.") }).ent("cientista", 145, D, { modo: "medo", dir: -1, item: 0, fala: P("O CARTÃO ESTÁ NO MEZANINO. SUBA NAS COSTAS DELES!", "THE CARD IS ON THE MEZZANINE. CLIMB ON THEIR BACKS!") }).ent("cientista", 308, D, { modo: "medo", dir: -1, item: 1, fala: P("O SUCHOMIMUS ENTROU PELO TANQUE DE PEIXES!", "THE SUCHOMIMUS CAME IN THROUGH THE FISH TANK!") });
    for (const f of [0, .3, .62]) m.ent("nadador", 80, 33.2 + altMedia("coriton"), { x0: 58, x1: 158, v: .8, fase: f, sup: 34 }); m.ent("sombra", 80, 34, { n: "suchon", x0: 62, x1: 150, fundo: 150, v: 1.1 }).ent("sombra", 330, 34, { n: "suchon", x0: 286, x1: 350, fundo: 140 });
    m.ent("compy", 30, D).ent("compy", 46, 25).ent("posto", 56, D).ent("ptera", 82, 19).ent("corito", 114, D, { x0: 109, x1: 126 }).ent("corito", 136, D, { x0: 128, x1: 144, dir: -1, fase: 300 }).ent("item", 122, 24, { q: 10 }).ent("porta", 149.5, D, { cartao: 1, h: 5 }).ent("posto", 154, D)
      .ent("arrebenta", 178, D, { agua: 34, x0: 167, x1: 187, gatilho: 162, restos: [[170, 31, 2], [174, 30, 3], [179, 31, 2], [183, 30, 2]] }).ent("posto", 196, D).ent("compy", 224, 26).ent("compy", 220, 32).ent("nadador", 236, 30 + altMedia("coriton"), { x0: 230, x1: 268, v: .8, sup: 30.4 }).ent("nadador", 250, 30 + altMedia("coriton"), { x0: 230, x1: 268, v: .8, fase: .5, sup: 30.4 }).ent("posto", 280, D)
      .ent("compy", 298, 26).ent("vapor", 302, D, { per: 180 }).ent("vapor", 318, 22, { per: 170, fase: 60 }).ent("compy", 314, 22).ent("corito", 342, 22, { x0: 340, x1: 341 }).ent("posto", 334, 22)
      .ent("arena", 355, 32, { x0: 351, x1: 403, h: 10, dentro: 90, aberta: 1, chefe: (x, y) => new Fera(x - 9 * T, y, { n: "sucho", chefe: 1, caiu: P("O SUCHOMIMUS DORMIU! A PORTA ABRIU!", "THE SUCHOMIMUS IS ASLEEP! THE DOOR IS OPEN!") }) }).ent("porta", 403.5, 32, { id: "arena", h: 5 }).ent("cientista", 415, D, { modo: "aponta", dir: 1, fala: P("O TELEFÉRICO DALI VAI ATÉ O AVIÁRIO. OBRIGADO!", "THE CABLE CAR OVER THERE GOES TO THE AVIARY. THANK YOU!") });
    m.ents = m.ents.filter(e => !(e.t === "corito" && e.x > 330));
    itens(m, [[27, 25, 11], [44, 25, 0], [54, D, 0], [96, D, 0], [116, 24, 0], [138, 22, 11], [158, D, 7], [176, 28, 11], [200, D, 0], [225, 26, 11], [249, 26, 0], [270, 26, 7], [293, 19, 11], [298, 26, 4], [328, 22, 0], [337, 22, 7], [359, 27, 0], [376, 25, 1], [392, 27, 7]]);
    m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 7. aviário gigante: sobe em zigue-zague até o ninho
  aviario() {
    const W = 150, H = 122, m = new Mapa(W, H, "aviario"), rap = J.camp === "raptor"; m.ini = [5, 112]; m.fim = [140, 36]; m.metas = [[128, 112], [140, 96], [84, 96], [50, 96], [14, 96], [10, 80], [32, 80], [70, 80], [94, 66], [134, 66], [130, 50], [100, 50], [72, 50], [56, 50], [62, 36]];
    // chão da cúpula, com o riacho
    m.terreno([[0, 112], [28, 112], [32, 114], [50, 114], [54, 112], [70, 112]]).terreno([[78, 112], [96, 112], [98, 111], [116, 111], [118, 112], [W, 112]]); m.vau(28, 53, 112, 2).fosso(70, 77, 112);
    // 1.º andar de pontes, para a esquerda
    m.plat(104, 96, 42).plat(66, 96, 26).plat(8, 96, 46); subida(m, rap, 141, 96, 112);
    // 2.º andar, para a direita
    subida(m, rap, 11, 80, 96); m.plat(6, 80, 28).plat(60, 80, 20); if (rap) m.plat(38, 79, 5).plat(48, 78, 6); else m.cipo(32, 62, 74);
    // 3.º andar
    m.plat(90, 66, 48); m.plat(104, 61, 6).plat(118, 61, 6); subida(m, rap, 135, 50, 66);
    // 4.º andar, para a esquerda
    m.plat(98, 50, 42).plat(50, 50, 24); if (rap) m.plat(78, 49, 5).plat(88, 48, 5); else m.cipo(72, 100, 44); if (rap) m.plat(50, 46, 4).plat(44, 43, 5).plat(45, 39, 4); else subida(m, rap, 53, 36, 50);
    // topo: o ninho
    m.bloco(50, 36, 74, 2).plat(124, 36, 26).plat(71, 33, 6).plat(96, 33, 6); for (let x = 54; x < 124; x += 14) m.cabo(x, 0, 36); for (const [x, y] of [[110, 96], [128, 96], [72, 96], [86, 96], [20, 96], [42, 96], [64, 80], [76, 80], [96, 66], [114, 66], [130, 66], [104, 50], [126, 50], [56, 50], [68, 50], [130, 36], [144, 36]]) m.cabo(x, 0, y);
    for (const [n, x, y, o] of [[0, 9, 112], [7, 15, 112], [0, 24, 112], [4, 40, 114], [0, 56, 112, { frente: 1 }], [7, 64, 112], [0, 82, 112], [1, 90, 112], [0, 100, 111], [6, 107, 111], [2, 114, 111], [0, 122, 112], [0, 132, 112, { frente: 1 }], [2, 146, 112], [1, 120, 96], [6, 76, 96], [4, 30, 96], [1, 16, 80], [6, 72, 80], [4, 100, 66], [1, 124, 66], [4, 108, 50], [6, 120, 50], [1, 62, 50], [4, 60, 36], [4, 114, 36], [0, 88, 36], [6, 130, 36]]) m.obj(n, x, y, o);
    m.ent("cascata", 74, 121, { y0: 0, w: 5 }).ent("cascata", 41, 114, { y0: 52, w: 4 }).ent("cascata", 145, 112, { y0: 20, w: 3 }).ent("cascata", 18, 112, { y0: 0, w: 2 });
    m.ent("quebra", 72, 112, { w: 3 }).ent("quebra", 76, 111, { w: 3 }).ent("elevador", 103, 96, { dx: -10, w: 4, per: 300 }).ent("quebra", 63.5, 96, { w: 3 }).ent("quebra", 59.5, 95, { w: 3 }).ent("quebra", 55.6, 96, { w: 3 }).ent("elevador", 85, 80, { dy: -14, w: 5, per: 420 });
    m.ent("compy", 22, 112).ent("compy", 48, 114).ent("ptera", 60, 101).ent("cientista", 34, 112 + 2, { modo: "nada_" }).ent("ptera", 104, 100).ent("posto", 128, 112).ent("compy", 118, 96).ent("ptera", 75, 86).ent("ptera", 30, 86).ent("posto", 14, 96).ent("ptera", 19, 68).ent("posto", 66, 80).ent("compy", 112, 66).ent("ptera", 122, 54).ent("posto", 130, 66).ent("quetzv", 90, 60, { x0: 86, x1: 148, y0: 44, y1: 68, per: 420 }).ent("ptera", 116, 38).ent("posto", 56, 50)
      .ent("arena", 60, 36, { x0: 60, x1: 116, aberta: 1, dentro: 150, chefe: (x, y) => new Chifrudo(x - 31 * T, y, { caiu: P("O HÍBRIDO DORMIU EM CIMA DO PRÓPRIO JANTAR!", "THE HYBRID FELL ASLEEP ON ITS OWN DINNER!") }) });
    m.ents = m.ents.filter(e => e.modo !== "nada_"); m.ent("cientista", 12, 112, { modo: "medo", dir: 1, item: 0, fala: P("A SAÍDA É LÁ NO ALTO. SUBA PELAS PONTES!", "THE EXIT IS AT THE TOP. CLIMB THE BRIDGES!"), ...R_ });
    itens(m, [[40, 111, 11], [64, 112, 0], [92, 112, 7], [110, 111, 0], [98, 92, 11], [88, 96, 0], [70, 96, 7], [24, 96, 1], [8, 80, 11], [47, 78, 11], [62, 80, 0], [107, 61, 11], [121, 61, 0], [128, 66, 7], [112, 50, 0], [86, 47, 11], [70, 50, 0], [58, 36, 7], [74, 33, 0], [99, 33, 1]]);
    guardas(m, [[60, 112], [120, 112, 1], [112, 96], [28, 96], [70, 80, 1], [108, 66], [106, 50, 1]]); carne(m, [[24, 112], [66, 112], [126, 112], [86, 96], [18, 96], [28, 80], [76, 80], [116, 66], [126, 50], [60, 50], [74, 33], [99, 33]]);
    m.ent("saida"); return m;
  }
});
Object.assign(CRIAR, {
  colosso: e => new Colosso(e.X, e.Y, e), nadador: e => new Nadador(e.X, e.Y, e), pasto: e => new Pastando(e.X, e.Y, e), manso: e => new Manso(e.X, e.Y, e), corito: e => new Corito(e.X, e.Y, e), fera: e => new Fera(e.X, e.Y, e), raptor: e => new RaptorN(e.X, e.Y, e), ptera: e => new Ptera(e.X, e.Y), manada: e => new Manada(e.X, e.Y, e),
  anquilo: e => new Anquilo(e.X, e.Y, e), maquina: e => new Maquina(e.X, e.Y, e), dimetro: e => new Dimetro(e.X, e.Y, e), espreita: e => new Espreita(e.X, e.Y, e), arrebenta: e => new Arrebenta(e.X, e.Y, e), sombra: e => new Sombra(e.X, e.Y, e), cascata: e => new Cascata(e.X, e.Y, e), quetzv: e => new QuetzV(e.X, e.Y, e), aviso: e => new Aviso(e.X, e.Y, e),
  salam: e => new Salam(e.X, e.Y, e), lacraia: e => new Lacraia(e.X, e.Y), besouro: e => new Besouro(e.X, e.Y), libelula: e => new Libelula(e.X, e.Y), mosca: e => { const l = new Libelula(e.X, e.Y); l.mosca = 1; return l; }, pterinho: e => new Pterinho(e.X, e.Y), cogumelo: e => new Cogumelo(e.X, e.Y), troodon: e => new Troodon(e.X, e.Y, e), gerador: e => new Gerador(e.X, e.Y, e)
});
