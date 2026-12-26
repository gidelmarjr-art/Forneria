import { Icone3D } from './Icone3D';
import { Surge } from './Movimento';

const ETAPAS = [
  { icone: 'massa', nome: 'Massa de 48 horas', texto: 'Farinha, água, sal e fermento. O tempo faz as bolhas grandes e deixa a massa leve.' },
  { icone: 'tomate', nome: 'Molho de tomate e mais nada', texto: 'Tomate pelado amassado à mão, sal e orégano. Vai cru para a massa e cozinha no forno.' },
  { icone: 'chama', nome: 'Lenha do começo ao fim', texto: 'O calor alto estufa a borda, tosta por fora e deixa o miolo macio.' },
];

export function Preparo() {
  return (
    <section aria-labelledby="t-preparo" className="bg-[#040202] pb-secao text-farinha">
      <div className="relative">
        <img src="/img/foto-miolo.webp" width={1536} height={1024} loading="lazy" alt="Corte da borda da pizza, com bolhas grandes de ar por dentro" className="ml-auto h-[92svh] w-[76%] object-cover object-[0%_50%] max-md:w-full max-md:h-[70svh] max-md:object-[78%_50%]" />
        <div className="absolute inset-y-0 left-margem flex max-w-[40%] flex-col justify-center max-md:static max-md:mx-margem max-md:mt-8 max-md:max-w-none">
          <Surge><h2 id="t-preparo">Borda que estala</h2></Surge>
          <Surge atraso={0.08}><p className="mt-6 max-w-sm text-lead">Por dentro, a borda é quase só ar. É o que acontece quando ninguém tem pressa com a massa.</p></Surge>
        </div>
      </div>
      <ol className="mx-margem mt-20 grid grid-cols-3 gap-x-10 gap-y-14 max-md:mt-16 max-md:grid-cols-1">
        {ETAPAS.map((e, i) => (
          <li key={e.icone} className="max-md:grid max-md:grid-cols-[104px_1fr] max-md:items-center max-md:gap-5">
            <Surge atraso={i * 0.09}><Icone3D id={e.icone} atraso={i * 1.1} className="w-[min(15rem,72%)] max-md:w-full" /></Surge>
            <Surge atraso={0.08 + i * 0.09}><h3 className="mt-6 max-md:mt-0">{e.nome}</h3><p className="mt-2.5 max-w-sm">{e.texto}</p></Surge>
          </li>
        ))}
      </ol>
    </section>
  );
}
