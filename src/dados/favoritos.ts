import type { CoberturaId, MolhoId } from './ingredientes';

export interface Favorito {
  id: string;
  nome: string;
  frase: string;
  /** Cor que toma a seção quando a pizza está no centro. */
  fundo: string;
  texto: 'claro' | 'escuro';
  /** Receita que abre pronta no montador; o preço sai da soma do tamanho com as coberturas. */
  receita: { molho: MolhoId; coberturas: CoberturaId[] };
  /** Ingredientes que saltam em volta da pizza. */
  soltos: [CoberturaId, CoberturaId, CoberturaId, CoberturaId];
}
export const favoritos: Favorito[] = [
  {
    id: 'margherita',
    nome: 'Margherita',
    frase: 'Tomate pelado, muçarela fresca, manjericão e azeite.',
    fundo: '#1d5a37',
    texto: 'claro',
    receita: { molho: 'tomate', coberturas: ['bufala', 'manjericao'] },
    soltos: ['manjericao', 'tomate', 'bufala', 'manjericao'],
  },
  {
    id: 'calabresa',
    nome: 'Calabresa',
    frase: 'Calabresa defumada, cebola roxa, muçarela e azeitona.',
    fundo: '#f4b223',
    texto: 'escuro',
    receita: { molho: 'tomate', coberturas: ['calabresa', 'cebola', 'azeitona'] },
    soltos: ['calabresa', 'cebola', 'azeitona', 'calabresa'],
  },
  {
    id: 'quatro-queijos',
    nome: '4 queijos',
    frase: 'Muçarela, provolone, gorgonzola e parmesão, com um fio de mel.',
    fundo: '#0f4c5c',
    texto: 'claro',
    receita: { molho: 'branco', coberturas: ['gorgonzola', 'parmesao', 'bufala'] },
    soltos: ['gorgonzola', 'parmesao', 'bufala', 'gorgonzola'],
  },
  {
    id: 'portuguesa',
    nome: 'Portuguesa',
    frase: 'Presunto, ovo, cebola, ervilha, azeitona e muçarela.',
    fundo: '#f3a59b',
    texto: 'escuro',
    receita: { molho: 'tomate', coberturas: ['presunto', 'ovo', 'cebola', 'azeitona'] },
    soltos: ['ovo', 'presunto', 'azeitona', 'cebola'],
  },
  {
    id: 'frango',
    nome: 'Frango',
    frase: 'Frango desfiado e temperado, catupiry, milho e salsinha.',
    fundo: '#d9551c',
    texto: 'escuro',
    receita: { molho: 'tomate', coberturas: ['frango', 'catupiry', 'milho'] },
    soltos: ['milho', 'catupiry', 'frango', 'milho'],
  },
  {
    id: 'parma',
    nome: 'Parma',
    frase: 'Presunto de parma, rúcula, tomate assado e lascas de parmesão.',
    fundo: '#5a1431',
    texto: 'claro',
    receita: { molho: 'tomate', coberturas: ['parma', 'rucula', 'tomate', 'parmesao'] },
    soltos: ['rucula', 'tomate', 'parma', 'parmesao'],
  },
];
