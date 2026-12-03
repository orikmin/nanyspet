import { useState, type FC } from 'react'
import { BRAND_INFO, LOGO_MEDIA } from '@/data/petHotelData'
import { BrandMark } from '@/components/ui/BrandMark'

export const FloatingLogo: FC = () => {
  const [useFallback, setUseFallback] = useState(false)

  return (
    <a
      href="#topo"
      aria-label={`${BRAND_INFO.name} — Voltar ao topo`}
      className="fixed top-4 left-4 sm:top-6 sm:left-6 z-40 inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border border-[#DED3C1] bg-[#FDFBF7]/95 p-1.5 shadow-card transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D5B]"
    >
      {!useFallback ? (
        <img
          src={LOGO_MEDIA.src}
          alt={LOGO_MEDIA.alt}
          onError={() => setUseFallback(true)}
          className="h-full w-full rounded-xl object-contain"
        />
      ) : (
        <BrandMark className="h-full w-full" />
      )}
    </a>
  )
}
