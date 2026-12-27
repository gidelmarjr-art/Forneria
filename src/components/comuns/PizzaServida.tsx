import { coberturas, type Pizza } from '@/dados';
import { lugares } from '@/lib/pizza';

/** A pizza do cardápio: em foto, quando existe, ou montada com as mesmas camadas do montador. */
export function PizzaServida({ pizza }: { pizza: Pizza }) {
  const { molho, coberturas: itens, semQueijo } = pizza.receita;
  return (
    <div className="relative" role="img" aria-label={`Pizza ${pizza.nome}`}>
      <div className="absolute inset-[5%] top-[10%] rounded-full bg-tinta/40 blur-2xl" />
      <div className="camadas">
        {pizza.foto ? (
          <img
            className="inset-0 size-full"
            src={`/img/pizza-${pizza.id}.webp`}
            alt=""
            loading="lazy"
          />
        ) : (
          <>
            <img
              className="inset-0 size-full"
              src="/img/massa-tradicional.webp"
              alt=""
              loading="lazy"
            />
            <img
              className="inset-[11%] size-[78%]"
              src={`/img/molho-${molho}.webp`}
              alt=""
              loading="lazy"
            />
            {!semQueijo && (
              <img
                className="inset-[13%] size-[74%]"
                src="/img/mucarela.webp"
                alt=""
                loading="lazy"
              />
            )}
            {itens.flatMap((id) =>
              lugares(id).map((l, i) => {
                const tam = coberturas[id].tam * 100;
                return (
                  <img
                    key={`${id}-${i}`}
                    src={`/img/peca-${id}.webp`}
                    alt=""
                    loading="lazy"
                    style={{
                      width: `${tam}%`,
                      height: `${tam}%`,
                      left: `${50 + l.x * 100 - tam / 2}%`,
                      top: `${50 + l.y * 100 - tam / 2}%`,
                      transform: `rotate(${l.giro}deg) scale(${l.escala})`,
                    }}
                  />
                );
              }),
            )}
          </>
        )}
      </div>
    </div>
  );
}
