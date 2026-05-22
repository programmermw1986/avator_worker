import { type ReactNode, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import './Sidebar.css'

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

interface NavItem {
  path: string
  label: string
  icon: string
  subs?: { label: string; path: string }[]
}

const navItems: NavItem[] = [
  { path: '/', label: '工作台', icon: 'dashboard' },
  { path: '/operations', label: '运营中心', icon: 'operations', subs: [
    { label: 'AI 员工', path: '/employees' },
    { label: '全域、重点任务', path: '/collaboration' },
  ]},
  { path: '/knowledge', label: '数据中心', icon: 'knowledge', subs: [
    { label: '知识库', path: '/knowledge?tab=kb' },
    { label: '数据库', path: '/knowledge?tab=db' },
    { label: '对象存储', path: '/knowledge?tab=storage' },
    { label: 'API 接口', path: '/knowledge?tab=api' },
  ]},
  { path: '/training', label: '技能工厂', icon: 'training', subs: [
    { label: '常用技能', path: '/training?tab=iterate' },
    { label: '定制、协同、复杂技能', path: '/training?tab=orchestrate' },
  ]},
  { path: '/monitor', label: '监控中心', icon: 'monitor', subs: [
    { label: '任务概览', path: '/tasks' },
    { label: '数据看板', path: '/analytics' },
  ]},
  { path: '/avatar', label: '朝阳小智', icon: 'avatar' },
  { path: '/settings', label: '系统设置', icon: 'settings' },
]

const icons: Record<string, ReactNode> = {
  dashboard: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="7" height="7" rx="1.5" /><rect x="11" y="2" width="7" height="7" rx="1.5" /><rect x="2" y="11" width="7" height="7" rx="1.5" /><rect x="11" y="11" width="7" height="7" rx="1.5" />
    </svg>
  ),
  chat: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 10c0 3.866-3.134 7-7 7a7.96 7.96 0 01-3.14-.64L3 17l1.14-3.36A7.96 7.96 0 013.5 10c0-3.866 3.134-7 7-7s7 3.134 7 7z" />
    </svg>
  ),
  employees: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="6" r="3" /><path d="M2 17v-1a4 4 0 014-4h2a4 4 0 014 4v1" /><circle cx="15" cy="7" r="2.5" /><path d="M15 12a3 3 0 013 3v1" />
    </svg>
  ),
  tasks: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="14" height="14" rx="2" /><path d="M7 8l2 2 4-4" />
    </svg>
  ),
  knowledge: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2L2 7l8 5 8-5-8-5z" /><path d="M2 12l8 5 8-5" /><path d="M2 7v5l8 5 8-5V7" />
    </svg>
  ),
  analytics: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 17V9m5 8V5m5 12v-4m5 4V3" />
    </svg>
  ),
  settings: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="10" r="2.5" /><path d="M10 2v2m0 12v2M2 10h2m12 0h2m-2.93-6.07l-1.41 1.41M7.34 13.66l-1.41 1.41m0-9.14l1.41 1.41m5.66 5.66l1.41 1.41" />
    </svg>
  ),
  avatar: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="7" r="4" /><path d="M3 18v-1a5 5 0 0110 0v1" /><path d="M14 3a3 3 0 010 4" />
    </svg>
  ),
  training: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 2L2 6l8 4 8-4-8-4z" /><path d="M2 10l8 4 8-4" /><path d="M2 14l8 4 8-4" />
    </svg>
  ),
  collaboration: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7" cy="6" r="2.5" /><circle cx="14" cy="6" r="2.5" /><path d="M7 15l-3-4h14l-3 4" /><path d="M1 16l2-3h3" /><path d="M19 16l-2-3h-3" />
    </svg>
  ),
  operations: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="16" height="16" rx="2" /><path d="M2 7h16M7 2v16" /><circle cx="10" cy="12" r="2" />
    </svg>
  ),
  monitor: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="16" height="12" rx="1.5" /><path d="M7 18h6M10 15v3" /><circle cx="10" cy="9" r="2" />
    </svg>
  ),
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({})

  const toggleExpand = (path: string) => {
    setExpandedMenus((prev) => ({ ...prev, [path]: !prev[path] }))
  }

  return (
    <aside className={`sidebar${collapsed ? ' collapsed' : ''}`}>
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <defs>
              <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00d4ff" />
                <stop offset="100%" stopColor="#7b61ff" />
              </linearGradient>
            </defs>
            <rect width="28" height="28" rx="8" fill="url(#logoGrad)" />
            <path d="M8 14l4 4 8-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="sidebar-title">AI 员工平台</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const isActive = item.path !== '/' && (location.pathname.startsWith(item.path) || (item.subs?.some((s) => (location.pathname + location.search) === s.path || (s.path === '/knowledge?tab=kb' && location.pathname === '/knowledge' && location.search === '')) ?? false))
          const hasSubs = item.subs && item.subs.length > 0 && !collapsed
          const isExpanded = hasSubs && (expandedMenus[item.path] ?? isActive)

          return (
            <div key={item.path} className="sidebar-nav-group">
              <NavLink
                to={hasSubs && collapsed ? (item.subs![0]?.path || item.path) : item.path}
                className={`sidebar-nav-item${isActive ? ' active' : ''}`}
                title={item.label}
                onClick={(e) => {
                  if (hasSubs && !collapsed) {
                    e.preventDefault()
                    toggleExpand(item.path)
                  }
                }}
              >
                {icons[item.icon]}
                <span className="sidebar-nav-label">{item.label}</span>
                {hasSubs && (
                  <svg className={`sidebar-sub-arrow${isExpanded ? ' expanded' : ''}`} width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 'auto' }}>
                    <path d="M4 3l4 4-4 4" />
                  </svg>
                )}
              </NavLink>
              {hasSubs && isExpanded && (
                <div className="sidebar-subs">
                  {item.subs!.map((sub) => {
                    const currentUrl = location.pathname + location.search
                    const isDefaultKb = sub.path === '/knowledge?tab=kb' && location.pathname === '/knowledge' && location.search === ''
                    const isSubActive = currentUrl === sub.path || isDefaultKb
                    return (
                      <a
                        key={sub.path}
                        href={sub.path}
                        className={`sidebar-sub-item${isSubActive ? ' active' : ''}`}
                        title={sub.label}
                        onClick={(e) => { e.preventDefault(); navigate(sub.path) }}
                      >
                        <span className="sidebar-sub-label">{sub.label}</span>
                      </a>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="sidebar-avatar">管</div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">管理员</div>
            <div className="sidebar-user-role">超级管理员</div>
          </div>
        </div>
        <button className="sidebar-toggle" onClick={onToggle} title={collapsed ? '展开' : '收起'}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            {collapsed ? (
              <path d="M7 4l5 5-5 5" />
            ) : (
              <path d="M11 4L6 9l5 5" />
            )}
          </svg>
        </button>
      </div>
    </aside>
  )
}
