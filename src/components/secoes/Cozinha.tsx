import { Foto } from '@/components/comuns/Foto';
import { Surge } from '@/components/comuns/Movimento';

const NUMEROS = [
  ['48 horas', 'de fermentação, em temperatura controlada'],
  ['280 gramas', 'de massa em cada pizza grande, aberta à mão'],
  ['4 ingredientes', 'na massa: farinha, água, sal e fermento'],
] as const;

/** Do que a pizza é feita, em três fotos e três números. */
export function Cozinha() {
  return (
    <section id="cozinha" aria-labelledby="t-cozinha" className="bg-papel py-secao text-tinta">
      <div className="folha grid grid-cols-12 gap-x-6 gap-y-[clamp(64px,8vw,128px)] max-md:grid-cols-1">
        <figure className="col-span-5 max-md:order-2 max-md:col-span-1">
          <Foto
            nome="foto-descanso"
            largura={1024}
            altura={1280}
            alt="Bolas de massa descansando em uma caixa de madeira enfarinhada"
            className="aspect-4/5"
          />
          <Legenda titulo="A massa">
            Descansa dois dias antes de ir ao forno. É o que dá sabor e deixa a pizza leve.
          </Legenda>
        </figure>
        <div className="col-span-6 col-start-7 flex flex-col justify-between gap-16 max-md:order-1 max-md:col-span-1 max-md:col-start-1 max-md:gap-0">
          <Surge>
            <h2 id="t-cozinha" className="fino">
              Farinha, água,
              <br />
              sal e tempo
            </h2>
            <p className="mt-7 max-w-md text-lead text-cinza">
              Uma boa pizza não tem onde esconder erro. Por isso cuidamos de cada etapa, da farinha
              à lenha.
            </p>
          </Surge>
          <figure className="max-md:hidden">
            <Ingredientes />
          </figure>
        </div>
        <figure className="order-3 hidden max-md:block">
          <Ingredientes />
        </figure>
        <figure className="order-4 col-span-7 max-md:col-span-1">
          <Foto
            nome="foto-miolo"
            largura={1536}
            altura={1024}
            alt="Corte da borda da pizza, com bolhas grandes de ar por dentro"
            className="aspect-3/2"
          />
          <Legenda titulo="A borda">Alta, tostada por fora e quase só ar por dentro.</Legenda>
        </figure>
        <dl className="order-5 col-span-4 col-start-9 grid content-center gap-10 max-md:col-span-1 max-md:col-start-1 max-md:gap-8">
          {NUMEROS.map(([n, d], i) => (
            <Surge key={n} atraso={i * 0.08}>
              <dt className="fino3 !text-[clamp(2rem,1.5rem+1.4vw,2.75rem)]">{n}</dt>
              <dd className="mt-1.5 max-w-[17em] text-cinza">{d}</dd>
            </Surge>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Ingredientes() {
  return (
    <>
      <Foto
        nome="foto-ingredientes"
        largura={1536}
        altura={1024}
        alt="Tomates pelados amassados, tomates no ramo, manjericão, muçarela de búfala e azeite sobre uma bancada de pedra"
        className="aspect-3/2"
      />
      <Legenda titulo="O molho">
        Tomate pelado amassado à mão, sal e azeite. Vai cru para a massa e cozinha no forno.
      </Legenda>
    </>
  );
}
function Legenda({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <figcaption className="mt-5 grid max-w-md gap-1">
      <h3 className="fino3">{titulo}</h3>
      <p className="text-cinza">{children}</p>
    </figcaption>
  );
}
