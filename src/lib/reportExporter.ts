import type { AnalysisResult, BusinessType } from './intelligence'

const TYPE_COLORS: Record<BusinessType, string> = {
  cafe: '#f59e0b', restaurant: '#ef4444', retail: '#3b82f6',
  fitness: '#10b981', coworking: '#7c3aed', salon: '#ec4899',
  pharmacy: '#06b6d4', tech: '#6366f1', education: '#8b5cf6', wellness: '#00d4aa',
}

const TYPE_GRADIENTS: Record<BusinessType, string> = {
  cafe:       'linear-gradient(145deg,#1a0e00,#2d1a00,#1a0e00)',
  restaurant: 'linear-gradient(145deg,#1a0000,#2d0a0a,#1a0000)',
  retail:     'linear-gradient(145deg,#00081a,#001030,#00081a)',
  fitness:    'linear-gradient(145deg,#001a0e,#002d1a,#001a0e)',
  coworking:  'linear-gradient(145deg,#0f0820,#1a1040,#0f0820)',
  salon:      'linear-gradient(145deg,#1a0010,#2d0020,#1a0010)',
  pharmacy:   'linear-gradient(145deg,#001a1a,#002d2d,#001a1a)',
  tech:       'linear-gradient(145deg,#08001a,#10002d,#08001a)',
  education:  'linear-gradient(145deg,#0a0020,#14003a,#0a0020)',
  wellness:   'linear-gradient(145deg,#001a14,#002d22,#001a14)',
}

export function exportReportAsPDF(result: AnalysisResult, reportType: 'investor' | 'market' | 'expansion') {
  const win = window.open('', '_blank', 'width=1200,height=900')
  if (!win) { alert('Please allow popups to export the report.'); return }
  win.document.write(buildHTML(result, reportType))
  win.document.close()
  win.onload = () => setTimeout(() => { win.focus(); win.print() }, 900)
}

function buildHTML(result: AnalysisResult, reportType: string): string {
  const { primaryArea, nearbyAreas, insights, growthData, competitorMap, reportMeta, query } = result
  const color = TYPE_COLORS[query.businessType] || '#00d4aa'
  const gradient = TYPE_GRADIENTS[query.businessType] || 'linear-gradient(145deg,#0f0820,#1a1040)'

  const reportTitles = {
    investor:  { title: 'Investor Intelligence Brief',   subtitle: 'Strategic Market Opportunity Analysis',    badge: 'INVESTOR GRADE' },
    market:    { title: 'Market Analysis Report',        subtitle: 'Competitive Intelligence & Demand Mapping', badge: 'MARKET INTELLIGENCE' },
    expansion: { title: 'Expansion Strategy Report',     subtitle: 'Growth Roadmap & Territory Analysis',       badge: 'STRATEGIC BRIEF' },
  }
  const { title, subtitle, badge } = reportTitles[reportType as keyof typeof reportTitles] || reportTitles.investor

  const scoreBar = (pct: number) =>
    `<div style="flex:1;background:#e5e7eb;border-radius:4px;height:7px;overflow:hidden;">
      <div style="width:${pct}%;height:100%;background:${color};border-radius:4px;"></div>
    </div>`

  const demandColor = (d: string) =>
    d === 'Very High' ? { bg: '#fef3c7', text: '#92400e' } :
    d === 'High'      ? { bg: '#dbeafe', text: '#1e40af' } :
    d === 'Moderate'  ? { bg: '#f3f4f6', text: '#374151' } :
                        { bg: '#fee2e2', text: '#991b1b' }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${title} — ${query.locality}</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
*{margin:0;padding:0;box-sizing:border-box;}
body{font-family:'Inter',sans-serif;background:#fff;color:#0d0d1a;-webkit-print-color-adjust:exact;print-color-adjust:exact;}

.cover{background:${gradient};color:#fff;padding:72px 64px;min-height:100vh;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;page-break-after:always;}
.deco{position:absolute;border-radius:50%;pointer-events:none;}
.badge{display:inline-block;background:${color};color:#000;font-size:9px;font-weight:900;letter-spacing:3px;padding:5px 16px;border-radius:100px;margin-bottom:48px;}
.cover-title{font-size:54px;font-weight:900;line-height:1.05;letter-spacing:-2px;margin-bottom:16px;}
.cover-sub{font-size:19px;font-weight:300;opacity:.5;margin-bottom:36px;}
.rule{display:flex;align-items:center;gap:10px;margin-bottom:32px;}
.cover-meta{font-size:11px;opacity:.28;letter-spacing:2px;font-weight:500;}
.stats{display:flex;gap:14px;flex-wrap:wrap;}
.stat{background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.09);border-radius:14px;padding:20px 26px;}
.stat-n{font-size:38px;font-weight:900;color:${color};line-height:1;}
.stat-l{font-size:9px;opacity:.35;letter-spacing:2px;margin-top:7px;font-weight:700;}

.page{padding:56px 64px;page-break-after:always;background:#fff;}
.page:last-child{page-break-after:auto;}
.dark-page{padding:56px 64px;page-break-after:always;background:#08080f;color:#fff;}

.ey{font-size:9px;font-weight:800;letter-spacing:3.5px;color:${color};text-transform:uppercase;margin-bottom:9px;}
.st{font-size:28px;font-weight:900;letter-spacing:-1px;margin-bottom:5px;}
.ss{font-size:13px;color:#888;margin-bottom:32px;line-height:1.6;}
.st-l{font-size:28px;font-weight:900;letter-spacing:-1px;color:#fff;margin-bottom:5px;}
.ss-l{font-size:13px;color:rgba(255,255,255,0.38);margin-bottom:32px;line-height:1.6;}
.div{height:1px;background:#f0f0f0;margin:36px 0;}

.mg{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:36px;}
.mc{background:#f7f8ff;border-radius:12px;padding:20px 22px;border-left:4px solid ${color};}
.ml{font-size:10px;color:#999;font-weight:600;margin-bottom:7px;letter-spacing:.3px;}
.mv{font-size:26px;font-weight:900;color:#0d0d1a;line-height:1;}
.mch{font-size:11px;color:#10b981;font-weight:700;margin-top:5px;}

.sr{display:flex;align-items:center;gap:14px;margin-bottom:12px;}
.sl{font-size:13px;font-weight:500;color:#333;width:190px;flex-shrink:0;}
.sn{font-size:17px;font-weight:900;color:#0d0d1a;width:36px;text-align:right;}

.lt{width:100%;border-collapse:collapse;}
.lt th{text-align:left;font-size:9px;font-weight:800;letter-spacing:1.5px;color:#aaa;padding:11px 14px;border-bottom:2px solid #f0f0f0;}
.lt td{padding:13px 14px;border-bottom:1px solid #f5f5f5;font-size:13px;}

.rc{background:#f7f8ff;border-radius:12px;padding:20px 22px;margin-bottom:12px;border-left:4px solid ${color};}
.rp{display:inline-block;font-size:8px;font-weight:900;letter-spacing:2.5px;padding:3px 10px;border-radius:100px;margin-bottom:9px;}
.rh{background:#fef3c7;color:#92400e;}
.rm{background:#dbeafe;color:#1e40af;}
.rt{font-size:15px;font-weight:800;color:#0d0d1a;margin-bottom:5px;}
.ri{font-size:12px;font-weight:700;color:${color};}

.footer{background:${gradient};color:#fff;padding:60px;text-align:center;position:relative;overflow:hidden;}
.fl{font-size:24px;font-weight:900;letter-spacing:4px;margin-bottom:9px;position:relative;}
.ft{font-size:12px;opacity:.3;position:relative;}
.fd{font-size:10px;opacity:.2;margin-top:24px;position:relative;}

@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact;}.cover{min-height:100vh;}}
</style>
</head>
<body>

<!-- COVER -->
<div class="cover">
  <div class="deco" style="top:-100px;right:-100px;width:380px;height:380px;border:1px solid ${color}1a;"></div>
  <div class="deco" style="top:-50px;right:-50px;width:220px;height:220px;border:1px solid ${color}2a;"></div>
  <div class="deco" style="bottom:60px;left:-80px;width:260px;height:260px;border:1px solid rgba(255,255,255,0.04);"></div>
  <div style="position:relative;">
    <div class="badge">${badge}</div>
    <div class="cover-title">${title}</div>
    <div class="cover-sub">${subtitle}</div>
    <div class="rule">
      <div style="width:52px;height:3px;background:${color};border-radius:2px;"></div>
      <div style="width:14px;height:3px;background:${color}55;border-radius:2px;"></div>
      <div style="width:7px;height:3px;background:${color}22;border-radius:2px;"></div>
    </div>
    <div style="font-size:12px;color:rgba(255,255,255,0.4);margin-bottom:8px;font-weight:600;">
      ${query.locality} · ${query.pincode} · ${query.businessType.toUpperCase()}
    </div>
    <div class="cover-meta">BUSINESS HEATMAP AI &nbsp;·&nbsp; ${reportMeta.generatedAt} &nbsp;·&nbsp; CONFIDENTIAL</div>
  </div>
  <div class="stats" style="position:relative;">
    <div class="stat"><div class="stat-n">${primaryArea.opportunityScore}</div><div class="stat-l">OPPORTUNITY SCORE</div></div>
    <div class="stat"><div class="stat-n">${primaryArea.yoyGrowth}</div><div class="stat-l">YOY GROWTH</div></div>
    <div class="stat"><div class="stat-n">${primaryArea.marketGap}</div><div class="stat-l">MARKET GAP</div></div>
    <div class="stat"><div class="stat-n">${reportMeta.confidence}%</div><div class="stat-l">AI CONFIDENCE</div></div>
  </div>
</div>

<!-- KEY METRICS -->
<div class="page">
  <div class="ey">Performance Overview</div>
  <div class="st">Key Business Metrics</div>
  <div class="ss">${query.locality} · ${query.businessType} market intelligence · ${reportMeta.dataPoints.toLocaleString()} data points analyzed</div>
  <div class="mg">
    <div class="mc"><div class="ml">Opportunity Score</div><div class="mv">${primaryArea.opportunityScore}/100</div><div class="mch">▲ ${primaryArea.yoyGrowth} YoY</div></div>
    <div class="mc"><div class="ml">Growth Potential</div><div class="mv">${primaryArea.growthPotential}%</div><div class="mch">▲ Strong trajectory</div></div>
    <div class="mc"><div class="ml">Market Gap</div><div class="mv">${primaryArea.marketGap}</div><div class="mch">▲ Unmet demand</div></div>
    <div class="mc"><div class="ml">Footfall Index</div><div class="mv">${primaryArea.footfallProxy}</div><div class="mch">▲ Above baseline</div></div>
    <div class="mc"><div class="ml">Spending Index</div><div class="mv">${primaryArea.spendingIndex}</div><div class="mch">▲ vs 100 baseline</div></div>
    <div class="mc"><div class="ml">Demographic Fit</div><div class="mv">${primaryArea.demographicFit}%</div><div class="mch">▲ Strong alignment</div></div>
  </div>
  <div class="div"></div>
  <div class="ey">Opportunity Index</div>
  <div class="st">Composite Scoring</div>
  <div class="ss">AI-weighted across 6 strategic dimensions</div>
  ${[
    { label: 'Growth Potential',   value: primaryArea.growthPotential },
    { label: 'Demographic Fit',    value: primaryArea.demographicFit },
    { label: 'Footfall Proxy',     value: primaryArea.footfallProxy },
    { label: 'Spending Index',     value: Math.min(primaryArea.spendingIndex, 100) },
    { label: 'Opportunity Score',  value: primaryArea.opportunityScore },
    { label: 'Market Gap',         value: parseInt(primaryArea.marketGap) },
  ].map(s => `
  <div class="sr">
    <div class="sl">${s.label}</div>
    ${scoreBar(s.value)}
    <div class="sn">${s.value}</div>
  </div>`).join('')}
</div>

<!-- LOCALITY COMPARISON -->
<div class="page">
  <div class="ey">Geographic Intelligence</div>
  <div class="st">Locality Comparison</div>
  <div class="ss">Opportunity scoring across ${nearbyAreas.length + 1} zones — ranked by composite index</div>
  <table class="lt">
    <thead><tr>
      <th>LOCALITY</th><th>OPP. SCORE</th><th>GROWTH</th><th>COMPETITION</th><th>DEMAND</th>
    </tr></thead>
    <tbody>
      <tr style="background:#f7f8ff;">
        <td style="font-weight:800;color:${color};">${primaryArea.locality} ★</td>
        <td><div style="display:flex;align-items:center;gap:8px;"><span style="font-weight:900;font-size:16px;">${primaryArea.opportunityScore}</span>${scoreBar(primaryArea.opportunityScore)}</div></td>
        <td style="font-weight:800;color:#10b981;">${primaryArea.yoyGrowth}</td>
        <td style="font-weight:700;">${primaryArea.competition}/100</td>
        <td><span style="background:${demandColor(primaryArea.demandLevel).bg};color:${demandColor(primaryArea.demandLevel).text};padding:3px 10px;border-radius:100px;font-size:10px;font-weight:800;">${primaryArea.demandLevel}</span></td>
      </tr>
      ${nearbyAreas.map(a => `
      <tr>
        <td style="font-weight:600;">${a.locality}</td>
        <td><div style="display:flex;align-items:center;gap:8px;"><span style="font-weight:900;font-size:16px;">${a.opportunityScore}</span>${scoreBar(a.opportunityScore)}</div></td>
        <td style="font-weight:700;color:#10b981;">${a.yoyGrowth}</td>
        <td>${a.competition}/100</td>
        <td><span style="background:${demandColor(a.demandLevel).bg};color:${demandColor(a.demandLevel).text};padding:3px 10px;border-radius:100px;font-size:10px;font-weight:800;">${a.demandLevel}</span></td>
      </tr>`).join('')}
    </tbody>
  </table>
  <div class="div"></div>
  <div class="ey">Competitive Landscape</div>
  <div class="st">Competitor Analysis</div>
  <div class="ss">${competitorMap.length} competitors identified within service radius</div>
  <table class="lt">
    <thead><tr><th>COMPETITOR</th><th>DISTANCE</th><th>RATING</th><th>THREAT LEVEL</th></tr></thead>
    <tbody>
      ${competitorMap.map(c => `
      <tr>
        <td style="font-weight:600;">${c.name}</td>
        <td>${c.distance}</td>
        <td>⭐ ${c.rating}</td>
        <td><span style="background:${c.threat==='High'?'#fee2e2':c.threat==='Medium'?'#fef3c7':'#dcfce7'};color:${c.threat==='High'?'#991b1b':c.threat==='Medium'?'#92400e':'#166534'};padding:3px 10px;border-radius:100px;font-size:10px;font-weight:800;">${c.threat}</span></td>
      </tr>`).join('')}
    </tbody>
  </table>
</div>

<!-- AI RECOMMENDATIONS -->
<div class="page">
  <div class="ey">AI Strategic Intelligence</div>
  <div class="st">Strategic Recommendations</div>
  <div class="ss">AI-generated insights for ${query.businessType} in ${query.locality} — ranked by impact potential</div>
  ${insights.map(ins => `
  <div class="rc">
    <div class="rp ${ins.type === 'warning' ? 'rm' : 'rh'}">${ins.type.toUpperCase()}</div>
    <div class="rt">${ins.title}</div>
    <div style="font-size:12px;color:#555;line-height:1.65;margin:6px 0 10px;">${ins.body}</div>
    <div class="ri">→ ${ins.impact}</div>
  </div>`).join('')}
</div>

<!-- FOOTER -->
<div class="footer">
  <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,${color}0a,transparent 70%);pointer-events:none;"></div>
  <div class="fl">BUSINESS HEATMAP AI</div>
  <div class="ft">Geo Intelligence Platform · Powered by AI</div>
  <div class="fd">Generated ${reportMeta.generatedAt} · ${reportMeta.dataPoints.toLocaleString()} data points · Confidential &amp; Proprietary</div>
</div>

</body></html>`
}
