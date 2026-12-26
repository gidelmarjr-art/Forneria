'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { lim, misto, mola, saida, suave, trecho, useCena, type Quadro } from '@/lib/cena';
import { Situacao } from './Situacao';

/** Uma fatia de cada sabor: é a pizza que se monta na abertura. */
const FATIAS = ['margherita', 'calabresa', 'quatro-queijos', 'portuguesa', 'parma', 'frango', 'margherita', 'calabresa'];
const N = FATIAS.length;
const PASSO = 360 / N;
const RAD = Math.PI / 180;
/** Do centro da pizza ao meio da fatia, em diâmetros. */
const MEIO = 0.3;

/** Recorte da fatia. Meio grau a mais de cada lado, para não abrir fresta com a pizza montada. */
const recorte = (i: number) => {
  const de = i * PASSO - 90 - 0.5, ate = (i + 1) * PASSO - 90 + 0.5;
  const ponta = (g: number) => `${(50 + 62 * Math.cos(g * RAD)).toFixed(2)}% ${(50 + 62 * Math.sin(g * RAD)).toFixed(2)}%`;
  return `polygon(50% 50%, ${ponta(de)}, ${ponta((de + ate) / 2)}, ${ponta(ate)})`;
};
const meioDe = (i: number) => (i + 0.5) * PASSO - 90;

/* Entrada, em segundos: a marca sobe, as fatias giram em volta dela, tombam e viram a pizza. */
const SURGE = 0.45, JUNTA = 2.35, BATE = 3.15, FIM = 5.2;

/** Ingredientes que saltam na batida. x e y em frações da tela, a partir do centro; tam em pixels. */
const SALTOS = [
  { id: 'manjericao', x: -0.39, y: -0.03, tam: 118, giro: -28, fundo: 1.5 },
  { id: 'tomate', x: 0.385, y: 0.03, tam: 112, giro: 18, fundo: 1.2 },
  { id: 'azeitona', x: -0.29, y: 0.13, tam: 58, giro: 30, fundo: 0.7 },
  { id: 'manjericao', x: 0.315, y: 0.2, tam: 84, giro: 130, fundo: 0.9 },
  { id: 'calabresa', x: 0.455, y: 0.24, tam: 96, giro: -20, fundo: 1.7 },
  { id: 'cogumelo', x: -0.445, y: 0.115, tam: 92, giro: 22, fundo: 1.8 },
];

let jaEntrou = false; // ao voltar do montador, a página abre com a pizza pronta

export function Abertura() {
  const raiz = useRef<HTMLElement>(null);
  const roda = useRef<HTMLDivElement>(null);
  const marca = useRef<HTMLHeadingElement>(null);
  const chao = useRef<HTMLDivElement>(null);
  const farinha = useRef<HTMLImageElement>(null);
  const legenda = useRef<HTMLDivElement>(null);
  const corte = useRef<HTMLDivElement>(null);
  const saltos = useRef<HTMLDivElement>(null);
  const tempo = useRef({ te: 0, solto: false });
  const mouse = useRef({ x: 0, y: 0, px: 0, py: 0 });

  useEffect(() => {
    const imgs = [...(roda.current?.querySelectorAll('img') ?? [])];
    const e = tempo.current;
    let vivo = true;
    if (jaEntrou || scrollY > innerHeight * 0.2 || location.hash.length > 1) e.te = FIM;
    void Promise.race([
      Promise.all([...imgs.map((im) => im.decode().catch(() => undefined)), document.fonts.ready]),
      new Promise((r) => setTimeout(r, 3500)),
    ]).then(() => {
      if (!vivo) return;
      e.solto = true;
      roda.current?.classList.add('pronta');
    });
    const mexe = (ev: PointerEvent) => { mouse.current.x = (ev.clientX / innerWidth) * 2 - 1; mouse.current.y = (ev.clientY / innerHeight) * 2 - 1; };
    // quem já quer navegar não espera: rolar, tocar ou teclar adianta a montagem
    const pular = () => { if (e.solto && e.te < JUNTA) e.te = JUNTA; };
    const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fino) addEventListener('pointermove', mexe, { passive: true });
    addEventListener('wheel', pular, { passive: true });
    addEventListener('touchmove', pular, { passive: true });
    addEventListener('pointerdown', pular);
    addEventListener('keydown', pular);
    return () => {
      vivo = false;
      removeEventListener('pointermove', mexe);
      removeEventListener('wheel', pular);
      removeEventListener('touchmove', pular);
      removeEventListener('pointerdown', pular);
      removeEventListener('keydown', pular);
    };
  }, []);

  useCena(raiz, ({ p, t, dt, L, A, celular }: Quadro) => {
    const e = tempo.current;
    if (dt === 0 && t === 0) { e.te = FIM; roda.current?.classList.add('pronta'); } // movimento reduzido
    if (e.solto && e.te < FIM) e.te += Math.min(dt, 34) / 1000; // um engasgo atrasa a entrada, mas não a corta
    if (e.te >= FIM) jaEntrou = true;
    const te = e.te;
    const m = mouse.current;
    const k = 1 - Math.exp(-dt / 160);
    m.px += (m.x - m.px) * k;
    m.py += (m.y - m.py) * k;

    /* medidas: a pizza grande da abertura, e a menor, inteira na tela, da rolagem */
    const letra = marca.current!.offsetHeight, topo = marca.current!.offsetTop;
    const D = celular ? Math.min(L * 1.12, A * 0.62) : Math.min(A * 0.94, L * 0.5);
    const h0 = (celular ? topo + letra * 0.78 : topo + letra * 0.7) + D / 2 - A / 2; // centro da pizza, a partir do meio da tela
    const d1 = celular ? Math.min(L * 0.84, A * 0.5) : Math.min(A * 0.74, L * 0.5);
    const desce = suave(trecho(p, 0.02, 0.4));
    const S = misto(1, d1 / D, desce);
    const H = misto(h0, celular ? -A * 0.06 : A * 0.05, desce);
    const abre = suave(trecho(p, 0.34, 0.6)) * (1 - suave(trecho(p, 0.86, 1)));
    const gira = t / 1000 * 1.6 + desce * 42; // graus da pizza inteira

    /* entrada */
    const junta = trecho(te, JUNTA, BATE);
    const batida = Math.sin(Math.PI * trecho(te, BATE, BATE + 0.26));
    const giroRoda = 250 * saida(trecho(te, SURGE, JUNTA + 0.5)) + te * 42 + junta * junta * 120;
    const Rx = (celular ? 0.4 : 0.36) * L, Ry = (celular ? 0.17 : 0.215) * A;
    const s0 = ((celular ? 0.19 : 0.29) * A) / (D * 0.5);

    const lista = roda.current!.children;
    for (let i = 0; i < N; i++) {
      const el = lista[i] as HTMLElement;
      const surge = mola(trecho(te, SURGE + i * 0.085, SURGE + i * 0.085 + 0.7));
      const c = lim((junta - i * 0.018) / (1 - N * 0.018));
      const cai = c * c * c * (c * (c * 6 - 15) + 10); // parte e chega macia
      const fi = (i * PASSO + giroRoda) * RAD;
      const frente = (Math.cos(fi) + 1) / 2;
      const meio = meioDe(i);

      const raioRoda = surge * (1 + Math.sin(Math.PI * c) * 0.16); // toma impulso para fora antes de fechar
      const cx = misto(Math.sin(fi) * Rx * raioRoda, Math.cos((meio + gira) * RAD) * (MEIO * S + abre * 0.055) * D, cai);
      const cy = misto(Math.cos(fi) * Ry * raioRoda - Math.sin(Math.PI * c) * A * 0.05, H + Math.sin((meio + gira) * RAD) * (MEIO * S + abre * 0.055) * D, cai);
      const esc = misto(s0 * (0.5 + 0.5 * frente) * Math.max(0, surge), S * (1 + batida * 0.035), cai);
      // na roda a fatia fica em pé, com a borda para cima; ao cair, gira até o seu lugar
      const pe = -90 - meio + Math.sin(fi) * 10;
      const volta = ((gira - pe) % 360 + 540) % 360 - 180;
      const giro = pe + volta * cai;
      const vira = Math.sin(fi) * 58 * (1 - cai);
      const x = cx - Math.cos((meio + giro) * RAD) * MEIO * D * esc;
      const y = cy - Math.sin((meio + giro) * RAD) * MEIO * D * esc;
      if (el.dataset.d !== String(Math.round(D))) {
        el.dataset.d = String(Math.round(D));
        el.style.width = el.style.height = `${D}px`;
        el.style.left = el.style.top = `${-D / 2}px`;
      }
      el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) perspective(1100px) rotateY(${vira.toFixed(2)}deg) rotate(${giro.toFixed(2)}deg) scale(${esc.toFixed(4)})`;
      el.style.zIndex = cai > 0.5 ? '40' : frente > 0.5 ? String(30 + Math.round(frente * 9)) : String(5 + Math.round(frente * 9));
      el.style.opacity = String(lim(surge * 3));
    }

    /* a marca nasce pequena no centro da roda e cresce até a largura da tela */
    const cresce = suave(trecho(te, JUNTA + 0.12, BATE + 0.05));
    const pequena = celular ? 0.52 : 0.36;
    const meioMarca = A / 2 - (topo + letra / 2);
    marca.current!.style.transform = `translate3d(0,${(meioMarca * (1 - cresce)).toFixed(1)}px,0) scale(${misto(pequena, 1, cresce).toFixed(4)})`;

    const some = 1 - suave(trecho(p, 0.02, 0.16));
    chao.current!.style.width = chao.current!.style.height = `${D}px`;
    chao.current!.style.left = chao.current!.style.top = `${-D / 2}px`;
    chao.current!.style.transform = `translate3d(${L / 2}px,${A / 2 + H + D * 0.035 * S}px,0) scale(${S * 0.98})`;
    chao.current!.style.opacity = String(suave(trecho(te, BATE - 0.2, BATE + 0.1)) * 0.75 * (1 - abre));

    const po = trecho(te, BATE - 0.04, BATE + 1.25);
    const f = farinha.current!;
    f.style.visibility = po > 0 && po < 1 ? 'visible' : 'hidden';
    f.style.opacity = String((1 - po) ** 1.4 * lim(po * 14));
    f.style.transform = `translate(-50%,-50%) translate3d(0,${H}px,0) rotate(${po * 14}deg) scale(${0.35 + saida(po) * 1.05})`;

    [...saltos.current!.children].forEach((filho, i) => {
      const s = SALTOS[i]!, el = filho as HTMLElement;
      const v = mola(trecho(te, BATE + i * 0.03, BATE + 0.75 + i * 0.03));
      const X = s.x * L * v + m.px * -16 * s.fundo, Y = misto(H * 0.5, s.y * A, v) + m.py * -12 * s.fundo + Math.sin(t / 1100 + i * 1.9) * 7 - p * A * 0.9 * s.fundo;
      el.style.transform = `translate(-50%,-50%) translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0) rotate(${(s.giro + (1 - v) * 260 + Math.sin(t / 1500 + i) * 5 + p * 160).toFixed(1)}deg) scale(${Math.max(0, v).toFixed(3)})`;
      el.style.opacity = String(lim(v * 4) * (celular ? 0 : 1) * (1 - trecho(p, 0.25, 0.4)));
    });

    const texto = suave(trecho(te, BATE + 0.1, BATE + 0.7));
    const g = legenda.current!;
    g.style.opacity = String(texto * some);
    g.style.pointerEvents = texto * some > 0.5 ? 'auto' : 'none';
    g.style.visibility = texto * some > 0.01 ? 'visible' : 'hidden';
    g.style.transform = `translate3d(0,${(1 - texto) * 28 + (1 - some) * 24}px,0)`;
    document.documentElement.dataset.abertura = te > BATE ? 'pronta' : 'entrando';

    const c = suave(trecho(p, 0.42, 0.56));
    corte.current!.style.opacity = String(c);
    corte.current!.style.visibility = c > 0.01 ? 'visible' : 'hidden';
    corte.current!.style.transform = `translate3d(0,${(1 - c) * 40}px,0)`;
  }, 0);

  return (
    <section ref={raiz} id="inicio" className="cena abertura" aria-labelledby="marca">
      <div className="palco">
        <h1 id="marca" ref={marca} className="marca" aria-label="Forneria, pizza de forno a lenha">
          {[...'Forneria'].map((l, i) => <span key={i} className="letra" aria-hidden="true"><span style={{ '--i': i } as React.CSSProperties}>{l}</span></span>)}
        </h1>
        <div ref={chao} className="chao" />
        <div ref={roda} className="roda" style={{ zIndex: 'auto' }} role="img" aria-label="Pizza com uma fatia de cada sabor da casa">
          {FATIAS.map((id, i) => <img key={i} className="fatia" src={`/img/pizza-${id}.webp`} alt="" draggable={false} fetchPriority="high" style={{ clipPath: recorte(i) }} />)}
        </div>
        <img ref={farinha} className="farinha" src="/img/farinha.webp" width={1200} height={800} alt="" />
        <div ref={saltos} aria-hidden="true">
          {SALTOS.map((s, i) => <img key={i} className="salto" src={`/img/peca-${s.id}.webp`} width={s.tam} height={s.tam} alt="" draggable={false} />)}
        </div>
        <div ref={legenda} className="legenda">
          <div>
            <p className="text-lead">Pizza de forno a lenha, com massa de 48 horas. Peça um favorito da casa ou monte a sua.</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link href="/monte" className="botao bg-farinha text-tomate2 hover:bg-queijo hover:text-carvao max-md:grow">Monte a sua</Link>
              <a href="#favoritos" className="botao bg-tomate2 text-farinha hover:bg-carvao max-md:grow">Ver favoritos</a>
            </div>
          </div>
          <div className="lado text-right">
            <p className="text-lead font-semibold"><Situacao /></p>
            <p className="mt-1">Entrega, retirada e salão</p>
          </div>
        </div>
        <div ref={corte} className="corte">
          <h2>Borda alta,<br />miolo fino</h2>
          <p>Cada fatia aqui é um sabor da casa. Na sua pizza, dá para misturar dois.</p>
        </div>
      </div>
    </section>
  );
}
