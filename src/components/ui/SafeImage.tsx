import { useState, type FC, type ImgHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string
  fallbackSrc?: string
  alt: string
  zoomOnHover?: boolean
  wrapperClassName?: string
}

export const SafeImage: FC<SafeImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className,
  wrapperClassName,
  zoomOnHover = false,
  loading = 'lazy',
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState(src)
  const [hasFailedFallback, setHasFailedFallback] = useState(false)

  const handleError = () => {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc)
    } else {
      setHasFailedFallback(true)
    }
  }

  return (
    <div className={cn('relative overflow-hidden bg-[#EAE1D2]', wrapperClassName)}>
      {!hasFailedFallback ? (
        <img
          src={imgSrc}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={handleError}
          className={cn(
            'h-full w-full object-cover',
            zoomOnHover && 'transition-transform duration-500 ease-out group-hover:scale-[1.03]',
            className
          )}
          {...props}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-[#EAE1D2] p-6 text-center text-sm text-[#46574E]"
          role="img"
          aria-label={alt}
        >
          <span>{alt}</span>
        </div>
      )}
    </div>
  )
}
