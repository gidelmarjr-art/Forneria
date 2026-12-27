'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  coberturaIds,
  coberturas,
  grupos,
  LIMITE,
  massaIds,
  massas,
  molhoIds,
  molhos,
  pizzas,
  tamanhoIds,
  tamanhos,
  type CoberturaId,
  type MassaId,
  type MolhoId,
  type TamanhoId,
} from '@/dados';
import { linkPizza } from '@/lib/links';
import { precoItem, precoPizza, reais, type Alvo, type Item } from '@/lib/pizza';
import { Cartao } from './Cartao';
import { Disco } from './Disco';
import { Grupo } from './Grupo';
import { ASSA, PizzaNaBancada, type Fase } from './PizzaNaBancada';

const ALVOS: { id: Alvo; nome: string }[] = [
  { id: 'inteira', nome: 'Inteira' },
  { id: 'esq', nome: 'Metade 1' },
  { id: 'dir', nome: 'Metade 2' },
];

export function Montador() {
  const [tamanho, setTamanho] = useState<TamanhoId>('grande');
  const [massa, setMassa] = useState<MassaId>('tradicional');
  const [molho, setMolho] = useState<MolhoId>('tomate');
  const [mucarela, setMucarela] = useState(true);
  const [itens, setItens] = useState<Item[]>([]);
  const [alvo, setAlvo] = useState<Alvo>('inteira');
  const [fase, setFase] = useState<Fase>('bancada');
  const [aviso, setAviso] = useState(
    'Escolha as coberturas. Para duas receitas, monte uma metade de cada vez.',
  );
  const reduz = useReducedMotion();
  const palco = useRef<HTMLElement>(null);

  // vindo dos favoritos ou do cardápio, a receita já chega na bancada
  useEffect(() => {
    const pedido = new URLSearchParams(location.search);
    const f = pizzas.find((x) => x.id === pedido.get('sabor'));
    if (!f) return;
    const tam = tamanhoIds.find((x) => x === pedido.get('tamanho'));
    if (tam) setTamanho(tam);
    setMolho(f.receita.molho);
    setMucarela(!f.receita.semQueijo);
    setItens(f.receita.coberturas.map((id) => ({ id, esq: true, dir: true })));
    setAviso(`Receita da ${f.nome} na bancada. Agora mude o que quiser.`);
  }, []);

  useEffect(() => {
    if (fase !== 'forno') return;
    const t = setTimeout(
      () => {
        setFase('pronta');
        setAviso('Pronta! Agora é só pedir.');
      },
      reduz ? 300 : ASSA,
    );
    return () => clearTimeout(t);
  }, [fase, reduz]);

  /** Toda mudança tira a pizza do forno. */
  const mexer = (texto: string) => {
    setFase('bancada');
    setAviso(texto);
  };
  const em = (item: Item | undefined, a: Alvo) =>
    !!item && (a === 'inteira' ? item.esq && item.dir : item[a]);
  const usados = (lado: 'esq' | 'dir') => itens.filter((i) => i[lado]).length;
  const onde = alvo === 'inteira' ? '' : alvo === 'esq' ? ' na metade 1' : ' na metade 2';

  const alternar = (id: CoberturaId) => {
    const nome = coberturas[id].nome;
    const atual = itens.find((i) => i.id === id);
    if (em(atual, alvo)) {
      const novo = alvo === 'inteira' ? null : { ...atual!, [alvo]: false };
      setItens(
        novo && (novo.esq || novo.dir)
          ? itens.map((i) => (i.id === id ? novo : i))
          : itens.filter((i) => i.id !== id),
      );
      return mexer(`${nome} saiu${onde}.`);
    }
    const lados = alvo === 'inteira' ? (['esq', 'dir'] as const) : ([alvo] as const);
    if (lados.some((l) => !atual?.[l] && usados(l) >= LIMITE))
      return setAviso(
        `Cabem ${LIMITE} coberturas em cada metade. Tire uma para pôr ${nome.toLowerCase()}.`,
      );
    const novo: Item = { id, esq: atual?.esq ?? false, dir: atual?.dir ?? false };
    lados.forEach((l) => {
      novo[l] = true;
    });
    setItens(atual ? itens.map((i) => (i.id === id ? novo : i)) : [...itens, novo]);
    mexer(`${nome}${onde || ' na pizza'}.`);
  };
  const limpar = () => {
    setItens([]);
    setAlvo('inteira');
    mexer('Bancada limpa.');
  };
  const assar = () => {
    setFase('forno');
    setAviso('No forno, a 430 °C.');
    if (innerWidth <= 900) palco.current?.scrollIntoView({ block: 'start' });
  };

  const t = tamanhos[tamanho];
  const total = precoPizza(tamanho, massa, itens);

  return (
    <main id="conteudo" className="grid grid-cols-2 max-md:block">
      <section
        ref={palco}
        aria-label="Sua pizza"
        className="sticky top-0 z-10 h-svh overflow-hidden bg-tomate text-farinha max-md:h-[56svh]"
      >
        <motion.img
          src="/img/foto-forno.webp"
          alt=""
          className="absolute inset-0 size-full origin-top object-cover"
          initial={false}
          animate={{ opacity: fase === 'forno' ? 1 : 0, scale: fase === 'forno' ? 2 : 1.7 }}
          transition={{
            opacity: { duration: 0.5 },
            scale: { duration: fase === 'forno' ? ASSA / 1000 : 0.4, ease: 'easeOut' },
          }}
        />
        <div className="absolute inset-x-margem top-20 bottom-34 grid place-items-center max-md:top-16 max-md:bottom-26">
          <PizzaNaBancada
            tamanho={tamanho}
            massa={massa}
            molho={molho}
            mucarela={mucarela}
            itens={itens}
            alvo={alvo}
            fase={fase}
            aoEscolherAlvo={setAlvo}
          />
        </div>
        <div className="absolute inset-x-margem bottom-7 flex items-end justify-between gap-4 max-md:bottom-3 max-md:items-center">
          <div>
            <p className="font-titulo text-[clamp(1.75rem,1rem+3vw,4rem)] leading-none tracking-[-0.04em] tabular-nums">
              {reais(total)}
            </p>
            <p className="mt-1.5 text-peq font-semibold">
              {t.nome}, {t.medida}
              <span className="max-md:hidden">, {t.fatias} fatias</span>
            </p>
          </div>
          <div className="flex items-center gap-5 max-lg:flex-col-reverse max-lg:items-end max-lg:gap-0">
            {fase === 'pronta' ? (
              <button
                type="button"
                className="elo min-h-11"
                onClick={() => mexer('De volta à bancada. Mude o que quiser.')}
              >
                Mudar algo
              </button>
            ) : (
              <button
                type="button"
                className="elo min-h-11 disabled:invisible max-lg:disabled:hidden"
                disabled={!itens.length || fase === 'forno'}
                onClick={limpar}
              >
                Recomeçar
              </button>
            )}
            {fase === 'pronta' ? (
              <a
                className="botao max-md:min-h-12 max-md:px-6 bg-queijo text-carvao hover:bg-farinha"
                href={linkPizza(tamanho, massa, molho, mucarela, itens)}
                target="_blank"
                rel="noopener"
              >
                Pedir no WhatsApp
              </a>
            ) : (
              <button
                type="button"
                className="botao max-md:min-h-12 max-md:px-6 bg-farinha text-tomate2 hover:bg-queijo hover:text-carvao disabled:pointer-events-none"
                disabled={fase === 'forno'}
                onClick={assar}
              >
                {fase === 'forno' ? 'Assando' : 'Levar ao forno'}
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="bg-farinha px-margem pt-24 pb-24 max-md:pt-8">
        <h1 className="text-[clamp(2.25rem,1.4rem+2.6vw,4rem)] leading-none">Monte a sua pizza</h1>
        <p role="status" className="mt-4 min-h-[3em] max-w-lg text-lead">
          {aviso}
        </p>

        <Grupo titulo="Tamanho">
          <ul className="grid grid-cols-3 gap-2.5">
            {tamanhoIds.map((id) => (
              <li key={id}>
                <Cartao
                  ativo={id === tamanho}
                  aoClicar={() => {
                    setTamanho(id);
                    mexer(
                      `Tamanho ${tamanhos[id].nome.toLowerCase()}, ${tamanhos[id].fatias} fatias.`,
                    );
                  }}
                  nome={tamanhos[id].nome}
                  nota={`${tamanhos[id].medida}, ${reais(tamanhos[id].preco)}`}
                >
                  <img
                    src="/img/pizza-margherita.webp"
                    alt=""
                    className="size-full object-contain"
                    style={{ scale: tamanhos[id].escala * (id === 'broto' ? 0.8 : 1) }}
                  />
                </Cartao>
              </li>
            ))}
          </ul>
        </Grupo>
        <Grupo titulo="Massa">
          <ul className="grid grid-cols-3 gap-2.5">
            {massaIds.map((id) => (
              <li key={id}>
                <Cartao
                  ativo={id === massa}
                  aoClicar={() => {
                    setMassa(id);
                    mexer(`Massa ${massas[id].nome.toLowerCase()}.`);
                  }}
                  nome={massas[id].nome}
                  nota={
                    massas[id].preco ? `Mais ${reais(massas[id].preco * t.fator)}` : massas[id].nota
                  }
                >
                  <img src={`/img/massa-${id}.webp`} alt="" className="size-full object-contain" />
                </Cartao>
              </li>
            ))}
          </ul>
        </Grupo>
        <Grupo titulo="Molho">
          <ul className="grid grid-cols-3 gap-2.5">
            {molhoIds.map((id) => (
              <li key={id}>
                <Cartao
                  ativo={id === molho}
                  aoClicar={() => {
                    setMolho(id);
                    mexer(`Molho ${molhos[id].nome.toLowerCase()} espalhado.`);
                  }}
                  nome={molhos[id].nome}
                  nota={molhos[id].nota}
                >
                  <img src={`/img/molho-${id}.webp`} alt="" className="size-full object-contain" />
                </Cartao>
              </li>
            ))}
          </ul>
          <label className="mt-2.5 flex min-h-18 cursor-pointer items-center gap-4 rounded-[24px] bg-farinha2 px-5 has-focus-visible:outline-3 has-focus-visible:outline-offset-3">
            <img src="/img/mucarela.webp" alt="" width={48} height={48} className="size-12" />
            <span className="grow font-semibold">Muçarela por cima do molho, inclusa</span>
            <input
              type="checkbox"
              className="peer sr-only"
              checked={mucarela}
              onChange={(e) => {
                setMucarela(e.target.checked);
                mexer(e.target.checked ? 'Muçarela derretendo.' : 'Sem muçarela.');
              }}
            />
            <span
              aria-hidden="true"
              className="flex h-8 w-14 shrink-0 rounded-full bg-carvao/30 p-1 transition-colors duration-200 peer-checked:bg-manjericao peer-checked:*:translate-x-6"
            >
              <span className="size-6 rounded-full bg-farinha transition-transform duration-200 ease-saida" />
            </span>
          </label>
        </Grupo>

        <section aria-labelledby="t-cobertura" className="mt-12">
          <h2 id="t-cobertura" className="text-h3">
            Cobertura
          </h2>
          <div className="sticky top-0 z-10 -mx-2 mt-3 bg-farinha px-2 py-2.5 max-md:top-[56svh]">
            <div
              role="group"
              aria-label="Onde pôr a cobertura"
              className="grid grid-cols-3 gap-1 rounded-full bg-farinha2 p-1.5"
            >
              {ALVOS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={alvo === a.id}
                  onClick={() => setAlvo(a.id)}
                  className={`flex min-h-12 items-center justify-center gap-2.5 rounded-full font-semibold transition-colors duration-200 ${alvo === a.id ? 'bg-carvao text-farinha' : 'hover:bg-farinha'}`}
                >
                  <Disco esq={a.id !== 'dir'} dir={a.id !== 'esq'} />
                  {a.nome}
                </button>
              ))}
            </div>
          </div>
          {grupos.map((g) => (
            <div key={g.id} className="mt-6">
              <h3 className="text-lead">{g.nome}</h3>
              <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-2.5 max-md:grid-cols-3">
                {coberturaIds
                  .filter((id) => coberturas[id].grupo === g.id)
                  .map((id) => {
                    const item = itens.find((i) => i.id === id);
                    const preco = precoItem(
                      { id, esq: alvo !== 'dir', dir: alvo !== 'esq' },
                      tamanho,
                    );
                    return (
                      <li key={id}>
                        <Cartao
                          ativo={em(item, alvo)}
                          aoClicar={() => alternar(id)}
                          nome={coberturas[id].nome}
                          nota={`Mais ${reais(preco)}`}
                          marca={item && <Disco esq={item.esq} dir={item.dir} grande />}
                        >
                          <img
                            src={`/img/peca-${id}.webp`}
                            alt=""
                            loading="lazy"
                            className="size-full object-contain"
                          />
                        </Cartao>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
