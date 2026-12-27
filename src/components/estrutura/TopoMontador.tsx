import Link from 'next/link';

/** No montador o cabeçalho fica só sobre a bancada, sem disputar com as opções. */
export function TopoMontador() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-18 w-1/2 items-center justify-between px-margem text-farinha max-md:w-full">
      <Link href="/" className="font-titulo text-[1.375rem] tracking-[-0.04em]">
        Forneria
      </Link>
      <Link href="/#favoritos" className="elo flex min-h-11 items-center">
        Ver favoritos
      </Link>
    </header>
  );
}
