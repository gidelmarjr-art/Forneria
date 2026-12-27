'use client';

import { useRef } from 'react';

/** Ícone 3D que flutua e se inclina na direção do cursor. */
export function Icone3D({
  id,
  className = '',
  atraso = 0,
}: {
  id: string;
  className?: string;
  atraso?: number;
}) {
  const eu = useRef<HTMLDivElement>(null);
  const inclinar = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !eu.current) return;
    const r = eu.current.getBoundingClientRect();
    eu.current.style.setProperty('--ry', `${(((e.clientX - r.left) / r.width) * 2 - 1) * 26}deg`);
    eu.current.style.setProperty('--rx', `${(((e.clientY - r.top) / r.height) * 2 - 1) * -22}deg`);
  };
  const soltar = () => {
    eu.current?.style.setProperty('--ry', '0deg');
    eu.current?.style.setProperty('--rx', '0deg');
  };
  return (
    <div
      ref={eu}
      aria-hidden="true"
      className={`icone3d ${className}`}
      style={{ '--atraso': `${-atraso}s` } as React.CSSProperties}
      onPointerMove={inclinar}
      onPointerLeave={soltar}
    >
      <span>
        <img
          src={`/img/icone-${id}.webp`}
          width={480}
          height={480}
          alt=""
          loading="lazy"
          draggable={false}
        />
      </span>
    </div>
  );
}
