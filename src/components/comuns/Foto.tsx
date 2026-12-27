'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

/** Foto que se descobre de baixo para cima ao entrar e desliza de leve, mais devagar que a página. */
export function Foto({
  nome,
  alt,
  largura,
  altura,
  className = '',
  foco = '50% 50%',
}: {
  nome: string;
  alt: string;
  largura: number;
  altura: number;
  className?: string;
  foco?: string;
}) {
  const eu = useRef<HTMLDivElement>(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: eu, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4.5%', '4.5%']);
  return (
    <div ref={eu} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="size-full"
        initial={{ clipPath: 'inset(16% 0% 0% 0%)', opacity: 0 }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
      >
        <motion.img
          src={`/img/${nome}.webp`}
          alt={alt}
          width={largura}
          height={altura}
          loading="lazy"
          className="size-full object-cover"
          style={{ objectPosition: foco, scale: 1.1, y: parado ? 0 : y }}
        />
      </motion.div>
    </div>
  );
}
