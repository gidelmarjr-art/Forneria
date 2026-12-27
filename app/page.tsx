import { Abertura } from '@/components/Abertura';
import { Cardapio } from '@/components/Cardapio';
import { Casa } from '@/components/Casa';
import { Cozinha } from '@/components/Cozinha';
import { Duvidas } from '@/components/Duvidas';
import { Favoritos } from '@/components/Favoritos';
import { Forno } from '@/components/Forno';
import { Montagem } from '@/components/Montagem';
import { Pedir } from '@/components/Pedir';
import { Rodape } from '@/components/Rodape';
import { Topo } from '@/components/Topo';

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
