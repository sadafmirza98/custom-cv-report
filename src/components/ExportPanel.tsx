'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { AnalysisResult } from '@/lib/intelligence'
import { exportReportAsPDF } from '@/lib/reportExporter'

type ReportType = 'investor' | 'market' | 'expansion'

const REPORT_CONFIGS = {
  investor: {
    icon: '💼',
    label: 'Generate Investor Report',
    sub: 'Branded brief · Opportunity scores · AI insights · Growth projections',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(239,68,68,0.06))',
    badge: 'INVESTOR GRADE',
  },
  market: {
    icon: '📡',
    label: 'Export Market Analysis',
    sub: 'Demand heatmaps · Competitive intel · Locality comparison',
    color: '#00d4aa',
    gradient: 'linear-gradient(135deg, rgba(0,212,170,0.12), rgba(59,130,246,0.06))',
    badge: 'MARKET INTELLIGENCE',
  },
  expansion: {
    icon: '🚀',
    label: 'Download Expansion Strategy',
    sub: 'Territory roadmap · Zone scoring · AI growth recommendations',
    color: '#a78bfa',
    gradient: 'linear-gradient(135deg, rgba(167,139,250,0.12), rgba(236,72,153,0.06))',
    badge: 'STRATEGIC BRIEF',
  },
} as const

// ─── Loading overlay ──────────────────────────────────────────────────────────
const STEPS = [
  'Initializing intelligence engine...',
  'Aggregating market data signals...',
  'Running locality analysis...',
  'Scoring opportunity vectors...',
  'Generating AI recommendations...',
  'Composing visual narrative...',
  'Building report structure...',
  'Report ready.',
]

function GeneratingOverlay({ color, onDone }: { color: string; onDone: () => void }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    let s = 0
    const id = setInterval(() => {
      s++
      setStep(s)
      if (s >= STEPS.length - 1) {
        clearInterval(id)
        setTimeout(onDone, 600)
      }
    }, 380)
    return () => clearInterval(id)
  }, [onDone])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(3,3,10,0.95)', backdropFilter: 'blur(24px)' }}
    >
      <div className="flex flex-col items-center">
        {/* Orbital rings */}
        <div className="relative w-28 h-28 mb-12">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="absolute rounded-full"
              style={{
                inset: i * 14,
                border: `1.5px solid ${color}${['44', '28', '14'][i]}`,
              }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{ duration: [3, 4.5, 6][i], repeat: Infinity, ease: 'linear' }}
            />
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="w-9 h-9 rounded-full"
              style={{ background: `radial-gradient(circle at 35% 35%, ${color}, ${color}44)` }}
              animate={{ scale: [1, 1.15, 1], boxShadow: [`0 0 20px ${color}66`, `0 0 40px ${color}cc`, `0 0 20px ${color}66`] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
        </div>

        <div className="text-xs font-800 tracking-[4px] text-white/30 mb-4">GENERATING REPORT</div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="text-sm font-500 tracking-wide mb-8"
            style={{ color }}
          >{STEPS[step]}</motion.div>
        </AnimatePresence>

        {/* Progress bar */}
        <div className="w-64 h-0.5 bg-white/08 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${color}88, ${color}, white)`, boxShadow: `0 0 8px ${color}` }}
            animate={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>
    </motion.div>
  )
}

// ─── Export card ──────────────────────────────────────────────────────────────
function ExportCard({ type, config, onExport, disabled }: {
  type: ReportType
  config: typeof REPORT_CONFIGS[ReportType]
  onExport: () => void
  disabled: boolean
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={disabled ? undefined : onExport}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      style={{
        background: hovered ? config.gradient : 'rgba(255,255,255,0.025)',
        border: `1px solid ${hovered ? config.color + '44' : 'rgba(255,255,255,0.07)'}`,
        boxShadow: hovered ? `0 20px 50px ${config.color}18, 0 0 0 1px ${config.color}18` : '0 2px 20px rgba(0,0,0,0.3)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
      }}
      className="rounded-2xl p-6 flex-1 min-w-[240px] relative overflow-hidden transition-colors duration-300"
    >
      {/* Glow orb */}
      <motion.div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${config.color}18, transparent 70%)` }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Icon */}
      <motion.div
        className="text-3xl mb-4"
        animate={{ rotate: hovered ? -5 : 0, scale: hovered ? 1.1 : 1 }}
        transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
      >{config.icon}</motion.div>

      {/* Badge */}
      <div
        className="inline-block text-[8px] font-900 tracking-[2.5px] px-2.5 py-1 rounded-full mb-3"
        style={{ background: `${config.color}15`, color: config.color, border: `1px solid ${config.color}30` }}
      >{config.badge}</div>

      <div className="text-sm font-800 text-white mb-2 leading-snug">{config.label}</div>
      <div className="text-xs text-white/35 leading-relaxed mb-5">{config.sub}</div>

      <div
        className="flex items-center gap-2 text-[10px] font-800 tracking-[1.5px] transition-colors duration-300"
        style={{ color: hovered ? config.color : 'rgba(255,255,255,0.25)' }}
      >
        <span>GENERATE</span>
        <motion.span animate={{ x: hovered ? 4 : 0 }} transition={{ duration: 0.2 }}>→</motion.span>
      </div>
    </motion.div>
  )
}

// ─── Main ExportPanel ─────────────────────────────────────────────────────────
interface Props {
  result: AnalysisResult
}

export default function ExportPanel({ result }: Props) {
  const [generating, setGenerating] = useState<ReportType | null>(null)
  const [activeColor, setActiveColor] = useState('#00d4aa')

  const handleExport = (type: ReportType) => {
    setActiveColor(REPORT_CONFIGS[type].color)
    setGenerating(type)
  }

  const handleDone = () => {
    if (generating) {
      exportReportAsPDF(result, generating)
      setGenerating(null)
    }
  }

  return (
    <>
      <AnimatePresence>
        {generating && (
          <GeneratingOverlay color={activeColor} onDone={handleDone} />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        className="space-y-6"
      >
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-violet"
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-[10px] font-800 tracking-[3px] text-violet/80">INTELLIGENCE ENGINE</span>
          </div>
          <h3 className="text-2xl font-900 text-white tracking-tight mb-2">Export Intelligence Reports</h3>
          <p className="text-sm text-white/38 leading-relaxed max-w-lg">
            Cinematic, investor-grade reports with animated generation. Preview live, then export as polished PDF.
          </p>
        </div>

        {/* Feature tags */}
        <div className="flex flex-wrap gap-2">
          {[['🎬','Animated Preview'],['🗺️','Area Heatmaps'],['🤖','AI Insights'],['📊','Growth Charts'],['🏆','Opportunity Scores'],['📄','PDF Export']].map(([icon, label], i) => (
            <div key={i} className="flex items-center gap-1.5 glass rounded-full px-3 py-1.5 text-[11px] text-white/40 font-500">
              <span>{icon}</span><span>{label}</span>
            </div>
          ))}
        </div>

        {/* Export cards */}
        <div className="flex gap-4 flex-wrap">
          {(Object.entries(REPORT_CONFIGS) as [ReportType, typeof REPORT_CONFIGS[ReportType]][]).map(([type, cfg]) => (
            <ExportCard
              key={type}
              type={type}
              config={cfg}
              onExport={() => handleExport(type)}
              disabled={!!generating}
            />
          ))}
        </div>

        {/* Footer bar */}
        <div className="glass rounded-xl px-4 py-3 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <motion.div
              className="w-2 h-2 rounded-full bg-emerald-400"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <span className="text-xs text-white/30">Animated preview · Branded cover · Multi-page PDF · No server required</span>
          </div>
          <div className="flex gap-4">
            {['Vercel Ready', 'Zero Dependencies', 'Investor Grade'].map((t, i) => (
              <span key={i} className="text-[10px] text-white/18 font-700 tracking-wide">{t}</span>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  )
}
