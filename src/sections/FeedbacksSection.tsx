import { useState, type CSSProperties, type FC } from 'react'
import { FEEDBACK_PRINTS, type FeedbackPrintItem } from '@/data/petHotelData'
import { AnimatedContainer, Carousel } from '@/components/template'

const FeedbackPrintSlide: FC<{ item: FeedbackPrintItem }> = ({ item }) => {
  const [missingPrint, setMissingPrint] = useState(false)

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#FDFBF7] p-3">
      {!missingPrint ? (
        <img
          src={item.image}
          alt={item.alt}
          draggable={false}
          onError={() => setMissingPrint(true)}
          className="h-full w-full rounded-xl object-contain"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#C8B9A0] bg-[#F4EFE6] p-6 text-center">
          <p className="text-base font-bold text-[#18241E]">{item.label}</p>
          <p className="mt-2 text-xs sm:text-sm text-[#46574E] leading-relaxed">
            {item.hint}
          </p>
        </div>
      )}
    </div>
  )
}

export const FeedbacksSection: FC = () => {
  const slides = FEEDBACK_PRINTS.map((item) => (
    <FeedbackPrintSlide key={item.id} item={item} />
  ))

  const carouselThemeVars = {
    '--carousel-frame': '#EAE1D2',
    '--carousel-frame-edge': '#DED3C1',
    '--carousel-frame-highlight': 'rgba(255, 255, 255, 0.85)',
    '--carousel-frame-shadow': '0 18px 36px -18px rgb(24 36 30 / 0.16)',
    '--carousel-tile': '#FDFBF7',
    '--carousel-tile-edge': '#DED3C1',
    '--carousel-tile-highlight': '#FFFFFF',
    '--carousel-tile-shadow': '0 4px 12px -4px rgb(24 36 30 / 0.10)',
    '--carousel-ink': '#18241E',
    '--carousel-muted': '#46574E',
    '--carousel-faint': '#C8B9A0',
    '--carousel-soft': '#3A6B56',
  } as CSSProperties

  return (
    <section
      id="feedbacks"
      className="bg-[#F4EFE6] border-y border-[#E4DCCE] py-16 sm:py-24 lg:py-28"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy Column */}
          <AnimatedContainer
            direction="up"
            trigger="view"
            className="lg:col-span-5 space-y-5"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#18241E] leading-tight">
              O que dizem os tutores em Artur Nogueira
            </h2>

            <p className="text-base sm:text-lg text-[#46574E] leading-relaxed">
              Mensagens reais enviadas após dias de creche, estadias no hotelzinho e atendimentos a domicílio com a Tia Bia.
            </p>

            <p className="text-sm text-[#63756B] leading-relaxed">
              Arraste os cartões ou utilize as setas para navegar entre os prints de conversa.
            </p>
          </AnimatedContainer>

          {/* Interactive Feedback Prints Carousel from components/template */}
          <AnimatedContainer
            direction="up"
            trigger="view"
            delay={0.08}
            className="lg:col-span-7 flex justify-center"
          >
            <div className="w-full max-w-[360px] sm:max-w-[400px]">
              <Carousel
                items={slides}
                baseWidth={380}
                aspectRatio={0.78}
                effect="slide"
                indicator="bars"
                arrows={true}
                autoplay={true}
                autoplayDelay={4500}
                pauseOnHover={true}
                loop={true}
                radius={18}
                frame={true}
                theme="light"
                style={carouselThemeVars}
              />
            </div>
          </AnimatedContainer>
        </div>
      </div>
    </section>
  )
}
