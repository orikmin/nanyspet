import { useState, type FC } from 'react'
import { FLEX_PLAN, buildWhatsAppLink } from '@/data/petHotelData'
import { AnimatedContainer, Button, Card, Waves } from '@/components/template'
import { cn } from '@/lib/utils'

export const FlexiblePlanSection: FC = () => {
  const [selectedDays, setSelectedDays] = useState<number>(FLEX_PLAN.minDays)
  const totalValue = selectedDays * FLEX_PLAN.pricePerDay

  const formattedTotal = totalValue.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
  })

  const whatsappHref = buildWhatsAppLink(
    `Olá Tia Bia! Quero garantir o Plano Flexível de Hospedagem com ${selectedDays} diárias (R$ 90,00/diária — total ${formattedTotal}).`
  )

  return (
    <section
      id="plano-flexivel"
      className="relative overflow-hidden bg-[#1F5A41] text-[#FDFBF7] py-16 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Waves
          lineColor="#2E7D5B"
          accentColor="#F5D576"
          spacing={18}
          amplitude={24}
          speed={0.4}
          fade={0.3}
          opacity={0.35}
          clickRipple={false}
          mouseInteraction={false}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Narrative & Rules */}
          <AnimatedContainer
            direction="up"
            trigger="view"
            className="lg:col-span-6 space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#FDFBF7] leading-tight">
              Plano de Hospedagem{' '}
              <span className="font-serif italic font-medium text-[#F5D576]">
                Flexível
              </span>{' '}
              para usar no seu tempo
            </h2>

            <p className="text-base sm:text-lg text-[#E6F2EC] leading-relaxed max-w-xl">
              Ideal para tutores que viajam com frequência, trabalham fora em dias alternados ou querem ter diárias reservadas com economia real e acompanhamento da Tia Bia.
            </p>

            <ul className="space-y-3 pt-2">
              {FLEX_PLAN.rules.map((rule) => (
                <li key={rule} className="flex items-start gap-3 text-sm sm:text-base text-[#F4EFE6]">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5D576]"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </AnimatedContainer>

          {/* High-Conversion Offer Card */}
          <AnimatedContainer
            direction="up"
            trigger="view"
            delay={0.08}
            className="lg:col-span-6"
          >
            <Card className="bg-[#FDFBF7] border-[#DED3C1] p-6 sm:p-8 lg:p-10 shadow-elevated">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[#E4DCCE]">
                <div>
                  <p className="text-sm font-semibold text-[#2E7D5B]">
                    Pacote promocional a partir de {FLEX_PLAN.minDays} diárias
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#18241E] tabular-nums">
                      R$ {FLEX_PLAN.pricePerDay}
                    </span>
                    <span className="text-base font-medium text-[#46574E]">
                      / diária
                    </span>
                  </div>
                </div>

                <span className="text-sm font-semibold text-[#18241E] bg-[#FAF0CC] border border-[#E9D796] rounded-xl px-3.5 py-2">
                  Sem validade curta
                </span>
              </div>

              {/* Interactive Package Selector */}
              <div className="py-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#18241E]">
                    Escolha a quantidade de diárias:
                  </span>
                  <span className="text-sm font-medium text-[#46574E] tabular-nums">
                    Total: <strong className="text-[#18241E]">{formattedTotal}</strong>
                  </span>
                </div>

                <div
                  role="radiogroup"
                  aria-label="Quantidade de diárias do Plano Flexível"
                  className="grid grid-cols-3 gap-2.5 sm:gap-3"
                >
                  {FLEX_PLAN.tierOptions.map((days) => {
                    const isSelected = selectedDays === days
                    return (
                      <button
                        key={days}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedDays(days)}
                        className={cn(
                          'min-h-[52px] rounded-xl border px-3 py-2.5 text-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D5B]',
                          isSelected
                            ? 'bg-[#2E7D5B] border-[#1F5A41] text-[#FDFBF7] shadow-subtle'
                            : 'bg-[#F4EFE6] border-[#DED3C1] text-[#18241E] hover:bg-[#EAE1D2]'
                        )}
                      >
                        <span className="block text-sm sm:text-lg font-bold tabular-nums">
                          {days} diárias
                        </span>
                        <span
                          className={cn(
                            'block text-xs tabular-nums',
                            isSelected ? 'text-[#E6F2EC]' : 'text-[#46574E]'
                          )}
                        >
                          R$ {(days * FLEX_PLAN.pricePerDay).toLocaleString('pt-BR')}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <p className="rounded-xl bg-[#F4EFE6] border border-[#E4DCCE] p-4 text-sm text-[#46574E] leading-relaxed">
                  Utilize suas diárias livremente ao longo dos meses conforme sua agenda. Apenas feriados e datas comemorativas ficam fora do pacote promocional.
                </p>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Button variant="honey" size="lg" className="w-full">
                  Garantir {selectedDays} diárias no WhatsApp
                </Button>
              </a>

              <p className="mt-3 text-center text-xs text-[#63756B]">
                Atendimento direto com a Tia Bia em Artur Nogueira • SP
              </p>
            </Card>
          </AnimatedContainer>
        </div>
      </div>
    </section>
  )
}
