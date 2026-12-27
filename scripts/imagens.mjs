// Prepara as imagens do site: tira o fundo azul dos originais de `materiais/`, separa as folhas de
// ingredientes e de ícones e grava tudo em WebP em `public/img/`. Uso: npm run imagens
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const DE = 'materiais',
  PARA = 'public/img';
await mkdir(PARA, { recursive: true });

/** Lê a imagem e transforma o azul do fundo em transparência, limpando o azul que vaza nas bordas. */
async function recortar(nome) {
  const { data, info } = await sharp(`${DE}/${nome}.png`)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const azul = data[3] > 200 && data[2] > 200 && data[0] < 40;
  for (let i = 0; i < data.length; i += 4) {
    if (!azul) {
      if (data[i + 3] < 12) data[i + 3] = 0;
      continue;
    }
    const r = data[i],
      g = data[i + 1],
      b = data[i + 2];
    const k = b - Math.max(r, g);
    if (k <= 22) continue;
    const a = Math.max(0, Math.min(1, (232 - k) / 210));
    if (a < 0.04) {
      data[i] = data[i + 1] = data[i + 2] = data[i + 3] = 0;
      continue;
    }
    data[i] = Math.min(255, r / a);
    data[i + 1] = Math.min(255, g / a);
    data[i + 2] = Math.min(
      Math.max(data[i], data[i + 1]) * 0.9,
      Math.max(0, (b - (1 - a) * 248) / a),
    );
    data[i + 3] = Math.round(a * 255);
  }
  return { data, w, h };
}

/** Retângulo do que sobrou, dentro da janela pedida. */
function limites({ data, w }, x0, y0, x1, y1) {
  let a = x1,
    b = y1,
    c = x0,
    d = y0;
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++)
      if (data[(y * w + x) * 4 + 3] > 90) {
        if (x < a) a = x;
        if (x > c) c = x;
        if (y < b) b = y;
        if (y > d) d = y;
      }
  return { left: a, top: b, width: c - a + 1, height: d - b + 1 };
}
const abrir = ({ data, w, h }) => sharp(data, { raw: { width: w, height: h, channels: 4 } });

/** Discos: cortados rente à borda e levados ao mesmo tamanho, para todas as camadas casarem. */
async function disco(nome, lado = 1000) {
  const im = await recortar(nome);
  await abrir(im)
    .extract(limites(im, 0, 0, im.w, im.h))
    .resize(lado, lado, { fit: 'fill' })
    .webp({ quality: 86, alphaQuality: 92 })
    .toFile(`${PARA}/${nome}.webp`);
}

/** Folhas em grade: cada peça vira um arquivo quadrado, com sombra embutida quando vai sobre a pizza. */
async function folha(nome, colunas, nomes, { lado, prefixo, sombra }) {
  const im = await recortar(nome);
  const p = im.w / colunas;
  await Promise.all(
    nomes.map(async (id, n) => {
      const cx = n % colunas,
        cy = Math.floor(n / colunas);
      const r = limites(
        im,
        Math.round(cx * p),
        Math.round(cy * p),
        Math.round((cx + 1) * p),
        Math.round((cy + 1) * p),
      );
      const util = Math.round(lado * (sombra ? 0.88 : 1));
      const peca = await abrir(im)
        .extract(r)
        .resize(util, util, {
          fit: 'contain',
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        })
        .png()
        .toBuffer();
      const camadas = [];
      const folga = Math.round((lado - util) / 2);
      if (sombra) {
        const alfa = await sharp(peca).extractChannel(3).linear(0.6).toBuffer();
        const mancha = await sharp({
          create: {
            width: util,
            height: util,
            channels: 3,
            background: '#2a0d04',
          },
        })
          .joinChannel(alfa)
          .png()
          .toBuffer();
        const cheia = await sharp({
          create: {
            width: lado,
            height: lado,
            channels: 4,
            background: { r: 42, g: 13, b: 4, alpha: 0 },
          },
        })
          .composite([{ input: mancha, left: folga, top: Math.round(folga * 1.5) }])
          .png()
          .toBuffer();
        camadas.push({
          input: await sharp(cheia)
            .blur(lado / 45)
            .png()
            .toBuffer(),
        });
      }
      camadas.push({ input: peca, left: folga, top: folga });
      await sharp({
        create: {
          width: lado,
          height: lado,
          channels: 4,
          background: { r: 0, g: 0, b: 0, alpha: 0 },
        },
      })
        .composite(camadas)
        .webp({ quality: 88, alphaQuality: 92 })
        .toFile(`${PARA}/${prefixo}${id}.webp`);
    }),
  );
}

/** Pó branco sobre preto: o brilho vira opacidade, e ele pode ir sobre qualquer cor. */
async function poeira(nome, largura) {
  const { data, info } = await sharp(`${DE}/${nome}.png`)
    .resize(largura)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const sai = Buffer.alloc(w * h * 4, 255);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const v = Math.max(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
      const beira = Math.min(1, Math.min(x, y, w - 1 - x, h - 1 - y) / 70); // some antes de chegar à beira do arquivo
      sai[i * 4 + 1] = 251;
      sai[i * 4 + 2] = 243;
      sai[i * 4 + 3] = Math.max(0, Math.min(255, (v - 14) * 1.06)) * beira;
    }
  await sharp(sai, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 80, alphaQuality: 80 })
    .toFile(`${PARA}/${nome}.webp`);
}

const foto = (nome, largura, q = 80) =>
  sharp(`${DE}/${nome}.png`).resize(largura).webp({ quality: q }).toFile(`${PARA}/${nome}.webp`);

const peca = { lado: 300, prefixo: 'peca-', sombra: true };
const icone = { lado: 480, prefixo: 'icone-', sombra: false };
await Promise.all([
  ...[
    'pizza-margherita',
    'pizza-calabresa',
    'pizza-quatro-queijos',
    'pizza-portuguesa',
    'pizza-frango',
    'pizza-parma',
    'massa-tradicional',
    'massa-integral',
    'massa-recheada',
    'molho-tomate',
    'molho-branco',
    'molho-pesto',
    'mucarela',
    'caixa',
  ].map((n) => disco(n)),
  folha(
    'folha-carnes',
    3,
    [
      'calabresa',
      'pepperoni',
      'bacon',
      'presunto',
      'ovo',
      'frango',
      'parma',
      'linguica',
      'camarao',
    ],
    peca,
  ),
  folha(
    'folha-horta',
    3,
    [
      'manjericao',
      'azeitona',
      'cogumelo',
      'cebola',
      'tomate',
      'rucula',
      'pimentao',
      'milho',
      'alho',
    ],
    peca,
  ),
  folha('folha-queijos', 2, ['catupiry', 'gorgonzola', 'parmesao', 'bufala'], peca),
  folha('folha-3d-a', 2, ['moto', 'caixa', 'forno', 'mesa'], icone),
  folha('folha-3d-b', 2, ['fatia', 'chama', 'massa', 'tomate'], icone),
  foto('foto-forno', 1536),
  foto('foto-miolo', 1536),
  foto('foto-casa', 1536, 84),
  foto('foto-mesa', 1024, 84),
  foto('foto-ingredientes', 1536, 84),
  foto('foto-descanso', 1024, 84),
  poeira('farinha', 1200),
]);
console.log('imagens prontas em', PARA);

/* ---------- Texturas da fatia 3D da abertura (src/lib/fatias3d.ts) ---------- */

/** Peças da foto da calabresa, medidas sobre 1000 px: x, y, raio. Dão altura de verdade à fatia. */
const RODELAS = [
  [315, 213, 52],
  [295, 315, 57],
  [475, 235, 60],
  [572, 165, 60],
  [755, 272, 62],
  [607, 312, 50],
  [460, 383, 58],
  [653, 422, 63],
  [828, 480, 62],
  [186, 458, 64],
  [402, 497, 65],
  [600, 550, 67],
  [210, 598, 64],
  [447, 625, 58],
  [295, 700, 68],
  [402, 785, 54],
  [765, 668, 60],
  [815, 615, 45],
  [642, 708, 57],
  [570, 815, 62],
  [640, 640, 45],
  [560, 712, 35],
];
const AZEITONAS = [
  [466, 129, 22],
  [671, 230, 30],
  [202, 291, 29],
  [410, 317, 32],
  [549, 407, 29],
  [807, 374, 31],
  [315, 452, 34],
  [471, 560, 31],
  [701, 578, 31],
  [347, 613, 32],
  [512, 672, 28],
  [473, 752, 31],
  [308, 792, 29],
  [721, 769, 32],
];

async function fatia3d() {
  const N = 1200;
  const im = await recortar('pizza-calabresa');
  const base = await abrir(im)
    .extract(limites(im, 0, 0, im.w, im.h))
    .resize(N, N, { fit: 'fill' })
    .png()
    .toBuffer();
  await sharp(base)
    .flatten({ background: '#a5682c' })
    .webp({ quality: 88 })
    .toFile(`${PARA}/fatia-topo.webp`);

  const cor = await sharp(base).flatten({ background: '#a5682c' }).raw().toBuffer();
  const cinza = await sharp(base).flatten({ background: '#a5682c' }).greyscale().raw().toBuffer();
  const larga = await sharp(cinza, {
    raw: { width: N, height: N, channels: 1 },
  })
    .blur(9)
    .toColourspace('b-w')
    .raw()
    .toBuffer();
  const roxo = Buffer.alloc(N * N);
  for (let i = 0; i < N * N; i++)
    roxo[i] = Math.max(0, Math.min(255, (cor[i * 3 + 2] - cor[i * 3 + 1] - 14) * 9)); // cebola
  const cebola = await sharp(roxo, {
    raw: { width: N, height: N, channels: 1 },
  })
    .median(5)
    .blur(2.5)
    .toColourspace('b-w')
    .raw()
    .toBuffer();

  const alt = new Float32Array(N * N);
  const e = N / 1000;
  const macio = (v) => {
    const t = Math.max(0, Math.min(1, v));
    return t * t * (3 - 2 * t);
  };
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const i = y * N + x,
        X = x / e,
        Y = y / e;
      let h = 0;
      for (const [a, b, r] of RODELAS) {
        const d = Math.hypot(X - a, Y - b) / r;
        if (d < 1.12)
          h = Math.max(h, macio((1.1 - d) / 0.2) * (0.42 + 0.16 * macio((d - 0.45) / 0.5)));
      } // rodela levemente em concha
      for (const [a, b, r] of AZEITONAS) {
        const d = Math.hypot(X - a, Y - b) / r;
        if (d < 1.08) h = Math.max(h, 0.3 + 0.7 * Math.sqrt(Math.max(0, 1 - (d / 1.08) ** 2)));
      }
      h = Math.max(h, (cebola[i] / 255) * 0.34 + h * 0.75);
      alt[i] = h + ((cinza[i] - larga[i]) / 255) * 0.13; // o grão da foto vira o relevo miúdo
    }
  const cru = Buffer.alloc(N * N);
  for (let i = 0; i < N * N; i++) cru[i] = Math.max(0, Math.min(255, alt[i] * 230 + 12));
  await sharp(cru, { raw: { width: N, height: N, channels: 1 } })
    .blur(2)
    .resize(400, 400)
    .webp({ quality: 90 })
    .toFile(`${PARA}/fatia-altura.webp`);

  const nor = Buffer.alloc(N * N * 3);
  const H = (x, y) => alt[Math.max(0, Math.min(N - 1, y)) * N + Math.max(0, Math.min(N - 1, x))];
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const nx = (H(x - 1, y) - H(x + 1, y)) * 9,
        ny = (H(x, y + 1) - H(x, y - 1)) * 9,
        m = Math.hypot(nx, ny, 1);
      const i = (y * N + x) * 3;
      nor[i] = ((nx / m) * 0.5 + 0.5) * 255;
      nor[i + 1] = ((ny / m) * 0.5 + 0.5) * 255;
      nor[i + 2] = ((1 / m) * 0.5 + 0.5) * 255;
    }
  await sharp(nor, { raw: { width: N, height: N, channels: 3 } })
    .resize(900, 900)
    .webp({ quality: 88 })
    .toFile(`${PARA}/fatia-normal.webp`);

  /* o corte: fundo tostado, miolo aerado e, por cima, molho e queijo escorrido; perto da borda é só miolo */
  const L = 1024,
    A = 192;
  const foto = await sharp(`${DE}/foto-miolo.png`).metadata();
  const miolo = await sharp(`${DE}/foto-miolo.png`)
    .extract({
      left: Math.round(foto.width * 0.5),
      top: Math.round(foto.height * 0.24),
      width: Math.round(foto.width * 0.48),
      height: Math.round(foto.height * 0.5),
    })
    .resize(L / 4, A, { fit: 'fill' })
    .modulate({ brightness: 1.12, saturation: 0.95 })
    .linear(1.35, -34)
    .png()
    .toBuffer();
  const espelho = await sharp(miolo).flop().png().toBuffer();
  let s = 7;
  const sorte = () => (s = (s * 16807) % 2147483647) / 2147483647;
  /** Faixa com gotas arredondadas que descem dela, em larguras e alturas desiguais. */
  const escorre = (y, amp, fim) => {
    let d = `M0 0 L0 ${y}`;
    for (let x = 0; x < fim;) {
      const vao = 10 + sorte() * 34,
        larg = 12 + sorte() * 22,
        desce = amp * (0.15 + sorte() ** 2 * 0.85);
      d += ` Q${x + vao / 2} ${y - 5} ${x + vao} ${y} C${x + vao + 3} ${y + desce * 1.25} ${x + vao + larg - 3} ${y + desce * 1.25} ${x + vao + larg} ${y}`;
      x += vao + larg;
    }
    return `${d} L${fim + 40} 0 Z`;
  };
  const fim = L * 0.78;
  const furos = Array.from({ length: 95 }, () => {
    const x = L * (0.79 + sorte() * 0.19),
      y = A * (0.08 + sorte() * 0.84),
      r = 2 + sorte() ** 2.6 * 15;
    return `<ellipse cx="${x}" cy="${y}" rx="${r * 0.8}" ry="${r}" fill="#c08c4e" opacity=".75"/><ellipse cx="${x + r * 0.15}" cy="${y + r * 0.25}" rx="${r * 0.6}" ry="${r * 0.68}" fill="#d9ab6c"/>`;
  }).join('');
  const svg =
    Buffer.from(`<svg width="${L}" height="${A}" xmlns="http://www.w3.org/2000/svg"><defs><filter id="b"><feGaussianBlur stdDeviation="1.6"/></filter><filter id="c"><feGaussianBlur stdDeviation="9"/></filter>
    <linearGradient id="q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8e3ab"/><stop offset="1" stop-color="#e9b85f"/></linearGradient></defs>
    <rect width="${L}" height="${A}" fill="#f4d6a2" opacity=".14"/>
    <rect x="${L * 0.79}" width="${L * 0.25}" height="${A}" fill="#f0d3a0" opacity=".93" filter="url(#c)"/><g filter="url(#b)">${furos}</g>
    <rect y="${A * 0.88}" width="${L}" height="${A * 0.3}" fill="#7a3f14" filter="url(#c)"/>
    <rect y="${A * 0.96}" width="${L}" height="${A * 0.1}" fill="#4a210a" filter="url(#b)"/>
    <rect x="${L * 0.985}" width="${L * 0.1}" height="${A}" fill="#8a4a18" filter="url(#c)"/>
    <rect x="${fim + 20}" y="-10" width="${L}" height="16" fill="#9a5a20" filter="url(#b)"/>
    <path d="${escorre(A * 0.36, 26, fim)}" fill="#a3200e" filter="url(#b)"/>
    <path d="${escorre(A * 0.24, 70, fim * 0.97)}" fill="url(#q)" filter="url(#b)"/></svg>`);
  await sharp({
    create: { width: L, height: A, channels: 3, background: '#e8c48a' },
  })
    .composite(
      [0, 1, 2, 3]
        .map((n) => ({
          input: n % 2 ? espelho : miolo,
          left: (n * L) / 4,
          top: 0,
        }))
        .concat({ input: svg, left: 0, top: 0 }),
    )
    .webp({ quality: 86 })
    .toFile(`${PARA}/fatia-corte.webp`);

  /* a base: massa assada no piso do forno, com manchas de tostado */
  const manchas = Array.from({ length: 150 }, () => {
    const g = sorte() * 6.283,
      r = Math.sqrt(sorte()) * 250,
      t = 3 + sorte() ** 3 * 17;
    return `<ellipse cx="${256 + Math.cos(g) * r}" cy="${256 + Math.sin(g) * r}" rx="${t}" ry="${t * (0.6 + sorte() * 0.5)}" fill="#3a1807" opacity="${0.35 + sorte() * 0.5}"/>`;
  }).join('');
  await sharp(`${PARA}/massa-tradicional.webp`)
    .extract({ left: 230, top: 230, width: 540, height: 540 })
    .flatten({ background: '#d49a52' })
    .resize(512, 512)
    .modulate({ brightness: 0.86, saturation: 1.15 })
    .composite([
      {
        input: Buffer.from(
          `<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg"><filter id="b"><feGaussianBlur stdDeviation="2.4"/></filter><rect width="512" height="512" fill="#b06a24" opacity=".28"/><g filter="url(#b)">${manchas}</g></svg>`,
        ),
      },
    ])
    .webp({ quality: 82 })
    .toFile(`${PARA}/fatia-base.webp`);
}
await fatia3d();
console.log('texturas da fatia 3D prontas');
