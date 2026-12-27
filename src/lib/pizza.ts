import {
  coberturas,
  massas,
  tamanhos,
  type CoberturaId,
  type MassaId,
  type TamanhoId,
} from '@/dados';

export type Lado = 'esq' | 'dir';
export type Alvo = 'inteira' | Lado;
/** Uma cobertura e as metades em que ela está. */
export interface Item {
  id: CoberturaId;
  esq: boolean;
  dir: boolean;
}

export interface Lugar {
  x: number;
  y: number;
  giro: number;
  escala: number;
}

/** Sorteio repetível: a mesma cobertura cai sempre nos mesmos lugares, no servidor e no navegador. */
function sorteio(semente: number) {
  let s = semente >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const semente = (id: string) =>
  [...id].reduce((t, c) => Math.imul(t ^ c.charCodeAt(0), 16777619), 2166136261);

const AUREO = Math.PI * (3 - Math.sqrt(5));
const RECHEIO = 0.335; // raio útil, dentro da borda, em frações do diâmetro
const guardados = new Map<CoberturaId, Lugar[]>();

/** Espalha as peças em espiral, como as sementes de um girassol: cobre tudo sem amontoar. */
export function lugares(id: CoberturaId): Lugar[] {
  const pronto = guardados.get(id);
  if (pronto) return pronto;
  const { pecas, tam } = coberturas[id];
  const s = sorteio(semente(id));
  const inicio = s() * Math.PI * 2;
  const raio = Math.min(RECHEIO, 0.4 - tam / 2);
  const feitos = Array.from({ length: pecas }, (_, i): Lugar => {
    const r = raio * Math.sqrt((i + 0.55) / pecas);
    const a = inicio + i * AUREO + (s() - 0.5) * 0.35;
    // arredonda para o servidor e o navegador escreverem o mesmo número
    const n = (v: number) => Math.round(v * 1e4) / 1e4;
    return {
      x: n(Math.cos(a) * r),
      y: n(Math.sin(a) * r),
      giro: Math.round(s() * 360),
      escala: n(0.9 + s() * 0.22),
    };
  });
  guardados.set(id, feitos);
  return feitos;
}

/** A peça entra na metade em que está o seu centro. */
export const naMetade = (l: Lugar, item: Item) => (l.x < 0 ? item.esq : item.dir);

export const precoItem = (item: Item, tamanho: TamanhoId) =>
  coberturas[item.id].preco *
  tamanhos[tamanho].fator *
  ((item.esq ? 0.5 : 0) + (item.dir ? 0.5 : 0));

export function precoPizza(tamanho: TamanhoId, massa: MassaId, itens: readonly Item[]) {
  const soma =
    tamanhos[tamanho].preco +
    massas[massa].preco * tamanhos[tamanho].fator +
    itens.reduce((t, i) => t + precoItem(i, tamanho), 0);
  return Math.round(soma); // sem centavos
}

/** Preço de uma receita pronta: a mesma conta do montador, para os dois nunca discordarem. */
export const precoReceita = (receita: { coberturas: CoberturaId[] }, tamanho: TamanhoId) =>
  precoPizza(
    tamanho,
    'tradicional',
    receita.coberturas.map((id) => ({ id, esq: true, dir: true })),
  );

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const reais = (v: number) => moeda.format(v).replace(/,00$/, '');
