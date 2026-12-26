import { duvidas } from '@/lib/dados';
import { Icone3D } from './Icone3D';
import { Surge } from './Movimento';

export function Duvidas() {
  return (
    <section id="duvidas" aria-labelledby="t-duvidas" className="grid grid-cols-[1fr_1.5fr] items-start gap-10 bg-farinha px-margem py-secao max-md:grid-cols-1">
      <Surge className="flex h-full flex-col justify-between gap-8">
        <h2 id="t-duvidas">Antes de pedir</h2>
        <Icone3D id="fatia" className="w-[min(20rem,70%)] max-md:hidden" />
      </Surge>
      <Surge atraso={0.08} className="grid gap-2.5">
        {duvidas.map((d, i) => (
          <details key={d.p} name="duvida" className="duvida rounded-[28px] bg-farinha2" open={i === 0}>
            <summary className="flex min-h-18 cursor-pointer items-center justify-between gap-4 px-7 py-4 text-lead font-semibold">
              {d.p}
              <svg viewBox="0 0 24 24" className="mais size-6 shrink-0" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14" /></svg>
            </summary>
            <p className="max-w-2xl px-7 pb-7">{d.r}</p>
          </details>
        ))}
      </Surge>
    </section>
  );
}
