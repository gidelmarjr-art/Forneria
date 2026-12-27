import {
  coberturas,
  contato,
  massas,
  molhos,
  tamanhos,
  type Favorito,
  type MassaId,
  type MolhoId,
  type Pizza,
  type TamanhoId,
} from '@/dados';
import { precoPizza, precoReceita, reais, type Item } from './pizza';

export const linkWhatsApp = (mensagem: string) =>
  `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
export const linkMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(['Forneria', ...contato.endereco].join(', '))}`;
export const linkInstagram = `https://instagram.com/${contato.instagram}`;
export const linkTelefone = `tel:${contato.telefone.replace(/\D/g, '')}`;

export const linkFavorito = (f: Favorito) =>
  linkWhatsApp(
    `Oi, Forneria! Quero pedir:\n1 pizza ${f.nome}, grande\nTotal: ${reais(precoReceita(f.receita, 'grande'))}`,
  );

export const linkCardapio = (p: Pizza, t: TamanhoId) =>
  linkWhatsApp(
    `Oi, Forneria! Quero pedir:\n1 pizza ${p.nome}, ${tamanhos[t].nome.toLowerCase()} (${tamanhos[t].medida})\nTotal: ${reais(precoReceita(p.receita, t))}`,
  );

const juntar = (itens: readonly Item[]) =>
  itens.map((i) => coberturas[i.id].nome.toLowerCase()).join(', ') || 'só molho e muçarela';

export function linkPizza(
  tamanho: TamanhoId,
  massa: MassaId,
  molho: MolhoId,
  mucarela: boolean,
  itens: readonly Item[],
) {
  const t = tamanhos[tamanho];
  const igual = itens.every((i) => i.esq === i.dir);
  return linkWhatsApp(
    [
      'Oi, Forneria! Montei a minha pizza:',
      `${t.nome} (${t.medida}, ${t.fatias} fatias)`,
      `Massa: ${massas[massa].nome.toLowerCase()}`,
      `Molho: ${molhos[molho].nome.toLowerCase()}`,
      `Muçarela: ${mucarela ? 'sim' : 'não'}`,
      ...(igual
        ? [`Cobertura: ${juntar(itens)}`]
        : [
            `Metade 1: ${juntar(itens.filter((i) => i.esq))}`,
            `Metade 2: ${juntar(itens.filter((i) => i.dir))}`,
          ]),
      `Total: ${reais(precoPizza(tamanho, massa, itens))}`,
    ].join('\n'),
  );
}
