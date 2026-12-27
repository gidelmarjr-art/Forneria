# Forneria

Site de uma pizzaria de forno a lenha de alto padrão. O visitante conhece a casa, escolhe um favorito ou **monta a própria pizza** e envia o pedido pronto pelo WhatsApp.

![Abertura do site: o nome Forneria atrás de uma pizza de calabresa](docs/abertura.webp)

**Neste arquivo:** [O que o site faz](#o-que-o-site-faz) · [As páginas](#as-páginas) · [Como rodar](#como-rodar) · [Como mudar o conteúdo](#como-mudar-o-conteúdo) · [Como o projeto é organizado](#como-o-projeto-é-organizado) · [Como funciona por dentro](#como-funciona-por-dentro) · [Antes de publicar](#antes-de-publicar)

## O que o site faz

- **Entrada animada:** fatias em 3D giram na tela e se juntam em uma pizza inteira.
- **Cabeçalho que acompanha a rolagem:** o nome gigante vira o logotipo, e o botão "Personalize a sua pizza" vai para o canto direito.
- **Favoritos da casa:** seis pizzas em um carrossel, e a cor da seção muda com o sabor.
- **Montador de pizza:** tamanho, massa, molho e 22 coberturas, na pizza inteira ou meio a meio, com o preço atualizado a cada escolha.
- **Pedido pelo WhatsApp:** a mensagem já sai escrita, com a receita e o total.
- **Aberto ou fechado:** o site mostra a situação da casa agora, pelo horário de Brasília.

![Animação: as fatias formam a pizza e, na rolagem, o nome e o botão vão para o cabeçalho](docs/animacao.webp)

## As páginas

### Página inicial (`/`)

#### Favoritos

As pizzas chegam rolando. Dá para arrastar, usar as setas ou tocar nas miniaturas. Cada uma pode ser pedida direto ou aberta no montador, já com a receita.

![Favoritos: Margherita no centro, sobre fundo verde](docs/favoritos.webp)

#### Cardápio

Doze pizzas, com preço por tamanho. A foto acompanha a pizza escolhida.

![Cardápio com a lista de pizzas e os preços](docs/cardapio.webp)

#### Da massa à mesa

| Montagem                                                             | Forno                                               |
| -------------------------------------------------------------------- | --------------------------------------------------- |
| ![A pizza se forma em camadas durante a rolagem](docs/montagem.webp) | ![Pizza dentro do forno a lenha](docs/forno.webp)   |
| **Cozinha**                                                          | **Como pedir**                                      |
| ![Massa descansando e ingredientes da cozinha](docs/cozinha.webp)    | ![Entrega, retirada e salão](docs/pedir.webp)       |
| **A casa**                                                           | **As fatias da abertura**                           |
| ![O salão da pizzaria, com o forno ao fundo](docs/casa.webp)         | ![A pizza se abre em oito fatias](docs/fatias.webp) |

A página termina com as dúvidas frequentes e o rodapé, com contato e horários.

### Montador (`/monte`)

Cada escolha cai sobre a pizza na hora. No meio a meio, cada metade recebe até seis coberturas. Quando a receita está pronta, a pizza vai ao forno e o botão de pedido aparece.

| Na bancada                                                    | No forno                                           |
| ------------------------------------------------------------- | -------------------------------------------------- |
| ![Pizza meio a meio de calabresa e parma](docs/montador.webp) | ![A mesma pizza assando](docs/montador-forno.webp) |

A página também abre com uma receita pronta pelo endereço, por exemplo `/monte?sabor=parma&tamanho=grande`.

### No celular

O site tem uma composição própria para telas de até 900 px de largura.

![Abertura, favoritos, cardápio e montador no celular](docs/celular.webp)

## Como rodar

Você precisa do [Node.js](https://nodejs.org) 20.9 ou mais novo.

```bash
git clone https://github.com/gidelmarjr-art/Forneria.git
cd Forneria
npm install
npm run dev
```

Depois, abra <http://localhost:3200>.

| Comando            | O que faz                                                |
| ------------------ | -------------------------------------------------------- |
| `npm run dev`      | Abre o site em desenvolvimento, na porta 3200            |
| `npm run build`    | Gera a versão final (precisa de internet para as fontes) |
| `npm run start`    | Abre a versão final já gerada, na porta 3201             |
| `npm run tipos`    | Confere os tipos do TypeScript                           |
| `npm run formatar` | Formata os arquivos com o Prettier                       |
| `npm run imagens`  | Refaz as imagens de `public/img` a partir de `materiais` |

## Como mudar o conteúdo

Quase tudo o que se troca no dia a dia está em `src/dados`:

| Quero mudar                             | Arquivo                     |
| --------------------------------------- | --------------------------- |
| WhatsApp, telefone, endereço e horários | `src/dados/contato.ts`      |
| Pizzas, entradas, sobremesas e bebidas  | `src/dados/cardapio.ts`     |
| Pizzas favoritas e a cor de cada uma    | `src/dados/favoritos.ts`    |
| Tamanhos, massas, molhos, coberturas    | `src/dados/ingredientes.ts` |
| Textos de entrega, retirada e salão     | `src/dados/servicos.ts`     |
| Perguntas frequentes                    | `src/dados/duvidas.ts`      |
| Links do menu                           | `src/dados/menu.ts`         |
| Cores e fontes                          | `src/estilos/tema.css`      |

### Como o preço é calculado

O preço das pizzas não é escrito à mão. Ele é a soma do tamanho, da massa e das coberturas, então o cardápio, os favoritos e o montador sempre mostram o mesmo valor.

- Cobertura em meia pizza custa metade.
- Nos tamanhos menores, massa e coberturas custam menos: 80% na média e 60% no broto.
- O total é arredondado, sem centavos.

Exemplo, a pizza grande da foto do montador:

| Item                                                 | Valor     |
| ---------------------------------------------------- | --------- |
| Tamanho grande                                       | R$ 42     |
| Metade 1: calabresa (8), cebola (3) e azeitona (4)   | R$ 7,50   |
| Metade 2: parma (16), rúcula (5) e tomate assado (4) | R$ 12,50  |
| **Total**                                            | **R$ 62** |

## Como o projeto é organizado

```
src/
  app/            Rotas: a página inicial e /monte
  components/
    secoes/       Seções da página inicial, uma por arquivo
    montador/     Montador de pizza
    estrutura/    Cabeçalhos e rodapé
    comuns/       Peças usadas em mais de um lugar
  dados/          Conteúdo editável
  estilos/        Cores, fontes e estilos de cada seção
  lib/            Animação, fatias 3D, links, horário e preços
public/img/       Imagens prontas para o site
materiais/        Imagens originais
scripts/          Preparo das imagens
docs/             Fotos deste README
```

### Tecnologias

| Tecnologia            | Para que serve aqui                       |
| --------------------- | ----------------------------------------- |
| Next.js 16 e React 19 | Páginas e componentes                     |
| TypeScript 7          | Tipos que apontam erros antes de publicar |
| Tailwind CSS 4        | Estilos, com as cores e fontes da marca   |
| Motion 15             | Carrossel, montador e entradas dos textos |
| three.js              | Fatias em 3D da abertura                  |
| sharp                 | Recorte e conversão das imagens para WebP |

## Como funciona por dentro

- **Rolagem:** as cenas presas à tela usam `src/lib/cena.ts`, que informa o avanço da rolagem a cada quadro. A animação só roda enquanto a seção está visível.
- **Nome e botão:** `src/lib/voo.ts` guarda o avanço da viagem até o cabeçalho. `Topo.tsx` calcula, e `Abertura.tsx` acompanha, para os dois andarem juntos.
- **Fatias:** `src/lib/fatias3d.ts` cria as fatias com volume e dobra. Se o aparelho não tiver WebGL, a abertura usa a foto da pizza.
- **Pedido:** `src/lib/links.ts` escreve a mensagem do WhatsApp. O site não tem servidor de pedidos, banco de dados nem pagamento.
- **Acessibilidade:** quem prefere menos movimento no aparelho vê o site sem as animações de rolagem. Há também atalho para o conteúdo e avisos do montador para leitores de tela.

## Antes de publicar

Os dados atuais são **de amostra**. Antes de colocar o site no ar:

- [ ] Trocar WhatsApp, telefone, Instagram, endereço e horários em `src/dados/contato.ts`. O número atual é só de zeros, e o pedido não chega a ninguém.
- [ ] Conferir pizzas, preços, taxa e prazo de entrega com a pizzaria.
- [ ] Conferir as respostas das perguntas frequentes, principalmente a de alergia.
- [ ] Trocar as fotos por fotos reais da casa e das pizzas. As atuais foram geradas por computador.
- [ ] Definir `NEXT_PUBLIC_SITE_URL` com o endereço final, para a imagem de compartilhamento funcionar.
- [ ] Rodar `npm run build` e testar o pedido em um celular.
