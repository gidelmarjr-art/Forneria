// Todo o conteúdo editável do site fica aqui: contatos, horários, preços, cardápio e textos.
// Os dados abaixo são de AMOSTRA e precisam ser trocados pelos da pizzaria antes de publicar.

export const contato = {
  /** Só números, com 55 e DDD. Enquanto for zeros, o WhatsApp abre sem destinatário válido. */
  whatsapp: '5500000000000',
  telefone: '(00) 00000-0000',
  instagram: 'forneria',
  endereco: ['Rua do Forno, 128', 'Centro'],
};

/** Horário por dia da semana (0 = domingo). Horas em decimal: 18.5 = 18h30. */
export const horarios: Record<number, readonly [number, number] | null> = {
  0: [18, 23], 1: null, 2: [18, 23], 3: [18, 23], 4: [18, 23], 5: [18, 24], 6: [18, 24],
};

/* ---------- Montador ---------- */

export const tamanhos = {
  broto: { nome: 'Broto', medida: '25 cm', fatias: 4, preco: 29, fator: 0.6, escala: 0.76 },
  media: { nome: 'Média', medida: '30 cm', fatias: 6, preco: 39, fator: 0.8, escala: 0.88 },
  grande: { nome: 'Grande', medida: '35 cm', fatias: 8, preco: 49, fator: 1, escala: 1 },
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

/* ---------- Favoritos da casa ---------- */

export interface Favorito {
  id: string;
  nome: string;
  frase: string;
  preco: number;
  /** Cor que toma a seção quando a pizza está no centro. */
  fundo: string;
  texto: 'claro' | 'escuro';
  /** Receita que abre pronta no montador. */
  receita: { molho: MolhoId; coberturas: CoberturaId[] };
  /** Ingredientes que saltam em volta da pizza. */
  soltos: [CoberturaId, CoberturaId, CoberturaId, CoberturaId];
}
export const favoritos: Favorito[] = [
  { id: 'margherita', nome: 'Margherita', frase: 'Tomate pelado, muçarela fresca, manjericão e azeite.', preco: 58, fundo: '#1d5a37', texto: 'claro', receita: { molho: 'tomate', coberturas: ['bufala', 'manjericao'] }, soltos: ['manjericao', 'tomate', 'bufala', 'manjericao'] },
  { id: 'calabresa', nome: 'Calabresa', frase: 'Calabresa defumada, cebola roxa, muçarela e azeitona.', preco: 56, fundo: '#f4b223', texto: 'escuro', receita: { molho: 'tomate', coberturas: ['calabresa', 'cebola', 'azeitona'] }, soltos: ['calabresa', 'cebola', 'azeitona', 'calabresa'] },
  { id: 'quatro-queijos', nome: '4 queijos', frase: 'Muçarela, provolone, gorgonzola e parmesão, com um fio de mel.', preco: 64, fundo: '#0f4c5c', texto: 'claro', receita: { molho: 'branco', coberturas: ['gorgonzola', 'parmesao', 'bufala'] }, soltos: ['gorgonzola', 'parmesao', 'bufala', 'gorgonzola'] },
  { id: 'portuguesa', nome: 'Portuguesa', frase: 'Presunto, ovo, cebola, ervilha, azeitona e muçarela.', preco: 62, fundo: '#f3a59b', texto: 'escuro', receita: { molho: 'tomate', coberturas: ['presunto', 'ovo', 'cebola', 'azeitona'] }, soltos: ['ovo', 'presunto', 'azeitona', 'cebola'] },
  { id: 'frango', nome: 'Frango', frase: 'Frango desfiado e temperado, catupiry, milho e salsinha.', preco: 60, fundo: '#d9551c', texto: 'escuro', receita: { molho: 'tomate', coberturas: ['frango', 'catupiry', 'milho'] }, soltos: ['milho', 'catupiry', 'frango', 'milho'] },
  { id: 'parma', nome: 'Parma', frase: 'Presunto de parma, rúcula, tomate assado e lascas de parmesão.', preco: 74, fundo: '#5a1431', texto: 'claro', receita: { molho: 'tomate', coberturas: ['parma', 'rucula', 'tomate', 'parmesao'] }, soltos: ['rucula', 'tomate', 'parma', 'parmesao'] },
];

/* ---------- Dúvidas ---------- */

export const duvidas = [
  { p: 'Dá para pedir meio a meio?', r: 'Dá. No montador, toque em "Metade 1" e "Metade 2" e monte cada uma com as coberturas que quiser. O preço soma metade de cada uma.' },
  { p: 'Como faço o pedido?', r: 'Escolha um favorito ou monte a sua pizza. O botão abre o WhatsApp com o pedido escrito e o total. Endereço, taxa de entrega e pagamento são combinados na conversa.' },
  { p: 'Quais são os tamanhos?', r: 'Broto de 25 cm com 4 fatias, média de 30 cm com 6 e grande de 35 cm com 8.' },
  { p: 'Tem opção sem carne?', r: 'Tem. A margherita e a 4 queijos não levam carne, e no montador há nove coberturas da horta, além dos queijos.' },
  { p: 'E para quem tem alergia?', r: 'Todas as pizzas têm glúten, e a cozinha também trabalha com leite, ovo, castanha e frutos do mar. Avise no pedido antes de confirmar.' },
];
