import type { FC, ReactNode } from 'react'
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'

export interface AnimatedContainerProps extends HTMLMotionProps<'div'> {
  delay?: number
  duration?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  trigger?: 'mount' | 'view'
  children?: ReactNode
}

export const AnimatedContainer: FC<AnimatedContainerProps> = ({
  children,
  className,
  delay = 0,
  duration = 0.45,
  direction = 'up',
  trigger = 'mount',
  ...props
}) => {
  const prefersReducedMotion = useReducedMotion()

  const offsets = {
    up: { y: 14, x: 0 },
    down: { y: -14, x: 0 },
    left: { x: 14, y: 0 },
    right: { x: -14, y: 0 },
    none: { x: 0, y: 0 },
  }

  const offset = offsets[direction]

  if (prefersReducedMotion) {
    return (
      <div className={cn(className)}>
        {children}
      </div>
    )
  }

  const targetState = { opacity: 1, x: 0, y: 0 }

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      animate={trigger === 'mount' ? targetState : undefined}
      whileInView={trigger === 'view' ? targetState : undefined}
      viewport={trigger === 'view' ? { once: true, amount: 0.15 } : undefined}
      exit={{ opacity: 0, x: offset.x, y: offset.y }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
