import { useId, type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface LiquidGlassProps extends HTMLAttributes<HTMLDivElement> {
  radius?: number
  scale?: number
  aberration?: number
  bevelDepth?: number
  frost?: number
  tint?: number
  contentClassName?: string
}

export function LiquidGlass({
  children,
  className,
  contentClassName,
  radius = 999,
  bevelDepth = 14,
  scale = 48,
  aberration = 14,
  frost = 0.4,
  tint = 0.12,
  style,
  ...props
}: LiquidGlassProps) {
  const filterId = useId()

  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{
        borderRadius: radius,
        backdropFilter: `blur(${frost * 20}px)`,
        WebkitBackdropFilter: `blur(${frost * 20}px)`,
        ...style,
      }}
      {...props}
    >
      <svg className="pointer-events-none absolute -inset-0 size-0 opacity-0" aria-hidden="true">
        <filter id={filterId} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency={0.03} numOctaves={2} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={scale * 0.2} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div
        className="pointer-events-none absolute inset-0 transition-opacity"
        style={{
          borderRadius: radius,
          backgroundColor: `rgba(255, 255, 255, ${tint})`,
          boxShadow: `inset 0 0 0 ${bevelDepth * 0.1}px rgba(255, 255, 255, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.6)`,
        }}
      />

      {aberration > 0 && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            borderRadius: radius,
            boxShadow: `0 0 ${aberration * 0.8}px rgba(255, 255, 255, 0.25)`,
          }}
        />
      )}

      <div className={cn('relative z-10 size-full', contentClassName)}>
        {children}
      </div>
    </div>
  )
}
