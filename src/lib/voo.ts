/**
 * A viagem da abertura para o cabeçalho: ao começar a rolagem, o nome gigante vira o logotipo e o botão
 * debaixo dos links vai para a direita. Quem calcula é components/estrutura/Topo.tsx; a Abertura só lê,
 * para os dois andarem no mesmo passo.
 */
export const voo = {
  /** 0 na abertura, 1 com tudo no cabeçalho. */
  v: 0,
  /** Centro do logotipo do cabeçalho, em pixels da tela, e o tamanho da sua letra. */
  x: 0,
  y: 0,
  letra: 22,
};
