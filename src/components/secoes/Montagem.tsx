'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { coberturaIds, coberturas, tamanhoIds, tamanhos, type CoberturaId } from '@/dados';
import { lim, mola, saida, trecho, useCena } from '@/lib/cena';
import { lugares, naMetade, reais } from '@/lib/pizza';

/** Meio a meio de demonstração: calabresa de um lado, parma do outro. */
const RECEITA: { id: CoberturaId; esq: boolean; dir: boolean }[] = [
  { id: 'calabresa', esq: true, dir: false },
  { id: 'cebola', esq: true, dir: false },
  { id: 'azeitona', esq: true, dir: false },
  { id: 'tomate', esq: false, dir: true },
  { id: 'parma', esq: false, dir: true },
  { id: 'rucula', esq: false, dir: true },
];
const PECAS = RECEITA.flatMap((r) =>
  lugares(r.id)
    .filter((l) => naMetade(l, r))
    .map((l) => ({ id: r.id, ...l })),
);

const PASSOS = [
  { nome: 'Massa', texto: 'Tradicional, integral ou com borda recheada, em três tamanhos.' },
  { nome: 'Molho', texto: 'Tomate pelado, branco ou pesto, espalhado de concha.' },
  { nome: 'Queijo', texto: 'Muçarela derretida cobrindo tudo. Dá para tirar também.' },
  {
    nome: 'Cobertura',
    texto: `${coberturaIds.length} opções, na pizza inteira ou uma receita em cada metade.`,
  },
];
const COMECO = [0, 0.08, 0.28, 0.44];

export function Montagem() {
  const raiz = useRef<HTMLElement>(null);
  const agora = useRef(-1);
  useCena(
    raiz,
    ({ p, t, A, celular }) => {
      const s = raiz.current!;
      const um = (c: string) => s.querySelector<HTMLElement>(c)!;
      const massa = saida(trecho(p, -0.1, 0.12));
      um('.d-massa').style.transform =
        `scale(${1.25 - massa * 0.25}) rotate(${(1 - massa) * -60}deg)`;
      const molho = saida(trecho(p, 0.07, 0.26));
      um('.d-molho').style.transform = `scale(${molho}) rotate(${(1 - molho) * -260}deg)`;
      um('.d-molho').style.opacity = String(lim(molho * 6));
      const q = saida(trecho(p, 0.28, 0.44));
      um('.d-queijo').style.transform = `scale(${0.8 + q * 0.2}) rotate(${(1 - q) * 20}deg)`;
      um('.d-queijo').style.opacity = String(q);
      const pecas = s.querySelectorAll<HTMLElement>('.peca');
      pecas.forEach((el, i) => {
        const l = PECAS[i]!;
        const de = 0.45 + (i / PECAS.length) * 0.4;
        const c = trecho(p, de, de + 0.08);
        const pouso =
          c < 0.7 ? 1.7 - (c / 0.7) ** 2 * 0.7 : 1 - Math.sin(((c - 0.7) / 0.3) * Math.PI) * 0.1;
        el.style.opacity = String(lim(c * 5));
        el.style.transform = `translate3d(0,${(-(1 - lim(c / 0.7) ** 2) * A * (celular ? 0.2 : 0.5)).toFixed(1)}px,0) rotate(${(l.giro + (1 - c) * 160).toFixed(1)}deg) scale(${(l.escala * pouso).toFixed(3)})`;
      });
      um('.d-pizza').style.transform =
        `rotate(${(Math.sin(t / 2600) * 1.2).toFixed(2)}deg) scale(${1 + mola(trecho(p, 0.93, 1)) * 0.03})`;
      const n = COMECO.reduce((a, c, i) => (p >= c - 0.02 ? i : a), 0);
      if (n !== agora.current) {
        agora.current = n;
        s.querySelectorAll('.passo').forEach((el, i) => el.classList.toggle('agora', i === n));
      }
    },
    1,
  );

  return (
    <section ref={raiz} id="montar" className="cena montagem" aria-labelledby="t-montar">
      <div className="palco">
        <div className="relative z-10 max-md:contents">
          <div className="relative z-10 max-md:order-1">
            <h2 id="t-montar" className="fino">
              Ou monte a sua
            </h2>
            <p className="mt-5 max-w-sm text-cinza max-md:mt-3">
              Inteira ou meio a meio. A pizza se forma na tela e o preço acompanha cada escolha.
            </p>
          </div>
          <ol className="passos mt-[clamp(24px,5svh,48px)] grid gap-2 max-md:order-3 max-md:mt-0">
            {PASSOS.map((s, i) => (
              <li key={s.nome} className={`passo ${i ? '' : 'agora'}`}>
                <h3 className="fino3">{s.nome}</h3>
                <div className="detalhe">
                  <p className="max-w-sm text-cinza">
                    <span className="block pt-1 pb-3">{s.texto}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className="max-md:order-4">
            <Link
              href="/monte"
              className="botao-tinta mt-[clamp(16px,4svh,36px)] max-md:mt-0 max-md:w-full"
            >
              Montar minha pizza
            </Link>
            <dl className="mt-[clamp(20px,4.5svh,44px)] flex gap-10 max-md:hidden">
              {tamanhoIds.map((id) => (
                <div key={id}>
                  <dt className="font-medium">{tamanhos[id].nome}</dt>
                  <dd className="text-peq text-cinza">
                    {tamanhos[id].medida}
                    <br />
                    desde {reais(tamanhos[id].preco)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="grid min-h-0 place-items-center max-md:order-2 max-md:flex-1">
          <div
            className="d-pizza relative w-[min(100%,74svh)] max-md:w-[min(88%,42svh,calc(100svh-425px))]"
            role="img"
            aria-label="Pizza meio a meio se montando: calabresa com cebola e azeitona de um lado, parma com rúcula e tomate do outro"
          >
            <div className="absolute inset-[4%] top-[9%] rounded-full bg-carvao/45 blur-2xl" />
            <div className="camadas">
              <img
                className="d-massa inset-0 size-full"
                src="/img/massa-tradicional.webp"
                alt=""
                loading="lazy"
              />
              <img
                className="d-molho inset-[11%] size-[78%]"
                src="/img/molho-tomate.webp"
                alt=""
                loading="lazy"
              />
              <img
                className="d-queijo inset-[13%] size-[74%]"
                src="/img/mucarela.webp"
                alt=""
                loading="lazy"
              />
              {PECAS.map((l, i) => {
                const tam = coberturas[l.id].tam * 100;
                return (
                  <img
                    key={i}
                    className="peca"
                    src={`/img/peca-${l.id}.webp`}
                    alt=""
                    loading="lazy"
                    style={{
                      width: `${tam}%`,
                      height: `${tam}%`,
                      left: `${50 + l.x * 100 - tam / 2}%`,
                      top: `${50 + l.y * 100 - tam / 2}%`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
