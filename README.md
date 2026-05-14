# Gladiadores de Belathron

Site estatico de referencia para o jogo **Gladiadores de Belathron**, com paginas para universo, regras, herois, poderes, decks, equipamentos, neblina e referencia rapida.

## Como abrir

Abra o arquivo `index.html` direto no navegador.

Nao precisa instalar dependencias nem rodar servidor local.

## Paginas

- `index.html`: universo e contexto do jogo.
- `rules.html`: regras principais.
- `heroes.html`: galeria e fichas dos herois.
- `powers.html`: poderes por heroi.
- `decks.html`: poderes gerais e imagens de cartas.
- `equipment.html`: equipamentos.
- `fog.html`: cartas de neblina.
- `reference.html`: referencia rapida.

## Estrutura

- `css/style.css`: estilos globais, cards, herois, poderes, decks e responsividade.
- `js/data.js`: dados estruturados dos herois, atributos, cartas e poderes.
- `poderes/`: imagens usadas nos poderes gerais e em cartas com arte.
- Imagens na raiz: retratos dos herois e algumas artes usadas em cartas.

## Editando herois

As fichas em `heroes.html` estao estaticas. Para alterar algo visivel na pagina, edite diretamente o bloco do heroi em `heroes.html`.

O arquivo `js/data.js` mantem uma copia estruturada dos dados. Use ele como base ou backup para nomes, atributos, cartas e poderes.

Cada heroi atualmente tem:

- 6 atributos: Vida, Fisico, Armadura, Magia, Resistencia e Velocidade.
- 3 cartas de acao.
- 4 poderes.

## Editando cartas de acao

As cartas de acao ficam dentro de:

```html
<div class="cards-row">
  <div class="action-card card-magic">
    ...
  </div>
</div>
```

Para trocar a imagem de uma carta, use:

```html
<span class="card-art-icon">
  <img src="poderes/nome-da-imagem.png" class="card-icon-img" alt="Nome da Carta">
</span>
```

## Editando poderes gerais

Em `decks.html`, cada poder geral usa este formato:

```html
<article class="general-power-card">
  <div class="general-power-top">
    <div class="general-power-icon">
      <img src="poderes/sua-imagem.png" alt="Icone do poder">
    </div>
    <div>
      <div class="general-power-kicker">Poder geral</div>
      <h3>NOME DO PODER</h3>
    </div>
  </div>
  <div class="general-power-meta">
    <span>Editar</span>
  </div>
</article>
```

As imagens dos poderes gerais sao circulares por CSS.

## Imagens

Coloque novas imagens de poderes em `poderes/`.

Depois use o caminho assim:

```html
<img src="poderes/minha-imagem.png" alt="Descricao da imagem">
```

Evite mudar nomes de arquivos ja usados no HTML, porque isso quebra a imagem na pagina.

## Observacao

O projeto nao usa build, framework ou backend. Tudo e HTML, CSS e arquivos locais.
