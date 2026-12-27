'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { lim, misto, mola, saida, suave, trecho, useCena, type Quadro } from '@/lib/cena';
import type { Fatias } from '@/lib/fatias3d';
import { voo } from '@/lib/voo';
import { Situacao } from '@/components/comuns/Situacao';

/** Fatias da pizza, iguais às de src/lib/fatias3d.ts, que só é baixado no navegador. */
const N = 8;
const PASSO = 360 / N;
const RAD = Math.PI / 180;
/** Do centro da pizza ao ponto em que a fatia gira, em diâmetros. */
const MEIO = 0.3;
const meioDe = (i: number) => (i + 0.5) * PASSO - 90;

/* Entrada, em segundos: a marca sobe, as fatias giram em volta dela, tombam e viram a pizza. */
const SURGE = 0.45,
  JUNTA = 2.35,
  BATE = 3.15,
  FIM = 5.2;

/** Ingredientes que saltam na batida. x e y em frações da tela, a partir do centro; tam em pixels. */
const SALTOS = [
  { id: 'cebola', x: -0.39, y: -0.03, tam: 124, giro: -28, fundo: 1.5 },
  { id: 'calabresa', x: 0.385, y: 0.03, tam: 116, giro: 18, fundo: 1.2 },
  { id: 'azeitona', x: -0.29, y: 0.13, tam: 58, giro: 30, fundo: 0.7 },
  { id: 'azeitona', x: 0.315, y: 0.2, tam: 66, giro: 130, fundo: 0.9 },
  { id: 'cebola', x: 0.455, y: 0.24, tam: 104, giro: -20, fundo: 1.7 },
  { id: 'calabresa', x: -0.445, y: 0.115, tam: 96, giro: 22, fundo: 1.8 },
];

let jaEntrou = false; // ao voltar do montador, a página abre com a pizza pronta

export function Abertura() {
  const raiz = useRef<HTMLElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const plana = useRef<HTMLImageElement>(null);
  const fatias = useRef<Fatias | null>(null);
  const marca = useRef<HTMLHeadingElement>(null);
  const chao = useRef<HTMLDivElement>(null);
  const farinha = useRef<HTMLImageElement>(null);
  const legenda = useRef<HTMLDivElement>(null);
  const corte = useRef<HTMLDivElement>(null);
  const saltos = useRef<HTMLDivElement>(null);
  const tempo = useRef({ te: 0, solto: false });
  const mouse = useRef({ x: 0, y: 0, px: 0, py: 0 });

  useEffect(() => {
    const e = tempo.current,
      c = tela.current!;
    let vivo = true;
    if (jaEntrou || scrollY > innerHeight * 0.2 || location.hash.length > 1) e.te = FIM;
    /** Sem 3D, a pizza inteira entra em foto. */
    const semTresD = () => {
      if (!vivo) return;
      fatias.current = null;
      c.hidden = true;
      plana.current!.hidden = false;
      e.solto = true;
      c.classList.add('pronta');
    };
    c.addEventListener('webglcontextlost', semTresD);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) semTresD();
    else {
      const demora = setTimeout(semTresD, 9000);
      void Promise.all([
        import('@/lib/fatias3d').then((m) => m.criarFatias(c, () => vivo)),
        document.fonts.ready,
      ])
        .then(([f]) => {
          clearTimeout(demora);
          if (!f) return;
          if (!vivo || c.hidden) {
            f.fechar();
            return;
          }
          fatias.current = f;
          e.solto = true;
          c.classList.add('pronta');
        })
        .catch(() => {
          clearTimeout(demora);
          semTresD();
        });
    }
    const mexe = (ev: PointerEvent) => {
      mouse.current.x = (ev.clientX / innerWidth) * 2 - 1;
      mouse.current.y = (ev.clientY / innerHeight) * 2 - 1;
    };
    // quem já quer navegar não espera: rolar, tocar ou teclar adianta a montagem
    const pular = () => {
      if (e.solto && e.te < JUNTA) e.te = JUNTA;
    };
    const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (fino) addEventListener('pointermove', mexe, { passive: true });
    addEventListener('wheel', pular, { passive: true });
    addEventListener('touchmove', pular, { passive: true });
    addEventListener('pointerdown', pular);
    addEventListener('keydown', pular);
    return () => {
      vivo = false;
      c.removeEventListener('webglcontextlost', semTresD);
      fatias.current?.fechar();
      fatias.current = null;
      removeEventListener('pointermove', mexe);
      removeEventListener('wheel', pular);
      removeEventListener('touchmove', pular);
      removeEventListener('pointerdown', pular);
      removeEventListener('keydown', pular);
    };
  }, []);

  useCena(
    raiz,
    ({ p, t, dt, L, A, celular }: Quadro) => {
      const e = tempo.current;
      if (dt === 0 && t === 0) e.te = FIM; // movimento reduzido
      if (e.solto && e.te < FIM) e.te += Math.min(dt, 34) / 1000; // um engasgo atrasa a entrada, mas não a corta
      if (e.te >= FIM) jaEntrou = true;
      const te = e.te;
      const m = mouse.current;
      const k = 1 - Math.exp(-dt / 160);
      m.px += (m.x - m.px) * k;
      m.py += (m.y - m.py) * k;

      /* medidas: a pizza grande da abertura, e a menor, inteira na tela, da rolagem */
      const letra = marca.current!.offsetHeight,
        topo = marca.current!.offsetTop;
      const D = celular ? Math.min(L * 1.12, A - 365) : Math.min(A * 0.94, L * 0.5);
      const h0 = (celular ? topo + letra * 0.78 : topo + letra * 0.7) + D / 2 - A / 2; // centro da pizza, a partir do meio da tela
      const d1 = celular ? Math.min(L * 0.84, A * 0.5) : Math.min(A * 0.74, L * 0.46);
      const desce = suave(trecho(p, 0.02, 0.4));
      const S = misto(1, d1 / D, desce);
      const H = misto(h0, celular ? -A * 0.06 : A * 0.05, desce);
      const abre = suave(trecho(p, 0.34, 0.6)) * (1 - suave(trecho(p, 0.86, 1)));
      const gira = (t / 1000) * 1.6 + desce * 42; // graus da pizza inteira

      /* entrada */
      const junta = trecho(te, JUNTA, BATE);
      const batida = Math.sin(Math.PI * trecho(te, BATE, BATE + 0.26));
      const giroRoda = 250 * saida(trecho(te, SURGE, JUNTA + 0.5)) + te * 42 + junta * junta * 120;
      const Rx = (celular ? 0.385 : 0.375) * L,
        Ry = (celular ? 0.2 : 0.24) * A;
      const s0 = (celular ? 0.19 : 0.35) * A * 2; // diâmetro da pizza de onde sai a fatia que está na frente da roda

      const f3 = fatias.current;
      f3?.medir(L, A);
      for (let i = 0; f3 && i < N; i++) {
        const nasce = trecho(te, SURGE + i * 0.085, SURGE + i * 0.085 + 0.8);
        const surge = mola(nasce);
        const c = lim((junta - i * 0.018) / (1 - N * 0.018));
        const cai = c * c * c * (c * (c * 6 - 15) + 10); // parte e chega macia
        const arco = Math.sin(Math.PI * c);
        const fi = (i * PASSO + giroRoda) * RAD;
        const frente = (Math.cos(fi) + 1) / 2;
        const fim = meioDe(i) + gira;
        const ar = 1 - cai;

        const raioRoda = misto(0.5, 1, surge) * (1 + arco * 0.16); // toma impulso para fora antes de fechar
        const raioPizza = (MEIO * S + abre * 0.055) * D;
        const pe = -90 + Math.sin(fi) * 9; // na roda, a borda fica para cima
        const volta = ((((fim - pe) % 360) + 540) % 360) - 180;
        const balanco = Math.sin(te * 3.1 + i * 1.7);
        const tapa = Math.sin(Math.PI * trecho(te, BATE - 0.08, BATE + 0.3)); // ao bater, a massa ainda cede um pouco
        f3.pose(i, {
          x: misto(Math.sin(fi) * Rx * raioRoda, Math.cos(fim * RAD) * raioPizza, cai),
          y:
            misto(
              Math.cos(fi) * Ry * raioRoda - A * 0.03,
              H + Math.sin(fim * RAD) * raioPizza,
              cai,
            ) -
            arco * A * 0.05,
          z: (frente - 0.5) * 320 * ar + arco * 260,
          esc: misto(
            s0 * (0.62 + 0.38 * frente) * Math.max(0, surge),
            S * D * (1 + batida * 0.03),
            cai,
          ),
          giro: pe + volta * cai,
          deita: (-46 - balanco * 7) * ar,
          vira: (Math.sin(fi) * 46 - (1 - saida(nasce)) * 260) * ar,
          rola: Math.sin(te * 2.3 + i * 2.4) * 11 * ar,
          dobra: (3.9 + Math.sin(te * 2.7 + i * 1.3) * 1.5) * ar,
          queda: (2.1 + balanco * 0.75 + arco * 1.1) * ar + tapa * 0.12,
          torce: Math.sin(te * 2 + i * 2.1) * 1.25 * ar,
          solta: ar + abre * 0.02,
          some: lim(nasce * 5),
        });
      }
      f3?.pintar();
      if (!plana.current!.hidden) {
        const v = Math.max(0, mola(trecho(te, JUNTA, BATE)));
        const el = plana.current!;
        el.style.width = el.style.height = `${D}px`;
        el.style.transform = `translate(-50%,-50%) translate3d(0,${H.toFixed(1)}px,0) rotate(${gira.toFixed(2)}deg) scale(${(S * v).toFixed(4)})`;
      }

      /* a marca nasce pequena no centro da roda, cresce até a largura da tela e, na rolagem, vira o logotipo */
      const cresce = suave(trecho(te, JUNTA + 0.12, BATE + 0.05));
      const pequena = celular ? 0.52 : 0.36;
      const meioMarca = topo + letra / 2;
      const v = dt === 0 && t === 0 ? 0 : voo.v;
      const vai = suave(trecho(v, 0.08, 1));
      const sobe = suave(trecho(v, 0.35, 1)); // espera o botão do cabeçalho sair da frente
      const mx = misto(0, voo.x - L / 2, vai);
      const my = misto((A / 2 - meioMarca) * (1 - cresce), voo.y - meioMarca, sobe);
      const ms = misto(misto(pequena, 1, cresce), voo.letra / letra, vai);
      marca.current!.style.transform = `translate3d(${mx.toFixed(1)}px,${my.toFixed(1)}px,0) scale(${ms.toFixed(4)})`;
      marca.current!.style.opacity = v === 1 && te > BATE + 0.6 ? '0' : '1'; // o logotipo do cabeçalho assume

      const some = 1 - suave(trecho(p, 0.02, 0.16));
      chao.current!.style.width = chao.current!.style.height = `${D}px`;
      chao.current!.style.left = chao.current!.style.top = `${-D / 2}px`;
      chao.current!.style.transform = `translate3d(${L / 2}px,${A / 2 + H + D * 0.035 * S}px,0) scale(${S * 0.98})`;
      chao.current!.style.opacity = String(
        suave(trecho(te, BATE - 0.2, BATE + 0.1)) * 0.75 * (1 - abre),
      );

      const po = trecho(te, BATE - 0.04, BATE + 1.25);
      const f = farinha.current!;
      f.style.visibility = po > 0 && po < 1 ? 'visible' : 'hidden';
      f.style.opacity = String((1 - po) ** 1.4 * lim(po * 14));
      f.style.transform = `translate(-50%,-50%) translate3d(0,${H}px,0) rotate(${po * 14}deg) scale(${0.35 + saida(po) * 1.05})`;

      const apertado = A < 800 || L < 1100; // sem espaço, os dois de baixo cairiam sobre o texto
      [...saltos.current!.children].forEach((filho, i) => {
        const s = SALTOS[i]!,
          el = filho as HTMLElement;
        const v = mola(trecho(te, BATE + i * 0.03, BATE + 0.75 + i * 0.03));
        const X = s.x * L * v + m.px * -16 * s.fundo,
          Y =
            misto(H * 0.5, s.y * A, v) +
            m.py * -12 * s.fundo +
            Math.sin(t / 1100 + i * 1.9) * 7 -
            p * A * 0.9 * s.fundo;
        el.style.transform = `translate(-50%,-50%) translate3d(${X.toFixed(1)}px,${Y.toFixed(1)}px,0) rotate(${(s.giro + (1 - v) * 260 + Math.sin(t / 1500 + i) * 5 + p * 160).toFixed(1)}deg) scale(${Math.max(0, v).toFixed(3)})`;
        const cabe = !celular && !(apertado && s.x < 0 && s.y > 0);
        el.style.opacity = String(cabe ? lim(v * 4) * (1 - trecho(p, 0.1, 0.22)) : 0);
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
    },
    0,
  );

  return (
    <section ref={raiz} id="inicio" className="cena abertura" aria-labelledby="marca">
      <div className="palco">
        <h1 id="marca" ref={marca} className="marca" aria-label="Forneria, pizza de forno a lenha">
          {[...'Forneria'].map((l, i) => (
            <span key={i} className="letra" aria-hidden="true">
              <span style={{ '--i': i } as React.CSSProperties}>{l}</span>
            </span>
          ))}
        </h1>
        <div ref={chao} className="chao" />
        <canvas
          ref={tela}
          className="roda"
          role="img"
          aria-label="Pizza de calabresa cortada em oito fatias"
        />
        <img
          ref={plana}
          hidden
          className="plana"
          src="/img/pizza-calabresa.webp"
          width={1000}
          height={1000}
          loading="lazy"
          alt="Pizza de calabresa"
        />
        <img
          ref={farinha}
          className="farinha"
          src="/img/farinha.webp"
          width={1200}
          height={800}
          alt=""
        />
        <div ref={saltos} aria-hidden="true">
          {SALTOS.map((s, i) => (
            <img
              key={i}
              className="salto"
              src={`/img/peca-${s.id}.webp`}
              width={s.tam}
              height={s.tam}
              alt=""
              draggable={false}
            />
          ))}
        </div>
        <div ref={legenda} className="legenda">
          <div>
            <p className="text-lead">
              Pizza de forno a lenha, com massa de 48 horas. Peça um favorito da casa ou monte a
              sua.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/monte"
                className="botao bg-farinha text-tomate2 hover:bg-queijo hover:text-carvao max-md:grow max-md:px-4"
              >
                Monte a sua
              </Link>
              <Link
                href="/#favoritos"
                className="botao bg-tomate2 text-farinha hover:bg-carvao max-md:grow max-md:px-4"
              >
                Ver favoritos
              </Link>
            </div>
          </div>
          <div className="lado text-right">
            <p className="text-lead font-semibold">
              <Situacao />
            </p>
            <p className="mt-1">Entrega, retirada e salão</p>
          </div>
        </div>
        <div ref={corte} className="corte">
          <h2>
            Borda alta,
            <br />
            miolo fino
          </h2>
          <p>
            Calabresa, cebola roxa e azeitona sobre muita muçarela. É uma das seis favoritas da
            casa.
          </p>
        </div>
      </div>
    </section>
  );
}
