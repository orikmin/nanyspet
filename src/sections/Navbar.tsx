import { useState, type FC } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { MapPin, Menu, X } from 'lucide-react'
import { BRAND_INFO, NAV_LINKS, buildWhatsAppLink } from '@/data/petHotelData'
import { BrandMark, WhatsAppIcon } from '@/components/ui/BrandMark'
import { Button } from '@/components/ui/Button'

export const Navbar: FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const whatsappHref = buildWhatsAppLink(
    'Olá Tia Bia! Gostaria de informações sobre a Nanys Pet Hotel em Artur Nogueira.'
  )

  return (
    <header className="sticky top-0 z-30 border-b border-[#E4DCCE] bg-[#FDFBF7]/95 backdrop-blur-sm">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-3">
          {/* Brand + City */}
          <a
            href="#topo"
            className="flex items-center gap-3 min-w-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D5B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDFBF7]"
          >
            <BrandMark className="h-9 w-9 sm:h-10 sm:w-10 shrink-0" />
            <div className="min-w-0">
              <span className="block truncate text-base sm:text-lg font-bold tracking-tight text-[#18241E]">
                {BRAND_INFO.name}
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-[#46574E]">
                <MapPin className="h-3 w-3 shrink-0 text-[#2E7D5B]" aria-hidden="true" />
                <span className="truncate">{BRAND_INFO.city}</span>
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#46574E] transition-colors hover:text-[#1F5A41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D5B] rounded-md px-1 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex"
            >
              <Button
                variant="primary"
                size="md"
                leftIcon={<WhatsAppIcon className="h-4 w-4" />}
              >
                WhatsApp
              </Button>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
              className="sm:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2E7D5B] text-[#FDFBF7] transition-colors hover:bg-[#1F5A41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D5B]"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DED3C1] bg-white text-[#18241E] transition-colors hover:bg-[#F4EFE6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D5B]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Menu móvel"
            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:hidden overflow-hidden border-t border-[#E4DCCE] bg-[#FDFBF7]"
          >
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#18241E] transition-colors hover:bg-[#F4EFE6]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 mt-2 border-t border-[#EAE1D2]">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full"
                >
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    leftIcon={<WhatsAppIcon className="h-4 w-4" />}
                  >
                    Falar com a Tia Bia no WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
