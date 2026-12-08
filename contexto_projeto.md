# CONTEXTO DO PROJETO — Pauzinhos (Guimarães)

## 1. Visão Geral e Dados do Cliente
* **Marca:** Pauzinhos
* **Segmento:** Restaurante de comida asiática rápida e tradicional (arroz, massas/wok e sushi).
* **Localização:** Espaço Guimarães (centro comercial), Guimarães, Portugal.
* **Horário de Referência:** 10:00 – 23:00 (ex.: terça-feira).
* **Contacto Telefónico:** `253 168 615`
* **Posicionamento:** Sabores clássicos e tradicionais da Ásia preparados na hora, com foco em rapidez, clareza de oferta e conveniência para refeições no shopping ou take-away.

---

## 2. Identidade Visual (Aprovada)
* **Conceito do Logótipo:** Evolução fiel da assinatura original `PAUZINHOS`, mantendo o **"O"** representado por uma peça de sushi (maki) vista de cima e o **"S"** formado pelos noodles a sair de uma taça inclinada com pauzinhos, agora com tipografia geométrica/arredondada mais encorpada e legível.
* **Versão Principal:** Fundo **Creme Arroz** com tipografia em **Preto Nori**, taça em **Amarelo Yuzu** e sushi em **Vermelho Salmão**.
* **Símbolo / Ícone Reduzido:** Conjunto isolado do **sushi maki + taça inclinada com pauzinhos e noodles** (sem texto), para favicon, avatares e selos.

### Paleta de Cores Oficial
| Token / Nome | Hex | Uso Principal |
| :--- | :--- | :--- |
| **Creme Arroz** (Fundo Base) | `#F4F1EA` | Fundo principal da página, cartões limpos e respiro visual |
| **Preto Nori** (Texto / Estrutura) | `#2B2B2B` | Tipografia principal, títulos, preços, ícones e blocos de contraste |
| **Amarelo Yuzu** (Destaque) | `#FFD700` | Badges de estado/promoção, selos de destaque e acentos visuais |
| **Vermelho Salmão** (Ação / CTA) | `#FA8072` | Botões de ação principais (CTAs), chamadas para ementa e realces |

---

## 3. Arquitetura do Website (Mobile-First)
* **Objetivo:** Página web responsiva desenhada primeiro para telemóvel (`360px` – `430px`, acesso rápido via QR Code ou pesquisa no shopping) e adaptada fluidamente para desktop (`≥ 1024px`, largura máxima centrada de `1200px`).
* **Princípios de UX:**
  * Foco na zona do polegar (*Thumb Zone*) em dispositivos móveis.
  * Leitura rápida (*scannability* em 5 segundos) sem blocos longos de texto.
  * Preços visíveis e filtragem instantânea da ementa sem recarregar a página.

### Estrutura das Secções
1. **Top Bar (Sticky):**
   * *Mobile:* Logótipo reduzido à esquerda + atalho telefónico (`tel:253168615`) + menu simples à direita.
   * *Desktop:* Logótipo completo à esquerda + links de navegação (*Destaques*, *Ementa*, *Take-Away*, *Localização*) + botão CTA em **Vermelho Salmão** (`Ligar / Encomendar`).
2. **Hero Section:**
   * *Mobile (1 coluna):* Badge de estado (`Aberto hoje • 10:00 – 23:00` com indicador Amarelo Yuzu), título curto (*"Sabores clássicos da Ásia, preparados na hora em Guimarães"*), imagem apetitosa em destaque e dois botões empilhados (`Ver Ementa` e `Como Chegar`).
   * *Desktop (2 colunas — 55% texto / 45% imagem):* Texto e botões lado a lado à esquerda; fotografia/composição visual à direita.
3. **Destaques da Casa (3 Pilares):**
   * Categorias: **Sushi & Combinados**, **Massas & Wok**, **Arroz & Clássicos**.
   * *Mobile:* Carrossel horizontal deslizável (*swipe*) com selo *Mais Pedido* em Amarelo Yuzu.
   * *Desktop:* Grelha fixa de 3 colunas iguais.
4. **Ementa Digital Interativa:**
   * Barra de filtros por categoria: `Todos`, `Menus Almoço`, `Sushi`, `Wok & Massas`, `Arroz`, `Bebidas` (sticky no topo ao fazer scroll no mobile).
   * *Mobile:* Lista vertical de cartões compactos (nome do prato, descrição curta de 1 linha, preço destacado à direita).
   * *Desktop:* Grelha de 2 colunas para facilitar comparação rápida.
5. **Bloco Take-Away & Rapidez:**
   * Cartão contrastante em **Preto Nori** (`#2B2B2B`) com texto **Creme Arroz** (`#F4F1EA`) e destaques **Amarelo Yuzu** (`#FFD700`), explicando o fluxo rápido: *1. Escolha na Ementa → 2. Ligue e Encomende → 3. Levante sem Fila*.
6. **Localização, Horários e Rodapé:**
   * Horário detalhado (com destaque para `10:00 – 23:00`), localização no Espaço Guimarães, botão para abrir direções no mapa, telefone clicável (`253 168 615`) e símbolo reduzido no rodapé.
7. **Mobile Action Bar (Fixa no Fundo — apenas Mobile):**
   * Barra fixa inferior com dois botões imediatos: **Ementa Completa** (scroll suave) e **Ligar Agora** (`tel:253168615`).

---

## 4. Diretrizes Técnicas para Implementação
* **Stack Base:** HTML5 semântico, CSS3 moderno (variáveis CSS `:root` com a paleta oficial, Flexbox e CSS Grid *mobile-first*) e JavaScript vanilla leve para filtro de categorias da ementa e menu mobile.
* **Assets Locais Esperados (pasta `assets/`):**
  * `logo-pauzinhos.png` (versão horizontal completa em fundo `#F4F1EA`)
  * `icone-pauzinhos.png` (símbolo reduzido sushi + taça)
  * `hero-prato.jpg` (imagem principal de wok/sushi)