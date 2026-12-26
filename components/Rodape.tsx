import Link from 'next/link';
import { contato } from '@/lib/dados';
import { linkInstagram, linkMapa, linkWhatsApp } from '@/lib/loja';
import { Surge } from './Movimento';

export function Rodape() {
  return (
    <footer className="overflow-hidden bg-[#430307] text-farinha">
      <div className="grid grid-cols-2 items-stretch max-md:grid-cols-1">
        <div className="flex flex-col justify-center px-margem py-24 max-md:order-2 max-md:py-14">
          <Surge><h2>Bateu a fome?</h2></Surge>
          <Surge atraso={0.08}><p className="mt-5 max-w-sm text-lead">Escolha massa, molho e cobertura. A gente acende o forno.</p></Surge>
          <Surge atraso={0.16} className="mt-8 flex flex-wrap gap-2.5">
            <Link href="/monte" className="botao bg-farinha text-tomate2 hover:bg-queijo hover:text-carvao">Monte a sua</Link>
            <a href={linkWhatsApp('Oi, Forneria! Quero fazer um pedido.')} target="_blank" rel="noopener" className="botao bg-tomate text-farinha hover:bg-tomate2">Chamar no WhatsApp</a>
          </Surge>
        </div>
        <img src="/img/foto-fatia.webp" width={1024} height={1280} loading="lazy" alt="Fatia de margherita sendo levantada, com fios de queijo derretido" className="h-[88svh] w-full object-cover object-[50%_80%] max-md:h-[62svh]" />
      </div>
      <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 bg-tomate px-margem pt-10 font-semibold">
        <a className="underline-offset-4 hover:underline" href={linkMapa} target="_blank" rel="noopener">{contato.endereco.join(', ')}</a>
        <a className="underline-offset-4 hover:underline" href={linkInstagram} target="_blank" rel="noopener">Instagram @{contato.instagram}</a>
        <a className="underline-offset-4 hover:underline" href="#inicio">Voltar ao começo</a>
      </div>
      <p aria-hidden="true" className="bg-tomate pt-6 text-center font-titulo text-[18.6vw] leading-[.82] tracking-[-0.045em] whitespace-nowrap">Forneria</p>
    </footer>
  );
}
