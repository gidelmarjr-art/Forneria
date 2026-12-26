'use client';
import { MotionConfig, motion } from 'motion/react';
import type { ReactNode } from 'react';

const SAIDA = [0.23, 1, 0.32, 1] as const;

export function Movimento({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Entra subindo, uma vez, quando aparece na tela. */
export function Surge({ children, atraso = 0, className = '' }: { children: ReactNode; atraso?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.75, ease: SAIDA, delay: atraso }}>
      {children}
    </motion.div>
  );
}
