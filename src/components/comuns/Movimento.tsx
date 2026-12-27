'use client';

import { MotionConfig, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';

const SAIDA = [0.23, 1, 0.32, 1] as const;

/**
 * Uma âncora aberta por fora do roteador (endereço digitado, "pular para o conteúdo") não guarda o estado
 * do Next, e voltar para ela deixaria a página anterior na tela. Nesse caso, recarrega.
 */
export function Movimento({ children }: { children: ReactNode }) {
  const caminho = usePathname();
  useEffect(() => {
    const voltar = (e: PopStateEvent) => {
      if (!e.state && location.pathname !== caminho) location.reload();
    };
    addEventListener('popstate', voltar);
    return () => removeEventListener('popstate', voltar);
  }, [caminho]);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Entra subindo, uma vez, quando aparece na tela. */
export function Surge({
  children,
  atraso = 0,
  className = '',
}: {
  children: ReactNode;
  atraso?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: SAIDA, delay: atraso }}
    >
      {children}
    </motion.div>
  );
}
