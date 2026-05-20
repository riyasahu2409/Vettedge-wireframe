import { FileText, Upload, File, Trash2, Eye, Search } from 'lucide-react'

const documents = [
  { name: 'Reliance_FY25_AnnualReport.pdf', type: 'Digital PDF', size: '4.2 MB', pages: 142, uploaded: '2026-05-16', status: 'processed' },
  { name: 'TCS_Financials_2025.xlsx', type: 'Excel', size: '1.8 MB', pages: null, uploaded: '2026-05-15', status: 'processed' },
  { name: 'FinStack_PitchDeck_Seed.pptx', type: 'PPTX', size: '12.4 MB', pages: 24, uploaded: '2026-05-14', status: 'processed' },
  { name: 'Infosys_Q4_Scanned.pdf', type: 'Scanned PDF', size: '8.1 MB', pages: 38, uploaded: '2026-05-14', status: 'processing' },
  { name: 'GreenCharge_CIM_2026.pdf', type: 'Digital PDF', size: '6.7 MB', pages: 86, uploaded: '2026-05-12', status: 'processed' },
  { name: 'Zomato_TallyExport.csv', type: 'Tally CSV', size: '0.3 MB', pages: null, uploaded: '2026-05-11', status: 'processed' },
]

export default function Documents() {
  return (
    <div className="page-container fade-in">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div><h2>Documents</h2><p>Uploaded financial statements, pitch decks, and CIMs</p></div>
        <button className="btn btn-primary btn-sm"><Upload size={14} /> Upload Document</button>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Documents', value: '48', icon: FileText, color: 'var(--accent-indigo)' },
          { label: 'Total Pages Processed', value: '1,284', icon: File, color: 'var(--accent-emerald)' },
          { label: 'Storage Used', value: '342 MB', icon: Upload, color: 'var(--accent-cyan)' },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-icon" style={{ background: `${s.color}18` }}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <div className="search-bar" style={{ width: 280 }}>
            <Search size={14} style={{ color: 'var(--text-muted)' }} />
            <input placeholder="Search documents..." />
          </div>
        </div>
        <div className="table-container">
          <table>
            <thead><tr><th>Filename</th><th>Type</th><th>Size</th><th>Pages</th><th>Uploaded</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {documents.map((d, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 500, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FileText size={14} style={{ color: 'var(--accent-indigo)', flexShrink: 0 }} /> {d.name}
                  </td>
                  <td><span className={`badge ${d.type.includes('Scanned') ? 'badge-amber' : 'badge-indigo'}`}>{d.type}</span></td>
                  <td style={{ fontSize: 12 }}>{d.size}</td>
                  <td>{d.pages || '—'}</td>
                  <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{d.uploaded}</td>
                  <td>
                    <span className={`badge ${d.status === 'processed' ? 'badge-emerald' : 'badge-amber'}`}>
                      {d.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn-icon" style={{ width: 28, height: 28 }}><Eye size={12} /></button>
                      <button className="btn-icon" style={{ width: 28, height: 28 }}><Trash2 size={12} /></button>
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
