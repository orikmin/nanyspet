import { useState, type FC } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface AccordionItemData {
  id: string
  title: string
  summary: string
  details: string[]
}

export interface AccordionProps {
  items: AccordionItemData[]
  defaultOpenId?: string
  className?: string
}

export const Accordion: FC<AccordionProps> = ({
  items,
  defaultOpenId,
  className,
}) => {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null)
  const prefersReducedMotion = useReducedMotion()

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div
      className={cn(
        'divide-y divide-[#DED3C1] rounded-2xl border border-[#DED3C1] bg-white shadow-subtle',
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openId === item.id
        const panelId = `accordion-panel-${item.id}`
        const buttonId = `accordion-button-${item.id}`

        return (
          <div key={item.id}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className={cn(
                'flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-6 text-left transition-colors min-h-[60px]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2E7D5B]',
                isOpen ? 'bg-[#F9F5ED]/80' : 'hover:bg-[#FAF7F0]'
              )}
            >
              <div className="min-w-0">
                <span className="block text-base sm:text-lg font-bold text-[#18241E] leading-snug">
                  {item.title}
                </span>
                <span className="block mt-0.5 text-sm text-[#46574E] leading-snug">
                  {item.summary}
                </span>
              </div>

              <span
                className={cn(
                  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-base font-semibold transition-colors',
                  isOpen
                    ? 'border-[#2E7D5B] text-[#2E7D5B] bg-[#EDF6F1]'
                    : 'border-[#DED3C1] text-[#46574E]'
                )}
                aria-hidden="true"
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.21, 0.47, 0.32, 0.98] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-6 pt-2 sm:px-6">
                    <ul className="space-y-2.5 text-sm sm:text-base text-[#46574E] leading-relaxed">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E7D5B]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
