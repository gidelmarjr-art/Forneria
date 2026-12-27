import type { Metadata } from 'next';
import { Montador } from '@/components/montador/Montador';
import { TopoMontador } from '@/components/estrutura/TopoMontador';

export const metadata: Metadata = {
  title: 'Monte a sua pizza',
  description:
    'Escolha tamanho, massa, molho e coberturas, na pizza inteira ou meio a meio. A pizza se monta na tela e o preço acompanha.',
};

export default function Pagina() {
  return (
    <>
      <TopoMontador />
      <Montador />
    </>
  );
}
