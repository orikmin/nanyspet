import type { FC } from 'react'
import { SAFETY_RULES, buildWhatsAppLink } from '@/data/petHotelData'
import { Accordion, AnimatedContainer, Button } from '@/components/template'

export const SafetyRulesSection: FC = () => {
  const evaluationWhatsapp = buildWhatsAppLink(
    'Olá Tia Bia! Conferi as regrinhas de segurança no site e gostaria de agendar a avaliação de sociabilidade do meu pet.'
  )

  return (
    <section id="requisitos" className="py-16 sm:py-24 lg:py-28">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Summary */}
          <AnimatedContainer
            direction="up"
            trigger="view"
            className="lg:col-span-5 space-y-5 lg:sticky lg:top-24"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#18241E] leading-tight">
              Requisitos de segurança &amp; regrinhas de convivência
            </h2>

            <p className="text-base sm:text-lg text-[#46574E] leading-relaxed">
              Para proteger a saúde física e emocional de todos os cães da creche e do hotelzinho, seguimos critérios veterinários objetivos antes da entrada de cada hóspede.
            </p>

            <div className="rounded-2xl bg-[#F4EFE6] border border-[#DED3C1] p-6 space-y-4">
              <h3 className="text-base font-bold text-[#18241E]">
                Pronto para agendar a avaliação?
              </h3>
              <p className="text-sm text-[#46574E] leading-relaxed">
                Envie uma foto da carteirinha de vacinação e conte um pouco sobre o jeitinho do seu cão para a Tia Bia pelo WhatsApp.
              </p>
              <a
                href={evaluationWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Button variant="primary" size="lg" className="w-full">
                  Agendar Avaliação no WhatsApp
                </Button>
              </a>
            </div>
          </AnimatedContainer>

          {/* Interactive Accordion */}
          <AnimatedContainer
            direction="up"
            trigger="view"
            delay={0.08}
            className="lg:col-span-7"
          >
            <Accordion items={SAFETY_RULES} defaultOpenId="vacinas" />
          </AnimatedContainer>
        </div>
      </div>
    </section>
  )
}
