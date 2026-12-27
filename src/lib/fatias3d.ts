/**
 * As fatias da abertura, em 3D. Cada uma é uma malha com espessura, borda alta, relevo dos ingredientes,
 * miolo no corte e queijo pendurado, e dobra na placa de vídeo: em calha, com a ponta caindo e com torção.
 * Quem decide onde cada fatia está é components/secoes/Abertura.tsx; aqui só se sabe como ela é.
 *
 * Eixos da fatia, em diâmetros da pizza: x vai da ponta (0) à borda (0,5), y atravessa, z sobe da base.
 */
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  Euler,
  Group,
  HemisphereLight,
  LatheGeometry,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshStandardMaterial,
  NoColorSpace,
  PerspectiveCamera,
  Quaternion,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  Texture,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Material,
} from 'three';

export const N = 8;
/** Da ponta ao ponto em que a fatia gira, em diâmetros. */
export const MEIO = 0.3;
const ABRE = Math.PI / N; // meia abertura da fatia
const BORDA = 0.39;

export interface Pose {
  x: number;
  y: number;
  z: number; // em pixels, a partir do meio da tela, com y para baixo
  esc: number; // diâmetro da pizza, em pixels
  giro: number; // no plano da tela, em graus, sentido horário
  deita: number;
  vira: number;
  rola: number; // para trás, para o lado e em torno do próprio eixo, em graus
  dobra: number;
  queda: number;
  torce: number; // curvaturas e torção
  solta: number; // 0 encaixada na pizza, 1 no ar, com o queijo escorrendo
  some: number; // opacidade
}
export interface Fatias {
  medir(L: number, A: number): void;
  pose(i: number, p: Pose): void;
  pintar(): void;
  fechar(): void;
}

const imagem = (nome: string) =>
  new Promise<HTMLImageElement>((certo, erro) => {
    const im = new Image();
    im.onload = () =>
      im.decode().then(
        () => certo(im),
        () => certo(im),
      );
    im.onerror = () => erro(new Error(nome));
    im.src = `/img/${nome}.webp`;
  });
const suave = (t: number) => {
  const v = Math.min(1, Math.max(0, t));
  return v * v * (3 - 2 * v);
};

/** Perfil da fatia, da ponta até a volta por baixo da borda: x, z e o raio lido na foto. */
const PERFIL = (() => {
  const l: { x: number; z: number; r: number }[] = [];
  const foto = (x: number) => (x < BORDA ? x : BORDA + (x - BORDA) * 0.875);
  for (let i = 0; i <= 72; i++) {
    const x = (i / 72) * BORDA;
    l.push({ x, z: 0.017, r: x });
  }
  for (let i = 1; i <= 14; i++) {
    const x = BORDA + (i / 14) * 0.06;
    l.push({ x, z: 0.017 + 0.036 * suave(i / 14), r: foto(x) });
  }
  for (let i = 1; i <= 12; i++) {
    const a = ((1 - i / 12) * Math.PI) / 2;
    const x = 0.45 + 0.05 * Math.cos(a);
    l.push({ x, z: 0.02 + 0.033 * Math.sin(a), r: foto(x) });
  }
  for (let i = 1; i <= 6; i++) {
    const a = ((-i / 6) * Math.PI) / 2;
    const x = 0.45 + 0.05 * Math.cos(a);
    l.push({ x, z: 0.02 + 0.02 * Math.sin(a), r: foto(0.5) - i * 0.004 });
  }
  return l;
})();
const TOPO = PERFIL.slice(0, 99); // só a parte de cima, até a quina de fora
const COLUNAS = 48;

function malha(pos: number[], uv: number[], idx: number[]) {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function grade(linhas: number, colunas: number, inverte = false) {
  const idx: number[] = [];
  for (let l = 0; l < linhas - 1; l++)
    for (let c = 0; c < colunas - 1; c++) {
      const a = l * colunas + c,
        b = a + colunas;
      if (inverte) idx.push(a, a + 1, b, b, a + 1, b + 1);
      else idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  return idx;
}

/** A dobra, no vértice. A normal sai da própria deformação, então a luz acompanha cada curva. */
const DOBRA = /* glsl */ `
uniform float uDobra, uQueda, uTorce, uSolta;
uniform vec3 uPeso; // para onde a gravidade puxa, vista da fatia
#ifdef QUEIJO
attribute vec3 presa;
#endif
vec3 dobrar(vec3 p) {
  // em calha: os lados sobem, menos perto da borda, que é firme
  float k = uDobra * mix(1., .42, smoothstep(.26, .47, p.x));
  float a = p.y * k;
  // sen(a)/k e (1-cos(a))/k em série quando a dobra é pequena: dividir por quase zero estraga a luz
  bool pouco = abs(a) < .05;
  float ab = pouco ? p.y * (1. - a * a / 6.) : sin(a) / k;
  float ac = pouco ? p.y * a * .5 * (1. - a * a / 12.) : (1. - cos(a)) / k;
  p = vec3(p.x, ab - p.z * sin(a), ac + p.z * cos(a));
  // a ponta cede, cada vez mais longe da borda
  float s = max(0., .43 - p.x), q = uQueda;
  float b = q * s * s / .43, zb = p.z;
  float passo = s / 6., cx = 0., cz = 0.;
  for (int i = 0; i < 6; i++) { float m = (float(i) + .5) * passo; float g = q * m * m / .43; cx += cos(g) * passo; cz += sin(g) * passo; }
  if (s > 0.) p = vec3(.43 - cx - sin(b) * zb, p.y, -cz + cos(b) * zb);
  // torção em torno do comprimento
  float w = uTorce * (p.x - ${MEIO.toFixed(2)});
  p.yz = mat2(cos(w), sin(w), -sin(w), cos(w)) * p.yz;
  p.x -= ${MEIO.toFixed(2)};
  return p;
}`;

export async function criarFatias(
  tela: HTMLCanvasElement,
  vivo: () => boolean,
): Promise<Fatias | null> {
  const [topo, normal, altura, corte, base] = await Promise.all(
    ['fatia-topo', 'fatia-normal', 'fatia-altura', 'fatia-corte', 'fatia-base'].map(imagem),
  );
  if (!vivo()) return null; // a página já saiu
  const rend = new WebGLRenderer({
    canvas: tela,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  rend.setClearColor(0, 0);
  const cena = new Scene();
  const camera = new PerspectiveCamera(30, 1, 100, 6000);
  const LONGE = 1700;
  camera.position.z = LONGE;

  const tex = (im: HTMLImageElement, cor: boolean) => {
    const t = new Texture(im);
    t.colorSpace = cor ? SRGBColorSpace : NoColorSpace;
    t.minFilter = LinearMipmapLinearFilter;
    t.magFilter = LinearFilter;
    t.anisotropy = Math.min(8, rend.capabilities.getMaxAnisotropy());
    t.needsUpdate = true;
    return t;
  };
  const tTopo = tex(topo!, true),
    tNormal = tex(normal!, false),
    tCorte = tex(corte!, true),
    tBase = tex(base!, true);
  tCorte.wrapS = RepeatWrapping;

  /* relevo: a altura de cada ponto da pizza, lida da imagem */
  const La = 400;
  const papel = document.createElement('canvas');
  papel.width = papel.height = La;
  const c2 = papel.getContext('2d', { willReadFrequently: true })!;
  c2.drawImage(altura!, 0, 0, La, La);
  const px = c2.getImageData(0, 0, La, La).data;
  const relevo = (u: number, v: number) => {
    const X = Math.min(La - 2, Math.max(0, u * La - 0.5)),
      Y = Math.min(La - 2, Math.max(0, v * La - 0.5));
    const x = Math.floor(X),
      y = Math.floor(Y),
      fx = X - x,
      fy = Y - y;
    const p = (a: number, b: number) => px[(b * La + a) * 4]!;
    return (
      ((p(x, y) * (1 - fx) + p(x + 1, y) * fx) * (1 - fy) +
        (p(x, y + 1) * (1 - fx) + p(x + 1, y + 1) * fx) * fy -
        12) /
      230
    );
  };

  const luzCeu = new HemisphereLight(0xfff4e4, 0xa05a38, 1.75);
  const sol = new DirectionalLight(0xfff1dc, 2.45);
  sol.position.set(-0.55, 0.8, 1.15);
  const contra = new DirectionalLight(0xffb27a, 0.7);
  contra.position.set(0.9, -0.15, 0.5);
  cena.add(luzCeu, sol, contra);

  const sobras: { dispose(): void }[] = [tTopo, tNormal, tCorte, tBase];
  const vestir = (
    m: MeshStandardMaterial,
    u: Record<string, { value: number | Vector3 }>,
    queijo = false,
  ) => {
    m.transparent = true;
    if (queijo) m.defines = { ...m.defines, QUEIJO: '' };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', `#include <common>\n${DOBRA}`)
        .replace(
          '#include <beginnormal_vertex>',
          queijo
            ? /* glsl */ `
          // o fio nasce no corte, já dobrado, e pende para baixo seja qual for a posição da fatia
          vec3 baixo = normalize(uPeso);
          vec3 l1 = normalize(cross(baixo, abs(baixo.z) < .9 ? vec3(0., 0., 1.) : vec3(1., 0., 0.)));
          vec3 l2 = cross(baixo, l1);
          vec3 onde = dobrar(presa) + (l1 * position.x + l2 * position.z - baixo * position.y) * uSolta;
          vec3 objectNormal = normalize(l1 * normal.x + l2 * normal.z - baixo * normal.y);`
            : /* glsl */ `
          vec3 n0 = normalize(normal);
          vec3 t1 = normalize(cross(n0, abs(n0.z) < .9 ? vec3(0., 0., 1.) : vec3(1., 0., 0.)));
          vec3 t2 = cross(n0, t1);
          vec3 onde = dobrar(position);
          vec3 objectNormal = normalize(cross(dobrar(position + t1 * .002) - onde, dobrar(position + t2 * .002) - onde));`,
        )
        .replace('#include <begin_vertex>', 'vec3 transformed = onde;');
    };
    m.customProgramCacheKey = () => (queijo ? 'fatia-queijo' : 'fatia');
    sobras.push(m);
    return m;
  };

  /* fio de queijo derretido: abre onde sai da fatia, afina no caminho e junta uma gota na ponta */
  const gota = new LatheGeometry(
    [
      [0, -1],
      [0.5, -0.975],
      [0.78, -0.93],
      [0.8, -0.88],
      [0.58, -0.8],
      [0.36, -0.68],
      [0.28, -0.5],
      [0.32, -0.3],
      [0.42, -0.14],
      [0.62, -0.03],
      [0.6, 0.02],
      [0.3, 0.05],
      [0, 0.055],
    ].map(([a, b]) => new Vector2(a, b)),
    12,
  );
  sobras.push(gota);
  let semente = 11;
  const sorte = () => (semente = (semente * 16807) % 2147483647) / 2147483647;

  const fatias = Array.from({ length: N }, (_, i) => {
    const meio = ((((i + 0.5) * 360) / N - 90) * Math.PI) / 180;
    const u = {
      uDobra: { value: 0 },
      uQueda: { value: 0 },
      uTorce: { value: 0 },
      uSolta: { value: 0 },
      uPeso: { value: new Vector3(0, -1, 0) },
    };
    /** Coordenada na foto. y da fatia cresce para o lado anti-horário da tela. */
    const naFoto = (r: number, a: number): [number, number] => [
      0.5 + r * Math.cos(meio - a),
      0.5 + r * Math.sin(meio - a),
    ];
    const sobe = (r: number, a: number) =>
      relevo(...naFoto(r, a)) * 0.021 * suave(r / 0.03) * (1 - suave((r - 0.37) / 0.05) * 0.8);

    const pos: number[] = [],
      uv: number[] = [];
    for (const p of PERFIL)
      for (let c = 0; c < COLUNAS; c++) {
        // a última coluna passa um fio do corte, para a pizza montada não mostrar emenda; a penúltima fica bem no corte
        const a =
          c === 0
            ? -ABRE - 0.004
            : c === COLUNAS - 1
              ? ABRE + 0.004
              : (((c - 1) / (COLUNAS - 3)) * 2 - 1) * (ABRE - 0.001);
        const [U, V] = naFoto(p.r, a);
        pos.push(p.x * Math.cos(a), p.x * Math.sin(a), p.z + sobe(p.r, a));
        uv.push(U, 1 - V);
      }
    const gTopo = malha(pos, uv, grade(PERFIL.length, COLUNAS));
    // nas colunas finas da emenda e no bico, a normal vem da vizinha: triângulo estreito demais dá risco preto
    const no = gTopo.getAttribute('normal');
    const copia = (de: number, para: number) =>
      no.setXYZ(para, no.getX(de), no.getY(de), no.getZ(de));
    PERFIL.forEach((p, l) => {
      const b = l * COLUNAS;
      if (p.x < 0.03) for (let c = 0; c < COLUNAS; c++) no.setXYZ(b + c, 0, 0, 1);
      copia(b + 2, b + 1);
      copia(b + 2, b);
      copia(b + COLUNAS - 3, b + COLUNAS - 2);
      copia(b + COLUNAS - 3, b + COLUNAS - 1);
    });

    const pb: number[] = [],
      ub: number[] = [];
    for (let l = 0; l <= 24; l++)
      for (let c = 0; c < 17; c++) {
        const x = (l / 24) * 0.45,
          a = ((c / 16) * 2 - 1) * ABRE;
        pb.push(x * Math.cos(a), x * Math.sin(a), 0);
        ub.push(0.5 + x * Math.cos(meio - a), 0.5 + x * Math.sin(meio - a));
      }
    const gBase = malha(pb, ub, grade(25, 17, true));

    /* os dois cortes, da base ao topo, acompanhando o relevo */
    const lados = [-1, 1].map((lado) => {
      const pl: number[] = [],
        ul: number[] = [];
      const a = lado * (ABRE - 0.001);
      for (const p of TOPO)
        for (let c = 0; c < 6; c++) {
          const teto = p.z + sobe(p.r, a);
          const chao =
            p.x <= 0.45 ? 0 : 0.02 - 0.02 * Math.sqrt(Math.max(0, 1 - ((p.x - 0.45) / 0.05) ** 2));
          const h = c / 5;
          pl.push(p.x * Math.cos(a), p.x * Math.sin(a), chao + (teto - chao) * h);
          ul.push(p.x * 2 + (lado > 0 ? 0 : 0.0), h);
        }
      return malha(pl, ul, grade(TOPO.length, 6, lado > 0));
    });

    const mTopo = vestir(
      new MeshStandardMaterial({
        map: tTopo,
        normalMap: tNormal,
        normalScale: new Vector2(0.55, 0.55),
        roughness: 0.44,
      }),
      u,
    );
    const mCorte = vestir(
      new MeshStandardMaterial({ map: tCorte, roughness: 0.85, side: DoubleSide }),
      u,
    );
    mCorte.polygonOffset = true;
    mCorte.polygonOffsetFactor = 2;
    mCorte.polygonOffsetUnits = 4;
    const mBase = vestir(new MeshStandardMaterial({ map: tBase, roughness: 0.95 }), u);
    const mQueijo = vestir(
      new MeshStandardMaterial({ color: new Color('#f6d892'), roughness: 0.3, side: DoubleSide }),
      u,
      true,
    );

    const corpo = new Group();
    const por = (g: BufferGeometry, m: Material) => {
      const o = new Mesh(g, m);
      o.frustumCulled = false;
      corpo.add(o);
      return o;
    };
    por(gTopo, mTopo);
    const dentro = [por(gBase, mBase), ...lados.map((g) => por(g, mCorte))]; // só aparece com a fatia solta
    /* queijo pendurado: algumas gotas nos cortes e a mais comprida na ponta */
    const gotas = [{ x: 0.006, l: 0, c: 0.085, g: 0.0062 }];
    for (const lado of [-1, 1])
      for (let n = 0; n < 4; n++)
        if (sorte() > 0.22)
          gotas.push({
            x: 0.06 + n * 0.08 + sorte() * 0.05,
            l: lado,
            c: 0.016 + sorte() ** 2.2 * 0.075,
            g: 0.0036 + sorte() * 0.0026,
          });
    for (const q of gotas) {
      const g = gota.clone();
      const v = g.getAttribute('position');
      const presa = new Float32Array(v.count * 3);
      for (let n = 0; n < v.count; n++) {
        v.setXYZ(n, v.getX(n) * q.g, v.getY(n) * q.c, v.getZ(n) * q.g);
        presa.set([q.x * Math.cos(q.l * ABRE), q.x * Math.sin(q.l * ABRE), 0.0135], n * 3);
      }
      g.setAttribute('presa', new BufferAttribute(presa, 3));
      g.computeVertexNormals();
      sobras.push(g);
      dentro.push(por(g, mQueijo));
    }
    sobras.push(gTopo, gBase, ...lados);
    cena.add(corpo);
    return { corpo, u, dentro, mats: [mTopo, mCorte, mBase, mQueijo] };
  });

  const G = Math.PI / 180;
  const eu = new Euler(),
    q1 = new Quaternion(),
    q2 = new Quaternion(),
    eixoZ = new Vector3(0, 0, 1),
    eixoX = new Vector3(1, 0, 0);
  let Lt = 0,
    At = 0;
  [tTopo, tNormal, tCorte, tBase].forEach((x) => rend.initTexture(x));
  await rend.compileAsync(cena, camera); // tudo pronto antes de a roda começar, para não engasgar
  return {
    medir(L, A) {
      if (L === Lt && A === At) return;
      Lt = L;
      At = A;
      rend.setPixelRatio(Math.min(devicePixelRatio, L <= 900 ? 2 : 1.75));
      rend.setSize(L, A, false);
      camera.aspect = L / A;
      camera.fov = (2 * Math.atan(A / 2 / LONGE)) / G;
      camera.updateProjectionMatrix();
    },
    pose(i, p) {
      const { corpo, u, dentro, mats } = fatias[i]!;
      corpo.visible = p.some > 0.01 && p.esc > 1;
      for (const o of dentro) o.visible = p.solta > 0.004;
      corpo.position.set(p.x, -p.y, p.z);
      corpo.scale.setScalar(Math.max(0.001, p.esc));
      eu.set(p.deita * G, p.vira * G, 0, 'YXZ');
      q1.setFromEuler(eu)
        .multiply(q2.setFromAxisAngle(eixoZ, -p.giro * G))
        .multiply(q2.setFromAxisAngle(eixoX, p.rola * G));
      corpo.quaternion.copy(q1);
      u.uPeso.value.set(Math.sin(p.torce) * 0.16, -1, 0.05).applyQuaternion(q1.invert());
      u.uDobra.value = p.dobra;
      u.uQueda.value = p.queda;
      u.uTorce.value = p.torce;
      u.uSolta.value = p.solta;
      for (const m of mats) m.opacity = p.some;
    },
    pintar() {
      rend.render(cena, camera);
    },
    fechar() {
      sobras.forEach((s) => s.dispose());
      rend.dispose();
    },
  };
}
