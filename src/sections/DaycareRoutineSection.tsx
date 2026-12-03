import { useState, type FC } from 'react'
import { DAYCARE_BENEFITS, DAYCARE_ROUTINE } from '@/data/petHotelData'
import { AnimatedContainer, ScrollVelocity } from '@/components/template'
import { cn } from '@/lib/utils'

export const DaycareRoutineSection: FC = () => {
  const [activeId, setActiveId] = useState<string>(DAYCARE_ROUTINE[0].id)

  return (
    <section
      id="rotina"
      className="bg-[#F4EFE6] border-y border-[#E4DCCE] pt-16 sm:pt-24 lg:pt-28"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#18241E] leading-tight">
            Rotina da Creche das 08h às 17h
          </h2>
          <p className="text-base sm:text-lg text-[#46574E] leading-relaxed">
            Cada período do dia combina movimento, treino educativo, estímulos sensoriais e pausas terapêuticas para um cão equilibrado.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {DAYCARE_ROUTINE.map((block, index) => {
            const isActive = activeId === block.id
            return (
              <AnimatedContainer
                key={block.id}
                direction="up"
                trigger="view"
                delay={index * 0.06}
                className="flex"
              >
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveId(block.id)}
                  className={cn(
                    'flex flex-col text-left w-full rounded-2xl border p-6 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D5B]',
                    isActive
                      ? 'bg-white border-[#2E7D5B] shadow-card'
                      : 'bg-[#FDFBF7] border-[#DED3C1] hover:border-[#C8B9A0] hover:bg-white'
                  )}
                >
                  <span className="text-xs font-bold tracking-wide text-[#2E7D5B] tabular-nums">
                    {block.time}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-[#18241E] leading-snug">
                    {block.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#63756B]">
                    {block.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-[#46574E] leading-relaxed">
                    {block.description}
                  </p>
                </button>
              </AnimatedContainer>
            )
          })}
        </div>

        {/* Benefits Strip */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#DED3C1] grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 sm:pb-16">
          {DAYCARE_BENEFITS.map((benefit) => (
            <div key={benefit.title} className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-bold text-[#18241E]">
                {benefit.title}
              </h3>
              <p className="text-sm text-[#46574E] leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ScrollVelocity kinetic ribbon from components/template */}
      <div className="border-t border-[#DED3C1] bg-[#EAE1D2]/60 py-5 sm:py-6 overflow-hidden">
        <ScrollVelocity
          texts={[
            'Creche 08h às 17h • Hotelzinho Pet • Cuidado a Domicílio • Artur Nogueira SP',
          ]}
          velocity={32}
          numCopies={4}
          pauseOnHover={true}
          fadeEdges={true}
          fontSize="clamp(1.1rem, 2.5vw, 1.75rem)"
          fontWeight={700}
          color="#1F5A41"
          separator="•"
          gap={28}
        />
      </div>
    </section>
  )
}
