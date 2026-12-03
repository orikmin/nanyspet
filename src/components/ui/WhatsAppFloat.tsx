import type { FC } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { buildWhatsAppLink } from '@/data/petHotelData'
import { WhatsAppIcon } from '@/components/ui/BrandMark'

export const WhatsAppFloat: FC = () => {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.a
      href={buildWhatsAppLink(
        'Olá Tia Bia! Vim pelo site da Nanys Pet Hotel e gostaria de conversar sobre creche/hospedagem para o meu pet.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Tia Bia pelo WhatsApp"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: 0.3 }}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
      className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#2E7D5B] text-[#FDFBF7] shadow-elevated border border-[#1F5A41] transition-colors hover:bg-[#1F5A41] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D5B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDFBF7]"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </motion.a>
  )
}
