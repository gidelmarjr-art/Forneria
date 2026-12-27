'use client';

import { useEffect, useRef, type RefObject } from 'react';

export const lim = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const suave = (t: number) => t * t * (3 - 2 * t);
export const misto = (a: number, b: number, t: number) => a + (b - a) * t;
export const saida = (t: number) => 1 - (1 - t) ** 4;
/** Trecho de `p` entre a e b, de 0 a 1. */
export const trecho = (p: number, a: number, b: number) => lim((p - a) / (b - a));
/** Passa um pouco do ponto e volta. */
export const mola = (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2;

export interface Quadro {
  p: number;
  t: number;
  dt: number;
  L: number;
  A: number;
  celular: boolean;
}

/**
 * Liga uma seção alta com palco fixo à rolagem. `pintar` recebe o avanço de 0 a 1, já amaciado, só
 * enquanto a seção está na tela. Se o palco não estiver preso, o avanço acompanha a passagem dele pela tela. Com movimento reduzido, pinta uma única vez, no avanço `repouso`.
 */
export function useCena(
  raiz: RefObject<HTMLElement | null>,
  pintar: (q: Quadro) => void,
  repouso: number,
) {
  const ultima = useRef(pintar);
  ultima.current = pintar;
  useEffect(() => {
    const secao = raiz.current;
    const palco = secao?.querySelector<HTMLElement>('.palco');
    if (!secao || !palco) return;
    const parar = new AbortController();
    const { signal } = parar;
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let L = 0,
      A = 0;
    const medir = () => {
      L = secao.clientWidth;
      A = palco.clientHeight;
    };
    const alvo = () => {
      const curso = secao.offsetHeight - A;
      const topo = secao.getBoundingClientRect().top;
      return lim(curso > 0 ? -topo / curso : (innerHeight * 0.65 - topo) / (innerHeight * 0.75));
    };
    medir();
    if (calmo) {
      const parado = () => {
        medir();
        ultima.current({ p: repouso, t: 0, dt: 0, L, A, celular: L <= 900 });
      };
      parado();
      addEventListener('resize', parado, { signal });
      return () => parar.abort();
    }
    addEventListener('resize', medir, { signal });
    let atual = alvo(),
      antes = performance.now(),
      id = 0;
    const quadro = (t: number) => {
      if (!raiz.current) return; // a página já saiu; a limpeza vem logo depois
      const dt = Math.max(0, t - antes);
      antes = t;
      const a = alvo();
      atual += (a - atual) * (1 - Math.exp(-dt / 80));
      if (Math.abs(a - atual) < 0.0001) atual = a;
      ultima.current({ p: atual, t, dt, L, A, celular: L <= 900 });
      id = requestAnimationFrame(quadro);
    };
    const visao = new IntersectionObserver(
      ([e]) => {
        cancelAnimationFrame(id);
        if (e?.isIntersecting) {
          medir();
          antes = performance.now();
          atual = alvo();
          id = requestAnimationFrame(quadro);
        }
      },
      { rootMargin: '10% 0px' },
    );
    visao.observe(secao);
    ultima.current({ p: atual, t: antes, dt: 0, L, A, celular: L <= 900 });
    return () => {
      cancelAnimationFrame(id);
      visao.disconnect();
      parar.abort();
    };
  }, [raiz, repouso]);
}
