import { contato } from '@/dados';
import { linkMapa, linkTelefone, linkWhatsApp } from '@/lib/links';
import { Foto } from '@/components/comuns/Foto';
import { Surge } from '@/components/comuns/Movimento';
import { Horarios } from '@/components/comuns/Horarios';
import { Situacao } from '@/components/comuns/Situacao';

export function Casa() {
  return (
    <section id="casa" aria-labelledby="t-casa" className="bg-papel py-secao text-tinta">
      <div className="folha">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6 max-md:grid-cols-1">
          <Surge className="col-span-7 max-md:col-span-1">
            <h2 id="t-casa" className="fino">
              Uma sala tranquila,
              <br />
              um forno aceso
            </h2>
          </Surge>
          <Surge
            atraso={0.08}
            className="col-span-4 col-start-9 max-md:col-span-1 max-md:col-start-1"
          >
            <p className="text-lead text-cinza">
              Poucas mesas, luz baixa e o forno à vista de todos. Venha com calma.
            </p>
          </Surge>
        </div>
        <div className="mt-[clamp(40px,5vw,72px)] grid grid-cols-12 gap-6 max-md:grid-cols-1 max-md:gap-4">
          <Foto
            nome="foto-casa"
            largura={1536}
            altura={1024}
            alt="Salão de paredes claras, mesas de carvalho e o forno a lenha aceso ao fundo"
            className="col-span-8 h-[min(76svh,720px)] max-md:col-span-1 max-md:h-auto max-md:aspect-4/3"
            foco="70% 50%"
          />
          <Foto
            nome="foto-mesa"
            largura={1024}
            altura={1280}
            alt="Margherita servida em prato de cerâmica, com taça de vinho tinto e guardanapo de linho"
            className="col-span-4 h-[min(76svh,720px)] max-md:hidden"
            foco="45% 70%"
          />
        </div>
        <div className="mt-[clamp(40px,5vw,72px)] grid grid-cols-12 gap-x-6 gap-y-10 max-md:grid-cols-1">
          <Surge className="col-span-4 max-md:col-span-1">
            <h3 className="fino3">Horários</h3>
            <p className="mt-1.5 mb-4 text-cinza">
              <Situacao />
            </p>
            <Horarios />
          </Surge>
          <Surge atraso={0.08} className="col-span-4 max-md:col-span-1">
            <h3 className="fino3">Endereço</h3>
            <address className="mt-1.5 text-cinza not-italic">
              {contato.endereco.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <div className="mt-3 grid justify-items-start">
              <a className="elo-fino" href={linkMapa} target="_blank" rel="noopener">
                Ver no mapa
              </a>
              <a className="elo-fino" href={linkTelefone}>
                {contato.telefone}
              </a>
            </div>
          </Surge>
          <Surge atraso={0.16} className="col-span-4 max-md:col-span-1">
            <h3 className="fino3">Reservas</h3>
            <p className="mt-1.5 mb-6 max-w-xs text-cinza">
              Guardamos a sua mesa por 15 minutos. Para aniversários e grupos, combine o menu com a
              gente.
            </p>
            <a
              href={linkWhatsApp('Oi, Forneria! Quero reservar uma mesa.')}
              target="_blank"
              rel="noopener"
              className="botao-tinta"
            >
              Reservar uma mesa
            </a>
          </Surge>
        </div>
      </div>
    </section>
  );
}
