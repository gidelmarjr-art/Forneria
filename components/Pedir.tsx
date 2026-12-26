'use client';
import { useRef, type FocusEvent } from 'react';
import { misto, suave, trecho, useCena } from '@/lib/cena';
import { linkWhatsApp } from '@/lib/loja';
import { Icone3D } from './Icone3D';

const FORMAS = [
  { icone: 'moto', nome: 'Entrega', texto: 'Sai do forno direto para a caixa e para a moto.', msg: 'Oi, Forneria! Quero pedir uma pizza para entrega.' },
  { icone: 'caixa', nome: 'Retirada', texto: 'Peça antes e passe só para pegar, ainda quente.', msg: 'Oi, Forneria! Quero pedir uma pizza para retirar.' },
  { icone: 'mesa', nome: 'No salão', texto: 'Mesa perto do forno, de terça a domingo.', msg: 'Oi, Forneria! Quero reservar uma mesa.' },
];

/** A pizza cai na caixa, a tampa fecha e vira o balcão de pedidos. */
export function Pedir() {
  const raiz = useRef<HTMLElement>(null);
  useCena(raiz, ({ p, L, A, celular }) => {
    const s = raiz.current!;
    const um = (c: string) => s.querySelector<HTMLElement>(c)!;
    const lado = celular ? Math.min(L * 0.74, A * 0.44) : Math.min(A * 0.56, L * 0.4);
    const caixa = um('.fundo');
    caixa.style.width = caixa.style.height = `${lado}px`;
    const c = trecho(p, 0.02, 0.24);
    const cai = c * c;
    const pizza = um('.dentro');
    pizza.style.transform = `translate3d(0,${(-(1 - cai) * A * 0.9).toFixed(1)}px,0) rotate(${(1 - c) * -200}deg) scale(${misto(1.5, 0.86, cai)})`;
    const bate = Math.sin(Math.PI * trecho(p, 0.24, 0.29));
    caixa.style.transform = `translate(-50%,-50%) translate3d(0,${celular ? A * 0.06 : A * 0.1}px,0) scale(${1 + bate * 0.03},${1 - bate * 0.03})`;
    const f = suave(trecho(p, 0.3, 0.5));
    const tampa = um('.tampa');
    tampa.style.transform = `perspective(2800px) rotateX(${misto(101, 0, f).toFixed(2)}deg)`;
    um('.tampa .dizer').style.opacity = f > 0.5 ? '1' : '0';
    const abre = suave(trecho(p, 0.54, 0.74));
    const painel = um('.painel');
    const W = painel.offsetWidth, H = painel.offsetHeight;
    painel.style.opacity = abre > 0 ? '1' : '0';
    painel.style.pointerEvents = abre > 0 ? 'auto' : 'none';
    painel.style.transform = `translate(-50%,-50%) translate3d(0,${misto(celular ? A * 0.06 : A * 0.1, 0, abre)}px,0) scale(${misto(lado / W, 1, abre)},${misto(lado / H, 1, abre)})`;
    um('.conteudo').style.opacity = String(trecho(p, 0.7, 0.8));
    um('.conteudo').style.transform = `translate3d(0,${(1 - suave(trecho(p, 0.7, 0.84))) * 34}px,0)`;
    const t = um('.chama');
    t.style.opacity = String(1 - trecho(p, 0.5, 0.58));
  }, 1);
  /** Quem chega pelo teclado vai direto ao painel já aberto. */
  const mostrar = (e: FocusEvent<HTMLElement>) => {
    if (!e.target.matches(':focus-visible')) return;
    const r = raiz.current!.getBoundingClientRect();
    const fim = r.top + scrollY + r.height - innerHeight;
    if (Math.abs(scrollY - fim) > innerHeight * 0.3) requestAnimationFrame(() => scrollTo({ top: fim, behavior: 'instant' }));
  };
  return (
    <section ref={raiz} id="pedir" className="cena caixa" aria-labelledby="t-pedir" onFocus={mostrar}>
      <div className="palco">
        <p className="chama absolute inset-x-margem top-[8svh] text-center text-balance font-titulo text-h2 tracking-[-0.03em]" aria-hidden="true">Saiu do forno, entrou na caixa</p>
        <div className="fundo absolute top-1/2 left-1/2">
          <img src="/img/caixa.webp" alt="" width={1000} height={1000} loading="lazy" className="absolute inset-0 size-full max-w-none" />
          <img src="/img/pizza-margherita.webp" alt="" width={1000} height={1000} loading="lazy" className="dentro absolute inset-0 size-full max-w-none" />
          <div className="tampa papelao absolute inset-0 grid origin-top place-items-center">
            <span className="dizer font-titulo text-[clamp(2rem,4.4vw,4rem)] tracking-[-0.045em] text-[#8f0d05]" aria-hidden="true">Forneria</span>
          </div>
        </div>
        <div className="painel papelao absolute top-1/2 left-1/2 h-[calc(100svh-2*clamp(12px,2.6vw,40px))] w-[calc(100%-2*clamp(12px,2.6vw,40px))]">
          <div className="conteudo flex h-full flex-col justify-between gap-6 p-[clamp(20px,3.6vw,56px)]">
            <h2 id="t-pedir" className="text-[#7d0a04]">Como vai ser hoje?</h2>
            <ul className="grid grid-cols-3 gap-8 max-md:grid-cols-1 max-md:gap-3">
              {FORMAS.map((f, i) => (
                <li key={f.icone}>
                  <a href={linkWhatsApp(f.msg)} target="_blank" rel="noopener" className="group block max-md:grid max-md:grid-cols-[min(34vw,17svh)_1fr] max-md:items-center max-md:gap-5">
                    <Icone3D id={f.icone} atraso={i * 1.2} className="w-[min(100%,38svh)] transition-transform duration-500 ease-saida group-hover:-translate-y-3 group-active:scale-95 max-md:w-full" />
                    <span className="block">
                      <strong className="mt-4 block font-titulo text-[clamp(1.5rem,1.1rem+1.7vw,2.75rem)] leading-tight font-normal tracking-[-0.03em] underline-offset-8 group-hover:underline max-md:mt-0">{f.nome}</strong>
                      <span className="mt-1.5 block max-w-xs">{f.texto}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-semibold">Toque em uma opção e o WhatsApp abre com a mensagem pronta.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
