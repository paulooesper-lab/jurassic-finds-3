// Fases. Medidas em blocos de 16 pixels. so:"r" = só humano, so:"d" = só o Velociraptor
"use strict";
const R_ = { so: "r" }, D_ = { so: "d" };
const CONSTRUIR = {
  // ---------------------------------------------------------------- 1. laboratório subterrâneo
  // turno calmo > primeiros tanques estouram > cartão laranja lá em cima > poço do elevador > corredor do vapor >
  // raptor de duas cabeças > salão do tanque grande > fuga do mutante > comporta e elevador de carga
  lab() {
    const W = 440, H = 64, m = new Mapa(W, H, "lab"), rap = J.camp === "raptor"; m.bloco(0, 0, W, H); m.ini = [5, 26]; m.fim = [435, 50]; m.metas = [[119, 14, "cartao"], [131, 24], [189, 52], [228, 52, "arena"], [247, 52]]; m.acesas = { 5: [[0, 52, 22]] };
    // salas
    m.vazio(1, 16, 59, 10).vazio(59, 13, 35, 11).vazio(94, 5, 31, 19).vazio(124, 19, 4, 5).vazio(128, 14, 10, 10).vazio(138, 8, 9, 44).vazio(147, 41, 48, 11).vazio(194, 46, 4, 6).vazio(198, 38, 32, 14).vazio(229, 47, 4, 5).vazio(233, 42, 17, 10).vazio(250, 34, 40, 18).vazio(290, 37, 132, 15).vazio(422, 42, 2, 8).vazio(424, 41, 14, 9);
    m.terreno([[40, 26], [44, 24], [60, 24]]);
    // sala 2: canal do líquido laranja, com ponte de prateleira e depois com o cabo
    m.vazio(65, 24, 4, 6).vazio(77, 24, 9, 6).agua(65, 68, 26).agua(77, 85, 26).fosso(65, 68, 24).fosso(77, 85, 24).cipo(75, 87, 19).plat(70, 21, 5);
    if (rap) m.plat(80, 23, 3);
    // sala 3: mezanino com o cartão
    m.plat(99, 14, 23).escada(101, 14, 23).plat(105, 19, 4).plat(94, 10, 4);
    // corredor do vapor
    m.plat(158, 48, 5).plat(164, 45, 5).plat(171, 48, 3);
    // arena
    m.plat(204, 48, 4).plat(219, 48, 4).plat(211, 45, 5);
    // fuga: rampas, saltos curtos e mesas para pular
    m.terreno([[304, 52], [308, 50], [318, 50]]).terreno([[321, 50], [332, 50], [336, 52]]).terreno([[360, 52], [364, 50], [373, 50]]).terreno([[404, 52], [408, 50], [440, 50]]).vazio(318, 50, 3, 9).vazio(346, 52, 3, 9).vazio(386, 52, 3, 9);
    m.agua(318, 320, 53).agua(346, 348, 54).agua(386, 388, 54).fosso(318, 320, 50).fosso(346, 348, 52).fosso(386, 388, 52); for (const a of m.aguas) a.seco = 1, a.cor = ["#7a3204", "#ff8a24", "#ffd884"];
    m.plat(310, 47, 4).plat(326, 47, 5).plat(352, 49, 4).plat(376, 49, 4).plat(393, 49, 5);
    // móveis: [peça, x, y]
    for (const [n, x, y, o] of [[0, 9, 26], [1, 14.5, 26], [7, 18, 26], [0, 33, 26], [6, 36.5, 26], [1, 48, 24], [7, 52, 24], [4, 56, 24], [2, 61.5, 24], [1, 72, 24], [7, 88, 24], [0, 91.5, 24], [2, 97, 24], [7, 104, 24], [0, 112, 24], [6, 116, 24], [1, 104, 14], [0, 109, 14], [7, 113, 14], [7, 120.4, 14], [2, 130, 24], [0, 135, 24],
      [2, 150, 52], [2, 156, 52], [2, 168, 52], [1, 178, 52], [4, 183, 52], [6, 187, 52], [7, 191, 52], [2, 202, 52], [2, 226, 52], [7, 236, 52], [1, 240, 52], [0, 245.5, 52],
      [0, 253, 52], [1, 280, 52], [0, 284, 52], [6, 288, 52], [7, 294, 52], [0, 300, 52], [4, 312, 50], [1, 324, 50], [7, 330, 50], [0, 341, 52], [6, 344, 52], [2, 355, 52], [1, 366, 50], [4, 370, 50], [0, 380, 52], [7, 384, 52], [2, 392, 52], [6, 397, 52], [1, 401, 52], [0, 412, 50], [4, 417, 50], [7, 426, 50], [1, 430, 50]]) m.obj(n, x, y, o);
    for (const [x, y] of [[7, 16], [22, 16], [38, 16], [54, 16], [74, 13], [90, 13], [116, 5], [133, 14], [152, 41], [166, 41], [188, 41], [214, 38], [240, 42], [254, 34], [286, 34], [298, 37], [316, 37], [336, 37], [354, 37], [372, 37], [390, 37], [410, 37], [429, 41]]) m.obj(5, x, y, { topo: true });
    m.sirenes = [[30, 17], [46, 17], [66, 15], [82, 15], [106, 6], [129, 15], [142, 12], [160, 43], [175, 43], [206, 43], [222, 43], [237, 43], [258, 43], [270, 43], [282, 43], [293, 43], [306, 42], [326, 41], [345, 43], [363, 42], [381, 43], [400, 43], [418, 42], [432, 42]];
    // tanques: 0 a 2 têm bicho dormindo, 3 só líquido. "solta" = estoura quando o jogador chega perto
    m.ent("tanque", 24, 26, { q: 0 }).ent("tanque", 29, 26, { q: 1 }).ent("tanque", 41, 26, { q: 3, solta: "compy", n: 2, raio: 92 }).ent("tanque", 93, 24, { q: 2 }).ent("tanque", 108, 24, { q: 3, solta: "compy", n: 2 }).ent("tanque", 117, 14, { q: 1 }).ent("tanque", 161, 52, { q: 2 }).ent("tanque", 174, 52, { q: 3, solta: "compy", n: 3 })
      .ent("tanque", 208.5, 52, { q: 0 }).ent("tanque", 222, 52, { q: 2 }).ent("tanque", 274, 52, { q: 1 }).ent("tanque", 305.5, 51.3, { q: 3, solta: "nada", raio: 40 }).ent("tanque", 338, 52, { q: 3, solta: "nada", raio: 40 }).ent("tanque", 376, 52, { q: 3, solta: "nada", raio: 40 });
    // gente do laboratório
    m.ent("cientista", 12, 26, { modo: "trabalha", dir: -1, fala: rap ? null : P("OI! VEIO VER OS TANQUES? HOJE ELES ESTÃO AGITADOS.", "HI! HERE FOR THE TANKS? THEY ARE RESTLESS TONIGHT."), ...R_ }).ent("cientista", 50, 24, { modo: "foge", dir: -1, raio: 110, fala: P("SOLTARAM OS PEQUENOS!", "THE LITTLE ONES GOT OUT!") }).ent("cientista", 21, 26, { modo: "foge", dir: 1, raio: 90, ...D_ })
      .ent("cientista", 121, 24, { modo: "medo", dir: -1, item: 7, fala: P("O CARTÃO LARANJA ESTÁ LÁ EM CIMA. SUBA A ESCADA!", "THE ORANGE CARD IS UP THERE. TAKE THE LADDER!"), ...R_ }).ent("cientista", 150, 52, { modo: "foge", dir: 1, raio: 60 }).ent("cientista", 181, 52, { modo: "medo", dir: -1, item: 3, fala: P("ELE TEM DUAS CABEÇAS! ESPERE CANSAR E ATIRE.", "IT HAS TWO HEADS! WAIT UNTIL IT TIRES, THEN SHOOT."), ...R_ })
      .ent("cientista", 243, 52, { modo: "aponta", dir: 1, fala: P("O ELEVADOR DE CARGA FICA DEPOIS DO SALÃO.", "THE FREIGHT ELEVATOR IS PAST THE HALL."), ...R_ }).ent("cientista", 282, 52, { modo: "foge", dir: 1, raio: 170, v: 2.6 }).ent("cientista", 333, 50.5, { modo: "foge", dir: 1, raio: 190, v: 2.7 });
    m.ent("tanquegrande", 262, 52).ent("comporta", 422.5, 50, { h: 8 });
    m.ent("item", 18, 26, { q: 0, ...R_ }).ent("dica", 73, 24, R_).ent("item", 72, 21, { q: 11 }).ent("item", 90, 24, { q: 7 }).ent("item", 95, 10, { q: 11 }).ent("item", 106.5, 19, { q: 0, ...R_ }).ent("item", 119, 14, { q: 10 }).ent("compy", 111, 14).ent("porta", 125.5, 24, { cartao: 1, h: 5 }).ent("posto", 132.6, 24)
      .ent("elevador", 142.5, 24, { dy: 28, w: 6, per: 460 }).ent("vapor", 153, 52, { per: 170 }).ent("vapor", 166, 52, { per: 170, fase: 80 }).ent("item", 166.5, 45, { q: 11 }).ent("item", 160, 48, { q: 1, ...R_ }).ent("compy", 184, 52, D_).ent("posto", 189, 52).ent("item", 186, 52, { q: 0, ...R_ }).ent("item", 192.5, 52, { q: 7 })
      .ent("arena", 198, 52, { x0: 198, x1: 230, h: 6, chefe: (x, y) => new Duas(x - 7 * T, y) }).ent("item", 213, 45, { q: 4, ...R_ }).ent("porta", 230.5, 52, { id: "arena", h: 5 }).ent("item", 235, 52, { q: 7 }).ent("item", 238.5, 52, { q: 0, ...R_ }).ent("posto", 247.5, 52).ent("item", 412, 50, { q: 11 }).ent("item", 353.5, 49, { q: 7 });
    for (const x of [298, 314, 329, 343, 357, 369, 382, 396, 410]) m.ent("pedra", x, 38.5, { raio: 40 });
    // só para o Velociraptor: guardas com rede e carne
    m.ent("guarda", 34, 26, { dir: -1, ...D_ }).ent("guarda", 62, 24, { dir: -1, ...D_ }).ent("guarda", 90, 24, { dir: -1, gas: 1, ...D_ }).ent("guarda", 114, 14, { dir: -1, ...D_ }).ent("guarda", 170, 52, { dir: -1, ...D_ }).ent("guarda", 187, 52, { dir: -1, gas: 1, ...D_ }).ent("guarda", 243, 52, { dir: -1, ...D_ });
    for (const [x, y] of [[17, 26], [73, 21], [104, 14], [148, 52], [165, 45], [213, 45], [234, 52], [246, 52]]) m.ent("item", x, y, { q: 9, ...D_ });
    m.ent("saida"); return m;
  },
  // ---------------------------------------------------------------- 2. mercadinho do posto
  // depósito > corredores de prateleira > porão alagado > Suzy > apagão > os dois Carno Raptors > porta dos fundos
  mercado() {
    const W = 240, H = 46, F = 32, m = new Mapa(W, H, "mercado"); m.bloco(0, 0, W, H); m.ini = [4, F]; m.fim = [233, F]; m.metas = [[68, F], [101, F], [157, F], [203, F, "arena"]];
    m.vazio(1, 21, 33, F - 21).vazio(33, F - 5, 4, 5).vazio(37, 14, 66, F - 14).vazio(103, F - 5, 3, 5).vazio(106, 16, 49, F - 16).vazio(155, F - 5, 4, 5).vazio(159, 15, 46, F - 15).vazio(204, F - 5, 4, 5).vazio(208, 18, 31, F - 18);
    const est = (x, o) => m.obj(0, x + 3.5, F, o).plat(x, F - 4, 7, "nada"), cx = x => m.obj(4, x + 1, F).plat(x, F - 3, 2, "nada"), gel = x => m.obj(6, x + 2, F).plat(x, F - 5, 4, "nada"), cxa = x => m.obj(1, x + 2, F).plat(x, F - 3, 4, "nada");
    // depósito
    cx(9); cx(11); gel(14); m.obj(2, 21, F).plat(24, F - 4, 6).obj(7, 31, F);
    // corredores: dá para ir por baixo ou por cima das prateleiras
    cx(41); est(43); m.plat(51, F - 7, 6); est(57); cx(64); m.plat(63, F - 8, 6);
    m.vazio(71, F, 6, 10).agua(71, 76, F + 2).cipo(69, 78, F - 6); // o piso cedeu: porão alagado
    m.terreno([[82, F], [84, F + 1], [97, F + 1], [99, F]]); m.vazio(84, F, 13, 1); m.aguas.push({ x0: 83, x1: 97, y: F, raso: 13 }); m.obj(2, 87, F + 1).obj(7, 92, F + 1); m.plat(85, F - 4, 5).plat(92, F - 7, 5);
    // Suzy, depois apagão
    cxa(107); m.obj(7, 114, F); est(119); m.plat(127, F - 7, 5); gel(133); est(138); cx(146); gel(149);
    // arena
    est(165); m.plat(174, F - 7, 6).plat(184, F - 7, 6); est(191);
    // fundos
    cx(211); cx(213); gel(216); m.obj(1, 224, F).obj(2, 228, F);
    for (const [x, y] of [[6, 21], [20, 21], [46, 14], [61, 14], [80, 14], [95, 14], [110, 16], [168, 15], [182, 15], [196, 15], [214, 18], [226, 18]]) m.obj(5, x, y, { topo: true });
    m.ent("item", 15.5, F - 5, { q: 0 }).ent("item", 27, F - 4, { q: 11 }).ent("surpresa", 31, F, { obj: 7, solta: "compy", n: 1, raio: 40 }).ent("item", 46, F - 4, { q: 0 }).ent("compy", 54, F).ent("item", 54, F - 7, { q: 5 }).ent("compy", 60, F - 4).ent("item", 66, F - 8, { q: 11 }).ent("dica", 68, F)
      .ent("compy", 90, F + 1).ent("compy", 94, F + 1).ent("item", 87.5, F - 4, { q: 7 }).ent("item", 94.5, F - 7, { q: 11 }).ent("posto", 101, F)
      .ent("suzy", 113, F, { est: "come", dir: -1 }).ent("apagao", 121, F, { x0: 119, x1: 153 }).ent("surpresa", 129.5, F, { obj: 6, solta: "compy", n: 2, raio: 44 }).ent("escondido", 126, F, { q: 1 }).ent("escondido", 137, F, { q: 7 }).ent("escondido", 148.5, F, { q: 4 }).ent("item", 129.5, F - 7, { q: 11 }).ent("item", 141, F - 4, { q: 0 }).ent("compy", 143, F).ent("posto", 157, F)
      .ent("arena", 161, F, { x0: 160, x1: 205, h: 5, chefe: (x, y) => new Carnos(x, y) }).ent("item", 177, F - 7, { q: 4 }).ent("item", 187, F - 7, { q: 0 }).ent("item", 194, F - 4, { q: 7 }).ent("porta", 205.5, F, { id: "arena", h: 5 })
      .ent("item", 212, F - 3, { q: 0 }).ent("item", 218, F - 5, { q: 11 }).ent("escondido", 221, F, { q: 1 }).ent("escondido", 226, F, { q: 7 }).ent("saida");
    return m;
  }
};

const CRIAR = {
  tanque: e => new Tanque(e.X, e.Y, e), tanquegrande: e => new TanqueGrande(e.X, e.Y), cientista: e => new Cientista(e.X, e.Y, e), comporta: e => new Comporta(e.X, e.Y, e), suzy: e => new Suzy(e.X, e.Y, e), escondido: e => new Escondido(e.X, e.Y, e), surpresa: e => new Surpresa(e.X, e.Y, e), apagao: e => new Apagao(e.X, e.Y, e), nada: () => ({ passo() { this.morto = true; }, desenhar() {} }),
  compy: e => new Compy(e.X, e.Y), croco: e => new Croco(e.X, e.Y), guarda: e => new Guarda(e.X, e.Y, e),
  item: e => new Item(e.X, e.Y, e.q, e), caixa: e => new Caixa(e.X, e.Y, e), rocha: e => new Caixa(e.X, e.Y, { rocha: 1 }), elevador: e => new Elevador(e.X, e.Y, e), quebra: e => new Quebra(e.X, e.Y, e), eletrodo: e => new Eletrodo(e.X, e.Y, e), alavanca: e => new Alavanca(e.X, e.Y, e), porta: e => new Porta(e.X, e.Y, e), posto: e => new Posto(e.X, e.Y), pedra: e => new Pedra(e.X, e.Y, e), vapor: e => new Vapor(e.X, e.Y, e),
  saida: e => (J.saida = new Saida(e.X, e.Y, e)), arena: e => new Arena(e.X, e.Y, e), dica: e => new Dica(e.X, e.Y), obst: e => new Obst(e.X, e.Y, e)
};
class Dica { constructor(x, y) { this.x = x; this.y = y; this.t = 0; } passo() { if (this.t > 0) { this.t--; return; } const j = J.jog; if (j.chao && Math.abs(j.x - this.x) < 40 && Math.abs(j.y - this.y) < 30) { this.t = 420; J.aviso(P("PULE E SEGURE NO CABO AMARELO!", "JUMP AND GRAB THE YELLOW CABLE!")); } } desenhar() {} }
class Chama { constructor(x, f) { this.x = x; this.y = 0; this.f = f; } passo() { if (J.jog.x > this.x) { this.morto = true; J.novo(this.f()); } } desenhar() {} }
if (typeof module !== "undefined") module.exports = { CONSTRUIR };
