import { Abertura } from '@/components/Abertura';
import { Casa } from '@/components/Casa';
import { Duvidas } from '@/components/Duvidas';
import { Favoritos } from '@/components/Favoritos';
import { Forno } from '@/components/Forno';
import { Montagem } from '@/components/Montagem';
import { Pedir } from '@/components/Pedir';
import { Preparo } from '@/components/Preparo';
import { Rodape } from '@/components/Rodape';
import { Topo } from '@/components/Topo';

export default function Pagina() {
  return (
    <>
      <Topo />
      <main id="conteudo">
        <Abertura />
        <Favoritos />
        <Montagem />
        <Forno />
        <Preparo />
        <Pedir />
        <Casa />
        <Duvidas />
      </main>
      <Rodape />
    </>
  );
}
