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

/* ---------- Favoritos da casa ---------- */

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
  { id: 'margherita', nome: 'Margherita', frase: 'Tomate pelado, muçarela fresca, manjericão e azeite.', fundo: '#1d5a37', texto: 'claro', receita: { molho: 'tomate', coberturas: ['bufala', 'manjericao'] }, soltos: ['manjericao', 'tomate', 'bufala', 'manjericao'] },
  { id: 'calabresa', nome: 'Calabresa', frase: 'Calabresa defumada, cebola roxa, muçarela e azeitona.', fundo: '#f4b223', texto: 'escuro', receita: { molho: 'tomate', coberturas: ['calabresa', 'cebola', 'azeitona'] }, soltos: ['calabresa', 'cebola', 'azeitona', 'calabresa'] },
  { id: 'quatro-queijos', nome: '4 queijos', frase: 'Muçarela, provolone, gorgonzola e parmesão, com um fio de mel.', fundo: '#0f4c5c', texto: 'claro', receita: { molho: 'branco', coberturas: ['gorgonzola', 'parmesao', 'bufala'] }, soltos: ['gorgonzola', 'parmesao', 'bufala', 'gorgonzola'] },
  { id: 'portuguesa', nome: 'Portuguesa', frase: 'Presunto, ovo, cebola, ervilha, azeitona e muçarela.', fundo: '#f3a59b', texto: 'escuro', receita: { molho: 'tomate', coberturas: ['presunto', 'ovo', 'cebola', 'azeitona'] }, soltos: ['ovo', 'presunto', 'azeitona', 'cebola'] },
  { id: 'frango', nome: 'Frango', frase: 'Frango desfiado e temperado, catupiry, milho e salsinha.', fundo: '#d9551c', texto: 'escuro', receita: { molho: 'tomate', coberturas: ['frango', 'catupiry', 'milho'] }, soltos: ['milho', 'catupiry', 'frango', 'milho'] },
  { id: 'parma', nome: 'Parma', frase: 'Presunto de parma, rúcula, tomate assado e lascas de parmesão.', fundo: '#5a1431', texto: 'claro', receita: { molho: 'tomate', coberturas: ['parma', 'rucula', 'tomate', 'parmesao'] }, soltos: ['rucula', 'tomate', 'parma', 'parmesao'] },
];

/* ---------- Cardápio ---------- */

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
  { id: 'marinara', nome: 'Marinara', frase: 'Tomate pelado, alho, manjericão e azeite. Não leva queijo.', grupo: 'classicas', receita: { molho: 'tomate', coberturas: ['alho', 'manjericao'], semQueijo: true } },
  favorito('parma', 'casa'),
  { id: 'camarao', nome: 'Camarão', frase: 'Camarão salteado, catupiry, alho frito e tomate assado.', grupo: 'casa', receita: { molho: 'tomate', coberturas: ['camarao', 'catupiry', 'alho', 'tomate'] } },
  { id: 'bufala-pesto', nome: 'Búfala e pesto', frase: 'Pesto de manjericão, muçarela de búfala e tomate assado.', grupo: 'casa', receita: { molho: 'pesto', coberturas: ['bufala', 'tomate', 'manjericao'] } },
  { id: 'cogumelos', nome: 'Cogumelos', frase: 'Molho branco, cogumelos, parmesão e alho frito.', grupo: 'casa', receita: { molho: 'branco', coberturas: ['cogumelo', 'parmesao', 'alho'] } },
  { id: 'gorgonzola-bacon', nome: 'Gorgonzola e bacon', frase: 'Molho branco, gorgonzola, bacon e cebola roxa.', grupo: 'casa', receita: { molho: 'branco', coberturas: ['gorgonzola', 'bacon', 'cebola'] } },
  { id: 'linguica', nome: 'Linguiça artesanal', frase: 'Linguiça fresca, pimentão assado, cebola roxa e muçarela.', grupo: 'casa', receita: { molho: 'tomate', coberturas: ['linguica', 'pimentao', 'cebola'] } },
];
export const gruposPizza = [{ id: 'classicas', nome: 'Clássicas' }, { id: 'casa', nome: 'Da casa' }] as const;

/** O que acompanha a pizza. */
export const acompanham = [
  { nome: 'Para começar', itens: [
    { nome: 'Focaccia da casa', frase: 'Alecrim, azeite e sal grosso', preco: 26 },
    { nome: 'Burrata', frase: 'Tomate assado, pesto e pão do forno', preco: 54 },
    { nome: 'Carpaccio', frase: 'Rúcula, alcaparra e parmesão', preco: 48 },
  ] },
  { nome: 'Sobremesas', itens: [
    { nome: 'Tiramisù', frase: 'Mascarpone, café e cacau', preco: 28 },
    { nome: 'Cannoli', frase: 'Ricota doce e pistache', preco: 24 },
    { nome: 'Affogato', frase: 'Sorvete de creme e café quente', preco: 22 },
  ] },
  { nome: 'Bebidas', itens: [
    { nome: 'Vinho em taça', frase: 'Tinto, branco ou rosé', preco: 32 },
    { nome: 'Negroni', frase: 'Gim, vermute tinto e Campari', preco: 36 },
    { nome: 'Limonada siciliana', frase: 'Feita na hora, com manjericão', preco: 14 },
  ] },
];

/* ---------- Como receber ---------- */

export const servicos = [
  { icone: 'moto', nome: 'Entrega', texto: 'Até 6 km da casa, em 40 a 60 minutos. Taxa a partir de R$ 8, conforme o endereço.', acao: 'Pedir para entregar', msg: 'Oi, Forneria! Quero pedir uma pizza para entrega.' },
  { icone: 'caixa', nome: 'Retirada', texto: 'Pronta em cerca de 25 minutos. Avisamos pelo WhatsApp quando ela sair do forno.', acao: 'Pedir para retirar', msg: 'Oi, Forneria! Quero pedir uma pizza para retirar.' },
  { icone: 'mesa', nome: 'Salão', texto: 'De terça a domingo. Para grupos a partir de 8 pessoas, reserve com um dia de antecedência.', acao: 'Reservar uma mesa', msg: 'Oi, Forneria! Quero reservar uma mesa.' },
];

/* ---------- Dúvidas ---------- */

export const duvidas = [
  { p: 'Dá para pedir meio a meio?', r: 'Dá. No montador, toque em "Metade 1" e "Metade 2" e monte cada uma com as coberturas que quiser. O preço soma metade de cada uma.' },
  { p: 'Como faço o pedido?', r: 'Escolha no cardápio ou monte a sua pizza. O botão abre o WhatsApp com o pedido escrito e o total. Endereço, taxa de entrega e pagamento são combinados na conversa.' },
  { p: 'Quais são os tamanhos?', r: 'Broto de 25 cm com 4 fatias, média de 30 cm com 6 e grande de 35 cm com 8.' },
  { p: 'Tem opção sem carne?', r: 'Tem. Margherita, 4 queijos, marinara, búfala e pesto e cogumelos não levam carne. No montador há ainda nove coberturas da horta, além dos queijos.' },
  { p: 'E para quem tem alergia?', r: 'Todas as pizzas têm glúten, e a cozinha também trabalha com leite, ovo, castanha e frutos do mar. Avise no pedido antes de confirmar.' },
];

/* ---------- Menu ---------- */

export const ELOS = [['Favoritos', '/#favoritos'], ['Cardápio', '/#cardapio'], ['A cozinha', '/#cozinha'], ['Como pedir', '/#pedir'], ['A casa', '/#casa']] as const;
