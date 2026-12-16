/*
 * Microscópio USB Web — janela de ajuda / help window.
 * Copyright (C) 2026 — GNU GPL v3 (ver/see LICENSE).
 *
 * PT: Mostra o conteúdo de js/ajuda_conteudo.js no idioma atual, com abas, índice
 *     lateral (montado a partir dos títulos <h2> e <h3>) e busca de texto.
 * EN: Shows the content of js/ajuda_conteudo.js in the current language, with tabs,
 *     a side index (built from the <h2> and <h3> headings) and text search.
 */
'use strict';

const Ajuda = (() => {
  const janela = document.getElementById('janelaAjuda');
  const conteudo = document.getElementById('conteudoAjuda');
  const indice = document.getElementById('indiceAjuda');
  const busca = document.getElementById('buscaAjuda');
  const resultadoBusca = document.getElementById('resultadoBusca');
  let abaAtual = 'tutorial';
  let marcas = [];
  let marcaAtual = -1;

  /* ---------------- Abas e índice / Tabs and index ---------------- */

  /** Mostra a aba no idioma atual e, se houver, rola até a seção. / Shows the tab and scrolls to the section, if any. */
  function mostrar(aba, secao) {
    abaAtual = aba;
    document.querySelectorAll('.ajuda-abas .aba').forEach((b) => b.classList.toggle('ativa', b.dataset.doc === aba));
    conteudo.innerHTML = CONTEUDO_AJUDA[I18n.idioma][aba];
    montarIndice();
    if (busca.value.trim()) destacar(busca.value.trim());
    const alvo = secao ? document.getElementById(secao) : null;
    if (alvo) alvo.scrollIntoView();
    else conteudo.scrollTop = 0;
  }

  function montarIndice() {
    indice.innerHTML = '';
    conteudo.querySelectorAll('h2, h3').forEach((h) => {
      const a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      if (h.tagName === 'H3') a.className = 'nivel3';
      a.addEventListener('click', (ev) => {
        ev.preventDefault();
        h.scrollIntoView({ behavior: 'smooth' });
      });
      indice.appendChild(a);
    });
  }

  /**
   * PT: Links: data-aba abre outra aba; "#id" rola até a seção; http(s) abre fora do app.
   * EN: Links: data-aba opens another tab; "#id" scrolls to the section; http(s) opens outside the app.
   */
  conteudo.addEventListener('click', (ev) => {
    const a = ev.target.closest('a');
    if (!a) return;
    ev.preventDefault();
    const destino = a.getAttribute('href') || '';
    const secao = destino.startsWith('#') ? destino.slice(1) : '';
    if (a.dataset.aba) return mostrar(a.dataset.aba, secao);
    if (secao) {
      const alvo = document.getElementById(secao);
      if (alvo) alvo.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (/^https?:/.test(destino)) window.open(destino, '_blank', 'noopener');
  });

  /* ---------------- Busca / Search ---------------- */

  function limparMarcas() {
    for (const m of conteudo.querySelectorAll('mark')) m.replaceWith(document.createTextNode(m.textContent));
    conteudo.normalize();
    marcas = [];
    marcaAtual = -1;
  }

  /** Destaca todas as ocorrências do termo. / Highlights every match of the term. */
  function destacar(termo) {
    limparMarcas();
    if (!termo) {
      resultadoBusca.textContent = '';
      return;
    }
    const minusc = termo.toLowerCase();
    const percorre = document.createTreeWalker(conteudo, NodeFilter.SHOW_TEXT);
    const nos = [];
    while (percorre.nextNode()) nos.push(percorre.currentNode);
    for (const no of nos) {
      const texto = no.nodeValue;
      const baixo = texto.toLowerCase();
      let pos = baixo.indexOf(minusc);
      if (pos < 0) continue;
      const frag = document.createDocumentFragment();
      let ultimo = 0;
      while (pos >= 0) {
        frag.appendChild(document.createTextNode(texto.slice(ultimo, pos)));
        const m = document.createElement('mark');
        m.textContent = texto.slice(pos, pos + termo.length);
        frag.appendChild(m);
        marcas.push(m);
        ultimo = pos + termo.length;
        pos = baixo.indexOf(minusc, ultimo);
      }
      frag.appendChild(document.createTextNode(texto.slice(ultimo)));
      no.replaceWith(frag);
    }
    resultadoBusca.textContent = marcas.length ? t('ajuda.ocorrencias', { n: marcas.length }) : t('ajuda.nada');
    if (marcas.length) irPara(0);
  }

  function irPara(n) {
    if (!marcas.length) return;
    if (marcaAtual >= 0) marcas[marcaAtual].classList.remove('atual');
    marcaAtual = (n + marcas.length) % marcas.length;
    marcas[marcaAtual].classList.add('atual');
    marcas[marcaAtual].scrollIntoView({ block: 'center' });
    resultadoBusca.textContent = t('ajuda.posicao', { i: marcaAtual + 1, n: marcas.length });
  }

  let temporizador = null;
  busca.addEventListener('input', () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => destacar(busca.value.trim()), 200);
  });
  busca.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') irPara(marcaAtual + (ev.shiftKey ? -1 : 1));
  });

  /* ---------------- Abrir e fechar / Open and close ---------------- */

  const aberta = () => !janela.classList.contains('oculto');

  function abrir(aba, secao) {
    janela.classList.remove('oculto');
    mostrar(aba || abaAtual, secao);
  }

  function fechar() {
    janela.classList.add('oculto');
  }

  /** Chamado pelo app ao trocar o idioma. / Called by the app when the language changes. */
  function idiomaMudou() {
    resultadoBusca.textContent = '';
    if (aberta()) mostrar(abaAtual);
  }

  document.querySelectorAll('.ajuda-abas .aba').forEach((b) => b.addEventListener('click', () => mostrar(b.dataset.doc)));
  document.getElementById('btnFecharAjuda').addEventListener('click', fechar);
  janela.addEventListener('click', (ev) => {
    if (ev.target === janela) fechar();
  });

  return { abrir, fechar, aberta, idiomaMudou };
})();
