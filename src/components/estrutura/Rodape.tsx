import Link from 'next/link';
import { contato, ELOS } from '@/dados';
import { linkInstagram, linkMapa, linkTelefone, linkWhatsApp } from '@/lib/links';
import { Surge } from '@/components/comuns/Movimento';

export function Rodape() {
  const elo = 'flex min-h-10 w-fit items-center underline-offset-6 hover:underline';
  return (
    <footer className="overflow-hidden bg-tinta text-papel">
      <div className="folha pt-[clamp(72px,9vw,144px)] pb-8">
        <Surge className="flex items-end justify-between gap-x-10 gap-y-8 max-md:flex-col max-md:items-start">
          <h2 className="fino">O forno já está aceso</h2>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <a
              href={linkWhatsApp('Oi, Forneria! Quero fazer um pedido.')}
              target="_blank"
              rel="noopener"
              className="botao-tinta !bg-papel !text-tinta hover:!bg-papel2"
            >
              Pedir pelo WhatsApp
            </a>
            <Link href="/monte" className="elo-fino">
              Montar a minha pizza
            </Link>
          </div>
        </Surge>
        <div className="mt-[clamp(64px,8vw,120px)] grid grid-cols-12 gap-x-6 gap-y-10 max-md:grid-cols-2">
          <nav aria-label="Rodapé" className="col-span-4 max-md:col-span-1">
            <h3 className="mb-2 font-corpo text-base text-papel/60">O site</h3>
            <ul>
              {ELOS.map(([nome, para]) => (
                <li key={para}>
                  <Link className={elo} href={para}>
                    {nome}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-4 max-md:col-span-1">
            <h3 className="mb-2 font-corpo text-base text-papel/60">Visite</h3>
            <a className={elo} href={linkMapa} target="_blank" rel="noopener">
              {contato.endereco.join(', ')}
            </a>
            <p className="mt-2 max-w-[15em] text-papel/75">Terça a domingo, a partir das 18h</p>
          </div>
          <div className="col-span-4 max-md:col-span-2">
            <h3 className="mb-2 font-corpo text-base text-papel/60">Fale com a gente</h3>
            <a className={elo} href={linkTelefone}>
              {contato.telefone}
            </a>
            <a className={elo} href={linkInstagram} target="_blank" rel="noopener">
              @{contato.instagram}
            </a>
          </div>
        </div>
        <p
          aria-hidden="true"
          className="mt-[clamp(48px,7vw,112px)] text-center font-titulo text-[min(17.6vw,17rem)] leading-[.9] tracking-[-0.045em] whitespace-nowrap"
        >
          Forneria
        </p>
        <div className="mt-6 flex justify-between gap-6 text-peq text-papel/75">
          <p>Forneria, pizza de forno a lenha</p>
          <Link className="underline-offset-6 hover:underline" href="/#inicio">
            Voltar ao começo
          </Link>
        </div>
      </div>
    </footer>
  );
}
