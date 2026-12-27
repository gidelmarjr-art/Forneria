import { duvidas } from '@/dados';
import { linkWhatsApp } from '@/lib/links';
import { Surge } from '@/components/comuns/Movimento';

export function Duvidas() {
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="bg-papel pb-secao text-tinta">
      <div className="folha grid grid-cols-12 items-start gap-x-6 gap-y-10 max-md:grid-cols-1">
        <Surge className="col-span-5 max-md:col-span-1 md:sticky md:top-28">
          <h2 id="t-duvidas" className="fino">
            Antes de pedir
          </h2>
          <p className="mt-6 text-cinza">
            Ficou alguma dúvida?{' '}
            <a
              className="elo-fino text-tinta"
              href={linkWhatsApp('Oi, Forneria! Tenho uma dúvida.')}
              target="_blank"
              rel="noopener"
            >
              Fale com a gente
            </a>
          </p>
        </Surge>
        <Surge atraso={0.08} className="col-span-7 grid gap-2 max-md:col-span-1">
          {duvidas.map((d, i) => (
            <details
              key={d.p}
              name="duvida"
              className="duvida rounded-2xl bg-papel2"
              open={i === 0}
            >
              <summary className="flex min-h-17 cursor-pointer items-center justify-between gap-4 rounded-2xl px-6 py-4 text-[1.125rem] font-medium">
                {d.p}
                <svg
                  viewBox="0 0 24 24"
                  className="mais size-5 shrink-0"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </summary>
              <p className="max-w-xl px-6 pb-6 text-cinza">{d.r}</p>
            </details>
          ))}
        </Surge>
      </div>
    </section>
  );
}
