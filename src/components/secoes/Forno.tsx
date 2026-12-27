'use client';

import { useRef } from 'react';
import { misto, suave, trecho, useCena } from '@/lib/cena';

/** A boca do forno se abre com a rolagem até tomar a tela inteira: o único momento escuro da página. */
export function Forno() {
  const raiz = useRef<HTMLElement>(null);
  useCena(
    raiz,
    ({ p, L, A, celular }) => {
      const s = raiz.current!;
      const um = (c: string) => s.querySelector<HTMLElement>(c)!;
      const a = suave(trecho(p, 0.08, 0.6));
      const larg = misto(celular ? L * 0.72 : Math.min(L * 0.32, A * 0.62), L, a);
      const alt = misto(celular ? A * 0.46 : A * 0.52, A, a);
      const lado = (L - larg) / 2,
        base = misto(A * 0.1, 0, a);
      const arco = (larg / 2) * (1 - trecho(a, 0.55, 1));
      um('.boca').style.clipPath =
        `inset(${(A - alt - base).toFixed(1)}px ${lado.toFixed(1)}px ${base.toFixed(1)}px ${lado.toFixed(1)}px round ${arco.toFixed(1)}px ${arco.toFixed(1)}px 0 0)`;
      um('.boca img').style.transform =
        `translateY(${misto(celular ? 6 : 9, celular ? -4 : -7, a)}%) scale(${misto(celular ? 1.06 : 1, 1.18, a)})`;
      const t = um('.antes');
      t.style.opacity = String(1 - trecho(p, 0.1, 0.26));
      t.style.transform = `translate3d(0,${-trecho(p, 0.08, 0.34) * A * 0.08}px,0)`;
      const d = suave(trecho(p, 0.56, 0.74));
      const x = um('.depois');
      x.style.opacity = String(d);
      x.style.transform = `translate3d(0,${(1 - d) * 40}px,0)`;
    },
    1,
  );
  return (
    <section ref={raiz} id="forno" className="cena forno" aria-labelledby="t-forno">
      <div className="palco">
        <div className="antes absolute inset-x-margem top-[max(13svh,104px)] text-center">
          <h2 id="t-forno" className="fino">
            Lenha, pedra e fogo
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-cinza">
            O forno é aceso todas as tardes e fica assim até a última pizza.
          </p>
        </div>
        <div className="boca">
          <img
            src="/img/foto-forno.webp"
            alt="Pizza assando no chão de pedra do forno, com a lenha em chamas atrás"
            loading="lazy"
          />
        </div>
        <div className="depois absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent pt-40 pb-[clamp(32px,5vw,64px)] text-papel">
          <div className="folha flex items-end justify-between gap-6 max-md:flex-col max-md:items-start max-md:gap-3">
            <p className="fino">
              <span className="inline-block">430 °C,</span>{' '}
              <span className="inline-block">90 segundos</span>
            </p>
            <p className="max-w-sm">
              É o tempo de a borda crescer, o queijo derreter e a base tostar direto na pedra.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
