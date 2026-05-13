'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'

// ssr:false + pointing at the thin re-export wrapper keeps ALL of
// @react-three/fiber (and its zustand/localStorage dependency) out of
// the server module graph, silencing the SSR localStorage error.
const CityGrid = dynamic(() => import('./three/CityGridClient'), {
  ssr: false,
  loading: () => null,
})

const STATS = [
  { value: '2.4M+', label: 'Data Points Analyzed' },
  { value: '94%',   label: 'Prediction Accuracy'  },
  { value: '180+',  label: 'Cities Covered'        },
  { value: '12K+',  label: 'Businesses Launched'   },
]

// x/y are pixel offsets from the card's own center (Framer Motion style prop)
const FLOATING_CARDS = [
  { icon: '☕', title: 'Café Opportunity', score: 94, color: '#f59e0b', x: -340, y: -80  },
  { icon: '💼', title: 'Coworking Gap',    score: 88, color: '#7c3aed', x:  300, y: -100 },
  { icon: '🚀', title: 'Growth Zone',      score: 91, color: '#00d4aa', x: -300, y:  130 },
]

export default function Hero({ onGetStarted }: { onGetStarted: () => void }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">

      {/* ── Three.js city grid background ── */}
      {mounted && (
        <div className="absolute inset-0 opacity-55">
          <CityGrid />
        </div>
      )}

      {/* ── Gradient overlays ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-void/50 via-transparent to-void pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-void/70 via-transparent to-void/70 pointer-events-none" />

      {/* ── Top shimmer line ── */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(124,58,237,0.6) 30%,rgba(0,212,170,0.6) 70%,transparent)' }}
      />

      {/* ── Floating insight cards (desktop only) ── */}
      {mounted && FLOATING_CARDS.map((card, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:block rounded-2xl p-4 pointer-events-none"
          style={{
            left: '50%',
            top:  '50%',
            x: card.x,
            y: card.y,
            background: 'rgba(8,8,15,0.75)',
            border: `1px solid ${card.color}33`,
            backdropFilter: 'blur(12px)',
            width: 140,
          }}
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [card.y, card.y - 12, card.y],
          }}
          transition={{
            opacity: { delay: 1.4 + i * 0.25, duration: 0.6 },
            scale:   { delay: 1.4 + i * 0.25, duration: 0.6, ease: [0.34, 1.56, 0.64, 1] },
            y:       { delay: 2 + i * 0.3, duration: 4 + i * 0.8, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-base leading-none">{card.icon}</span>
            <span className="text-[11px] font-700 text-white/65 leading-tight">{card.title}</span>
          </div>
          <div className="text-2xl font-900 leading-none" style={{ color: card.color }}>{card.score}</div>
          <div className="text-[8px] text-white/25 font-800 tracking-[2px] mt-1">SCORE</div>
        </motion.div>
      ))}

      {/* ── Main content ── */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Eyebrow pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#00d4aa' }}
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-[10px] font-800 tracking-[4px] text-white/40 uppercase">
            Geo Intelligence Platform
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
          className="text-[clamp(44px,7vw,90px)] font-900 leading-[0.93] tracking-[-4px] mb-6"
        >
          <span className="gradient-text">Discover Where</span>
          <br />
          <span className="gradient-text">Your Business</span>
          <br />
          <span className="gradient-text-cyan">Thrives.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-[clamp(15px,2vw,19px)] text-white/35 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          AI-powered geospatial intelligence that maps competition, demand, and opportunity
          across every locality — so you launch in the{' '}
          <strong className="text-white/65 font-600">right place, at the right time.</strong>
        </motion.p>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="flex items-center justify-center gap-4 flex-wrap mb-16"
        >
          <motion.button
            onClick={onGetStarted}
            whileHover={{ scale: 1.04, boxShadow: '0 20px 60px rgba(0,212,170,0.35)' }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-2xl font-800 text-sm tracking-wide text-black"
            style={{
              background: 'linear-gradient(135deg,#00d4aa,#3b82f6)',
              boxShadow: '0 8px 32px rgba(0,212,170,0.25)',
            }}
          >
            ⚡ Analyze Your Area — Free
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-2xl font-700 text-sm text-white/60"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            Watch Demo →
          </motion.button>
        </motion.div>

        {/* Stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.1, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              className="rounded-xl p-4 text-center"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <div className="text-xl font-900 gradient-text-cyan">{s.value}</div>
              <div className="text-[10px] text-white/30 font-600 mt-1 leading-tight">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <span className="text-[9px] text-white/20 font-700 tracking-[3px]">SCROLL</span>
        <motion.div
          className="w-px h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)' }}
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

    </section>
  )
}
