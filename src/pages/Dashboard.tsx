import { useNavigate } from 'react-router-dom'
import './Dashboard.css'

const currentEmployees = [
  { id: 'cs-1', name: '客服 AI - 小雅', icon: '🎧', dept: '客服部', role: '售前咨询', employedBy: '张明', status: '在线' },
  { id: 'cs-2', name: '客服 AI - 小杰', icon: '🎧', dept: '客服部', role: '售后支持', employedBy: '李芳', status: '忙碌' },
  { id: 'hr-1', name: 'HR AI - 小文', icon: '👥', dept: '人力资源部', role: '招聘筛选', employedBy: '王丽', status: '在线' },
  { id: 'fin-1', name: '财务 AI - 小算', icon: '💰', dept: '财务部', role: '报销审批', employedBy: '陈静', status: '在线' },
  { id: 'admin-1', name: '行政 AI - 小勤', icon: '📋', dept: '行政部', role: '会议管理', employedBy: '周敏', status: '在线' },
  { id: 'ops-1', name: '运维 AI - 小巡', icon: '🔧', dept: '运维部', role: '监控告警', employedBy: '吴涛', status: '在线' },
  { id: 'chairman-1', name: '董事长助理 AI - 小智', icon: '🏛️', dept: '董事长办公室', role: '行政助理', employedBy: '董事长', status: '在线' },
  { id: 'prod-1', name: '生产管理 AI - 小匠', icon: '🏭', dept: '生产运营部', role: '生产调度', employedBy: '王磊', status: '在线' },
]

const activeTasks = [
  { id: 't-1', name: '客服知识库重构', progress: 65, priority: '高', dept: '客服部', duration: '12天', aiCount: 3, humanCount: 1, status: '进行中' },
  { id: 't-2', name: '跨部门数据同步方案', progress: 42, priority: '高', dept: 'HR部', duration: '8天', aiCount: 2, humanCount: 1, status: '进行中' },
  { id: 't-3', name: '智能工单升级', progress: 88, priority: '中', dept: '财务部', duration: '11天', aiCount: 2, humanCount: 1, status: '审核中' },
  { id: 't-4', name: '运维告警联动', progress: 31, priority: '高', dept: '运维部', duration: '4天', aiCount: 2, humanCount: 1, status: '进行中' },
  { id: 't-5', name: '新人入职流程优化', progress: 100, priority: '中', dept: '行政部', duration: '15天', aiCount: 2, humanCount: 1, status: '已完成' },
]

const collabTasks = [
  { id: 'ct-1', name: '年度战略规划制定', initiator: '董事长', status: '进行中', dept: '董事长办公室', progress: 35, duration: '10天', aiCount: 2, humanCount: 1 },
  { id: 'ct-2', name: '下一代AI对话引擎研发', initiator: '刘经理', status: '进行中', dept: '科创部', progress: 42, duration: '8天', aiCount: 2, humanCount: 1 },
  { id: 'ct-3', name: '今日生产调度排程', initiator: '王磊', status: '已完成', dept: '生产运营部', progress: 100, duration: '1天', aiCount: 2, humanCount: 1 },
  { id: 'ct-4', name: '财务合规双审方案', initiator: '陈静', status: '审核中', dept: '财务部', progress: 78, duration: '6天', aiCount: 2, humanCount: 1 },
]

const hireHistory = [
  { name: '热工 AI - 小火', dept: '生产运营部', date: '2026-05-10', employedBy: '王磊' },
  { name: '专工 AI - 小专', dept: '生产运营部', date: '2026-05-08', employedBy: '王磊' },
  { name: '网络 AI - 小络', dept: '生产运营部', date: '2026-05-06', employedBy: '王磊' },
  { name: '市场 AI - 小拓', dept: '市场业务部', date: '2026-05-01', employedBy: '吴总' },
  { name: '工程 AI - 小建', dept: '工程建设部', date: '2026-04-28', employedBy: '周工' },
  { name: '战略投资 AI - 小谋', dept: '战略投资部', date: '2026-04-25', employedBy: '赵总' },
]

const taskHistory = [
  { name: '数字化转型路线图', dept: '战略投资部', completed: '2026-05-14', result: '已完成' },
  { name: '新人入职全流程自动化', dept: '行政部', completed: '2026-05-12', result: '已完成' },
  { name: '海外市场进入策略', dept: '市场业务部', completed: '2026-05-10', result: '已完成' },
  { name: '高管绩效考核方案', dept: '董事长办公室', completed: '2026-05-08', result: '已完成' },
  { name: '组织架构优化调整', dept: '战略投资部', completed: '2026-05-05', result: '已完成' },
  { name: '设备预防性维护计划', dept: '生产运营部', completed: '2026-05-03', result: '已完成' },
]

export default function Dashboard() {
  const navigate = useNavigate()

  const statusClass = (s: string) => (s === '在线' ? 'online' : s === '忙碌' ? 'busy' : 'offline')
  const taskStatusClass = (s: string) => (s === '已完成' ? 'done' : s === '审核中' ? 'review' : 'active')
  const sortTasks = <T extends { status: string }>(tasks: T[]) => [...tasks].sort((a, b) => (a.status === '已完成' ? 1 : b.status === '已完成' ? -1 : 0))

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div>
          <h1 className="dashboard-welcome">欢迎回来，管理员</h1>
          <p className="dashboard-subtitle">AI 员工平台 · 企业智能工作台</p>
        </div>
        <div className="dashboard-header-actions">
          <div className="dashboard-stat-badge">
            <span className="dashboard-stat-num">{currentEmployees.length}</span>
            <span className="dashboard-stat-lbl">在岗AI</span>
          </div>
          <div className="dashboard-stat-badge">
            <span className="dashboard-stat-num">{activeTasks.length + collabTasks.length}</span>
            <span className="dashboard-stat-lbl">进行中</span>
          </div>
        </div>
      </header>

      <div className="dash-grid">
        <div className="dash-section">
          <div className="dash-section-header">
            <h2 className="dash-section-title">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="5" r="2.5" /><path d="M2 14v-1a4 4 0 014-4h2a4 4 0 014 4v1" /></svg>
              当前雇佣的数字员工
            </h2>
            <button className="action-link" onClick={() => navigate('/employees')}>查看全部</button>
          </div>
          <div className="dash-employee-grid">
            {currentEmployees.map((emp) => (
              <div key={emp.id} className="dash-employee-card" onClick={() => navigate(`/employee-chat?dept=${emp.id.split('-')[0]}&ai=${emp.id}`)}>
                <div className="dash-emp-top">
                  <span className="dash-emp-icon">{emp.icon}</span>
                  <span className={`ai-status ${statusClass(emp.status)}`}>{emp.status}</span>
                </div>
                <div className="dash-emp-name">{emp.name}</div>
                <div className="dash-emp-meta">{emp.dept} · {emp.role}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-section">
          <div className="dash-section-header">
            <h2 className="dash-section-title">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="12" height="12" rx="2" /><path d="M6 6l2 2 3-3" /></svg>
              你发起的任务
            </h2>
            <button className="action-link" onClick={() => navigate('/tasks')}>查看全部</button>
          </div>
          <div className="dash-task-table">
            <div className="dash-task-thead">
              <span>任务名称</span>
              <span>进度</span>
              <span>持续</span>
              <span>AI</span>
              <span>人工</span>
              <span>状态</span>
            </div>
            {sortTasks(activeTasks).map((t) => (
              <div key={t.id} className="dash-task-row">
                <div className="dash-task-name-cell">
                  <div className="dash-task-name">{t.name}</div>
                  <div className="dash-task-dept">{t.dept}</div>
                </div>
                <div className="dash-task-cell dash-task-pct">{t.progress}%</div>
                <div className="dash-task-cell dash-task-duration">{t.duration}</div>
                <div className="dash-task-cell dash-task-count">{t.aiCount}<span className="dash-count-unit">人</span></div>
                <div className="dash-task-cell dash-task-count">{t.humanCount}<span className="dash-count-unit">人</span></div>
                <div className="dash-task-cell"><span className={`dash-status-badge ${taskStatusClass(t.status)}`}>{t.status}</span></div>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-section">
          <div className="dash-section-header">
            <h2 className="dash-section-title">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3H4a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1V4a1 1 0 00-1-1z" /><path d="M8 7v3m0-4.5v.5" /></svg>
              协同任务
            </h2>
            <button className="action-link" onClick={() => navigate('/collaboration')}>查看全部</button>
          </div>
          <div className="dash-task-table">
            <div className="dash-task-thead">
              <span>任务名称</span>
              <span>进度</span>
              <span>持续</span>
              <span>AI</span>
              <span>人工</span>
              <span>状态</span>
            </div>
            {sortTasks(collabTasks).map((t) => (
              <div key={t.id} className="dash-task-row">
                <div className="dash-task-name-cell">
                  <div className="dash-task-name">{t.name}</div>
                  <div className="dash-task-dept">{t.initiator} · {t.dept}</div>
                </div>
                <div className="dash-task-cell dash-task-pct">{t.progress}%</div>
                <div className="dash-task-cell dash-task-duration">{t.duration}</div>
                <div className="dash-task-cell dash-task-count">{t.aiCount}<span className="dash-count-unit">人</span></div>
                <div className="dash-task-cell dash-task-count">{t.humanCount}<span className="dash-count-unit">人</span></div>
                <div className="dash-task-cell"><span className={`dash-status-badge ${taskStatusClass(t.status)}`}>{t.status}</span></div>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-section">
          <div className="dash-section-header">
            <h2 className="dash-section-title">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2H5a1.5 1.5 0 00-1.5 1.5v9A1.5 1.5 0 005 14h6a1.5 1.5 0 001.5-1.5V5L10 2z" /><path d="M10 2v4h4" /></svg>
              历史雇佣记录
            </h2>
            <button className="action-link" onClick={() => navigate('/employees')}>查看全部</button>
          </div>
          <div className="dash-history-list">
            {hireHistory.map((h, i) => (
              <div key={i} className="dash-history-row">
                <span className="dash-history-name">{h.name}</span>
                <span className="dash-history-dept">{h.dept}</span>
                <span className="dash-history-date">{h.date}</span>
                <span className="dash-history-by">{h.employedBy}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-section">
          <div className="dash-section-header">
            <h2 className="dash-section-title">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 2H5a1.5 1.5 0 00-1.5 1.5v9A1.5 1.5 0 005 14h6a1.5 1.5 0 001.5-1.5V5L9 2z" /><path d="M9 2v4h4M5.5 8h5M5.5 10.5h5" /></svg>
              历史任务记录
            </h2>
            <button className="action-link" onClick={() => navigate('/tasks')}>查看全部</button>
          </div>
          <div className="dash-history-list">
            {taskHistory.map((t, i) => (
              <div key={i} className="dash-history-row">
                <span className="dash-history-name">{t.name}</span>
                <span className="dash-history-dept">{t.dept}</span>
                <span className="dash-history-date">{t.completed}</span>
                <span className={`dash-history-result ${t.result === '已完成' ? 'done' : t.result === '审核中' ? 'review' : ''}`}>{t.result}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
