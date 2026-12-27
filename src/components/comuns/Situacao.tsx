'use client';

import { useEffect, useState } from 'react';
import { situacao } from '@/lib/horario';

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
