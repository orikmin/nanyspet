import type { FC } from 'react'
import { BRAND_INFO, HERO_MEDIA, buildWhatsAppLink } from '@/data/petHotelData'
import {
  AnimatedContainer,
  BlurText,
  Button,
  Card,
  TiltedCard,
  Waves,
} from '@/components/template'

export const HeroSection: FC = () => {
  const flexPlanWhatsapp = buildWhatsAppLink(
    'Olá Tia Bia! Vi o site da Nanys Pet Hotel e quero conhecer o Plano Flexível (a partir de 10 diárias por R$ 90/diária).'
  )

  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-28 lg:pb-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Waves
          lineColor="#DED3C1"
          accentColor="#2E7D5B"
          spacing={18}
          amplitude={22}
          speed={0.45}
          fade={0.35}
          opacity={0.32}
          clickRipple={false}
          mouseInteraction={false}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <BlurText
              tag="h1"
              trigger="load"
              animateBy="words"
              effect="blur"
              direction="top"
              delay={45}
              stepDuration={0.32}
              blur={8}
              distance={20}
              text="Criando memórias inesquecíveis e cuidando da saúde do seu pet com embasamento veterinário."
              className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#18241E]"
            />

            <AnimatedContainer direction="up" delay={0.18} duration={0.5}>
              <p className="text-base sm:text-lg lg:text-xl text-[#46574E] leading-relaxed max-w-xl">
                Creche com rotina comportamental, hotelzinho com plano flexível e atendimento a domicílio em Artur Nogueira.
              </p>
            </AnimatedContainer>

            <AnimatedContainer direction="up" delay={0.24} duration={0.5}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
                <a
                  href={flexPlanWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto"
                >
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Conhecer Plano Flexível (WhatsApp)
                  </Button>
                </a>

                <a href="#requisitos" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto bg-[#FDFBF7]/90"
                  >
                    Agendar Avaliação
                  </Button>
                </a>
              </div>
            </AnimatedContainer>

            <AnimatedContainer direction="up" delay={0.3} duration={0.5}>
              <div className="pt-4 border-t border-[#E4DCCE] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#46574E]">
                <span>{BRAND_INFO.name} • {BRAND_INFO.city}</span>
                <span>Por {BRAND_INFO.founderShort} (Vet UNASP-EC)</span>
                <span className="tabular-nums">Creche 08h às 17h</span>
              </div>
            </AnimatedContainer>
          </div>

          {/* Animated Visual Showcase using TiltedCard + Card from components/template */}
          <div className="lg:col-span-6">
            <AnimatedContainer direction="up" delay={0.16} duration={0.55}>
              <Card className="p-2.5 sm:p-3.5 bg-[#F4EFE6]/95 border-[#DED3C1] shadow-card">
                <TiltedCard
                  imageSrc={HERO_MEDIA.image}
                  fallbackSrc={HERO_MEDIA.fallbackImage}
                  altText={HERO_MEDIA.alt}
                  containerWidth="100%"
                  containerHeight="clamp(260px, 42vw, 410px)"
                  imageWidth="100%"
                  imageHeight="clamp(260px, 42vw, 410px)"
                  rotateAmplitude={6}
                  scaleOnHover={1.02}
                  glare={0.16}
                  shadow={0.18}
                  radius={14}
                  showTooltip={false}
                />

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-[#FDFBF7] border border-[#E4DCCE] px-4 py-3">
                    <p className="text-xs font-semibold text-[#2E7D5B]">
                      {BRAND_INFO.city}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#18241E]">
                      Comportamento &amp; Bem-Estar
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#FAF0CC] border border-[#E9D796] px-4 py-3">
                    <p className="text-xs font-semibold text-[#18241E]/80">
                      Plano Flexível a partir de 10 diárias
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold text-[#18241E] tabular-nums">
                      R$ 90,00 / diária
                    </p>
                  </div>
                </div>
              </Card>
            </AnimatedContainer>
          </div>
        </div>
      </div>
    </section>
  )
}
