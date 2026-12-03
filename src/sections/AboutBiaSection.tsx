import type { FC } from 'react'
import { BIA_AUTHORITY } from '@/data/petHotelData'
import { AnimatedContainer, TiltedCard } from '@/components/template'

export const AboutBiaSection: FC = () => {
  return (
    <section
      id="tia-bia"
      className="bg-[#F4EFE6] border-y border-[#E4DCCE] py-16 sm:py-24 lg:py-28"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait using TiltedCard from components/template */}
          <AnimatedContainer
            direction="up"
            trigger="view"
            duration={0.5}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#DED3C1] bg-[#FDFBF7] p-2.5 shadow-card max-w-md mx-auto lg:max-w-none">
              <TiltedCard
                imageSrc={BIA_AUTHORITY.image}
                fallbackSrc={BIA_AUTHORITY.fallbackImage}
                altText={BIA_AUTHORITY.alt}
                containerWidth="100%"
                containerHeight="clamp(340px, 50vw, 460px)"
                imageWidth="100%"
                imageHeight="clamp(340px, 50vw, 460px)"
                rotateAmplitude={5}
                scaleOnHover={1.02}
                glare={0.14}
                shadow={0.16}
                radius={14}
                showTooltip={false}
              />
            </div>
          </AnimatedContainer>

          {/* Authority Copy */}
          <AnimatedContainer
            direction="up"
            trigger="view"
            delay={0.08}
            duration={0.5}
            className="lg:col-span-7 space-y-6"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#18241E] leading-tight">
              Quem é a Tia Bia?
            </h2>

            <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[1.6rem] leading-snug text-[#1F5A41] rounded-2xl bg-[#FDFBF7] border border-[#DED3C1] p-5 sm:p-6">
              {BIA_AUTHORITY.quote}
            </blockquote>

            <div className="space-y-4 text-base sm:text-lg text-[#46574E] leading-relaxed max-w-2xl">
              {BIA_AUTHORITY.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#DED3C1]">
              {BIA_AUTHORITY.credentials.map((item) => (
                <div key={item.title} className="space-y-1">
                  <h3 className="text-base font-bold text-[#18241E]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#46574E] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedContainer>
        </div>
      </div>
    </section>
  )
}
