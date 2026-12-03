import type { FC } from 'react'
import { SERVICES, buildWhatsAppLink } from '@/data/petHotelData'
import {
  AnimatedContainer,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  SafeImage,
} from '@/components/template'

export const ServicesSection: FC = () => {
  return (
    <section id="servicos" className="py-16 sm:py-24 lg:py-28">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#18241E] leading-tight">
            Serviços pensados para o ritmo e o bem-estar do seu cão
          </h2>
          <p className="text-base sm:text-lg text-[#46574E] leading-relaxed">
            Três formatos de atendimento em Artur Nogueira para acolher o temperamento, a idade e a rotina de cada pet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, index) => (
            <AnimatedContainer
              key={service.id}
              direction="up"
              trigger="view"
              delay={index * 0.08}
              className="flex"
            >
              <Card
                hoverEffect
                className="group flex flex-col w-full p-0 overflow-hidden bg-white"
              >
                <SafeImage
                  src={service.image}
                  fallbackSrc={service.fallbackImage}
                  alt={service.imageAlt}
                  zoomOnHover
                  wrapperClassName="aspect-[16/10] w-full border-b border-[#EAE1D2]"
                />

                <div className="flex flex-1 flex-col p-6">
                  <CardHeader className="p-0 pb-4">
                    <CardTitle className="text-xl font-bold text-[#18241E]">
                      {service.title}
                    </CardTitle>
                    <p className="text-sm font-semibold text-[#2E7D5B] tabular-nums">
                      {service.schedule}
                    </p>
                    <CardDescription className="pt-1">
                      {service.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 flex-1">
                    <ul className="space-y-2.5 text-sm text-[#46574E]">
                      {service.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E7D5B]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="p-0 pt-5 mt-6 border-t border-[#EAE1D2]">
                    <a
                      href={buildWhatsAppLink(service.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center min-h-[44px] rounded-xl px-4 py-2.5 text-sm font-semibold text-[#1F5A41] bg-[#EDF6F1] transition-colors hover:bg-[#2E7D5B] hover:text-[#FDFBF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D5B]"
                    >
                      {service.ctaLabel}
                    </a>
                  </CardFooter>
                </div>
              </Card>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </section>
  )
}
