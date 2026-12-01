# Aurora Café & Padaria — Cardápio digital

Prova prática de **Web 2**: cardápio digital (delivery) de uma cafeteria e padaria fictícia, com **sacola de pedido funcional**. O projeto usa como referência a tela-modelo "Brasa", com tema, identidade visual e conteúdo próprios.

## Como executar

Não há etapa de build. Basta abrir o `index.html` no navegador, ou servir a pasta com qualquer servidor estático (ex.: extensão *Live Server* do VS Code, ou `npx serve .`). Também funciona publicado no GitHub Pages.

## Estrutura

```
aurora-cafe/
├── index.html      # estrutura semântica da página
├── css/style.css   # design tokens, layout e responsividade
├── js/script.js    # dados do cardápio, sacola e interações
└── README.md
```

## Tecnologias

- **HTML5 semântico**: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `dialog`, `address`.
- **CSS** com o framework **[Pico CSS v2.0.6](https://picocss.com)** (via CDN jsDelivr) e uma folha própria (`css/style.css`), que redefine as variáveis do Pico a partir da paleta do projeto. O layout usa **Grid e Flexbox**, com media queries em 576px, 768px, 900px, 1024px e 1200px.
- **JavaScript puro**, sem bibliotecas. O cardápio é um array de objetos e os cards e a sacola são montados no DOM. Os valores são guardados em centavos (inteiros) para evitar erros de arredondamento.

## Funcionalidades

| Recurso | Descrição |
| --- | --- |
| Sacola de pedido | Adicionar item, aumentar/diminuir quantidade, remover, subtotal, **taxa de entrega fixa de R$ 6,90**, total em R$ e contador no ícone. A sacola fica salva no `localStorage`. |
| Painel lateral (drawer) | A sacola desliza pela direita, com overlay escurecido. Fecha com o botão ×, com um clique fora ou com a tecla Esc. |
| Frete grátis progressivo | Barra (`<progress>`) mostra quanto falta para R$ 60,00. Acima disso, a entrega é grátis. |
| Filtro por categoria | Abas Todos / Cafés / Salgados / Doces / Geladas, também acessíveis pelo menu do topo. |
| Busca por nome | Filtra os itens enquanto o usuário digita, ignorando acentos ("pao" encontra "Pão"). |
| Ordenação | Destaques, menor preço, maior preço e melhor avaliação. |
| Status aberto/fechado | Selo calculado pelo horário do navegador: seg a sáb, 7h–20h; dom, 8h–13h. |
| Tema claro/escuro | Botão no cabeçalho. Respeita a preferência do sistema e a escolha fica salva. |
| Toast e validação | Aviso rápido ao adicionar ou remover item. O campo de CEP tem máscara `00000-000` e validação. |
| Finalizar pedido | Abre um `<dialog>` com o resumo do pedido. Ao confirmar, a sacola é esvaziada (simulação). |

## Design

### Paleta de cores (variáveis CSS em `:root`)

| Variável | Hex (claro) | Hex (escuro) | Uso |
| --- | --- | --- | --- |
| `--paper` | `#FBF8F3` | `#17110E` | Fundo da página |
| `--ink` | `#2E1F1A` | `#F4ECE4` | Texto principal e marca (espresso) |
| `--slate` | `#6F625A` | `#BBAEA3` | Texto secundário |
| `--mist` | `#F2EBE1` | `#241B17` | Superfícies suaves (campos, caixas) |
| `--line` | `#E3D8CA` | `#3A2E28` | Linhas e bordas |
| `--card` | `#FFFFFF` | `#1F1814` | Fundo dos cards |
| `--accent` | `#A0522D` | `#E0995F` | Marca, botões de ação e destaques |
| `--price` | `#2F6B3A` | `#6DC488` | Preços, selo "Aberto agora", frete grátis |
| `--star` | `#C98A12` | `#F2C14E` | Estrelas de avaliação |
| `--danger` | `#B42318` | `#F2837A` | Selo "Fechado" e mensagens de erro |

Cores das categorias (etiquetas e imagens):

| Categoria | Hex |
| --- | --- |
| Cafés | `#6B3E26` |
| Salgados | `#B45309` |
| Doces | `#BE185D` |
| Geladas | `#0E7490` |

As combinações de texto e fundo foram escolhidas para atender ao contraste mínimo AA (4,5:1) do WCAG.

### Tipografia (Google Fonts)

- **Playfair Display** (600/700): logotipo, títulos e preços. É uma serifa elegante, que combina com o clima de cafeteria artesanal.
- **Nunito** (400/600/700): corpo, navegação, botões e formulários. Arredondada e bem legível.

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
```

### Imagens

- As **imagens dos produtos** são SVGs **gerados por código** em `js/script.js` (função `imagemSVG`): um gradiente na cor da categoria, uma textura de pontos e um ícone desenhado à mão (xícara, pão, fatia de bolo, copo). Não há arquivos externos nem questões de licença. Todas têm `alt` descritivo.
- A **ilustração do banner**, o **logotipo** e os **ícones da interface** (busca, sacola, tema, fechar) são SVGs inline feitos para o projeto, no estilo traço dos ícones [Lucide](https://lucide.dev) (licença ISC).
- Se as ilustrações forem trocadas por fotos, os bancos gratuitos recomendados são [Unsplash](https://unsplash.com), [Pexels](https://www.pexels.com) e [Foodiesfeed](https://www.foodiesfeed.com). Mantenha o `alt` descritivo e verifique a licença de cada foto.

## Acessibilidade

- Link "Pular para o cardápio", foco visível em todos os elementos interativos e `aria-label` nos botões que só têm ícone.
- Abas de filtro com `aria-pressed`. Contador de resultados, selo de status e toast com `aria-live`/`role="status"`.
- Gaveta da sacola com `aria-expanded`, `inert` quando fechada, foco movido ao abrir e devolvido ao fechar.
- `prefers-reduced-motion` desativa animações e transições.

---

Projeto acadêmico. Nomes, preços e endereço são fictícios.
