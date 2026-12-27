export const tamanhos = {
  broto: { nome: 'Broto', medida: '25 cm', fatias: 4, preco: 25, fator: 0.6, escala: 0.76 },
  media: { nome: 'Média', medida: '30 cm', fatias: 6, preco: 34, fator: 0.8, escala: 0.88 },
  grande: { nome: 'Grande', medida: '35 cm', fatias: 8, preco: 42, fator: 1, escala: 1 },
} as const;
export type TamanhoId = keyof typeof tamanhos;
export const tamanhoIds = Object.keys(tamanhos) as TamanhoId[];

export const massas = {
  tradicional: { nome: 'Tradicional', nota: 'Borda alta e tostada', preco: 0 },
  integral: { nome: 'Integral', nota: 'Com gergelim e linhaça', preco: 4 },
  recheada: { nome: 'Borda recheada', nota: 'Catupiry em toda a volta', preco: 12 },
} as const;
export type MassaId = keyof typeof massas;
export const massaIds = Object.keys(massas) as MassaId[];

export const molhos = {
  tomate: { nome: 'Tomate', nota: 'Pelado, com orégano' },
  branco: { nome: 'Branco', nota: 'Com noz-moscada' },
  pesto: { nome: 'Pesto', nota: 'Manjericão e castanha' },
} as const;
export type MolhoId = keyof typeof molhos;
export const molhoIds = Object.keys(molhos) as MolhoId[];

export const grupos = [
  { id: 'queijos', nome: 'Queijos' },
  { id: 'carnes', nome: 'Carnes e ovo' },
  { id: 'horta', nome: 'Da horta' },
] as const;

interface DadosCobertura {
  nome: string;
  grupo: (typeof grupos)[number]['id'];
  /** Preço na pizza grande inteira. Meia pizza cobra metade. */
  preco: number;
  /** Quantas peças caem na pizza inteira. */
  pecas: number;
  /** Largura da peça, em fração do diâmetro da pizza. */
  tam: number;
}
const lista = {
  bufala: { nome: 'Búfala', grupo: 'queijos', preco: 11, pecas: 9, tam: 0.17 },
  catupiry: { nome: 'Catupiry', grupo: 'queijos', preco: 8, pecas: 12, tam: 0.1 },
  gorgonzola: { nome: 'Gorgonzola', grupo: 'queijos', preco: 9, pecas: 13, tam: 0.095 },
  parmesao: { nome: 'Parmesão', grupo: 'queijos', preco: 7, pecas: 13, tam: 0.12 },
  calabresa: { nome: 'Calabresa', grupo: 'carnes', preco: 8, pecas: 17, tam: 0.125 },
  pepperoni: { nome: 'Pepperoni', grupo: 'carnes', preco: 10, pecas: 17, tam: 0.125 },
  presunto: { nome: 'Presunto', grupo: 'carnes', preco: 7, pecas: 11, tam: 0.16 },
  parma: { nome: 'Parma', grupo: 'carnes', preco: 16, pecas: 8, tam: 0.21 },
  bacon: { nome: 'Bacon', grupo: 'carnes', preco: 8, pecas: 16, tam: 0.1 },
  frango: { nome: 'Frango', grupo: 'carnes', preco: 8, pecas: 17, tam: 0.14 },
  linguica: { nome: 'Linguiça', grupo: 'carnes', preco: 8, pecas: 15, tam: 0.11 },
  camarao: { nome: 'Camarão', grupo: 'carnes', preco: 18, pecas: 11, tam: 0.13 },
  manjericao: { nome: 'Manjericão', grupo: 'horta', preco: 3, pecas: 8, tam: 0.14 },
  tomate: { nome: 'Tomate assado', grupo: 'horta', preco: 4, pecas: 11, tam: 0.1 },
  rucula: { nome: 'Rúcula', grupo: 'horta', preco: 5, pecas: 15, tam: 0.19 },
  cebola: { nome: 'Cebola roxa', grupo: 'horta', preco: 3, pecas: 10, tam: 0.14 },
  azeitona: { nome: 'Azeitona', grupo: 'horta', preco: 4, pecas: 14, tam: 0.062 },
  cogumelo: { nome: 'Cogumelo', grupo: 'horta', preco: 6, pecas: 14, tam: 0.115 },
  pimentao: { nome: 'Pimentão', grupo: 'horta', preco: 4, pecas: 9, tam: 0.14 },
  milho: { nome: 'Milho', grupo: 'horta', preco: 3, pecas: 13, tam: 0.085 },
  alho: { nome: 'Alho frito', grupo: 'horta', preco: 3, pecas: 15, tam: 0.055 },
  ovo: { nome: 'Ovo', grupo: 'carnes', preco: 4, pecas: 8, tam: 0.14 },
} satisfies Record<string, DadosCobertura>;
export type CoberturaId = keyof typeof lista;
export const coberturas: Record<CoberturaId, DadosCobertura> = lista;
export const coberturaIds = Object.keys(lista) as CoberturaId[];
/** Quantas coberturas diferentes cabem em cada metade. */
export const LIMITE = 6;
