'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import {
  acompanham,
  gruposPizza,
  pizzas,
  tamanhoIds,
  tamanhos,
  type Pizza,
  type TamanhoId,
} from '@/dados';
import { linkCardapio } from '@/lib/links';
import { precoReceita, reais } from '@/lib/pizza';
import { Surge } from '@/components/comuns/Movimento';
import { PizzaServida } from '@/components/comuns/PizzaServida';

const SAIDA = [0.23, 1, 0.32, 1] as const;

/** O cardápio inteiro. Escolher um nome mostra a pizza; escolher o tamanho troca todos os preços. */
export function Cardapio() {
  const [tamanho, setTamanho] = useState<TamanhoId>('grande');
  const [aberta, setAberta] = useState('margherita');
  // no celular cada sabor tem a sua gaveta: abrir um não fecha o outro, para a lista não pular sob o dedo
  const [gavetas, setGavetas] = useState<Record<string, boolean>>({});
  const atual = pizzas.find((p) => p.id === aberta)!;
  const t = tamanhos[tamanho];

  return (
    <section id="cardapio" aria-labelledby="t-cardapio" className="bg-papel py-secao text-tinta">
      <div className="folha grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-x-[clamp(40px,8vw,140px)] max-md:grid-cols-1">
        <div className="self-start md:sticky md:top-[max(96px,calc(50svh-354px))]">
          <Surge>
            <h2 id="t-cardapio" className="fino">
              Cardápio
            </h2>
          </Surge>
          <Surge atraso={0.08}>
            <p className="mt-5 max-w-sm text-cinza">
              Doze pizzas de fermentação longa, assadas na lenha. Escolha uma para ver de perto.
            </p>
            <fieldset className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <legend className="sr-only">Tamanho</legend>
              <div className="flex rounded-full bg-papel2 p-1">
                {tamanhoIds.map((id) => (
                  <label key={id} className="cursor-pointer">
                    <input
                      type="radio"
                      name="tamanho"
                      value={id}
                      checked={id === tamanho}
                      onChange={() => setTamanho(id)}
                      className="peer sr-only"
                    />
                    <span className="flex min-h-11 items-center rounded-full px-5 font-medium transition-colors duration-200 peer-checked:bg-tinta peer-checked:text-papel peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2">
                      {tamanhos[id].nome}
                    </span>
                  </label>
                ))}
              </div>
              <p className="text-peq text-cinza" aria-live="polite">
                {t.medida}, {t.fatias} fatias
              </p>
            </fieldset>
          </Surge>
          <div className="max-md:hidden">
            <div className="relative mt-9 aspect-square w-[clamp(180px,calc(100svh-500px),min(100%,46svh))]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={atual.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, rotate: -40, scale: 0.94 }}
                  animate={{ opacity: 1, rotate: 0, scale: t.escala }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.8, ease: SAIDA }}
                >
                  <PizzaServida pizza={atual} />
                </motion.div>
              </AnimatePresence>
            </div>
            <Acoes pizza={atual} tamanho={tamanho} className="mt-7" />
          </div>
        </div>

        <div className="grid gap-14 max-md:mt-14 max-md:gap-12">
          {gruposPizza.map((g) => (
            <Surge key={g.id}>
              <h3 className="fino3 mb-4">{g.nome}</h3>
              <ul className="grid gap-0.5">
                {pizzas
                  .filter((p) => p.grupo === g.id)
                  .map((p) => {
                    const ativa = p.id === aberta;
                    return (
                      <li key={p.id} className="prato" data-aberto={gavetas[p.id] ? '' : undefined}>
                        <button
                          type="button"
                          aria-pressed={ativa}
                          onClick={() => {
                            setGavetas((g) => ({ ...g, [p.id]: !g[p.id] }));
                            setAberta(p.id);
                          }}
                          className={`-mx-5 grid w-[calc(100%+40px)] grid-cols-[1fr_auto] gap-x-6 rounded-2xl px-5 py-3.5 text-left transition-colors duration-200 max-md:-mx-3 max-md:w-[calc(100%+24px)] max-md:px-3 ${ativa ? 'md:bg-papel2' : 'hover:bg-papel2/60'}`}
                        >
                          <span className="text-[1.1875rem] font-medium tracking-[-0.01em]">
                            {p.nome}
                          </span>
                          <span className="text-[1.1875rem] tabular-nums">
                            {reais(precoReceita(p.receita, tamanho))}
                          </span>
                          <span className="col-span-2 mt-0.5 max-w-[34em] pr-12 text-cinza">
                            {p.frase}
                          </span>
                        </button>
                        <div className="abre md:hidden">
                          <div>
                            <div className="mx-auto w-[min(76vw,340px)] py-5">
                              {p.id in gavetas && <PizzaServida pizza={p} />}
                            </div>
                            <Acoes
                              pizza={p}
                              tamanho={tamanho}
                              semNome
                              className="justify-center pb-6"
                            />
                          </div>
                        </div>
                      </li>
                    );
                  })}
              </ul>
            </Surge>
          ))}
        </div>
      </div>

      <div className="folha mt-[clamp(72px,8vw,128px)] grid grid-cols-3 gap-x-[clamp(32px,6vw,96px)] gap-y-12 max-md:grid-cols-1">
        {acompanham.map((g, i) => (
          <Surge key={g.nome} atraso={i * 0.08}>
            <h3 className="fino3 mb-5">{g.nome}</h3>
            <ul className="grid gap-4">
              {g.itens.map((x) => (
                <li key={x.nome} className="grid grid-cols-[1fr_auto] gap-x-6">
                  <span className="font-medium">{x.nome}</span>
                  <span className="tabular-nums">{reais(x.preco)}</span>
                  <span className="col-span-2 text-cinza">{x.frase}</span>
                </li>
              ))}
            </ul>
          </Surge>
        ))}
      </div>
    </section>
  );
}

function Acoes({
  pizza,
  tamanho,
  semNome,
  className = '',
}: {
  pizza: Pizza;
  tamanho: TamanhoId;
  semNome?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-x-7 gap-y-2 ${className}`}>
      <a href={linkCardapio(pizza, tamanho)} target="_blank" rel="noopener" className="botao-tinta">
        Pedir {semNome ? 'esta pizza' : pizza.nome}
      </a>
      <Link href={`/monte?sabor=${pizza.id}&tamanho=${tamanho}`} className="elo-fino">
        Mudar a receita
      </Link>
    </div>
  );
}
