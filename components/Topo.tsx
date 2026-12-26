'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const ELOS = [['Favoritos', '/#favoritos'], ['O forno', '/#forno'], ['Como pedir', '/#pedir'], ['A casa', '/#casa'], ['Dúvidas', '/#duvidas']] as const;

/** No alto da página fica solto sobre a cena; depois some ao descer e volta, com fundo, ao subir. */
export function Topo() {
  const [estado, setEstado] = useState<'alto' | 'escondido' | 'fixo'>('alto');
  useEffect(() => {
    let antes = scrollY;
    const ver = () => {
      const y = scrollY;
      if (y < innerHeight * 0.6) setEstado('alto');
      else if (y > antes + 4) setEstado('escondido');
      else if (y < antes - 4) setEstado('fixo');
      antes = y;
    };
    ver();
    addEventListener('scroll', ver, { passive: true });
    return () => removeEventListener('scroll', ver);
  }, []);
  const fixo = estado === 'fixo';
  return (
    <header className={`topo z-60 inset-x-0 top-0 flex h-18 items-center justify-between gap-4 px-margem text-farinha ${estado === 'alto' ? 'absolute' : `fixed bg-carvao transition-[translate,opacity] duration-300 ease-saida ${fixo ? '' : '-translate-y-full'}`}`} inert={estado === 'escondido'}>
      <Link href="/" className={`font-titulo text-[1.375rem] tracking-[-0.04em] ${estado === 'alto' ? 'invisible max-md:hidden' : ''}`}>Forneria</Link>
      <nav aria-label="Principal" className="flex gap-7 max-md:hidden">
        {ELOS.map(([nome, para]) => <a key={para} href={para} className="py-2 font-semibold underline-offset-6 hover:underline">{nome}</a>)}
      </nav>
      <details className="group relative md:hidden">
        <summary className="grid min-h-11 cursor-pointer list-none place-items-center font-semibold [&::-webkit-details-marker]:hidden">Menu</summary>
        <nav aria-label="Principal" className="absolute top-12 left-0 grid w-56 rounded-3xl bg-carvao p-3" onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}>
          {ELOS.map(([nome, para]) => <a key={para} href={para} className="rounded-2xl px-4 py-3 font-semibold active:bg-carvao2">{nome}</a>)}
        </nav>
      </details>
      <Link href="/monte" className={`botao min-h-11 px-6 ${fixo ? 'bg-tomate text-farinha hover:bg-tomate2' : 'bg-farinha text-tomate2 hover:bg-queijo hover:text-carvao'}`}>Monte a sua</Link>
    </header>
  );
}

/** No montador o cabeçalho fica só sobre a bancada, sem disputar com as opções. */
export function TopoMontador() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-18 w-1/2 items-center justify-between px-margem text-farinha max-md:w-full">
      <Link href="/" className="font-titulo text-[1.375rem] tracking-[-0.04em]">Forneria</Link>
      <Link href="/#favoritos" className="elo flex min-h-11 items-center">Ver favoritos</Link>
    </header>
  );
}
