import { favoritos } from './favoritos';
import type { CoberturaId, MolhoId } from './ingredientes';

export interface Pizza {
  id: string;
  nome: string;
  frase: string;
  grupo: 'classicas' | 'casa';
  /** Quando existe foto em public/img/pizza-<id>.webp; sem ela, a pizza é montada com as camadas. */
  foto?: boolean;
  receita: { molho: MolhoId; coberturas: CoberturaId[]; semQueijo?: boolean };
}
const favorito = (id: string, grupo: Pizza['grupo'], nome?: string): Pizza => {
  const f = favoritos.find((x) => x.id === id)!;
  return { id, nome: nome ?? f.nome, frase: f.frase, grupo, foto: true, receita: f.receita };
};
export const pizzas: Pizza[] = [
  favorito('margherita', 'classicas'),
  favorito('calabresa', 'classicas'),
  favorito('portuguesa', 'classicas'),
  favorito('quatro-queijos', 'classicas'),
  favorito('frango', 'classicas', 'Frango com catupiry'),
  {
    id: 'marinara',
    nome: 'Marinara',
    frase: 'Tomate pelado, alho, manjericão e azeite. Não leva queijo.',
    grupo: 'classicas',
    receita: { molho: 'tomate', coberturas: ['alho', 'manjericao'], semQueijo: true },
  },
  favorito('parma', 'casa'),
  {
    id: 'camarao',
    nome: 'Camarão',
    frase: 'Camarão salteado, catupiry, alho frito e tomate assado.',
    grupo: 'casa',
    receita: { molho: 'tomate', coberturas: ['camarao', 'catupiry', 'alho', 'tomate'] },
  },
  {
    id: 'bufala-pesto',
    nome: 'Búfala e pesto',
    frase: 'Pesto de manjericão, muçarela de búfala e tomate assado.',
    grupo: 'casa',
    receita: { molho: 'pesto', coberturas: ['bufala', 'tomate', 'manjericao'] },
  },
  {
    id: 'cogumelos',
    nome: 'Cogumelos',
    frase: 'Molho branco, cogumelos, parmesão e alho frito.',
    grupo: 'casa',
    receita: { molho: 'branco', coberturas: ['cogumelo', 'parmesao', 'alho'] },
  },
  {
    id: 'gorgonzola-bacon',
    nome: 'Gorgonzola e bacon',
    frase: 'Molho branco, gorgonzola, bacon e cebola roxa.',
    grupo: 'casa',
    receita: { molho: 'branco', coberturas: ['gorgonzola', 'bacon', 'cebola'] },
  },
  {
    id: 'linguica',
    nome: 'Linguiça artesanal',
    frase: 'Linguiça fresca, pimentão assado, cebola roxa e muçarela.',
    grupo: 'casa',
    receita: { molho: 'tomate', coberturas: ['linguica', 'pimentao', 'cebola'] },
  },
];
export const gruposPizza = [
  { id: 'classicas', nome: 'Clássicas' },
  { id: 'casa', nome: 'Da casa' },
] as const;

/** O que acompanha a pizza. */
export const acompanham = [
  {
    nome: 'Para começar',
    itens: [
      { nome: 'Focaccia da casa', frase: 'Alecrim, azeite e sal grosso', preco: 26 },
      { nome: 'Burrata', frase: 'Tomate assado, pesto e pão do forno', preco: 54 },
      { nome: 'Carpaccio', frase: 'Rúcula, alcaparra e parmesão', preco: 48 },
    ],
  },
  {
    nome: 'Sobremesas',
    itens: [
      { nome: 'Tiramisù', frase: 'Mascarpone, café e cacau', preco: 28 },
      { nome: 'Cannoli', frase: 'Ricota doce e pistache', preco: 24 },
      { nome: 'Affogato', frase: 'Sorvete de creme e café quente', preco: 22 },
    ],
  },
  {
    nome: 'Bebidas',
    itens: [
      { nome: 'Vinho em taça', frase: 'Tinto, branco ou rosé', preco: 32 },
      { nome: 'Negroni', frase: 'Gim, vermute tinto e Campari', preco: 36 },
      { nome: 'Limonada siciliana', frase: 'Feita na hora, com manjericão', preco: 14 },
    ],
  },
];
