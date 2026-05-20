import { useState } from 'react'
import { FileText, Download, Eye, Filter, CheckCircle, Clock, AlertTriangle, Search } from 'lucide-react'

const reports = [
  { id: 1, company: 'Reliance Industries Ltd', type: 'Financial DD', status: 'completed', confidence: 97, date: '2026-05-16', pages: 22, standard: 'Ind AS' },
  { id: 2, company: 'Tata Consultancy Services', type: 'Valuation', status: 'completed', confidence: 95, date: '2026-05-15', pages: 18, standard: 'Ind AS' },
  { id: 3, company: 'FinStack AI', type: 'MemoAI', status: 'completed', confidence: 93, date: '2026-05-14', pages: 8, standard: 'Ind AS' },
  { id: 4, company: 'Infosys Limited', type: 'Financial DD', status: 'review', confidence: 89, date: '2026-05-14', pages: 20, standard: 'IFRS' },
  { id: 5, company: 'Zomato Ltd', type: 'Financial DD', status: 'completed', confidence: 96, date: '2026-05-13', pages: 19, standard: 'Ind AS' },
  { id: 6, company: 'Bharti Airtel', type: 'Valuation', status: 'processing', confidence: null, date: '2026-05-13', pages: null, standard: 'Ind AS' },
  { id: 7, company: 'GreenCharge Energy', type: 'MemoAI', status: 'completed', confidence: 91, date: '2026-05-12', pages: 7, standard: 'Ind AS' },
  { id: 8, company: 'HDFC Bank', type: 'Financial DD', status: 'completed', confidence: 98, date: '2026-05-11', pages: 24, standard: 'Ind AS' },
]

export default function Reports() {
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? reports : reports.filter(r => r.type === filter)

  return (
    <div className="page-container fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div><h2>Reports</h2><p>All generated analysis reports</p></div>
        <div className="search-bar" style={{ width: 280 }}>
          <Search size={14} style={{ color: 'var(--text-muted)' }} />
          <input placeholder="Search reports..." />
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {['all', 'Financial DD', 'Valuation', 'MemoAI'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setFilter(f)} style={{ textTransform: 'capitalize' }}>
            {f === 'all' ? 'All Reports' : f}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-container">
          <table>
            <thead>
              <tr><th>Company</th><th>Type</th><th>Standard</th><th>Confidence</th><th>Pages</th><th>Status</th><th>Date</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{r.company}</td>
                  <td><span className="badge badge-indigo">{r.type}</span></td>
                  <td><span className="badge badge-cyan">{r.standard}</span></td>
                  <td>{r.confidence ? <span className={`badge ${r.confidence >= 95 ? 'badge-emerald' : r.confidence >= 90 ? 'badge-amber' : 'badge-rose'}`}>{r.confidence}%</span> : '—'}</td>
                  <td>{r.pages || '—'}</td>
                  <td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {r.status === 'completed' && <CheckCircle size={14} style={{ color: 'var(--accent-emerald)' }} />}
                      {r.status === 'processing' && <Clock size={14} style={{ color: 'var(--accent-amber)' }} className="animate-pulse" />}
                      {r.status === 'review' && <AlertTriangle size={14} style={{ color: 'var(--accent-amber)' }} />}
                      <span style={{ textTransform: 'capitalize', fontSize: 12 }}>{r.status}</span>
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{r.date}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn-icon" style={{ width: 28, height: 28 }}><Eye size={12} /></button>
                      <button className="btn-icon" style={{ width: 28, height: 28 }}><Download size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
