import { useState } from 'react'
import { Upload, Mic, FileText, Star, CheckCircle, Brain, MessageSquare } from 'lucide-react'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'

const scoringCriteria = [
  { criterion: 'Market Size', weight: 15, score: 8, fullMark: 10 },
  { criterion: 'Team Quality', weight: 20, score: 7, fullMark: 10 },
  { criterion: 'Business Model', weight: 15, score: 9, fullMark: 10 },
  { criterion: 'Traction / PMF', weight: 20, score: 6, fullMark: 10 },
  { criterion: 'Competitive Moat', weight: 10, score: 5, fullMark: 10 },
  { criterion: 'Financial Health', weight: 10, score: 7, fullMark: 10 },
  { criterion: 'Fund Thesis Fit', weight: 10, score: 8, fullMark: 10 },
]

const memoSections = [
  { title: 'Company Overview', content: 'FinStack AI — B2B SaaS, Seed Stage, Bangalore. Founded 2024. Building AI-powered accounting automation for Indian SMEs. 3 co-founders, 8-person team.' },
  { title: 'Business Model', content: 'Monthly SaaS subscription (₹2,999–14,999/mo). Land with bookkeeping automation, expand to GST filing and compliance. Negative churn potential through module expansion.' },
  { title: 'Market Opportunity', content: 'TAM: ₹45,000 Cr (Indian SME accounting software). SAM: ₹8,500 Cr (AI-native segment). SOM: ₹850 Cr (initial target: manufacturing SMEs in Tier 1-2 cities).' },
  { title: 'Team Assessment', content: 'CEO: 2x founder (prev exit ₹12 Cr), IIT-B + IIMA. CTO: Ex-Freshworks, 8 yrs. CPO: Ex-Zoho Books PM, domain expert. Gap: No dedicated sales leader yet.' },
  { title: 'Traction & Metrics', content: '68 paying customers, ₹4.2L MRR, 18% MoM growth, NRR: 132%, CAC Payback: 8 months. 4 enterprise pilots (>₹10K/mo) in pipeline.' },
  { title: 'Investment Thesis', content: 'Strong founder-market fit with domain expertise. Timing is right — GST digitisation is driving SME software adoption. AI-native approach gives 10x efficiency vs incumbents like Tally.' },
  { title: 'Key Risks', content: 'Tally\'s dominance (70% market share). SME willingness to pay for premium tools. Execution risk on enterprise expansion. Regulatory changes in GST compliance requirements.' },
]

export default function MemoAI() {
  const [activeTab, setActiveTab] = useState('upload')
  const [isRecording, setIsRecording] = useState(false)

  const weightedScore = scoringCriteria.reduce((acc, c) => acc + (c.score * c.weight / 100), 0)

  return (
    <div className="page-container fade-in">
      <div className="page-header">
        <h2>MemoAI — Investment Memo Generator</h2>
        <p>Upload pitch decks, CIMs, or record voice notes → structured investment memo with scoring</p>
      </div>

      <div className="tabs" style={{ marginBottom: 24, width: 'fit-content' }}>
        {['upload', 'memo', 'scoring'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)} style={{ textTransform: 'capitalize' }}>
            {t}
          </button>
        ))}
      </div>

      {/* Upload Tab */}
      {activeTab === 'upload' && (
        <div className="grid-2">
          <div>
            <div className="upload-zone" style={{ marginBottom: 16 }}>
              <Upload size={40} className="upload-icon" />
              <h3>Upload Pitch Deck or CIM</h3>
              <p>PDF, PPTX — Any length supported</p>
              <div style={{ marginTop: 16, display: 'flex', gap: 8, justifyContent: 'center' }}>
                <span className="badge badge-indigo">Pitch Deck</span>
                <span className="badge badge-cyan">CIM</span>
                <span className="badge badge-amber">Meeting Notes</span>
              </div>
            </div>

            {/* Voice-to-Memo */}
            <div className="card">
              <div className="card-header">
                <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Mic size={16} /> Voice-to-Memo
                </div>
                <span className="badge badge-indigo">Up to 30 min</span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>
                Record a voice note after a founder meeting. AI transcribes and structures into an IC memo.
              </p>
              <button
                className={`btn ${isRecording ? 'btn-primary' : 'btn-secondary'}`}
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => setIsRecording(!isRecording)}
              >
                <Mic size={16} />
                {isRecording ? '🔴 Stop Recording' : 'Start Recording'}
              </button>
              {isRecording && (
                <div style={{ marginTop: 16, textAlign: 'center' }}>
                  <div className="animate-pulse" style={{ fontSize: 24, fontWeight: 700, color: 'var(--accent-rose)' }}>
                    ● Recording...
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
                    Whisper API → Claude/Gemini → IC Memo Template
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="card">
              <div className="card-title" style={{ marginBottom: 16 }}>Recent Analyses</div>
              {[
                { name: 'FinStack AI - Seed Deck', type: 'Pitch Deck', date: '2h ago', score: 7.2 },
                { name: 'GreenCharge CIM Q1 2026', type: 'CIM', date: '1d ago', score: 6.8 },
                { name: 'MedTech Solutions Series A', type: 'Pitch Deck', date: '3d ago', score: 8.1 },
                { name: 'Post-meeting: AgriBot founder', type: 'Voice Note', date: '5d ago', score: 5.4 },
              ].map((r, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
                  borderBottom: i < 3 ? '1px solid var(--border-primary)' : 'none', cursor: 'pointer'
                }} onClick={() => setActiveTab('memo')}>
                  {r.type === 'Voice Note' ? <Mic size={16} style={{ color: 'var(--accent-violet)' }} /> :
                   r.type === 'CIM' ? <FileText size={16} style={{ color: 'var(--accent-cyan)' }} /> :
                   <Brain size={16} style={{ color: 'var(--accent-indigo)' }} />}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{r.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{r.type} • {r.date}</div>
                  </div>
                  <div style={{
                    fontSize: 14, fontWeight: 700,
                    color: r.score >= 7 ? 'var(--accent-emerald)' : r.score >= 5 ? 'var(--accent-amber)' : 'var(--accent-rose)'
                  }}>{r.score}/10</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Memo Tab */}
      {activeTab === 'memo' && (
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 20, fontWeight: 700 }}>Investment Memo — FinStack AI</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Seed Stage • B2B SaaS • AI Accounting • Bangalore
                </div>
              </div>
              <div style={{
                width: 56, height: 56, borderRadius: '50%', display: 'flex',
                alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
                background: 'rgba(16,185,129,0.1)', border: '2px solid var(--accent-emerald)'
              }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--accent-emerald)' }}>
                  {weightedScore.toFixed(1)}
                </div>
                <div style={{ fontSize: 8, color: 'var(--text-muted)' }}>/10</div>
              </div>
            </div>
          </div>

          {memoSections.map((s, i) => (
            <div key={i} className="card" style={{ marginBottom: 8, padding: 20 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 6, background: 'var(--bg-tertiary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', flexShrink: 0
                }}>{i + 1}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{s.title}</div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{s.content}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="card" style={{ marginTop: 16, borderColor: 'rgba(16,185,129,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <MessageSquare size={16} style={{ color: 'var(--accent-emerald)' }} />
              <span style={{ fontWeight: 600, fontSize: 14 }}>AI Recommendation</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              <strong style={{ color: 'var(--accent-emerald)' }}>PROCEED TO DD</strong> — Strong founder-market fit,
              growing traction (18% MoM), and a massive addressable market. Key concerns are competitive response from Tally
              and sales team gap. Recommend deep-dive financial DD and customer reference calls before term sheet.
            </p>
          </div>
        </div>
      )}

      {/* Scoring Tab */}
      {activeTab === 'scoring' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <div className="card-title">Investment Thesis Scoring</div>
              <span className="badge badge-indigo">Configurable</span>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <RadarChart data={scoringCriteria}>
                <PolarGrid stroke="var(--border-primary)" />
                <PolarAngleAxis dataKey="criterion" tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
                <PolarRadiusAxis domain={[0, 10]} tick={{ fontSize: 9, fill: 'var(--text-muted)' }} />
                <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <div className="card-title" style={{ marginBottom: 20 }}>Criteria Breakdown</div>
            {scoringCriteria.map((c, i) => (
              <div key={i} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 500 }}>{c.criterion}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Weight: {c.weight}%</span>
                    <span style={{
                      fontSize: 14, fontWeight: 700,
                      color: c.score >= 7 ? 'var(--accent-emerald)' : c.score >= 5 ? 'var(--accent-amber)' : 'var(--accent-rose)'
                    }}>{c.score}/10</span>
                  </div>
                </div>
                <div style={{ height: 6, background: 'var(--bg-tertiary)', borderRadius: 3 }}>
                  <div style={{
                    height: '100%', borderRadius: 3, width: `${c.score * 10}%`, transition: 'width 0.5s ease',
                    background: c.score >= 7 ? 'var(--accent-emerald)' : c.score >= 5 ? 'var(--accent-amber)' : 'var(--accent-rose)'
                  }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop: 24, padding: 16, background: 'var(--bg-tertiary)', borderRadius: 10, textAlign: 'center' }}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Weighted Score</div>
              <div style={{ fontSize: 36, fontWeight: 800, color: 'var(--accent-emerald)' }}>{weightedScore.toFixed(1)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
