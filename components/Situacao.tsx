'use client';
import { useEffect, useState } from 'react';
import { semana, situacao } from '@/lib/loja';

/** Aberto ou fechado, calculado no navegador para nunca ficar velho. */
export function Situacao() {
  const [texto, setTexto] = useState('Terça a domingo, a partir das 18h');
  useEffect(() => {
    const ver = () => setTexto(situacao().texto);
    ver();
    const id = setInterval(ver, 60_000);
    return () => clearInterval(id);
  }, []);
  return <>{texto}</>;
}

export function Horarios() {
  const [hoje, setHoje] = useState(-1);
  useEffect(() => setHoje(situacao().dia), []);
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
      {semana.map((d) => (
        <div key={d.dia} className={`contents ${d.dia === hoje ? 'font-semibold' : ''}`}>
          <dt>{d.nome}</dt><dd>{d.texto}{d.dia === hoje ? ' (hoje)' : ''}</dd>
        </div>
      ))}
    </dl>
  );
}
