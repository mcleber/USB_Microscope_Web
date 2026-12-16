/*
 * Microscópio USB Web — conteúdo da janela de ajuda / help window content.
 * Copyright (C) 2026 — GNU GPL v3 (ver/see LICENSE).
 *
 * PT: Texto da ajuda em HTML, por idioma (pt, en) e por aba (tutorial, referencia,
 *     historico). Os títulos <h2> e <h3> formam o índice lateral; o atributo id é o
 *     destino dos links internos. Um link com data-aba="..." abre outra aba.
 *     Para alterar a ajuda, editar este arquivo.
 * EN: Help text in HTML, per language (pt, en) and per tab (tutorial, referencia,
 *     historico). The <h2> and <h3> headings form the side index; the id attribute is
 *     the target of internal links. A link with data-aba="..." opens another tab.
 *     To change the help, edit this file.
 */
'use strict';

const CONTEUDO_AJUDA = {
  /* ============================================================ Português */
  pt: {
    tutorial: `
<h1 id="tutorial">Tutorial</h1>
<p>Passo a passo para usar o Microscópio USB Web. Os detalhes de cada recurso e a solução de problemas estão na aba <a href="#" data-aba="referencia">Referência</a>.</p>

<h2 id="1-conectar-o-microscópio">1. Conectar o microscópio</h2>
<p>Ligar o microscópio numa porta USB do computador.</p>

<h2 id="2-abrir-o-app">2. Abrir o app</h2>
<ol>
  <li>No gerenciador de arquivos, clicar com o botão direito em <code>index.html</code> (na pasta do projeto) e escolher <strong>Abrir com</strong> e um navegador moderno (Chrome, Brave, Edge ou Firefox).</li>
  <li>Escolher o idioma nos botões <strong>PT / EN</strong>, no canto superior direito.</li>
</ol>
<p>A janela tem o painel <strong>Aquisição</strong> à esquerda (câmera, ajustes e calibração), a imagem no centro com a barra de ferramentas de medida acima dela e o painel <strong>Medição</strong> à direita (exibição, tabela e exportação).</p>

<h2 id="3-ligar-a-câmera">3. Ligar a câmera</h2>
<ol>
  <li>No painel <strong>Aquisição</strong>, seção <strong>Câmera</strong>, escolher a <strong>Resolução pedida</strong> (a maior que o microscópio oferece; 1280 × 720 é um bom começo).</li>
  <li>Clicar em <strong>Ligar câmera</strong> e permitir o acesso quando o navegador perguntar.</li>
  <li>Se houver mais de uma câmera (por exemplo, a webcam do notebook), escolher o microscópio em <strong>Dispositivo</strong>.</li>
  <li>Ajustar o foco no próprio microscópio até a imagem ficar nítida.</li>
</ol>
<p>A resolução real entregue pela câmera aparece na barra superior (ex.: <code>1280 × 720</code>).</p>

<h2 id="4-calibrar">4. Calibrar</h2>
<p>A calibração ensina ao app quantos micrômetros (µm, milésimo de milímetro) cabem em um pixel (ponto da imagem). É feita uma vez para cada nível de zoom do microscópio.</p>
<ol>
  <li>Colocar sob o microscópio uma régua milimetrada ou uma lâmina de calibração (lâmina de vidro com uma escala gravada de precisão).</li>
  <li>Com o mesmo zoom que será usado nas medidas, focar a escala.</li>
  <li>Clicar em <strong>Tirar foto</strong> para congelar a imagem.</li>
  <li>Na seção <strong>Calibração</strong>, clicar em <strong>Calibrar (traçar linha)</strong>.</li>
  <li>Clicar sobre uma marca da escala e depois sobre outra marca de distância conhecida (ex.: 1 mm). Segurar <strong>Shift</strong> mantém a linha perfeitamente horizontal. Para mais precisão, ampliar com a roda do mouse antes de clicar.</li>
  <li>Na caixa que aparece, informar o <strong>Comprimento real</strong> (ex.: <code>1</code> e <code>mm</code>).</li>
  <li>Dar um nome ao perfil com o zoom usado (ex.: <code>Zoom 200x</code>).</li>
  <li>Em <strong>Anotação</strong>, registrar como reproduzir esse zoom: a posição do anel de zoom (escala impressa no anel ou uma marca de caneta) e a altura do suporte (ex.: <code>anel na marca 3, suporte a 2 cm</code>).</li>
  <li>Clicar em <strong>Aplicar e salvar</strong>.</li>
  <li>Repetir os passos 2 a 9 para cada posição de zoom usada com frequência, cada uma com seu nome.</li>
  <li>Abrir <strong>Cópia de segurança dos perfis</strong> e clicar em <strong>Exportar</strong> para guardar uma cópia das calibrações.</li>
</ol>
<p>A etiqueta de calibração na barra superior fica verde com o perfil ativo, e as medidas passam a sair em µm. Nas próximas sessões não é preciso calibrar de novo: basta colocar o anel na marca anotada e escolher o perfil no seletor com ícone de régua, na barra de ferramentas acima da imagem.</p>

<h2 id="5-fotografar-a-amostra">5. Fotografar a amostra</h2>
<ol>
  <li>Trocar a régua pela amostra, sem alterar o zoom, e conferir se o seletor de perfil mostra o perfil desse zoom (sem perfil, a tabela mostra um aviso amarelo e os valores saem em pixels).</li>
  <li>Clicar em <strong>Ao vivo</strong> para voltar à imagem da câmera.</li>
  <li>Focar e clicar em <strong>Tirar foto</strong> (ou tecla <strong>Espaço</strong>). Com a opção <strong>Baixar o arquivo da foto ao tirar</strong> marcada, a foto original também vai para a pasta de downloads.</li>
</ol>
<p>Para medir uma imagem já gravada (PNG, JPEG, TIFF e outros), clicar em <strong>Abrir imagem…</strong> ou arrastar o arquivo para a área da imagem e escolher o perfil do zoom em que ela foi feita.</p>

<h2 id="6-medir">6. Medir</h2>
<ol>
  <li>Escolher a ferramenta na barra acima da imagem (o rodapé mostra como usar a ferramenta escolhida):
    <ul>
      <li><strong>Distância</strong>: clicar no início e no fim.</li>
      <li><strong>Caminho</strong>: clicar em cada ponto e terminar com <strong>Enter</strong>.</li>
      <li><strong>Ângulo</strong>: clicar num lado, no vértice (canto) e no outro lado.</li>
      <li><strong>Círculo</strong>: clicar em três pontos da borda do objeto.</li>
      <li><strong>Retângulo</strong>: clicar em dois cantos opostos.</li>
      <li><strong>Polígono</strong>: clicar em volta do contorno e fechar clicando no primeiro ponto.</li>
      <li><strong>Contagem</strong>: clicar em cada objeto a contar.</li>
    </ul>
  </li>
  <li>Cada medida entra na tabela da seção <strong>Medidas</strong>, no painel <strong>Medição</strong>.</li>
  <li>Para corrigir, escolher <strong>Selecionar</strong> e arrastar os pontos quadrados da medida.</li>
  <li>Para identificar uma medida, digitar um texto no campo <strong>Rótulo</strong> da tabela (ex.: <code>célula A</code>).</li>
</ol>

<h2 id="7-salvar-a-imagem-e-a-tabela">7. Salvar a imagem e a tabela</h2>
<p>Na seção <strong>Exportar</strong>, no painel <strong>Medição</strong>:</p>
<ol>
  <li>Clicar em <strong>Imagem com medidas (PNG)</strong>: gera um PNG na resolução original, com as medidas, a barra de escala e o carimbo de data e calibração.</li>
  <li>Clicar em <strong>Tabela CSV</strong>: gera a planilha com todas as medidas, que abre no LibreOffice Calc.</li>
</ol>
<p>Os arquivos vão para a pasta de downloads do navegador (normalmente <code>~/Downloads</code>).</p>

<h2 id="8-gravar-vídeo">8. Gravar vídeo</h2>
<ol>
  <li>Com a imagem ao vivo, clicar em <strong>Gravar vídeo</strong>, na seção <strong>Câmera</strong>.</li>
  <li>Clicar em <strong>Parar gravação</strong> para terminar. O arquivo <code>.webm</code> vai para a pasta de downloads.</li>
</ol>
<p>Com a opção <strong>Incluir medidas no vídeo</strong> marcada, o vídeo leva as medidas e a barra de escala.</p>

<h2 id="9-encerrar">9. Encerrar</h2>
<p>Fechar a aba do navegador.</p>
<p>A lista de atalhos de teclado e mouse fica no botão <strong>Atalhos</strong>, na barra superior.</p>
`,

    referencia: `
<h1 id="referência">Referência</h1>
<p>Descrição detalhada do funcionamento do Microscópio USB Web. Para o uso passo a passo, ver a aba <a href="#" data-aba="tutorial">Tutorial</a>.</p>

<h2 id="interface">Interface</h2>
<p>A janela tem cinco áreas:</p>
<table>
  <thead>
    <tr><th>Área</th><th>Conteúdo</th></tr>
  </thead>
  <tbody>
    <tr><td>Barra superior</td><td>Nome e versão; etiquetas de estado (fonte da imagem, resolução, calibração ativa, gravação); seletor de idioma <strong>PT/EN</strong>; botão de tema; <strong>Atalhos</strong>; <strong>Ajuda</strong></td></tr>
    <tr><td>Painel esquerdo — <strong>Aquisição</strong></td><td>Seções <strong>Câmera</strong>, <strong>Ajustes da imagem</strong> e <strong>Calibração</strong></td></tr>
    <tr><td>Centro</td><td>Barra de ferramentas de medição, seletor rápido de perfil, desfazer, ajustar, zoom 1:1 e indicador de zoom; abaixo, a imagem</td></tr>
    <tr><td>Painel direito — <strong>Medição</strong></td><td>Seções <strong>Exibição das medidas</strong>, <strong>Medidas</strong> (tabela e estatísticas) e <strong>Exportar</strong></td></tr>
    <tr><td>Rodapé</td><td>Centralizado, em duas linhas: a mensagem atual (dica da ferramenta, avisos e erros) e, abaixo, a posição do cursor em pixels da imagem e a ampliação na tela</td></tr>
  </tbody>
</table>
<p>Cada seção dos painéis pode ser aberta ou recolhida clicando no título. O app guarda esse estado e reabre as seções como foram deixadas.</p>
<p>Em janelas com menos de 1250 pixels de largura, os botões de ferramenta mostram só o ícone (o nome aparece ao parar o mouse sobre o botão). Abaixo de 1000 pixels, os painéis passam para cima e para baixo da imagem.</p>

<h2 id="abrir-o-app">Abrir o app</h2>
<p>O app é aberto pelo arquivo <code>index.html</code> num navegador moderno: botão direito → <strong>Abrir com</strong> e o navegador, ou arrastando o arquivo para uma janela do navegador. Não há instalação, servidor nem terminal; tudo roda no próprio navegador e nenhuma imagem sai do computador.</p>
<p>Como o app usa apenas recursos padrão dos navegadores, funciona em qualquer sistema operacional (Linux, Windows, macOS). Os testes foram feitos no Google Chrome e no Brave, em Linux. Edge, Opera e Vivaldi usam o mesmo motor do Chrome (Chromium); o Firefox oferece os mesmos recursos, mas não foi testado; no Safari, os ajustes de imagem exigem a versão 18 ou mais nova e o vídeo é gravado em MP4.</p>

<h2 id="câmera-foto-e-vídeo">Câmera, foto e vídeo</h2>
<p>Seção <strong>Câmera</strong> do painel esquerdo:</p>
<ul>
  <li><strong>Dispositivo</strong>: câmera usada. Os nomes aparecem depois da primeira permissão de acesso.</li>
  <li><strong>Resolução pedida</strong>: resolução solicitada à câmera. Se a câmera não oferecer essa resolução, o navegador usa a mais próxima; a resolução real aparece na barra superior.</li>
  <li><strong>Ligar câmera / Reiniciar</strong> e <strong>Desligar</strong>. Trocar de dispositivo ou de resolução com a câmera ligada reinicia a câmera.</li>
  <li><strong>Tirar foto</strong> (tecla <strong>Espaço</strong>): congela o quadro atual para medir com calma. Com <strong>Baixar o arquivo da foto ao tirar</strong> marcado, a foto também é salva na pasta de downloads.</li>
  <li><strong>Ao vivo</strong> (tecla <strong>Espaço</strong> com a foto na tela): volta para a imagem da câmera. As medidas continuam na tabela.</li>
  <li><strong>Gravar vídeo / Parar gravação</strong>: grava em WebM (formato de vídeo aberto, reproduzido por navegadores e pelo VLC). Com <strong>Incluir medidas no vídeo</strong> marcado, o vídeo leva as medidas, a grade, a mira e a barra de escala. Durante a gravação, a barra superior mostra <strong>● REC</strong> e o tempo.</li>
  <li><strong>Abrir imagem…</strong>: abre uma imagem do computador (ver a seção seguinte).</li>
</ul>

<h2 id="abertura-de-imagens-e-tiff">Abertura de imagens e TIFF</h2>
<p>Imagens podem ser abertas pelo botão <strong>Abrir imagem…</strong> ou arrastando o arquivo para a área da imagem. O tipo do arquivo é reconhecido pelos primeiros bytes (assinatura do formato), e não apenas pela extensão.</p>
<ul>
  <li><strong>PNG, JPEG, BMP, GIF e WebP</strong> são lidos pelo próprio navegador.</li>
  <li><strong>TIFF</strong> (formato comum em programas de microscopia) é lido pelo módulo <code>js/tiff.js</code>, pois Chrome e Firefox não exibem esse formato. Apenas a primeira imagem do arquivo é aberta (arquivos TIFF podem conter várias páginas).</li>
</ul>
<table>
  <thead>
    <tr><th>Recurso TIFF</th><th>Suporte</th></tr>
  </thead>
  <tbody>
    <tr><td>Ordem dos bytes</td><td>Intel (<code>II</code>) e Motorola (<code>MM</code>)</td></tr>
    <tr><td>Organização</td><td>Faixas (<em>strips</em>) e blocos (<em>tiles</em>); amostras intercaladas ou em planos separados</td></tr>
    <tr><td>Compressão</td><td>Nenhuma, LZW, PackBits e Deflate (zlib), com ou sem preditor horizontal</td></tr>
    <tr><td>Cores</td><td>Tons de cinza, RGB, RGB com transparência, paleta de cores e CMYK</td></tr>
    <tr><td>Profundidade</td><td>1, 2, 4, 8, 16 e 32 bits por amostra (inteiros com e sem sinal, ponto flutuante)</td></tr>
    <tr><td>Não suportado</td><td>BigTIFF (acima de 4 GB), compressão JPEG e CCITT (fax), cor YCbCr</td></tr>
  </tbody>
</table>
<p>Imagens com mais de 8 bits por amostra (16 bits, ponto flutuante) são convertidas para 8 bits com ajuste automático de contraste: o menor valor da imagem vira preto e o maior vira branco. Sem esse ajuste, uma imagem de 12 bits gravada em 16 bits apareceria quase preta. As medidas não são afetadas, porque dependem apenas da posição dos pixels.</p>
<p>Em caso de formato não suportado, o rodapé informa o motivo (ex.: <code>compressão JPEG não é suportada</code>).</p>

<h2 id="ajustes-da-imagem">Ajustes da imagem</h2>
<p>Seção <strong>Ajustes da imagem</strong> do painel esquerdo:</p>
<ul>
  <li><strong>Brilho, Contraste, Saturação, Tons de cinza e Negativo</strong> são aplicados à imagem exibida, aos arquivos salvos e ao vídeo. A foto congelada guarda o quadro original, então os ajustes podem ser alterados depois de tirar a foto.</li>
  <li><strong>Espelhar ↔ / ↕</strong> corrige a orientação de microscópios que invertem a imagem. Deve ser ajustado antes de medir: as medidas já feitas não acompanham o espelhamento (o rodapé avisa).</li>
  <li><strong>Restaurar ajustes</strong> volta todos os valores ao padrão.</li>
</ul>

<h2 id="calibração">Calibração</h2>
<p>A calibração define quantos micrômetros (µm, milésimo de milímetro) correspondem a um pixel da imagem. Sem calibração, todas as medidas ficam em pixels (px).</p>
<ul>
  <li>O fator é calculado por <code>fator (µm/px) = comprimento real em µm / comprimento da linha em pixels</code> e guardado num <strong>perfil</strong>.</li>
  <li>Cada perfil guarda nome, fator, resolução da imagem em que foi criado, a referência usada (ex.: <code>1 mm = 369,70 px</code>), a data e uma anotação opcional sobre como reproduzir aquele zoom (ex.: <code>anel na marca 3, suporte a 2 cm</code>).</li>
  <li>Salvar um perfil com um nome já existente substitui o anterior (recalibração).</li>
  <li>Se a resolução atual for diferente da resolução do perfil, a etiqueta de calibração da barra superior fica amarela com o aviso <code>feita em L×A!</code>. O fator não é ajustado automaticamente, porque mudar a resolução pode também mudar o recorte da imagem em alguns microscópios; o correto é recalibrar.</li>
  <li>Para mais precisão: traçar a linha sobre a maior distância conhecida que caiba na imagem, com zoom alto na tela no momento dos cliques, e segurar <strong>Shift</strong> para manter a linha reta.</li>
</ul>
<h3 id="vários-perfis">Vários perfis</h3>
<p>O uso típico é um perfil por posição do anel de zoom do microscópio (ex.: <code>Zoom 50x</code>, <code>Zoom 200x</code>, <code>Zoom máximo</code>). Os perfis ficam guardados no navegador e disponíveis nas próximas sessões.</p>
<ul>
  <li><strong>Troca rápida</strong>: seletor de perfil na barra de ferramentas (ícone de régua) ou <strong>Perfil ativo</strong> na seção <strong>Calibração</strong>. Trocar o perfil recalcula todas as medidas da tabela.</li>
  <li><strong>Renomear</strong> e <strong>Apagar</strong>: botões abaixo do perfil ativo.</li>
  <li><strong>Informar fator conhecido</strong>: cria um perfil digitando o fator em µm/px, sem traçar linha (útil para um valor anotado ou vindo de outro programa). O campo aceita vírgula ou ponto decimal.</li>
  <li><strong>Cópia de segurança dos perfis</strong>: <strong>Exportar</strong> grava todos os perfis num arquivo JSON (texto estruturado); <strong>Importar</strong> lê esse arquivo. Na importação, um perfil com nome já existente é substituído. Serve para levar os perfis a outro navegador ou a outro computador.</li>
  <li>Os perfis aparecem em ordem alfabética, com números em ordem numérica (<code>Zoom 50x</code> antes de <code>Zoom 200x</code>).</li>
</ul>
<p>Abaixo do perfil ativo aparecem a anotação (&quot;Como reproduzir&quot;), a referência, a resolução, a data e o <strong>campo de visão</strong>: largura × altura reais, em mm, da área inteira mostrada na imagem.</p>

<h2 id="ampliação">Ampliação</h2>
<p>O número gravado no microscópio USB (ex.: <code>1000x</code>) costuma ser um valor comercial, calculado para um monitor grande, e não serve para medir. O que importa para medir é o fator <strong>µm por pixel</strong>, obtido na calibração.</p>
<p>Para saber em que ampliação o microscópio está:</p>
<ol>
  <li>Ao calibrar, anotar a posição do anel de zoom (muitos modelos têm uma escala impressa no anel; se não tiverem, uma marca de caneta ou fita resolve), usar essa posição no nome do perfil e registrar detalhes extras, como a altura do suporte, no campo <strong>Anotação</strong>.</li>
  <li>Ao voltar a medir, colocar o anel na mesma marca e escolher o perfil com aquele nome.</li>
  <li>Comparar o <strong>campo de visão</strong> do perfil com o que aparece na tela: com uma régua sob o microscópio, a largura visível deve bater com o valor mostrado. Se não bater, recalibrar com o mesmo nome.</li>
</ol>
<p>O rodapé mostra também a <strong>ampliação na tela</strong>, uma estimativa de quantas vezes o objeto aparece maior no monitor do que no tamanho real. Ela depende da calibração ativa, do zoom da vista e do tamanho físico do monitor, informado em <strong>Calibração → Ampliação na tela → Diagonal do monitor</strong>:</p>
<pre><code>mm por pixel do monitor = diagonal (pol) × 25,4 / diagonal da tela (pixels físicos)
ampliação na tela       = (zoom da vista × pixels físicos por pixel lógico × mm por pixel do monitor)
                          / (µm por pixel da imagem / 1000)</code></pre>
<p>O valor muda com o zoom da vista (roda do mouse) e é aproximado, pois o sistema pode informar a resolução lógica da tela em vez da física.</p>

<h2 id="ferramentas-de-medição">Ferramentas de medição</h2>
<p>Barra de ferramentas acima da imagem:</p>
<table>
  <thead>
    <tr><th>Ferramenta</th><th>Tecla</th><th>Pontos</th><th>Resultados</th></tr>
  </thead>
  <tbody>
    <tr><td>Selecionar</td><td>V</td><td>—</td><td>Seleciona medidas e permite arrastar seus pontos</td></tr>
    <tr><td>Distância</td><td>L</td><td>2 (clique-clique ou arrastar)</td><td>Comprimento e inclinação em relação à horizontal</td></tr>
    <tr><td>Caminho</td><td>P</td><td>2 ou mais; termina com Enter ou duplo clique</td><td>Comprimento total e número de segmentos</td></tr>
    <tr><td>Ângulo</td><td>A</td><td>3 (lado, vértice, lado)</td><td>Ângulo e seu suplemento (180° menos o ângulo)</td></tr>
    <tr><td>Círculo</td><td>C</td><td>3 pontos da borda</td><td>Diâmetro, raio, perímetro e área</td></tr>
    <tr><td>Retângulo</td><td>R</td><td>2 cantos opostos (clique-clique ou arrastar)</td><td>Largura, altura, área, perímetro e diagonal</td></tr>
    <tr><td>Polígono</td><td>G</td><td>3 ou mais; fecha no primeiro ponto, Enter ou duplo clique</td><td>Área e perímetro</td></tr>
    <tr><td>Contagem</td><td>N</td><td>1 por objeto</td><td>Quantidade de objetos marcados</td></tr>
  </tbody>
</table>
<p>Ainda na barra: seletor rápido de perfil de calibração, <strong>desfazer</strong> (Ctrl+Z), <strong>ajustar</strong> a imagem à janela (F), <strong>1:1</strong> (um pixel da imagem por pixel da tela; tecla 1) e o indicador de zoom.</p>
<p>Detalhes:</p>
<ul>
  <li><strong>Trava de ângulo</strong>: com <strong>Shift</strong> pressionado, Distância, Caminho, Polígono e Calibrar travam a direção do segmento em múltiplos de 45°.</li>
  <li><strong>Círculo por três pontos</strong>: o app calcula o circuncírculo (único círculo que passa pelos três pontos). Pontos alinhados não formam círculo e a medida é recusada.</li>
  <li><strong>Contagem</strong>: os cliques vão para a mesma contagem até a troca de ferramenta; ao voltar para a Contagem, inicia-se uma nova contagem.</li>
  <li><strong>Desfazer</strong>: remove o último ponto da medida em construção; sem medida em construção, remove a última medida (na contagem ativa, remove o último ponto marcado). Ajustes feitos arrastando pontos não são desfeitos.</li>
  <li><strong>Valor provisório</strong>: durante o traçado de Distância, Caminho e Calibrar, o valor aparece ao lado do cursor.</li>
  <li>O rodapé mostra a dica de uso da ferramenta escolhida.</li>
</ul>
<h3 id="fórmulas">Fórmulas</h3>
<p>Sendo <code>k</code> o número de unidades (µm ou mm) por pixel:</p>
<table>
  <thead>
    <tr><th>Grandeza</th><th>Cálculo</th></tr>
  </thead>
  <tbody>
    <tr><td>Distância</td><td><code>k · √((x₂−x₁)² + (y₂−y₁)²)</code></td></tr>
    <tr><td>Inclinação</td><td><code>atan2(−(y₂−y₁), x₂−x₁)</code> em graus (positivo para cima, pois o eixo y da imagem cresce para baixo)</td></tr>
    <tr><td>Ângulo</td><td><code>acos((v₁·v₂) / (|v₁|·|v₂|))</code>, com <code>v₁</code> e <code>v₂</code> saindo do vértice</td></tr>
    <tr><td>Círculo</td><td>centro e raio <code>r</code> do circuncírculo; diâmetro <code>2kr</code>, perímetro <code>2πkr</code>, área <code>πr²k²</code></td></tr>
    <tr><td>Polígono</td><td>área pela fórmula do laço (<em>shoelace</em>): <code>½·|Σ(xᵢ·yᵢ₊₁ − xᵢ₊₁·yᵢ)|·k²</code></td></tr>
    <tr><td>Desvio-padrão</td><td>amostral: <code>√(Σ(v − média)² / (n − 1))</code></td></tr>
  </tbody>
</table>

<h2 id="exibição-das-medidas">Exibição das medidas</h2>
<p>Seção <strong>Exibição das medidas</strong> do painel direito:</p>
<ul>
  <li><strong>Unidade</strong> (µm, mm ou px) e <strong>Casas decimais</strong>: valem para a tela, a tabela e os arquivos exportados. Sem perfil ativo, os valores ficam em px qualquer que seja a unidade escolhida.</li>
  <li><strong>Cor</strong> e <strong>Espessura</strong> dos traços das medidas.</li>
  <li><strong>Barra de escala</strong>: escolhe automaticamente um valor redondo (1, 2 ou 5 × potência de 10) com cerca de 18% da largura.</li>
  <li><strong>Rótulos</strong>: número, rótulo e valor junto de cada medida.</li>
  <li><strong>Mira central</strong>: cruz vermelha no centro da imagem, útil para centralizar a amostra.</li>
  <li><strong>Grade</strong>: linhas com o espaçamento informado na unidade atual; não aparece se as linhas ficarem a menos de 4 pixels de distância na tela.</li>
  <li><strong>Carimbo</strong>: data, resolução e calibração no canto da imagem salva com medidas.</li>
</ul>

<h2 id="tabela-e-estatísticas">Tabela e estatísticas</h2>
<ul>
  <li>A seção <strong>Medidas</strong> lista cada medida com número, tipo, resultado principal, detalhes e rótulo editável.</li>
  <li>Sem calibração ativa, um aviso amarelo acima da tabela informa que os valores estão em pixels.</li>
  <li>Clicar numa linha seleciona a medida na imagem (destaque em amarelo); o botão ✕ apaga a medida.</li>
  <li>O bloco de estatísticas aparece quando há pelo menos duas medidas do mesmo tipo e resume o valor principal de cada tipo: comprimento (Distância e Caminho), ângulo, diâmetro (Círculo) e área (Retângulo e Polígono), com quantidade (n), média, desvio-padrão, mínimo e máximo.</li>
</ul>

<h2 id="arquivos-exportados">Arquivos exportados</h2>
<p>Seção <strong>Exportar</strong> do painel direito. Os arquivos vão para a pasta de downloads do navegador, com data e hora no nome. O prefixo do nome segue o idioma da interface.</p>
<table>
  <thead>
    <tr><th>Arquivo (PT / EN)</th><th>Botão</th><th>Conteúdo</th></tr>
  </thead>
  <tbody>
    <tr><td><code>foto_…png</code> / <code>photo_…png</code></td><td>Tirar foto (com a opção marcada)</td><td>Quadro com ajustes de imagem, sem medidas</td></tr>
    <tr><td><code>medidas_…png</code> / <code>measurements_…png</code></td><td>Imagem com medidas (ou Ctrl+S)</td><td>Resolução original + grade/mira (se ativas) + medidas + barra de escala + carimbo</td></tr>
    <tr><td><code>imagem_…png</code> / <code>image_…png</code></td><td>Imagem limpa</td><td>Resolução original, com ajustes de imagem, sem medidas</td></tr>
    <tr><td><code>medidas_…csv</code> / <code>measurements_…csv</code></td><td>Tabela CSV</td><td>Uma linha por medida</td></tr>
    <tr><td><code>video_…webm</code></td><td>Gravar vídeo</td><td>30 quadros por segundo, 8 Mbit/s, com ou sem medidas</td></tr>
    <tr><td><code>perfis_calibracao_…json</code> / <code>calibration_profiles_…json</code></td><td>Exportar (Calibração)</td><td>Perfis de calibração</td></tr>
  </tbody>
</table>
<p>O tamanho do traço e do texto na imagem exportada é proporcional à resolução, para continuar legível em imagens grandes.</p>
<p><strong>Limpar medidas</strong> apaga todas as medidas (pede confirmação).</p>
<h3 id="colunas-do-csv">Colunas do CSV</h3>
<p>Separador: ponto e vírgula (<code>;</code>). Codificação: UTF-8 com BOM (marca inicial que faz as planilhas reconhecerem acentos). Com <strong>CSV com vírgula decimal</strong> marcado, os números usam vírgula (padrão brasileiro). Os nomes das colunas e dos tipos seguem o idioma da interface; abaixo, em português.</p>
<table>
  <thead>
    <tr><th>Coluna</th><th>Descrição</th></tr>
  </thead>
  <tbody>
    <tr><td><code>id</code></td><td>Número da medida</td></tr>
    <tr><td><code>tipo</code></td><td>Distância, Caminho, Ângulo, Círculo, Retângulo, Polígono ou Contagem</td></tr>
    <tr><td><code>rotulo</code></td><td>Texto digitado na tabela</td></tr>
    <tr><td><code>comprimento</code></td><td>Distância, caminho ou diagonal do retângulo</td></tr>
    <tr><td><code>largura</code>, <code>altura</code></td><td>Retângulo</td></tr>
    <tr><td><code>diametro</code>, <code>raio</code></td><td>Círculo</td></tr>
    <tr><td><code>perimetro</code></td><td>Círculo, retângulo e polígono</td></tr>
    <tr><td><code>area</code></td><td>Círculo, retângulo e polígono (unidade ao quadrado)</td></tr>
    <tr><td><code>angulo_graus</code></td><td>Ângulo medido, ou inclinação da Distância</td></tr>
    <tr><td><code>contagem</code></td><td>Quantidade de objetos</td></tr>
    <tr><td><code>unidade</code>, <code>unidade_area</code></td><td>Unidades usadas na linha</td></tr>
    <tr><td><code>perfil_calibracao</code>, <code>um_por_px</code></td><td>Perfil ativo e seu fator</td></tr>
    <tr><td><code>imagem</code></td><td>Nome do arquivo aberto ou identificador da foto</td></tr>
    <tr><td><code>resolucao_px</code></td><td>Resolução da imagem medida</td></tr>
    <tr><td><code>data_hora</code></td><td>Momento da exportação</td></tr>
    <tr><td><code>pontos_px</code></td><td>Coordenadas dos pontos em pixels da imagem (<code>x y | x y | …</code>), para reprocessamento</td></tr>
  </tbody>
</table>

<h2 id="idioma-tema-atalhos-e-ajuda">Idioma, tema, atalhos e ajuda</h2>
<p>Botões à direita da barra superior:</p>
<ul>
  <li><strong>PT / EN</strong>: idioma da interface, da ajuda, das mensagens e dos arquivos exportados. Na primeira abertura, o app usa português se o navegador estiver em português e inglês nos demais casos. A escolha fica salva.</li>
  <li><strong>Tema</strong> (ícone de sol ou lua): alterna entre tema escuro e claro. A escolha fica salva. O tema não altera as imagens exportadas.</li>
  <li><strong>Atalhos</strong>: janela com todos os atalhos de teclado e mouse.</li>
  <li><strong>Ajuda</strong> (ou <strong>F1</strong>): esta documentação, com as abas Tutorial, Referência e Histórico de versões, índice lateral e busca de texto (<strong>Enter</strong> vai para a próxima ocorrência; <strong>Shift+Enter</strong>, para a anterior). <strong>Esc</strong> fecha as janelas.</li>
</ul>
<p>O conteúdo da ajuda fica no arquivo <code>js/ajuda_conteudo.js</code>, em HTML (linguagem das páginas da web), com uma versão em português e outra em inglês. Alterar esse arquivo altera a ajuda.</p>
<h3 id="atalhos">Atalhos</h3>
<table>
  <thead>
    <tr><th>Ação</th><th>Atalho</th></tr>
  </thead>
  <tbody>
    <tr><td>Ferramentas</td><td>V, L, P, A, C, R, G, N</td></tr>
    <tr><td>Travar a linha em 0°, 45° ou 90°</td><td>Segurar Shift</td></tr>
    <tr><td>Tirar foto / voltar ao vivo</td><td>Espaço</td></tr>
    <tr><td>Ajustar imagem à janela</td><td>F</td></tr>
    <tr><td>Zoom 1:1</td><td>1</td></tr>
    <tr><td>Concluir caminho ou polígono</td><td>Enter ou duplo clique</td></tr>
    <tr><td>Cancelar medida em construção ou calibração</td><td>Esc</td></tr>
    <tr><td>Apagar medida selecionada</td><td>Delete ou Backspace</td></tr>
    <tr><td>Desfazer</td><td>Ctrl+Z</td></tr>
    <tr><td>Salvar imagem com medidas</td><td>Ctrl+S</td></tr>
    <tr><td>Abrir ou fechar a ajuda</td><td>F1</td></tr>
    <tr><td>Zoom centrado no cursor</td><td>Roda do mouse</td></tr>
    <tr><td>Mover a imagem</td><td>Arrastar com o botão direito ou do meio; com Selecionar, arrastar o fundo</td></tr>
    <tr><td>Ajustar uma medida</td><td>Arrastar um ponto com Selecionar</td></tr>
  </tbody>
</table>
<p>Os atalhos de letra não funcionam enquanto um campo de texto estiver em uso.</p>

<h2 id="armazenamento-local">Armazenamento local</h2>
<p>Configurações (idioma, tema, unidade, cor, ajustes, diagonal do monitor, câmera e resolução escolhidas, seções abertas ou fechadas) e perfis de calibração ficam no <code>localStorage</code> (armazenamento local do navegador), nas chaves <code>microscopioUsbWeb.config</code> e <code>microscopioUsbWeb.perfis</code>. Esse armazenamento é próprio de cada navegador: perfis criados num navegador não aparecem em outro. Para levar os perfis, usar <strong>Exportar</strong> e <strong>Importar</strong> em <strong>Calibração → Cópia de segurança dos perfis</strong>.</p>
<p>Medidas e fotos <strong>não</strong> são guardadas entre sessões: devem ser exportadas antes de fechar a aba.</p>

<h2 id="arquitetura">Arquitetura</h2>
<p>O app é uma página estática (HTML, CSS e JavaScript puros, sem bibliotecas externas). As APIs (interfaces de programação oferecidas pelo navegador) usadas são:</p>
<table>
  <thead>
    <tr><th>API</th><th>Uso no app</th></tr>
  </thead>
  <tbody>
    <tr><td><code>getUserMedia</code></td><td>Acesso à câmera USB</td></tr>
    <tr><td><code>enumerateDevices</code></td><td>Lista de câmeras disponíveis</td></tr>
    <tr><td><code>canvas</code> 2D</td><td>Desenho da imagem, das medidas e composição dos arquivos exportados</td></tr>
    <tr><td><code>MediaRecorder</code></td><td>Gravação de vídeo a partir do <code>canvas</code></td></tr>
    <tr><td><code>localStorage</code></td><td>Armazenamento das configurações e dos perfis de calibração</td></tr>
    <tr><td><code>DecompressionStream</code></td><td>Descompressão Deflate de arquivos TIFF</td></tr>
  </tbody>
</table>
<table>
  <thead>
    <tr><th>Arquivo</th><th>Função</th></tr>
  </thead>
  <tbody>
    <tr><td><code>index.html</code></td><td>Estrutura da interface e ícones (SVG, formato de desenho vetorial)</td></tr>
    <tr><td><code>css/estilo.css</code></td><td>Aparência, temas claro e escuro</td></tr>
    <tr><td><code>js/i18n.js</code></td><td>Textos da interface em português e inglês</td></tr>
    <tr><td><code>js/app.js</code></td><td>Lógica principal: câmera, vista, medidas, calibração, exportação e gravação</td></tr>
    <tr><td><code>js/tiff.js</code></td><td>Leitor de imagens TIFF escrito para o projeto</td></tr>
    <tr><td><code>js/ajuda.js</code></td><td>Janela de ajuda: abas, índice lateral e busca</td></tr>
    <tr><td><code>js/ajuda_conteudo.js</code></td><td>Conteúdo da ajuda em HTML, em português e inglês</td></tr>
  </tbody>
</table>
<p>Fluxo de cada quadro:</p>
<ol>
  <li>A fonte (vídeo ao vivo ou foto congelada) é desenhada num <code>canvas</code> interno do tamanho da imagem original, já com os ajustes de imagem e o espelhamento. Esse é o <strong>quadro processado</strong>.</li>
  <li>O quadro processado é desenhado na tela com o zoom e o deslocamento atuais, e as medidas são desenhadas por cima.</li>
  <li>Na exportação e na gravação, o quadro processado e as medidas são compostos num <code>canvas</code> na resolução original, independentemente do zoom da tela.</li>
</ol>
<p>As medidas são guardadas em <strong>coordenadas da imagem</strong> (pixels da imagem original), por isso não dependem do zoom e saem exatas na exportação.</p>
<p>O navegador só permite a câmera em contexto seguro (<em>secure context</em>): páginas <code>https://</code>, servidas pelo próprio computador (<code>localhost</code>) ou abertas direto do disco (<code>file://</code>), como é o caso deste app.</p>
<p>O código tem comentários em português e inglês nos pontos principais; os nomes de funções e variáveis estão em português. O <code>js/app.js</code> está dividido em 12 seções numeradas, listadas no cabeçalho do arquivo.</p>

<h2 id="solução-de-problemas">Solução de problemas</h2>
<table>
  <thead>
    <tr><th>Sintoma</th><th>Causa provável e solução</th></tr>
  </thead>
  <tbody>
    <tr><td>Medidas em px mesmo com µm escolhido</td><td>Não há perfil de calibração ativo (aviso amarelo na seção <strong>Medidas</strong> e etiqueta &quot;Sem calibração&quot; no topo). Escolher um perfil no seletor da barra de ferramentas ou calibrar. Com a unidade <strong>px</strong> escolhida, os valores também ficam em pixels.</td></tr>
    <tr><td>Perfis de calibração sumiram</td><td>O app foi aberto em outro navegador ou os dados de navegação foram apagados. Importar a cópia de segurança dos perfis.</td></tr>
    <tr><td>Câmera não liga (mensagem com <code>NotAllowedError</code>)</td><td>Permissão negada. Clicar no ícone à esquerda do endereço, liberar <strong>Câmera</strong> e clicar em <strong>Ligar câmera</strong> de novo. No Brave, conferir também <code>brave://settings/content/camera</code> (deve permitir que os sites peçam a câmera, sem bloqueio para o endereço do app).</td></tr>
    <tr><td>Câmera não liga (mensagem com <code>NotFoundError</code>)</td><td>O navegador não encontrou câmera. No terminal, <code>ls /dev/video*</code> deve listar ao menos um dispositivo; se não listar, testar outro cabo ou porta USB. Se o dispositivo existe, o navegador pode estar instalado como <em>snap</em> (pacote isolado do Ubuntu) sem acesso à câmera: <code>snap connections brave</code> mostra a ligação <code>camera</code>; para ligá-la, <code>sudo snap connect brave:camera</code> (ou <code>chromium:camera</code>, <code>firefox:camera</code>).</td></tr>
    <tr><td>Câmera não liga (mensagem com <code>NotReadableError</code>)</td><td>Outro programa usa a câmera (Cheese, OBS, videoconferência) ou o sistema bloqueou o acesso. Fechar os outros programas e tentar de novo.</td></tr>
    <tr><td>&quot;O navegador não oferece acesso à câmera nesta página&quot;</td><td>Página aberta por um endereço de rede (ex.: um servidor em outro computador). Abrir o <code>index.html</code> direto do disco.</td></tr>
    <tr><td>Resolução menor que a pedida</td><td>A câmera não oferece a resolução pedida; o navegador usa a mais próxima disponível.</td></tr>
    <tr><td>Etiqueta de calibração amarela com &quot;feita em …&quot;</td><td>A resolução atual difere da usada na calibração. Voltar à resolução original ou recalibrar.</td></tr>
    <tr><td>TIFF não abre</td><td>O rodapé informa o motivo. Compressão JPEG, CCITT e BigTIFF não são suportados: salvar o arquivo novamente como TIFF sem compressão ou LZW, ou como PNG.</td></tr>
    <tr><td>Acentos errados ao abrir o CSV</td><td>Na importação do LibreOffice Calc, escolher conjunto de caracteres UTF-8 e separador ponto e vírgula.</td></tr>
    <tr><td>Vídeo <code>.webm</code> não abre</td><td>Usar o VLC ou o próprio navegador para reproduzir.</td></tr>
  </tbody>
</table>
`,

    historico: `
<h1 id="histórico-de-versões">Histórico de versões</h1>
<h2 id="221--2026-12-16">2.2.1 — 2026-12-16</h2>
<ul>
  <li>Documentação: o app funciona em qualquer sistema operacional e nos navegadores modernos; testes feitos no Google Chrome e no Brave, em Linux.</li>
</ul>

<h2 id="220--2026-12-16">2.2.0 — 2026-12-16</h2>
<ul>
  <li>O app lembra quais seções dos painéis ficaram abertas ou fechadas e as reabre do mesmo jeito.</li>
</ul>

<h2 id="210--2026-12-16">2.1.0 — 2026-12-16</h2>
<ul>
  <li>Ajuda totalmente dentro do app: conteúdo em <code>js/ajuda_conteudo.js</code> (HTML, português e inglês); removidos a pasta <code>docs/</code>, o <code>CHANGELOG.md</code> e os scripts <code>start.sh</code> e <code>build_help.sh</code>.</li>
  <li>O app passa a ser aberto apenas pelo <code>index.html</code>, sem servidor local.</li>
  <li>Textos da ajuda revisados (títulos sem subtítulos, redação impessoal).</li>
  <li>Repositório com um único <code>README.md</code> (em inglês) e a captura de tela em <code>images/</code>.</li>
</ul>

<h2 id="200--2026-12-16">2.0.0 — 2026-12-16</h2>
<ul>
  <li>Novo layout em três colunas: painel <strong>Aquisição</strong> à esquerda (câmera, ajustes da imagem, calibração), imagem no centro e painel <strong>Medição</strong> à direita (exibição das medidas, tabela, estatísticas e exportação).</li>
  <li>Interface em português e inglês, com seletor <strong>PT/EN</strong> na barra superior; mensagens, ajuda, nomes de arquivos exportados e colunas do CSV seguem o idioma.</li>
  <li>Ícones próprios em SVG no lugar dos emojis.</li>
  <li>Janela <strong>Atalhos</strong> com todos os atalhos de teclado e mouse.</li>
  <li>Rodapé centralizado em duas linhas: mensagem em cima; cursor e ampliação embaixo.</li>
  <li>Ajuda revisada para o novo layout, em português (<code>docs/pt</code>) e inglês (<code>docs/en</code>).</li>
  <li>Mensagens de erro da câmera com o código do erro e orientações para o Brave e para navegadores instalados como <em>snap</em>.</li>
  <li>Scripts renomeados: <code>iniciar.sh</code> → <code>start.sh</code> e <code>gerar_ajuda.sh</code> → <code>build_help.sh</code>.</li>
  <li>Comentários do código em português e inglês.</li>
  <li>README em inglês para o GitHub, com captura de tela.</li>
</ul>

<h2 id="120--2026-12-04">1.2.0 — 2026-12-04</h2>
<ul>
  <li>O app passa a funcionar completo abrindo o <code>index.html</code> direto do disco, sem servidor; o <code>iniciar.sh</code> vira opcional.</li>
  <li>Ajuda disponível sem servidor: cópia embutida da documentação em <code>js/documentos.js</code>, gerada pelo novo script <code>gerar_ajuda.sh</code> (executado também pelo <code>iniciar.sh</code>). Com o servidor local, a ajuda continua lendo os arquivos <code>.md</code> atuais.</li>
  <li>Mensagens sobre o acesso à câmera atualizadas.</li>
</ul>

<h2 id="110--2026-12-04">1.1.0 — 2026-12-04</h2>
<ul>
  <li>Janela de ajuda (botão <strong>❓ Ajuda</strong> ou F1) com tutorial, referência e histórico, lidos de <code>docs/</code> e <code>CHANGELOG.md</code>, com índice lateral e busca.</li>
  <li>Tema claro e escuro, com a escolha salva.</li>
  <li>Leitura de imagens TIFF por módulo próprio (<code>js/tiff.js</code>): sem compressão, LZW, PackBits e Deflate; 1 a 32 bits; cinza, RGB, paleta e CMYK; faixas ou blocos.</li>
  <li>Identificação do tipo de imagem pelos primeiros bytes do arquivo, com mensagem clara para formatos não suportados.</li>
  <li>Seletor rápido de perfil de calibração na barra de ferramentas.</li>
  <li>Aviso no painel de medidas quando não há calibração ativa (valores em pixels).</li>
  <li>Perfis: anotação de como reproduzir o zoom, renomear, criar a partir de um fator conhecido (µm/px), exportar e importar cópia de segurança em JSON, ordem alfabética.</li>
  <li>Campo de visão (tamanho real da área da imagem) exibido para o perfil ativo.</li>
  <li>Estimativa da ampliação na tela, a partir da diagonal do monitor.</li>
  <li><code>iniciar.sh</code> avisa quando a porta 8080 está ocupada (perfis ficam separados por porta).</li>
</ul>

<h2 id="100--2026-12-04">1.0.0 — 2026-12-04</h2>
<p>Primeira versão.</p>
<ul>
  <li>Câmera ao vivo com escolha de dispositivo e resolução.</li>
  <li>Foto congelada com download opcional; abertura de imagens do disco.</li>
  <li>Gravação de vídeo WebM com ou sem medidas.</li>
  <li>Calibração por linha de referência com perfis nomeados.</li>
  <li>Ferramentas: distância, caminho, ângulo, círculo por três pontos, retângulo, polígono e contagem.</li>
  <li>Tabela de medidas com rótulos e estatísticas por tipo.</li>
  <li>Exportação PNG (com e sem medidas, barra de escala e carimbo) e CSV.</li>
  <li>Ajustes de brilho, contraste, saturação, tons de cinza, negativo e espelhamento.</li>
  <li>Grade calibrada, mira central, zoom e deslocamento da imagem.</li>
</ul>
`,

  },

  /* ============================================================ English */
  en: {
    tutorial: `
<h1 id="tutorial">Tutorial</h1>
<p>Step-by-step guide to USB Microscope Web. Details of every feature and troubleshooting are in the <a href="#" data-aba="referencia">Reference</a> tab.</p>

<h2 id="1-connect-the-microscope">1. Connect the microscope</h2>
<p>Plug the microscope into a USB port of the computer.</p>

<h2 id="2-open-the-app">2. Open the app</h2>
<ol>
  <li>In the file manager, right-click <code>index.html</code> (in the project folder) and choose <strong>Open With</strong> and a modern browser (Chrome, Brave, Edge or Firefox).</li>
  <li>Choose the language with the <strong>PT / EN</strong> buttons in the top-right corner.</li>
</ol>
<p>The window has the <strong>Acquisition</strong> panel on the left (camera, adjustments and calibration), the image in the centre with the measurement toolbar above it, and the <strong>Measurement</strong> panel on the right (display, table and export).</p>

<h2 id="3-start-the-camera">3. Start the camera</h2>
<ol>
  <li>In the <strong>Acquisition</strong> panel, <strong>Camera</strong> section, choose the <strong>Requested resolution</strong> (the highest the microscope offers; 1280 × 720 is a good start).</li>
  <li>Click <strong>Start camera</strong> and allow access when the browser asks.</li>
  <li>If there is more than one camera (for example, the laptop webcam), choose the microscope under <strong>Device</strong>.</li>
  <li>Adjust the focus on the microscope itself until the image is sharp.</li>
</ol>
<p>The actual resolution delivered by the camera appears in the top bar (e.g. <code>1280 × 720</code>).</p>

<h2 id="4-calibrate">4. Calibrate</h2>
<p>Calibration tells the app how many micrometres (µm, thousandth of a millimetre) fit in one pixel (image dot). It is done once for each zoom level of the microscope.</p>
<ol>
  <li>Place a millimetre ruler or a calibration slide (glass slide with a precisely engraved scale) under the microscope.</li>
  <li>With the same zoom that will be used for measuring, focus on the scale.</li>
  <li>Click <strong>Take photo</strong> to freeze the image.</li>
  <li>In the <strong>Calibration</strong> section, click <strong>Calibrate (draw line)</strong>.</li>
  <li>Click a scale mark and then another mark at a known distance (e.g. 1 mm). Holding <strong>Shift</strong> keeps the line perfectly horizontal. For more precision, zoom in with the mouse wheel before clicking.</li>
  <li>In the box that appears, enter the <strong>Real length</strong> (e.g. <code>1</code> and <code>mm</code>).</li>
  <li>Name the profile after the zoom used (e.g. <code>Zoom 200x</code>).</li>
  <li>Under <strong>Note</strong>, record how to reproduce this zoom: the zoom ring position (scale printed on the ring or a pen mark) and the stand height (e.g. <code>ring at mark 3, stand at 2 cm</code>).</li>
  <li>Click <strong>Apply and save</strong>.</li>
  <li>Repeat steps 2 to 9 for each frequently used zoom position, each with its own name.</li>
  <li>Open <strong>Profile backup</strong> and click <strong>Export</strong> to keep a copy of the calibrations.</li>
</ol>
<p>The calibration tag in the top bar turns green with the active profile, and measurements are now in µm. In later sessions there is no need to calibrate again: set the ring to the noted mark and choose the profile in the selector with the ruler icon, in the toolbar above the image.</p>

<h2 id="5-photograph-the-sample">5. Photograph the sample</h2>
<ol>
  <li>Replace the ruler with the sample, without changing the zoom, and check that the profile selector shows the profile for this zoom (without a profile, the table shows a yellow warning and values are in pixels).</li>
  <li>Click <strong>Live</strong> to return to the camera image.</li>
  <li>Focus and click <strong>Take photo</strong> (or the <strong>Space</strong> key). With <strong>Download the photo file when taken</strong> checked, the original photo also goes to the downloads folder.</li>
</ol>
<p>To measure an image already saved (PNG, JPEG, TIFF and others), click <strong>Open image…</strong> or drag the file onto the image area, and choose the profile of the zoom it was taken at.</p>

<h2 id="6-measure">6. Measure</h2>
<ol>
  <li>Choose the tool in the bar above the image (the status bar shows how to use the chosen tool):
    <ul>
      <li><strong>Distance</strong>: click the start and the end.</li>
      <li><strong>Path</strong>: click each point and finish with <strong>Enter</strong>.</li>
      <li><strong>Angle</strong>: click one side, the vertex (corner) and the other side.</li>
      <li><strong>Circle</strong>: click three points on the object edge.</li>
      <li><strong>Rectangle</strong>: click two opposite corners.</li>
      <li><strong>Polygon</strong>: click around the outline and close by clicking the first point.</li>
      <li><strong>Count</strong>: click each object to be counted.</li>
    </ul>
  </li>
  <li>Each measurement goes into the table of the <strong>Measurements</strong> section, in the <strong>Measurement</strong> panel.</li>
  <li>To correct one, choose <strong>Select</strong> and drag the square points of the measurement.</li>
  <li>To identify a measurement, type a text in the <strong>Label</strong> field of the table (e.g. <code>cell A</code>).</li>
</ol>

<h2 id="7-save-the-image-and-the-table">7. Save the image and the table</h2>
<p>In the <strong>Export</strong> section of the <strong>Measurement</strong> panel:</p>
<ol>
  <li>Click <strong>Image with measurements (PNG)</strong>: creates a PNG at the original resolution, with the measurements, the scale bar and the date and calibration stamp.</li>
  <li>Click <strong>CSV table</strong>: creates the spreadsheet with all measurements, which opens in LibreOffice Calc.</li>
</ol>
<p>Files go to the browser downloads folder (usually <code>~/Downloads</code>).</p>

<h2 id="8-record-video">8. Record video</h2>
<ol>
  <li>With the live image, click <strong>Record video</strong> in the <strong>Camera</strong> section.</li>
  <li>Click <strong>Stop recording</strong> to finish. The <code>.webm</code> file goes to the downloads folder.</li>
</ol>
<p>With <strong>Include measurements in the video</strong> checked, the video carries the measurements and the scale bar.</p>

<h2 id="9-finish">9. Finish</h2>
<p>Close the browser tab.</p>
<p>The list of keyboard and mouse shortcuts is under the <strong>Shortcuts</strong> button in the top bar.</p>
`,

    referencia: `
<h1 id="reference">Reference</h1>
<p>Detailed description of how USB Microscope Web works. For step-by-step use, see the <a href="#" data-aba="tutorial">Tutorial</a> tab.</p>

<h2 id="user-interface">User interface</h2>
<p>The window has five areas:</p>
<table>
  <thead>
    <tr><th>Area</th><th>Content</th></tr>
  </thead>
  <tbody>
    <tr><td>Top bar</td><td>Name and version; status tags (image source, resolution, active calibration, recording); <strong>PT/EN</strong> language selector; theme button; <strong>Shortcuts</strong>; <strong>Help</strong></td></tr>
    <tr><td>Left panel — <strong>Acquisition</strong></td><td><strong>Camera</strong>, <strong>Image adjustments</strong> and <strong>Calibration</strong> sections</td></tr>
    <tr><td>Centre</td><td>Measurement toolbar, quick profile selector, undo, fit, 1:1 zoom and zoom indicator; below, the image</td></tr>
    <tr><td>Right panel — <strong>Measurement</strong></td><td><strong>Measurement display</strong>, <strong>Measurements</strong> (table and statistics) and <strong>Export</strong> sections</td></tr>
    <tr><td>Status bar</td><td>Centred, on two lines: the current message (tool hint, warnings and errors) and, below, the cursor position in image pixels and the on-screen magnification</td></tr>
  </tbody>
</table>
<p>Each panel section can be expanded or collapsed by clicking its title. The app saves this state and reopens the sections as they were left.</p>
<p>In windows narrower than 1250 pixels, the tool buttons show only their icon (the name appears when hovering over the button). Below 1000 pixels, the panels move above and below the image.</p>

<h2 id="opening-the-app">Opening the app</h2>
<p>The app is opened from the <code>index.html</code> file in a modern browser: right-click → <strong>Open With</strong> and the browser, or drag the file into a browser window. There is no installation, server or terminal; everything runs in the browser and no image leaves the computer.</p>
<p>Since the app only uses standard browser features, it works on any operating system (Linux, Windows, macOS). Tests were made in Google Chrome and Brave, on Linux. Edge, Opera and Vivaldi use the same engine as Chrome (Chromium); Firefox offers the same features but was not tested; in Safari, image adjustments require version 18 or newer and video is recorded as MP4.</p>

<h2 id="camera-photo-and-video">Camera, photo and video</h2>
<p><strong>Camera</strong> section of the left panel:</p>
<ul>
  <li><strong>Device</strong>: camera in use. Names appear after the first access permission.</li>
  <li><strong>Requested resolution</strong>: resolution asked from the camera. If the camera does not offer it, the browser uses the closest one; the actual resolution appears in the top bar.</li>
  <li><strong>Start camera / Restart</strong> and <strong>Stop</strong>. Changing device or resolution while the camera is on restarts the camera.</li>
  <li><strong>Take photo</strong> (<strong>Space</strong> key): freezes the current frame to measure calmly. With <strong>Download the photo file when taken</strong> checked, the photo is also saved to the downloads folder.</li>
  <li><strong>Live</strong> (<strong>Space</strong> key with the photo on screen): returns to the camera image. Measurements stay in the table.</li>
  <li><strong>Record video / Stop recording</strong>: records WebM (open video format, played by browsers and VLC). With <strong>Include measurements in the video</strong> checked, the video carries the measurements, grid, crosshair and scale bar. While recording, the top bar shows <strong>● REC</strong> and the elapsed time.</li>
  <li><strong>Open image…</strong>: opens an image from the computer (see next section).</li>
</ul>

<h2 id="opening-images-and-tiff">Opening images and TIFF</h2>
<p>Images can be opened with the <strong>Open image…</strong> button or by dragging the file onto the image area. The file type is recognised from its first bytes (format signature), not only from the extension.</p>
<ul>
  <li><strong>PNG, JPEG, BMP, GIF and WebP</strong> are read by the browser itself.</li>
  <li><strong>TIFF</strong> (common in microscopy software) is read by the <code>js/tiff.js</code> module, because Chrome and Firefox do not display this format. Only the first image of the file is opened (TIFF files may contain several pages).</li>
</ul>
<table>
  <thead>
    <tr><th>TIFF feature</th><th>Support</th></tr>
  </thead>
  <tbody>
    <tr><td>Byte order</td><td>Intel (<code>II</code>) and Motorola (<code>MM</code>)</td></tr>
    <tr><td>Layout</td><td>Strips and tiles; interleaved samples or separate planes</td></tr>
    <tr><td>Compression</td><td>None, LZW, PackBits and Deflate (zlib), with or without horizontal predictor</td></tr>
    <tr><td>Colour</td><td>Grayscale, RGB, RGB with alpha, palette and CMYK</td></tr>
    <tr><td>Depth</td><td>1, 2, 4, 8, 16 and 32 bits per sample (signed and unsigned integers, floating point)</td></tr>
    <tr><td>Not supported</td><td>BigTIFF (over 4 GB), JPEG and CCITT (fax) compression, YCbCr colour</td></tr>
  </tbody>
</table>
<p>Images with more than 8 bits per sample (16 bits, floating point) are converted to 8 bits with automatic contrast: the lowest value in the image becomes black and the highest becomes white. Without this, a 12-bit image stored in 16 bits would look almost black. Measurements are not affected, since they depend only on pixel positions.</p>
<p>For an unsupported format, the status bar shows the reason (e.g. <code>JPEG compression is not supported</code>).</p>

<h2 id="image-adjustments">Image adjustments</h2>
<p><strong>Image adjustments</strong> section of the left panel:</p>
<ul>
  <li><strong>Brightness, Contrast, Saturation, Grayscale and Negative</strong> apply to the displayed image, the saved files and the video. The frozen photo keeps the original frame, so adjustments can be changed after taking the photo.</li>
  <li><strong>Mirror ↔ / ↕</strong> fixes the orientation of microscopes that flip the image. Set it before measuring: existing measurements do not follow mirroring (the status bar warns).</li>
  <li><strong>Reset adjustments</strong> restores all default values.</li>
</ul>

<h2 id="calibration">Calibration</h2>
<p>Calibration defines how many micrometres (µm, thousandth of a millimetre) correspond to one image pixel. Without calibration, all measurements are in pixels (px).</p>
<ul>
  <li>The factor is computed as <code>factor (µm/px) = real length in µm / line length in pixels</code> and stored in a <strong>profile</strong>.</li>
  <li>Each profile keeps name, factor, resolution of the image it was made on, the reference used (e.g. <code>1 mm = 369.70 px</code>), the date and an optional note on how to reproduce that zoom (e.g. <code>ring at mark 3, stand at 2 cm</code>).</li>
  <li>Saving a profile with an existing name replaces the previous one (recalibration).</li>
  <li>If the current resolution differs from the profile resolution, the calibration tag in the top bar turns yellow with the warning <code>made at W×H!</code>. The factor is not adjusted automatically, because changing resolution may also change the image crop on some microscopes; the right thing is to recalibrate.</li>
  <li>For more precision: draw the line over the longest known distance that fits in the image, zoom in on screen while clicking, and hold <strong>Shift</strong> to keep the line straight.</li>
</ul>
<h3 id="several-profiles">Several profiles</h3>
<p>The typical use is one profile per zoom ring position of the microscope (e.g. <code>Zoom 50x</code>, <code>Zoom 200x</code>, <code>Maximum zoom</code>). Profiles are stored in the browser and available in later sessions.</p>
<ul>
  <li><strong>Quick switch</strong>: profile selector in the toolbar (ruler icon) or <strong>Active profile</strong> in the <strong>Calibration</strong> section. Switching profile recomputes all measurements in the table.</li>
  <li><strong>Rename</strong> and <strong>Delete</strong>: buttons below the active profile.</li>
  <li><strong>Enter a known factor</strong>: creates a profile by typing the factor in µm/px, without drawing a line (useful for a noted value or one from another program). The field accepts a decimal comma or point.</li>
  <li><strong>Profile backup</strong>: <strong>Export</strong> writes all profiles to a JSON (structured text) file; <strong>Import</strong> reads that file. On import, a profile with an existing name is replaced. It moves profiles to another browser or another computer.</li>
  <li>Profiles are listed alphabetically, with numbers in numeric order (<code>Zoom 50x</code> before <code>Zoom 200x</code>).</li>
</ul>
<p>Below the active profile appear the note (&quot;How to reproduce&quot;), the reference, the resolution, the date and the <strong>field of view</strong>: real width × height, in mm, of the whole area shown in the image.</p>

<h2 id="magnification">Magnification</h2>
<p>The number printed on a USB microscope (e.g. <code>1000x</code>) is usually a marketing value, computed for a large monitor, and is no use for measuring. What matters for measuring is the <strong>µm per pixel</strong> factor from calibration.</p>
<p>To know the magnification the microscope is at:</p>
<ol>
  <li>When calibrating, note the zoom ring position (many models have a scale printed on the ring; otherwise a pen mark or tape works), use that position in the profile name and record extra details, such as stand height, in the <strong>Note</strong> field.</li>
  <li>When measuring again, set the ring to the same mark and choose the profile with that name.</li>
  <li>Compare the profile's <strong>field of view</strong> with what appears on screen: with a ruler under the microscope, the visible width should match the value shown. If it does not, recalibrate with the same name.</li>
</ol>
<p>The status bar also shows the <strong>on-screen magnification</strong>, an estimate of how many times larger the object appears on the monitor than its real size. It depends on the active calibration, the view zoom and the physical monitor size, entered under <strong>Calibration → On-screen magnification → Monitor diagonal</strong>:</p>
<pre><code>mm per monitor pixel    = diagonal (in) × 25.4 / screen diagonal (physical pixels)
on-screen magnification = (view zoom × physical pixels per logical pixel × mm per monitor pixel)
                          / (µm per image pixel / 1000)</code></pre>
<p>The value changes with the view zoom (mouse wheel) and is approximate, since the system may report the logical screen resolution instead of the physical one.</p>

<h2 id="measurement-tools">Measurement tools</h2>
<p>Toolbar above the image:</p>
<table>
  <thead>
    <tr><th>Tool</th><th>Key</th><th>Points</th><th>Results</th></tr>
  </thead>
  <tbody>
    <tr><td>Select</td><td>V</td><td>—</td><td>Selects measurements and lets their points be dragged</td></tr>
    <tr><td>Distance</td><td>L</td><td>2 (click-click or drag)</td><td>Length and slope from horizontal</td></tr>
    <tr><td>Path</td><td>P</td><td>2 or more; ends with Enter or double-click</td><td>Total length and number of segments</td></tr>
    <tr><td>Angle</td><td>A</td><td>3 (side, vertex, side)</td><td>Angle and its supplement (180° minus the angle)</td></tr>
    <tr><td>Circle</td><td>C</td><td>3 edge points</td><td>Diameter, radius, perimeter and area</td></tr>
    <tr><td>Rectangle</td><td>R</td><td>2 opposite corners (click-click or drag)</td><td>Width, height, area, perimeter and diagonal</td></tr>
    <tr><td>Polygon</td><td>G</td><td>3 or more; closes on the first point, Enter or double-click</td><td>Area and perimeter</td></tr>
    <tr><td>Count</td><td>N</td><td>1 per object</td><td>Number of marked objects</td></tr>
  </tbody>
</table>
<p>Also in the bar: quick calibration profile selector, <strong>undo</strong> (Ctrl+Z), <strong>fit</strong> the image to the window (F), <strong>1:1</strong> (one image pixel per screen pixel; key 1) and the zoom indicator.</p>
<p>Details:</p>
<ul>
  <li><strong>Angle lock</strong>: with <strong>Shift</strong> held, Distance, Path, Polygon and Calibrate lock the segment direction to multiples of 45°.</li>
  <li><strong>Three-point circle</strong>: the app computes the circumcircle (the only circle through the three points). Collinear points form no circle and the measurement is refused.</li>
  <li><strong>Count</strong>: clicks go to the same count until the tool is changed; returning to Count starts a new count.</li>
  <li><strong>Undo</strong>: removes the last point of the measurement in progress; with none in progress, removes the last measurement (in the active count, removes the last marked point). Adjustments made by dragging points are not undone.</li>
  <li><strong>Provisional value</strong>: while drawing Distance, Path and Calibrate, the value appears next to the cursor.</li>
  <li>The status bar shows the usage hint of the chosen tool.</li>
</ul>
<h3 id="formulas">Formulas</h3>
<p>With <code>k</code> being the number of units (µm or mm) per pixel:</p>
<table>
  <thead>
    <tr><th>Quantity</th><th>Computation</th></tr>
  </thead>
  <tbody>
    <tr><td>Distance</td><td><code>k · √((x₂−x₁)² + (y₂−y₁)²)</code></td></tr>
    <tr><td>Slope</td><td><code>atan2(−(y₂−y₁), x₂−x₁)</code> in degrees (positive upwards, since the image y axis grows downwards)</td></tr>
    <tr><td>Angle</td><td><code>acos((v₁·v₂) / (|v₁|·|v₂|))</code>, with <code>v₁</code> and <code>v₂</code> leaving the vertex</td></tr>
    <tr><td>Circle</td><td>circumcircle centre and radius <code>r</code>; diameter <code>2kr</code>, perimeter <code>2πkr</code>, area <code>πr²k²</code></td></tr>
    <tr><td>Polygon</td><td>area by the shoelace formula: <code>½·|Σ(xᵢ·yᵢ₊₁ − xᵢ₊₁·yᵢ)|·k²</code></td></tr>
    <tr><td>Standard deviation</td><td>sample: <code>√(Σ(v − mean)² / (n − 1))</code></td></tr>
  </tbody>
</table>

<h2 id="measurement-display">Measurement display</h2>
<p><strong>Measurement display</strong> section of the right panel:</p>
<ul>
  <li><strong>Unit</strong> (µm, mm or px) and <strong>Decimal places</strong>: apply to the screen, the table and exported files. Without an active profile, values are in px whatever unit is chosen.</li>
  <li><strong>Colour</strong> and <strong>Line width</strong> of the measurement strokes.</li>
  <li><strong>Scale bar</strong>: automatically picks a round value (1, 2 or 5 × a power of 10) about 18% of the width.</li>
  <li><strong>Labels</strong>: number, label and value next to each measurement.</li>
  <li><strong>Centre crosshair</strong>: red cross at the image centre, useful to centre the sample.</li>
  <li><strong>Grid</strong>: lines spaced by the value entered in the current unit; hidden if the lines would be less than 4 pixels apart on screen.</li>
  <li><strong>Stamp</strong>: date, resolution and calibration in the corner of the image saved with measurements.</li>
</ul>

<h2 id="table-and-statistics">Table and statistics</h2>
<ul>
  <li>The <strong>Measurements</strong> section lists each measurement with number, type, main result, details and an editable label.</li>
  <li>Without an active calibration, a yellow warning above the table says values are in pixels.</li>
  <li>Clicking a row selects the measurement in the image (yellow highlight); the ✕ button deletes it.</li>
  <li>The statistics block appears when there are at least two measurements of the same type and summarises the main value of each type: length (Distance and Path), angle, diameter (Circle) and area (Rectangle and Polygon), with count (n), mean, standard deviation, minimum and maximum.</li>
</ul>

<h2 id="exported-files">Exported files</h2>
<p><strong>Export</strong> section of the right panel. Files go to the browser downloads folder, with date and time in the name. The name prefix follows the interface language.</p>
<table>
  <thead>
    <tr><th>File (EN / PT)</th><th>Button</th><th>Content</th></tr>
  </thead>
  <tbody>
    <tr><td><code>photo_…png</code> / <code>foto_…png</code></td><td>Take photo (with the option checked)</td><td>Frame with image adjustments, without measurements</td></tr>
    <tr><td><code>measurements_…png</code> / <code>medidas_…png</code></td><td>Image with measurements (or Ctrl+S)</td><td>Original resolution + grid/crosshair (if on) + measurements + scale bar + stamp</td></tr>
    <tr><td><code>image_…png</code> / <code>imagem_…png</code></td><td>Clean image</td><td>Original resolution, with image adjustments, without measurements</td></tr>
    <tr><td><code>measurements_…csv</code> / <code>medidas_…csv</code></td><td>CSV table</td><td>One row per measurement</td></tr>
    <tr><td><code>video_…webm</code></td><td>Record video</td><td>30 frames per second, 8 Mbit/s, with or without measurements</td></tr>
    <tr><td><code>calibration_profiles_…json</code> / <code>perfis_calibracao_…json</code></td><td>Export (Calibration)</td><td>Calibration profiles</td></tr>
  </tbody>
</table>
<p>Line width and text size in the exported image are proportional to the resolution, so they stay readable on large images.</p>
<p><strong>Clear measurements</strong> deletes all measurements (asks for confirmation).</p>
<h3 id="csv-columns">CSV columns</h3>
<p>Separator: semicolon (<code>;</code>). Encoding: UTF-8 with BOM (leading mark that makes spreadsheets recognise accents). With <strong>CSV with decimal comma</strong> checked, numbers use a comma; uncheck it for a decimal point. Column and type names follow the interface language; below, in English.</p>
<table>
  <thead>
    <tr><th>Column</th><th>Description</th></tr>
  </thead>
  <tbody>
    <tr><td><code>id</code></td><td>Measurement number</td></tr>
    <tr><td><code>type</code></td><td>Distance, Path, Angle, Circle, Rectangle, Polygon or Count</td></tr>
    <tr><td><code>label</code></td><td>Text typed in the table</td></tr>
    <tr><td><code>length</code></td><td>Distance, path or rectangle diagonal</td></tr>
    <tr><td><code>width</code>, <code>height</code></td><td>Rectangle</td></tr>
    <tr><td><code>diameter</code>, <code>radius</code></td><td>Circle</td></tr>
    <tr><td><code>perimeter</code></td><td>Circle, rectangle and polygon</td></tr>
    <tr><td><code>area</code></td><td>Circle, rectangle and polygon (squared unit)</td></tr>
    <tr><td><code>angle_deg</code></td><td>Measured angle, or Distance slope</td></tr>
    <tr><td><code>count</code></td><td>Number of objects</td></tr>
    <tr><td><code>unit</code>, <code>area_unit</code></td><td>Units used in the row</td></tr>
    <tr><td><code>calibration_profile</code>, <code>um_per_px</code></td><td>Active profile and its factor</td></tr>
    <tr><td><code>image</code></td><td>Name of the opened file or photo identifier</td></tr>
    <tr><td><code>resolution_px</code></td><td>Resolution of the measured image</td></tr>
    <tr><td><code>date_time</code></td><td>Export time</td></tr>
    <tr><td><code>points_px</code></td><td>Point coordinates in image pixels (<code>x y | x y | …</code>), for reprocessing</td></tr>
  </tbody>
</table>

<h2 id="language-theme-shortcuts-and-help">Language, theme, shortcuts and help</h2>
<p>Buttons on the right of the top bar:</p>
<ul>
  <li><strong>PT / EN</strong>: language of the interface, help, messages and exported files. On first use, the app uses Portuguese if the browser is in Portuguese and English otherwise. The choice is saved.</li>
  <li><strong>Theme</strong> (sun or moon icon): switches between dark and light themes. The choice is saved. The theme does not affect exported images.</li>
  <li><strong>Shortcuts</strong>: window with all keyboard and mouse shortcuts.</li>
  <li><strong>Help</strong> (or <strong>F1</strong>): this documentation, with Tutorial, Reference and Version history tabs, a side index and text search (<strong>Enter</strong> goes to the next match; <strong>Shift+Enter</strong>, to the previous one). <strong>Esc</strong> closes the windows.</li>
</ul>
<p>Help content is in the file <code>js/ajuda_conteudo.js</code>, in HTML (the language of web pages), with a Portuguese and an English version. Editing that file changes the help.</p>
<h3 id="shortcuts">Shortcuts</h3>
<table>
  <thead>
    <tr><th>Action</th><th>Shortcut</th></tr>
  </thead>
  <tbody>
    <tr><td>Tools</td><td>V, L, P, A, C, R, G, N</td></tr>
    <tr><td>Lock the line to 0°, 45° or 90°</td><td>Hold Shift</td></tr>
    <tr><td>Take photo / back to live</td><td>Space</td></tr>
    <tr><td>Fit image to window</td><td>F</td></tr>
    <tr><td>Zoom 1:1</td><td>1</td></tr>
    <tr><td>Finish path or polygon</td><td>Enter or double-click</td></tr>
    <tr><td>Cancel measurement in progress or calibration</td><td>Esc</td></tr>
    <tr><td>Delete selected measurement</td><td>Delete or Backspace</td></tr>
    <tr><td>Undo</td><td>Ctrl+Z</td></tr>
    <tr><td>Save image with measurements</td><td>Ctrl+S</td></tr>
    <tr><td>Open or close help</td><td>F1</td></tr>
    <tr><td>Zoom centred on the cursor</td><td>Mouse wheel</td></tr>
    <tr><td>Move the image</td><td>Drag with the right or middle button; with Select, drag the background</td></tr>
    <tr><td>Adjust a measurement</td><td>Drag a point with Select</td></tr>
  </tbody>
</table>
<p>Letter shortcuts do not work while a text field is in use.</p>

<h2 id="local-storage">Local storage</h2>
<p>Settings (language, theme, unit, colour, adjustments, monitor diagonal, chosen camera and resolution, open or closed sections) and calibration profiles are kept in <code>localStorage</code> (the browser's local storage), under the keys <code>microscopioUsbWeb.config</code> and <code>microscopioUsbWeb.perfis</code>. This storage belongs to each browser: profiles created in one browser do not appear in another. To move profiles, use <strong>Export</strong> and <strong>Import</strong> under <strong>Calibration → Profile backup</strong>.</p>
<p>Measurements and photos are <strong>not</strong> kept between sessions: they must be exported before closing the tab.</p>

<h2 id="architecture">Architecture</h2>
<p>The app is a static page (plain HTML, CSS and JavaScript, no external libraries). The browser APIs (programming interfaces) used are:</p>
<table>
  <thead>
    <tr><th>API</th><th>Use in the app</th></tr>
  </thead>
  <tbody>
    <tr><td><code>getUserMedia</code></td><td>USB camera access</td></tr>
    <tr><td><code>enumerateDevices</code></td><td>List of available cameras</td></tr>
    <tr><td><code>canvas</code> 2D</td><td>Drawing the image and measurements, and composing exported files</td></tr>
    <tr><td><code>MediaRecorder</code></td><td>Video recording from the <code>canvas</code></td></tr>
    <tr><td><code>localStorage</code></td><td>Storage of settings and calibration profiles</td></tr>
    <tr><td><code>DecompressionStream</code></td><td>Deflate decompression of TIFF files</td></tr>
  </tbody>
</table>
<table>
  <thead>
    <tr><th>File</th><th>Role</th></tr>
  </thead>
  <tbody>
    <tr><td><code>index.html</code></td><td>Interface structure and icons (SVG, vector drawing format)</td></tr>
    <tr><td><code>css/estilo.css</code></td><td>Appearance, light and dark themes</td></tr>
    <tr><td><code>js/i18n.js</code></td><td>Interface texts in Portuguese and English</td></tr>
    <tr><td><code>js/app.js</code></td><td>Main logic: camera, view, measurements, calibration, export and recording</td></tr>
    <tr><td><code>js/tiff.js</code></td><td>TIFF image reader written for the project</td></tr>
    <tr><td><code>js/ajuda.js</code></td><td>Help window: tabs, side index and search</td></tr>
    <tr><td><code>js/ajuda_conteudo.js</code></td><td>Help content in HTML, in Portuguese and English</td></tr>
  </tbody>
</table>
<p>Flow of each frame:</p>
<ol>
  <li>The source (live video or frozen photo) is drawn on an internal <code>canvas</code> the size of the original image, already with image adjustments and mirroring. This is the <strong>processed frame</strong>.</li>
  <li>The processed frame is drawn on screen with the current zoom and offset, and the measurements are drawn on top.</li>
  <li>For export and recording, the processed frame and the measurements are composed on a <code>canvas</code> at the original resolution, regardless of the screen zoom.</li>
</ol>
<p>Measurements are stored in <strong>image coordinates</strong> (pixels of the original image), so they do not depend on the zoom and come out exact on export.</p>
<p>The browser only allows the camera in a secure context: <code>https://</code> pages, pages served by the computer itself (<code>localhost</code>) or opened directly from disk (<code>file://</code>), as with this app.</p>
<p>The code has comments in Portuguese and English at the main points; function and variable names are in Portuguese. <code>js/app.js</code> is split into 12 numbered sections, listed in the file header.</p>

<h2 id="troubleshooting">Troubleshooting</h2>
<table>
  <thead>
    <tr><th>Symptom</th><th>Likely cause and fix</th></tr>
  </thead>
  <tbody>
    <tr><td>Measurements in px even with µm chosen</td><td>No calibration profile is active (yellow warning in the <strong>Measurements</strong> section and &quot;Not calibrated&quot; tag at the top). Choose a profile in the toolbar selector or calibrate. With the <strong>px</strong> unit chosen, values are also in pixels.</td></tr>
    <tr><td>Calibration profiles disappeared</td><td>The app was opened in another browser or the browsing data was cleared. Import the profile backup.</td></tr>
    <tr><td>Camera does not start (message with <code>NotAllowedError</code>)</td><td>Permission denied. Click the icon left of the address, allow <strong>Camera</strong> and click <strong>Start camera</strong> again. In Brave, also check <code>brave://settings/content/camera</code> (sites must be allowed to ask for the camera, with no block for the app's address).</td></tr>
    <tr><td>Camera does not start (message with <code>NotFoundError</code>)</td><td>The browser found no camera. In a terminal, <code>ls /dev/video*</code> must list at least one device; if not, try another cable or USB port. If the device exists, the browser may be installed as a <em>snap</em> (isolated Ubuntu package) without camera access: <code>snap connections brave</code> shows the <code>camera</code> connection; to connect it, <code>sudo snap connect brave:camera</code> (or <code>chromium:camera</code>, <code>firefox:camera</code>).</td></tr>
    <tr><td>Camera does not start (message with <code>NotReadableError</code>)</td><td>Another program is using the camera (Cheese, OBS, video calls) or the system blocked access. Close the other programs and try again.</td></tr>
    <tr><td>&quot;The browser offers no camera access on this page&quot;</td><td>Page opened through a network address (e.g. a server on another computer). Open <code>index.html</code> directly from disk.</td></tr>
    <tr><td>Resolution lower than requested</td><td>The camera does not offer the requested resolution; the browser uses the closest available one.</td></tr>
    <tr><td>Yellow calibration tag with &quot;made at …&quot;</td><td>The current resolution differs from the one used for calibration. Return to the original resolution or recalibrate.</td></tr>
    <tr><td>TIFF does not open</td><td>The status bar shows the reason. JPEG, CCITT compression and BigTIFF are not supported: save the file again as uncompressed or LZW TIFF, or as PNG.</td></tr>
    <tr><td>Wrong accents when opening the CSV</td><td>When importing in LibreOffice Calc, choose the UTF-8 character set and the semicolon separator.</td></tr>
    <tr><td><code>.webm</code> video does not open</td><td>Use VLC or the browser itself to play it.</td></tr>
  </tbody>
</table>
`,

    historico: `
<h1 id="version-history">Version history</h1>
<h2 id="221--2026-12-16">2.2.1 — 2026-12-16</h2>
<ul>
  <li>Documentation: the app works on any operating system and in modern browsers; tests made in Google Chrome and Brave, on Linux.</li>
</ul>

<h2 id="220--2026-12-16">2.2.0 — 2026-12-16</h2>
<ul>
  <li>The app remembers which panel sections were left open or closed and reopens them the same way.</li>
</ul>

<h2 id="210--2026-12-16">2.1.0 — 2026-12-16</h2>
<ul>
  <li>Help fully inside the app: content in <code>js/ajuda_conteudo.js</code> (HTML, Portuguese and English); removed the <code>docs/</code> folder, <code>CHANGELOG.md</code> and the <code>start.sh</code> and <code>build_help.sh</code> scripts.</li>
  <li>The app is opened only from <code>index.html</code>, without a local server.</li>
  <li>Help texts revised (titles without subtitles, impersonal wording).</li>
  <li>Repository with a single <code>README.md</code> (in English) and the screenshot in <code>images/</code>.</li>
</ul>

<h2 id="200--2026-12-16">2.0.0 — 2026-12-16</h2>
<ul>
  <li>New three-column layout: <strong>Acquisition</strong> panel on the left (camera, image adjustments, calibration), image in the centre and <strong>Measurement</strong> panel on the right (measurement display, table, statistics and export).</li>
  <li>User interface in Portuguese and English, with a <strong>PT/EN</strong> selector in the top bar; messages, help, exported file names and CSV columns follow the language.</li>
  <li>Custom SVG icons instead of emoji.</li>
  <li><strong>Shortcuts</strong> window listing all keyboard and mouse shortcuts.</li>
  <li>Centred two-line status bar: message on top; cursor and magnification below.</li>
  <li>Help revised for the new layout, in Portuguese (<code>docs/pt</code>) and English (<code>docs/en</code>).</li>
  <li>Camera error messages show the error code and give hints for Brave and for browsers installed as <em>snap</em> packages.</li>
  <li>Scripts renamed: <code>iniciar.sh</code> → <code>start.sh</code> and <code>gerar_ajuda.sh</code> → <code>build_help.sh</code>.</li>
  <li>Code comments in Portuguese and English.</li>
  <li>English README for GitHub, with a screenshot.</li>
</ul>

<h2 id="120--2026-12-04">1.2.0 — 2026-12-04</h2>
<ul>
  <li>The app works fully when <code>index.html</code> is opened directly from disk, without a server; the launch script becomes optional.</li>
  <li>Help available without a server: embedded copy of the documentation in <code>js/documentos.js</code>, built by a new script (also run by the launch script). With the local server, help keeps reading the current <code>.md</code> files.</li>
  <li>Updated camera access messages.</li>
</ul>

<h2 id="110--2026-12-04">1.1.0 — 2026-12-04</h2>
<ul>
  <li>Help window (<strong>Help</strong> button or F1) with tutorial, reference and changelog, side index and search.</li>
  <li>Light and dark themes, with the choice saved.</li>
  <li>TIFF reading by a module written for the project (<code>js/tiff.js</code>): uncompressed, LZW, PackBits and Deflate; 1 to 32 bits; grayscale, RGB, palette and CMYK; strips or tiles.</li>
  <li>Image type detected from the first bytes of the file, with a clear message for unsupported formats.</li>
  <li>Quick calibration profile selector in the toolbar.</li>
  <li>Warning in the measurements panel when no calibration is active (values in pixels).</li>
  <li>Profiles: note on how to reproduce the zoom, rename, create from a known factor (µm/px), export and import a JSON backup, alphabetical order.</li>
  <li>Field of view (real size of the image area) shown for the active profile.</li>
  <li>On-screen magnification estimate from the monitor diagonal.</li>
  <li>The launch script warns when port 8080 is busy (profiles are stored per port).</li>
</ul>

<h2 id="100--2026-12-04">1.0.0 — 2026-12-04</h2>
<p>First release.</p>
<ul>
  <li>Live camera with device and resolution selection.</li>
  <li>Frozen photo with optional download; opening images from disk.</li>
  <li>WebM video recording with or without measurements.</li>
  <li>Calibration from a reference line, with named profiles.</li>
  <li>Tools: distance, path, angle, three-point circle, rectangle, polygon and count.</li>
  <li>Measurement table with labels and per-type statistics.</li>
  <li>PNG export (with and without measurements, scale bar and stamp) and CSV export.</li>
  <li>Brightness, contrast, saturation, grayscale, negative and mirroring adjustments.</li>
  <li>Calibrated grid, centre crosshair, image zoom and pan.</li>
</ul>
`,
  },
};
