'use client';
import { useRef } from 'react';
import { misto, suave, trecho, useCena } from '@/lib/cena';

/** A boca do forno se abre com a rolagem até tomar a tela inteira. */
export function Forno() {
  const raiz = useRef<HTMLElement>(null);
  useCena(raiz, ({ p, L, A, celular }) => {
    const s = raiz.current!;
    const um = (c: string) => s.querySelector<HTMLElement>(c)!;
    const a = suave(trecho(p, 0.12, 0.6));
    const larg = misto(celular ? L * 0.78 : Math.min(L * 0.4, A * 0.86), L, a);
    const alt = misto(celular ? A * 0.44 : A * 0.52, A, a);
    const lado = (L - larg) / 2, base = misto(celular ? A * 0.12 : A * 0.09, 0, a);
    const arco = (larg / 2) * (1 - trecho(a, 0.55, 1));
    um('.boca').style.clipPath = `inset(${(A - alt - base).toFixed(1)}px ${lado.toFixed(1)}px ${base.toFixed(1)}px ${lado.toFixed(1)}px round ${arco.toFixed(1)}px ${arco.toFixed(1)}px 0 0)`;
    um('.boca img').style.transform = `translateY(${misto(celular ? 6 : 9, celular ? -4 : -7, a)}%) scale(${misto(celular ? 1.06 : 1, 1.18, a)})`;
    const t = um('.antes');
    t.style.opacity = String(1 - trecho(p, 0.14, 0.32));
    t.style.transform = `translate3d(0,${-trecho(p, 0.12, 0.4) * A * 0.14}px,0)`;
    const d = suave(trecho(p, 0.56, 0.74));
    const x = um('.depois');
    x.style.opacity = String(d);
    x.style.transform = `translate3d(0,${(1 - d) * 60}px,0)`;
  }, 1);
  return (
    <section ref={raiz} id="forno" className="cena forno" aria-labelledby="t-forno">
      <div className="palco">
        <div className="boca"><img src="/img/foto-forno.webp" alt="Pizza assando no chão de pedra do forno, com a lenha em chamas atrás" loading="lazy" /></div>
        <h2 id="t-forno" className="antes absolute inset-x-margem top-[13svh] text-center">Aqui o fogo é de verdade</h2>
        <div className="depois absolute inset-x-margem bottom-10 flex items-end justify-between gap-6 max-md:flex-col max-md:items-start max-md:gap-3">
          <p className="font-titulo text-[clamp(4.5rem,10.5vw,11rem)] leading-[.85] tracking-[-0.05em]">430 °C</p>
          <p className="max-w-xs pb-2 text-lead">Lenha acesa a noite toda. A pizza assa em 90 segundos, direto na pedra.</p>
        </div>
      </div>
    </section>
  );
}
