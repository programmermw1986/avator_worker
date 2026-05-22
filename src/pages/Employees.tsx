import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Employees.css'

type View = 'departments' | 'detail'

interface Department {
  id: string
  name: string
  icon: string
  skills: string[]
  employed: number
  activeTasks: number
  completedTasks: number
  color: string
}

interface EmployedAI {
  id: string
  name: string
  icon: string
  role: string
  employedBy: string
  username: string
  status: '在线' | '忙碌' | '离线'
}

const departments: Department[] = [
  { id: 'chairman', name: '董事长办公室', icon: '🏛️', skills: ['战略决策', '高管汇报', '公文审批', '会议决策'], employed: 1, activeTasks: 8, completedTasks: 45, color: '#ffd700' },
  { id: 'prod', name: '生产运营部', icon: '🏭', skills: ['生产排程', '质量检测', '工艺优化', '设备监控'], employed: 4, activeTasks: 38, completedTasks: 186, color: '#ff6b6b' },
  { id: 'safety', name: '安环环保部', icon: '🌿', skills: ['安全巡检', '环境监测', '隐患排查', '应急预案'], employed: 1, activeTasks: 12, completedTasks: 58, color: '#00e5a0' },
  { id: 'cs', name: '客服部', icon: '🎧', skills: ['智能客服', '工单处理', '售后支持', '投诉处理'], employed: 3, activeTasks: 42, completedTasks: 186, color: '#00d4ff' },
  { id: 'hr', name: '人力资源部', icon: '👥', skills: ['招聘筛选', '员工咨询', '考勤管理', '入职引导'], employed: 2, activeTasks: 18, completedTasks: 94, color: '#7b61ff' },
  { id: 'fin', name: '财务部', icon: '💰', skills: ['报销审批', '报表分析', '预算管理', '合同审核'], employed: 2, activeTasks: 11, completedTasks: 67, color: '#00e5a0' },
  { id: 'admin', name: '行政部', icon: '📋', skills: ['会议安排', '物资管理', '公告通知', '访客接待'], employed: 1, activeTasks: 23, completedTasks: 112, color: '#ffb340' },
  { id: 'ops', name: '运维部', icon: '🔧', skills: ['监控告警', '故障排查', '部署管理', '日志分析'], employed: 2, activeTasks: 19, completedTasks: 143, color: '#ff4d6a' },
  { id: 'rd', name: '科创部', icon: '🔬', skills: ['技术研发', '产品创新', '算法优化', '原型验证'], employed: 0, activeTasks: 0, completedTasks: 0, color: '#9b8aff' },
  { id: 'invest', name: '战略投资部', icon: '📈', skills: ['投资分析', '市场调研', '风险评估', '项目尽调'], employed: 1, activeTasks: 7, completedTasks: 32, color: '#00d4ff' },
  { id: 'legal', name: '法务合规部', icon: '⚖️', skills: ['合同审核', '法律咨询', '合规检查', '诉讼管理'], employed: 1, activeTasks: 9, completedTasks: 41, color: '#9b8aff' },
  { id: 'construct', name: '工程建设部', icon: '🏗️', skills: ['项目规划', '施工管理', '质量监理', '造价控制'], employed: 1, activeTasks: 14, completedTasks: 73, color: '#ffb340' },
  { id: 'market', name: '市场业务部', icon: '📊', skills: ['市场推广', '客户拓展', '品牌运营', '数据分析'], employed: 1, activeTasks: 21, completedTasks: 96, color: '#ff4d6a' },
]

const departmentEmployees: Record<string, EmployedAI[]> = {
  cs: [
    { id: 'cs-1', name: '客服 AI - 小雅', icon: '🤖', role: '售前咨询', employedBy: '张明', username: 'zhangming', status: '在线' },
    { id: 'cs-2', name: '客服 AI - 小杰', icon: '🤖', role: '售后支持', employedBy: '李芳', username: 'lifang', status: '忙碌' },
    { id: 'cs-3', name: '客服 AI - 小慧', icon: '🤖', role: '投诉处理', employedBy: '张明', username: 'zhangming', status: '在线' },
  ],
  hr: [
    { id: 'hr-1', name: 'HR AI - 小文', icon: '🤖', role: '招聘筛选', employedBy: '王丽', username: 'wangli', status: '在线' },
    { id: 'hr-2', name: 'HR AI - 小达', icon: '🤖', role: '入职引导', employedBy: '赵强', username: 'zhaoqiang', status: '在线' },
  ],
  fin: [
    { id: 'fin-1', name: '财务 AI - 小算', icon: '🤖', role: '报销审批', employedBy: '陈静', username: 'chenjing', status: '在线' },
    { id: 'fin-2', name: '财务 AI - 小账', icon: '🤖', role: '报表分析', employedBy: '刘洋', username: 'liuyang', status: '离线' },
  ],
  admin: [
    { id: 'admin-1', name: '行政 AI - 小勤', icon: '🤖', role: '会议管理', employedBy: '周敏', username: 'zhoumin', status: '在线' },
  ],
  ops: [
    { id: 'ops-1', name: '运维 AI - 小巡', icon: '🤖', role: '监控告警', employedBy: '吴涛', username: 'wutao', status: '在线' },
    { id: 'ops-2', name: '运维 AI - 小修', icon: '🤖', role: '故障排查', employedBy: '吴涛', username: 'wutao', status: '忙碌' },
  ],
  rd: [],
  chairman: [
    { id: 'chairman-1', name: '董事长助理 AI - 小智', icon: '🤖', role: '行政助理', employedBy: '董事长', username: 'dongshizhang', status: '在线' },
  ],
  prod: [
    { id: 'prod-1', name: '生产管理 AI - 小匠', icon: '🤖', role: '生产调度', employedBy: '王磊', username: 'shengchanjingli', status: '在线' },
    { id: 'prod-2', name: '热工 AI - 小火', icon: '🔥', role: '热工监控', employedBy: '王磊', username: 'shengchanjingli', status: '在线' },
    { id: 'prod-3', name: '专工 AI - 小专', icon: '🔧', role: '技术专工', employedBy: '王磊', username: 'shengchanjingli', status: '在线' },
    { id: 'prod-4', name: '网络 AI - 小络', icon: '🌐', role: '网络运维', employedBy: '王磊', username: 'shengchanjingli', status: '在线' },
  ],
  invest: [
    { id: 'invest-1', name: '战略投资 AI - 小谋', icon: '🤖', role: '投资分析', employedBy: '赵总', username: 'zhaozong', status: '在线' },
  ],
  safety: [
    { id: 'safety-1', name: '安环 AI - 小安', icon: '🤖', role: '安全监测', employedBy: '刘经理', username: 'liujingli', status: '在线' },
  ],
  legal: [
    { id: 'legal-1', name: '法务 AI - 小正', icon: '🤖', role: '合同审核', employedBy: '陈律师', username: 'chenlvshi', status: '在线' },
  ],
  construct: [
    { id: 'construct-1', name: '工程 AI - 小建', icon: '🤖', role: '项目管理', employedBy: '周工', username: 'zhougong', status: '在线' },
  ],
  market: [
    { id: 'market-1', name: '市场 AI - 小拓', icon: '🤖', role: '市场分析', employedBy: '吴总', username: 'wuzong', status: '在线' },
  ],
}

export default function Employees() {
  const navigate = useNavigate()
  const [view, setView] = useState<View>('departments')
  const [selectedDept, setSelectedDept] = useState<Department | null>(null)
  const [dismissId, setDismissId] = useState<string | null>(null)

  const handleEnterDept = (dept: Department) => {
    setSelectedDept(dept)
    setView('detail')
  }

  const handleBack = () => {
    setView('departments')
    setSelectedDept(null)
    setDismissId(null)
  }

  const employees = selectedDept ? departmentEmployees[selectedDept.id] || [] : []

  const handleDismiss = (empId: string) => {
    setDismissId(empId)
  }

  const confirmDismiss = () => {
    setDismissId(null)
  }

  const statusClass = (s: string) => (s === '在线' ? 'online' : s === '忙碌' ? 'busy' : 'offline')

  if (view === 'detail' && selectedDept) {
    return (
      <div className="employees-page">
        <div className="dept-detail-header">
          <button className="btn-back" onClick={handleBack}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4L6 9l5 5" />
            </svg>
            返回部门
          </button>
          <div className="dept-detail-info">
            <span className="dept-detail-icon" style={{ background: `${selectedDept.color}18`, color: selectedDept.color }}>{selectedDept.icon}</span>
            <div>
              <h1>{selectedDept.name}</h1>
              <div className="dept-detail-skills">{selectedDept.skills.join(' · ')}</div>
            </div>
          </div>
          <button className="btn btn-primary">+ 雇佣 AI 员工</button>
        </div>

        <div className="dept-stats-row">
          <div className="dept-stat-mini">
            <span className="dept-stat-value">{selectedDept.employed}</span>
            <span className="dept-stat-label">已雇佣</span>
          </div>
          <div className="dept-stat-mini">
            <span className="dept-stat-value accent">{selectedDept.activeTasks}</span>
            <span className="dept-stat-label">进行中</span>
          </div>
          <div className="dept-stat-mini">
            <span className="dept-stat-value success">{selectedDept.completedTasks}</span>
            <span className="dept-stat-label">已完成</span>
          </div>
        </div>

        <div className="emp-list">
          {employees.length === 0 && (
            <div className="emp-empty">
              <p>该部门暂未雇佣 AI 员工</p>
              <button className="btn btn-primary" style={{ marginTop: 12 }}>+ 雇佣 AI 员工</button>
            </div>
          )}
          {employees.map((emp) => (
            <div key={emp.id} className="emp-row">
              <div className="emp-row-left">
                <span className="emp-row-icon">{emp.icon}</span>
                <div className="emp-row-info">
                  <div className="emp-row-name">
                    {emp.name}
                    <span className={`ai-status ${statusClass(emp.status)}`}>{emp.status}</span>
                  </div>
                  <div className="emp-row-meta">{emp.role} · 雇佣人: {emp.employedBy} · <span className="emp-row-username">@{emp.username}</span></div>
                </div>
              </div>
              <div className="emp-row-actions">
                <button className="emp-action-btn chat" onClick={() => navigate(`/employee-chat?dept=${selectedDept.id}&ai=${emp.id}`)} title="对话">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 8A5 5 0 112 8a5 5 0 0111 0z" /><path d="M5 8h6" />
                  </svg>
                  对话
                </button>
                <button className="emp-action-btn wecom" title="添加企业微信">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M11.2 6.4c-.1 0-.2 0-.3-.1.1-.4.2-.8.2-1.2 0-2.8-2.6-5-5.8-5S-.5 2.3-.5 5.1c0 1.5.7 2.8 1.9 3.7l-.5 1.5 1.7-1c.6.2 1.2.3 1.8.3h.3c-.1-.3-.1-.6-.1-.9 0-1.3.6-2.4 1.6-3.2.9-.7 2.1-1.1 3.5-1.1h.5c-.3-1.6-1.8-3-3.8-3-2.2 0-4 1.6-4 3.5s1.8 3.5 4 3.5c.5 0 1-.1 1.4-.3.6.4 1.4.6 2.2.6.3 0 .5 0 .8-.1l1.2.6-.3-.9c.8-.5 1.3-1.3 1.3-2.2-.2-.7-.9-1.2-1.7-1.2zM5.2 3.2c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7zm-2.8 1.4c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7zm8.8 2.5c-2.2 0-4 1.6-4 3.5s1.8 3.5 4 3.5c.4 0 .8-.1 1.2-.2l1.1.5-.3-.8c.8-.5 1.3-1.2 1.3-2-.1-1.9-1.5-3.5-3.3-3.5zm-1.3 2.1c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6zm2.6 0c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6z" transform="scale(0.8) translate(1.5,1.5)" />
                  </svg>
                  企业微信
                </button>
                <button className="emp-action-btn dismiss" onClick={() => handleDismiss(emp.id)} title="解雇">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 4h12M5.3 4V2.7a1.3 1.3 0 011.4-1.4h2.6a1.3 1.3 0 011.4 1.4V4M12.7 4v9.3a1.3 1.3 0 01-1.4 1.4H4.7a1.3 1.3 0 01-1.4-1.4V4" />
                  </svg>
                  解雇
                </button>
              </div>
            </div>
          ))}
        </div>

        {dismissId && (
          <div className="modal-overlay" onClick={() => setDismissId(null)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3>确认解雇</h3>
              <p>确定要解雇该 AI 员工吗？解雇后将停止该 AI 的所有任务。</p>
              <div className="modal-actions">
                <button className="btn btn-outline" onClick={() => setDismissId(null)}>取消</button>
                <button className="btn btn-danger" onClick={confirmDismiss}>确认解雇</button>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="employees-page">
      <header className="page-header">
        <div>
          <h1>AI 员工</h1>
          <p className="page-desc">按部门雇佣和管理 AI 员工</p>
        </div>
      </header>

      <div className="dept-grid">
        {departments.map((dept) => (
          <div key={dept.id} className="dept-card" onClick={() => handleEnterDept(dept)}>
            <div className="dept-card-top">
              <div className="dept-card-icon" style={{ background: `${dept.color}18`, color: dept.color }}>
                {dept.icon}
              </div>
              <h3 className="dept-card-name">{dept.name}</h3>
            </div>
            <div className="dept-card-skills">
              {dept.skills.map((s) => (
                <span key={s} className="dept-skill-tag">{s}</span>
              ))}
            </div>
            <div className="dept-card-stats">
              <div className="dept-card-stat">
                <span className="dept-card-stat-value">{dept.employed}</span>
                <span className="dept-card-stat-label">已雇佣</span>
              </div>
              <div className="dept-card-stat">
                <span className="dept-card-stat-value accent">{dept.activeTasks}</span>
                <span className="dept-card-stat-label">进行中</span>
              </div>
              <div className="dept-card-stat">
                <span className="dept-card-stat-value success">{dept.completedTasks}</span>
                <span className="dept-card-stat-label">已完成</span>
              </div>
            </div>
            <div className="dept-card-enter">
              进入部门
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 3l4 4-4 4" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
