'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import type { AnalysisResult } from '@/lib/intelligence'
import { getBizConfig } from '@/lib/intelligence'
import ScoreRing from './ScoreRing'
import HeatmapGrid from './HeatmapGrid'
import InsightCard from './InsightCard'
import ExportPanel from './ExportPanel'

type Tab = 'overview' | 'heatmap' | 'insights' | 'export'

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview',  label: 'Overview',   icon: '⚡' },
  { id: 'heatmap',   label: 'Heatmap',    icon: '🗺️' },
  { id: 'insights',  label: 'AI Insights', icon: '🤖' },
  { id: 'export',    label: 'Export',      icon: '📄' },
]

// ─── Metric card ──────────────────────────────────────────────────────────────
function MetricCard({ label, value, change, color, delay = 0 }: {
  label: string; value: string; change: string; color: string; delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      className="glass rounded-2xl p-5"
      style={{ borderLeft: `3px solid ${color}` }}
    >
      <div className="text-[10px] font-700 text-white/35 uppercase tracking-widest mb-2">{label}</div>
      <div className="text-2xl font-900 text-white leading-none mb-1.5">{value}</div>
      <div className="text-xs font-700 text-emerald-400">▲ {change}</div>
    </motion.div>
  )
}

// ─── Score bar ────────────────────────────────────────────────────────────────
function ScoreBar({ label, value, color, delay = 0 }: { label: string; value: number; color: string; delay?: number }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1.5">
        <span className="text-xs font-600 text-white/50">{label}</span>
        <span className="text-xs font-800" style={{ color }}>{value}</span>
      </div>
      <div className="h-1.5 bg-white/07 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})` }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ delay, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
        />
      </div>
    </div>
  )
}

// ─── Custom tooltip for chart ─────────────────────────────────────────────────
function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass rounded-xl px-3 py-2 text-xs">
      <div className="text-white/50 mb-1">{label}</div>
      <div className="font-800 text-white">{payload[0].value} index</div>
      {payload[0].name === 'projected' && <div className="text-violet text-[10px] mt-0.5">AI Projected</div>}
    </div>
  )
}

// ─── Competitor row ───────────────────────────────────────────────────────────
function CompetitorRow({ c, i, color }: { c: AnalysisResult['competitorMap'][0]; i: number; color: string }) {
  const threatColor = c.threat === 'High' ? '#ef4444' : c.threat === 'Medium' ? '#f59e0b' : '#10b981'
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: i * 0.08, duration: 0.4 }}
      className="flex items-center gap-3 py-3 border-b border-white/05 last:border-0"
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm glass flex-shrink-0">🏪</div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-700 text-white truncate">{c.name}</div>
        <div className="text-xs text-white/35">{c.distance} away · ⭐ {c.rating}</div>
      </div>
      <div
        className="text-[9px] font-900 tracking-widest px-2.5 py-1 rounded-full flex-shrink-0"
        style={{ background: `${threatColor}15`, color: threatColor, border: `1px solid ${threatColor}30` }}
      >{c.threat}</div>
    </motion.div>
  )
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard({ result }: { result: AnalysisResult }) {
  const [tab, setTab] = useState<Tab>('overview')
  const { primaryArea, nearbyAreas, insights, growthData, competitorMap, query, reportMeta } = result
  const bizCfg = getBizConfig(query.businessType)
  const color = bizCfg.color

  // Split growth data for chart
  const actual    = growthData.filter(d => !d.projected)
  const projected = growthData.filter(d => d.projected)
  const chartData = growthData.map(d => ({
    quarter: d.quarter,
    actual:    !d.projected ? d.index : undefined,
    projected: d.projected  ? d.index : undefined,
  }))

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* ── Header bar ── */}
      <div className="glass rounded-2xl p-5 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: `${color}18`, border: `1px solid ${color}33` }}
          >{bizCfg.icon}</div>
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-lg font-900 text-white">{query.locality}</span>
              <span className="text-xs text-white/30">·</span>
              <span className="text-sm text-white/50">{query.pincode}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-600 text-white/40">{bizCfg.label}</span>
              <span className="text-[9px] font-800 tracking-widest px-2 py-0.5 rounded-full"
                style={{ background: `${color}15`, color }}>
                {primaryArea.demandLevel.toUpperCase()} DEMAND
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-3xl font-900" style={{ color }}>{primaryArea.opportunityScore}</div>
            <div className="text-[9px] text-white/30 font-700 tracking-widest">OPP. SCORE</div>
          </div>
          <div className="text-right">
            <div className="text-xl font-800 text-emerald-400">{primaryArea.yoyGrowth}</div>
            <div className="text-[9px] text-white/30 font-700 tracking-widest">YOY GROWTH</div>
          </div>
          <div className="text-right">
            <div className="text-xl font-800 text-white/70">{reportMeta.confidence}%</div>
            <div className="text-[9px] text-white/30 font-700 tracking-widest">CONFIDENCE</div>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="flex gap-1 glass rounded-xl p-1">
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-700 transition-all duration-200"
            style={{
              background: tab === t.id ? `${color}18` : 'transparent',
              color: tab === t.id ? color : 'rgba(255,255,255,0.4)',
              border: tab === t.id ? `1px solid ${color}33` : '1px solid transparent',
            }}
          >
            <span>{t.icon}</span>
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        ))}
      </div>

      {/* ── Tab content ── */}
      <AnimatePresence mode="wait">
        {tab === 'overview' && (
          <motion.div key="overview" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="space-y-6">

            {/* Metrics grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              <MetricCard label="Opportunity Score"  value={`${primaryArea.opportunityScore}/100`} change={primaryArea.yoyGrowth}    color={color}      delay={0}    />
              <MetricCard label="Growth Potential"   value={`${primaryArea.growthPotential}%`}     change="Strong trajectory"         color="#10b981"    delay={0.06} />
              <MetricCard label="Market Gap"         value={primaryArea.marketGap}                  change="Unmet demand"              color="#3b82f6"    delay={0.12} />
              <MetricCard label="Footfall Index"     value={`${primaryArea.footfallProxy}`}         change="Above baseline"            color="#f59e0b"    delay={0.18} />
              <MetricCard label="Spending Index"     value={`${primaryArea.spendingIndex}`}         change="vs 100 baseline"           color="#a78bfa"    delay={0.24} />
              <MetricCard label="Demographic Fit"    value={`${primaryArea.demographicFit}%`}       change="Strong alignment"          color="#ec4899"    delay={0.30} />
            </div>

            {/* Score rings + bars */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="glass rounded-2xl p-6">
                <div className="text-[9px] font-800 tracking-[3px] text-white/30 mb-4">COMPOSITE SCORE</div>
                <div className="flex justify-center mb-6">
                  <ScoreRing score={primaryArea.opportunityScore} color={color} size={140} label="Overall Opportunity" sublabel={`${query.locality} · ${query.businessType}`} />
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[
                    { label: 'Competition', value: primaryArea.competition, note: 'lower = better' },
                    { label: 'Saturation',  value: primaryArea.marketSaturation, note: 'lower = better' },
                    { label: 'Competitors', value: primaryArea.topCompetitors, note: 'within radius' },
                  ].map((s, i) => (
                    <div key={i} className="glass rounded-xl p-3">
                      <div className="text-lg font-900 text-white">{s.value}</div>
                      <div className="text-[9px] text-white/35 font-600 mt-0.5">{s.label}</div>
                      <div className="text-[8px] text-white/20 mt-0.5">{s.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <div className="text-[9px] font-800 tracking-[3px] text-white/30 mb-5">DIMENSION SCORES</div>
                <ScoreBar label="Growth Potential"   value={primaryArea.growthPotential}  color={color}     delay={0.1} />
                <ScoreBar label="Demographic Fit"    value={primaryArea.demographicFit}   color="#10b981"   delay={0.2} />
                <ScoreBar label="Footfall Proxy"     value={primaryArea.footfallProxy}    color="#3b82f6"   delay={0.3} />
                <ScoreBar label="Spending Index"     value={Math.min(primaryArea.spendingIndex, 100)} color="#f59e0b" delay={0.4} />
                <ScoreBar label="Opportunity Score"  value={primaryArea.opportunityScore} color="#a78bfa"   delay={0.5} />
              </div>
            </div>

            {/* Growth chart */}
            <div className="glass rounded-2xl p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <div className="text-[9px] font-800 tracking-[3px] text-white/30 mb-1">GROWTH INTELLIGENCE</div>
                  <div className="text-lg font-800 text-white">Revenue Growth Trajectory</div>
                </div>
                <div className="flex gap-4">
                  {[['Actual', color], ['AI Projected', '#a78bfa']].map(([lbl, c], i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-sm" style={{ background: c, opacity: i === 1 ? 0.6 : 1 }} />
                      <span className="text-xs text-white/40">{lbl}</span>
                    </div>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={chartData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="gradActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={color}    stopOpacity={0.3} />
                      <stop offset="95%" stopColor={color}    stopOpacity={0}   />
                    </linearGradient>
                    <linearGradient id="gradProj" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#a78bfa" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#a78bfa" stopOpacity={0}   />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="quarter" tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.25)', fontSize: 9 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="actual"    stroke={color}    strokeWidth={2} fill="url(#gradActual)" connectNulls />
                  <Area type="monotone" dataKey="projected" stroke="#a78bfa"  strokeWidth={2} fill="url(#gradProj)"   strokeDasharray="5 3" connectNulls />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Locality comparison */}
            <div className="glass rounded-2xl p-6">
              <div className="text-[9px] font-800 tracking-[3px] text-white/30 mb-5">LOCALITY COMPARISON</div>
              <div className="space-y-3">
                {[primaryArea, ...nearbyAreas].map((area, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: i === 0 ? color : `hsl(${i * 60}, 70%, 60%)`, boxShadow: i === 0 ? `0 0 8px ${color}88` : 'none' }} />
                    <div className="w-32 text-xs font-600 text-white truncate">{area.locality}{i === 0 ? ' ★' : ''}</div>
                    <div className="flex-1 h-1.5 bg-white/07 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: i === 0 ? color : `hsl(${i * 60}, 70%, 60%)` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${area.opportunityScore}%` }}
                        transition={{ delay: i * 0.08 + 0.3, duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
                      />
                    </div>
                    <div className="text-sm font-900 text-white w-8 text-right">{area.opportunityScore}</div>
                    <div className="text-xs font-700 text-emerald-400 w-12 text-right">{area.yoyGrowth}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Competitors */}
            <div className="glass rounded-2xl p-6">
              <div className="text-[9px] font-800 tracking-[3px] text-white/30 mb-1">COMPETITIVE LANDSCAPE</div>
              <div className="text-lg font-800 text-white mb-4">{competitorMap.length} Competitors Identified</div>
              {competitorMap.map((c, i) => <CompetitorRow key={i} c={c} i={i} color={color} />)}
            </div>
          </motion.div>
        )}

        {tab === 'heatmap' && (
          <motion.div key="heatmap" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
            <div className="glass rounded-2xl p-6">
              <div className="text-[9px] font-800 tracking-[3px] text-white/30 mb-1">DEMAND INTELLIGENCE</div>
              <div className="text-xl font-800 text-white mb-1">Activity Heatmap</div>
              <div className="text-sm text-white/38 mb-6">Peak demand intensity mapped across days and time windows for {query.locality}</div>
              <HeatmapGrid data={result.heatmapData} color={color} />
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { label: 'Peak Hours',    value: primaryArea.peakHours },
                  { label: 'Population',    value: primaryArea.population },
                  { label: 'Avg Income',    value: primaryArea.avgIncome },
                ].map((s, i) => (
                  <div key={i} className="glass rounded-xl p-4 text-center">
                    <div className="text-lg font-900 text-white">{s.value}</div>
                    <div className="text-[9px] text-white/35 font-700 tracking-wide mt-1">{s.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {tab === 'insights' && (
          <motion.div key="insights" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }} className="space-y-3">
            <div className="glass rounded-2xl p-5 mb-2">
              <div className="text-[9px] font-800 tracking-[3px] text-white/30 mb-1">AI STRATEGIC INTELLIGENCE</div>
              <div className="text-xl font-800 text-white mb-1">Strategic Recommendations</div>
              <div className="text-sm text-white/38">AI-generated insights for {bizCfg.label} in {query.locality} — ranked by impact potential</div>
            </div>
            {insights.map((ins, i) => <InsightCard key={i} insight={ins} index={i} accentColor={color} />)}
          </motion.div>
        )}

        {tab === 'export' && (
          <motion.div key="export" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
            <ExportPanel result={result} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
