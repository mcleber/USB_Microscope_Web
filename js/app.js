/*
 * Microscópio USB Web — captura, gravação e medição de imagens de microscópio USB.
 * USB Microscope Web — capture, recording and measurement of USB microscope images.
 * Copyright (C) 2026
 *
 * PT: Software livre sob a GNU GPL versão 3, SEM QUALQUER GARANTIA (ver LICENSE).
 * EN: Free software under the GNU GPL version 3, WITHOUT ANY WARRANTY (see LICENSE).
 *
 * Seções / Sections:
 *   1. Utilitários e estado global            / Utilities and global state
 *   2. Configurações persistentes             / Persistent settings
 *   3. Câmera, foto e abertura de imagem      / Camera, photo and image opening
 *   4. Quadro processado                      / Processed frame
 *   5. Vista e coordenadas                    / View and coordinates
 *   6. Geometria e cálculo das medidas        / Geometry and measurement maths
 *   7. Desenho das sobreposições              / Overlay drawing
 *   8. Mouse e teclado                        / Mouse and keyboard
 *   9. Calibração e perfis                    / Calibration and profiles
 *  10. Tabela, estatísticas e exportação      / Table, statistics and export
 *  11. Gravação de vídeo                      / Video recording
 *  12. Idioma, indicadores e inicialização    / Language, indicators and start-up
 *
 * Módulos carregados antes / Modules loaded before:
 *   js/i18n.js (I18n, t), js/tiff.js (LeitorTIFF), js/ajuda_conteudo.js, js/ajuda.js (Ajuda)
 *
 * Os nomes de funções e variáveis estão em português.
 * Function and variable names are in Portuguese.
 */
'use strict';

/* ======================================================================
 * 1. Utilitários e estado global / Utilities and global state
 * ==================================================================== */

const $ = (id) => document.getElementById(id);

const tela = $('tela');
const ctxTela = tela.getContext('2d');
const video = $('video');
const moldura = $('molduraCanvas');

// PT: Quadro processado na resolução original (com ajustes e espelhamento).
// EN: Processed frame at the original resolution (with adjustments and mirroring).
const quadro = document.createElement('canvas');
const ctxQuadro = quadro.getContext('2d');

// PT: Foto congelada (quadro bruto, sem ajustes) ou imagem aberta do disco.
// EN: Frozen photo (raw frame, no adjustments) or image opened from disk.
const foto = document.createElement('canvas');

const estado = {
  modo: 'nada',            // 'nada' (none) | 'vivo' (live) | 'foto' (photo)
  stream: null,            // MediaStream da câmera / camera stream
  nomeFonte: '',           // nome do arquivo ou câmera / file or camera name
  largura: 0,              // largura da fonte em px / source width in px
  altura: 0,               // altura da fonte em px / source height in px
  vista: { escala: 1, dx: 0, dy: 0 },  // zoom e deslocamento / zoom and offset
  ferramenta: 'selecionar',
  pendentes: [],           // pontos da medida em construção / points of the measurement in progress
  mouse: null,             // cursor em coordenadas da imagem / cursor in image coordinates
  shift: false,
  medidas: [],
  proximoId: 1,
  selecionada: null,
  contagemAtiva: null,     // contagem que recebe os cliques / count receiving clicks
  arraste: null,           // { tipo: 'pan' | 'ponto' }
  calLinha: null,          // linha traçada na calibração / line drawn for calibration
  perfis: [],
  perfilAtivo: null,
  sujo: true,              // tela precisa ser redesenhada / screen needs redrawing
  gravacao: null,
};

const TIPOS = ['linha', 'polilinha', 'angulo', 'circulo', 'retangulo', 'poligono', 'contagem'];
const PONTOS_NECESSARIOS = { linha: 2, angulo: 3, circulo: 3, retangulo: 2, calibrar: 2 };

const nomeTipo = (tipo) => t('tipo.' + tipo);
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function agoraArquivo() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}-${p(d.getMinutes())}-${p(d.getSeconds())}`;
}

function baixar(blob, nome) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/** Mensagem no rodapé / Message in the status bar. */
function avisar(texto) {
  $('statusDica').textContent = texto;
}

function marcarSujo() {
  estado.sujo = true;
}

/* ======================================================================
 * 2. Configurações persistentes / Persistent settings
 *    PT: guardadas no localStorage (armazenamento local do navegador).
 *    EN: kept in localStorage (the browser's local storage).
 * ==================================================================== */

const CHAVE_CONFIG = 'microscopioUsbWeb.config';
const CHAVE_PERFIS = 'microscopioUsbWeb.perfis';

const config = {
  idioma: '',
  unidade: 'um',
  casas: 2,
  cor: '#00ff66',
  espessura: 2,
  escala: true,
  rotulos: true,
  mira: false,
  grade: false,
  espacoGrade: 100,
  carimbo: true,
  virgula: true,
  baixarFoto: true,
  gravarSobreposicao: true,
  resolucao: '1280x720',
  cameraId: '',
  perfilId: '',
  brilho: 100,
  contraste: 100,
  saturacao: 100,
  cinza: false,
  inverter: false,
  espelharH: false,
  espelharV: false,
  tema: 'escuro',
  diagonal: null,          // diagonal do monitor (pol.) / monitor diagonal (in.)
  secoes: {},              // seções abertas (true) ou fechadas (false) / open (true) or closed (false) sections
};

function lerArmazenamento(chave, padrao) {
  try {
    const texto = localStorage.getItem(chave);
    return texto ? JSON.parse(texto) : padrao;
  } catch (e) {
    return padrao;
  }
}

function gravarArmazenamento(chave, valor) {
  try {
    localStorage.setItem(chave, JSON.stringify(valor));
  } catch (e) {
    // PT: sem armazenamento, as configurações valem só nesta sessão.
    // EN: without storage, settings last only for this session.
  }
}

function salvarConfig() {
  gravarArmazenamento(CHAVE_CONFIG, config);
}

// PT: Liga cada controle do painel a uma chave de `config`.
// EN: Binds each panel control to a `config` key.
const LIGACOES = [
  ['selUnidade', 'unidade', 'valor'],
  ['numCasas', 'casas', 'numero'],
  ['corMedidas', 'cor', 'valor'],
  ['rngEspessura', 'espessura', 'numero'],
  ['chkEscala', 'escala', 'marcado'],
  ['chkRotulos', 'rotulos', 'marcado'],
  ['chkMira', 'mira', 'marcado'],
  ['chkGrade', 'grade', 'marcado'],
  ['numGrade', 'espacoGrade', 'numero'],
  ['chkCarimbo', 'carimbo', 'marcado'],
  ['chkVirgula', 'virgula', 'marcado'],
  ['chkBaixarFoto', 'baixarFoto', 'marcado'],
  ['chkGravarSobreposicao', 'gravarSobreposicao', 'marcado'],
  ['selResolucao', 'resolucao', 'valor'],
  ['rngBrilho', 'brilho', 'numero'],
  ['rngContraste', 'contraste', 'numero'],
  ['rngSaturacao', 'saturacao', 'numero'],
  ['chkCinza', 'cinza', 'marcado'],
  ['chkInverter', 'inverter', 'marcado'],
  ['chkEspelharH', 'espelharH', 'marcado'],
  ['chkEspelharV', 'espelharV', 'marcado'],
];

function aplicarConfigNosControles() {
  for (const [id, chave, tipo] of LIGACOES) {
    const el = $(id);
    if (tipo === 'marcado') el.checked = !!config[chave];
    else el.value = config[chave];
  }
  $('numDiagonal').value = config.diagonal || '';
  atualizarSaidas();
}

function atualizarSaidas() {
  $('valBrilho').textContent = config.brilho + '%';
  $('valContraste').textContent = config.contraste + '%';
  $('valSaturacao').textContent = config.saturacao + '%';
  $('valEspessura').textContent = config.espessura;
}

function aplicarTema() {
  const claro = config.tema === 'claro';
  document.documentElement.dataset.tema = claro ? 'claro' : 'escuro';
  // PT: o ícone mostra o tema para o qual o botão muda. EN: the icon shows the theme the button switches to.
  $('iconeTema').setAttribute('href', claro ? '#i-moon' : '#i-sun');
  $('btnTema').title = t(claro ? 'topo.temaParaEscuro' : 'topo.temaParaClaro');
}

function alternarTema() {
  config.tema = config.tema === 'claro' ? 'escuro' : 'claro';
  aplicarTema();
  salvarConfig();
  marcarSujo();
}

/**
 * PT: Restaura e acompanha o estado aberto/fechado de cada seção dos painéis (atributo data-secao).
 *     Seções sem estado salvo usam o padrão do index.html.
 * EN: Restores and tracks the open/closed state of each panel section (data-secao attribute).
 *     Sections without a saved state use the index.html default.
 */
function ligarSecoes() {
  document.querySelectorAll('details[data-secao]').forEach((sec) => {
    const salvo = config.secoes[sec.dataset.secao];
    if (typeof salvo === 'boolean') sec.open = salvo;
    sec.addEventListener('toggle', () => {
      config.secoes[sec.dataset.secao] = sec.open;
      salvarConfig();
    });
  });
}

function ligarControles() {
  for (const [id, chave, tipo] of LIGACOES) {
    const el = $(id);
    const evento = ['range', 'color', 'number'].includes(el.type) ? 'input' : 'change';
    el.addEventListener(evento, () => {
      if (tipo === 'marcado') config[chave] = el.checked;
      else if (tipo === 'numero') {
        const v = parseFloat(el.value);
        if (Number.isFinite(v)) config[chave] = v;
      } else config[chave] = el.value;
      atualizarSaidas();
      salvarConfig();
      if ((chave === 'espelharH' || chave === 'espelharV') && estado.medidas.length) avisar(t('msg.espelhamento'));
      if (chave === 'resolucao' && estado.stream) ligarCamera();
      atualizarTabela();
      atualizarIndicadores();
      marcarSujo();
    });
  }
  $('numDiagonal').addEventListener('input', () => {
    const v = parseFloat($('numDiagonal').value);
    config.diagonal = v > 0 ? v : null;
    salvarConfig();
    atualizarAmpliacao();
  });
}

/* ======================================================================
 * 3. Câmera, foto e abertura de imagem / Camera, photo and image opening
 * ==================================================================== */

async function listarCameras() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
  const dispositivos = await navigator.mediaDevices.enumerateDevices();
  const cameras = dispositivos.filter((d) => d.kind === 'videoinput');
  const sel = $('selCamera');
  sel.innerHTML = '';
  sel.appendChild(new Option(t('camera.padrao'), ''));
  cameras.forEach((c, i) => sel.appendChild(new Option(c.label || t('camera.numero', { n: i + 1 }), c.deviceId)));
  sel.value = cameras.some((c) => c.deviceId === config.cameraId) ? config.cameraId : '';
}

async function ligarCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    avisar(t('msg.semAcessoCamera'));
    return;
  }
  pararStream();
  const [w, h] = config.resolucao.split('x').map(Number);
  const restricoes = {
    audio: false,
    video: {
      width: { ideal: w },
      height: { ideal: h },
      ...(config.cameraId ? { deviceId: { exact: config.cameraId } } : {}),
    },
  };
  try {
    estado.stream = await navigator.mediaDevices.getUserMedia(restricoes);
  } catch (erro) {
    // PT: a câmera salva da última vez pode não existir mais (ou o navegador, como o Brave,
    //     troca os identificadores): tenta a câmera padrão.
    // EN: the camera saved last time may be gone (or the browser, like Brave, changes the
    //     identifiers): falls back to the default camera.
    if (erro.name === 'OverconstrainedError' && config.cameraId) {
      config.cameraId = '';
      salvarConfig();
      return ligarCamera();
    }
    const motivo = t('motivo.' + erro.name);
    avisar(t('msg.cameraErro', { codigo: erro.name, motivo: motivo.startsWith('motivo.') ? erro.message : motivo }));
    atualizarBotoes();
    return;
  }
  const trilha = estado.stream.getVideoTracks()[0];
  trilha.addEventListener('ended', () => {
    avisar(t('msg.cameraDesconectada'));
    desligarCamera();
  });
  video.srcObject = estado.stream;
  await new Promise((ok) => {
    if (video.readyState >= 1) ok();
    else video.addEventListener('loadedmetadata', ok, { once: true });
  });
  await video.play();
  estado.modo = 'vivo';
  estado.nomeFonte = trilha.label || 'camera';
  definirTamanhoFonte(video.videoWidth, video.videoHeight);
  await listarCameras();
  // PT: só depois da permissão o identificador real da câmera fica conhecido.
  // EN: the real camera identifier is only known after permission is granted.
  const ajustes = trilha.getSettings ? trilha.getSettings() : {};
  if (ajustes.deviceId) {
    config.cameraId = ajustes.deviceId;
    $('selCamera').value = ajustes.deviceId;
    salvarConfig();
  }
  avisar(t('dica.' + estado.ferramenta));
  atualizarBotoes();
  atualizarIndicadores();
}

function pararStream() {
  if (estado.stream) {
    estado.stream.getTracks().forEach((trilha) => trilha.stop());
    estado.stream = null;
  }
  video.srcObject = null;
}

function desligarCamera() {
  if (estado.gravacao) pararGravacao();
  pararStream();
  if (estado.modo === 'vivo') {
    estado.modo = foto.width ? 'foto' : 'nada';
    if (estado.modo === 'foto') definirTamanhoFonte(foto.width, foto.height);
  }
  atualizarBotoes();
  atualizarIndicadores();
  marcarSujo();
}

/** Congela o quadro atual da câmera. / Freezes the current camera frame. */
function tirarFoto() {
  if (estado.modo !== 'vivo' || !video.videoWidth) return;
  foto.width = video.videoWidth;
  foto.height = video.videoHeight;
  foto.getContext('2d').drawImage(video, 0, 0);
  estado.modo = 'foto';
  estado.nomeFonte = t('arquivo.foto') + agoraArquivo();
  definirTamanhoFonte(foto.width, foto.height);
  atualizarQuadro();
  if (config.baixarFoto) salvarPNG(false, t('arquivo.foto'));
  atualizarBotoes();
  atualizarIndicadores();
}

function voltarAoVivo() {
  if (!estado.stream) return;
  estado.modo = 'vivo';
  definirTamanhoFonte(video.videoWidth, video.videoHeight);
  atualizarBotoes();
  atualizarIndicadores();
}

/**
 * PT: Abre uma imagem. PNG, JPEG, BMP, GIF e WebP são lidos pelo navegador; TIFF, que os
 *     navegadores não exibem, pelo js/tiff.js. O tipo vem dos primeiros bytes do arquivo.
 * EN: Opens an image. PNG, JPEG, BMP, GIF and WebP are read by the browser; TIFF, which
 *     browsers do not display, by js/tiff.js. The type comes from the file's first bytes.
 */
async function abrirArquivoImagem(arquivo) {
  if (!arquivo) return;
  const cabecalho = new Uint8Array(await arquivo.slice(0, 4).arrayBuffer());
  if (LeitorTIFF.ehTIFF(cabecalho) || /\.tiff?$/i.test(arquivo.name)) {
    avisar(t('msg.lendoTiff', { nome: arquivo.name }));
    try {
      const img = await LeitorTIFF.decodificar(await arquivo.arrayBuffer());
      foto.width = img.largura;
      foto.height = img.altura;
      foto.getContext('2d').putImageData(new ImageData(img.rgba, img.largura, img.altura), 0, 0);
      imagemAberta(arquivo.name);
    } catch (erro) {
      const motivo = erro.codigo ? t('tiff.' + erro.codigo, erro.params) : erro.message;
      avisar(t('msg.tiffErro', { nome: arquivo.name, motivo }));
    }
    return;
  }
  const url = URL.createObjectURL(arquivo);
  const img = new Image();
  img.onload = () => {
    foto.width = img.naturalWidth;
    foto.height = img.naturalHeight;
    foto.getContext('2d').drawImage(img, 0, 0);
    URL.revokeObjectURL(url);
    imagemAberta(arquivo.name);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    avisar(t('msg.naoImagem', { nome: arquivo.name }));
  };
  img.src = url;
}

function imagemAberta(nome) {
  estado.modo = 'foto';
  estado.nomeFonte = nome;
  definirTamanhoFonte(foto.width, foto.height);
  atualizarBotoes();
  atualizarIndicadores();
  avisar(t('msg.imagemAberta', { nome, w: foto.width, h: foto.height }) + ' ' + t('dica.' + estado.ferramenta));
}

function definirTamanhoFonte(w, h) {
  const mudou = w !== estado.largura || h !== estado.altura;
  estado.largura = w;
  estado.altura = h;
  if (mudou) ajustarVista();
  marcarSujo();
}

/* ======================================================================
 * 4. Quadro processado / Processed frame
 * ==================================================================== */

/** Filtro CSS dos ajustes de imagem. / CSS filter for the image adjustments. */
function filtroCSS() {
  const partes = [];
  if (config.brilho !== 100) partes.push(`brightness(${config.brilho}%)`);
  if (config.contraste !== 100) partes.push(`contrast(${config.contraste}%)`);
  if (config.saturacao !== 100) partes.push(`saturate(${config.saturacao}%)`);
  if (config.cinza) partes.push('grayscale(100%)');
  if (config.inverter) partes.push('invert(100%)');
  return partes.length ? partes.join(' ') : 'none';
}

/**
 * PT: Redesenha `quadro` a partir da fonte (vídeo ou foto). Retorna false sem fonte.
 * EN: Redraws `quadro` from the source (video or photo). Returns false with no source.
 */
function atualizarQuadro() {
  const fonte = estado.modo === 'vivo' ? video : estado.modo === 'foto' ? foto : null;
  if (!fonte) return false;
  const w = estado.modo === 'vivo' ? video.videoWidth : foto.width;
  const h = estado.modo === 'vivo' ? video.videoHeight : foto.height;
  if (!w || !h) return false;
  if (w !== estado.largura || h !== estado.altura) definirTamanhoFonte(w, h);
  if (quadro.width !== w || quadro.height !== h) {
    quadro.width = w;
    quadro.height = h;
  }
  ctxQuadro.save();
  ctxQuadro.setTransform(config.espelharH ? -1 : 1, 0, 0, config.espelharV ? -1 : 1, config.espelharH ? w : 0, config.espelharV ? h : 0);
  ctxQuadro.filter = filtroCSS();
  ctxQuadro.drawImage(fonte, 0, 0, w, h);
  ctxQuadro.restore();
  return true;
}

/* ======================================================================
 * 5. Vista e coordenadas / View and coordinates
 * ==================================================================== */

function ajustarVista() {
  const cw = moldura.clientWidth;
  const ch = moldura.clientHeight;
  if (!estado.largura || !cw || !ch) return;
  const escala = Math.min(cw / estado.largura, ch / estado.altura) * 0.98;
  estado.vista.escala = escala;
  estado.vista.dx = (cw - estado.largura * escala) / 2;
  estado.vista.dy = (ch - estado.altura * escala) / 2;
  marcarSujo();
}

/** Zoom mantendo fixo o ponto (mx, my) da tela. / Zoom keeping screen point (mx, my) fixed. */
function zoomEm(fator, mx, my) {
  const v = estado.vista;
  const nova = Math.min(Math.max(v.escala * fator, 0.02), 64);
  const f = nova / v.escala;
  v.dx = mx - (mx - v.dx) * f;
  v.dy = my - (my - v.dy) * f;
  v.escala = nova;
  marcarSujo();
}

function zoomUmParaUm() {
  zoomEm(1 / estado.vista.escala, moldura.clientWidth / 2, moldura.clientHeight / 2);
}

function telaParaImagem(mx, my) {
  const v = estado.vista;
  return { x: (mx - v.dx) / v.escala, y: (my - v.dy) / v.escala };
}

function posicaoMouse(ev) {
  const r = tela.getBoundingClientRect();
  return { mx: ev.clientX - r.left, my: ev.clientY - r.top };
}

function limitarNaImagem(p) {
  return {
    x: Math.min(Math.max(p.x, 0), estado.largura),
    y: Math.min(Math.max(p.y, 0), estado.altura),
  };
}

/** Trava a direção em múltiplos de 45° (Shift). / Locks direction to multiples of 45° (Shift). */
function travarAngulo(base, p) {
  const passo = Math.PI / 4;
  const a = Math.round(Math.atan2(p.y - base.y, p.x - base.x) / passo) * passo;
  const d = dist(base, p);
  return { x: base.x + d * Math.cos(a), y: base.y + d * Math.sin(a) };
}

/* ======================================================================
 * 6. Geometria e cálculo das medidas / Geometry and measurement maths
 *    PT: medidas guardadas em pixels da imagem; a unidade é aplicada só no cálculo.
 *    EN: measurements are kept in image pixels; the unit is applied only when computing.
 * ==================================================================== */

/** Círculo pelos três pontos (circuncírculo); null se alinhados. / Circumcircle; null if collinear. */
function circuloPorTresPontos(a, b, c) {
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  if (Math.abs(d) < 1e-9) return null;
  const a2 = a.x * a.x + a.y * a.y;
  const b2 = b.x * b.x + b.y * b.y;
  const c2 = c.x * c.x + c.y * c.y;
  const x = (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d;
  const y = (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d;
  return { x, y, r: Math.hypot(a.x - x, a.y - y) };
}

function anguloGraus(p0, vertice, p2) {
  const v1x = p0.x - vertice.x, v1y = p0.y - vertice.y;
  const v2x = p2.x - vertice.x, v2y = p2.y - vertice.y;
  const n = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
  if (n === 0) return 0;
  const c = Math.min(1, Math.max(-1, (v1x * v2x + v1y * v2y) / n));
  return (Math.acos(c) * 180) / Math.PI;
}

/** Área pela fórmula do laço (shoelace). / Area by the shoelace formula. */
function areaPoligono(pts) {
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    s += a.x * b.y - b.x * a.y;
  }
  return Math.abs(s) / 2;
}

function comprimentoCaminho(pts, fechado) {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += dist(pts[i - 1], pts[i]);
  if (fechado && pts.length > 2) s += dist(pts[pts.length - 1], pts[0]);
  return s;
}

/** Sem calibração, tudo fica em pixels. / Without calibration everything is in pixels. */
function unidadeEfetiva() {
  return estado.perfilAtivo ? config.unidade : 'px';
}

/** Unidades (µm, mm ou px) por pixel da imagem. / Units (µm, mm or px) per image pixel. */
function unidadesPorPixel() {
  const u = unidadeEfetiva();
  if (u === 'px') return 1;
  const umPorPx = estado.perfilAtivo.umPorPx;
  return u === 'um' ? umPorPx : umPorPx / 1000;
}

function nomeUnidade(area) {
  const u = unidadeEfetiva();
  const base = u === 'um' ? 'µm' : u;
  return area ? base + '²' : base;
}

function formatarFator(v) {
  return v.toLocaleString(I18n.localidade, { maximumSignificantDigits: 4 });
}

function formatar(v) {
  if (!Number.isFinite(v)) return '—';
  // PT: evita "-0,00" quando o valor arredonda para zero. EN: avoids "-0.00" when the value rounds to zero.
  if (Math.abs(v) < 0.5 * 10 ** -config.casas) v = 0;
  return v.toLocaleString(I18n.localidade, { minimumFractionDigits: config.casas, maximumFractionDigits: config.casas });
}

/**
 * PT: Valores de uma medida na unidade atual: { valores, principal, detalhes, chavePrincipal }.
 * EN: Values of a measurement in the current unit: { valores, principal, detalhes, chavePrincipal }.
 */
function calcular(m) {
  const k = unidadesPorPixel();
  const k2 = k * k;
  const U = nomeUnidade(false);
  const U2 = nomeUnidade(true);
  const p = m.pts;
  const r = { valores: {}, principal: '—', detalhes: '', chavePrincipal: null };
  switch (m.tipo) {
    case 'linha': {
      const c = dist(p[0], p[1]) * k;
      // PT: inclinação positiva para cima (o eixo y da imagem cresce para baixo).
      // EN: positive slope upwards (the image y axis grows downwards).
      const inclinacao = (Math.atan2(-(p[1].y - p[0].y), p[1].x - p[0].x) * 180) / Math.PI;
      r.valores = { comprimento: c, angulo: inclinacao };
      r.principal = `${formatar(c)} ${U}`;
      r.detalhes = t('calc.inclinacao', { v: formatar(inclinacao) });
      r.chavePrincipal = 'comprimento';
      break;
    }
    case 'polilinha': {
      const c = comprimentoCaminho(p, false) * k;
      r.valores = { comprimento: c };
      r.principal = `${formatar(c)} ${U}`;
      r.detalhes = t('calc.segmentos', { n: p.length - 1 });
      r.chavePrincipal = 'comprimento';
      break;
    }
    case 'angulo': {
      const a = anguloGraus(p[0], p[1], p[2]);
      r.valores = { angulo: a };
      r.principal = `${formatar(a)}°`;
      r.detalhes = t('calc.suplemento', { v: formatar(180 - a) });
      r.chavePrincipal = 'angulo';
      break;
    }
    case 'circulo': {
      const c = circuloPorTresPontos(p[0], p[1], p[2]);
      if (!c) {
        r.principal = t('calc.alinhados');
        break;
      }
      const raio = c.r * k;
      r.valores = { diametro: 2 * raio, raio, perimetro: 2 * Math.PI * raio, area: Math.PI * c.r * c.r * k2 };
      r.principal = `⌀ ${formatar(2 * raio)} ${U}`;
      r.detalhes = t('calc.areaPerimetro', { a: `${formatar(r.valores.area)} ${U2}`, p: `${formatar(r.valores.perimetro)} ${U}` });
      r.chavePrincipal = 'diametro';
      break;
    }
    case 'retangulo': {
      const w = Math.abs(p[1].x - p[0].x) * k;
      const h = Math.abs(p[1].y - p[0].y) * k;
      r.valores = { largura: w, altura: h, area: w * h, perimetro: 2 * (w + h), comprimento: Math.hypot(w, h) };
      r.principal = `${formatar(w)} × ${formatar(h)} ${U}`;
      r.detalhes = t('calc.areaDiagonal', { a: `${formatar(w * h)} ${U2}`, d: `${formatar(Math.hypot(w, h))} ${U}` });
      r.chavePrincipal = 'area';
      break;
    }
    case 'poligono': {
      const a = areaPoligono(p) * k2;
      const per = comprimentoCaminho(p, true) * k;
      r.valores = { area: a, perimetro: per };
      r.principal = `${formatar(a)} ${U2}`;
      r.detalhes = t('calc.perimetroVertices', { p: `${formatar(per)} ${U}`, n: p.length });
      r.chavePrincipal = 'area';
      break;
    }
    case 'contagem':
      r.valores = { contagem: p.length };
      r.principal = t('calc.objetos', { n: p.length });
      r.chavePrincipal = 'contagem';
      break;
  }
  return r;
}

/* ======================================================================
 * 7. Desenho das sobreposições / Overlay drawing
 *    PT: `u` = tamanho de uma "unidade visual" em pixels da imagem; mantém traço e
 *        texto com o mesmo tamanho na tela em qualquer zoom e legíveis na exportação.
 *    EN: `u` = size of one "visual unit" in image pixels; keeps lines and text the same
 *        on-screen size at any zoom and readable when exported.
 * ==================================================================== */

/** `naTela` acrescenta seleção, alças e medida em construção. / `naTela` adds selection, handles and the measurement in progress. */
function desenharMedidas(ctx, u, naTela) {
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  for (const m of estado.medidas) {
    const sel = naTela && m.id === estado.selecionada;
    const cor = sel ? '#ffd400' : config.cor;
    desenharForma(ctx, m.tipo, m.pts, u, cor, false);
    if (config.rotulos) desenharRotuloMedida(ctx, m, u, cor);
    if (naTela && (sel || estado.ferramenta === 'selecionar')) desenharAlcas(ctx, m.pts, u, cor);
  }
  if (naTela) desenharEmConstrucao(ctx, u);
  ctx.restore();
}

function desenharForma(ctx, tipo, p, u, cor, tracejado) {
  ctx.strokeStyle = cor;
  ctx.fillStyle = cor;
  ctx.lineWidth = config.espessura * u;
  ctx.setLineDash(tracejado ? [6 * u, 4 * u] : []);
  // PT: marcas perpendiculares nas pontas, como num paquímetro. EN: perpendicular end ticks, like a caliper.
  const pontaReta = (a, b) => {
    const ang = Math.atan2(b.y - a.y, b.x - a.x) + Math.PI / 2;
    const tam = 6 * u;
    for (const q of [a, b]) {
      ctx.beginPath();
      ctx.moveTo(q.x - tam * Math.cos(ang), q.y - tam * Math.sin(ang));
      ctx.lineTo(q.x + tam * Math.cos(ang), q.y + tam * Math.sin(ang));
      ctx.stroke();
    }
  };
  switch (tipo) {
    case 'linha':
    case 'calibrar':
      if (p.length < 2) break;
      ctx.beginPath();
      ctx.moveTo(p[0].x, p[0].y);
      ctx.lineTo(p[1].x, p[1].y);
      ctx.stroke();
      pontaReta(p[0], p[1]);
      break;
    case 'polilinha':
    case 'poligono':
      if (p.length < 2) break;
      ctx.beginPath();
      ctx.moveTo(p[0].x, p[0].y);
      for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x, p[i].y);
      if (tipo === 'poligono' && p.length > 2) {
        ctx.closePath();
        ctx.globalAlpha = 0.15;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.stroke();
      break;
    case 'angulo': {
      if (p.length < 2) break;
      ctx.beginPath();
      ctx.moveTo(p[0].x, p[0].y);
      ctx.lineTo(p[1].x, p[1].y);
      if (p.length > 2) ctx.lineTo(p[2].x, p[2].y);
      ctx.stroke();
      if (p.length > 2) {
        // PT: arco no vértice pelo lado menor. EN: arc at the vertex on the smaller side.
        const a1 = Math.atan2(p[0].y - p[1].y, p[0].x - p[1].x);
        const a2 = Math.atan2(p[2].y - p[1].y, p[2].x - p[1].x);
        let d = a2 - a1;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d <= -Math.PI) d += 2 * Math.PI;
        const raio = Math.min(25 * u, dist(p[0], p[1]) * 0.5, dist(p[2], p[1]) * 0.5);
        ctx.beginPath();
        ctx.arc(p[1].x, p[1].y, raio, a1, a1 + d, d < 0);
        ctx.stroke();
      }
      break;
    }
    case 'circulo': {
      if (p.length === 3) {
        const c = circuloPorTresPontos(p[0], p[1], p[2]);
        if (c) {
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, 2 * Math.PI);
          ctx.stroke();
          const tam = 5 * u;
          ctx.beginPath();
          ctx.moveTo(c.x - tam, c.y);
          ctx.lineTo(c.x + tam, c.y);
          ctx.moveTo(c.x, c.y - tam);
          ctx.lineTo(c.x, c.y + tam);
          ctx.stroke();
        }
      } else if (p.length === 2) {
        ctx.beginPath();
        ctx.moveTo(p[0].x, p[0].y);
        ctx.lineTo(p[1].x, p[1].y);
        ctx.stroke();
      }
      for (const q of p) {
        ctx.beginPath();
        ctx.arc(q.x, q.y, 2.5 * u, 0, 2 * Math.PI);
        ctx.fill();
      }
      break;
    }
    case 'retangulo':
      if (p.length < 2) break;
      ctx.strokeRect(Math.min(p[0].x, p[1].x), Math.min(p[0].y, p[1].y), Math.abs(p[1].x - p[0].x), Math.abs(p[1].y - p[0].y));
      break;
    case 'contagem':
      p.forEach((q, i) => {
        const tam = 6 * u;
        ctx.beginPath();
        ctx.moveTo(q.x - tam, q.y);
        ctx.lineTo(q.x + tam, q.y);
        ctx.moveTo(q.x, q.y - tam);
        ctx.lineTo(q.x, q.y + tam);
        ctx.stroke();
        if (config.rotulos) desenharTexto(ctx, String(i + 1), q.x + 7 * u, q.y - 7 * u, u, cor, 0.85);
      });
      break;
  }
  ctx.setLineDash([]);
}

/** Texto com contorno escuro para ler sobre qualquer fundo. / Outlined text, readable on any background. */
function desenharTexto(ctx, texto, x, y, u, cor, tamanho = 1) {
  ctx.save();
  ctx.font = `600 ${Math.round(13 * u * tamanho * 10) / 10}px system-ui, sans-serif`;
  ctx.textBaseline = 'bottom';
  ctx.lineWidth = 3.5 * u;
  ctx.strokeStyle = 'rgba(0,0,0,0.85)';
  ctx.lineJoin = 'round';
  ctx.strokeText(texto, x, y);
  ctx.fillStyle = cor;
  ctx.fillText(texto, x, y);
  ctx.restore();
}

function desenharRotuloMedida(ctx, m, u, cor) {
  const p = m.pts;
  const res = calcular(m);
  const texto = m.rotulo ? `#${m.id} ${m.rotulo}: ${res.principal}` : `#${m.id} ${res.principal}`;
  let x, y;
  switch (m.tipo) {
    case 'linha':
      x = (p[0].x + p[1].x) / 2 + 8 * u;
      y = (p[0].y + p[1].y) / 2 - 6 * u;
      break;
    case 'angulo':
      x = p[1].x + 10 * u;
      y = p[1].y - 10 * u;
      break;
    case 'circulo': {
      const c = circuloPorTresPontos(p[0], p[1], p[2]);
      x = c ? c.x + 8 * u : p[0].x;
      y = c ? c.y - 8 * u : p[0].y;
      break;
    }
    case 'retangulo':
      x = Math.min(p[0].x, p[1].x);
      y = Math.min(p[0].y, p[1].y) - 5 * u;
      break;
    case 'poligono':
      x = p.reduce((s, q) => s + q.x, 0) / p.length;
      y = p.reduce((s, q) => s + q.y, 0) / p.length;
      break;
    case 'contagem':
      x = p[0].x + 8 * u;
      y = p[0].y + 22 * u;
      break;
    default:
      x = p[p.length - 1].x + 8 * u;
      y = p[p.length - 1].y - 8 * u;
  }
  desenharTexto(ctx, texto, x, y, u, cor);
}

function desenharAlcas(ctx, pts, u, cor) {
  ctx.save();
  ctx.lineWidth = 1.5 * u;
  for (const q of pts) {
    const tam = 4 * u;
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(q.x - tam, q.y - tam, 2 * tam, 2 * tam);
    ctx.strokeStyle = cor;
    ctx.strokeRect(q.x - tam, q.y - tam, 2 * tam, 2 * tam);
  }
  ctx.restore();
}

/** Medida em construção: pontos clicados + cursor. / Measurement in progress: clicked points + cursor. */
function desenharEmConstrucao(ctx, u) {
  const ferr = estado.ferramenta;
  if (estado.calLinha && ferr !== 'calibrar') desenharForma(ctx, 'calibrar', estado.calLinha, u, '#f3b23a', true);
  if (!estado.pendentes.length) return;
  const pts = estado.pendentes.slice();
  if (estado.mouse && ferr !== 'contagem') pts.push(pontoComTrava(estado.mouse));
  const cor = ferr === 'calibrar' ? '#f3b23a' : '#ffffff';
  desenharForma(ctx, ferr, pts, u, cor, true);
  desenharAlcas(ctx, estado.pendentes, u, cor);
  // PT: valor provisório junto ao cursor. EN: provisional value next to the cursor.
  if (estado.mouse && ['linha', 'calibrar', 'polilinha'].includes(ferr) && pts.length >= 2) {
    const c = ferr === 'polilinha' ? comprimentoCaminho(pts, false) : dist(pts[pts.length - 2], pts[pts.length - 1]);
    const texto = ferr === 'calibrar' ? `${formatar(c)} px` : `${formatar(c * unidadesPorPixel())} ${nomeUnidade(false)}`;
    const q = pts[pts.length - 1];
    desenharTexto(ctx, texto, q.x + 10 * u, q.y - 10 * u, u, cor);
  }
}

/** Maior número 1, 2 ou 5 × 10^n abaixo de `alvo`. / Largest 1, 2 or 5 × 10^n below `alvo`. */
function numeroRedondo(alvo) {
  const pot = Math.pow(10, Math.floor(Math.log10(alvo)));
  const n = alvo / pot;
  return (n >= 5 ? 5 : n >= 2 ? 2 : 1) * pot;
}

/**
 * PT: Barra de escala no canto inferior direito; `saidaPorPxImagem` = pixels de saída por pixel da imagem.
 * EN: Scale bar in the bottom-right corner; `saidaPorPxImagem` = output pixels per image pixel.
 */
function desenharBarraEscala(ctx, aw, ah, saidaPorPxImagem, u) {
  const saidaPorUnidade = saidaPorPxImagem / unidadesPorPixel();
  const valor = numeroRedondo((aw * 0.18) / saidaPorUnidade);
  if (!Number.isFinite(valor) || valor <= 0) return;
  const comp = valor * saidaPorUnidade;
  const texto = `${valor.toLocaleString(I18n.localidade)} ${nomeUnidade(false)}`;
  const m = 16 * u;
  const altBarra = 6 * u;
  ctx.save();
  ctx.font = `600 ${14 * u}px system-ui, sans-serif`;
  const caixaW = Math.max(comp, ctx.measureText(texto).width) + 16 * u;
  const caixaH = altBarra + 30 * u;
  const x0 = aw - m - caixaW;
  const y0 = ah - m - caixaH;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(x0, y0, caixaW, caixaH);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x0 + (caixaW - comp) / 2, y0 + caixaH - 8 * u - altBarra, comp, altBarra);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(texto, x0 + caixaW / 2, y0 + 5 * u);
  ctx.restore();
}

/** Grade com espaçamento na unidade atual. / Grid spaced in the current unit. */
function desenharGrade(ctx, u) {
  const passoPx = config.espacoGrade / unidadesPorPixel();
  if (!(passoPx > 0) || passoPx < 4 * u) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = u;
  ctx.beginPath();
  for (let x = passoPx; x < estado.largura; x += passoPx) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, estado.altura);
  }
  for (let y = passoPx; y < estado.altura; y += passoPx) {
    ctx.moveTo(0, y);
    ctx.lineTo(estado.largura, y);
  }
  ctx.stroke();
  ctx.restore();
}

function desenharMira(ctx, u) {
  const cx = estado.largura / 2, cy = estado.altura / 2;
  const vao = 12 * u;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,60,60,0.85)';
  ctx.lineWidth = 1.5 * u;
  ctx.beginPath();
  ctx.moveTo(0, cy); ctx.lineTo(cx - vao, cy);
  ctx.moveTo(cx + vao, cy); ctx.lineTo(estado.largura, cy);
  ctx.moveTo(cx, 0); ctx.lineTo(cx, cy - vao);
  ctx.moveTo(cx, cy + vao); ctx.lineTo(cx, estado.altura);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, vao, 0, 2 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

/** Carimbo (data, resolução, calibração) na imagem salva. / Stamp (date, resolution, calibration) on the saved image. */
function desenharCarimbo(ctx, u) {
  const p = estado.perfilAtivo;
  const linhas = [
    new Date().toLocaleString(I18n.localidade),
    `${estado.largura} × ${estado.altura} px`,
    p ? t('carimbo.calibracao', { nome: p.nome, f: formatarFator(p.umPorPx) }) : t('carimbo.semCalibracao'),
  ];
  ctx.save();
  ctx.font = `500 ${12 * u}px system-ui, sans-serif`;
  const largura = Math.max(...linhas.map((l) => ctx.measureText(l).width)) + 14 * u;
  const alturaLinha = 16 * u;
  const m = 16 * u;
  const y0 = estado.altura - m - linhas.length * alturaLinha - 8 * u;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(m, y0, largura, linhas.length * alturaLinha + 8 * u);
  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'top';
  linhas.forEach((l, i) => ctx.fillText(l, m + 7 * u, y0 + 4 * u + i * alturaLinha));
  ctx.restore();
}

/** Imagem completa na resolução original (PNG e vídeo). / Full image at original resolution (PNG and video). */
function comporImagemCompleta(ctx, comMedidas) {
  const w = estado.largura, h = estado.altura;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(quadro, 0, 0);
  if (!comMedidas) return;
  const u = Math.max(1, Math.max(w, h) / 1100);
  if (config.grade) desenharGrade(ctx, u);
  if (config.mira) desenharMira(ctx, u);
  desenharMedidas(ctx, u, false);
  if (config.escala) desenharBarraEscala(ctx, w, h, 1, u);
}

/** Desenho da tela com zoom. / Zoomed on-screen drawing. */
function desenharTela() {
  const dpr = window.devicePixelRatio || 1;
  const cw = moldura.clientWidth, ch = moldura.clientHeight;
  if (tela.width !== Math.round(cw * dpr) || tela.height !== Math.round(ch * dpr)) {
    tela.width = Math.round(cw * dpr);
    tela.height = Math.round(ch * dpr);
  }
  const ctx = ctxTela;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, tela.width, tela.height);
  if (estado.modo === 'nada' || !quadro.width) return;
  const v = estado.vista;
  ctx.setTransform(dpr * v.escala, 0, 0, dpr * v.escala, dpr * v.dx, dpr * v.dy);
  // PT: com zoom alto, pixels "quadrados" ajudam a mirar. EN: at high zoom, square pixels help aiming.
  ctx.imageSmoothingEnabled = v.escala < 2;
  ctx.drawImage(quadro, 0, 0);
  const u = 1 / v.escala;
  if (config.grade) desenharGrade(ctx, u);
  if (config.mira) desenharMira(ctx, u);
  desenharMedidas(ctx, u, true);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (config.escala) desenharBarraEscala(ctx, cw, ch, v.escala, 1);
}

/* ======================================================================
 * 8. Mouse e teclado / Mouse and keyboard
 * ==================================================================== */

function pontoComTrava(p) {
  const usaTrava = estado.shift && ['linha', 'calibrar', 'polilinha', 'poligono'].includes(estado.ferramenta);
  if (usaTrava && estado.pendentes.length) return limitarNaImagem(travarAngulo(estado.pendentes[estado.pendentes.length - 1], p));
  return limitarNaImagem(p);
}

function escolherFerramenta(nome) {
  if (estado.ferramenta === 'poligono' || estado.ferramenta === 'polilinha') concluirAberta();
  estado.ferramenta = nome;
  estado.pendentes = [];
  estado.contagemAtiva = null;
  document.querySelectorAll('.ferramenta').forEach((b) => b.classList.toggle('ativa', b.dataset.ferramenta === nome));
  tela.style.cursor = nome === 'selecionar' ? 'default' : 'crosshair';
  avisar(t('dica.' + nome));
  marcarSujo();
}

/** Ponto de medida a até 9 px de tela do cursor. / Measurement point within 9 screen px of the cursor. */
function acharPonto(p) {
  const limite = 9 / estado.vista.escala;
  for (let i = estado.medidas.length - 1; i >= 0; i--) {
    const m = estado.medidas[i];
    for (let j = 0; j < m.pts.length; j++) {
      if (dist(m.pts[j], p) <= limite) return { medida: m, indice: j };
    }
  }
  return null;
}

function distSegmento(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const l2 = dx * dx + dy * dy;
  const s = l2 ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2)) : 0;
  return Math.hypot(p.x - (a.x + s * dx), p.y - (a.y + s * dy));
}

/** Medida cujo traço passa perto do cursor. / Measurement whose outline passes near the cursor. */
function acharMedida(p) {
  const limite = 7 / estado.vista.escala;
  for (let i = estado.medidas.length - 1; i >= 0; i--) {
    const m = estado.medidas[i];
    const q = m.pts;
    let d = Infinity;
    if (m.tipo === 'circulo') {
      const c = circuloPorTresPontos(q[0], q[1], q[2]);
      if (c) d = Math.abs(Math.hypot(p.x - c.x, p.y - c.y) - c.r);
    } else if (m.tipo === 'retangulo') {
      const c = [q[0], { x: q[1].x, y: q[0].y }, q[1], { x: q[0].x, y: q[1].y }];
      for (let k = 0; k < 4; k++) d = Math.min(d, distSegmento(p, c[k], c[(k + 1) % 4]));
    } else if (m.tipo === 'contagem') {
      for (const r of q) d = Math.min(d, dist(r, p));
    } else {
      for (let k = 1; k < q.length; k++) d = Math.min(d, distSegmento(p, q[k - 1], q[k]));
      if (m.tipo === 'poligono') d = Math.min(d, distSegmento(p, q[q.length - 1], q[0]));
    }
    if (d <= limite) return m;
  }
  return null;
}

function selecionar(id) {
  estado.selecionada = id;
  atualizarTabela();
  marcarSujo();
}

function adicionarMedida(tipo, pts) {
  const m = { id: estado.proximoId++, tipo, pts: pts.map((q) => ({ x: q.x, y: q.y })), rotulo: '' };
  estado.medidas.push(m);
  estado.selecionada = m.id;
  atualizarTabela();
  marcarSujo();
  return m;
}

/** Fecha caminho/polígono em construção. / Closes the path/polygon in progress. */
function concluirAberta() {
  const ferr = estado.ferramenta;
  const minimo = ferr === 'poligono' ? 3 : 2;
  if ((ferr === 'poligono' || ferr === 'polilinha') && estado.pendentes.length >= minimo) adicionarMedida(ferr, estado.pendentes);
  estado.pendentes = [];
  marcarSujo();
}

function adicionarPonto(p) {
  const ferr = estado.ferramenta;
  if (ferr === 'contagem') {
    if (!estado.contagemAtiva || !estado.medidas.includes(estado.contagemAtiva)) {
      estado.contagemAtiva = adicionarMedida('contagem', [p]);
    } else {
      estado.contagemAtiva.pts.push(p);
      atualizarTabela();
    }
    marcarSujo();
    return;
  }
  // PT: clicar perto do primeiro ponto fecha o polígono. EN: clicking near the first point closes the polygon.
  if (ferr === 'poligono' && estado.pendentes.length >= 3 && dist(p, estado.pendentes[0]) * estado.vista.escala < 10) {
    concluirAberta();
    return;
  }
  estado.pendentes.push(p);
  const n = PONTOS_NECESSARIOS[ferr];
  if (n && estado.pendentes.length >= n) {
    const pts = estado.pendentes;
    estado.pendentes = [];
    if (ferr === 'calibrar') abrirCaixaCalibracao(pts);
    else if (ferr === 'circulo' && !circuloPorTresPontos(pts[0], pts[1], pts[2])) avisar(t('msg.circuloAlinhado'));
    else adicionarMedida(ferr, pts);
  }
  marcarSujo();
}

function desfazer() {
  if (estado.pendentes.length) {
    estado.pendentes.pop();
  } else if (estado.medidas.length) {
    const m = estado.medidas[estado.medidas.length - 1];
    if (m.tipo === 'contagem' && m.pts.length > 1 && m === estado.contagemAtiva) m.pts.pop();
    else {
      estado.medidas.pop();
      if (!estado.medidas.length) estado.proximoId = 1;
    }
    atualizarTabela();
  }
  marcarSujo();
}

function apagarMedida(id) {
  estado.medidas = estado.medidas.filter((m) => m.id !== id);
  if (estado.selecionada === id) estado.selecionada = null;
  if (estado.contagemAtiva && estado.contagemAtiva.id === id) estado.contagemAtiva = null;
  atualizarTabela();
  marcarSujo();
}

function ligarMouse() {
  let inicio = null;
  tela.addEventListener('contextmenu', (ev) => ev.preventDefault());

  tela.addEventListener('pointerdown', (ev) => {
    if (estado.modo === 'nada') return;
    tela.focus();
    tela.setPointerCapture(ev.pointerId);
    const { mx, my } = posicaoMouse(ev);
    const p = telaParaImagem(mx, my);
    inicio = { mx, my };
    const panear = () => {
      estado.arraste = { tipo: 'pan', mx, my, dx: estado.vista.dx, dy: estado.vista.dy };
      tela.style.cursor = 'grabbing';
    };
    if (ev.button === 1 || ev.button === 2) return panear();
    if (ev.button !== 0) return;
    if (estado.ferramenta === 'selecionar') {
      const alca = acharPonto(p);
      if (alca) {
        estado.arraste = { tipo: 'ponto', ...alca };
        selecionar(alca.medida.id);
        return;
      }
      const m = acharMedida(p);
      if (m) return selecionar(m.id);
      selecionar(null);
      return panear();
    }
    adicionarPonto(pontoComTrava(p));
  });

  tela.addEventListener('pointermove', (ev) => {
    const { mx, my } = posicaoMouse(ev);
    const p = telaParaImagem(mx, my);
    estado.mouse = p;
    estado.shift = ev.shiftKey;
    if (estado.modo !== 'nada') {
      const dentro = p.x >= 0 && p.y >= 0 && p.x <= estado.largura && p.y <= estado.altura;
      $('statusCursor').textContent = dentro ? `x: ${p.x.toFixed(1)}  y: ${p.y.toFixed(1)} px` : t('status.fora');
    }
    const a = estado.arraste;
    if (a && a.tipo === 'pan') {
      estado.vista.dx = a.dx + (mx - a.mx);
      estado.vista.dy = a.dy + (my - a.my);
    } else if (a && a.tipo === 'ponto') {
      a.medida.pts[a.indice] = limitarNaImagem(p);
      atualizarTabela();
    }
    marcarSujo();
  });

  tela.addEventListener('pointerup', (ev) => {
    const a = estado.arraste;
    estado.arraste = null;
    tela.style.cursor = estado.ferramenta === 'selecionar' ? 'default' : 'crosshair';
    if (a || !inicio || ev.button !== 0) return;
    // PT: arrastar e soltar também completa ferramentas de dois pontos.
    // EN: drag and release also completes two-point tools.
    const { mx, my } = posicaoMouse(ev);
    if (PONTOS_NECESSARIOS[estado.ferramenta] === 2 && estado.pendentes.length === 1 && Math.hypot(mx - inicio.mx, my - inicio.my) > 6) {
      adicionarPonto(pontoComTrava(telaParaImagem(mx, my)));
    }
    inicio = null;
  });

  tela.addEventListener('pointerleave', () => {
    estado.mouse = null;
    $('statusCursor').textContent = t('status.fora');
    marcarSujo();
  });

  tela.addEventListener('dblclick', (ev) => {
    if (estado.ferramenta !== 'poligono' && estado.ferramenta !== 'polilinha') return;
    ev.preventDefault();
    // PT: o duplo clique gerou um ponto repetido; descarta-o. EN: the double click added a duplicate point; drop it.
    const p = estado.pendentes;
    if (p.length >= 2 && dist(p[p.length - 1], p[p.length - 2]) * estado.vista.escala < 5) p.pop();
    concluirAberta();
  });

  tela.addEventListener('wheel', (ev) => {
    if (estado.modo === 'nada') return;
    ev.preventDefault();
    const { mx, my } = posicaoMouse(ev);
    zoomEm(ev.deltaY < 0 ? 1.15 : 1 / 1.15, mx, my);
  }, { passive: false });

  // PT: arrastar um arquivo de imagem para a área. EN: drag an image file onto the area.
  moldura.addEventListener('dragover', (ev) => {
    ev.preventDefault();
    moldura.classList.add('arrastando');
  });
  moldura.addEventListener('dragleave', () => moldura.classList.remove('arrastando'));
  moldura.addEventListener('drop', (ev) => {
    ev.preventDefault();
    moldura.classList.remove('arrastando');
    if (ev.dataTransfer.files.length) abrirArquivoImagem(ev.dataTransfer.files[0]);
  });
}

const janelaAtalhosAberta = () => !$('janelaAtalhos').classList.contains('oculto');

function ligarTeclado() {
  const atalhos = { v: 'selecionar', l: 'linha', p: 'polilinha', a: 'angulo', c: 'circulo', r: 'retangulo', g: 'poligono', n: 'contagem' };
  document.addEventListener('keydown', (ev) => {
    estado.shift = ev.shiftKey;
    if (ev.key === 'F1') {
      ev.preventDefault();
      return Ajuda.aberta() ? Ajuda.fechar() : Ajuda.abrir();
    }
    // PT: com uma janela aberta, só Esc vale. EN: with a window open, only Esc works.
    if (Ajuda.aberta() || janelaAtalhosAberta()) {
      if (ev.key === 'Escape') {
        Ajuda.fechar();
        fecharAtalhos();
      }
      return;
    }
    const alvo = ev.target;
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(alvo.tagName)) return;
    const tecla = ev.key.toLowerCase();
    if ((ev.ctrlKey || ev.metaKey) && tecla === 'z') {
      ev.preventDefault();
      return desfazer();
    }
    if ((ev.ctrlKey || ev.metaKey) && tecla === 's') {
      ev.preventDefault();
      return salvarPNG(true);
    }
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (atalhos[tecla]) return escolherFerramenta(atalhos[tecla]);
    switch (ev.key) {
      case ' ':
        ev.preventDefault();
        if (estado.modo === 'vivo') tirarFoto();
        else if (estado.stream) voltarAoVivo();
        break;
      case 'Enter':
        concluirAberta();
        break;
      case 'Escape':
        estado.pendentes = [];
        fecharCaixaCalibracao();
        marcarSujo();
        break;
      case 'Delete':
      case 'Backspace':
        if (estado.selecionada !== null) apagarMedida(estado.selecionada);
        break;
      case 'f':
      case 'F':
        ajustarVista();
        break;
      case '1':
        zoomUmParaUm();
        break;
    }
  });
  document.addEventListener('keyup', (ev) => {
    estado.shift = ev.shiftKey;
    marcarSujo();
  });
}

/* ======================================================================
 * 9. Calibração e perfis / Calibration and profiles
 *    PT: o fator é guardado em µm por pixel; cada perfil corresponde a um zoom.
 *    EN: the factor is stored in µm per pixel; each profile matches one zoom setting.
 * ==================================================================== */

function abrirCaixaCalibracao(pts) {
  estado.calLinha = pts;
  $('calPixels').textContent = formatar(dist(pts[0], pts[1]));
  $('caixaCalibracao').classList.remove('oculto');
  escolherFerramenta('selecionar');
  $('calValor').focus();
  $('calValor').select();
  avisar(t('msg.calInformar'));
}

function fecharCaixaCalibracao() {
  estado.calLinha = null;
  $('caixaCalibracao').classList.add('oculto');
  marcarSujo();
}

function aplicarCalibracao() {
  if (!estado.calLinha) return;
  const px = dist(estado.calLinha[0], estado.calLinha[1]);
  const valor = parseFloat($('calValor').value);
  if (!(valor > 0) || !(px > 0)) return avisar(t('msg.calInvalido'));
  const umReais = valor * parseFloat($('calUnidade').value);
  const nome = $('calNome').value.trim() || t('cal.perfilN', { n: estado.perfis.length + 1 });
  const referencia = `${formatarFator(valor)} ${$('calUnidade').selectedOptions[0].textContent} = ${formatar(px)} px`;
  salvarPerfil(nome, umReais / px, referencia, `${estado.largura}x${estado.altura}`, $('calNota').value.trim());
  $('calNota').value = '';
  fecharCaixaCalibracao();
}

function ordenarPerfis() {
  estado.perfis.sort((a, b) => a.nome.localeCompare(b.nome, I18n.localidade, { numeric: true }));
}

/** Cria ou substitui (mesmo nome) um perfil e o ativa. / Creates or replaces (same name) a profile and activates it. */
function salvarPerfil(nome, umPorPx, referencia, resolucao, nota = '') {
  const perfil = { id: 'p' + Date.now(), nome, umPorPx, resolucao, referencia, nota, data: new Date().toISOString() };
  estado.perfis = estado.perfis.filter((p) => p.nome !== nome);
  estado.perfis.push(perfil);
  ordenarPerfis();
  gravarArmazenamento(CHAVE_PERFIS, estado.perfis);
  ativarPerfil(perfil.id);
  avisar(t('msg.calSalva', { nome, f: formatarFator(umPorPx) }));
}

function salvarFatorManual() {
  const fator = parseFloat(String($('fatorManual').value).replace(',', '.'));
  const nome = $('nomeFatorManual').value.trim();
  if (!(fator > 0)) return avisar(t('msg.fatorInvalido'));
  if (!nome) return avisar(t('msg.nomeObrigatorio'));
  salvarPerfil(nome, fator, t('cal.refManual'), estado.largura ? `${estado.largura}x${estado.altura}` : '');
  $('fatorManual').value = '';
  $('nomeFatorManual').value = '';
}

function renomearPerfil() {
  const p = estado.perfilAtivo;
  if (!p) return;
  const novo = (prompt(t('msg.renomear'), p.nome) || '').trim();
  if (!novo || novo === p.nome) return;
  if (estado.perfis.some((q) => q.nome === novo)) return avisar(t('msg.nomeExiste'));
  p.nome = novo;
  ordenarPerfis();
  gravarArmazenamento(CHAVE_PERFIS, estado.perfis);
  ativarPerfil(p.id);
}

function exportarPerfis() {
  if (!estado.perfis.length) return avisar(t('msg.semPerfis'));
  const dados = { aplicativo: 'Microscopio_USB_Web', versao: 1, exportado: new Date().toISOString(), perfis: estado.perfis };
  baixar(new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' }), `${t('arquivo.perfis')}${agoraArquivo()}.json`);
  avisar(t('msg.perfisExportados', { n: estado.perfis.length }));
}

async function importarPerfis(arquivo) {
  if (!arquivo) return;
  try {
    const dados = JSON.parse(await arquivo.text());
    const lista = Array.isArray(dados) ? dados : dados.perfis;
    const validos = (lista || []).filter((p) => p && typeof p.nome === 'string' && Number(p.umPorPx) > 0);
    if (!validos.length) throw new Error(t('msg.nenhumPerfilValido'));
    for (const p of validos) {
      estado.perfis = estado.perfis.filter((q) => q.nome !== p.nome);
      estado.perfis.push({
        id: 'p' + Date.now() + Math.random().toString(36).slice(2, 6),
        nome: p.nome,
        umPorPx: Number(p.umPorPx),
        resolucao: String(p.resolucao || ''),
        referencia: String(p.referencia || t('cal.refImportado')),
        nota: String(p.nota || ''),
        data: p.data || new Date().toISOString(),
      });
    }
    ordenarPerfis();
    gravarArmazenamento(CHAVE_PERFIS, estado.perfis);
    preencherPerfis();
    avisar(t('msg.perfisImportados', { n: validos.length }));
  } catch (erro) {
    avisar(t('msg.importarErro', { motivo: erro.message }));
  }
}

/** Preenche os dois seletores de perfil. / Fills both profile selectors. */
function preencherPerfis() {
  const vazio = { selPerfil: t('cal.semPerfil'), selPerfilRapido: t('cal.nenhum') };
  for (const id of ['selPerfil', 'selPerfilRapido']) {
    const sel = $(id);
    sel.innerHTML = '';
    sel.appendChild(new Option(vazio[id], ''));
    for (const p of estado.perfis) {
      sel.appendChild(new Option(id === 'selPerfil' ? `${p.nome} — ${formatarFator(p.umPorPx)} µm/px` : p.nome, p.id));
    }
    sel.value = estado.perfilAtivo ? estado.perfilAtivo.id : '';
  }
}

function ativarPerfil(id) {
  estado.perfilAtivo = estado.perfis.find((p) => p.id === id) || null;
  config.perfilId = estado.perfilAtivo ? estado.perfilAtivo.id : '';
  salvarConfig();
  preencherPerfis();
  atualizarIndicadores();
  atualizarTabela();
  marcarSujo();
}

function apagarPerfil() {
  const p = estado.perfilAtivo;
  if (!p || !confirm(t('msg.apagarPerfil', { nome: p.nome }))) return;
  estado.perfis = estado.perfis.filter((q) => q.id !== p.id);
  gravarArmazenamento(CHAVE_PERFIS, estado.perfis);
  ativarPerfil('');
}

/* ======================================================================
 * 10. Tabela, estatísticas e exportação / Table, statistics and export
 * ==================================================================== */

function atualizarTabela() {
  const corpo = document.querySelector('#tabelaMedidas tbody');
  corpo.innerHTML = '';
  for (const m of estado.medidas) {
    const r = calcular(m);
    const tr = document.createElement('tr');
    if (m.id === estado.selecionada) tr.classList.add('selecionada');
    // PT: só textos gerados pelo app entram no innerHTML; o rótulo do usuário vai por .value.
    // EN: only app-generated text goes into innerHTML; the user's label goes through .value.
    tr.innerHTML = `
      <td>${m.id}</td>
      <td>${nomeTipo(m.tipo)}</td>
      <td>${r.principal}${r.detalhes ? `<span class="detalhe">${r.detalhes}</span>` : ''}</td>
      <td><input type="text"></td>
      <td><button class="icone-so"><svg class="ic"><use href="#i-close"/></svg></button></td>`;
    const entrada = tr.querySelector('input');
    entrada.value = m.rotulo;
    entrada.placeholder = t('medidas.rotuloExemplo');
    entrada.setAttribute('aria-label', t('medidas.rotuloAria', { id: m.id }));
    entrada.addEventListener('input', () => {
      m.rotulo = entrada.value;
      marcarSujo();
    });
    entrada.addEventListener('click', (ev) => ev.stopPropagation());
    const botao = tr.querySelector('button');
    botao.title = t('medidas.apagarDica');
    botao.addEventListener('click', (ev) => {
      ev.stopPropagation();
      apagarMedida(m.id);
    });
    tr.addEventListener('click', () => selecionar(m.id));
    corpo.appendChild(tr);
  }
  const linhaSel = corpo.querySelector('tr.selecionada');
  if (linhaSel && document.activeElement && document.activeElement.tagName !== 'INPUT') linhaSel.scrollIntoView({ block: 'nearest' });
  $('contadorMedidas').textContent = estado.medidas.length;
  $('tabelaVazia').classList.toggle('oculto', estado.medidas.length > 0);
  $('tabelaMedidas').classList.toggle('oculto', estado.medidas.length === 0);
  atualizarEstatisticas();
}

/**
 * PT: Por tipo (com 2 ou mais medidas): n, média, desvio-padrão amostral, mínimo e máximo do valor principal.
 * EN: Per type (2 or more measurements): n, mean, sample standard deviation, min and max of the main value.
 */
function atualizarEstatisticas() {
  const grupos = {};
  for (const m of estado.medidas) {
    if (m.tipo === 'contagem') continue;
    const r = calcular(m);
    const v = r.valores[r.chavePrincipal];
    if (Number.isFinite(v)) (grupos[m.tipo] = grupos[m.tipo] || []).push(v);
  }
  const rotuloValor = { linha: 'est.comprimento', polilinha: 'est.comprimento', angulo: 'est.angulo', circulo: 'est.diametro', retangulo: 'est.area', poligono: 'est.area' };
  const linhas = [];
  for (const tipo of TIPOS) {
    const vs = grupos[tipo];
    if (!vs || vs.length < 2) continue;
    const n = vs.length;
    const media = vs.reduce((s, v) => s + v, 0) / n;
    const dp = Math.sqrt(vs.reduce((s, v) => s + (v - media) ** 2, 0) / (n - 1));
    linhas.push(`<tr><td>${nomeTipo(tipo)} (${t(rotuloValor[tipo])})</td><td>${n}</td><td>${formatar(media)}</td><td>${formatar(dp)}</td><td>${formatar(Math.min(...vs))}</td><td>${formatar(Math.max(...vs))}</td></tr>`);
  }
  $('estatisticas').innerHTML = linhas.length
    ? `<table><thead><tr><th>${t('est.grupo')}</th><th>n</th><th>${t('est.media')}</th><th>${t('est.desvio')}</th><th>${t('est.min')}</th><th>${t('est.max')}</th></tr></thead><tbody>${linhas.join('')}</tbody></table>`
    : '';
}

function salvarPNG(comMedidas, prefixo) {
  if (estado.modo === 'nada' || !atualizarQuadro()) return avisar(t('msg.semImagem'));
  const c = document.createElement('canvas');
  c.width = estado.largura;
  c.height = estado.altura;
  const ctx = c.getContext('2d');
  comporImagemCompleta(ctx, comMedidas);
  if (comMedidas && config.carimbo) desenharCarimbo(ctx, Math.max(1, Math.max(c.width, c.height) / 1100));
  const nome = `${prefixo || t(comMedidas ? 'arquivo.medidas' : 'arquivo.imagem')}${agoraArquivo()}.png`;
  c.toBlob((blob) => {
    baixar(blob, nome);
    avisar(t('msg.arquivoSalvo', { nome }));
  }, 'image/png');
}

function numeroCSV(v) {
  if (!Number.isFinite(v)) return '';
  const texto = v.toFixed(Math.max(config.casas, 4));
  return config.virgula ? texto.replace('.', ',') : texto;
}

function campoCSV(valor) {
  const s = String(valor ?? '');
  return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** CSV com separador ";" (abre em LibreOffice e Excel). / CSV with ";" separator (opens in LibreOffice and Excel). */
function salvarCSV() {
  if (!estado.medidas.length) return avisar(t('msg.semMedidas'));
  const quando = new Date().toLocaleString(I18n.localidade);
  const linhas = [t('csv.colunas')];
  for (const m of estado.medidas) {
    const v = calcular(m).valores;
    const pontos = m.pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' | ');
    linhas.push([
      m.id,
      nomeTipo(m.tipo),
      campoCSV(m.rotulo),
      numeroCSV(v.comprimento),
      numeroCSV(v.largura),
      numeroCSV(v.altura),
      numeroCSV(v.diametro),
      numeroCSV(v.raio),
      numeroCSV(v.perimetro),
      numeroCSV(v.area),
      numeroCSV(m.tipo === 'linha' || m.tipo === 'angulo' ? v.angulo : NaN),
      v.contagem ?? '',
      nomeUnidade(false),
      nomeUnidade(true),
      campoCSV(estado.perfilAtivo ? estado.perfilAtivo.nome : ''),
      estado.perfilAtivo ? numeroCSV(estado.perfilAtivo.umPorPx) : '',
      campoCSV(estado.nomeFonte),
      `${estado.largura}x${estado.altura}`,
      campoCSV(quando),
      campoCSV(pontos),
    ].join(';'));
  }
  // PT: o BOM inicial (﻿) faz as planilhas reconhecerem UTF-8. EN: the leading BOM makes spreadsheets detect UTF-8.
  const blob = new Blob(['﻿' + linhas.join('\r\n') + '\r\n'], { type: 'text/csv;charset=utf-8' });
  const nome = `${t('arquivo.medidas')}${agoraArquivo()}.csv`;
  baixar(blob, nome);
  avisar(t('msg.arquivoSalvo', { nome }));
}

function limparMedidas() {
  if (estado.medidas.length && !confirm(t('msg.limparConfirma'))) return;
  estado.medidas = [];
  estado.pendentes = [];
  estado.selecionada = null;
  estado.contagemAtiva = null;
  estado.proximoId = 1;
  atualizarTabela();
  marcarSujo();
}

/* ======================================================================
 * 11. Gravação de vídeo / Video recording
 *     PT: grava um canvas na resolução original (com ou sem medidas) via MediaRecorder.
 *     EN: records a full-resolution canvas (with or without measurements) via MediaRecorder.
 * ==================================================================== */

function formatoVideo() {
  const opcoes = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm', 'video/mp4'];
  return opcoes.find((tipo) => window.MediaRecorder && MediaRecorder.isTypeSupported(tipo)) || '';
}

function iniciarGravacao() {
  if (!window.MediaRecorder) return avisar(t('msg.semGravador'));
  if (estado.modo === 'nada' || !atualizarQuadro()) return;
  const c = document.createElement('canvas');
  c.width = estado.largura;
  c.height = estado.altura;
  const tipo = formatoVideo();
  const gravador = new MediaRecorder(c.captureStream(30), { mimeType: tipo || undefined, videoBitsPerSecond: 8_000_000 });
  const pedacos = [];
  gravador.ondataavailable = (ev) => ev.data.size && pedacos.push(ev.data);
  gravador.onstop = () => {
    const ext = (gravador.mimeType || tipo).includes('mp4') ? 'mp4' : 'webm';
    baixar(new Blob(pedacos, { type: gravador.mimeType || tipo }), `${t('arquivo.video')}${agoraArquivo()}.${ext}`);
    avisar(t('msg.videoSalvo', { ext }));
  };
  gravador.start(1000);
  estado.gravacao = { gravador, ctx: c.getContext('2d'), inicio: Date.now() };
  estado.gravacao.relogio = setInterval(atualizarRelogioGravacao, 500);
  atualizarRelogioGravacao();
  atualizarBotoes();
}

function pararGravacao() {
  const g = estado.gravacao;
  if (!g) return;
  clearInterval(g.relogio);
  g.gravador.stop();
  estado.gravacao = null;
  $('indicadorGravacao').classList.add('oculto');
  atualizarBotoes();
}

function atualizarRelogioGravacao() {
  const g = estado.gravacao;
  if (!g) return;
  const s = Math.floor((Date.now() - g.inicio) / 1000);
  const el = $('indicadorGravacao');
  el.textContent = `● REC ${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  el.classList.remove('oculto');
}

/* ======================================================================
 * 12. Idioma, indicadores e inicialização / Language, indicators and start-up
 * ==================================================================== */

/** Troca o idioma e refaz os textos gerados pelo JavaScript. / Switches language and rebuilds JS-generated texts. */
function mudarIdioma(idioma) {
  config.idioma = idioma;
  salvarConfig();
  I18n.definir(idioma);
  document.querySelectorAll('.seletor-idioma .idioma').forEach((b) => b.classList.toggle('ativo', b.dataset.idioma === idioma));
  aplicarTema();
  preencherPerfis();
  listarCameras().catch(() => {});
  atualizarBotoes();
  atualizarIndicadores();
  atualizarTabela();
  montarAtalhos();
  Ajuda.idiomaMudou();
  $('statusCursor').textContent = t('status.fora');
  avisar(t('dica.' + estado.ferramenta));
  marcarSujo();
}

function atualizarBotoes() {
  const vivo = !!estado.stream;
  $('rotuloLigar').textContent = t(vivo ? 'camera.reiniciar' : 'camera.ligar');
  $('btnDesligar').disabled = !vivo;
  $('btnFoto').disabled = estado.modo !== 'vivo';
  $('btnAoVivo').disabled = !vivo || estado.modo === 'vivo';
  $('btnGravar').disabled = estado.modo === 'nada';
  $('rotuloGravar').textContent = t(estado.gravacao ? 'camera.parar' : 'camera.gravar');
  $('iconeGravar').setAttribute('href', estado.gravacao ? '#i-stop' : '#i-rec');
  $('btnGravar').classList.toggle('gravando', !!estado.gravacao);
  $('mensagemVazia').classList.toggle('oculto', estado.modo !== 'nada');
}

function atualizarIndicadores() {
  const fonte = $('indicadorFonte');
  fonte.textContent = t(estado.modo === 'vivo' ? 'indic.aoVivo' : estado.modo === 'foto' ? 'indic.foto' : 'indic.semImagem');
  fonte.className = 'etiqueta' + (estado.modo === 'vivo' ? ' ok' : '');
  $('indicadorResolucao').textContent = estado.largura ? `${estado.largura} × ${estado.altura}` : '—';

  const cal = $('indicadorCalibracao');
  const p = estado.perfilAtivo;
  if (!p) {
    cal.textContent = t('indic.semCalibracao');
    cal.className = 'etiqueta aviso';
  } else if (estado.largura && p.resolucao && p.resolucao !== `${estado.largura}x${estado.altura}`) {
    // PT: perfil criado em outra resolução: o fator pode não valer. EN: profile made at another resolution: the factor may not apply.
    cal.textContent = t('indic.outraResolucao', { nome: p.nome, res: p.resolucao.replace('x', '×') });
    cal.className = 'etiqueta aviso';
  } else {
    cal.textContent = `${p.nome}: ${formatarFator(p.umPorPx)} µm/px`;
    cal.className = 'etiqueta ok';
  }

  const partes = [];
  if (p) {
    if (p.nota) partes.push(t('cal.infoReproduzir', { nota: p.nota }));
    partes.push(t('cal.infoReferencia', { ref: p.referencia || '—' }));
    partes.push(t('cal.infoResolucao', { res: p.resolucao || '—' }));
    partes.push(new Date(p.data).toLocaleDateString(I18n.localidade));
    if (estado.largura) {
      // PT: campo de visão = tamanho real da área inteira da imagem. EN: field of view = real size of the whole image area.
      partes.push(t('cal.infoCampo', {
        w: formatarFator((estado.largura * p.umPorPx) / 1000),
        h: formatarFator((estado.altura * p.umPorPx) / 1000),
      }));
    }
  }
  $('infoPerfil').textContent = partes.join(' · ');
  $('btnApagarPerfil').disabled = !p;
  $('btnRenomearPerfil').disabled = !p;
  $('avisoPixels').classList.toggle('oculto', !!p);
  $('indicadorZoom').textContent = Math.round(estado.vista.escala * 100) + '%';
  atualizarAmpliacao();
}

/**
 * PT: Ampliação na tela ≈ tamanho no monitor ÷ tamanho real. Usa a calibração, o zoom da vista e o
 *     tamanho físico do pixel do monitor (calculado pela diagonal informada).
 * EN: On-screen magnification ≈ size on the monitor ÷ real size. Uses calibration, view zoom and the
 *     physical monitor pixel size (computed from the entered diagonal).
 */
function atualizarAmpliacao() {
  const el = $('statusAmpliacao');
  const p = estado.perfilAtivo;
  if (!p || !estado.largura) {
    el.textContent = t('status.ampliacaoSemCal');
    return;
  }
  if (!(config.diagonal > 0)) {
    el.textContent = t('status.ampliacaoSemDiag');
    return;
  }
  const dpr = window.devicePixelRatio || 1;
  const mmPorPixelTela = (config.diagonal * 25.4) / Math.hypot(screen.width * dpr, screen.height * dpr);
  const mmNaTela = estado.vista.escala * dpr * mmPorPixelTela;  // mm de tela por pixel da imagem / screen mm per image pixel
  const mmReais = p.umPorPx / 1000;                             // mm reais por pixel da imagem / real mm per image pixel
  el.textContent = t('status.ampliacao', { v: Math.round(mmNaTela / mmReais).toLocaleString(I18n.localidade) });
}

/** Monta a janela de atalhos no idioma atual. / Builds the shortcuts window in the current language. */
function montarAtalhos() {
  const k = (...teclas) => teclas.map((x) => `<kbd>${x}</kbd>`).join(' ');
  const secoes = [
    ['atalhos.secFerramentas', [
      [k('V'), t('atalhos.selecionar')],
      [k('L'), nomeTipo('linha')],
      [k('P'), nomeTipo('polilinha')],
      [k('A'), nomeTipo('angulo')],
      [k('C'), nomeTipo('circulo')],
      [k('R'), nomeTipo('retangulo')],
      [k('G'), nomeTipo('poligono')],
      [k('N'), nomeTipo('contagem')],
      [`${k('Shift')} (${t('atalhos.segurar')})`, t('atalhos.trava')],
    ]],
    ['atalhos.secImagem', [
      [k(t('atalhos.espaco')), t('atalhos.fotoVivo')],
      [k('F'), t('atalhos.ajustar')],
      [k('1'), t('atalhos.umParaUm')],
    ]],
    ['atalhos.secEdicao', [
      [k('Enter'), t('atalhos.concluir')],
      [k('Esc'), t('atalhos.cancelar')],
      [`${k('Delete')} / ${k('Backspace')}`, t('atalhos.apagar')],
      [k('Ctrl', 'Z'), t('atalhos.desfazer')],
      [k('Ctrl', 'S'), t('atalhos.salvar')],
      [k('F1'), t('atalhos.ajuda')],
    ]],
    ['atalhos.secMouse', [
      [t('atalhos.roda'), t('atalhos.zoom')],
      [t('atalhos.arrastarDireito'), t('atalhos.mover')],
      [t('atalhos.arrastarFundo'), t('atalhos.mover')],
      [t('atalhos.arrastarPonto'), t('atalhos.ajustarPonto')],
    ]],
  ];
  $('conteudoAtalhos').innerHTML = secoes
    .map(([titulo, linhas]) => `<h3>${t(titulo)}</h3><table><tbody>${linhas.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`)
    .join('') + `<p class="discreto">${t('atalhos.obs')}</p>`;
}

function abrirAtalhos() {
  $('janelaAtalhos').classList.remove('oculto');
}

function fecharAtalhos() {
  $('janelaAtalhos').classList.add('oculto');
}

let ultimaEscala = 0;

/** Laço de desenho (requestAnimationFrame). / Drawing loop (requestAnimationFrame). */
function laco() {
  if (estado.modo === 'vivo' || estado.sujo || estado.gravacao) {
    atualizarQuadro();
    desenharTela();
    if (estado.gravacao) comporImagemCompleta(estado.gravacao.ctx, config.gravarSobreposicao);
    estado.sujo = false;
  }
  if (ultimaEscala !== estado.vista.escala) {
    ultimaEscala = estado.vista.escala;
    $('indicadorZoom').textContent = Math.round(estado.vista.escala * 100) + '%';
    atualizarAmpliacao();
  }
  requestAnimationFrame(laco);
}

function iniciar() {
  const salva = lerArmazenamento(CHAVE_CONFIG, null);
  Object.assign(config, salva || {});
  if (!config.secoes || typeof config.secoes !== 'object') config.secoes = {};
  // PT: na primeira execução em inglês, o CSV usa ponto decimal. EN: on a first run in English, the CSV uses a decimal point.
  if (!salva && I18n.idiomaDoNavegador() === 'en') config.virgula = false;
  estado.perfis = lerArmazenamento(CHAVE_PERFIS, []);
  estado.perfilAtivo = estado.perfis.find((p) => p.id === config.perfilId) || null;

  aplicarConfigNosControles();
  ligarSecoes();
  ligarControles();
  ligarMouse();
  ligarTeclado();

  document.querySelectorAll('.ferramenta').forEach((b) => b.addEventListener('click', () => escolherFerramenta(b.dataset.ferramenta)));
  document.querySelectorAll('.seletor-idioma .idioma').forEach((b) => b.addEventListener('click', () => mudarIdioma(b.dataset.idioma)));
  $('btnTema').addEventListener('click', alternarTema);
  $('btnAjuda').addEventListener('click', () => Ajuda.abrir());
  $('btnAtalhos').addEventListener('click', abrirAtalhos);
  $('btnFecharAtalhos').addEventListener('click', fecharAtalhos);
  $('janelaAtalhos').addEventListener('click', (ev) => { if (ev.target.id === 'janelaAtalhos') fecharAtalhos(); });

  $('btnLigar').addEventListener('click', ligarCamera);
  $('btnDesligar').addEventListener('click', desligarCamera);
  $('btnFoto').addEventListener('click', tirarFoto);
  $('btnAoVivo').addEventListener('click', voltarAoVivo);
  $('btnGravar').addEventListener('click', () => (estado.gravacao ? pararGravacao() : iniciarGravacao()));
  $('arquivoImagem').addEventListener('change', (ev) => {
    abrirArquivoImagem(ev.target.files[0]);
    ev.target.value = '';
  });
  $('selCamera').addEventListener('change', () => {
    config.cameraId = $('selCamera').value;
    salvarConfig();
    if (estado.stream) ligarCamera();
  });
  $('btnRestaurarAjustes').addEventListener('click', () => {
    Object.assign(config, { brilho: 100, contraste: 100, saturacao: 100, cinza: false, inverter: false, espelharH: false, espelharV: false });
    aplicarConfigNosControles();
    salvarConfig();
    marcarSujo();
  });

  $('btnAplicarCal').addEventListener('click', aplicarCalibracao);
  $('btnCancelarCal').addEventListener('click', fecharCaixaCalibracao);
  $('calValor').addEventListener('keydown', (ev) => ev.key === 'Enter' && aplicarCalibracao());
  $('selPerfil').addEventListener('change', () => ativarPerfil($('selPerfil').value));
  $('selPerfilRapido').addEventListener('change', () => ativarPerfil($('selPerfilRapido').value));
  $('btnRenomearPerfil').addEventListener('click', renomearPerfil);
  $('btnApagarPerfil').addEventListener('click', apagarPerfil);
  $('btnSalvarFatorManual').addEventListener('click', salvarFatorManual);
  $('btnExportarPerfis').addEventListener('click', exportarPerfis);
  $('arquivoPerfis').addEventListener('change', (ev) => {
    importarPerfis(ev.target.files[0]);
    ev.target.value = '';
  });

  $('btnDesfazer').addEventListener('click', desfazer);
  $('btnAjustar').addEventListener('click', ajustarVista);
  $('btn100').addEventListener('click', zoomUmParaUm);
  $('btnSalvarImagem').addEventListener('click', () => salvarPNG(true));
  $('btnSalvarFoto').addEventListener('click', () => salvarPNG(false));
  $('btnCSV').addEventListener('click', salvarCSV);
  $('btnLimpar').addEventListener('click', limparMedidas);

  new ResizeObserver(() => {
    if (estado.modo !== 'nada') ajustarVista();
    marcarSujo();
  }).observe(moldura);

  // PT: idioma salvo; na primeira vez, o do navegador. EN: saved language; the first time, the browser's.
  mudarIdioma(config.idioma || I18n.idiomaDoNavegador());
  if (!window.isSecureContext) avisar(t('msg.contextoInseguro'));
  requestAnimationFrame(laco);
}

iniciar();
