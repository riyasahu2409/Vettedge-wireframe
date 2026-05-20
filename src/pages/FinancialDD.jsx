import { useState } from 'react'
import {
  Upload, FileText, CheckCircle, AlertTriangle, XCircle, ChevronRight,
  Eye, Download, RefreshCw, Shield, TrendingUp, TrendingDown, Minus, Filter,
  Lock, ArrowRight, Key, Edit2, MessageSquare, Check, X, HelpCircle
} from 'lucide-react'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'

const ratioCategories = [
  { name: 'Liquidity', score: 78 },
  { name: 'Profitability', score: 85 },
  { name: 'Leverage', score: 62 },
  { name: 'Efficiency', score: 91 },
  { name: 'Cash Flow Quality', score: 73 },
  { name: 'Revenue Quality', score: 88 },
  { name: 'Valuation', score: 65 },
]

const allRatios = {
  'Liquidity': [
    { name: 'Current Ratio', formula: 'Current Assets / Current Liabilities', value: '1.82', benchmark: '1.50', trend: 'up' },
    { name: 'Quick Ratio (Acid Test)', formula: '(Current Assets - Inventory) / Current Liabilities', value: '1.24', benchmark: '1.00', trend: 'up' },
    { name: 'Cash Ratio', formula: 'Cash & Equivalents / Current Liabilities', value: '0.45', benchmark: '0.30', trend: 'up' },
    { name: 'Working Capital', formula: 'Current Assets - Current Liabilities', value: '₹14.2 Cr', benchmark: '—', trend: 'up' },
    { name: 'Operating Cash Flow Ratio', formula: 'Operating Cash Flow / Current Liabilities', value: '0.85', benchmark: '1.00', trend: 'down' },
  ],
  'Profitability': [
    { name: 'Gross Profit Margin', formula: '(Revenue - COGS) / Revenue × 100', value: '42.3%', benchmark: '38.0%', trend: 'up' },
    { name: 'EBITDA Margin', formula: 'EBITDA / Revenue × 100', value: '28.7%', benchmark: '25.0%', trend: 'stable' },
    { name: 'Net Profit Margin', formula: 'Net Income / Revenue × 100', value: '15.2%', benchmark: '12.0%', trend: 'down' },
    { name: 'Return on Equity (ROE)', formula: 'Net Income / Average Shareholders Equity', value: '18.4%', benchmark: '15.0%', trend: 'up' },
    { name: 'Return on Assets (ROA)', formula: 'Net Income / Average Total Assets', value: '8.5%', benchmark: '6.5%', trend: 'stable' },
    { name: 'Return on Capital Employed (ROCE)', formula: 'EBIT / Capital Employed', value: '22.1%', benchmark: '18.0%', trend: 'up' },
    { name: 'Return on Invested Capital (ROIC)', formula: 'NOPAT / Invested Capital', value: '19.5%', benchmark: '16.0%', trend: 'up' },
  ],
  'Leverage': [
    { name: 'Debt-to-Equity', formula: 'Total Debt / Shareholders Equity', value: '0.85', benchmark: '1.00', trend: 'down' },
    { name: 'Debt-to-Assets', formula: 'Total Debt / Total Assets', value: '0.42', benchmark: '0.50', trend: 'down' },
    { name: 'Interest Coverage (ICR)', formula: 'EBIT / Interest Expense', value: '4.2x', benchmark: '3.0x', trend: 'stable' },
    { name: 'Debt Service Coverage (DSCR)', formula: '(Net Income + Depreciation) / Total Debt Service', value: '1.8x', benchmark: '1.5x', trend: 'up' },
    { name: 'Net Debt / EBITDA', formula: '(Total Debt - Cash) / EBITDA', value: '2.1x', benchmark: '3.0x', trend: 'up' },
    { name: 'Equity Multiplier', formula: 'Total Assets / Shareholders Equity', value: '2.4x', benchmark: '2.5x', trend: 'down' },
  ],
  'Efficiency': [
    { name: 'Inventory Turnover', formula: 'COGS / Average Inventory', value: '6.8x', benchmark: '5.5x', trend: 'up' },
    { name: 'Receivables Turnover', formula: 'Revenue / Average Receivables', value: '8.1x', benchmark: '7.5x', trend: 'up' },
    { name: 'Payables Turnover', formula: 'COGS / Average Payables', value: '9.5x', benchmark: '8.0x', trend: 'up' },
    { name: 'Asset Turnover', formula: 'Revenue / Average Total Assets', value: '1.2x', benchmark: '1.0x', trend: 'stable' },
    { name: 'Fixed Asset Turnover', formula: 'Revenue / Average Fixed Assets', value: '3.4x', benchmark: '3.0x', trend: 'up' },
    { name: 'Cash Conversion Cycle', formula: 'DSO + DIO - DPO (in days)', value: '62 days', benchmark: '75 days', trend: 'down' },
    { name: 'Days Sales Outstanding (DSO)', formula: '(Avg Receivables / Revenue) × 365', value: '45 days', benchmark: '60 days', trend: 'down' },
    { name: 'Days Inventory Outstanding (DIO)', formula: '(Avg Inventory / COGS) × 365', value: '54 days', benchmark: '65 days', trend: 'down' },
    { name: 'Days Payable Outstanding (DPO)', formula: '(Avg Payables / COGS) × 365', value: '37 days', benchmark: '50 days', trend: 'down' },
  ],
  'Valuation & Quality': [
    { name: 'EV/EBITDA', formula: 'Enterprise Value / EBITDA', value: '14.2x', benchmark: '12.5x', trend: 'up' },
    { name: 'P/E Ratio', formula: 'Price / Earnings per Share', value: '22.4x', benchmark: '18.0x', trend: 'up' },
    { name: 'P/B Ratio', formula: 'Price / Book Value', value: '4.1x', benchmark: '3.5x', trend: 'up' },
    { name: 'EV/Revenue', formula: 'Enterprise Value / Revenue', value: '3.8x', benchmark: '3.2x', trend: 'stable' },
    { name: 'Operating CF / Net Income', formula: 'Operating Cash Flow / Net Income', value: '1.15', benchmark: '> 1.0', trend: 'up' },
    { name: 'Free Cash Flow Yield', formula: 'Free Cash Flow / Market Cap', value: '4.8%', benchmark: '5.0%', trend: 'down' },
    { name: 'CapEx / Revenue', formula: 'Capital Expenditures / Revenue', value: '8.2%', benchmark: '7.5%', trend: 'up' },
    { name: 'Revenue Concentration', formula: 'Top 5 Customers % of Revenue', value: '42%', benchmark: '< 30%', trend: 'down' },
    { name: 'Recurring Revenue %', formula: 'Recurring Revenue / Total Revenue', value: '68%', benchmark: '> 60%', trend: 'up' },
  ],
  'Risk Indicators': [
    { name: 'Altman Z-Score', formula: 'Bankruptcy Prediction', value: '3.45', benchmark: '> 2.99 (Safe)', trend: 'up' },
    { name: 'Beneish M-Score', formula: 'Earnings Manipulation', value: '-2.42', benchmark: '< -1.78 (Safe)', trend: 'stable' },
    { name: 'Negative Working Capital Trend', formula: 'Consecutive Years', value: '0 yrs', benchmark: '0 yrs', trend: 'stable' },
    { name: 'Related Party Transactions %', formula: 'RPT / Total Revenue', value: '16.4%', benchmark: '< 20%', trend: 'down' },
  ]
}

const redFlags = [
  // Deterministic Rules
  { flag: 'Revenue-Cash Flow Divergence', severity: 'HIGH', detail: 'Revenue growing but operating CF declining for 2+ years.', evidence: 'P&L pg.3, CF Statement pg.7', type: 'deterministic' },
  { flag: 'Related Party Transactions > 20%', severity: 'HIGH', detail: 'Related party disclosure / Total Revenue > 0.20. Largest transaction with promoter entity.', evidence: 'Notes pg.14-15', type: 'deterministic' },
  { flag: 'Qualified Auditor Opinion', severity: 'CRITICAL', detail: 'Keyword detection in auditor report section. Auditor has flagged inventory valuation methods.', evidence: 'Auditor Report pg.2', type: 'deterministic' },
  { flag: 'Inventory buildup without revenue growth', severity: 'MEDIUM', detail: 'Inventory growth > Revenue growth by 20%+ for 2+ years.', evidence: 'BS pg.2, P&L pg.3', type: 'deterministic' },
  { flag: 'Receivables growing faster than revenue', severity: 'MEDIUM', detail: 'DSO increasing YoY for 2+ consecutive years.', evidence: 'BS pg.2, P&L pg.3', type: 'deterministic' },
  { flag: 'Debt service coverage below 1.2x', severity: 'HIGH', detail: 'DSCR < 1.2. Company may struggle to meet debt obligations.', evidence: 'BS pg.2, CF pg.4', type: 'deterministic' },
  { flag: 'Negative Retained Earnings', severity: 'MEDIUM', detail: 'Retained Earnings < 0 indicating accumulated losses.', evidence: 'BS pg.2', type: 'deterministic' },
  { flag: 'Cash balance declining while profits grow', severity: 'HIGH', detail: 'Net Income positive but Cash & Equivalents declining YoY.', evidence: 'P&L pg.3, CF pg.4', type: 'deterministic' },
  { flag: 'Unusual jump in other income', severity: 'MEDIUM', detail: 'Other Income growth > 50% YoY without explanation.', evidence: 'P&L pg.3', type: 'deterministic' },
  { flag: 'Negative working capital (deteriorating)', severity: 'HIGH', detail: 'Current Ratio < 1 AND declining for 2+ years.', evidence: 'BS pg.2', type: 'deterministic' },

  // AI-Augmented
  { flag: 'Aggressive Revenue Recognition', severity: 'HIGH', detail: 'AI detected unusual revenue recognition policy changes (ASC 606 / Ind AS 115) in Notes to Accounts.', evidence: 'Notes pg.18', type: 'ai-augmented' },
  { flag: 'Potential Earnings Management', severity: 'MEDIUM', detail: 'AI flagged timing of expense recognition shifting towards end of Q4.', evidence: 'Notes pg.22', type: 'ai-augmented' },
  { flag: 'Off-Balance Sheet Exposure', severity: 'HIGH', detail: 'LLM flagged significant unrecorded contingent liabilities in the form of corporate guarantees.', evidence: 'Notes pg.34', type: 'ai-augmented' },
  { flag: 'Going Concern Risk Language', severity: 'CRITICAL', detail: 'Subtle references to material uncertainty regarding continuing operations detected in directors report.', evidence: 'Directors Report pg.8', type: 'ai-augmented' },
  { flag: 'Related Party Complexity', severity: 'HIGH', detail: 'Complex web of transactions between 4 different promoter-owned entities with unclear economic rationale.', evidence: 'Notes pg.42', type: 'ai-augmented' },
]

const extractedPages = [
  { page: 1, type: 'Balance Sheet', confidence: 99, status: 'green' },
  { page: 2, type: 'Balance Sheet (cont.)', confidence: 97, status: 'green' },
  { page: 3, type: 'Profit & Loss', confidence: 95, status: 'yellow' },
  { page: 4, type: 'Cash Flow Statement', confidence: 98, status: 'green' },
  { page: 5, type: 'Notes to Accounts', confidence: 92, status: 'yellow' },
  { page: 6, type: 'Notes to Accounts', confidence: 88, status: 'red' },
]

export default function FinancialDD() {
  const [activeTab, setActiveTab] = useState('upload')
  const [uploadState, setUploadState] = useState('idle') // idle, password-prompt, uploading, extracting, complete
  const [activeRatioCategory, setActiveRatioCategory] = useState('Liquidity')
  const [password, setPassword] = useState('')
  const [showDocPreview, setShowDocPreview] = useState(false)
  
  const [progress, setProgress] = useState(0)
  const [processingLogs, setProcessingLogs] = useState([])
  const [hasError, setHasError] = useState(false)

  const handleSimulateUploadClick = () => {
    // Randomly decide to prompt for password to demonstrate feature
    if (Math.random() > 0.5) {
      setUploadState('password-prompt')
    } else {
      startProcessing()
    }
  }

  const startProcessing = () => {
    setUploadState('extracting')
    setProgress(0)
    setProcessingLogs([])
    setHasError(false)

    const logs = [
      { page: 1, type: 'Balance Sheet', confidence: 99, status: 'green' },
      { page: 2, type: 'Balance Sheet (cont.)', confidence: 97, status: 'green' },
      { page: 3, type: 'Profit & Loss', confidence: 95, status: 'yellow' },
      { page: 4, type: 'Cash Flow Statement', confidence: 98, status: 'green' },
      { page: 5, type: 'Notes to Accounts', confidence: 92, status: 'yellow' },
      { page: 6, type: 'Notes to Accounts', confidence: 88, status: 'red', error: 'Low scan clarity. OCR fallback.' },
    ]

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 15;
      if (currentProgress > 100) currentProgress = 100;
      setProgress(currentProgress);
      
      const logIndex = Math.floor((currentProgress / 100) * logs.length);
      if (logIndex > 0) {
        const currentLogs = logs.slice(0, logIndex);
        setProcessingLogs(currentLogs);
        if (currentLogs.some(l => l.error)) setHasError(true);
      }

      if (currentProgress === 100) {
        clearInterval(interval);
      }
    }, 400);
  }

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h2>Financial DD Agent</h2>
        <p>Upload financial statements → complete DD report with red flags, 40+ ratios, trend analysis, peer benchmarks</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div className="tabs" style={{ width: 'fit-content' }}>
          {['upload', 'extraction', '40+ ratios', 'red-flags', 'report'].map(t => (
            <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`}
              onClick={() => setActiveTab(t)} style={{ textTransform: 'capitalize' }}>
              {t.replace('-', ' ')}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button 
            className="btn btn-secondary" 
            onClick={() => {
              const tabs = ['upload', 'extraction', '40+ ratios', 'red-flags', 'report'];
              const currentIndex = tabs.indexOf(activeTab);
              if (currentIndex > 0) setActiveTab(tabs[currentIndex - 1]);
            }}
            disabled={activeTab === 'upload'}
            style={{ opacity: activeTab === 'upload' ? 0.5 : 1, cursor: activeTab === 'upload' ? 'not-allowed' : 'pointer' }}
          >
            ← Previous Step
          </button>
          <button 
            className="btn btn-primary" 
            onClick={() => {
              const tabs = ['upload', 'extraction', '40+ ratios', 'red-flags', 'report'];
              const currentIndex = tabs.indexOf(activeTab);
              if (currentIndex < tabs.length - 1) setActiveTab(tabs[currentIndex + 1]);
            }}
            disabled={activeTab === 'report'}
            style={{ opacity: activeTab === 'report' ? 0.5 : 1, cursor: activeTab === 'report' ? 'not-allowed' : 'pointer' }}
          >
            Next Step →
          </button>
        </div>
      </div>

      {/* Upload Tab */}
      {activeTab === 'upload' && (
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          {uploadState === 'idle' && (
            <>
              <div className="upload-zone" onClick={handleSimulateUploadClick}>
                <Upload size={48} className="upload-icon" />
                <h3>Upload Financial Statements</h3>
                <p>Digital PDF (.pdf) • Scanned PDF • Excel (.xlsx, .csv) • Tally Export (XML, CSV)</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 16 }}>
                  <span className="badge badge-indigo"><Lock size={12} style={{ marginRight: 4 }} /> Password-Protected PDF Support</span>
                </div>
                <p style={{ marginTop: 12, fontSize: 11, color: 'var(--text-muted)' }}>
                  Auto-detects Accounting Standard: Ind AS (India) • IFRS (160+ Countries) • US GAAP (USA)
                </p>
              </div>
              <div className="grid-3" style={{ marginTop: 20 }}>
                {[
                  { label: 'Digital PDF', desc: 'Direct text extraction via pdfplumber', cost: 'FREE (₹0)' },
                  { label: 'Scanned PDF', desc: 'Gemini Flash Vision API', cost: '~₹0.01–0.02/page' },
                  { label: 'Excel / Tally', desc: 'Direct data read / XML parser', cost: 'FREE (₹0)' },
                ].map((f, i) => (
                  <div key={i} className="card" style={{ textAlign: 'center', padding: 16 }}>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{f.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{f.desc}</div>
                    <div className="badge badge-emerald" style={{ marginTop: 8 }}>{f.cost}</div>
                  </div>
                ))}
              </div>
            </>
          )}

          {uploadState === 'password-prompt' && (
            <div className="card" style={{ textAlign: 'center', padding: 48, maxWidth: 500, margin: '0 auto' }}>
              <Lock size={48} style={{ color: 'var(--accent-amber)', margin: '0 auto 16px' }} />
              <h3>Password Protected File</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 24 }}>
                The uploaded PDF is encrypted. Please enter the password to decrypt and process. (Password is stored in memory only).
              </p>
              <div style={{ position: 'relative', marginBottom: 16 }}>
                <Key size={16} style={{ position: 'absolute', left: 14, top: 12, color: 'var(--text-muted)' }} />
                <input
                  type="password"
                  placeholder="Enter document password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: '100%', padding: '10px 14px 10px 40px', background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-primary)', borderRadius: 8, color: 'var(--text-primary)', outline: 'none'
                  }}
                />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setUploadState('idle')}>Cancel</button>
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={startProcessing}>
                  Decrypt & Process
                </button>
              </div>
            </div>
          )}

          {uploadState === 'extracting' && (
            <div className="card" style={{ padding: 32 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <RefreshCw size={24} style={{ color: 'var(--accent-indigo)', animation: progress < 100 ? 'spin 1s linear infinite' : 'none' }} />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>
                      {progress < 100 ? 'Extracting Financial Data...' : 'Extraction Complete'}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                      Smart Router → Gemini Flash Vision → Validation Engine
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--accent-indigo)' }}>
                  {progress}%
                </div>
              </div>

              <div className="progress-bar" style={{ marginBottom: 24, height: 8 }}>
                <div className="progress-fill" style={{ width: `${progress}%`, transition: 'width 0.3s ease' }} />
              </div>

              {hasError && (
                <div style={{ padding: '12px 16px', background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.2)', borderRadius: 8, marginBottom: 20, display: 'flex', gap: 12, alignItems: 'center', animation: 'fadeIn 0.3s ease' }}>
                  <AlertTriangle size={18} style={{ color: 'var(--accent-rose)' }} />
                  <div style={{ fontSize: 13, color: 'var(--accent-rose)' }}>
                    <strong>Error Alert:</strong> Low confidence detected on Page 6. Manual review of Notes to Accounts required.
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minHeight: 200 }}>
                {processingLogs.map((p, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
                    background: 'var(--bg-tertiary)', borderRadius: 8, animation: `fadeIn 0.3s ease both`
                  }}>
                    {p.status === 'green' && <CheckCircle size={16} style={{ color: 'var(--accent-emerald)' }} />}
                    {p.status === 'yellow' && <AlertTriangle size={16} style={{ color: 'var(--accent-amber)' }} />}
                    {p.status === 'red' && <XCircle size={16} style={{ color: 'var(--accent-rose)' }} />}
                    <span style={{ fontSize: 12, color: 'var(--text-muted)', width: 60 }}>Page {p.page}</span>
                    <span style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>{p.type}</span>
                    {p.error && (
                      <span style={{ fontSize: 11, color: 'var(--accent-rose)', marginRight: 16 }}>{p.error}</span>
                    )}
                    <span className={`badge ${p.status === 'green' ? 'badge-emerald' : p.status === 'yellow' ? 'badge-amber' : 'badge-rose'}`}>
                      {p.confidence}% Confidence
                    </span>
                  </div>
                ))}
              </div>

              {progress >= 100 && (
                <div style={{ marginTop: 24, display: 'flex', gap: 12, animation: 'fadeIn 0.5s ease' }}>
                  <button className="btn btn-primary" onClick={() => { setUploadState('complete'); setActiveTab('extraction') }}>
                    <CheckCircle size={14} /> Accept Extraction
                  </button>
                  <button className="btn btn-secondary" onClick={() => { setUploadState('complete'); setActiveTab('extraction') }}>
                    <Eye size={14} /> Review Flagged Pages
                  </button>
                </div>
              )}
              <style>{`@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
            </div>
          )}
        </div>
      )}

      {/* Extraction Review Tab */}
      {activeTab === 'extraction' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <div className="card-title">Source Document — Page 3</div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-ghost btn-sm">← Prev</button>
                <button className="btn btn-ghost btn-sm">Next →</button>
              </div>
            </div>
            <div style={{
              background: 'var(--bg-tertiary)', borderRadius: 8, padding: 24,
              minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid var(--border-primary)'
            }}>
              <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <FileText size={48} style={{ marginBottom: 12, opacity: 0.3 }} />
                <p style={{ fontSize: 13 }}>Original document preview</p>
                <p style={{ fontSize: 11, marginTop: 4 }}>Click any extracted number to highlight source bounding box</p>
              </div>
            </div>
          </div>
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-header" style={{ marginBottom: 12 }}>
                <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  Term Mapping Dictionary
                  <span className="badge badge-indigo">Active</span>
                </div>
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 12 }}>
                Normalising 500+ Indian CA format variations into internal Ind AS / GAAP standard categories.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { raw: 'Sundry Debtors', std: 'Trade Receivables' },
                  { raw: 'Provision for Taxation', std: 'Current Tax Liability' },
                  { raw: 'Accumulated Losses', std: 'Retained Earnings (Deficit)' },
                  { raw: 'Goodwill on Consolidation', std: 'Goodwill' }
                ].map((m, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--bg-tertiary)', borderRadius: 6, fontSize: 12 }}>
                    <span style={{ color: 'var(--text-muted)' }}>{m.raw}</span>
                    <ArrowRight size={14} style={{ color: 'var(--accent-indigo)', opacity: 0.5 }} />
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{m.std}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <div className="card-title">Extracted Data</div>
                <span className="badge badge-amber">3 items need review</span>
              </div>
              <div className="table-container">
                <table>
                  <thead><tr><th>Standardised Line Item</th><th>FY 2025</th><th>FY 2024</th><th>Conf.</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
                  <tbody>
                    {[
                      { item: 'Trade Receivables', fy25: '₹ 4,52,38,000', fy24: '₹ 3,83,22,000', conf: 99 },
                      { item: 'Retained Earnings', fy25: '₹ 12,45,000', fy24: '₹ 8,32,000', conf: 96 },
                      { item: 'Trade Payables', fy25: '₹ 2,61,12,000', fy24: '₹ 2,18,45,000', conf: 98 },
                      { item: 'Current Tax Liability', fy25: '₹ 48,23,000', fy24: '₹ 42,11,000', conf: 91 },
                      { item: 'Goodwill', fy25: '₹ 18,67,000', fy24: '₹ 15,23,000', conf: 87 },
                    ].map((r, i) => (
                      <tr key={i} style={{ cursor: 'pointer' }}>
                        <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{r.item}</td>
                        <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>{r.fy25}</td>
                        <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13 }}>{r.fy24}</td>
                        <td>
                          <span className={`badge ${r.conf >= 95 ? 'badge-emerald' : r.conf >= 90 ? 'badge-amber' : 'badge-rose'}`}>
                            {r.conf}%
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', gap: 8 }}>
                            <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px', fontSize: 11 }}><Edit2 size={12} style={{ marginRight: 4 }} /> Edit</button>
                            <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px', fontSize: 11, color: 'var(--accent-emerald)' }}><Check size={14} style={{ marginRight: 4 }} /> Approve</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: 16, padding: '12px 16px', background: 'rgba(245,158,11,0.06)', borderRadius: 8, border: '1px solid rgba(245,158,11,0.15)' }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-amber)', marginBottom: 4 }}>
                  ⚠ Validation Check
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
                  Balance Sheet Identity: Assets = Liabilities + Equity ✓ (tolerance ±0.01%)<br />
                  P&L Subtotal Consistency ✓<br />
                  Cash Flow Reconciliation ✓
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ratios Tab */}
      {activeTab === '40+ ratios' && (
        <div className={showDocPreview ? "grid-2" : ""}>
          {showDocPreview && (
            <div className="card" style={{ alignSelf: 'start', position: 'sticky', top: 20, marginBottom: 24 }}>
              <div className="card-header">
                <div className="card-title">Source Document</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost btn-sm">← Prev</button>
                  <button className="btn btn-ghost btn-sm">Next →</button>
                </div>
              </div>
              <div style={{
                background: 'var(--bg-tertiary)', borderRadius: 8, padding: 24,
                minHeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--border-primary)'
              }}>
                <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  <FileText size={48} style={{ marginBottom: 12, opacity: 0.3 }} />
                  <p style={{ fontSize: 13 }}>Original document preview</p>
                </div>
              </div>
            </div>
          )}
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowDocPreview(!showDocPreview)}>
                <Eye size={14} /> {showDocPreview ? 'Hide Doc Preview' : 'Preview Doc'}
              </button>
            </div>
            <div className="card" style={{ marginBottom: 24 }}>
            <div className="card-header">
              <div className="card-title">Financial Health Radar</div>
              <span className="badge badge-indigo">40+ Ratios Calculated Deterministically</span>
            </div>
            <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
              <ResponsiveContainer width="40%" height={250}>
                <RadarChart data={ratioCategories}>
                  <PolarGrid stroke="var(--border-primary)" />
                  <PolarAngleAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
                  <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
              <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {ratioCategories.map((c, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ width: 120, fontSize: 12, color: 'var(--text-secondary)' }}>{c.name}</span>
                    <div style={{ flex: 1, height: 6, background: 'var(--bg-tertiary)', borderRadius: 3 }}>
                      <div style={{
                        height: '100%', borderRadius: 3, width: `${c.score}%`,
                        background: c.score >= 80 ? 'var(--accent-emerald)' : c.score >= 60 ? 'var(--accent-amber)' : 'var(--accent-rose)'
                      }} />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", width: 30 }}>{c.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div className="tabs">
                {Object.keys(allRatios).map(cat => (
                  <button key={cat} className={`tab ${activeRatioCategory === cat ? 'active' : ''}`}
                    onClick={() => setActiveRatioCategory(cat)}>
                    {cat}
                  </button>
                ))}
              </div>
              <button className="btn btn-secondary btn-sm"><Download size={14} /> Export All 40+ Ratios</button>
            </div>
            <div className="table-container">
              <table>
                <thead><tr><th>Ratio</th><th>Formula</th><th>Value</th><th>Benchmark</th><th>Trend</th><th style={{ textAlign: 'right' }}>Actions</th></tr></thead>
                <tbody>
                  {allRatios[activeRatioCategory].map((r, i) => (
                    <tr key={i}>
                      <td>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{r.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--accent-indigo)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 4, cursor: 'pointer' }}>
                          <HelpCircle size={10} /> Explain Ratio
                        </div>
                      </td>
                      <td style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.formula}</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, color: 'var(--accent-indigo-light)' }}>{r.value}</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", color: 'var(--text-muted)' }}>{r.benchmark}</td>
                      <td>
                        {r.trend === 'up' && <TrendingUp size={16} style={{ color: 'var(--accent-emerald)' }} />}
                        {r.trend === 'down' && <TrendingDown size={16} style={{ color: 'var(--accent-rose)' }} />}
                        {r.trend === 'stable' && <Minus size={16} style={{ color: 'var(--text-muted)' }} />}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button className="btn btn-secondary btn-sm" style={{ padding: '4px 8px', fontSize: 11 }}>
                          <Eye size={12} style={{ marginRight: 4 }} /> Trace Source
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          </div>
        </div>
      )}

      {/* Red Flags Tab */}
      {activeTab === 'red-flags' && (
        <div className={showDocPreview ? "grid-2" : ""}>
          {showDocPreview && (
            <div className="card" style={{ alignSelf: 'start', position: 'sticky', top: 20, marginBottom: 24 }}>
              <div className="card-header">
                <div className="card-title">Source Document</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-ghost btn-sm">← Prev</button>
                  <button className="btn btn-ghost btn-sm">Next →</button>
                </div>
              </div>
              <div style={{
                background: 'var(--bg-tertiary)', borderRadius: 8, padding: 24,
                minHeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--border-primary)'
              }}>
                <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                  <FileText size={48} style={{ marginBottom: 12, opacity: 0.3 }} />
                  <p style={{ fontSize: 13 }}>Original document preview</p>
                </div>
              </div>
            </div>
          )}
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => setShowDocPreview(!showDocPreview)}>
                <Eye size={14} /> {showDocPreview ? 'Hide Doc Preview' : 'Preview Doc'}
              </button>
            </div>
            <div className="grid-3" style={{ marginBottom: 24 }}>
            {[
              { label: 'Critical', count: 2, color: 'var(--accent-rose)' },
              { label: 'High', count: 7, color: '#ef4444' },
              { label: 'Medium', count: 6, color: 'var(--accent-amber)' },
            ].map((s, i) => (
              <div key={i} className="card" style={{ textAlign: 'center', padding: 20 }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: s.color }}>{s.count}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{s.label} Severity</div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
            <span className="badge badge-indigo"><Filter size={12} style={{ marginRight: 4 }} /> All Flags (15)</span>
            <span className="badge" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>Deterministic Rules (10)</span>
            <span className="badge" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>AI-Augmented LLM (5)</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {redFlags.map((rf, i) => (
              <div key={i} className="card" style={{ padding: 20, borderColor: rf.type === 'ai-augmented' ? 'rgba(99,102,241,0.3)' : 'var(--border-primary)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                  <AlertTriangle size={24} style={{
                    color: rf.severity === 'CRITICAL' ? 'var(--accent-rose)' : rf.severity === 'HIGH' ? '#ef4444' : 'var(--accent-amber)',
                    marginTop: 2, flexShrink: 0
                  }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <span style={{ fontWeight: 600, fontSize: 15 }}>{rf.flag}</span>
                      <span className={`badge ${rf.severity === 'CRITICAL' ? 'badge-rose' : rf.severity === 'HIGH' ? 'badge-rose' : 'badge-amber'}`}>{rf.severity}</span>
                      {rf.type === 'ai-augmented' && <span className="badge badge-indigo" style={{ display: 'flex', gap: 4, alignItems: 'center' }}><Shield size={10} /> AI-Augmented</span>}
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{rf.detail}</p>
                    
                    <div style={{ marginTop: 12, background: 'var(--bg-secondary)', padding: '10px 12px', borderRadius: 6, border: '1px dashed var(--border-primary)' }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 4 }}>Reviewer Note:</div>
                      <input type="text" placeholder="Add your analysis or override note here..." style={{ width: '100%', background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: 13, outline: 'none' }} />
                    </div>

                    <div style={{ marginTop: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
                      <button className="btn btn-ghost btn-sm" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--accent-emerald)', padding: '4px 10px', fontSize: 12 }}>
                        <Check size={14} style={{ marginRight: 4 }} /> Accept Flag
                      </button>
                      <button className="btn btn-ghost btn-sm" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--accent-rose)', padding: '4px 10px', fontSize: 12 }}>
                        <X size={14} style={{ marginRight: 4 }} /> Reject Flag
                      </button>
                      <div style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FileText size={12} /> Evidence: <span style={{ color: 'var(--accent-indigo-light)', cursor: 'pointer', textDecoration: 'underline' }}>{rf.evidence}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          </div>
        </div>
      )}

      {/* Report Preview Tab */}
      {activeTab === 'report' && (
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>Financial Due Diligence Report</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Company Name • Ind AS • FY 2024-25 • Structured 15-20 page report
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-secondary btn-sm"><Eye size={14} /> Preview</button>
                <button className="btn btn-primary btn-sm"><Download size={14} /> Download PDF</button>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { num: 1, title: 'Executive Summary', desc: 'Key findings, overall assessment, critical red flags, recommendation', pages: '1–2', status: 'ready' },
              { num: 2, title: 'Company Overview', desc: 'Entity details, industry, MCA/registrar data, ownership structure', pages: '3', status: 'ready' },
              { num: 3, title: 'Revenue Analysis', desc: 'Revenue breakdown, growth trends, quality assessment, concentration risk', pages: '4–6', status: 'ready' },
              { num: 4, title: 'Profitability Analysis', desc: 'Margin trends (gross, EBITDA, net), cost structure analysis, operating leverage', pages: '7–8', status: 'ready' },
              { num: 5, title: 'Balance Sheet Analysis', desc: 'Asset quality, working capital trends, debt structure, off-balance sheet items', pages: '9–11', status: 'ready' },
              { num: 6, title: 'Cash Flow Analysis', desc: 'Operating/investing/financing CF trends, free cash flow, cash conversion quality', pages: '12–13', status: 'ready' },
              { num: 7, title: 'Ratio Dashboard', desc: 'All 40+ ratios computed, benchmarked vs sector averages, trend over 3-5 years', pages: '14–16', status: 'ready' },
              { num: 8, title: 'Red Flags & Risk Assessment', desc: 'All detected red flags with severity, evidence, and impact assessment', pages: '17–18', status: 'review' },
              { num: 9, title: 'Peer Benchmarking', desc: 'Company vs sector median/average across key ratios', pages: '19', status: 'ready' },
              { num: 10, title: 'Appendix', desc: 'Extracted financial statements (normalised), data sources, methodology notes', pages: '20–22', status: 'ready' },
            ].map((s, i) => (
              <div key={i} className="card" style={{ padding: 16, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'var(--bg-tertiary)', fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', flexShrink: 0
                }}>{s.num}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-primary)' }}>{s.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{s.desc}</div>
                  {s.status === 'review' && (
                    <div style={{ marginTop: 8, fontSize: 11, color: 'var(--accent-amber)', display: 'flex', alignItems: 'center', gap: 4 }}>
                      <AlertTriangle size={12} /> Awaiting manual review of Red Flags
                    </div>
                  )}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', width: 80 }}>Pages {s.pages}</div>
                
                <div style={{ display: 'flex', gap: 8, opacity: 0.8 }}>
                  <button className="btn btn-ghost btn-sm" title="Edit Section" style={{ padding: '6px' }}>
                    <Edit2 size={14} />
                  </button>
                  <button className="btn btn-ghost btn-sm" title="Add Note" style={{ padding: '6px' }}>
                    <MessageSquare size={14} />
                  </button>
                  <button className="btn btn-ghost btn-sm" title="Regenerate" style={{ padding: '6px' }}>
                    <RefreshCw size={14} />
                  </button>
                </div>
                
                {s.status === 'review' ? <span className="badge badge-amber">Review</span> : <span className="badge badge-emerald">Ready</span>}
              </div>
            ))}
          </div>
          <div style={{
            marginTop: 20, padding: '14px 20px', background: 'rgba(244,63,94,0.06)',
            borderRadius: 10, border: '1px solid rgba(244,63,94,0.15)', fontSize: 12, color: 'var(--text-secondary)'
          }}>
            ⚠ AI-Generated Draft — Requires Professional Review Before Use. Every claim in the report is linked to its source data.
          </div>
        </div>
      )}
    </div>
  )
}
