import type { FC } from 'react'

export interface BrandMarkProps {
  className?: string
}

export const BrandMark: FC<BrandMarkProps> = ({ className = 'h-9 w-9' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="40" height="40" rx="11" fill="#2E7D5B" />
    <path
      d="M12.5 23.5C12.5 19.3579 15.8579 16 20 16C24.1421 16 27.5 19.3579 27.5 23.5C27.5 26.2614 25.2614 28.5 22.5 28.5H17.5C14.7386 28.5 12.5 26.2614 12.5 23.5Z"
      fill="#FDFBF7"
    />
    <circle cx="13" cy="14" r="2.3" fill="#F5D576" />
    <circle cx="17.7" cy="11.2" r="2.3" fill="#F5D576" />
    <circle cx="22.3" cy="11.2" r="2.3" fill="#F5D576" />
    <circle cx="27" cy="14" r="2.3" fill="#F5D576" />
  </svg>
)

export const WhatsAppIcon: FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
)

export const InstagramIcon: FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)
