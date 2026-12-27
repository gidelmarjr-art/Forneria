'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ELOS } from '@/dados';
import { lim, misto, suave, trecho } from '@/lib/cena';
import { voo } from '@/lib/voo';

const ALTURA = 72;
/** Quanto se rola até tudo chegar ao cabeçalho, em alturas de tela. */
const CURSO = 0.6;

type Fundo = 'solto' | 'rubro' | 'solido';

/**
 * Sempre fixo. Na abertura é transparente, com o botão debaixo dos links; ao rolar, o botão vai para a
 * direita e o nome gigante chega à esquerda, como logotipo. O fundo aparece quando a abertura vai embora.
 */
export function Topo() {
  const [fundo, setFundo] = useState<Fundo>('solto');
  const topo = useRef<HTMLElement>(null);
  const logo = useRef<HTMLAnchorElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const botao = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = topo.current!,
      l = logo.current!,
      b = botao.current!,
      me = menu.current!;
    const [longo, curto] = [...b.querySelectorAll<HTMLElement>('.botao > span')] as [
      HTMLElement,
      HTMLElement,
    ];
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const parar = new AbortController();
    const { signal } = parar;
    let id = 0,
      antes = 0;
    let m = { L: 0, margem: 0, largo: 0, estreito: 0, sobe: 0, fimDoLogo: 0 };

    const medir = () => {
      m = {
        L: el.clientWidth,
        margem: l.offsetLeft,
        largo: longo.offsetWidth,
        estreito: curto.offsetWidth,
        sobe: (ALTURA - b.offsetHeight) / 2 - b.offsetTop,
        fimDoLogo: l.offsetLeft + l.offsetWidth,
      };
      voo.x = l.offsetLeft + l.offsetWidth / 2;
      voo.y = l.offsetTop + l.offsetHeight / 2;
      voo.letra = parseFloat(getComputedStyle(l).fontSize);
    };

    const pintar = () => {
      const { v } = voo;
      // o botão sai primeiro, para o lado, e só sobe depois de passar pelos links; o nome vem em seguida
      const lado = suave(trecho(v, 0, 0.55));
      const w = misto(m.largo, m.estreito, lado);
      const x = (m.L / 2 - m.margem - m.estreito / 2) * lado;
      const y = m.sobe * suave(trecho(v, 0.35, 0.7));
      b.style.width = `${w.toFixed(1)}px`;
      b.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), ${y.toFixed(1)}px, 0)`;
      longo.style.opacity = String(1 - trecho(v, 0.12, 0.28));
      curto.style.opacity = String(trecho(v, 0.28, 0.44));
      longo.ariaHidden = String(v > 0.28);
      curto.ariaHidden = String(v <= 0.28);
      const meio = (m.fimDoLogo + m.L - m.margem - m.estreito) / 2;
      const anda = (meio - m.L / 2) * suave(trecho(v, 0.1, 0.6));
      me.style.transform = `translateX(calc(-50% + ${anda.toFixed(1)}px))`;
      l.style.visibility = v === 1 ? 'visible' : 'hidden';
    };

    const quadro = (t: number) => {
      const alvo = calmo ? Number(scrollY > 40) : lim(scrollY / (innerHeight * CURSO));
      const dt = antes ? t - antes : 16;
      voo.v += (alvo - voo.v) * (calmo ? 1 : 1 - Math.exp(-dt / 90));
      if (Math.abs(alvo - voo.v) < 0.002) voo.v = alvo;
      pintar();
      antes = voo.v === alvo ? 0 : t;
      id = voo.v === alvo ? 0 : requestAnimationFrame(quadro);
    };
    const rolar = () => {
      const altura = document.getElementById('inicio')?.offsetHeight ?? 0;
      const sai = scrollY > altura - innerHeight + 4; // a pizza começa a passar por trás do cabeçalho
      const saiu = scrollY > (calmo ? 40 : altura - ALTURA);
      setFundo(saiu ? 'solido' : sai && !calmo ? 'rubro' : 'solto');
      id ||= requestAnimationFrame(quadro);
    };
    const refazer = () => {
      medir();
      pintar();
      rolar();
    };

    // quem chega no meio da página já encontra tudo no lugar
    voo.v = calmo ? Number(scrollY > 40) : lim(scrollY / (innerHeight * CURSO));
    refazer();
    void document.fonts.ready.then(() => {
      if (!signal.aborted) refazer();
    });
    addEventListener('scroll', rolar, { passive: true, signal });
    addEventListener('resize', refazer, { signal });
    return () => {
      parar.abort();
      cancelAnimationFrame(id);
    };
  }, []);

  return (
    <header ref={topo} className={`topo ${fundo}`}>
      <Link ref={logo} href="/#inicio" className="logo invisible font-titulo">
        Forneria
      </Link>
      <nav aria-label="Principal" className="links flex gap-7 max-md:hidden">
        {ELOS.map(([nome, para]) => (
          <Link
            key={para}
            href={para}
            className="py-2 font-semibold whitespace-nowrap underline-offset-6 hover:underline"
          >
            {nome}
          </Link>
        ))}
      </nav>
      <details ref={menu} className="menu md:hidden">
        <summary className="grid min-h-11 cursor-pointer list-none place-items-center font-semibold [&::-webkit-details-marker]:hidden">
          Menu
        </summary>
        <nav
          aria-label="Principal"
          className="absolute top-12 left-1/2 z-1 grid w-56 -translate-x-1/2 rounded-3xl bg-tinta p-3 text-papel"
          onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}
        >
          {ELOS.map(([nome, para]) => (
            <Link
              key={para}
              href={para}
              className="rounded-2xl px-4 py-3 font-semibold active:bg-carvao2"
            >
              {nome}
            </Link>
          ))}
        </nav>
      </details>
      <div ref={botao} className="viaja">
        <Link
          href="/monte"
          className={`botao ${fundo === 'solido' ? 'bg-tinta text-papel hover:bg-tomate2' : 'bg-farinha text-tomate2 hover:bg-queijo hover:text-carvao'}`}
        >
          <span>Personalize a sua pizza</span>
          <span className="curto opacity-0" aria-hidden="true">
            Monte a sua
          </span>
        </Link>
      </div>
    </header>
  );
}
