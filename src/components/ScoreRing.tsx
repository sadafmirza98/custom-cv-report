'use client'
import { motion } from 'framer-motion'

interface Props {
  score: number
  color: string
  size?: number
  strokeWidth?: number
  label?: string
  sublabel?: string
}

export default function ScoreRing({ score, color, size = 120, strokeWidth = 7, label, sublabel }: Props) {
  const r = (size - strokeWidth * 2) / 2
  const circ = 2 * Math.PI * r
  const fill = (score / 100) * circ

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)', display: 'block' }}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={strokeWidth} />
          <motion.circle
            cx={size/2} cy={size/2} r={r}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${circ}` }}
            animate={{ strokeDasharray: `${fill} ${circ}` }}
            transition={{ duration: 1.4, ease: [0.34, 1.56, 0.64, 1], delay: 0.2 }}
            style={{ filter: `drop-shadow(0 0 6px ${color}88)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="text-3xl font-900 text-white leading-none"
          >{score}</motion.span>
          <span className="text-[9px] text-white/30 font-700 tracking-wide mt-1">/100</span>
        </div>
      </div>
      {label && <div className="text-center">
        <div className="text-sm font-700 text-white">{label}</div>
        {sublabel && <div className="text-xs text-white/40 mt-0.5">{sublabel}</div>}
      </div>}
    </div>
  )
}
