import type { ReactNode } from 'react';

/** Um bloco de opções com título. */
export function Grupo({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section aria-label={titulo} className="mt-10">
      <h2 className="mb-3.5 text-h3">{titulo}</h2>
      {children}
    </section>
  );
}
