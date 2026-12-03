import type { FC } from 'react'
import { GALLERY_ITEMS } from '@/data/petHotelData'
import { AnimatedContainer, DomeGallery } from '@/components/template'

export const GallerySection: FC = () => {
  return (
    <section id="galeria" className="py-16 sm:py-24 lg:py-28">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#18241E] leading-tight">
            Momentos na Nanys Pet Hotel
          </h2>
        </div>

        <AnimatedContainer direction="up" trigger="view">
          <DomeGallery
            images={GALLERY_ITEMS}
            overlayBlurColor="#FDFBF7"
            grayscale={false}
            fit={0.62}
            minRadius={360}
            imageBorderRadius="18px"
            openedImageBorderRadius="20px"
            openedImageWidth="min(88vw, 480px)"
            openedImageHeight="min(70vh, 480px)"
          />
        </AnimatedContainer>
      </div>
    </section>
  )
}
