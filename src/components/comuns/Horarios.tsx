'use client';

import { useEffect, useState } from 'react';
import { semana, situacao } from '@/lib/horario';

/** A semana inteira, com o dia de hoje em destaque. */
export function Horarios() {
  const [hoje, setHoje] = useState(-1);
  useEffect(() => setHoje(situacao().dia), []);
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
      {semana.map((d) => (
        <div key={d.dia} className={`contents ${d.dia === hoje ? 'font-semibold' : ''}`}>
          <dt>{d.nome}</dt>
          <dd>
            {d.texto}
            {d.dia === hoje ? ' (hoje)' : ''}
          </dd>
        </div>
      ))}
    </dl>
  );
}
