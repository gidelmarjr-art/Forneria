import { Abertura } from '@/components/secoes/Abertura';
import { Cardapio } from '@/components/secoes/Cardapio';
import { Casa } from '@/components/secoes/Casa';
import { Cozinha } from '@/components/secoes/Cozinha';
import { Duvidas } from '@/components/secoes/Duvidas';
import { Favoritos } from '@/components/secoes/Favoritos';
import { Forno } from '@/components/secoes/Forno';
import { Montagem } from '@/components/secoes/Montagem';
import { Pedir } from '@/components/secoes/Pedir';
import { Rodape } from '@/components/estrutura/Rodape';
import { Topo } from '@/components/estrutura/Topo';

export default function Pagina() {
  return (
    <>
      <Topo />
      <main id="conteudo">
        <Abertura />
        <Favoritos />
        <Cardapio />
        <Montagem />
        <Forno />
        <Cozinha />
        <Pedir />
        <Casa />
        <Duvidas />
      </main>
      <Rodape />
    </>
  );
}
