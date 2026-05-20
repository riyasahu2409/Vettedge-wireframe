import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { TrendingUp, Calculator, Building2, GitCompare, Layers, Settings2 } from 'lucide-react'

const dcfScenarios = [
  { scenario: 'Bear', value: 142, color: '#f43f5e' },
  { scenario: 'Base', value: 218, color: '#6366f1' },
  { scenario: 'Bull', value: 312, color: '#10b981' },
]

const sensitivityData = {
  rows: ['12%', '14%', '16%', '18%', '20%'],
  cols: ['8%', '12%', '16%', '20%', '24%'],
  values: [
    [285, 312, 345, 384, 430],
    [248, 270, 296, 327, 362],
    [218, 236, 257, 282, 310],
    [194, 209, 226, 246, 270],
    [174, 186, 201, 218, 237],
  ]
}

const comparables = [
  { company: 'Infosys Ltd', evEbitda: '22.4x', evRev: '5.8x', pe: '28.2x', pb: '8.1x' },
  { company: 'Wipro Ltd', evEbitda: '16.8x', evRev: '3.2x', pe: '21.5x', pb: '3.4x' },
  { company: 'HCL Tech', evEbitda: '18.2x', evRev: '4.1x', pe: '24.8x', pb: '5.7x' },
  { company: 'Tech Mahindra', evEbitda: '14.5x', evRev: '2.8x', pe: '19.3x', pb: '3.8x' },
  { company: 'Median', evEbitda: '17.5x', evRev: '3.65x', pe: '23.2x', pb: '4.75x' },
]

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)',
        borderRadius: 8, padding: '10px 14px', fontSize: 12
      }}>
        <p style={{ fontWeight: 600 }}>{payload[0].payload.scenario} Case</p>
        <p style={{ color: payload[0].color }}>₹{payload[0].value} Cr</p>
      </div>
    )
  }
  return null
}

export default function Valuation() {
  const [activeMethod, setActiveMethod] = useState('dcf')
  const [assumptions, setAssumptions] = useState({
    revenueGrowth: 16, ebitdaMargin: 28, wacc: 16, terminalGrowth: 4, projectionYears: 5
  })

  const updateAssumption = (key, val) => setAssumptions(p => ({ ...p, [key]: Number(val) }))

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h2>Valuation Agent</h2>
        <p>DCF, comparable company, comparable transactions & asset-based valuation with 3-scenario modelling</p>
      </div>

      {/* Method Selector */}
      <div className="tabs" style={{ marginBottom: 24, width: 'fit-content' }}>
        {[
          { id: 'dcf', label: 'DCF', icon: Calculator },
          { id: 'comparable', label: 'Comparable Co.', icon: Building2 },
          { id: 'transactions', label: 'Transactions', icon: GitCompare },
          { id: 'asset', label: 'Asset-Based', icon: Layers },
        ].map(m => (
          <button key={m.id} className={`tab ${activeMethod === m.id ? 'active' : ''}`}
            onClick={() => setActiveMethod(m.id)}
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <m.icon size={14} /> {m.label}
          </button>
        ))}
      </div>

      {/* DCF Tab */}
      {activeMethod === 'dcf' && (
        <div className="grid-2">
          <div>
            {/* Assumptions Panel */}
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-header">
                <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Settings2 size={16} /> Assumptions
                </div>
                <span className="badge badge-indigo">AI Recommended</span>
              </div>
              {[
                { key: 'revenueGrowth', label: 'Revenue Growth Rate', min: 0, max: 40, suffix: '%', source: '3Y historical CAGR: 18%' },
                { key: 'ebitdaMargin', label: 'EBITDA Margin', min: 5, max: 50, suffix: '%', source: 'Sector median: 25%' },
                { key: 'wacc', label: 'Discount Rate (WACC)', min: 8, max: 25, suffix: '%', source: 'CAPM calculated: 16.2%' },
                { key: 'terminalGrowth', label: 'Terminal Growth Rate', min: 1, max: 8, suffix: '%', source: 'India GDP growth: 6.5%' },
                { key: 'projectionYears', label: 'Projection Period', min: 3, max: 10, suffix: ' years', source: 'Default: 5 years' },
              ].map(s => (
                <div className="slider-group" key={s.key}>
                  <label>
                    {s.label}
                    <span>{assumptions[s.key]}{s.suffix}</span>
                  </label>
                  <input type="range" min={s.min} max={s.max} value={assumptions[s.key]}
                    onChange={e => updateAssumption(s.key, e.target.value)} />
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>📊 {s.source}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            {/* 3-Scenario Chart */}
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-header">
                <div className="card-title">3-Scenario Valuation</div>
                <span className="badge badge-emerald">DCF Method</span>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={dcfScenarios} layout="vertical">
                  <XAxis type="number" axisLine={false} tickLine={false}
                    tick={{ fontSize: 11, fill: '#5a5c6f' }} tickFormatter={v => `₹${v}Cr`} />
                  <YAxis type="category" dataKey="scenario" axisLine={false} tickLine={false}
                    tick={{ fontSize: 12, fill: '#8b8d9e', fontWeight: 600 }} width={60} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={32}>
                    {dcfScenarios.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div style={{
                marginTop: 16, padding: '16px 20px', background: 'rgba(99,102,241,0.06)',
                borderRadius: 10, border: '1px solid rgba(99,102,241,0.12)', textAlign: 'center'
              }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Base Case Enterprise Value</div>
                <div style={{ fontSize: 32, fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  ₹218 Crore
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>Range: ₹142Cr – ₹312Cr</div>
              </div>
            </div>

            {/* Sensitivity Table */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">Sensitivity Matrix</div>
                <div className="card-subtitle">WACC vs Revenue Growth</div>
              </div>
              <div className="table-container" style={{ fontSize: 12 }}>
                <table>
                  <thead>
                    <tr>
                      <th style={{ fontSize: 10 }}>WACC ↓ / Growth →</th>
                      {sensitivityData.cols.map((c, i) => <th key={i}>{c}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {sensitivityData.rows.map((r, ri) => (
                      <tr key={ri}>
                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{r}</td>
                        {sensitivityData.values[ri].map((v, ci) => (
                          <td key={ci} style={{
                            fontFamily: "'JetBrains Mono', monospace", textAlign: 'center',
                            background: v === 218 ? 'rgba(99,102,241,0.1)' : 'transparent',
                            fontWeight: v === 218 ? 700 : 400,
                            color: v === 218 ? 'var(--accent-indigo-light)' : 'var(--text-secondary)'
                          }}>₹{v}Cr</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Comparable Companies Tab */}
      {activeMethod === 'comparable' && (
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div className="card-header">
              <div className="card-title">Comparable Company Analysis — IT Services Sector</div>
              <span className="badge badge-cyan">BSE/NSE Data</span>
            </div>
            <div className="table-container">
              <table>
                <thead><tr><th>Company</th><th>EV/EBITDA</th><th>EV/Revenue</th><th>P/E</th><th>P/B</th></tr></thead>
                <tbody>
                  {comparables.map((c, i) => (
                    <tr key={i} style={{ fontWeight: c.company === 'Median' ? 700 : 400 }}>
                      <td style={{ color: 'var(--text-primary)', fontWeight: c.company === 'Median' ? 700 : 500 }}>{c.company}</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace" }}>{c.evEbitda}</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace" }}>{c.evRev}</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace" }}>{c.pe}</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace" }}>{c.pb}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="grid-2">
            {[
              { multiple: 'EV/EBITDA', value: '₹196 Cr', detail: 'Using median 17.5x × EBITDA ₹11.2Cr' },
              { multiple: 'EV/Revenue', value: '₹165 Cr', detail: 'Using median 3.65x × Revenue ₹45.2Cr' },
            ].map((m, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>Implied Value ({m.multiple})</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: 'var(--accent-indigo-light)' }}>{m.value}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 8 }}>{m.detail}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Transactions Tab */}
      {activeMethod === 'transactions' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">Comparable Transaction Analysis</div>
            <button className="btn btn-secondary btn-sm">+ Add Custom Transaction</button>
          </div>
          <div className="table-container">
            <table>
              <thead><tr><th>Target</th><th>Acquirer</th><th>Date</th><th>Deal Value</th><th>EV/EBITDA</th><th>EV/Revenue</th></tr></thead>
              <tbody>
                {[
                  { target: 'Mphasis Ltd', acquirer: 'Blackstone', date: '2021', value: '₹22,500 Cr', evEbitda: '19.2x', evRev: '4.5x' },
                  { target: 'Hexaware Tech', acquirer: 'Carlyle Group', date: '2020', value: '₹6,250 Cr', evEbitda: '15.8x', evRev: '3.2x' },
                  { target: 'NIIT Tech', acquirer: 'Baring PE Asia', date: '2019', value: '₹4,890 Cr', evEbitda: '16.4x', evRev: '3.8x' },
                ].map((t, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{t.target}</td>
                    <td>{t.acquirer}</td><td>{t.date}</td>
                    <td style={{ fontFamily: "'JetBrains Mono', monospace" }}>{t.value}</td>
                    <td style={{ fontFamily: "'JetBrains Mono', monospace" }}>{t.evEbitda}</td>
                    <td style={{ fontFamily: "'JetBrains Mono', monospace" }}>{t.evRev}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Asset-Based Tab */}
      {activeMethod === 'asset' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title">Asset-Based Valuation</div>
            <span className="badge badge-amber">Required for FEMA / Gift Tax</span>
          </div>
          <div className="table-container">
            <table>
              <thead><tr><th>Item</th><th>Book Value</th><th>Fair Value Adj.</th><th>Fair Value</th></tr></thead>
              <tbody>
                {[
                  { item: 'Property, Plant & Equipment', book: '₹42.5 Cr', adj: '+₹18.2 Cr', fair: '₹60.7 Cr' },
                  { item: 'Investments', book: '₹15.8 Cr', adj: '+₹3.4 Cr', fair: '₹19.2 Cr' },
                  { item: 'Trade Receivables', book: '₹28.3 Cr', adj: '-₹2.1 Cr', fair: '₹26.2 Cr' },
                  { item: 'Cash & Equivalents', book: '₹8.6 Cr', adj: '—', fair: '₹8.6 Cr' },
                  { item: 'Total Assets', book: '₹120.4 Cr', adj: '', fair: '₹142.8 Cr' },
                  { item: 'Total Liabilities', book: '₹52.1 Cr', adj: '', fair: '₹54.3 Cr' },
                ].map((r, i) => (
                  <tr key={i} style={{ fontWeight: r.item.includes('Total') ? 700 : 400 }}>
                    <td style={{ color: 'var(--text-primary)' }}>{r.item}</td>
                    <td style={{ fontFamily: "'JetBrains Mono', monospace" }}>{r.book}</td>
                    <td style={{ fontFamily: "'JetBrains Mono', monospace", color: r.adj.startsWith('+') ? 'var(--accent-emerald)' : r.adj.startsWith('-') ? 'var(--accent-rose)' : 'var(--text-muted)' }}>{r.adj}</td>
                    <td style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>{r.fair}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: 20, textAlign: 'center', padding: 24, background: 'rgba(99,102,241,0.05)', borderRadius: 12 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Net Asset Value (Fair Value)</div>
            <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--accent-indigo-light)', marginTop: 8 }}>₹88.5 Crore</div>
          </div>
        </div>
      )}
    </div>
  )
}
