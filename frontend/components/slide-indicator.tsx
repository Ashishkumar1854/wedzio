"use client"

import { motion } from "framer-motion"

interface SlideIndicatorProps {
  total: number
  current: number
  onChange: (index: number) => void
}

export default function SlideIndicator({ total, current, onChange }: SlideIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={() => onChange(index)}
          className="group relative h-2 flex items-center justify-center"
        >
          <span
            className={`block w-2 h-2 rounded-full transition-all duration-300 ${
              current === index ? "bg-red-500" : "bg-white/30 group-hover:bg-white/50"
            }`}
          />

          {current === index && (
            <motion.span
              layoutId="activeIndicator"
              className="absolute inset-0 w-6 h-2 bg-red-500 rounded-full"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  )
}

