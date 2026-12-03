// @ts-nocheck
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { ArrowRight, Code2, Sparkles } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col items-center justify-center p-6 selection:bg-zinc-900 selection:text-white dark:selection:bg-zinc-100 dark:selection:text-zinc-950">
      <main className="max-w-xl w-full text-center space-y-8">
        {/* Title & Subtitle */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-950 dark:text-white">
            Web Template
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
            Base inicial limpa em React, TypeScript e Tailwind CSS. Pronto para você construir a sua aplicação.
          </p>
        </div>

        {/* Simple Template Card */}
        <Card className="text-left">
          <CardHeader>
            <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100 font-medium text-sm">
              <Code2 className="w-4 h-4 text-zinc-500" />
              <CardTitle className="text-base">Como começar</CardTitle>
            </div>
            <CardDescription>
              Edite o arquivo <code className="font-mono text-xs bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-800 dark:text-zinc-200">src/App.tsx</code> para começar a criar suas telas e componentes.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-zinc-500 font-mono">
            <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200/60 dark:border-zinc-700/60">
              <code>src/components/</code> — Seus componentes reutilizáveis
            </div>
            <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800/60 border border-zinc-200/60 dark:border-zinc-700/60">
              <code>references/</code> — Suas referências visuais e design.md
            </div>
          </CardContent>
        </Card>

        {/* Minimal Action */}
        <div className="flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="md"
            onClick={() => document.documentElement.classList.toggle('dark')}
          >
            Alternar Tema
          </Button>
        </div>
      </main>
    </div>
  )
}
