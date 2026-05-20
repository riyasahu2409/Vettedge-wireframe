import { Search, Bell, Plus } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="search-bar" style={{ width: 320 }}>
        <Search size={16} style={{ color: 'var(--text-muted)' }} />
        <input placeholder="Search reports, companies, documents..." />
        <kbd style={{
          fontSize: 10, padding: '2px 6px', background: 'var(--bg-primary)',
          borderRadius: 4, color: 'var(--text-muted)', border: '1px solid var(--border-primary)'
        }}>⌘K</kbd>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button className="btn btn-primary btn-sm">
          <Plus size={14} /> New Analysis
        </button>
        <button className="btn-icon" style={{ position: 'relative' }}>
          <Bell size={16} />
          <span style={{
            position: 'absolute', top: 6, right: 6, width: 6, height: 6,
            background: 'var(--accent-rose)', borderRadius: '50%'
          }} />
        </button>
        <div style={{
          width: 34, height: 34, borderRadius: '50%', background: 'var(--gradient-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 12, fontWeight: 700, cursor: 'pointer'
        }}>VK</div>
      </div>
    </header>
  )
}
