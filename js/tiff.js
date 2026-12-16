/*
 * Microscópio USB Web — leitor de imagens TIFF / TIFF image reader.
 * Copyright (C) 2026 — GNU GPL v3 (ver/see LICENSE).
 *
 * PT: Chrome e Firefox não exibem TIFF, formato comum em programas de microscopia.
 *     Este módulo lê a primeira imagem do arquivo e devolve os pixels em RGBA
 *     (vermelho, verde, azul e transparência, 8 bits cada). Escrito a partir da
 *     especificação TIFF 6.0 (Adobe, 1992).
 * EN: Chrome and Firefox do not display TIFF, a common format in microscopy software.
 *     This module reads the first image in the file and returns RGBA pixels
 *     (red, green, blue and alpha, 8 bits each). Written from the TIFF 6.0
 *     specification (Adobe, 1992).
 *
 * Suporta / Supports: ordem de bytes / byte order II e/and MM; faixas/strips e
 * blocos/tiles; compressão/compression none, LZW, PackBits, Deflate; preditor
 * horizontal / horizontal predictor; cinza/gray, RGB, paleta/palette, CMYK;
 * 1–32 bits por amostra / per sample; PlanarConfiguration 1 e/and 2.
 * Não suporta / Not supported: BigTIFF, JPEG, CCITT (fax), YCbCr.
 *
 * PT: Erros saem com um código (erro.codigo) traduzido em js/i18n.js ("tiff.<código>").
 * EN: Errors carry a code (erro.codigo) translated in js/i18n.js ("tiff.<code>").
 */
'use strict';

const LeitorTIFF = (() => {
  /** Lança erro com código traduzível. / Throws an error with a translatable code. */
  function falha(codigo, params) {
    const erro = new Error(codigo);
    erro.codigo = codigo;
    erro.params = params;
    throw erro;
  }

  /** Bytes de cada tipo de campo TIFF. / Bytes per TIFF field type. */
  const TAMANHO_TIPO = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8 };

  const NOMES_COMPRESSAO = {
    2: 'CCITT (fax)', 3: 'CCITT T.4 (fax)', 4: 'CCITT T.6 (fax)', 6: 'JPEG antigo', 7: 'JPEG',
    34712: 'JPEG 2000', 34887: 'LERC', 50000: 'Zstandard', 50001: 'WebP',
  };

  /** Os primeiros bytes são de um TIFF? / Do the first bytes belong to a TIFF? */
  function ehTIFF(bytes) {
    if (bytes.length < 4) return false;
    const ii = bytes[0] === 0x49 && bytes[1] === 0x49 && bytes[2] === 42 && bytes[3] === 0;
    const mm = bytes[0] === 0x4d && bytes[1] === 0x4d && bytes[2] === 0 && bytes[3] === 42;
    return ii || mm;
  }

  /** Valores de uma entrada do diretório de imagem (IFD). / Values of an image file directory (IFD) entry. */
  function lerValores(dv, le, tipo, quantidade, posicaoEntrada) {
    const tam = TAMANHO_TIPO[tipo];
    if (!tam) return [];
    const total = tam * quantidade;
    const pos = total <= 4 ? posicaoEntrada + 8 : dv.getUint32(posicaoEntrada + 8, le);
    const valores = new Array(quantidade);
    for (let i = 0; i < quantidade; i++) {
      const p = pos + i * tam;
      switch (tipo) {
        case 1: case 2: case 7: valores[i] = dv.getUint8(p); break;
        case 6: valores[i] = dv.getInt8(p); break;
        case 3: valores[i] = dv.getUint16(p, le); break;
        case 8: valores[i] = dv.getInt16(p, le); break;
        case 4: valores[i] = dv.getUint32(p, le); break;
        case 9: valores[i] = dv.getInt32(p, le); break;
        case 5: valores[i] = dv.getUint32(p, le) / (dv.getUint32(p + 4, le) || 1); break;
        case 10: valores[i] = dv.getInt32(p, le) / (dv.getInt32(p + 4, le) || 1); break;
        case 11: valores[i] = dv.getFloat32(p, le); break;
        case 12: valores[i] = dv.getFloat64(p, le); break;
      }
    }
    return valores;
  }

  /** Primeiro IFD como mapa etiqueta → valores. / First IFD as a tag → values map. */
  function lerIFD(dv, le) {
    const inicio = dv.getUint32(4, le);
    const n = dv.getUint16(inicio, le);
    const etiquetas = new Map();
    for (let i = 0; i < n; i++) {
      const e = inicio + 2 + i * 12;
      const etiqueta = dv.getUint16(e, le);
      const tipo = dv.getUint16(e + 2, le);
      const quantidade = dv.getUint32(e + 4, le);
      etiquetas.set(etiqueta, lerValores(dv, le, tipo, quantidade, e));
    }
    return etiquetas;
  }

  /* ---------------- Descompressão / Decompression ---------------- */

  /** PackBits: literais e repetições indicadas por um byte de controle. / Literals and runs given by a control byte. */
  function descompactarPackBits(entrada, esperado) {
    const saida = new Uint8Array(esperado);
    let i = 0, o = 0;
    while (i < entrada.length && o < esperado) {
      const n = (entrada[i++] << 24) >> 24; // byte com sinal / signed byte
      if (n >= 0) {
        for (let k = 0; k <= n && o < esperado; k++) saida[o++] = entrada[i++];
      } else if (n !== -128) {
        const v = entrada[i++];
        for (let k = 0; k < 1 - n && o < esperado; k++) saida[o++] = v;
      }
    }
    return saida;
  }

  /**
   * LZW (Lempel-Ziv-Welch) na variante do TIFF: códigos de 9 a 12 bits lidos a
   * partir do bit mais significativo; 256 limpa o dicionário, 257 encerra; o
   * tamanho do código aumenta uma entrada antes do limite ("early change").
   * EN: LZW (Lempel-Ziv-Welch), TIFF variant: 9- to 12-bit codes read MSB first;
   * 256 clears the dictionary, 257 ends; the code width grows one entry before
   * the limit ("early change").
   */
  function descompactarLZW(entrada, esperado) {
    let saida = new Uint8Array(Math.max(esperado, 1024));
    let o = 0;
    const prefixo = new Int32Array(4096);
    const sufixo = new Uint8Array(4096);
    const comprimento = new Int32Array(4096);
    for (let i = 0; i < 256; i++) { prefixo[i] = -1; sufixo[i] = i; comprimento[i] = 1; }

    let bits = 9, proximo = 258, anterior = -1, posBit = 0;
    const totalBits = entrada.length * 8;

    const lerCodigo = () => {
      if (posBit + bits > totalBits) return 257;
      let v = 0;
      for (let k = 0; k < bits; k++) {
        const b = posBit + k;
        v = (v << 1) | ((entrada[b >> 3] >> (7 - (b & 7))) & 1);
      }
      posBit += bits;
      return v;
    };
    const garantir = (n) => {
      if (o + n <= saida.length) return;
      const maior = new Uint8Array(Math.max(saida.length * 2, o + n));
      maior.set(saida);
      saida = maior;
    };
    const escrever = (codigo) => {
      const n = comprimento[codigo];
      garantir(n);
      let c = codigo;
      for (let k = n - 1; k >= 0; k--) { saida[o + k] = sufixo[c]; c = prefixo[c]; }
      o += n;
    };
    const primeiro = (codigo) => {
      let c = codigo;
      while (prefixo[c] !== -1) c = prefixo[c];
      return sufixo[c];
    };
    const adicionar = (pref, suf) => {
      if (proximo >= 4096) return;
      prefixo[proximo] = pref;
      sufixo[proximo] = suf;
      comprimento[proximo] = comprimento[pref] + 1;
      proximo++;
      if (proximo === 511) bits = 10;
      else if (proximo === 1023) bits = 11;
      else if (proximo === 2047) bits = 12;
    };

    for (;;) {
      const codigo = lerCodigo();
      if (codigo === 257) break;
      if (codigo === 256) { bits = 9; proximo = 258; anterior = -1; continue; }
      if (anterior === -1) {
        if (codigo > 255) break; // dado corrompido / corrupt data
        escrever(codigo);
        anterior = codigo;
        continue;
      }
      if (codigo < proximo) {
        escrever(codigo);
        adicionar(anterior, primeiro(codigo));
      } else if (codigo === proximo) {
        const p = primeiro(anterior);
        adicionar(anterior, p);
        escrever(codigo);
      } else break; // código inválido / invalid code
      anterior = codigo;
      if (o >= esperado) break;
    }
    return saida.subarray(0, Math.min(o, Math.max(esperado, o)));
  }

  /** Deflate (zlib) pelo descompressor do navegador. / Deflate (zlib) via the browser's decompressor. */
  async function descompactarDeflate(entrada) {
    const fluxo = new Blob([entrada]).stream().pipeThrough(new DecompressionStream('deflate'));
    return new Uint8Array(await new Response(fluxo).arrayBuffer());
  }

  /** Desfaz o preditor horizontal (cada amostra é a diferença da anterior). / Undoes the horizontal predictor (each sample is the difference from the previous one). */
  function desfazerPreditor(buf, largura, linhas, amostras, bps, le) {
    const porLinha = largura * amostras;
    if (bps === 8) {
      for (let y = 0; y < linhas; y++) {
        const base = y * porLinha;
        for (let i = amostras; i < porLinha; i++) buf[base + i] = (buf[base + i] + buf[base + i - amostras]) & 0xff;
      }
    } else if (bps === 16 || bps === 32) {
      const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
      const tam = bps / 8;
      const ler = bps === 16 ? (p) => dv.getUint16(p, le) : (p) => dv.getUint32(p, le);
      const gravar = bps === 16 ? (p, v) => dv.setUint16(p, v & 0xffff, le) : (p, v) => dv.setUint32(p, v >>> 0, le);
      for (let y = 0; y < linhas; y++) {
        const base = y * porLinha * tam;
        for (let i = amostras; i < porLinha; i++) {
          const p = base + i * tam;
          if (p + tam > buf.byteLength) return;
          gravar(p, ler(p) + ler(p - amostras * tam));
        }
      }
    } else {
      falha('preditorBits', { bps });
    }
  }

  /* ---------------- Decodificação principal / Main decoding ---------------- */

  async function decodificar(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    if (bytes[0] === 0x49 && bytes[2] === 43 || bytes[0] === 0x4d && bytes[3] === 43) {
      falha('bigtiff');
    }
    if (!ehTIFF(bytes)) falha('invalido');
    const le = bytes[0] === 0x49;
    const dv = new DataView(arrayBuffer);
    const t = lerIFD(dv, le);
    const um = (etiqueta, padrao) => (t.has(etiqueta) ? t.get(etiqueta)[0] : padrao);

    const largura = um(256);
    const altura = um(257);
    if (!largura || !altura) falha('dimensoes');
    const amostras = um(277, 1);
    const bps = um(258, 1);
    const bpsLista = t.get(258) || [bps];
    if (bpsLista.some((b) => b !== bps)) falha('bitsDiferentes');
    const compressao = um(259, 1);
    const fotometrica = um(262, amostras >= 3 ? 2 : 1);
    const planar = um(284, 1);
    const preditor = um(317, 1);
    const formato = um(339, 1); // 1 = uint, 2 = int, 3 = float
    const extras = t.get(338) || [];

    if (![1, 5, 8, 32946, 32773].includes(compressao)) {
      falha('compressao', { nome: NOMES_COMPRESSAO[compressao] || String(compressao) });
    }
    if (preditor === 3) falha('preditorFloat');
    if (fotometrica === 6) falha('ycbcr');
    if (![0, 1, 2, 3, 5].includes(fotometrica)) falha('cor', { v: fotometrica });

    // Geometria dos pedaços (faixas ou blocos). / Chunk geometry (strips or tiles).
    const emBlocos = t.has(322);
    const pedW = emBlocos ? um(322) : largura;
    const pedH = emBlocos ? um(323) : Math.min(um(278, altura), altura);
    const offsets = t.get(emBlocos ? 324 : 273);
    const contagens = t.get(emBlocos ? 325 : 279);
    if (!offsets) falha('semDados');
    const blocosX = Math.ceil(largura / pedW);
    const blocosY = Math.ceil(altura / pedH);
    const pedacosPorPlano = blocosX * blocosY;

    const planos = planar === 2 ? amostras : 1;
    const amostrasPlano = planar === 2 ? 1 : amostras;
    const bytesLinhaPed = Math.ceil((pedW * amostrasPlano * bps) / 8);
    const bytesLinhaImg = Math.ceil((largura * amostrasPlano * bps) / 8);
    const bytesPorLinhaAmostra = (bps * amostrasPlano) / 8; // só com bps múltiplo de 8 / only when bps is a multiple of 8

    const dadosPlano = [];
    for (let p = 0; p < planos; p++) dadosPlano.push(new Uint8Array(bytesLinhaImg * altura));

    for (let i = 0; i < offsets.length && i < pedacosPorPlano * planos; i++) {
      const plano = Math.floor(i / pedacosPorPlano);
      const indice = i % pedacosPorPlano;
      const bx = indice % blocosX;
      const by = Math.floor(indice / blocosX);
      const linhasPed = emBlocos ? pedH : Math.min(pedH, altura - by * pedH);
      const esperado = bytesLinhaPed * linhasPed;
      const inicio = offsets[i];
      const fim = contagens ? inicio + contagens[i] : bytes.length;
      const bruto = bytes.subarray(inicio, Math.min(fim, bytes.length));

      let ped;
      switch (compressao) {
        case 1: ped = bruto; break;
        case 5: ped = descompactarLZW(bruto, esperado); break;
        case 32773: ped = descompactarPackBits(bruto, esperado); break;
        default: ped = await descompactarDeflate(bruto);
      }
      if (preditor === 2) {
        if (ped === bruto) ped = bruto.slice();
        desfazerPreditor(ped, pedW, linhasPed, amostrasPlano, bps, le);
      }

      // Copia as linhas do pedaço para a imagem completa. / Copies the chunk rows into the full image.
      const destino = dadosPlano[plano];
      const y0 = by * pedH;
      const linhasUteis = Math.min(linhasPed, altura - y0);
      if (bps % 8 === 0) {
        const x0Bytes = bx * pedW * bytesPorLinhaAmostra;
        const larguraUtilBytes = Math.min(pedW, largura - bx * pedW) * bytesPorLinhaAmostra;
        for (let y = 0; y < linhasUteis; y++) {
          const origem = ped.subarray(y * bytesLinhaPed, y * bytesLinhaPed + larguraUtilBytes);
          destino.set(origem, (y0 + y) * bytesLinhaImg + x0Bytes);
        }
      } else {
        // < 8 bits: só faixas, já com a largura da imagem. / < 8 bits: strips only, already image-wide.
        if (emBlocos) falha('blocosBits');
        destino.set(ped.subarray(0, Math.min(ped.length, linhasUteis * bytesLinhaImg)), y0 * bytesLinhaImg);
      }
    }

    return montarRGBA({ largura, altura, amostras, amostrasPlano, planos, bps, formato, fotometrica, extras, le, dadosPlano, bytesLinhaImg, mapaCores: t.get(320) });
  }

  /** Amostras decodificadas → RGBA de 8 bits. / Decoded samples → 8-bit RGBA. */
  function montarRGBA(d) {
    const { largura, altura, amostras, amostrasPlano, planos, bps, formato, fotometrica, extras, le, dadosPlano, bytesLinhaImg } = d;
    const total = largura * altura;
    const dvs = dadosPlano.map((b) => new DataView(b.buffer, b.byteOffset, b.byteLength));

    // Amostra s do pixel (x, y). / Sample s of pixel (x, y).
    const ler = (x, y, s) => {
      const plano = planos > 1 ? s : 0;
      const sp = planos > 1 ? 0 : s;
      const buf = dadosPlano[plano];
      const base = y * bytesLinhaImg;
      const idx = x * amostrasPlano + sp;
      switch (bps) {
        case 8: return formato === 2 ? (buf[base + idx] << 24) >> 24 : buf[base + idx];
        case 16: return formato === 2 ? dvs[plano].getInt16(base + idx * 2, le) : dvs[plano].getUint16(base + idx * 2, le);
        case 32:
          if (formato === 3) return dvs[plano].getFloat32(base + idx * 4, le);
          return formato === 2 ? dvs[plano].getInt32(base + idx * 4, le) : dvs[plano].getUint32(base + idx * 4, le);
        case 64: return dvs[plano].getFloat64(base + idx * 8, le);
        default: {
          const bit = idx * bps;
          let v = 0;
          for (let k = 0; k < bps; k++) {
            const b = bit + k;
            v = (v << 1) | ((buf[base + (b >> 3)] >> (7 - (b & 7))) & 1);
          }
          return v;
        }
      }
    };

    const coresCanais = fotometrica === 2 ? 3 : fotometrica === 5 ? 4 : 1;
    if (amostras < coresCanais) falha('amostras');
    const temAlfa = amostras > coresCanais && (extras[0] === 1 || extras[0] === 2);
    const rgba = new Uint8ClampedArray(total * 4);

    // Paleta: o pixel é um índice numa tabela de 16 bits por canal. / Palette: the pixel indexes a 16-bit-per-channel table.
    if (fotometrica === 3) {
      const mapa = d.mapaCores;
      if (!mapa) falha('paleta');
      const n = 1 << bps;
      for (let y = 0, o = 0; y < altura; y++) {
        for (let x = 0; x < largura; x++, o += 4) {
          const v = ler(x, y, 0);
          rgba[o] = mapa[v] >> 8;
          rgba[o + 1] = mapa[n + v] >> 8;
          rgba[o + 2] = mapa[2 * n + v] >> 8;
          rgba[o + 3] = 255;
        }
      }
      return { largura, altura, rgba };
    }

    // Escala 0–255: até 8 bits, proporcional; acima, mínimo → 0 e máximo → 255.
    // Scale 0–255: up to 8 bits, proportional; above, minimum → 0 and maximum → 255.
    let minimo = 0, escala = 255 / ((1 << Math.min(bps, 8)) - 1);
    if (bps > 8 || formato === 3 || formato === 2) {
      let mn = Infinity, mx = -Infinity;
      for (let y = 0; y < altura; y++) {
        for (let x = 0; x < largura; x++) {
          for (let s = 0; s < coresCanais; s++) {
            const v = ler(x, y, s);
            if (Number.isFinite(v)) { if (v < mn) mn = v; if (v > mx) mx = v; }
          }
        }
      }
      minimo = mn;
      escala = mx > mn ? 255 / (mx - mn) : 1;
    }
    const norm = (v) => (v - minimo) * escala;
    const alfaMax = bps >= 16 ? 65535 : (1 << bps) - 1;

    for (let y = 0, o = 0; y < altura; y++) {
      for (let x = 0; x < largura; x++, o += 4) {
        if (fotometrica === 2) {
          rgba[o] = norm(ler(x, y, 0));
          rgba[o + 1] = norm(ler(x, y, 1));
          rgba[o + 2] = norm(ler(x, y, 2));
        } else if (fotometrica === 5) {
          const c = norm(ler(x, y, 0)) / 255, m = norm(ler(x, y, 1)) / 255;
          const a = norm(ler(x, y, 2)) / 255, k = norm(ler(x, y, 3)) / 255;
          rgba[o] = 255 * (1 - c) * (1 - k);
          rgba[o + 1] = 255 * (1 - m) * (1 - k);
          rgba[o + 2] = 255 * (1 - a) * (1 - k);
        } else {
          let g = norm(ler(x, y, 0));
          if (fotometrica === 0) g = 255 - g; // branco é zero / white is zero
          rgba[o] = rgba[o + 1] = rgba[o + 2] = g;
        }
        rgba[o + 3] = temAlfa && formato !== 3 ? (ler(x, y, coresCanais) * 255) / alfaMax : 255;
      }
    }
    return { largura, altura, rgba };
  }

  return { ehTIFF, decodificar };
})();
