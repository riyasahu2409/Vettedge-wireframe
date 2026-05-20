import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Dashboard from './pages/Dashboard'
import FinancialDD from './pages/FinancialDD'
// import Valuation from './pages/Valuation'
// import MemoAI from './pages/MemoAI'
import Reports from './pages/Reports'
import Documents from './pages/Documents'
import Settings from './pages/Settings'

export default function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Topbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/financial-dd" element={<FinancialDD />} />
          {/* <Route path="/valuation" element={<Valuation />} /> */}
          {/* <Route path="/memo-ai" element={<MemoAI />} /> */}
          <Route path="/reports" element={<Reports />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  )
}
