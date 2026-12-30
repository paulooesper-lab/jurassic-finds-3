// Segura o jogo aberto: um toque sem querer na borda do celular não fecha mais a página, e quem sair volta do último posto
"use strict";
const Meio = { // o meio da fase: guardado a cada posto, a cada vida perdida e na hora de sair
  conta() { return { gal: [...SIT.salvas], ach: [...CRAT.achados], jau: JaulaLb.n || 0 }; }, // galinhas do sítio, achados da cratera e filhotes do laboratório voltam junto
  poe(c) { if (!c) return; SIT.salvas = new Set(c.gal || []); CRAT.achados = new Set(c.ach || []); JaulaLb.n = c.jau || 0; },
  salva() {
    const p = guarda.ler("prog"); if (!p || J.visita || J.vidas < 0 || !J.jog || !/^(jogo|opJogo)$/.test(Jogo.tela)) return; const s = Senha.fazer(J.camp, J.fase, J.quem, J.dif); if (p.senha !== s) return; // fase aberta por link direto não mexe no que estava guardado
    const solto = J.mapa.fuga || J.mapa.nado || J.camp === "raptor"; guarda.pôr("meio", { v: window.VERSAO, senha: s, conta: this.conta(), parte: J.parte || null, ponto: J.mapa.fuga ? null : J.ponto || null, vidas: J.vidas, muni: solto || !J.jog.muni ? J.muniG : J.jog.muni.slice(), emb: J.emblemas, esp: J.espC, ovo: J.ovo || 0, soma: [J.dormiram, J.nocautes, J.pontos, J.tempo] });
  }
};
{
  const mapa = Jogo.mapa, por = Jogo.porSenha, jogar = Jogo.jogar, passo = Jogo.passo, renascer = Jogo.renascer; let u = "";
  Jogo.mapa = function () { J.retoma = null; guarda.pôr("meio", null); return mapa.call(this); };
  Jogo.porSenha = function (s, velho) { const m = guarda.ler("meio"), r = por.call(this, s, velho); if (r && m && m.senha === s && m.v === window.VERSAO && (m.parte || m.ponto)) /* versão nova pode ter mudado a fase de lugar: aí começa a fase do início */ { J.retoma = m; guarda.pôr("meio", m); } return r; };
  Jogo.jogar = function (ponto) {
    const m = this.tela === "mapa" ? J.retoma : null; J.retoma = null; if (!m) return jogar.call(this, ponto);
    J.parte = m.parte; J.vidas = Math.max(1, m.vidas); J.muniG = m.muni; J.emblemas = m.emb || 0; J.espC = m.esp; J.ovo = m.ovo; if (m.ponto) { Meio.poe(m.conta); J.ponto = m.ponto; [J.dormiram, J.nocautes, J.pontos, J.tempo] = (m.soma || []).concat(0, 0, 0, 0).map(v => v || 0); } jogar.call(this, m.ponto); if (!m.ponto) J.ovo = m.ovo; J.aviso(P("VOCÊ VOLTOU DE ONDE PAROU!", "BACK TO WHERE YOU LEFT OFF!"));
  };
  Jogo.renascer = function () { if (J.vidas < 0) { J.retoma = null; guarda.pôr("meio", null); } return renascer.call(this); }; // acabaram as vidas: a fase recomeça do início
  Jogo.passo = function () { passo.call(this); if (this.tela !== "jogo" || J.mortoT || J.fimT) return; const a = `${J.id} ${J.ponto} ${J.vidas}`; if (a !== u) { u = a; Meio.salva(); } };
  window.aoSair = () => Meio.salva(); addEventListener("pagehide", () => Meio.salva()); document.addEventListener("visibilitychange", () => { if (document.hidden) Meio.salva(); });
}

// ------------------------------------------------------------------ só no celular
const Segura = {
  quer: true, falhas: 0, pedindo: 0, // quer: a tela cheia entra sozinha com o celular deitado, até a pessoa desligar no botão
  get inteira() { return !!document.fullscreenElement; },
  get deitado() { return innerWidth > innerHeight; },
  get instalado() { return matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches; },
  arma() { try { if (!(history.state && history.state.jf)) history.pushState({ jf: 1 }, ""); } catch (e) {} }, // uma página a mais no histórico: o "voltar" cai nela, e não fora do jogo
  voltou() {
    if (history.state && history.state.jf) return; const joga = Jogo.tela === "jogo"; Meio.salva(); if (joga && !Jogo.pausado && !J.fimT && !J.mortoT) { Jogo.pausado = true; Jogo.sel = 0; Som.fx("menu"); }
    this.recado(joga ? P("JOGO PAUSADO. PARA SAIR, VOLTE DE NOVO.", "GAME PAUSED. GO BACK AGAIN TO LEAVE.") : P("PARA SAIR, VOLTE DE NOVO.", "GO BACK AGAIN TO LEAVE."));
  },
  recado(s) { if (!this.el) { this.el = document.createElement("div"); this.el.id = "recado"; document.body.append(this.el); } this.el.textContent = T_(s); this.el.hidden = false; clearTimeout(this.rT); this.rT = setTimeout(() => { this.el.hidden = true; }, 3200); },
  entra(gira) { // some com a barra do aparelho, que com ele deitado fica do lado do botão C
    const d = document.documentElement; if (!d.requestFullscreen || this.inteira || this.pedindo || this.instalado) return; this.pedindo = 1; const cansa = setTimeout(() => { this.pedindo = 0; this.falhas++; }, 1500); let p; try { p = d.requestFullscreen({ navigationUI: "hide" }); } catch (e) { p = Promise.reject(e); } // cansa: há navegador que nem responde
    Promise.resolve(p).then(() => { this.falhas = 0; if (gira) try { screen.orientation.lock("landscape").catch(() => {}); } catch (e) {} }).catch(() => { this.falhas++; }).finally(() => { clearTimeout(cansa); this.pedindo = 0; });
  },
  botao() { if (this.inteira) { this.quer = false; document.exitFullscreen(); } else { this.quer = true; this.falhas = 0; this.entra(true); } },
  rotulo() { document.body.dataset.cheia = this.inteira ? 1 : 0; const b = document.getElementById("cheia"); if (b) b.textContent = T_(this.inteira ? P("TELA NORMAL", "EXIT FULL SCREEN") : P("TELA CHEIA", "FULL SCREEN")); },
  iniciar() {
    const solta = e => { this.arma(); if (e.target && e.target.id === "cheia") return; if (this.quer && this.deitado && this.falhas < 4) this.entra(); }; // depois do dedo levantar, que é quando o navegador deixa
    for (const n of ["pointerup", "touchend"]) addEventListener(n, solta, { capture: true, passive: true }); addEventListener("popstate", () => this.voltou()); document.addEventListener("fullscreenchange", () => { this.rotulo(); setTimeout(ajustar, 60); });
    addEventListener("orientationchange", () => setTimeout(() => { if (this.quer && this.deitado && this.falhas < 4 && Jogo.tela !== "carrega") this.entra(); }, 80)); this.rotulo();
  }
};
if (window.CELULAR) Segura.iniciar();
