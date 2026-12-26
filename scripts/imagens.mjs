// Prepara as imagens do site: tira o fundo azul dos originais de `materiais/`, separa as folhas de
// ingredientes e de ícones e grava tudo em WebP em `public/img/`. Uso: npm run imagens
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const DE = 'materiais', PARA = 'public/img';
await mkdir(PARA, { recursive: true });

/** Lê a imagem e transforma o azul do fundo em transparência, limpando o azul que vaza nas bordas. */
async function recortar(nome) {
  const { data, info } = await sharp(`${DE}/${nome}.png`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const azul = data[3] > 200 && data[2] > 200 && data[0] < 40;
  for (let i = 0; i < data.length; i += 4) {
    if (!azul) { if (data[i + 3] < 12) data[i + 3] = 0; continue; }
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const k = b - Math.max(r, g);
    if (k <= 22) continue;
    const a = Math.max(0, Math.min(1, (232 - k) / 210));
    if (a < 0.04) { data[i] = data[i + 1] = data[i + 2] = data[i + 3] = 0; continue; }
    data[i] = Math.min(255, r / a);
    data[i + 1] = Math.min(255, g / a);
    data[i + 2] = Math.min(Math.max(data[i], data[i + 1]) * 0.9, Math.max(0, (b - (1 - a) * 248) / a));
    data[i + 3] = Math.round(a * 255);
  }
  return { data, w, h };
}

/** Retângulo do que sobrou, dentro da janela pedida. */
function limites({ data, w }, x0, y0, x1, y1) {
  let a = x1, b = y1, c = x0, d = y0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (data[(y * w + x) * 4 + 3] > 90) {
    if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y;
  }
  return { left: a, top: b, width: c - a + 1, height: d - b + 1 };
}
const abrir = ({ data, w, h }) => sharp(data, { raw: { width: w, height: h, channels: 4 } });

/** Discos: cortados rente à borda e levados ao mesmo tamanho, para todas as camadas casarem. */
async function disco(nome, lado = 1000) {
  const im = await recortar(nome);
  await abrir(im).extract(limites(im, 0, 0, im.w, im.h)).resize(lado, lado, { fit: 'fill' }).webp({ quality: 86, alphaQuality: 92 }).toFile(`${PARA}/${nome}.webp`);
}

/** Folhas em grade: cada peça vira um arquivo quadrado, com sombra embutida quando vai sobre a pizza. */
async function folha(nome, colunas, nomes, { lado, prefixo, sombra }) {
  const im = await recortar(nome);
  const p = im.w / colunas;
  await Promise.all(nomes.map(async (id, n) => {
    const cx = n % colunas, cy = Math.floor(n / colunas);
    const r = limites(im, Math.round(cx * p), Math.round(cy * p), Math.round((cx + 1) * p), Math.round((cy + 1) * p));
    const util = Math.round(lado * (sombra ? 0.88 : 1));
    const peca = await abrir(im).extract(r).resize(util, util, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
    const camadas = [];
    const folga = Math.round((lado - util) / 2);
    if (sombra) {
      const alfa = await sharp(peca).extractChannel(3).linear(0.6).toBuffer();
      const mancha = await sharp({ create: { width: util, height: util, channels: 3, background: '#2a0d04' } }).joinChannel(alfa).png().toBuffer();
      const cheia = await sharp({ create: { width: lado, height: lado, channels: 4, background: { r: 42, g: 13, b: 4, alpha: 0 } } })
        .composite([{ input: mancha, left: folga, top: Math.round(folga * 1.5) }]).png().toBuffer();
      camadas.push({ input: await sharp(cheia).blur(lado / 45).png().toBuffer() });
    }
    camadas.push({ input: peca, left: folga, top: folga });
    await sharp({ create: { width: lado, height: lado, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite(camadas).webp({ quality: 88, alphaQuality: 92 }).toFile(`${PARA}/${prefixo}${id}.webp`);
  }));
}

/** Pó branco sobre preto: o brilho vira opacidade, e ele pode ir sobre qualquer cor. */
async function poeira(nome, largura) {
  const { data, info } = await sharp(`${DE}/${nome}.png`).resize(largura).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const sai = Buffer.alloc(w * h * 4, 255);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    const v = Math.max(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
    const beira = Math.min(1, Math.min(x, y, w - 1 - x, h - 1 - y) / 70); // some antes de chegar à beira do arquivo
    sai[i * 4 + 1] = 251; sai[i * 4 + 2] = 243;
    sai[i * 4 + 3] = Math.max(0, Math.min(255, (v - 14) * 1.06)) * beira;
  }
  await sharp(sai, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 80, alphaQuality: 80 }).toFile(`${PARA}/${nome}.webp`);
}

const foto = (nome, largura, q = 80) => sharp(`${DE}/${nome}.png`).resize(largura).webp({ quality: q }).toFile(`${PARA}/${nome}.webp`);

const peca = { lado: 300, prefixo: 'peca-', sombra: true };
const icone = { lado: 480, prefixo: 'icone-', sombra: false };
await Promise.all([
  ...['pizza-margherita', 'pizza-calabresa', 'pizza-quatro-queijos', 'pizza-portuguesa', 'pizza-frango', 'pizza-parma', 'massa-tradicional', 'massa-integral', 'massa-recheada', 'molho-tomate', 'molho-branco', 'molho-pesto', 'mucarela', 'caixa'].map((n) => disco(n)),
  folha('folha-carnes', 3, ['calabresa', 'pepperoni', 'bacon', 'presunto', 'ovo', 'frango', 'parma', 'linguica', 'camarao'], peca),
  folha('folha-horta', 3, ['manjericao', 'azeitona', 'cogumelo', 'cebola', 'tomate', 'rucula', 'pimentao', 'milho', 'alho'], peca),
  folha('folha-queijos', 2, ['catupiry', 'gorgonzola', 'parmesao', 'bufala'], peca),
  folha('folha-3d-a', 2, ['moto', 'caixa', 'forno', 'mesa'], icone),
  folha('folha-3d-b', 2, ['fatia', 'chama', 'massa', 'tomate'], icone),
  foto('foto-forno', 1536), foto('foto-miolo', 1536), foto('foto-salao', 1536), foto('foto-fatia', 1024),
  poeira('farinha', 1200),
]);
console.log('imagens prontas em', PARA);
