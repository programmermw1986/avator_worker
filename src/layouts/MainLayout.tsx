import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import FloatingAI from '../components/FloatingAI'
import './MainLayout.css'

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="main-layout">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <main
        className="main-content"
        style={{ marginLeft: collapsed ? 64 : 'var(--sidebar-width)', width: collapsed ? 'calc(100% - 64px)' : 'calc(100% - var(--sidebar-width))' }}
      >
        <Outlet />
      </main>
      <FloatingAI />
    </div>
  )
}
