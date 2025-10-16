"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  label: string
  value: string
  change?: number
  changeLabel?: string
  icon?: React.ReactNode
  className?: string
}

export function StatCard({ label, value, change, changeLabel, icon, className }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0

  return (
    <div className={cn("rounded-lg border border-border bg-card p-6", className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <AutoFitText text={value} className="mt-2 font-semibold tracking-tight text-foreground text-left leading-tight whitespace-nowrap" />
          {change !== undefined && (
            <div className="mt-2 flex items-center gap-1">
              {isPositive ? (
                <TrendingUp className="h-4 w-4 text-success" />
              ) : (
                <TrendingDown className="h-4 w-4 text-destructive" />
              )}
              <span className={cn("text-sm font-medium", isPositive ? "text-success" : "text-destructive")}>
                {isPositive ? "+" : ""}
                {change.toFixed(2)}%
              </span>
              {changeLabel && <span className="text-sm text-muted-foreground">{changeLabel}</span>}
            </div>
          )}
        </div>
        {icon && <div className="text-muted-foreground">{icon}</div>}
      </div>
    </div>
  )
}

interface AutoFitTextProps {
  text: string
  className?: string
}

function AutoFitText({ text, className }: AutoFitTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const textRef = useRef<HTMLSpanElement | null>(null)
  const sizeClasses = ["text-3xl", "text-2xl", "text-xl", "text-lg", "text-base", "text-sm", "text-xs"] as const
  const [sizeIndex, setSizeIndex] = useState(0) // start at largest

  useEffect(() => {
    // A more reliable fit routine that iteratively reduces when overflow is detected
    let rafId: number | null = null
    const iterativeFit = () => {
      const container = containerRef.current
      const span = textRef.current
      if (!container || !span) return

      let i = 0
      const step = () => {
        if (!container || !span) return
        // If it overflows, move to next smaller size
        if (span.scrollWidth > container.clientWidth && i < sizeClasses.length - 1) {
          i += 1
          setSizeIndex(i)
          rafId = requestAnimationFrame(step)
        }
      }

      // Reset to largest and start measuring
      i = 0
      setSizeIndex(0)
      rafId = requestAnimationFrame(step)
    }

    iterativeFit()

    const ro = new ResizeObserver(() => iterativeFit())
    if (containerRef.current) ro.observe(containerRef.current)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      ro.disconnect()
    }
  }, [text])

  return (
    <div ref={containerRef} className="min-w-0">
      <span ref={textRef} className={cn(sizeClasses[sizeIndex], className)}>
        {text}
      </span>
    </div>
  )
}
