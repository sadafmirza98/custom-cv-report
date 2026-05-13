'use client'
import { motion } from 'framer-motion'
import type { HeatmapPoint } from '@/lib/intelligence'

interface Props {
  data: HeatmapPoint[][]
  color: string
}

function hslFromIntensity(intensity: number, color: string): string {
  // Map intensity to a color range based on accent color
  const t = intensity / 100
  if (color === '#f59e0b') return `hsl(${38 - t * 20}, ${60 + t * 35}%, ${20 + t * 40}%)`
  if (color === '#ef4444') return `hsl(${0 + t * 10}, ${60 + t * 35}%, ${20 + t * 40}%)`
  if (color === '#10b981') return `hsl(${160 - t * 30}, ${50 + t * 40}%, ${18 + t * 38}%)`
  if (color === '#7c3aed') return `hsl(${262 - t * 20}, ${60 + t * 30}%, ${20 + t * 38}%)`
  if (color === '#ec4899') return `hsl(${330 - t * 20}, ${60 + t * 30}%, ${20 + t * 38}%)`
  // Default cyan
  return `hsl(${168 - t * 40}, ${50 + t * 45}%, ${18 + t * 40}%)`
}

const TIME_LABELS = ['6am', '9am', '12pm', '3pm', '6pm', '9pm', '12am', '3am']
const DAY_LABELS  = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', '—']

export default function HeatmapGrid({ data, color }: Props) {
  return (
    <div className="w-full">
      {/* Column headers */}
      <div className="flex gap-1 mb-1 pl-8">
        {TIME_LABELS.map((t, i) => (
          <div key={i} className="flex-1 text-center text-[9px] font-700 text-white/25 tracking-wide">{t}</div>
        ))}
      </div>

      {/* Grid rows */}
      {data.map((row, ri) => (
        <div key={ri} className="flex gap-1 mb-1 items-center">
          <div className="w-7 text-[9px] font-700 text-white/25 flex-shrink-0">{DAY_LABELS[ri]}</div>
          {row.map((cell, ci) => (
            <motion.div
              key={ci}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: ri * 0.04 + ci * 0.02, duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
              whileHover={{ scale: 1.3, zIndex: 10 }}
              style={{ background: hslFromIntensity(cell.intensity, color) }}
              className="flex-1 aspect-square rounded-[4px] flex items-center justify-center cursor-default relative group"
              title={`${cell.intensity}% intensity`}
            >
              <span className="text-[8px] font-800 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ color: cell.intensity > 55 ? 'rgba(0,0,0,0.7)' : 'rgba(255,255,255,0.7)' }}>
                {cell.intensity}
              </span>
            </motion.div>
          ))}
        </div>
      ))}

      {/* Legend */}
      <div className="flex items-center gap-3 mt-3 pl-8">
        <span className="text-[9px] text-white/25 font-700">LOW</span>
        <div className="flex-1 h-1.5 rounded-full" style={{
          background: `linear-gradient(90deg, hsl(168,30%,18%), ${color})`
        }} />
        <span className="text-[9px] text-white/25 font-700">HIGH</span>
      </div>
    </div>
  )
}
