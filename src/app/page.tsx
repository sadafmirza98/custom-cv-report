'use client'
import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Hero from '@/components/Hero'
import SearchForm from '@/components/SearchForm'
import Dashboard from '@/components/Dashboard'
import { generateAnalysis } from '@/lib/intelligence'
import type { BusinessType, AnalysisResult } from '@/lib/intelligence'

export default function Home() {
  const [result, setResult]     = useState<AnalysisResult | null>(null)
  const [loading, setLoading]   = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const dashRef   = useRef<HTMLDivElement>(null)

  const handleGetStarted = () => {
    setShowSearch(true)
    setTimeout(() => searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100)
  }

  const handleAnalyze = async (pincode: string, locality: string, type: BusinessType, audience: string) => {
    setLoading(true)
    // Simulate async intelligence processing
    await new Promise(r => setTimeout(r, 1800))
    const analysis = generateAnalysis(pincode, locality, type, audience)
    setResult(analysis)
    setLoading(false)
    setTimeout(() => dashRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
  }

  return (
    <div className="min-h-screen bg-void relative">
      {/* Grid overlay */}
      <div className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* ── Hero ── */}
      <Hero onGetStarted={handleGetStarted} />

      {/* ── Search section ── */}
      <AnimatePresence>
        {showSearch && (
          <motion.section
            ref={searchRef}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative z-10 py-20 px-6"
          >
            <div className="max-w-3xl mx-auto">
              {/* Section header */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-5">
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-cyan" animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                  <span className="text-[10px] font-800 tracking-[4px] text-white/40">INTELLIGENCE SEARCH</span>
                </div>
                <h2 className="text-4xl font-900 tracking-tight gradient-text mb-3">Analyze Your Area</h2>
                <p className="text-white/35 text-base max-w-md mx-auto leading-relaxed">
                  Enter your target location and business type to unlock AI-powered market intelligence.
                </p>
              </div>

              <SearchForm onAnalyze={handleAnalyze} loading={loading} />

              {/* Loading state */}
              <AnimatePresence>
                {loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    className="mt-8 text-center"
                  >
                    <div className="inline-flex items-center gap-3 glass rounded-2xl px-6 py-4">
                      <div className="relative w-8 h-8">
                        {[0, 1].map(i => (
                          <motion.div
                            key={i}
                            className="absolute inset-0 rounded-full border border-cyan/40"
                            animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.75 }}
                          />
                        ))}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full bg-cyan animate-pulse" />
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-700 text-white">Analyzing intelligence...</div>
                        <div className="text-xs text-white/35 mt-0.5">Processing {Math.floor(Math.random() * 3000 + 1200).toLocaleString()} data points</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Dashboard ── */}
      <AnimatePresence>
        {result && (
          <motion.section
            ref={dashRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 py-8 px-6 pb-24"
          >
            <div className="max-w-5xl mx-auto">
              {/* Section header */}
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <div>
                  <div className="text-[9px] font-800 tracking-[3px] text-white/25 mb-1">INTELLIGENCE REPORT</div>
                  <h2 className="text-2xl font-900 tracking-tight text-white">Analysis Complete</h2>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 glass rounded-full px-3 py-1.5">
                    <motion.div className="w-1.5 h-1.5 rounded-full bg-emerald-400" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                    <span className="text-[10px] font-700 text-white/40">{result.reportMeta.dataPoints.toLocaleString()} data points</span>
                  </div>
                  <button
                    onClick={() => { setResult(null); setShowSearch(true); setTimeout(() => searchRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100) }}
                    className="glass rounded-full px-4 py-1.5 text-xs font-700 text-white/50 hover:text-white/80 transition-colors"
                  >
                    ← New Search
                  </button>
                </div>
              </div>
              <Dashboard result={result} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ── Features section (shown before search) ── */}
      {!showSearch && (
        <section className="relative z-10 py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-900 tracking-tight gradient-text mb-4">Intelligence at Every Layer</h2>
              <p className="text-white/35 text-base max-w-lg mx-auto">From street-level footfall to macro market trends — every signal, unified.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { icon: '🗺️', title: 'Animated Heatmaps',       desc: 'Live demand intensity mapped across time and geography. See where customers are — before you open.',                color: '#00d4aa' },
                { icon: '🤖', title: 'AI Strategic Insights',    desc: 'Consultant-grade recommendations generated from 2.4M+ data points. Sounds like McKinsey, costs nothing.',      color: '#7c3aed' },
                { icon: '📊', title: 'Growth Projections',       desc: 'AI-modeled revenue trajectories with 94% accuracy. Know your Q4 before you sign the lease.',                    color: '#f59e0b' },
                { icon: '🏆', title: 'Opportunity Scoring',      desc: 'Composite 0–100 score across 6 dimensions. One number that tells you everything.',                              color: '#ec4899' },
                { icon: '📍', title: 'Locality Comparison',      desc: 'Side-by-side analysis of nearby zones. Find the hidden gem two streets over.',                                  color: '#3b82f6' },
                { icon: '💼', title: 'Investor-Grade Reports',   desc: 'Export cinematic PDFs that founders show investors and consultants show clients.',                               color: '#a78bfa' },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  whileHover={{ y: -4 }}
                  className="glass rounded-2xl p-6"
                  style={{ borderTop: `2px solid ${f.color}33` }}
                >
                  <div className="text-3xl mb-4">{f.icon}</div>
                  <div className="text-sm font-800 text-white mb-2">{f.title}</div>
                  <div className="text-xs text-white/38 leading-relaxed">{f.desc}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <motion.button
                onClick={handleGetStarted}
                whileHover={{ scale: 1.04, boxShadow: '0 20px 60px rgba(0,212,170,0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-5 rounded-2xl font-800 text-base tracking-wide text-black"
                style={{ background: 'linear-gradient(135deg, #00d4aa, #3b82f6)', boxShadow: '0 8px 32px rgba(0,212,170,0.2)' }}
              >
                ⚡ Start Your Free Analysis
              </motion.button>
            </div>
          </div>
        </section>
      )}

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-white/05 py-10 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="text-sm font-900 tracking-widest text-white/60 mb-1">BUSINESS HEATMAP AI</div>
            <div className="text-xs text-white/20">Geo Intelligence Platform · Powered by AI</div>
          </div>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Contact'].map(l => (
              <span key={l} className="text-xs text-white/20 hover:text-white/40 cursor-pointer transition-colors">{l}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
