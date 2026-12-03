import { HeroSection } from '@/components/sections/HeroSection'
import { AboutBiaSection } from '@/components/sections/AboutBiaSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { FlexiblePlanSection } from '@/components/sections/FlexiblePlanSection'
import { DaycareRoutineSection } from '@/components/sections/DaycareRoutineSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { FeedbacksSection } from '@/components/sections/FeedbacksSection'
import { SafetyRulesSection } from '@/components/sections/SafetyRulesSection'
import { Footer } from '@/components/sections/Footer'
import { StaggeredMenu, WhatsAppFloat } from '@/components/template'
import {
  BRAND_INFO,
  LOGO_MEDIA,
  SECTION_LINKS,
  buildWhatsAppLink,
} from '@/data/petHotelData'

export default function App() {
  const menuItems = SECTION_LINKS.map((item) => ({
    label: item.label,
    link: item.href,
    ariaLabel: `Ir para ${item.label}`,
  }))

  const socialItems = [
    {
      label: 'WhatsApp',
      link: buildWhatsAppLink(
        'Olá Tia Bia! Vim pelo site da Nanys Pet Hotel e gostaria de conversar.'
      ),
    },
    {
      label: 'Instagram',
      link: BRAND_INFO.instagramUrl,
    },
  ]

  return (
    <div className="min-h-screen w-full bg-[#FDFBF7] text-[#18241E] flex flex-col overflow-x-clip">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-24 focus:z-50 focus:rounded-xl focus:bg-[#2E7D5B] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FDFBF7] focus:shadow-card"
      >
        Pular para o conteúdo principal
      </a>

      <StaggeredMenu
        isFixed={true}
        position="right"
        logoUrl={LOGO_MEDIA.src}
        colors={['#E6F2EC', '#2E7D5B']}
        accentColor="#2E7D5B"
        menuButtonColor="#18241E"
        openMenuButtonColor="#18241E"
        changeMenuColorOnOpen={true}
        displayItemNumbering={false}
        items={menuItems}
        socialItems={socialItems}
      />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <AboutBiaSection />
        <ServicesSection />
        <FlexiblePlanSection />
        <DaycareRoutineSection />
        <GallerySection />
        <FeedbacksSection />
        <SafetyRulesSection />
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
