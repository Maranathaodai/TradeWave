"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import Image from "next/image"
import logo from "@/images/trade-logo.png"

interface SplashScreenProps {
  onFinish?: () => void
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const [show, setShow] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [shouldAnimate, setShouldAnimate] = useState(false)

  useEffect(() => {
    // SSR guard
    if (typeof window === "undefined") return

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    setReduced(prefersReduced)

    // Show once per session
    const seen = sessionStorage.getItem("tw_splash_seen")
    if (seen || prefersReduced) {
      setShow(false)
      onFinish?.()
      return
    }
    setShow(true)

    // Two-phase animation: display splash, then morph
    const timer = setTimeout(() => {
      setShouldAnimate(true)
    }, 1200)

    const keyHandler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        skip()
      }
    }
    window.addEventListener("keydown", keyHandler)
    return () => {
      window.removeEventListener("keydown", keyHandler)
      clearTimeout(timer)
    }
  }, [onFinish])

  const skip = () => {
    sessionStorage.setItem("tw_splash_seen", "1")
    setShow(false)
    onFinish?.()
  }

  if (!show) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-background backdrop-blur-sm"
        aria-label="TradeWave launching"
        role="dialog"
        aria-modal="true"
      >
        <div className="relative flex flex-col items-center">
          <motion.div
            layoutId="brand-logo"
            initial={{ scale: 0.5, rotate: -180, opacity: 0 }}
            animate={{
              scale: shouldAnimate ? 1 : 1.1,
              rotate: shouldAnimate ? 0 : 0,
              opacity: 1,
            }}
            transition={{
              scale: { duration: 0.8, ease: [0.34, 1.56, 0.64, 1] },
              rotate: { duration: 1, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.5 },
              layout: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
            }}
            className={`rounded-xl ${!shouldAnimate ? "shadow-2xl shadow-primary/20" : ""}`}
          >
            <Image
              src={logo}
              alt="TradeWave Logo"
              width={120}
              height={120}
              className="h-24 w-24 object-contain"
            />
          </motion.div>
          <motion.div
            layoutId="brand-title"
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: shouldAnimate ? 1 : 1,
              y: shouldAnimate ? 0 : 0,
            }}
            transition={{
              opacity: { duration: 0.6, delay: 0.3 },
              y: { duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] },
              layout: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
            }}
            className="mt-4"
          >
            <span
              className={`text-4xl font-bold tracking-tight ${
                !shouldAnimate
                  ? "bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent"
                  : "text-foreground"
              }`}
            >
              TradeWave
            </span>
          </motion.div>
        </div>

        {/* Hidden timer to auto-morph and exit */}
        {!reduced && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 2.2, duration: 0.1 }}
            onAnimationComplete={skip}
          />
        )}

        <motion.button
          onClick={skip}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          className="absolute bottom-8 rounded-lg border border-border/50 bg-card/50 px-4 py-2 text-sm font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:bg-card hover:text-foreground"
        >
          Skip
        </motion.button>
      </motion.div>
    </AnimatePresence>
  )
}
