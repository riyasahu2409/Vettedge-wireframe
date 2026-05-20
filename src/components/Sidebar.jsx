import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, FileSearch, TrendingUp, Brain, FileText,
  FolderOpen, Settings, HelpCircle, Zap
} from 'lucide-react'

const navItems = [
  { section: 'Overview', items: [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  ]},
  { section: 'AI Agents', items: [
    { to: '/financial-dd', icon: FileSearch, label: 'Financial DD', badge: 'Agent 1' },
    // { to: '/valuation', icon: TrendingUp, label: 'Valuation', badge: 'Agent 2' },
    // { to: '/memo-ai', icon: Brain, label: 'MemoAI', badge: 'Agent 3' },
  ]},
  { section: 'Workspace', items: [
    { to: '/reports', icon: FileText, label: 'Reports' },
    { to: '/documents', icon: FolderOpen, label: 'Documents' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ]},
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <Zap size={22} style={{ color: '#6366f1' }} />
        <div>
          <h1>VettEdge</h1>
        </div>
        <span className="badge" style={{ marginLeft: 'auto' }}>AI</span>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((section) => (
          <div key={section.section}>
            <div className="nav-section-label">{section.section}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                <item.icon className="icon" size={18} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="badge badge-indigo" style={{ marginLeft: 'auto', fontSize: '9px', padding: '1px 6px' }}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div style={{ padding: '16px', borderTop: '1px solid var(--border-primary)' }}>
        <div className="nav-item" style={{ background: 'rgba(99,102,241,0.08)', borderRadius: '10px' }}>
          <HelpCircle size={16} style={{ color: 'var(--accent-indigo-light)' }} />
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Need help?</span>
        </div>
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px' }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%', background: 'var(--gradient-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700
          }}>FK</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600 }}>Frostrek AI</div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Enterprise</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
