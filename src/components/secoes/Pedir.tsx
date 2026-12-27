'use client';

import { useRef } from 'react';
import { misto, suave, trecho, useCena } from '@/lib/cena';
import { servicos } from '@/dados';
import { linkWhatsApp } from '@/lib/links';
import { Icone3D } from '@/components/comuns/Icone3D';

/** A pizza cai na caixa e a tampa fecha, ao lado das três formas de receber. */
export function Pedir() {
  const raiz = useRef<HTMLElement>(null);
  useCena(
    raiz,
    ({ p, A }) => {
      const s = raiz.current!;
      const um = (c: string) => s.querySelector<HTMLElement>(c)!;
      const c = trecho(p, 0.04, 0.4);
      const cai = c * c;
      um('.dentro').style.transform =
        `translate3d(0,${(-(1 - cai) * A * 0.95).toFixed(1)}px,0) rotate(${(1 - c) * -160}deg) scale(${misto(1.3, 0.86, cai)})`;
      const bate = Math.sin(Math.PI * trecho(p, 0.4, 0.48));
      um('.fundo').style.transform = `scale(${1 + bate * 0.02},${1 - bate * 0.02})`;
      const f = suave(trecho(p, 0.5, 0.86));
      um('.tampa').style.transform =
        `perspective(2800px) rotateX(${misto(101, 0, f).toFixed(2)}deg)`;
      um('.tampa .dizer').style.opacity = f > 0.5 ? '1' : '0';
    },
    1,
  );
  return (
    <section ref={raiz} id="pedir" className="cena caixa" aria-labelledby="t-pedir">
      <div className="palco">
        <div className="folha grid h-full grid-cols-[minmax(0,6fr)_minmax(0,5fr)] items-center gap-x-[clamp(40px,7vw,120px)] max-md:grid-cols-1 max-md:gap-y-12 max-md:pt-10 max-md:pb-secao">
          <div className="grid place-items-center">
            <div className="fundo relative mt-[12svh] aspect-square w-[min(100%,58svh)] max-md:w-[min(74vw,440px)]">
              <img
                src="/img/caixa.webp"
                alt=""
                width={1000}
                height={1000}
                loading="lazy"
                className="absolute inset-0 size-full max-w-none"
              />
              <img
                src="/img/pizza-margherita.webp"
                alt=""
                width={1000}
                height={1000}
                loading="lazy"
                className="dentro absolute inset-0 size-full max-w-none"
              />
              <div className="tampa papelao absolute inset-0 grid origin-top place-items-center">
                <span
                  className="dizer font-titulo text-[clamp(1.5rem,3.4vw,3.25rem)] tracking-[-0.045em] text-tinta/85"
                  aria-hidden="true"
                >
                  Forneria
                </span>
              </div>
            </div>
          </div>
          <div className="relative">
            <h2 id="t-pedir" className="fino">
              Em casa ou aqui
            </h2>
            <ul className="mt-[clamp(20px,5svh,48px)] grid gap-[clamp(14px,3.4svh,32px)]">
              {servicos.map((f, i) => (
                <li
                  key={f.icone}
                  className="grid grid-cols-[clamp(56px,7vw,92px)_1fr] items-start gap-x-6 max-md:gap-x-4"
                >
                  <Icone3D id={f.icone} atraso={i * 1.2} />
                  <div>
                    <h3 className="fino3">{f.nome}</h3>
                    <p className="mt-1.5 max-w-md text-cinza ">{f.texto}</p>
                    <a
                      href={linkWhatsApp(f.msg)}
                      target="_blank"
                      rel="noopener"
                      className="elo-fino"
                    >
                      {f.acao}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
