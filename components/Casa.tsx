import { contato } from '@/lib/dados';
import { linkInstagram, linkMapa, linkTelefone } from '@/lib/loja';
import { Surge } from './Movimento';
import { Horarios, Situacao } from './Situacao';

export function Casa() {
  return (
    <section id="casa" aria-labelledby="t-casa" className="bg-manjericao text-farinha">
      <div className="h-[78svh] overflow-hidden max-md:h-[52svh]">
        <img src="/img/foto-salao.webp" width={1536} height={1024} loading="lazy" alt="Salão com forno de azulejo vermelho aceso ao fundo e uma pizza na mesa" className="size-full object-cover object-[50%_60%]" />
      </div>
      <div className="grid grid-cols-[1.9fr_1fr_.8fr] gap-10 px-margem py-[clamp(64px,7vw,112px)] max-md:grid-cols-1">
        <Surge>
          <h2 id="t-casa" className="text-[clamp(2.375rem,1.4rem+3vw,4.25rem)]">Tem lugar perto do forno</h2>
          <p className="mt-6 text-lead font-semibold"><Situacao /></p>
        </Surge>
        <Surge atraso={0.08}><h3 className="mb-4">Horários</h3><Horarios /></Surge>
        <Surge atraso={0.16}>
          <h3 className="mb-4">Onde fica</h3>
          <address className="not-italic">{contato.endereco.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <div className="mt-4 grid justify-items-start gap-1.5">
            <a className="elo py-1" href={linkMapa} target="_blank" rel="noopener">Ver no mapa</a>
            <a className="elo py-1" href={linkTelefone}>{contato.telefone}</a>
            <a className="elo py-1" href={linkInstagram} target="_blank" rel="noopener">@{contato.instagram}</a>
          </div>
        </Surge>
      </div>
    </section>
  );
}
