'use client';

import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { favoritos, type Favorito } from '@/dados';
import { linkFavorito } from '@/lib/links';
import { precoReceita, reais } from '@/lib/pizza';

const N = favoritos.length;
const SAIDA = [0.23, 1, 0.32, 1] as const;
const mod = (v: number) => ((v % N) + N) % N;
/** Distância com sinal até o centro, dando a volta pelo lado mais curto. */
const volta = (v: number) => mod(v + N / 2) - N / 2;

/** Carrossel em que as pizzas chegam rolando, como rodas, e a cor da seção acompanha o sabor. */
export function Favoritos() {
  const [alvo, setAlvo] = useState(0); // cresce sem limite; o índice é alvo mod N
  const pos = useMotionValue(0);
  const palco = useRef<HTMLDivElement>(null);
  const visto = useInView(palco, { once: true, amount: 0.25 });
  const [medida, setMedida] = useState({ passo: 720, dia: 480 });
  const reduz = useReducedMotion();
  const indice = mod(alvo);
  const atual = favoritos[indice]!;
  const escuro = atual.texto === 'escuro';

  useEffect(() => {
    const el = palco.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth,
        h = el.clientHeight;
      const dia = w <= 900 ? Math.min(w * 0.8, h * 0.78) : Math.min(w * 0.4, h * 0.82);
      setMedida({ dia, passo: w <= 900 ? w * 0.88 : Math.max(w * 0.46, dia * 1.12) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const ir = (novo: number, velocidade = 0) => {
    setAlvo(novo);
    if (reduz) pos.set(novo);
    else animate(pos, novo, { type: 'spring', duration: 0.95, bounce: 0.14, velocity: velocidade });
  };
  const inicio = useRef(0);
  const arrastou = useRef(false);

  return (
    <section
      id="favoritos"
      aria-labelledby="t-favoritos"
      className={`relative flex min-h-[max(100svh,720px)] flex-col overflow-hidden pt-22 transition-colors duration-500 ${escuro ? 'text-carvao' : 'text-farinha'}`}
      style={{ backgroundColor: atual.fundo }}
    >
      <h2
        id="t-favoritos"
        className="relative z-20 px-margem text-center text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)]"
      >
        Os favoritos da casa
      </h2>

      <motion.div
        ref={palco}
        className="relative min-h-0 flex-1 cursor-grab touch-pan-y select-none active:cursor-grabbing"
        onPanStart={() => {
          inicio.current = pos.get();
          arrastou.current = true;
        }}
        onPan={(_, i) => pos.set(inicio.current - i.offset.x / medida.passo)}
        onPanEnd={(_, i) => {
          const solto = pos.get() - (i.velocity.x / medida.passo) * 0.18;
          ir(
            Math.round(Math.max(inicio.current - 2, Math.min(inicio.current + 2, solto))),
            -i.velocity.x / medida.passo,
          );
          setTimeout(() => {
            arrastou.current = false;
          }, 0);
        }}
      >
        <Palavra nome={atual.nome} />
        {favoritos.map((f, i) => (
          <Item
            key={f.id}
            f={f}
            i={i}
            pos={pos}
            medida={medida}
            visto={visto}
            ativo={i === indice && visto}
            aoClicar={() => {
              if (!arrastou.current && i !== indice) ir(alvo + Math.round(volta(i - alvo)));
            }}
          />
        ))}
      </motion.div>

      <div className="relative z-20 mx-auto grid w-full max-w-5xl grid-cols-[56px_1fr_56px] items-center gap-2 px-margem pb-7">
        <Seta lado="anterior" aoClicar={() => ir(alvo - 1)} />
        <div className="grid items-center gap-x-10 gap-y-4 text-center md:grid-cols-[1fr_auto] md:text-left">
          <div aria-live="polite">
            <motion.div
              key={atual.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: SAIDA }}
            >
              <h3>
                {atual.nome}, {reais(precoReceita(atual.receita, 'grande'))}
              </h3>
              <p className="mt-1.5 min-h-[3em] text-balance md:min-h-0">
                {atual.frase} Grande, 35 cm.
              </p>
            </motion.div>
          </div>
          <div className="flex items-center justify-center gap-6 max-md:flex-col max-md:gap-1">
            <a
              href={linkFavorito(atual)}
              target="_blank"
              rel="noopener"
              className={`botao ${escuro ? 'bg-carvao text-farinha' : 'bg-farinha text-carvao'}`}
            >
              Pedir {atual.nome}
            </a>
            <Link href={`/monte?sabor=${atual.id}`} className="elo flex min-h-11 items-center">
              Mudar do meu jeito
            </Link>
          </div>
        </div>
        <Seta lado="próxima" aoClicar={() => ir(alvo + 1)} />
      </div>
      <div className="relative z-20 flex justify-center gap-1 pb-6">
        {favoritos.map((f, i) => (
          <button
            key={f.id}
            type="button"
            aria-label={`Ver ${f.nome}`}
            aria-current={i === indice}
            onClick={() => ir(alvo + Math.round(volta(i - alvo)))}
            className="grid size-11 place-items-center"
          >
            <img
              src={`/img/pizza-${f.id}.webp`}
              alt=""
              width={36}
              height={36}
              loading="lazy"
              className={`size-9 transition-transform duration-300 ease-saida ${i === indice ? 'scale-125' : 'scale-75'}`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

function Palavra({ nome }: { nome: string }) {
  return (
    <p
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[1%] flex justify-center font-titulo leading-none tracking-[-0.045em] whitespace-nowrap max-md:top-[2%]"
      style={{ fontSize: `min(${(122 / nome.length).toFixed(2)}vw, 27svh)` }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={nome}
          className="flex"
          initial="entra"
          animate="fica"
          exit="sai"
          transition={{ staggerChildren: 0.028 }}
        >
          {[...nome].map((l, i) => (
            <span key={i} className="overflow-clip pb-[.18em]">
              <motion.span
                className="block whitespace-pre"
                variants={{
                  entra: { y: '120%', rotate: 10 },
                  fica: { y: '0%', rotate: 0, transition: { duration: 0.6, ease: SAIDA } },
                  sai: { y: '-120%', transition: { duration: 0.16, ease: SAIDA } },
                }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </motion.span>
      </AnimatePresence>
    </p>
  );
}

/** Onde cada ingrediente solto para, em diâmetros da pizza a partir do centro dela. */
const CANTOS = [
  { x: -0.62, y: -0.2, g: -30, t: 0.2 },
  { x: 0.61, y: -0.25, g: 24, t: 0.17 },
  { x: 0.63, y: 0.2, g: 60, t: 0.15 },
  { x: -0.6, y: 0.24, g: 110, t: 0.14 },
];

function Item({
  f,
  i,
  pos,
  medida: { passo, dia },
  visto,
  ativo,
  aoClicar,
}: {
  f: Favorito;
  i: number;
  pos: MotionValue<number>;
  medida: { passo: number; dia: number };
  visto: boolean;
  ativo: boolean;
  aoClicar: () => void;
}) {
  const lugar = useTransform(pos, (p) => {
    const d = volta(i - p),
      m = Math.abs(d);
    return `translate(-50%, 0) translate3d(${(d * passo).toFixed(1)}px, ${(Math.min(m, 1.5) ** 2 * 9).toFixed(2)}%, 0) scale(${Math.max(0.6, 1 - m * 0.16).toFixed(3)})`;
  });
  // rola sem patinar: o giro é a distância percorrida dividida pelo raio
  const giro = useTransform(pos, (p) => ((volta(i - p) * passo) / (dia / 2)) * (180 / Math.PI));
  const zIndex = useTransform(pos, (p) => 10 - Math.round(Math.abs(volta(i - p)) * 2));
  const visibility = useTransform(pos, (p) =>
    Math.abs(volta(i - p)) > 1.9 ? 'hidden' : 'visible',
  );
  return (
    <motion.div
      className="absolute bottom-[4%] left-1/2"
      style={{ width: dia, height: dia, transform: lugar, zIndex, visibility }}
      onClick={aoClicar}
    >
      <div className="absolute inset-[3%] top-[8%] rounded-full bg-black/45 blur-2xl" />
      <motion.div
        className="relative size-full"
        initial={{ opacity: 0, scale: 0.6, rotate: -140 }}
        animate={visto ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={{
          type: 'spring',
          duration: 1.1,
          bounce: 0.2,
          delay: Math.abs(volta(i)) * 0.08,
        }}
      >
        <motion.img
          src={`/img/pizza-${f.id}.webp`}
          alt={`Pizza ${f.nome}`}
          width={1000}
          height={1000}
          loading="lazy"
          draggable={false}
          style={{ rotate: giro }}
          className="size-full max-w-none"
        />
      </motion.div>
      {f.soltos.map((s, n) => {
        const c = CANTOS[n]!;
        return (
          <motion.img
            key={n}
            src={`/img/peca-${s}.webp`}
            alt=""
            loading="lazy"
            draggable={false}
            className="pointer-events-none absolute top-1/2 left-1/2 max-w-none max-md:hidden"
            style={{
              width: dia * c.t,
              height: dia * c.t,
              marginLeft: (-dia * c.t) / 2,
              marginTop: (-dia * c.t) / 2,
            }}
            initial={false}
            animate={
              ativo
                ? { x: c.x * dia, y: c.y * dia, rotate: c.g, scale: 1, opacity: 1 }
                : {
                    x: c.x * dia * 0.4,
                    y: c.y * dia * 0.4,
                    rotate: c.g - 160,
                    scale: 0.3,
                    opacity: 0,
                  }
            }
            transition={
              ativo
                ? { type: 'spring', duration: 0.9, bounce: 0.4, delay: 0.42 + n * 0.06 }
                : { duration: 0.18 }
            }
          />
        );
      })}
    </motion.div>
  );
}

function Seta({ lado, aoClicar }: { lado: 'anterior' | 'próxima'; aoClicar: () => void }) {
  return (
    <button
      type="button"
      onClick={aoClicar}
      aria-label={lado === 'anterior' ? 'Pizza anterior' : 'Próxima pizza'}
      className="grid size-14 place-items-center rounded-full bg-current/12 transition-transform duration-150 ease-saida active:scale-90"
    >
      <svg
        viewBox="0 0 24 24"
        className={`size-7 ${lado === 'anterior' ? 'rotate-180' : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 12h16M13 5l7 7-7 7" />
      </svg>
    </button>
  );
}
