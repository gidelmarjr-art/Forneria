import { horarios } from '@/dados';

const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'] as const;
export const hora = (h: number) =>
  h === 24
    ? 'meia-noite'
    : `${Math.floor(h)}h${h % 1 ? String(Math.round((h % 1) * 60)).padStart(2, '0') : ''}`;

export const semana = [2, 3, 4, 5, 6, 0, 1].map((dia) => {
  const f = horarios[dia];
  return {
    dia,
    nome: DIAS[dia] ?? '',
    texto: f ? `${hora(f[0])} à${f[1] === 24 ? '' : 's'} ${hora(f[1])}` : 'Fechado',
  };
});

/** Situação da casa agora, no horário de Brasília. */
export function situacao(agora = new Date()): { aberto: boolean; texto: string; dia: number } {
  const sp = new Date(agora.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const dia = sp.getDay();
  const h = sp.getHours() + sp.getMinutes() / 60;
  const hoje = horarios[dia];
  const as = (v: number) => (v === 24 ? 'à meia-noite' : `às ${hora(v)}`);
  if (hoje && h >= hoje[0] && h < hoje[1])
    return { aberto: true, texto: `Aberto agora, fecha ${as(hoje[1])}`, dia };
  if (hoje && h < hoje[0]) return { aberto: false, texto: `Abre hoje ${as(hoje[0])}`, dia };
  for (let d = 1; d <= 7; d++) {
    const prox = (dia + d) % 7;
    const f = horarios[prox];
    if (f)
      return {
        aberto: false,
        texto: `Fechado agora, abre ${d === 1 ? 'amanhã' : DIAS[prox]?.toLowerCase()} ${as(f[0])}`,
        dia,
      };
  }
  return { aberto: false, texto: 'Fechado', dia };
}
