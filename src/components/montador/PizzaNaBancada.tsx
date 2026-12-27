'use client';

import { motion } from 'motion/react';
import { useMemo } from 'react';
import {
  coberturas,
  massas,
  molhos,
  tamanhos,
  type MassaId,
  type MolhoId,
  type TamanhoId,
} from '@/dados';
import { lugares, naMetade, type Alvo, type Item } from '@/lib/pizza';

export type Fase = 'bancada' | 'forno' | 'pronta';
/** Quanto tempo a pizza fica no forno, em ms. */
export const ASSA = 2600;

interface Props {
  tamanho: TamanhoId;
  massa: MassaId;
  molho: MolhoId;
  mucarela: boolean;
  itens: Item[];
  alvo: Alvo;
  fase: Fase;
  aoEscolherAlvo: (alvo: Alvo) => void;
}

/** A pizza em camadas: cada escolha cai sobre ela, e tocar numa metade a seleciona. */
export function PizzaNaBancada({
  tamanho,
  massa,
  molho,
  mucarela,
  itens,
  alvo,
  fase,
  aoEscolherAlvo,
}: Props) {
  const t = tamanhos[tamanho];
  const pecas = useMemo(
    () =>
      itens.map((item) => ({
        item,
        lista: lugares(item.id)
          .map((l, i) => ({ l, i }))
          .filter(({ l }) => naMetade(l, item)),
      })),
    [itens],
  );
  const nomes = itens.map((i) => coberturas[i.id].nome.toLowerCase()).join(', ');

  return (
    <motion.div
      className="relative aspect-square h-full max-h-[min(100%,42vw)] max-md:max-h-[92vw]"
      initial={false}
      animate={{
        scale: t.escala * (fase === 'forno' ? 0.82 : 1),
        rotate: fase === 'pronta' ? 0 : fase === 'forno' ? 26 : 0,
      }}
      transition={
        fase === 'forno'
          ? { duration: ASSA / 1000, ease: 'easeInOut' }
          : { type: 'spring', duration: 0.7, bounce: 0.3 }
      }
    >
      <div className="absolute inset-[4%] top-[9%] rounded-full bg-black/50 blur-2xl" />
      <div
        className={`camadas ${fase === 'forno' ? 'fogo-vivo' : ''}`}
        role="img"
        aria-label={`Pizza ${t.nome.toLowerCase()}, massa ${massas[massa].nome.toLowerCase()}, molho ${molhos[molho].nome.toLowerCase()}${mucarela ? ', muçarela' : ''}${nomes ? `, ${nomes}` : ''}`}
      >
        <img
          key={massa}
          className="assenta inset-0 size-full"
          src={`/img/massa-${massa}.webp`}
          alt=""
          draggable={false}
        />
        <img
          key={molho}
          className="espalha inset-[11%] size-[78%]"
          src={`/img/molho-${molho}.webp`}
          alt=""
          draggable={false}
        />
        {mucarela && (
          <img
            className="derrete inset-[13%] size-[74%]"
            src="/img/mucarela.webp"
            alt=""
            draggable={false}
          />
        )}
        {pecas.flatMap(({ item, lista }) =>
          lista.map(({ l, i }) => {
            const tam = coberturas[item.id].tam * 100;
            return (
              <span
                key={`${item.id}-${i}`}
                className="peca"
                style={{
                  width: `${tam}%`,
                  height: `${tam}%`,
                  left: `${50 + l.x * 100 - tam / 2}%`,
                  top: `${50 + l.y * 100 - tam / 2}%`,
                }}
              >
                <span className="cai block size-full" style={{ animationDelay: `${i * 26}ms` }}>
                  <img
                    src={`/img/peca-${item.id}.webp`}
                    alt=""
                    draggable={false}
                    style={{ transform: `rotate(${l.giro}deg) scale(${l.escala})` }}
                  />
                </span>
              </span>
            );
          }),
        )}
        {fase === 'pronta' &&
          Array.from({ length: t.fatias / 2 }, (_, i) => (
            <span
              key={i}
              className="absolute top-1/2 left-[1%] h-[.45%] w-[98%] -translate-y-1/2"
              style={{ rotate: `${(360 / t.fatias) * i + 12}deg` }}
            >
              <span
                className="risca block size-full bg-[#2b0802]"
                style={{ animationDelay: `${i * 130}ms` }}
              />
            </span>
          ))}
      </div>
      {/* metades: tocar na pizza escolhe onde a próxima cobertura cai */}
      {fase === 'bancada' &&
        (['esq', 'dir'] as const).map((l) => (
          <button
            key={l}
            type="button"
            aria-label={`Montar a ${l === 'esq' ? 'metade 1, à esquerda' : 'metade 2, à direita'}`}
            aria-pressed={alvo === l}
            onClick={() => aoEscolherAlvo(alvo === l ? 'inteira' : l)}
            className={`absolute inset-y-0 w-1/2 transition-[background-color] duration-300 ${l === 'esq' ? 'left-0 rounded-l-full' : 'right-0 rounded-r-full'} ${alvo !== 'inteira' && alvo !== l ? 'bg-tomate2/60' : ''}`}
          />
        ))}
    </motion.div>
  );
}
