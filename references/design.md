# Manual de Design & Engenharia Reversa (design.md)

Este documento centraliza as referências visuais, especificações de tipografia, tokens de interface e boas práticas para guiar a criação de componentes com padrão de design profissional ("sem cara de IA").

---

## 1. Princípios do Design System

* **Adeus aos clichês de IA:** Nada de gradientes roxo/azul saturados no centro da tela, cards com bordas fluorescentes descontextualizadas ou layouts puramente genéricos.
* **Tipografia intencional:** Contraste marcante entre uma base sem serifa técnica e acentos editoriais expressivos (serifas elegantes ou itálicos fluídos).
* **Superfícies táteis:** Uso de micro-bordas de 1px (`border-zinc-200/80` ou `border-white/10`) e sombras de elevação sutis (`shadow-subtle`) em vez de sombras difusas pesadas.
* **Espaçamento e ritmo:** Layouts que respiram com paddings verticais generosos (`py-20`, `py-32`) e densidade alta e compacta nos componentes internos (`gap-2`, `gap-3`).

---

## 2. Exemplos Locais Salvos (`references/`)

| Arquivo | Origem | Arquétipo Visual | Destaques Técnicos & Componentes |
| :--- | :--- | :--- | :--- |
| **`exemplo1.html`** | [Amos Cimpean](https://amoscimpean.com) | Minimalismo Suíço & Studio Editorial | • Fontes: *Inter Tight*, *STK Bureau Serif*<br>• Grid editorial assimétrico<br>• Listas de projetos com interações de hover refinadas<br>• Monocromático de alto contraste |
| **`exemplo2.html`** | [Sincerotto](https://sincerotto.it) | Craft, Design de Interiores & Luxo | • Fontes: *Merriweather*, *Roboto*<br>• Imagens em alta fidelidade com sobreposição suave<br>• Tipografia acolhedora e calorosa<br>• Hero com narrativa visual |
| **`exemplo3.html`** | [Sail Racing](https://sailracing.com/row-en) | Technical High-Performance & Sport | • Fontes: *DIN* industrial (*din_bold*, *din_regular*)<br>• Badges técnicas de especificações<br>• Cards de produtos utilitários de alta densidade<br>• Modo escuro/claro com contrastes precisos |
| **`exemplo4.html`** | [Mestra](https://withmestra.com) | Modern Infrastructure & DevTools | • Fontes: *Inter*, *Fraunces* (itálico editorial em palavras-chave)<br>• Bento grid com micro-brilho tátil<br>• 47+ ícones e micro-gráficos SVG vetorizados<br>• Headers flutuantes com `backdrop-blur` |

---

## 3. Catálogo de Referências Visuais Externas

As 12 referências principais organizadas por perfil de produto:

### A. Estúdios Criativos & Design Editorial
1. **[madegood.space](https://madegood.space)** — Portfólio de estúdio com transições cinematográficas, tipografia grotesca pura e grids autorais.
2. **[amoscimpean.com](https://amoscimpean.com)** (`exemplo1.html`) — Minimalismo europeu rigoroso e tipografia com entrelinha elegante.
3. **[program.studio](https://program.studio)** — Estúdio digital de excelência com visual limpo e arquitetura de grid precisa.

### B. SaaS Moderno & Infraestrutura Técnica
4. **[withmestra.com](https://withmestra.com)** (`exemplo4.html`) — Plataforma de infraestrutura com UI escura, micro-bordas e tipografia mista (Inter + Fraunces).
5. **[shortscut.com](https://shortscut.com)** — Diretório visual e ferramenta ágil com foco em densidade de informação limpa.
6. **[primeiro-ai.com](https://primeiro-ai.com)** — Interface de IA de ponta com micro-interações, dark mode e cartões de métricas.
7. **[finalfinal-beta.vercel.app](https://finalfinal-beta.vercel.app)** — Aplicação moderna padrão Vercel/Linear com componentes atômicos táteis.

### C. Marcas de Luxo, Arquitetura & E-commerce Físico
8. **[sincerotto.it](https://sincerotto.it)** (`exemplo2.html`) — Marcenaria e móveis sob medida com fotografia imersiva e serifa clássica.
9. **[www.ceragres.ca](https://www.ceragres.ca)** — Cerâmicas e arquitetura de interiores com navegação limpa e catálogo sofisticado.
10. **[sailracing.com](https://sailracing.com/row-en)** (`exemplo3.html`) — Roupas técnicas marítimas com padrão visual industrial alemão.

### D. Identidade Visual Expressiva & Cultura Contemporânea
11. **[sour.gg](https://sour.gg)** — Agência criativa com tipografia display de forte impacto e visual arrojado.
12. **[aerukart.com](https://aerukart.com)** — Marca esportiva de karting com tipografia em itálico veloz, preta e branca de alto contraste.

---

## 4. Guia Tipográfico do Projeto

Para reproduzir o nível dessas marcas no React + Tailwind, combinamos 3 famílias principais:

```text
1. Sans (Padrão):      Inter / Inter Tight      -> text-zinc-900 / dark:text-zinc-100 (corpo e UI)
2. Serif (Acento):     Fraunces (Itálico)       -> font-serif italic (palavras de destaque em títulos)
3. Mono (Técnico):     JetBrains Mono / DIN     -> font-mono text-xs (badges, métricas e tags)
```

### Exemplo de Aplicação em Títulos:
```tsx
<h1 className="text-4xl font-semibold tracking-tight">
  Infraestrutura rápida para <span className="font-serif italic font-normal text-zinc-600 dark:text-zinc-400">telas modernas</span>.
</h1>
```

---

## 5. Como Salvar Novos Exemplos nesta Pasta

Para manter o repositório leve e organizado:
1. **Evite salvar a página HTML inteira:** Páginas completas trazem megabytes de scripts irrelevantes.
2. **Salve apenas o trecho do componente:**
   * Abra o DevTools (`F12`) no site desejado.
   * Clique com botão direito no elemento desejado (`<nav>`, `<section class="hero">`, `<div class="bento">`) > **Copy > Copy outerHTML**.
   * Salve em um arquivo específico, por exemplo: `references/navbar-madegood.html` ou `references/hero-sour.html`.
3. **Imagens e Mockups:** Capturas de tela de alta resolução podem ser salvas em `references/screenshots/`.
