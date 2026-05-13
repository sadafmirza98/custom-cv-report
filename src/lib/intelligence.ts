// ─── Business Heatmap AI — Intelligence Engine ───────────────────────────────

export type BusinessType =
  | 'cafe' | 'restaurant' | 'retail' | 'fitness' | 'coworking'
  | 'salon' | 'pharmacy' | 'tech' | 'education' | 'wellness'

export type DemandLevel = 'Very High' | 'High' | 'Moderate' | 'Low'

export interface AreaScore {
  locality: string
  pincode: string
  overallScore: number
  competition: number       // 0-100, higher = more competition
  marketSaturation: number  // 0-100
  growthPotential: number   // 0-100
  footfallProxy: number     // 0-100
  spendingIndex: number     // 0-100
  demographicFit: number    // 0-100
  opportunityScore: number  // 0-100 (composite)
  demandLevel: DemandLevel
  yoyGrowth: string
  population: string
  avgIncome: string
  peakHours: string
  topCompetitors: number
  marketGap: string
}

export interface HeatmapPoint {
  x: number; y: number; intensity: number; label: string
}

export interface AIInsight {
  type: 'opportunity' | 'warning' | 'trend' | 'recommendation'
  title: string
  body: string
  impact: string
  confidence: number
  icon: string
}

export interface AnalysisResult {
  query: { pincode: string; locality: string; businessType: BusinessType; audience: string }
  primaryArea: AreaScore
  nearbyAreas: AreaScore[]
  heatmapData: HeatmapPoint[][]
  insights: AIInsight[]
  growthData: { quarter: string; index: number; projected?: boolean }[]
  competitorMap: { name: string; distance: string; rating: number; threat: 'High' | 'Medium' | 'Low' }[]
  reportMeta: { generatedAt: string; confidence: number; dataPoints: number }
}

// ─── Business type configs ────────────────────────────────────────────────────
const BIZ_CONFIG: Record<BusinessType, { label: string; icon: string; color: string }> = {
  cafe:       { label: 'Café / Coffee Shop',    icon: '☕', color: '#f59e0b' },
  restaurant: { label: 'Restaurant / Dining',   icon: '🍽️', color: '#ef4444' },
  retail:     { label: 'Retail Store',          icon: '🛍️', color: '#3b82f6' },
  fitness:    { label: 'Fitness / Gym',         icon: '💪', color: '#10b981' },
  coworking:  { label: 'Coworking Space',       icon: '💼', color: '#7c3aed' },
  salon:      { label: 'Salon / Beauty',        icon: '✂️', color: '#ec4899' },
  pharmacy:   { label: 'Pharmacy / Health',     icon: '💊', color: '#06b6d4' },
  tech:       { label: 'Tech / Electronics',    icon: '💻', color: '#6366f1' },
  education:  { label: 'Education / Tutoring',  icon: '📚', color: '#8b5cf6' },
  wellness:   { label: 'Wellness / Spa',        icon: '🧘', color: '#00d4aa' },
}

export function getBizConfig(type: BusinessType) { return BIZ_CONFIG[type] }

// ─── Seeded random (deterministic per pincode+type) ──────────────────────────
function seededRand(seed: string) {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0
  return () => { h ^= h << 13; h ^= h >> 17; h ^= h << 5; return ((h >>> 0) / 0xffffffff) }
}

function rng(seed: string, min: number, max: number) {
  const r = seededRand(seed)(); return Math.round(min + r * (max - min))
}

// ─── AI Insight templates ─────────────────────────────────────────────────────
const INSIGHT_TEMPLATES: Record<BusinessType, AIInsight[]> = {
  cafe: [
    { type: 'opportunity', icon: '☕', title: 'Emerging Café Culture Detected', confidence: 91,
      body: 'This district demonstrates strong evening consumer density and emerging café culture with moderate premium market competition. Third-wave coffee concepts show 3.2x higher retention in this demographic band.',
      impact: '$2.8M addressable revenue within 2km radius' },
    { type: 'trend', icon: '📈', title: 'Morning Commuter Surge Window', confidence: 87,
      body: 'Footfall analysis reveals a 7–9am peak with 340% above-baseline pedestrian density. Current café supply covers only 42% of estimated demand during this window.',
      impact: '58% demand gap — first-mover advantage available' },
    { type: 'recommendation', icon: '🎯', title: 'Premium Positioning Strategy', confidence: 84,
      body: 'Demographic income index of 142 (vs 100 baseline) supports premium pricing. Specialty roast + workspace hybrid model outperforms standard café format by 2.1x in comparable zones.',
      impact: '2.1x revenue per sq ft vs standard format' },
    { type: 'warning', icon: '⚠️', title: 'Weekend Saturation Risk', confidence: 78,
      body: 'Saturday afternoon (12–4pm) shows near-saturation with 8 competing establishments within 500m. Differentiation through evening programming or weekday focus recommended.',
      impact: 'Mitigate with weekday-first launch strategy' },
  ],
  fitness: [
    { type: 'opportunity', icon: '💪', title: 'Boutique Wellness Gap Identified', confidence: 93,
      body: 'This locality appears oversaturated for large-format fitness chains but critically underpenetrated for boutique wellness concepts. The 25–40 demographic (68% of area) shows 4.1x higher willingness-to-pay for premium micro-gym formats.',
      impact: '$1.9M boutique fitness TAM within 1.5km' },
    { type: 'trend', icon: '🌅', title: 'Early Morning Fitness Culture Rising', confidence: 88,
      body: 'Lifestyle data signals a 47% YoY increase in early-morning fitness activity. Current supply of 5am–7am slots covers only 31% of estimated demand.',
      impact: '69% unmet demand in premium morning slots' },
    { type: 'recommendation', icon: '🎯', title: 'Studio-First Expansion Model', confidence: 82,
      body: 'Data suggests 600–900 sq ft studio format outperforms 3,000+ sq ft gyms in this zone by 3.4x on revenue per member. Yoga, HIIT, and recovery modalities show highest NPS scores.',
      impact: '3.4x revenue efficiency vs large-format gym' },
  ],
  restaurant: [
    { type: 'opportunity', icon: '🍽️', title: 'Dinner Economy Underserved', confidence: 89,
      body: 'Evening dining demand (6–10pm) exceeds current supply by 2.3x. The area\'s rising professional demographic shows strong preference for mid-premium dining ($25–45 per cover) with minimal current competition in this price band.',
      impact: '2.3x demand surplus in target price band' },
    { type: 'trend', icon: '📊', title: 'Delivery-First Opportunity', confidence: 85,
      body: 'Delivery order density in this pincode ranks in the top 12% nationally. A cloud kitchen or delivery-optimized format could capture this demand with 40% lower capex than traditional dine-in.',
      impact: '40% lower capex via delivery-first model' },
    { type: 'warning', icon: '⚠️', title: 'Lunch Competition Density', confidence: 80,
      body: 'Midday (12–2pm) shows 14 competing establishments within 300m. Lunch-only concepts face significant headwinds. Evening-focused or breakfast-first positioning recommended.',
      impact: 'Avoid lunch-primary positioning' },
  ],
  coworking: [
    { type: 'opportunity', icon: '💼', title: 'Remote Work Density Spike', confidence: 94,
      body: 'This zone shows a 156% increase in remote worker population since 2022. Current coworking supply covers only 23% of estimated demand. Premium private office formats show 89% occupancy in comparable districts.',
      impact: '77% demand gap — high-urgency opportunity' },
    { type: 'trend', icon: '🚀', title: 'Startup Ecosystem Forming', confidence: 88,
      body: 'Business registration data shows 34% YoY increase in new company formations within this pincode. Early-stage startups represent the highest LTV coworking segment at 18-month average tenure.',
      impact: '34% YoY growth in target customer base' },
    { type: 'recommendation', icon: '🎯', title: 'Hybrid Membership Architecture', confidence: 86,
      body: 'Data from comparable zones shows hybrid hot-desk + private office models achieve 2.8x higher revenue per sq ft than hot-desk-only formats. Community programming drives 67% of member referrals.',
      impact: '2.8x revenue per sq ft vs hot-desk only' },
  ],
  retail: [
    { type: 'opportunity', icon: '🛍️', title: 'Experiential Retail Gap', confidence: 87,
      body: 'E-commerce penetration in this zone is 71%, yet foot traffic data shows strong preference for experiential retail. Concept stores with in-store experiences show 3.1x higher conversion vs traditional retail.',
      impact: '3.1x conversion lift via experiential format' },
    { type: 'trend', icon: '📈', title: 'Weekend Footfall Premium', confidence: 83,
      body: 'Saturday footfall exceeds weekday average by 340%. Retail concepts optimized for weekend discovery shopping outperform daily-necessity formats by 2.4x in this demographic.',
      impact: '2.4x weekend revenue premium available' },
  ],
  salon: [
    { type: 'opportunity', icon: '✂️', title: 'Premium Beauty Demand Unmet', confidence: 90,
      body: 'Income index of 138 supports premium beauty spend. Current supply skews toward budget formats — only 2 premium salons within 1km vs estimated demand for 6–8. Average ticket size opportunity: $85–120.',
      impact: 'Premium gap: 4–6 additional units supportable' },
    { type: 'trend', icon: '💅', title: 'Wellness-Beauty Convergence', confidence: 86,
      body: 'Consumer data shows 58% of target demographic seeks combined beauty + wellness services. Hybrid salon-spa concepts command 2.2x higher average ticket and 3.1x better retention.',
      impact: '2.2x ticket size via wellness integration' },
  ],
  pharmacy: [
    { type: 'opportunity', icon: '💊', title: 'Healthcare Access Gap', confidence: 92,
      body: 'Nearest pharmacy is 1.4km away — above the 800m threshold that drives 67% of pharmacy choice decisions. Captive demand estimated at 12,000 residents within optimal service radius.',
      impact: '12,000 captive residents in service radius' },
    { type: 'recommendation', icon: '🎯', title: 'Wellness Pharmacy Format', confidence: 85,
      body: 'Adding OTC wellness, supplements, and telehealth kiosk increases average basket by 2.8x vs prescription-only format. This demographic shows 91st percentile health spending index.',
      impact: '2.8x basket size with wellness integration' },
  ],
  tech: [
    { type: 'opportunity', icon: '💻', title: 'Tech Repair Demand Spike', confidence: 88,
      body: 'Device ownership density in this zone ranks in the 94th percentile. Current repair service supply covers 34% of estimated demand. Average repair ticket: $120–180 with 4.2x annual repeat rate.',
      impact: '66% unmet demand in device services' },
    { type: 'trend', icon: '📱', title: 'Smart Home Adoption Wave', confidence: 84,
      body: 'Smart home device adoption growing at 67% YoY in this income bracket. Installation and integration services show near-zero competition with $280 average ticket.',
      impact: '$280 avg ticket, near-zero competition' },
  ],
  education: [
    { type: 'opportunity', icon: '📚', title: 'K-12 Tutoring Demand Surge', confidence: 91,
      body: 'School-age population (6–18) represents 31% of area residents — 2.1x the national average. Current tutoring supply covers 28% of estimated demand. Premium STEM tutoring commands $60–90/hour.',
      impact: '72% demand gap in K-12 tutoring market' },
    { type: 'trend', icon: '🎓', title: 'Adult Upskilling Market', confidence: 87,
      body: 'Professional development spending growing at 43% YoY. Corporate training partnerships with local businesses represent a $340K annual revenue opportunity in this zone.',
      impact: '$340K corporate training opportunity' },
  ],
  wellness: [
    { type: 'opportunity', icon: '🧘', title: 'Mindfulness Economy Emerging', confidence: 93,
      body: 'Wellness spending index of 156 (vs 100 baseline) with only 3 wellness concepts within 1km. Meditation, sound healing, and recovery modalities show 89% month-1 retention in comparable demographics.',
      impact: '89% retention rate in comparable zones' },
    { type: 'trend', icon: '🌿', title: 'Corporate Wellness Partnerships', confidence: 88,
      body: '14 mid-to-large employers within 800m represent a $420K annual B2B wellness contract opportunity. Corporate wellness programs show 3.8x higher LTV than individual memberships.',
      impact: '$420K B2B opportunity within 800m' },
  ],
}

// ─── Main analysis generator ──────────────────────────────────────────────────
export function generateAnalysis(
  pincode: string,
  locality: string,
  businessType: BusinessType,
  audience: string
): AnalysisResult {
  const seed = `${pincode}-${businessType}`

  const primaryArea: AreaScore = {
    locality,
    pincode,
    overallScore:      rng(seed + 'ov', 72, 96),
    competition:       rng(seed + 'co', 28, 72),
    marketSaturation:  rng(seed + 'ms', 22, 68),
    growthPotential:   rng(seed + 'gp', 68, 95),
    footfallProxy:     rng(seed + 'fp', 55, 92),
    spendingIndex:     rng(seed + 'si', 88, 156),
    demographicFit:    rng(seed + 'df', 70, 96),
    opportunityScore:  rng(seed + 'op', 74, 97),
    demandLevel:       (['Very High', 'High', 'High', 'Moderate'] as DemandLevel[])[rng(seed + 'dl', 0, 3)],
    yoyGrowth:         `+${rng(seed + 'yy', 18, 42)}%`,
    population:        `${rng(seed + 'po', 28, 180)}K`,
    avgIncome:         `$${rng(seed + 'ai', 42, 120)}K`,
    peakHours:         ['7–9am, 6–9pm', '12–2pm, 7–10pm', '10am–8pm', '6–8am, 5–8pm'][rng(seed + 'ph', 0, 3)],
    topCompetitors:    rng(seed + 'tc', 2, 12),
    marketGap:         `${rng(seed + 'mg', 28, 74)}%`,
  }

  const nearbyNames = ['Tech District', 'Harbor Front', 'Financial Quarter', 'University Belt', 'Suburban East', 'Old Town']
  const nearbyAreas: AreaScore[] = nearbyNames.slice(0, 4).map((name, i) => ({
    ...primaryArea,
    locality: name,
    pincode: `${parseInt(pincode) + (i + 1) * 100}`,
    overallScore:     rng(seed + name + 'ov', 60, 94),
    opportunityScore: rng(seed + name + 'op', 58, 93),
    growthPotential:  rng(seed + name + 'gp', 55, 92),
    competition:      rng(seed + name + 'co', 25, 78),
    yoyGrowth:        `+${rng(seed + name + 'yy', 12, 38)}%`,
    demandLevel:      (['Very High', 'High', 'High', 'Moderate', 'Low'] as DemandLevel[])[rng(seed + name + 'dl', 0, 4)],
  }))

  // Heatmap: 8x8 grid of intensity values
  const heatmapData: HeatmapPoint[][] = Array.from({ length: 8 }, (_, row) =>
    Array.from({ length: 8 }, (_, col) => ({
      x: col, y: row,
      intensity: rng(seed + `h${row}${col}`, 15, 100),
      label: `Zone ${row * 8 + col + 1}`,
    }))
  )

  const insights = INSIGHT_TEMPLATES[businessType] || INSIGHT_TEMPLATES.cafe

  const growthData = [
    { quarter: 'Q1 23', index: rng(seed + 'g1', 38, 55) },
    { quarter: 'Q2 23', index: rng(seed + 'g2', 50, 68) },
    { quarter: 'Q3 23', index: rng(seed + 'g3', 60, 78) },
    { quarter: 'Q4 23', index: rng(seed + 'g4', 68, 88) },
    { quarter: 'Q1 24', index: rng(seed + 'g5', 78, 96) },
    { quarter: 'Q2 24', index: rng(seed + 'g6', 85, 108) },
    { quarter: 'Q3 24', index: rng(seed + 'g7', 92, 118) },
    { quarter: 'Q4 24', index: rng(seed + 'g8', 100, 130) },
    { quarter: 'Q1 25', index: rng(seed + 'g9', 112, 145), projected: true },
    { quarter: 'Q2 25', index: rng(seed + 'ga', 125, 162), projected: true },
    { quarter: 'Q3 25', index: rng(seed + 'gb', 138, 178), projected: true },
    { quarter: 'Q4 25', index: rng(seed + 'gc', 150, 195), projected: true },
  ]

  const competitorNames = ['Urban Brew Co.', 'The Daily Grind', 'Metro Fitness', 'Zen Space', 'TechHub Central', 'Bloom Wellness', 'Corner Café', 'Peak Performance']
  const competitorMap = Array.from({ length: primaryArea.topCompetitors }, (_, i) => ({
    name: competitorNames[i % competitorNames.length],
    distance: `${rng(seed + `c${i}d`, 80, 900)}m`,
    rating: parseFloat((rng(seed + `c${i}r`, 32, 48) / 10).toFixed(1)),
    threat: (['High', 'Medium', 'Low'] as const)[rng(seed + `c${i}t`, 0, 2)],
  }))

  return {
    query: { pincode, locality, businessType, audience },
    primaryArea,
    nearbyAreas,
    heatmapData,
    insights,
    growthData,
    competitorMap,
    reportMeta: {
      generatedAt: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      confidence: rng(seed + 'conf', 84, 96),
      dataPoints: rng(seed + 'dp', 1200, 4800),
    },
  }
}

export { BIZ_CONFIG }
