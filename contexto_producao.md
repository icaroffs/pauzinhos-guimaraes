# Contexto de Produção — Pauzinhos

**Última atualização:** 08/12/2026
**Estado:** hotsite completo e validado, publicado em ambiente de teste (GitHub Pages), pronto para revisão de conteúdos.
**Pasta do projeto:** `C:\xampp\htdocs\pauzinhos_guimaraes`
**Pré-visualização local:** `http://localhost/pauzinhos_guimaraes/` (XAMPP/Apache)
**Ambiente de teste (online):** https://icaroffs.github.io/pauzinhos-guimaraes/
**Repositório:** https://github.com/icaroffs/pauzinhos-guimaraes (público, branch `main`)
**Versionamento:** repositório Git inicializado e ligado ao GitHub; publicação automática via GitHub Pages a cada `git push` na `main`.
**Servidor local de testes:** parado (porta 8088 livre).

---

## 1. Onde paramos

O site de uma página (landing page/hotsite) do **Pauzinhos** está implementado,
com o novo logótipo integrado e sem erros conhecidos de layout, JavaScript ou
acessibilidade. Foi publicado um **ambiente de teste** em GitHub Pages
(https://icaroffs.github.io/pauzinhos-guimaraes/), marcado como `noindex` para
não ser indexado, e está pronto para a fase de validação de conteúdos com o
cliente.

O trabalho que falta não é de desenvolvimento base: são confirmações de dados
reais (ementa, preços, horário, fotografias), definição de domínio/hosting
definitivo, substituição de URLs relativas de partilha por URLs absolutas e
remoção do bloqueio de indexação do ambiente de teste.

---

## 2. Entregue

- Página única responsiva, mobile-first, em HTML5 + CSS3 + JavaScript vanilla.
- Top bar sticky com logótipo, navegação desktop, telefone e menu mobile.
- Hero com estado aberto/fechado dinâmico, imagem, CTAs e selo “Feito na hora”.
- Secção de destaques com 3 categorias e carrossel horizontal no mobile.
- Ementa interativa com 22 itens, filtros por categoria e contagem automática.
- Barra de filtros sticky durante o scroll no mobile.
- Bloco escuro de take-away com os 3 passos do fluxo.
- Localização, horário, telefone, mapa ilustrado e ligação para o Google Maps.
- Rodapé completo e barra fixa de ações no fundo (apenas mobile).
- Imagens responsivas WebP com fallback JPG.
- Fontes **Baloo 2** e **Nunito Sans** alojadas localmente.
- SEO base: title, meta description, Open Graph, Twitter Card, JSON-LD
  `Restaurant`, `robots`, favicons e apple touch icon.
- Documentação de edição/publicação em `README.md`.

---

## 3. Identidade visual aplicada

Paleta oficial:

| Token | Hex |
| --- | --- |
| Creme Arroz | `#F4F1EA` |
| Preto Nori | `#2B2B2B` |
| Amarelo Yuzu | `#FFD700` |
| Vermelho Salmão | `#FA8072` |

Logótipo e ícone finais foram integrados a partir das imagens fornecidas:

- `assets/logo-pauzinhos.png` e `assets/logo-pauzinhos.webp`
  (horizontal, fundo transparente, usado no cabeçalho e OG image).
- `assets/icone-pauzinhos.png` (símbolo reduzido, usado no selo e rodapé).
- `assets/favicon-32.png`, `assets/favicon-64.png`,
  `assets/apple-touch-icon.png`.
- `assets/og-image.jpg` — 1200×630, regenerada com a nova marca.
- Imagens originais fornecidas preservadas em `assets/source/`.

Nota: o logótipo atual é **raster** (PNG/WebP). Se o cliente fornecer uma versão
vetorial (SVG/PDF), deve ser preferida para impressão e ecrãs de alta densidade;
os tamanhos e nomes de ficheiro podem ser mantidos.

Os SVGs provisórios (`logo-pauzinhos.svg`, `icone-pauzinhos.svg`,
`favicon.svg`) foram removidos por já não serem referenciados.

---

## 4. Estrutura do projeto

```text
index.html              Página completa, ementa e JSON-LD
css/styles.css          Estilos, variáveis, breakpoints e estados
js/main.js              Menu mobile, filtros, carrossel, status, reveals
assets/                 Logótipo, ícone, favicons, OG, fotos e fontes
assets/source/          Imagens originais do logótipo/ícone
contexto_projeto.md     Briefing original
contexto_producao.md    Este documento
README.md               Instruções de edição e publicação
```

### Assets principais

- `hero-prato.jpg` / `.webp` / `-800.webp` — imagem do hero.
- `destaque-sushi.jpg` / `.webp` / `-800.webp`
- `destaque-wok.jpg` / `.webp` / `-800.webp`
- `destaque-arroz.jpg` / `.webp` / `-800.webp`
- Fontes em `assets/fonts/`.
- Fotografias atuais são de **Unsplash** (stock), não do restaurante.

---

## 5. Comportamentos implementados

- **Filtros da ementa:** `Todos` (22), `Menus Almoço` (3), `Sushi` (5),
  `Wok & Massas` (5), `Arroz` (4), `Bebidas` (5).
- **Links dos destaques** aplicam automaticamente o filtro correspondente.
- **Carrossel mobile:** 3 dots com área de toque de 24 px.
- **Estado aberto/fechado:** calculado a cada minuto, entre 10:00 e 23:00.
  - Aberto: “Aberto agora • 10:00 – 23:00”.
  - Antes das 10:00: “Fechado agora • abre às 10:00”.
  - Depois das 23:00: “Fechado agora • abre amanhã às 10:00”.
- **Menu mobile:** abre/fecha com Escape, `inert` nas restantes regiões,
  foco no primeiro link, scroll da página bloqueado.
- **Header:** ganha estado visual após scroll.
- **Barra mobile fixa:** “Ementa Completa” e “Ligar Agora”.
- **Sem JavaScript:** todo o conteúdo e os 22 itens continuam visíveis;
  o estado mostra o fallback “Horário • 10:00 – 23:00”.
- **Movimento reduzido:** respeita `prefers-reduced-motion`.
- **Ano do rodapé:** atualizado dinamicamente.

### Breakpoints relevantes

- `< 560 px`: CTAs do hero empilhados.
- `≥ 560 px`: CTAs em linha.
- `< 900 px`: navegação desktop escondida, menu mobile e barra fixa ativos.
- `≥ 900 px`: navegação desktop, grelha de 3 destaques e barra mobile oculta.
- `≥ 1024 px`: layout desktop alargado; ementa em 2 colunas.
- Testado sem overflow horizontal de **320 px a 1920 px**.

---

## 6. Dados de referência usados

- **Telefone:** `253 168 615` (`tel:+351253168615`).
- **Horário:** segunda a domingo, `10:00 – 23:00`.
- **Morada:** Espaço Guimarães, Guimarães, Portugal.
- **Preços:** valores de referência na ementa (ex.: Combinado 18,90 €).
- **Mapa:** ilustração local com ligação para direções no Google Maps;
  não existe iframe incorporado (evita cookies de terceiros e falhas de loading).

---

## 7. QA realizado em 07/12/2026

- Chrome headless em `320, 360, 390, 430, 600, 768, 900, 1024, 1280, 1440,
  1920 px`.
- Mobile `390×844`, tablet `768/900/1024`, desktop `1440×950`.
- **0** erros de consola, `pageerror` ou pedidos falhados.
- **0** imagens quebradas; todas as fontes carregadas.
- **0** overflow horizontal.
- Axe-core: **0 violações** em mobile, desktop e menu mobile aberto
  (`wcag2a`, `wcag2aa`, `wcag22aa`, `best-practice`).
- `html-validate`: sem erros (regra estilística `tel-non-breaking` desativada;
  os números visíveis usam `&nbsp;`).
- Testados: filtros e contagens, link dos destaques, dots do carrossel,
  barra de filtros sticky, barra mobile, menu mobile, `tel:`, estado
  aberto/fechado em três horários simulados e funcionamento sem JS.
- Corrigidos: âncoras para o topo, área de toque dos dots, contraste do rodapé,
  foco/inert do menu e espaçamento do hero desktop.
- Servidor local de testes encerrado no fim da validação.

---

## 8. Pendências antes de publicar

### Conteúdo / cliente

- [ ] Confirmar ementa, preços, alergénios e disponibilidade.
- [ ] Confirmar horário real e eventuais exceções (feriados).
- [ ] Confirmar telefone e morada.
- [ ] Aprovar as fotografias de stock ou fornecer fotografias reais do espaço.
- [ ] Fornecer logótipo vetorial, se existir.
- [ ] Confirmar redes sociais a incluir (atualmente não existem links sociais).

### Técnico / publicação

- [ ] Definir domínio e hosting.
- [ ] Substituir `og:image`, `twitter:image` e `image` do JSON-LD por URLs
      absolutas com o domínio final.
- [ ] Adicionar `canonical` e, se aplicável, `url` ao JSON-LD.
- [ ] Testar pré-visualização de partilha (WhatsApp, Facebook, LinkedIn).
- [ ] Testar em iPhone/Android reais, incluindo safe areas.
- [ ] Remover `robots.txt` com `Disallow: /` (bloqueio de indexação) usado no
      ambiente de teste, antes da publicação oficial.
- [ ] Opcional: `sitemap.xml`, `robots.txt`, página 404, manifest PWA.
- [ ] Opcional: analytics e banner de cookies — só se forem introduzidos
      scripts de tracking; atualmente o site não usa cookies de terceiros.
- [x] Inicializar repositório Git e criar um primeiro commit (repositório
      público `icaroffs/pauzinhos-guimaraes`, branch `main`).
- [x] Publicar ambiente de teste em GitHub Pages.

---

## 9. Limitações conhecidas

- Ementa e preços são **estáticos** em `index.html`; não há CMS/backoffice.
- Não existe encomenda online nem pagamento; o fluxo é telefónico, conforme o
  briefing.
- O mapa é ilustrativo e abre o Google Maps; não está incorporado.
- As imagens são de stock (Unsplash), não do restaurante.
- O logótipo é raster.
- As URLs de Open Graph continuam relativas até haver domínio definido, pelo
  que a pré-visualização de partilha pode não aparecer correta no ambiente de
  teste.
- O ambiente de teste bloqueia indexação (`robots.txt` com `Disallow: /`); não
  deve ser tratado como site oficial até essa regra ser removida e o domínio
  definitivo ser configurado.

---

## 10. Como retomar

1. Abrir com XAMPP: `http://localhost/pauzinhos_guimaraes/`.
2. Alternativa local:

   ```bash
   cd C:\xampp\htdocs\pauzinhos_guimaraes
   php -S 127.0.0.1:8088
   ```

3. Editar conteúdos conforme `README.md`.
4. Validar novamente com o browser em mobile e desktop.
5. Publicar atualizações no ambiente de teste:

   ```bash
   git add -A
   git commit -m "Descrição da alteração"
   git push
   ```

   O GitHub Pages reconstrói o site automaticamente (~1 minuto) em
   https://icaroffs.github.io/pauzinhos-guimaraes/.
6. Antes da publicação oficial: definir domínio/hosting, remover o `robots.txt`
   de bloqueio e atualizar as URLs absolutas de SEO/partilha.

**Próximo passo recomendado:** validação da ementa, preços, horário e
fotografias com o cliente; em paralelo, definição de domínio/hosting para
fechar a configuração de SEO e partilha.

---

## 11. Histórico resumido de decisões

- Abordagem sem framework/build: HTML, CSS e JS puros.
- Ementa estática para funcionar sem JavaScript; JS apenas filtra.
- Imagens WebP responsivas com fallback JPG.
- Fontes self-hosted para evitar dependência do Google Fonts em runtime.
- Estado aberto/fechado calculado no cliente, sem backend.
- Mapa substituído por ilustração + link externo, em vez de iframe.
- Novo logótipo raster integrado; assets provisórios removidos.
- Imagens-fonte do logótipo guardadas em `assets/source/`.
- Correções finais de acessibilidade e de navegação por âncoras.
