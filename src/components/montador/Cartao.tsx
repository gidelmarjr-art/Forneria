import type { ReactNode } from 'react';

/** Uma opção que se escolhe: tamanho, massa, molho ou cobertura. */
export function Cartao({
  ativo,
  aoClicar,
  nome,
  nota,
  marca,
  children,
}: {
  ativo: boolean;
  aoClicar: () => void;
  nome: string;
  nota: string;
  marca?: ReactNode;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      onClick={aoClicar}
      className={`group relative flex size-full flex-col rounded-[24px] p-4 text-left transition-[background-color,color,scale] duration-200 ease-saida active:scale-[.96] max-md:p-3 ${ativo ? 'bg-tomate text-farinha' : 'bg-farinha2 hover:bg-[#ded6c8]'}`}
    >
      <span
        aria-hidden="true"
        className="mx-auto mb-3 block aspect-square w-[min(100%,6.5rem)] transition-transform duration-300 ease-saida group-hover:-translate-y-1 group-hover:rotate-12"
      >
        {children}
      </span>
      <strong className="leading-tight font-semibold">{nome}</strong>
      <span className="mt-0.5 text-peq leading-snug">{nota}</span>
      {marca && <span className="absolute top-3 right-3">{marca}</span>}
    </button>
  );
}
