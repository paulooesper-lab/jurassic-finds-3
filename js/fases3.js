// Fases 8 a 14. Algumas continuam em outro lugar (m.depois): rio > pedras; base > doca > fuga de bote
"use strict";
Object.assign(FASES, {
  rio2: { ...FASES.rio, de: "rio", musica: "templo", dica: P("O BOTE FICOU. DAQUI É A PÉ: ESCALE PELAS PEDRAS CLARAS ATÉ O TEMPLO.", "THE BOAT STAYS HERE. CLIMB THE PALE STONES UP TO THE TEMPLE.") }, doca: { ...FASES.base, de: "base", musica: "fuga", dica: P("O TETO ESTÁ CEDENDO. NÃO PARE DE CORRER!", "THE CEILING IS GIVING WAY. KEEP RUNNING!") }, fuga: { ...FASES.base, de: "base", musica: "final", dica: P("DIREITA ACELERA. PULE AS ONDAS QUE ELE FAZ!", "RIGHT SPEEDS UP. JUMP THE WAVES IT MAKES!") }
});
Object.assign(CONSTRUIR, {
  // ---------------------------------------------------------------- 8. garagem abandonada
  // silêncio e vultos no teto > subsolo escuro com o cartão > elevador de carros > valas > emboscada > o mutante arromba a parede
  garagem() {
    const W = 372, H = 60, m = new Mapa(W, H, "garagem"), rap = J.camp === "raptor"; m.bloco(0, 0, W, H); m.ini = [4, 34]; m.fim = [364, 36]; m.metas = [[44, 34], [98, 31, "cartao"], [117, 40], [132, 24], [168, 24], [204, 36, "arena"], [232, 36]];
    // entrada e rampa
    m.vazio(1, 21, 46, 13).vazio(47, 23, 14, 17); m.terreno([[46, 34], [58, 40]]);
    // subsolo
    m.vazio(58, 27, 52, 13).vazio(110, 35, 5, 5);
    // poço do elevador de carros e oficina de cima
    m.vazio(115, 12, 14, 28).vazio(129, 12, 42, 12).vazio(138, 24, 7, 12).vazio(153, 24, 5, 12); m.fosso(138, 144, 24).fosso(153, 157, 24); m.espinho(138, 144, 35).espinho(153, 157, 35);
    if (rap) m.plat(140, 22, 3); else m.cipo(136, 147, 19);
    // descida e salão da emboscada
    m.vazio(171, 12, 14, 24).terreno([[171, 24], [183, 36]]).vazio(183, 14, 43, 22).vazio(226, 31, 5, 5); m.plat(192, 32, 6).plat(210, 32, 6).plat(201, 28, 6);
    // corredor da fuga
    m.vazio(231, 20, 109, 16).vazio(262, 36, 4, 12).vazio(290, 36, 4, 12).vazio(318, 36, 4, 12).fosso(262, 265, 36).fosso(290, 293, 36).fosso(318, 321, 36); m.plat(272, 33, 4).plat(300, 33, 5); m.vazio(340, 28, 3, 8).vazio(343, 24, 28, 12);
    for (const [n, x, y, o] of [[0, 9, 34], [1, 13, 34], [2, 22, 34], [4, 31, 34], [7, 37, 34], [0, 43, 34], [6, 66, 40], [7, 75, 40], [1, 104, 40], [0, 108, 40], [4, 131, 24], [1, 134, 24], [7, 149, 24], [0, 161, 24], [4, 167, 24], [0, 188, 36], [1, 222, 36], [7, 236, 36], [0, 247, 36], [1, 256, 36], [4, 270, 36], [0, 281, 36], [7, 286, 36], [1, 298, 36], [4, 308, 36], [0, 314, 36], [7, 328, 36], [2, 350, 36], [0, 358, 36]]) m.obj(n, x, y, o);
    sobre(m, 2, 84, 40); sobre(m, 6, 95, 40); m.plat(88, 33, 6).plat(95, 31, 9).plat(80, 34, 5); m.plat(26, 30, 6).plat(34, 28, 5);
    for (const [x, y] of [[18, 21], [40, 21], [70, 27], [90, 27], [104, 27], [142, 12], [156, 12], [195, 14], [215, 14], [244, 20], [268, 20], [296, 20], [326, 20]]) m.obj(5, x, y, { topo: 1 });
    for (const [x, y] of [[30, 25], [38, 25], [64, 31], [78, 31], [102, 31], [148, 16], [162, 16], [176, 20]]) { m.plat(x - 2, y, 4); m.ent("vulto", x, y); }
    m.ent("aviso", 16, 34, { txt: P("SILÊNCIO DEMAIS. ALGUMA COISA SE MEXEU NO TETO...", "TOO QUIET. SOMETHING MOVED ON THE CEILING...") }).ent("cientista", 28, 34, { modo: "medo", dir: 1, item: 0, fala: P("SHHH... ELES ESTÃO NO TETO. O CARTÃO FICOU NO SUBSOLO.", "SHHH... THEY ARE ON THE CEILING. THE CARD IS IN THE BASEMENT."), ...R_ })
      .ent("apagao", 62, 40, { x0: 60, x1: 108 }).ent("item", 98, 31, { q: 10 }).ent("porta", 110.5, 40, { cartao: 1, h: 5 }).ent("posto", 114, 40).ent("elevador", 122, 40, { dy: -16, w: 6, per: 420 }).ent("posto", 132, 24).ent("vapor", 148, 24, { per: 160 }).ent("vapor", 164, 24, { per: 170, fase: 70 }).ent("posto", 170, 24)
      .ent("arena", 184, 36, { x0: 184, x1: 226, aberta: 1, dentro: 120, musica: "garagemA", chefe: (x, y) => new Bando(x - 20 * T, y, { ondas: [[1, 2], [2, 3], [2, 3, 3]][J.dif] }) }).ent("porta", 226.5, 36, { id: "arena", h: 5 }).ent("posto", 234, 36)
      .ent("volta", 246, 36, { atras: 14 }).ent("comporta", 341, 36, { h: 8 }).ent("cientista", 354, 36, { modo: "aponta", dir: 1, fala: P("TEM UM BOTE AMARELO NO RIO, LOGO ALI FORA!", "THERE IS A YELLOW BOAT ON THE RIVER, RIGHT OUTSIDE!"), ...R_ });
    for (const x of [258, 274, 284, 304, 312, 330]) m.ent("pedra", x, 21, { raio: 40 });
    itens(m, [[29, 30, 11], [36, 28, 0], [50, 36, 7], [82, 34, 0], [91, 33, 1], [102, 31, 11], [122, 24, 0], [146, 24, 1], [160, 24, 7], [194, 32, 0], [204, 28, 5], [213, 32, 7], [232, 36, 0], [274, 33, 11], [302, 33, 7], [348, 36, 11], [168, 24, 4]]);
    guardas(m, [[30, 34], [74, 40, 1], [100, 40], [150, 24], [166, 24, 1]]); carne(m, [[36, 28], [82, 34], [98, 31], [132, 24], [170, 24], [204, 28], [232, 36], [350, 36]]);
    m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 9. rio das pedras: o bote amarelo e o Espinossauro preto
  rio() {
    // r reta, p pedra, s pedra pontuda, t tora, b boia, g ponte com cipós, q queda d'água, a gasolina, k kit, d dardos, e medalha, v Pteranodon, E começa o Espinossauro
    const S = "rrrparrtrgrdrsrraq" + "rrprrgrdrrvrraq" + "rrtrrprrkrdrsrarq" + "rErrarrprrrtrrraq" + "rrgrrarrsrrkrrprrarq" + "rrtrrdrragrrrprrkrrarr";
    const drops = (S.match(/q/g) || []).length, m = new Mapa(16 + S.length * 11 + 70, 22 + drops * 4, "rio"); m.rio = true; m.fuga = "bote"; m.depois = "rio2"; m.quedas = []; m.solta = 640; let x = 0, y = 15, i = 0; const pts = [[0, 15]], reta = n => { x += n; pts.push([x, y]); }; reta(16); m.ini = [16, 15];
    for (const t of S) {
      const a = x; i++; if (t === "q") { reta(7); y += 4; m.quedas.push([x, y - 4, y]); pts.push([x, y]); reta(6); continue; } reta(10); const it = (dy, q) => m.ent("item", a + 5, y - dy, { q });
      switch (t) { case "p": m.ent("obst", a + 5, y, { n: 0, w: 14, h: 20 }); break; case "s": m.ent("obst", a + 5, y, { n: 7, w: 12, h: 26 }); break; case "t": m.ent("obst", a + 6, y, { n: 1, w: 24, h: 14, vx: -.3 }); break; case "g": m.ent("obst", a + 5, y - 1.2, { n: 5, w: 30, alto: 1, galho: 1, arte: "galho" }); break; case "b": m.ent("obst", a + 5, y, { n: 2, w: 8, h: 26 }); break; case "a": it(i % 2 ? 1 : 3, 8); break; case "k": it(1, 7); break; case "d": it(1, 0); break; case "e": it(4, 11); break; case "v": m.ent("ptera", a + 9, y - 7); break; case "E": m.ent("caca", a, y, { n: "espinop" }); break; }
    }
    reta(60); m.terreno(pts); m.fim = [x - 34, y]; m.obj(3, x - 27, y + .3).obj(3, x - 20, y + .3).obj(4, x - 24, y + 1).obj(0, x - 14, y + .5).obj(7, x - 9, y + .5); m.ent("cais", x - 30, y); return m;
  },
  // as pedras do rio: escalar ao lado da cachoeira até o alto
  rio2() {
    const W = 132, H = 116, m = new Mapa(W, H, "rio"); m.ini = [5, 104]; m.fim = [122, 24]; m.pegaCor = "#b8a888"; m.metas = [[40, 96], [64, 82], [104, 68], [62, 56], [40, 44], [86, 36], [118, 24]];
    m.agua(0, W - 1, 106).terreno([[0, 114], [W, 114]]).plat(0, 104, 12).plat(15, 103, 5).plat(23, 101, 5);
    const parede = (x, y0, y1, w) => { m.painel(x - 1, y0 - 1, (w || 3) + 2, y1 - y0 + 2); m.escalar(x, y0 - 1, y1, w || 3); };
    m.bloco(33, 96, 27, 20); parede(30, 96, 103);
    m.bloco(60, 82, 72, 34); parede(57, 82, 95);
    m.bloco(100, 68, 32, 14); parede(97, 68, 81);
    m.plat(90, 65, 7).plat(80, 62, 7); m.bloco(54, 56, 20, 4); m.plat(46, 53, 5); m.painel(41, 43, 7, 14); m.escalar(42, 43, 54, 4); m.bloco(28, 44, 14, 3); m.plat(45, 41, 6).plat(54, 39, 6).plat(64, 38, 6);
    m.bloco(74, 36, 28, 4); parede(103, 24, 35); m.plat(102, 36, 3); m.bloco(107, 24, 25, 44); m.plat(92, 32, 5);
    for (const [n, x, y, o] of [[4, 6, 107], [4, 17, 107], [0, 46, 96], [7, 54, 96], [0, 70, 82], [7, 84, 82], [0, 92, 82], [0, 108, 68], [7, 116, 68], [0, 58, 56], [0, 33, 44], [7, 82, 36], [0, 96, 36], [0, 112, 24], [7, 126, 24]]) m.obj(n, x, y, o); for (const [x, y] of [[62, 60], [70, 60], [34, 47], [82, 40], [94, 40]]) m.obj(5, x, y, { topo: 1 });
    m.ent("cascata", 51.5, 96, { y0: 56, w: 5, lado: 1 }).ent("cascata", 76.5, 82, { y0: 56, w: 5, lado: -1 }).ent("cascata", 24, 106.6, { y0: 0, w: 4 });
    m.ent("espreita", 20, 106, { n: "espinop", x0: 6, x1: 31, fundo: 96, per: .7 }).ent("compy", 48, 96).ent("posto", 42, 96).ent("ptera", 70, 88).ent("raptor", 76, 82, { fraco: 1 }).ent("compy", 92, 82).ent("posto", 104, 68).ent("ptera", 84, 52).ent("quebra", 76, 59, { w: 3 }).ent("compy", 64, 56).ent("posto", 60, 56).ent("pterinho", 37, 44).ent("pterinho", 68, 38).ent("posto", 80, 36).ent("ptera", 104, 20).ent("quetzv", 90, 40, { x0: 28, x1: 100, y0: 30, y1: 46, per: 460 });
    for (const [x, y] of [[31, 82], [58, 70], [98, 54], [44, 28], [104, 12]]) m.ent("pedra", x, y, { raio: 26, volta: 1 });
    itens(m, [[9, 104, 0], [25, 101, 11], [38, 96, 0], [66, 82, 7], [88, 82, 0], [112, 68, 1], [93, 65, 11], [83, 62, 0], [72, 56, 7], [30, 44, 11], [48, 41, 0], [68, 38, 0], [94, 32, 11], [84, 36, 7], [114, 24, 0]]);
    m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 10. templo: subir as ruínas, pegar o ovo, enfrentar a mãe e descer até a chocadeira
  templo() {
    const W = 306, H = 96, m = new Mapa(W, H, "templo"), rap = J.camp === "raptor"; m.ini = [4, 78]; m.fim = [298, 70]; m.pegaCor = "#c8b478"; m.metas = [[40, 78], [90, 66], rap ? [104, 52] : [102, 52], [116, 38], [160, 38], [206, 44], [246, 68], [266, 70], [284, 70, "ovo"]];
    const parede = (x, y0, y1, w) => { m.painel(x - 1, y0 - 1, (w || 3) + 2, y1 - y0 + 2); m.escalar(x, y0 - 1, y1, w || 3); };
    m.terreno([[0, 78], [26, 78]]).terreno([[36, 78], [50, 78]]); m.fosso(26, 35, 78);
    // a escadaria da pirâmide
    m.bloco(50, 75, 10, 21).bloco(60, 72, 10, 24).bloco(70, 69, 10, 27).bloco(80, 66, 32, 30); m.plat(54, 70, 5).plat(64, 66, 6).plat(73, 62, 6); m.espinho(66, 68, 71).espinho(92, 95, 65); m.vazio(92, 66, 4, 1); m.espinho(92, 95, 66);
    // o grande paredão
    m.bloco(112, 38, 90, 58); m.painel(92, 37, 20, 29); m.plat(99, 52, 7); if (rap) { m.plat(106, 62, 5).plat(99, 58, 5).plat(107, 48, 4).plat(100, 44, 5).plat(107, 41, 4); } else { m.escalar(107, 51, 65, 3); m.escalar(97, 40, 51, 3); m.plat(100, 41, 5).plat(106, 40, 5); }
    // o alto, com o ninho
    m.plat(134, 34, 6).plat(172, 34, 6);
    // descida do outro lado
    for (let k = 0; k < 5; k++) m.bloco(202 + k * 10, 44 + k * 6, 10, 60); m.fosso(252, 262, 70); m.terreno([[263, 70], [W, 70]]); if (rap) m.plat(256, 69, 3); else m.cipo(250, 264, 62); m.plat(208, 41, 4).plat(228, 53, 4); m.bloco(288, 48, 3, 17);
    for (const [n, x, y, o] of [[0, 7, 78], [4, 13, 78], [1, 20, 78], [0, 40, 78], [2, 46, 78], [4, 57, 75], [2, 63, 72], [0, 78, 69], [0, 86, 66], [2, 99, 66], [1, 104, 66], [2, 114, 38], [0, 120, 38], [0, 126, 38], [0, 186, 38], [4, 192, 38], [2, 198, 38], [4, 209, 44], [0, 219, 50], [4, 226, 56], [2, 239, 62], [0, 249, 68], [0, 266, 70], [4, 274, 70], [2, 281, 70], [0, 293, 70], [1, 302, 70]]) m.obj(n, x, y, o); sobre(m, 1, 142, 38); sobre(m, 1, 179, 38);
    for (const [x, y] of [[23, 60], [56, 60], [74, 54], [102, 56], [290, 65]]) m.obj(5, x, y, { topo: 1 });
    m.ent("cascata", 31, 96, { y0: 30, w: 7 }).ent("cascata", 94, 66, { y0: 37, w: 3 }).ent("cascata", 257, 96, { y0: 40, w: 8 }).ent("cascata", 213, 50, { y0: 44, w: 2, lado: -1 });
    m.ent("quebra", 28, 78, { w: 3 }).ent("quebra", 32, 77, { w: 3 }).ent("compy", 16, 78).ent("cientista", 11, 78, { modo: "aponta", dir: 1, item: 0, fala: P("O OVO DO QUETZALCOATLUS ESTÁ NO ALTO. TRAGA ELE PARA A CHOCADEIRA!", "THE QUETZALCOATLUS EGG IS AT THE TOP. BRING IT TO THE INCUBATOR!"), ...R_ }).ent("posto", 42, 78).ent("troodon", 56, 75).ent("compy", 74, 69).ent("troodon", 84, 66).ent("posto", 89, 66).ent("ptera", 100, 46)
      .ent("posto", 117, 38).ent("ninho", 160, 38).ent("arena", 124, 38, { x0: 130, x1: 192, aberta: 1, dentro: 40, quando: () => !!J.ovo, chefe: (x, y) => new Quetz(x - 10 * T, y, { caiu: P("ELA DORMIU. LEVE O OVO ATÉ A CHOCADEIRA!", "SHE IS ASLEEP. TAKE THE EGG TO THE INCUBATOR!") }) })
      .ent("posto", 204, 44).ent("troodon", 216, 50).ent("raptor", 236, 62, { fraco: 1 }).ent("quetzv", 230, 50, { x0: 206, x1: 262, y0: 38, y1: 66, per: 400 }).ent("posto", 248, 68).ent("troodon", 270, 70).ent("compy", 276, 70).ent("chocadeira", 284, 70, { id: "ovo", ...R_ }).ent("porta", 289.5, 70, { id: "ovo", h: 5, ...R_ });
    for (const [x, y] of [[53, 58], [64, 55], [76, 52], [108, 40], [212, 34], [232, 46]]) m.ent("pedra", x, y, { raio: 30 });
    itens(m, [[18, 78, 0], [30, 73, 11], [47, 78, 0], [56, 70, 11], [67, 66, 0], [75, 62, 7], [97, 66, 1], [102, 52, 0], [122, 38, 7], [137, 34, 0], [175, 34, 1], [142, 34, 5], [196, 38, 7], [210, 41, 11], [222, 50, 0], [230, 53, 11], [258, 63, 11], [268, 70, 0], [279, 70, 7]]);
    guardas(m, [[44, 78], [66, 72], [100, 66, 1], [122, 38], [222, 50], [242, 62, 1], [274, 70]]); carne(m, [[18, 78], [56, 70], [88, 66], [102, 52], [122, 38], [175, 34], [206, 44], [248, 68], [282, 70]]);
    m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 11. pântano: salamandras, enguias, pterossauros pequenos e cogumelos de mola
  pantano() {
    const W = 424, F = 34, m = new Mapa(W, 48, "pantano"), rap = J.camp === "raptor"; m.ini = [4, F]; m.fim = [417, F]; m.metas = [[62, F], [116, F], [198, F], [212, F], [286, F], [328, F], [366, 21], [392, F]];
    m.terreno([[0, F], [18, F], [20, 35], [40, 35], [42, F], [66, F]]).terreno([[66, 45], [112, 45]]).terreno([[112, F], [202, F]]).terreno([[208, F], [230, F], [232, 35], [262, 35], [264, F], [290, F]]).terreno([[290, 45], [324, 45]]).terreno([[324, F], [W, F]]);
    m.vau(19, 41, F, 1).agua(66, 111, 36).vau(231, 263, F, 1).agua(290, 323, 36).fosso(202, 207, F);
    // 1. lama rasa. 2. canal fundo com as toras que andam
    m.plat(26, 31, 5).plat(34, 29, 5); m.ent("elevador", 70, 35, { dx: 8, w: 5, per: 320 }).ent("elevador", 89, 35, { dx: 5, w: 5, per: 260 }).ent("elevador", 105, 35, { dx: 4, w: 5, per: 240 });
    m.plat(82, 33, 4).plat(98, 33, 4); // dois troncos presos no meio do canal
    // 3. campo de cogumelos: os galhos altos só com a mola
    for (const x of [126, 146, 168, 186]) m.ent("cogumelo", x, F); m.plat(130, 25, 7).plat(150, 24, 8).plat(172, 24, 7).plat(160, 28, 5);
    // 4. poça das vermelhas. 5. canal das tábuas podres
    for (let k = 0; k < 7; k++) m.ent("quebra", 293 + k * 4.6, 35 - (k % 3 === 1 ? 1 : 0), { w: 3 });
    // 6. a passarela alta: alavanca no alto da árvore, portão embaixo
    m.ent("cogumelo", 346, F); m.plat(350, 26, 6).plat(357, 23, 5).plat(363, 21, 7); m.bloco(384, 14, 3, 15);
    for (const [n, x, y, o] of [[2, 9, F], [0, 14, F], [1, 23, 35], [0, 31, 35, { frente: 1 }], [2, 46, F], [0, 52, F], [7, 57, F], [4, 64, F], [4, 113, F], [0, 118, F], [2, 123, F], [1, 134, F], [0, 141, F, { frente: 1 }], [2, 154, F], [0, 160, F], [1, 174, F], [2, 180, F], [0, 192, F, { frente: 1 }], [4, 200, F], [4, 210, F], [2, 216, F], [0, 226, F], [6, 246, 35], [0, 238, 35], [0, 256, 35, { frente: 1 }], [2, 270, F], [1, 278, F], [4, 288, F], [4, 326, F], [0, 332, F], [2, 339, F], [0, 354, F], [2, 366, F], [1, 374, F], [0, 380, F, { frente: 1 }], [2, 392, F], [0, 400, F], [1, 407, F], [2, 413, F]]) m.obj(n, x, y, o);
    for (const [x, y] of [[132, 26], [153, 25], [175, 25], [359, 24], [366, 22]]) m.obj(5, x, y, { topo: 1 }); for (const [n, x] of [[0, 74], [6, 88], [1, 104], [0, 300], [1, 314]]) m.obj(n, x, 45, { agua: 1 });
    m.ent("salam", 28, 35).ent("salam", 38, 35).ent("libelula", 34, 26).ent("pterinho", 46, 27).ent("salam", 54, F).ent("posto", 61, F).ent("espreita", 90, 36, { n: "enguia", x0: 68, x1: 110, fundo: 40 }).ent("espreita", 76, 36, { n: "enguia", x0: 68, x1: 110, fundo: 56, per: .7 }).ent("sombra", 80, 36, { n: "enguia", x0: 60, x1: 116, fundo: 80 }).ent("posto", 116, F)
      .ent("salam", 136, F).ent("pterinho", 154, 24).ent("salam", 164, F, { verm: 1 }).ent("pterinho", 180, 27).ent("salam", 182, F).ent("aviso", 122, F, { txt: P("PULE EM CIMA DO COGUMELO!", "JUMP ON THE MUSHROOM!") }).ent("quebra", 205, F, { w: 4 }).ent("posto", 212, F).ent("salam", 236, 35, { verm: 1 }).ent("salam", 243, 35, { verm: 1, dir: 1 }).ent("salam", 252, 35, { verm: 1 }).ent("salam", 259, 35).ent("libelula", 248, 27).ent("pterinho", 270, 27).ent("salam", 280, F).ent("posto", 286, F)
      .ent("espreita", 300, 36, { n: "enguia", x0: 292, x1: 322, fundo: 40 }).ent("espreita", 316, 36, { n: "enguia", x0: 292, x1: 322, fundo: 52, per: .8 }).ent("pterinho", 339, 27).ent("posto", 328, F).ent("salam", 336, F, { verm: 1 }).ent("alavanca", 367, 21, { id: "lodo" }).ent("porta", 385.5, F, { id: "lodo", h: 5 }).ent("salam", 356, F).ent("salam", 372, F, { verm: 1 }).ent("salam", 378, F, { verm: 1 }).ent("aviso", 380, F, { txt: P("A ALAVANCA ESTÁ NO ALTO DA ÁRVORE.", "THE LEVER IS UP IN THE TREE.") }).ent("pterinho", 392, 27).ent("salam", 398, F).ent("salam", 408, F, { verm: 1 });
    itens(m, [[12, F, 0], [28, 31, 11], [36, 29, 0], [58, F, 7], [84, 33, 11], [100, 33, 0], [114, F, 0], [133, 25, 0], [154, 24, 11], [162, 28, 1], [175, 24, 7], [196, F, 0], [222, F, 0], [246, 31, 11], [274, F, 7], [284, F, 0], [309, 30, 11], [330, F, 0], [352, 26, 7], [365, 21, 1], [390, F, 0], [404, F, 11]]);
    guardas(m, [[50, F], [120, F, 1], [158, F], [196, F], [220, F, 1], [276, F], [334, F], [396, F]]); carne(m, [[36, 29], [60, F], [84, 33], [118, F], [154, 24], [196, F], [214, F], [286, F], [330, F], [352, 26], [390, F]]);
    if (rap) m.metas[6] = [366, 21]; m.metas[6].push("lodo"); m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 12. debaixo d'água
  // enseada > jardim dos Elasmossauros > cânion do Dunkleosteus com o portão > corrente com a tartaruga > respirar > mar aberto do Mosassauro
  mar() {
    const m = new Mapa(300, 48, "mar"); m.nado = true; m.nivel = 8; m.ini = [7, 10]; m.fim = [286, 9]; m.correntes = []; m.metas = [[64, 22], [128, 22, "mar"], [168, 26], [214, 20], [284, 12]];
    m.bloco(0, 3, 3, 45).terreno([[3, 20], [14, 20], [18, 24], [32, 24], [38, 30], [70, 30]]).bloco(30, 14, 6, 3).bloco(48, 18, 4, 3); // enseada e jardim
    m.terreno([[70, 30], [76, 36], [92, 36]]).terreno([[92, 40], [97, 40]]).terreno([[97, 34], [112, 34]]).terreno([[112, 40], [117, 40]]).terreno([[117, 34], [126, 34], [130, 38], [138, 38]]); m.bloco(78, 5, 42, 9).bloco(86, 14, 5, 7).bloco(103, 14, 5, 6).bloco(120, 5, 3, 14).bloco(123, 27, 10, 2); // cânion
    m.bloco(138, 5, 6, 23).bloco(138, 33, 6, 15).bloco(144, 5, 40, 12).terreno([[144, 36], [190, 36], [202, 24], [212, 24]]); m.correntes.push({ x0: 149, x1: 183, y0: 17, y1: 36, vx: -3.3 }); // portão e corrente
    m.terreno([[212, 24], [226, 38], [274, 38], [284, 28], [300, 28]]).bloco(218, 5, 44, 5).bloco(232, 10, 4, 12).bloco(242, 27, 4, 11).bloco(252, 10, 4, 13).bloco(260, 28, 3, 10); // mar aberto
    for (const [n, x, y, o] of [[0, 5, 20], [1, 10, 20], [2, 15, 21], [0, 23, 24], [4, 28, 24], [7, 34, 26], [0, 41, 30], [1, 45, 30], [0, 49, 30], [6, 55, 30], [0, 60, 30], [1, 64, 30], [2, 68, 30], [0, 79, 36], [1, 84, 36], [2, 89, 36], [7, 94.5, 40], [1, 100, 34], [0, 105, 34], [4, 110, 34], [2, 114.5, 40], [0, 120, 34], [1, 135, 38], [4, 127, 27], [0, 147, 36], [1, 153, 36], [2, 159, 36], [0, 166, 36], [1, 173, 36], [0, 180, 36], [2, 187, 36], [0, 206, 24], [1, 210, 24], [2, 228, 38], [0, 235, 38], [6, 248, 38], [1, 239, 38], [0, 256, 38], [7, 266, 38], [1, 272, 38], [0, 289, 28], [1, 296, 28]]) m.obj(n, x, y, o);
    for (const x of [17, 44, 66, 88, 118, 160, 208, 230, 258, 292]) m.obj(x % 2, x, m.chao(x, 19) + 1.6, { frente: true }); for (const [x, y] of [[33, 17], [82, 14], [96, 14], [112, 14], [150, 17], [164, 17], [178, 17], [226, 10], [246, 10]]) m.obj(5, x, y, { topo: 1 });
    m.plat(20, 16, 6).plat(190, 19, 5); m.obj(3, 288, 9, { f: "rio" }).obj(4, 291, 12, { f: "rio" }); m.plat(285, 9, 8, "nada");
    m.ent("item", 12, 14, { q: 0 }).ent("item", 22, 15, { q: 11 }).ent("ar", 27, 24).ent("elasmo", 46, 25, { x0: 40, x1: 56 }).ent("item", 50, 17, { q: 7 }).ent("elasmo", 62, 20, { x0: 52, x1: 70, dir: 1 }).ent("ar", 58, 30, { h: 8 }).ent("item", 66, 27, { q: 0 }).ent("posto", 72, 32).ent("sombra", 40, 8, { n: "mosa", x0: 10, x1: 76, fundo: 230, v: 1.1 })
      .ent("dunk", 84, 28, { x0: 79, x1: 97 }).ent("item", 94.5, 39, { q: 11 }).ent("ar", 95, 40, { h: 9 }).ent("item", 100, 28, { q: 1 }).ent("dunk", 108, 27, { x0: 98, x1: 117 }).ent("item", 114.5, 39, { q: 7 }).ent("ar", 119, 34, { h: 8 }).ent("alavanca", 129, 27, { id: "mar" }).ent("dunk", 128, 22, { x0: 124, x1: 135 }).ent("item", 135, 14, { q: 11 }).ent("item", 133, 37, { q: 0 }).ent("porta", 140.5, 33, { id: "mar", h: 5 }).ent("posto", 134, 38)
      .ent("ar", 146, 36, { h: 6 }).ent("tarta", 147.5, 27, { rota: [[153, 25], [161, 31], [169, 23], [177, 29], [187, 27]] }).ent("item", 165, 33, { q: 11 }).ent("item", 186, 24, { q: 7 }).ent("item", 189, 34, { q: 0 }).ent("ar", 189, 36, { h: 9 }).ent("posto", 206, 24).ent("item", 192, 17, { q: 7 }).ent("item", 194, 17, { q: 4 }).ent("elasmo", 203, 18, { x0: 198, x1: 210 })
      .ent("mosa", 0, 0, { zonas: [[218, 270, 10, 37]] }).ent("tarta", 213, 21, { livre: 1, x1: 268 }).ent("item", 234, 24, { q: 11 }).ent("item", 244, 18, { q: 7 }).ent("item", 254, 26, { q: 11 }).ent("ar", 270, 38, { h: 12 }).ent("item", 280, 24, { q: 11 }).ent("saida");
    return m;
  },
  // ---------------------------------------------------------------- 13. cemitério dos gigantes: o lugar mais escuro da ilha
  cemiterio() {
    const W = 396, F = 34, m = new Mapa(W, 48, "cemiterio"), rap = J.camp === "raptor"; m.ini = [4, F]; m.fim = [389, F]; m.metas = [[52, F], [112, F], [176, F], [212, F], [256, F], [318, F]];
    m.terreno([[0, F], [22, F], [24, 33], [40, 33], [42, F], [58, F]]).terreno([[58, 41], [106, 41]]).terreno([[106, F], [180, F]]).terreno([[180, 41], [208, 41]]).terreno([[208, F], [230, F], [234, 36], [250, 36], [254, F], [W, F]]); m.fosso(58, 105, F).fosso(180, 207, F); m.espinho(58, 105, 40).espinho(180, 207, 40); for (const o of m.objs) if (o.t === "espinho") o.osso = 1;
    // passarela de ossos sobre os espinhos
    m.plat(61, 32, 6).plat(70, 30, 7).plat(80, 31, 5).plat(88, 29, 8).plat(99, 31, 5); m.plat(75, 27, 5).plat(28, 29, 6).plat(12, 30, 5);
    if (rap) m.plat(184, 33, 4).plat(192, 31, 4).plat(200, 33, 4); else { m.cipo(178, 192, 29); m.plat(192, 32, 5); m.cipo(196, 209, 28); }
    sobre(m, 0, 32, 33); sobre(m, 0, 130, F); sobre(m, 6, 150, F); sobre(m, 0, 222, F); sobre(m, 6, 242, 36); m.plat(140, 29, 6).plat(160, 28, 6).plat(236, 29, 5);
    m.plat(272, 30, 6).plat(296, 30, 6);
    for (const [n, x, y, o] of [[4, 8, F], [2, 15, F], [1, 20, F], [4, 38, 33], [2, 46, F], [1, 54, F, { frente: 1 }], [7, 110, F], [4, 116, F], [2, 122, F], [1, 138, F], [2, 144, F], [4, 157, F], [7, 164, F], [2, 171, F], [1, 177, F, { frente: 1 }], [4, 211, F], [2, 217, F], [4, 229, F], [2, 249, 36], [1, 258, F], [2, 268, F], [4, 283, F], [2, 302, F], [1, 314, F], [4, 324, F], [7, 332, F], [0, 342, F], [2, 350, F], [4, 358, F], [1, 368, F], [2, 378, F], [4, 384, F]]) m.obj(n, x, y, o); for (const [x, y] of [[66, 18], [86, 16], [98, 18], [146, 18], [168, 18], [186, 16], [204, 16], [240, 18]]) m.obj(5, x, y, { topo: 1 });
    m.ent("apagao", 124, F, { x0: 118, x1: 174, mudo: 1, txt: P("A NÉVOA ENGOLIU A LUZ. OLHE OS OLHOS NO ESCURO.", "THE FOG SWALLOWED THE LIGHT. WATCH FOR EYES IN THE DARK.") });
    m.ent("mosca", 18, 27).ent("mosca", 34, 26).ent("lacraia", 28, 33).ent("besouro", 44, F).ent("troodon", 50, F, { fraco: 1 }).ent("posto", 53, F).ent("libelula", 70, 24).ent("libelula", 88, 22).ent("mosca", 80, 20).ent("posto", 111, F).ent("besouro", 126, F).ent("lacraia", 135, F).ent("troodon", 148, F, { fraco: 1 }).ent("lacraia", 158, F).ent("troodon", 168, F, { fraco: 1 }).ent("mosca", 154, 26).ent("posto", 176, F)
      .ent("libelula", 190, 22).ent("posto", 212, F).ent("besouro", 226, F).ent("troodon", 238, 36, { fraco: 1 }).ent("troodon", 246, 36, { fraco: 1 }).ent("lacraia", 242, 29).ent("mosca", 236, 24).ent("posto", 257, F)
      .ent("arena", 262, F, { x0: 264, x1: 310, aberta: 1, dentro: 80, musica: "lagarto", chefe: (x, y) => new Fera(x - 8 * T, y, { n: "lagarto", chefe: 1, fim: b => J.novo(new Acaba(b)) }) }).ent("posto", 318, F).ent("mosca", 330, 26).ent("besouro", 338, F).ent("lacraia", 352, F).ent("besouro", 362, F).ent("troodon", 374, F, { fraco: 1 });
    itens(m, [[14, 30, 11], [30, 29, 0], [48, F, 0], [65, 32, 0], [77, 27, 11], [92, 29, 7], [108, F, 0], [130, 31, 11], [142, 29, 0], [162, 28, 1], [174, F, 7], [194, 32, 11], [214, F, 0], [238, 29, 11], [252, F + 1, 7], [260, F, 0], [274, 30, 0], [298, 30, 7], [322, F, 0], [342, 31, 11], [356, F, 0]]);
    guardas(m, [[40, 33], [114, F, 1], [164, F], [220, F], [256, F, 1], [336, F], [360, F, 1]]); carne(m, [[30, 29], [54, F], [77, 27], [112, F], [142, 29], [176, F], [214, F], [255, F], [274, 30], [320, F], [348, F]]);
    m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 14. a base à noite: três chaves, o sinalizador, o helicóptero e a luta final
  base() {
    const W = 344, F = 34, m = new Mapa(W, 50, "base"), rap = J.camp === "raptor"; m.ini = [4, F]; m.fim = [334, F]; m.noite = true; m.luta = [248, 306]; m.acesas = { 2: [[0, -78, 34]], 1: [[8, -30, 14]] }; m.sirenes = []; if (!rap) m.depois = "doca";
    m.metas = [[40, F], [72, 24], [112, F], [142, 42], [172, F], [196, 21], [236, F], [312, F]];
    m.terreno([[0, F], [92, F]]).terreno([[92, 46], [100, 46]]).terreno([[100, F], [128, F]]).terreno([[128, 42], [156, 42]]).terreno([[156, F], [W, F]]); m.fosso(92, 99, F); if (rap) m.plat(94, 33, 3); else m.cipo(90, 102, 28);
    // torre da primeira chave
    m.plat(53, 31, 6).plat(60, 29, 6).plat(68, 27, 5).plat(66, 24, 12); // subsolo da segunda, com escada
    m.bloco(128, F, 8, 2).bloco(148, F, 8, 2); m.vazio(136, F, 12, 8); subida(m, rap, 137, F, 42); m.plat(141, 38, 5); subida(m, rap, 146, F, 42);
    // telhado da terceira
    m.plat(174, 31, 6).plat(181, 29, 6).plat(188, 27, 6).plat(196 - 6, 21, 14).plat(200, 24, 6).plat(206, 30, 6); if (rap) m.plat(184, 24, 4); else m.escada(191, 21, 26);
    for (const [n, x, y, o] of [[2, 8, F], [0, 14, F], [4, 21, F], [5, 27, F], [0, 34, F], [2, 42, F], [1, 48, F], [4, 55, F], [0, 64, F], [2, 76, F], [5, 74, 24], [4, 88, F], [2, 104, F], [0, 110, F], [4, 118, F], [1, 124, F], [1, 131, 42], [0, 152, 42], [2, 160, F], [4, 168, F], [0, 175, F], [2, 186, F], [5, 204, 21], [4, 196, F], [0, 212, F], [2, 220, F], [1, 226, F], [2, 256, F], [0, 270, F], [2, 298, F], [4, 316, F], [2, 324, F]]) m.obj(n, x, y, o);
    m.ent("compy", 18, F).ent("raptor", 32, F, { fraco: 1 }).ent("cientista", 11, F, { modo: "medo", dir: 1, item: 7, fala: P("SÃO TRÊS CHAVES DE ENERGIA. DEPOIS, ACENDA O SINALIZADOR!", "THERE ARE THREE POWER SWITCHES. THEN LIGHT THE BEACON!"), ...R_ }).ent("posto", 44, F).ent("raptor", 60, F).ent("compy", 70, 24).ent("raptor", 84, F).ent("eletrodo", 97, 46, { h: 1 }).ent("posto", 106, F).ent("raptor", 120, F).ent("vapor", 144, 42, { per: 170 }).ent("compy", 150, 42).ent("compy", 134, 42).ent("posto", 162, F).ent("raptor", 182, F).ent("troodon", 200, F).ent("troodon", 208, F).ent("posto", 232, F);
    m.ents = m.ents.filter(e => e.t !== "eletrodo"); if (!rap) m.ent("alavanca", 72, 24, { id: "farol" }).ent("alavanca", 151, 42, { id: "farol" }).ent("alavanca", 196, 21, { id: "farol" }).ent("farol", 240, F, { n: 3 }); else m.ent("arena", 246, F, { x0: 248, x1: 306, aberta: 1, dentro: 90, musica: "final", chefe: (x, y) => new MutanteF(x - 10 * T, y, { caiu: P("ELE CAIU! O PORTÃO ABRIU. VOCÊ ESTÁ LIVRE!", "IT IS DOWN! THE GATE OPENED. YOU ARE FREE!") }) });
    m.ent("gerador", 262, F).ent("gerador", 290, F); m.plat(266, 31, 6).plat(274, 28, 5).plat(280, 31, 6); /* de cima delas a investida passa por baixo */ m.bloco(306, 12, 3, 17); m.ent("porta", 307.5, F, { id: "arena", h: 5 }); m.metas.splice(7, 0, [300, F, "arena"]);
    itens(m, [[24, F, 0], [38, F, 0], [62, 29, 11], [77, 24, 0], [96, 25, 11], [108, F, 7], [143, 38, 11], [154, 42, 1], [166, F, 0], [183, 29, 0], [202, 21, 11], [209, 30, 7], [218, F, 1], [228, F, 0], [230, F, 7], [252, F, 4], [276, F, 0], [302, F, 7], [320, F, 0]]);
    guardas(m, [[22, F], [52, F, 1], [74, 24], [116, F], [132, 42, 1], [166, F], [188, 27], [202, 21, 1], [222, F]]); carne(m, [[38, F], [62, 29], [77, 24], [108, F], [143, 38], [166, F], [209, 30], [230, F], [276, F], [318, F]]);
    m.ent("saida"); return m;
  },
  // por baixo da base: ele está batendo lá em cima e a água está subindo
  doca() {
    const W = 196, H = 46, m = new Mapa(W, H, "base"); m.bloco(0, 0, W, H); m.ini = [4, 26]; m.fim = [187, 34]; m.f1 = "fundo_doca"; m.depois = "fuga"; m.metas = [[44, 26], [84, 32], [128, 32], [162, 34]]; m.acesas = { 2: [[0, -78, 30]] };
    m.vazio(1, 14, 47, 12).vazio(48, 14, 14, 18).terreno([[47, 26], [59, 32]]).vazio(59, 16, 72, 16).vazio(131, 16, 64, 18).terreno([[130, 32], [134, 34]]);
    m.vazio(22, 26, 5, 10).agua(22, 26, 30).vazio(74, 32, 6, 10).agua(74, 79, 35).vazio(96, 32, 12, 10).agua(96, 107, 35).vazio(142, 34, 8, 10).agua(142, 149, 37).fosso(22, 26, 26).fosso(74, 79, 32).fosso(96, 107, 32).fosso(142, 149, 34); m.plat(100, 30, 4).plat(33, 23, 5).plat(66, 28, 6).plat(112, 29, 5).plat(154, 31, 5); m.vazio(172, 34, 24, 12).agua(172, 195, 36).plat(166, 34, 24);
    for (const [n, x, y, o] of [[0, 9, 26], [1, 15, 26], [2, 19, 26], [4, 30, 26], [2, 40, 26], [1, 64, 32], [2, 70, 32], [0, 84, 32], [2, 92, 32], [1, 116, 32], [2, 122, 32], [0, 137, 34], [2, 153, 34], [1, 160, 34], [2, 178, 34]]) m.obj(n, x, y, o);
    m.sirenes = [[12, 15], [34, 15], [54, 15], [72, 17], [90, 17], [110, 17], [126, 17], [144, 17], [164, 17], [182, 17]];
    m.ent("alarme", 5, 26).ent("aviso", 8, 26, { txt: P("ELE LEVANTOU! CORRA PARA O BOTE!", "IT GOT UP! RUN TO THE BOAT!"), faz: () => { J.trem(9); Som.fx("mutante"); } }).ent("pancada", 40, 26, { x0: 14, x1: 60, teto: 14 }).ent("pancada", 100, 32, { x0: 60, x1: 168, teto: 16 }).ent("vapor", 38, 26, { per: 150 }).ent("compy", 46, 26).ent("posto", 62, 32).ent("vapor", 88, 32, { per: 150, fase: 40 }).ent("elevador", 98, 31, { dx: 0, w: 1 }).ent("raptor", 118, 32, { fraco: 1 }).ent("posto", 126, 32).ent("vapor", 138, 34, { per: 140 }).ent("quebra", 146, 34, { w: 3 }).ent("compy", 156, 34).ent("botep", 184, 36);
    m.ents = m.ents.filter(e => !(e.t === "elevador" && e.x === 98)); itens(m, [[35, 23, 0], [58, 31, 7], [69, 28, 11], [102, 30, 0], [114, 29, 7], [132, 33, 0], [156, 31, 11], [168, 34, 7]]);
    m.ent("saida"); return m;
  },
  // o bote amarelo no escuro, com ele correndo atrás pelo raso
  fuga() {
    const S = "rrprrtrrarrpdrrgrrrsrrarrkrtrrprrrgrarrrsrrprrarrtrrkrprr", m = new Mapa(16 + S.length * 11 + 90, 22, "rio"); m.rio = true; m.fuga = "bote"; m.noite = true; m.tom = "#6478b4"; m.quedas = []; m.solta = 420; m.ini = [16, 15]; let x = 16, i = 0; const y = 15;
    for (const t of S) { const a = x; i++; x += 10; const it = (dy, q) => m.ent("item", a + 5, y - dy, { q }); switch (t) { case "p": m.ent("obst", a + 5, y, { n: 0, w: 14, h: 20 }); break; case "s": m.ent("obst", a + 5, y, { n: 7, w: 12, h: 26 }); break; case "t": m.ent("obst", a + 6, y, { n: 1, w: 24, h: 14, vx: -.3 }); break; case "g": m.ent("obst", a + 5, y - 1.2, { n: 5, w: 30, alto: 1, galho: 1, arte: "galho" }); break; case "a": it(i % 2 ? 1 : 3, 8); break; case "k": it(1, 7); break; case "d": it(1, 0); break; } }
    m.terreno([[0, y], [m.w, y]]); m.fim = [x + 50, y]; m.ent("caca", 40, y, { n: "mutante" }).ent("cais", x + 50, y); return m;
  }
});
Object.assign(CRIAR, {
  vulto: e => new Vulto(e.X, e.Y, e), volta: e => new Volta(e.X, e.Y, e), caca: e => new Chama(e.X, () => new CacaBote(e.n, J.jog.x - 330)), cais: e => new Saida(e.X, e.Y, { invis: 1 }), ninho: e => new Ninho(e.X, e.Y), chocadeira: e => new Chocadeira(e.X, e.Y, e), elasmo: e => new Elasmo(e.X, e.Y, e), dunk: e => new Dunk(e.X, e.Y, e), ar: e => new Ar(e.X, e.Y, e), mosa: e => new Mosa(e.X, e.Y, e), tarta: e => new Archelon(e.X, e.Y, e),
  farol: e => new Farol(e.X, e.Y, e), pancada: e => new Pancada(e.X, e.Y, e), alarme: () => ({ x: 0, y: 0, sempre: true, passo() { J.alarme = J.alarme || 1; this.morto = true; }, desenhar() {} }), botep: e => ({ x: e.X, y: e.Y, t: 0, passo() { this.t++; }, desenhar(c) { spr("bote", 0, this.x - c.x, this.y - c.y + 8 + Math.sin(this.t * .06) * 1.6); } })
});
{ // na base, quem volta depois de ver o helicóptero cair vai direto para a luta
  const antes = CRIAR.farol; CRIAR.farol = e => { const f = antes(e); if (J.heliVisto === J.fase) { f.n = f.tot; let foi = 0; const p = f.passo; f.passo = function () { p.call(this); if (!foi && J.jog.x > this.x - 10) { foi = 1; J.novo(new CenaHeli(this.x, this.y)); } }; } return f; };
}
