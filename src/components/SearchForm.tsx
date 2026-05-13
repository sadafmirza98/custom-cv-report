'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import type { BusinessType } from '@/lib/intelligence'
import { BIZ_CONFIG } from '@/lib/intelligence'

const BIZ_TYPES = Object.entries(BIZ_CONFIG) as [BusinessType, { label: string; icon: string; color: string }][]

interface Props {
  onAnalyze: (pincode: string, locality: string, type: BusinessType, audience: string) => void
  loading: boolean
}

export default function SearchForm({ onAnalyze, loading }: Props) {
  const [pincode, setPincode]   = useState('')
  const [locality, setLocality] = useState('')
  const [bizType, setBizType]   = useState<BusinessType>('cafe')
  const [audience, setAudience] = useState('')
  const [focused, setFocused]   = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!pincode || !locality) return
    onAnalyze(pincode, locality, bizType, audience || 'General consumers')
  }

  const inputStyle = (field: string) => ({
    background: focused === field ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${focused === field ? 'rgba(0,212,170,0.4)' : 'rgba(255,255,255,0.08)'}`,
    boxShadow: focused === field ? '0 0 0 3px rgba(0,212,170,0.08)' : 'none',
    transition: 'all 0.2s ease',
  })

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="glass rounded-2xl p-6 space-y-4">
        {/* Row 1: Pincode + Locality */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-700 text-white/40 uppercase tracking-widest mb-2">Pincode</label>
            <input
              type="text"
              value={pincode}
              onChange={e => setPincode(e.target.value)}
              onFocus={() => setFocused('pin')}
              onBlur={() => setFocused(null)}
              placeholder="e.g. 400001"
              maxLength={10}
              style={inputStyle('pin')}
              className="w-full rounded-xl px-4 py-3 text-white text-sm font-500 placeholder-white/20 outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-700 text-white/40 uppercase tracking-widest mb-2">Locality / Area</label>
            <input
              type="text"
              value={locality}
              onChange={e => setLocality(e.target.value)}
              onFocus={() => setFocused('loc')}
              onBlur={() => setFocused(null)}
              placeholder="e.g. Bandra West"
              style={inputStyle('loc')}
              className="w-full rounded-xl px-4 py-3 text-white text-sm font-500 placeholder-white/20 outline-none"
            />
          </div>
        </div>

        {/* Business type grid */}
        <div>
          <label className="block text-xs font-700 text-white/40 uppercase tracking-widest mb-2">Business Type</label>
          <div className="grid grid-cols-5 gap-2">
            {BIZ_TYPES.map(([type, cfg]) => (
              <motion.button
                key={type}
                type="button"
                onClick={() => setBizType(type)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: bizType === type ? `${cfg.color}18` : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${bizType === type ? cfg.color + '55' : 'rgba(255,255,255,0.07)'}`,
                  boxShadow: bizType === type ? `0 0 16px ${cfg.color}22` : 'none',
                  transition: 'all 0.2s ease',
                }}
                className="rounded-xl p-2.5 flex flex-col items-center gap-1 cursor-pointer"
              >
                <span className="text-lg leading-none">{cfg.icon}</span>
                <span className="text-[9px] font-700 text-white/50 leading-tight text-center" style={{ color: bizType === type ? cfg.color : undefined }}>
                  {cfg.label.split('/')[0].trim()}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Target audience */}
        <div>
          <label className="block text-xs font-700 text-white/40 uppercase tracking-widest mb-2">Target Audience <span className="text-white/20 normal-case tracking-normal">(optional)</span></label>
          <input
            type="text"
            value={audience}
            onChange={e => setAudience(e.target.value)}
            onFocus={() => setFocused('aud')}
            onBlur={() => setFocused(null)}
            placeholder="e.g. Young professionals, families, students..."
            style={inputStyle('aud')}
            className="w-full rounded-xl px-4 py-3 text-white text-sm font-500 placeholder-white/20 outline-none"
          />
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={loading || !pincode || !locality}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
          className="w-full rounded-xl py-4 font-800 text-sm tracking-wide relative overflow-hidden disabled:opacity-40 disabled:cursor-not-allowed"
          style={{
            background: 'linear-gradient(135deg, #00d4aa, #3b82f6)',
            boxShadow: '0 8px 32px rgba(0,212,170,0.25)',
            color: '#000',
          }}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              Analyzing Intelligence...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <span>⚡</span>
              Analyze Business Intelligence
            </span>
          )}
        </motion.button>
      </div>
    </motion.form>
  )
}
