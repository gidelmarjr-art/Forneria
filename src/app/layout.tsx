import type { Metadata, Viewport } from 'next';
import { Bodoni_Moda, Dela_Gothic_One, Onest } from 'next/font/google';
import type { ReactNode } from 'react';
import { Movimento } from '@/components/comuns/Movimento';
import '@/estilos/globals.css';

const titulo = Dela_Gothic_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--fonte-titulo',
  adjustFontFallback: false,
});
const fina = Bodoni_Moda({ subsets: ['latin'], axes: ['opsz'], variable: '--fonte-fina' });
const corpo = Onest({ subsets: ['latin'], variable: '--fonte-corpo' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3200'),
  title: {
    default: 'Forneria | Pizza de forno a lenha, montada do seu jeito',
    template: '%s | Forneria',
  },
  description:
    'Pizzaria de forno a lenha com massa de 48 horas. Conheça os favoritos da casa ou monte a sua pizza camada por camada, inteira ou meio a meio, e peça pelo WhatsApp.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Forneria',
    images: [{ url: '/img/compartilhar.jpg', width: 1200, height: 630 }],
  },
  icons: { icon: '/img/icone-fatia.webp' },
};
export const viewport: Viewport = { themeColor: '#c4170c' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${titulo.variable} ${fina.variable} ${corpo.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a
          href="#conteudo"
          className="fixed top-3 left-3 z-70 -translate-y-24 rounded-full bg-carvao px-5 py-3 text-farinha focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <Movimento>{children}</Movimento>
      </body>
    </html>
  );
}
