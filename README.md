# 🍔 Burger Land — Site Oficial

Site institucional e cardápio digital feito em **HTML, CSS e JavaScript puros**, com identidade visual inspirada no Locker Land.

## 📂 Estrutura

- `index.html` — Página principal com todas as seções
- `css/` — Estilos (reset, style, responsive)
- `js/` — Scripts (main, menu, animations)
- `images/` — Imagens organizadas por categoria
- `assets/` — Fontes e favicon

## 🧩 Seções da página

1. **Hero** — chamada principal e cards inclinados dos destaques
2. **Cardápio** — produtos com filtros por categoria (Todos, Burgers, Combos, Bebidas)
3. **Pedido (CTA)** — cartão amarelo com botões para iFood e WhatsApp
4. **Rodapé** — navegação, contatos e redes

## ✏️ Personalização obrigatória

Antes de publicar, troque os dados de exemplo:

- **iFood:** procure por `https://www.ifood.com.br/` no `index.html` e substitua pelo link da sua loja.
- **WhatsApp:** procure por `5511999999999` no `index.html` e troque pelo número da loja (formato internacional, sem espaços).
- **Telefone:** edite o link `tel:` no rodapé do `index.html`.
- **Produtos e preços:** edite os `article.product-card` no `index.html`. Cada card usa `data-category="burgers"`, `"combos"` ou `"bebidas"` para funcionar com os filtros.

## 🖼️ Imagens

Os cards já usam as fotos otimizadas de `images/gallery/` (`hamburger-card.webp`, `bacon-card.webp` e `combo-card.webp`). Para trocar por outras fotos:

1. Coloque as imagens em `images/gallery/` (de preferência em WebP, com fundo transparente).
2. No `index.html`, troque o `src` da imagem dentro de `.card-tilt__media` ou `.product-card__visual`.

```html
<img class="card-tilt__img" src="images/gallery/seu-burger.webp" alt="Nome do burger" />
```

```html
<img class="product-card__img" src="images/gallery/seu-burger.webp" alt="Nome do burger" />
```

Sugestões de imagens:

- `images/hero/hero-bg.jpg` — fundo do hero (1920x1080)
- `images/menu/*.png` — fotos dos hambúrgueres (fundo transparente)
- `images/icons/logo.svg` — logo do site
- `images/videos/video-1.mp4` — vídeo promocional
- `images/videos/poster-1.jpg` — thumbnail do vídeo

## 🎨 Cores

Edite as variáveis no início de `css/style.css`:

```css
:root {
  --bg-color: #d32f2f;      /* vermelho principal */
  --color-dark: #2c0e0e;    /* marrom escuro das bordas */
  --color-accent: #ffc107;  /* amarelo mostarda */
  --color-light: #fff9e6;   /* creme de fundo */
  --font-main: "Montserrat", sans-serif;
}
```

## ▶️ Como visualizar

Abra o `index.html` no navegador ou rode um servidor local:

```bash
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.
