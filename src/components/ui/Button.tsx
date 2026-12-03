import { forwardRef, type ReactNode } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'honey'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  children?: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#2E7D5B] text-[#FDFBF7] hover:bg-[#1F5A41] border-transparent shadow-subtle',
  secondary:
    'bg-[#F4EFE6] text-[#18241E] hover:bg-[#EAE1D2] border border-[#DED3C1]',
  honey:
    'bg-[#F5D576] text-[#18241E] hover:bg-[#E9B949] border-transparent shadow-subtle font-semibold',
  outline:
    'bg-transparent text-[#18241E] border-[#DED3C1] hover:bg-[#F4EFE6] hover:border-[#C8B9A0]',
  ghost:
    'bg-transparent text-[#46574E] hover:bg-[#F4EFE6] hover:text-[#18241E] border-transparent',
  danger:
    'bg-rose-600 text-white hover:bg-rose-700 border-transparent shadow-subtle',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-3.5 text-xs gap-1.5 rounded-xl',
  md: 'min-h-[44px] px-5 text-sm gap-2 rounded-xl',
  lg: 'min-h-[48px] px-6 text-base gap-2.5 rounded-xl',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        whileHover={disabled || isLoading ? undefined : { y: -1 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.98 }}
        transition={{ type: 'spring', stiffness: 450, damping: 30 }}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center font-semibold transition-colors border outline-none select-none cursor-pointer',
          'focus-visible:ring-2 focus-visible:ring-[#2E7D5B]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDFBF7]',
          'disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <>
            {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
            <span>{children}</span>
            {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
          </>
        )}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
