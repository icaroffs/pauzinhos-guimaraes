# Pauzinhos — Hotsite

Página web responsiva para o restaurante **Pauzinhos**, no Espaço Guimarães.
Construída em HTML5, CSS3 (variáveis, Flexbox e Grid) e JavaScript vanilla, sem
dependências de build.

> Estado da produção, QA e pendências: ver [`contexto_producao.md`](contexto_producao.md).

**Ambiente de teste:** https://icaroffs.github.io/pauzinhos-guimaraes/
(repositório: https://github.com/icaroffs/pauzinhos-guimaraes).

## Pré-visualizar

Com o XAMPP/Apache ativo, abra:

```text
http://localhost/pauzinhos_guimaraes/
```

Também pode servir a pasta com qualquer servidor estático, por exemplo:

```bash
php -S 127.0.0.1:8088
```

## Estrutura

```text
index.html              Página completa, ementa e dados estruturados (JSON-LD)
css/styles.css          Estilos, breakpoints e paleta da marca
js/main.js              Menu mobile, filtros, carrossel, estado aberto/fechado
assets/                 Fotografias, logótipo, ícone, favicons e fontes
assets/source/          Imagens originais fornecidas para o logótipo/ícone
```

## Editar conteúdos

- **Ementa:** cada prato é um `<article class="menu-item">` em `index.html`.
  O atributo `data-category` (`almoco`, `sushi`, `wok`, `arroz`, `bebidas`)
  controla o filtro. A contagem é atualizada automaticamente pelo JavaScript.
- **Horário:** além do texto visível, atualize o intervalo em `js/main.js`
  (`updateStatus`) e o `openingHoursSpecification` no JSON-LD de `index.html`.
- **Telefone:** procure por `253` em `index.html`; os links usam
  `tel:+351253168615`.
- **Logótipo:** substitua `assets/logo-pauzinhos.png` e
  `assets/logo-pauzinhos.webp` (o `<picture>` escolhe WebP quando disponível).
  O ícone usado no cabeçalho, rodapé e favicons está em
  `assets/icone-pauzinhos.png`.
- **Imagem de partilha (Open Graph):** `assets/og-image.jpg`, em 1200×630.

## Antes de publicar

- Atualize `og:image`, `twitter:image` e o campo `image` do JSON-LD para URLs
  **absolutas** (por exemplo, `https://pauzinhos.pt/assets/og-image.jpg`), pois
  alguns serviços de partilha não resolvem caminhos relativos.
- Confirme preços, alergénios, horário e disponibilidade com o restaurante.
- Substitua as fotografias de stock por imagens reais do espaço, se desejar.
  As fotos atuais são do Unsplash e podem ser trocadas mantendo os mesmos nomes
  de ficheiro e proporções.

## Créditos

- Tipografia: **Baloo 2** e **Nunito Sans** (Google Fonts, SIL Open Font License).
- Fotografias: [Unsplash](https://unsplash.com).
- Logótipo e ícone: fornecidos pelo cliente.
