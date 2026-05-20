import { useState } from 'react'
import { Building2, Users, CreditCard, Shield, Bell, Globe } from 'lucide-react'

export default function Settings() {
  const [activeSection, setActiveSection] = useState('organization')

  const sections = [
    { id: 'organization', label: 'Organization', icon: Building2 },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'standards', label: 'Standards', icon: Globe },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ]

  return (
    <div className="page-container fade-in">
      <div className="page-header"><h2>Settings</h2><p>Manage your organization, team, and preferences</p></div>

      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ width: 220, flexShrink: 0 }}>
          {sections.map(s => (
            <div key={s.id} className={`nav-item ${activeSection === s.id ? 'active' : ''}`}
              onClick={() => setActiveSection(s.id)}>
              <s.icon size={16} /> {s.label}
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }}>
          {activeSection === 'organization' && (
            <div className="card">
              <div className="card-title" style={{ marginBottom: 24 }}>Organization Details</div>
              {[
                { label: 'Organization Name', value: 'Frostrek AI', type: 'text' },
                { label: 'Industry', value: 'Financial Technology', type: 'text' },
                { label: 'Plan', value: 'Enterprise', type: 'badge' },
              ].map((f, i) => (
                <div key={i} style={{ marginBottom: 20 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 6 }}>{f.label}</label>
                  {f.type === 'badge' ? (
                    <span className="badge badge-indigo" style={{ fontSize: 13, padding: '4px 12px' }}>{f.value}</span>
                  ) : (
                    <input type="text" defaultValue={f.value} style={{
                      width: '100%', padding: '10px 14px', background: 'var(--bg-tertiary)',
                      border: '1px solid var(--border-primary)', borderRadius: 8, color: 'var(--text-primary)',
                      fontSize: 13, fontFamily: 'Inter, sans-serif', outline: 'none'
                    }} />
                  )}
                </div>
              ))}
            </div>
          )}

          {activeSection === 'team' && (
            <div className="card">
              <div className="card-header">
                <div className="card-title">Team Members</div>
                <button className="btn btn-primary btn-sm">+ Invite Member</button>
              </div>
              <div className="table-container">
                <table>
                  <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th></tr></thead>
                  <tbody>
                    {[
                      { name: 'Vivek Kumar', email: 'vivek@frostrek.ai', role: 'Admin', status: 'Active' },
                      { name: 'Yash G.', email: 'yash@frostrek.ai', role: 'Analyst', status: 'Active' },
                      { name: 'Shweta R.', email: 'shweta@frostrek.ai', role: 'Analyst', status: 'Active' },
                    ].map((m, i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{m.name}</td>
                        <td>{m.email}</td>
                        <td><span className="badge badge-indigo">{m.role}</span></td>
                        <td><span className="badge badge-emerald">{m.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'standards' && (
            <div className="card">
              <div className="card-title" style={{ marginBottom: 20 }}>Accounting Standards</div>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>
                Select which standards your organization supports. Auto-detection is enabled by default.
              </p>
              {[
                { name: 'Ind AS', desc: 'Indian Accounting Standards — India', enabled: true },
                { name: 'IFRS', desc: 'International — 160+ countries, GCC, EU, UK', enabled: false },
                { name: 'US GAAP', desc: 'United States', enabled: false },
              ].map((s, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 0', borderBottom: i < 2 ? '1px solid var(--border-primary)' : 'none'
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.desc}</div>
                  </div>
                  <div style={{
                    width: 44, height: 24, borderRadius: 12, padding: 2, cursor: 'pointer',
                    background: s.enabled ? 'var(--accent-indigo)' : 'var(--bg-tertiary)',
                    transition: 'var(--transition)'
                  }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: '50%', background: 'white',
                      transform: s.enabled ? 'translateX(20px)' : 'translateX(0)',
                      transition: 'var(--transition)'
                    }} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'billing' && (
            <div className="card">
              <div className="card-title" style={{ marginBottom: 20 }}>Billing & Usage</div>
              <div className="grid-2" style={{ marginBottom: 20 }}>
                <div style={{ padding: 20, background: 'var(--bg-tertiary)', borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Current Plan</div>
                  <div style={{ fontSize: 24, fontWeight: 700, marginTop: 4 }}>Enterprise</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>₹25,000/month</div>
                </div>
                <div style={{ padding: 20, background: 'var(--bg-tertiary)', borderRadius: 12 }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>AI Cost This Month</div>
                  <div style={{ fontSize: 24, fontWeight: 700, marginTop: 4 }}>₹142</div>
                  <div style={{ fontSize: 12, color: 'var(--accent-emerald)', marginTop: 4 }}>Under ₹150 budget ✓</div>
                </div>
              </div>
            </div>
          )}

          {(activeSection === 'security' || activeSection === 'notifications') && (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🚧</div>
              <h3>Coming Soon</h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 8 }}>
                This section is under development
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
