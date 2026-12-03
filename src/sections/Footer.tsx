import type { FC } from 'react'
import { BRAND_INFO, SECTION_LINKS, buildWhatsAppLink } from '@/data/petHotelData'

export const Footer: FC = () => {
  const currentYear = new Date().getFullYear()
  const whatsappHref = buildWhatsAppLink(
    'Olá Tia Bia! Vim pelo site da Nanys Pet Hotel e gostaria de tirar uma dúvida.'
  )

  return (
    <footer className="bg-[#18241E] text-[#EAE1D2] border-t border-[#283830]">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2B3D34]">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <p className="text-xl font-bold text-[#FDFBF7]">{BRAND_INFO.name}</p>
              <p className="text-xs font-medium text-[#A9BCB1]">
                Por {BRAND_INFO.founderShort} • {BRAND_INFO.cityFull}
              </p>
            </div>

            <p className="font-serif italic text-lg text-[#F5D576]">
              “{BRAND_INFO.slogan}”
            </p>

            <p className="text-sm text-[#C8D5CD] leading-relaxed max-w-sm">
              Creche canina, hotelzinho seguro e cuidado a domicílio com acompanhamento comportamental e embasamento veterinário.
            </p>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#FDFBF7]">
              Localização &amp; Horários
            </h3>

            <ul className="space-y-3 text-sm text-[#C8D5CD]">
              <li>
                <span className="block text-[#FDFBF7] font-medium">Cidade</span>
                <span>{BRAND_INFO.cityFull}</span>
              </li>
              <li>
                <span className="block text-[#FDFBF7] font-medium">Creche / Day Care</span>
                <span className="tabular-nums">{BRAND_INFO.daycareHours}</span>
              </li>
              <li>
                <span className="block text-[#FDFBF7] font-medium">Hotelzinho &amp; Domicílio</span>
                <span>{BRAND_INFO.hotelHours}</span>
              </li>
            </ul>
          </div>

          {/* Navigation & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#FDFBF7]">
              Navegação &amp; Contato
            </h3>

            <ul className="space-y-2 text-sm text-[#C8D5CD]">
              {SECTION_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-block py-0.5 transition-colors hover:text-[#F5D576] focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center rounded-xl bg-[#2E7D5B] px-4 py-2 text-xs font-semibold text-[#FDFBF7] transition-colors hover:bg-[#3A6B56]"
              >
                WhatsApp
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${BRAND_INFO.instagramHandle}`}
                className="inline-flex min-h-[42px] items-center rounded-xl border border-[#344A3F] px-4 py-2 text-xs font-semibold text-[#EAE1D2] transition-colors hover:border-[#F5D576] hover:text-[#F5D576]"
              >
                {BRAND_INFO.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#9CB0A4]">
          <p>
            © {currentYear} {BRAND_INFO.name}. Todos os direitos reservados.
          </p>
          <p>
            {BRAND_INFO.cityFull} • Comportamento e Bem-Estar Animal
          </p>
        </div>
      </div>
    </footer>
  )
}
