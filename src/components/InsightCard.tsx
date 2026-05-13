'use client'
import { motion } from 'framer-motion'
import type { AIInsight } from '@/lib/intelligence'

const TYPE_STYLES = {
  opportunity:    { border: 'rgba(0,212,170,0.25)',   bg: 'rgba(0,212,170,0.06)',   badge: 'rgba(0,212,170,0.15)',   badgeText: '#00d4aa',   label: 'OPPORTUNITY'    },
  warning:        { border: 'rgba(245,158,11,0.25)',  bg: 'rgba(245,158,11,0.06)',  badge: 'rgba(245,158,11,0.15)',  badgeText: '#f59e0b',   label: 'WARNING'        },
  trend:          { border: 'rgba(59,130,246,0.25)',  bg: 'rgba(59,130,246,0.06)',  badge: 'rgba(59,130,246,0.15)',  badgeText: '#60a5fa',   label: 'TREND'          },
  recommendation: { border: 'rgba(124,58,237,0.25)', bg: 'rgba(124,58,237,0.06)', badge: 'rgba(124,58,237,0.15)', badgeText: '#a78bfa',   label: 'RECOMMENDATION' },
}

interface Props {
  insight: AIInsight
  index: number
  accentColor: string
}

export default function InsightCard({ insight, index, accentColor }: Props) {
  const s = TYPE_STYLES[insight.type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      style={{ background: s.bg, border: `1px solid ${s.border}` }}
      className="rounded-2xl p-5 cursor-default"
    >
      <div className="flex items-start gap-4">
        <div className="text-2xl flex-shrink-0 mt-0.5">{insight.icon}</div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <span
              className="text-[8px] font-900 tracking-[2.5px] px-2.5 py-1 rounded-full"
              style={{ background: s.badge, color: s.badgeText }}
            >{s.label}</span>
            <span className="text-[10px] text-white/30 font-600">{insight.confidence}% confidence</span>
          </div>
          <div className="text-sm font-800 text-white mb-2 leading-snug">{insight.title}</div>
          <div className="text-xs text-white/45 leading-relaxed mb-3">{insight.body}</div>
          <div className="text-xs font-800 flex items-center gap-1.5" style={{ color: accentColor }}>
            <span className="opacity-60">→</span>
            {insight.impact}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
