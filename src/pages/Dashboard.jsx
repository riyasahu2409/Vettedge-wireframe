import { useNavigate } from 'react-router-dom'
import {
  FileSearch, TrendingUp, Brain, ArrowUpRight, ArrowDownRight,
  Upload, Clock, CheckCircle, AlertTriangle, BarChart3, Activity,
  Users, CreditCard, FileText
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts'

const chartData = [
  { month: 'Jan', reports: 12, accuracy: 94 },
  { month: 'Feb', reports: 19, accuracy: 95 },
  { month: 'Mar', reports: 28, accuracy: 93 },
  { month: 'Apr', reports: 35, accuracy: 96 },
  { month: 'May', reports: 42, accuracy: 97 },
  { month: 'Jun', reports: 38, accuracy: 96 },
]

const recentReports = [
  { company: 'Reliance Industries Ltd', type: 'Financial DD', status: 'completed', confidence: 97, date: '2h ago', standard: 'Ind AS' },
  // { company: 'Tata Consultancy Services', type: 'Valuation', status: 'processing', confidence: null, date: '4h ago', standard: 'Ind AS' },
  { company: 'Infosys Limited', type: 'Financial DD', status: 'completed', confidence: 94, date: '1d ago', standard: 'IFRS' },
  // { company: 'Zomato Ltd', type: 'MemoAI', status: 'review', confidence: 89, date: '1d ago', standard: 'Ind AS' },
  { company: 'Bharti Airtel', type: 'Financial DD', status: 'completed', confidence: 98, date: '2d ago', standard: 'Ind AS' },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)',
        borderRadius: 8, padding: '10px 14px', fontSize: 12
      }}>
        <p style={{ fontWeight: 600, marginBottom: 4 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>{p.name}: {p.value}</p>
        ))}
      </div>
    )
  }
  return null
}

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="page-container fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2>Welcome back, Vivek 👋</h2>
          <p>Here's what's happening with your financial analysis pipeline.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary btn-sm"><Clock size={14} /> Last 30 days</button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="stats-grid" style={{ marginBottom: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16 }}>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(99,102,241,0.12)' }}>
            <FileSearch size={20} style={{ color: 'var(--accent-indigo)' }} />
          </div>
          <div className="stat-value">24</div>
          <div className="stat-label">DD Reports</div>
          <div className="stat-change positive"><ArrowUpRight size={12} /> +4 this week</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.12)' }}>
            <Clock size={20} style={{ color: 'var(--accent-amber)' }} />
          </div>
          <div className="stat-value">5</div>
          <div className="stat-label">Under Review</div>
          <div className="stat-change negative"><ArrowDownRight size={12} /> Requires attention</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(239,68,68,0.12)' }}>
            <AlertTriangle size={20} style={{ color: '#ef4444' }} />
          </div>
          <div className="stat-value">3</div>
          <div className="stat-label">High Risk</div>
          <div className="stat-change negative">Flags detected</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(6,182,212,0.12)' }}>
            <Activity size={20} style={{ color: 'var(--accent-cyan)' }} />
          </div>
          <div className="stat-value">3.2 min</div>
          <div className="stat-label">Avg Processing Time</div>
          <div className="stat-change positive"><ArrowDownRight size={12} /> -0.4 min</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.12)' }}>
            <CheckCircle size={20} style={{ color: 'var(--accent-emerald)' }} />
          </div>
          <div className="stat-value">94%</div>
          <div className="stat-label">Accuracy</div>
          <div className="stat-change positive"><ArrowUpRight size={12} /> +1.2%</div>
        </div>
      </div>

      {/* Agent Cards */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: 'var(--text-secondary)' }}>AI Agents</h3>
        <div className="grid-3">
          <div className="agent-card" onClick={() => navigate('/financial-dd')}
            style={{ borderTop: '3px solid var(--accent-indigo)' }}>
            <div className="agent-icon" style={{ background: 'rgba(99,102,241,0.12)' }}>
              <FileSearch size={24} style={{ color: 'var(--accent-indigo)' }} />
            </div>
            <h3>Financial DD Agent</h3>
            <p>Upload financial statements → complete DD report with 40+ ratios, red flags, and peer benchmarks.</p>
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <span className="badge badge-indigo">Ind AS</span>
              <span className="badge badge-emerald">Live</span>
            </div>
          </div>
          {/*
          <div className="agent-card" onClick={() => navigate('/valuation')}
            style={{ borderTop: '3px solid var(--accent-emerald)' }}>
            <div className="agent-icon" style={{ background: 'rgba(16,185,129,0.12)' }}>
              <TrendingUp size={24} style={{ color: 'var(--accent-emerald)' }} />
            </div>
            <h3>Valuation Agent</h3>
            <p>DCF, comparable company, comparable transactions, and asset-based valuation with 3-scenario modelling.</p>
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <span className="badge badge-amber">Month 1.5</span>
            </div>
          </div>
          <div className="agent-card" onClick={() => navigate('/memo-ai')}
            style={{ borderTop: '3px solid var(--accent-violet)' }}>
            <div className="agent-icon" style={{ background: 'rgba(139,92,246,0.12)' }}>
              <Brain size={24} style={{ color: 'var(--accent-violet)' }} />
            </div>
            <h3>MemoAI</h3>
            <p>Reads pitch decks & CIMs, produces structured investment memos with configurable scoring + voice-to-memo.</p>
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <span className="badge badge-amber">Month 2</span>
            </div>
          </div>
          */}
        </div>
      </div>

      {/* Charts + Recent Activity */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Reports Over Time</div>
              <div className="card-subtitle">Monthly report generation volume</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="gradientReports" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#5a5c6f' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#5a5c6f' }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="reports" stroke="#6366f1" fill="url(#gradientReports)" strokeWidth={2} name="Reports" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Extraction Accuracy</div>
              <div className="card-subtitle">Monthly average confidence scores</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#5a5c6f' }} />
              <YAxis domain={[88, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#5a5c6f' }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="accuracy" fill="#10b981" radius={[4, 4, 0, 0]} name="Accuracy %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginTop: 24 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Uploads & Processing Status</div>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/reports')}>View all →</button>
          </div>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Type</th>
                  <th>Standard</th>
                  <th>Confidence</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {recentReports.map((r, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{r.company}</td>
                    <td><span className="badge badge-indigo">{r.type}</span></td>
                    <td><span className="badge badge-cyan">{r.standard}</span></td>
                    <td>
                      {r.confidence ? (
                        <span className={`badge ${r.confidence >= 95 ? 'badge-emerald' : r.confidence >= 90 ? 'badge-amber' : 'badge-rose'}`}>
                          {r.confidence}%
                        </span>
                      ) : '—'}
                    </td>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {r.status === 'completed' && <CheckCircle size={14} style={{ color: 'var(--accent-emerald)' }} />}
                        {r.status === 'processing' && <Clock size={14} style={{ color: 'var(--accent-amber)' }} className="animate-pulse" />}
                        {r.status === 'review' && <AlertTriangle size={14} style={{ color: 'var(--accent-amber)' }} />}
                        <span style={{ textTransform: 'capitalize' }}>{r.status}</span>
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{r.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Subscription Usage */}
          <div className="card">
            <div className="card-header">
              <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CreditCard size={18} style={{ color: 'var(--accent-indigo)' }} />
                Subscription Usage
              </div>
            </div>
            <div style={{ padding: '8px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: 'var(--text-secondary)' }}>Total Documents Processed</span>
                <span style={{ fontWeight: 600 }}>142 / 500</span>
              </div>
              <div className="progress-bar" style={{ marginBottom: 16 }}>
                <div className="progress-fill" style={{ width: '28.4%' }} />
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13 }}>
                <span style={{ color: 'var(--text-secondary)' }}>Storage Used</span>
                <span style={{ fontWeight: 600 }}>4.2 GB / 10 GB</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: '42%', background: 'var(--accent-cyan)' }} />
              </div>
            </div>
          </div>

          {/* Team Activity */}
          <div className="card" style={{ flex: 1 }}>
            <div className="card-header">
              <div className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Users size={18} style={{ color: 'var(--accent-emerald)' }} />
                Team Activity
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 12 }}>
              {[
                { user: 'Vivek Sharma', action: 'generated a DD report for', target: 'Reliance Ind.', time: '2h ago' },
                { user: 'Priya Patel', action: 'reviewed red flags for', target: 'Zomato Ltd', time: '4h ago' },
                { user: 'Rahul Kumar', action: 'uploaded 5 documents for', target: 'Bharti Airtel', time: '1d ago' },
                { user: 'System AI', action: 'completed extraction for', target: 'Infosys', time: '1d ago' },
              ].map((activity, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%', background: 'var(--bg-tertiary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600,
                    color: 'var(--text-secondary)', flexShrink: 0
                  }}>
                    {activity.user === 'System AI' ? <Brain size={14} /> : activity.user.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.4 }}>
                      <span style={{ fontWeight: 600 }}>{activity.user}</span> {activity.action} <span style={{ fontWeight: 500, color: 'var(--accent-indigo-light)' }}>{activity.target}</span>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                      {activity.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
