export const contato = {
  /** Só números, com 55 e DDD. Enquanto for zeros, o WhatsApp abre sem destinatário válido. */
  whatsapp: '5500000000000',
  telefone: '(00) 00000-0000',
  instagram: 'forneria',
  endereco: ['Rua do Forno, 128', 'Centro'],
};

/** Horário por dia da semana (0 = domingo). Horas em decimal: 18.5 = 18h30. */
export const horarios: Record<number, readonly [number, number] | null> = {
  0: [18, 23],
  1: null,
  2: [18, 23],
  3: [18, 23],
  4: [18, 23],
  5: [18, 24],
  6: [18, 24],
};
