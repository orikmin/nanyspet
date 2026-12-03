# Web Template — React + Tailwind CSS

Template base profissional para desenvolvimento ágil de aplicações front-end de alta fidelidade visual, com design deliberado e sem a estética genérica de IA.

## 🚀 Tecnologias

- **Vite 6** + **React 19** + **TypeScript**
- **Tailwind CSS 3.4** (com `tailwind.config.js` e PostCSS)
- **Framer Motion / Motion** (animações e micro-interações táteis)
- **Lucide React** (biblioteca de ícones unificada)
- **clsx** + **tailwind-merge** (`cn(...)` utilitário)
- **80+ Componentes React Bits & Aceternity UI** prontos em `src/components/`

## 🧠 AI Skills Integradas (Anti-AI Slop)

Este repositório vem pré-equipado com as duas principais skills de design para IAs, prontas tanto em `.claude/skills/` quanto em `.agents/skills/`:

1. **[impeccable](https://github.com/pbakaus/impeccable) (por Paul Bakaus):**
   - Mais de 20 comandos de refinamento de design (`/audit`, `/critique`, `/polish`, `/typeset`, `/layout`, `/animate`).
   - Detecção determinística de "AI slop" (gradientes cafonas, espaçamentos espremidos, falta de hierarquia).
   - Focado em elevar interfaces geradas por IA a padrões de software de classe mundial.

2. **[taste-skill V2](https://github.com/Leonxlnx/taste-skill) (`design-taste-frontend` por Leon Lin):**
   - Construção de páginas no nível de *figma.com* e *x.ai*.
   - Regras rígidas de direção de arte, ritmo de layout (uma seção marcante por tela), fotografia real em vez de placeholders genéricos, e micro-interações discretas.

## 📁 Estrutura de Pastas

```text
├── .claude/
│   └── skills/           # Skills oficiais ativas para Claude Code (impeccable, taste-skill)
├── .agents/
│   └── skills/           # Padrão aberto de skills para outros agentes (Cursor, Antigravity, etc.)
├── references/           # Dumps HTML/DOM, capturas visuais e especificações
│   ├── design.md         # Manual de design, fontes e tokens de interface
│   └── *.html            # Exemplos salvos para engenharia reversa
├── src/
│   ├── assets/           # Mídia e imagens estáticas
│   ├── components/       # Acervo de componentes (80+ do React Bits + ui/)
│   │   └── ui/           # Primitivos atômicos (Button, Card, liquid-glass, etc.)
│   ├── hooks/            # Hooks customizados (use-outside-click, etc.)
│   ├── lib/              # Utilitários (cn helper)
│   ├── App.tsx           # Aplicação e showcase dos componentes
│   ├── index.css         # Diretivas Tailwind e reset base
│   └── main.tsx          # Ponto de entrada React
├── components.json       # Configuração do shadcn e registries
├── tailwind.config.js    # Configuração de temas, tokens e content paths
└── vite.config.ts        # Configuração do Vite com alias @/
```

## 🛠️ Comandos Rápidos

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Compilar para produção
npm run build

# Pré-visualizar o build
npm run preview
```
