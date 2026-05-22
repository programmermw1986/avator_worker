import { useState } from 'react'
import './Tasks.css'

const tasks = [
  { id: 'T001', title: '客户退款申请处理', ai: '客服 AI', status: '处理中', priority: '高', time: '10:30', dept: '客服部' },
  { id: 'T002', title: '新员工入职流程引导', ai: 'HR AI', status: '处理中', priority: '中', time: '10:15', dept: 'HR部' },
  { id: 'T003', title: '月度财务报表生成', ai: '财务 AI', status: '待处理', priority: '高', time: '09:50', dept: '财务部' },
  { id: 'T004', title: '会议室预订冲突解决', ai: '行政 AI', status: '已完成', priority: '低', time: '09:30', dept: '行政部' },
  { id: 'T005', title: '服务器CPU告警排查', ai: '运维 AI', status: '异常', priority: '紧急', time: '09:20', dept: '运维部' },
  { id: 'T006', title: '客户投诉升级处理', ai: '客服 AI', status: '处理中', priority: '高', time: '09:10', dept: '客服部' },
  { id: 'T007', title: '考勤异常数据修正', ai: 'HR AI', status: '已完成', priority: '中', time: '08:55', dept: 'HR部' },
  { id: 'T008', title: '报销单据自动审核', ai: '财务 AI', status: '处理中', priority: '中', time: '08:40', dept: '财务部' },
]

const statusFilters = ['全部', '待处理', '处理中', '已完成', '异常']

export default function Tasks() {
  const [filter, setFilter] = useState('全部')

  const filtered = filter === '全部' ? tasks : tasks.filter((t) => t.status === filter)

  return (
    <div className="tasks-page">
      <header className="page-header">
        <div>
          <h1>任务概览</h1>
          <p className="page-desc">管理 AI 员工的工作任务和工单</p>
        </div>
        <div className="page-header-actions">
          <button className="btn btn-outline">批量操作</button>
          <button className="btn btn-primary">+ 新建任务</button>
        </div>
      </header>

      <div className="tasks-filters">
        <div className="status-filters">
          {statusFilters.map((s) => (
            <button
              key={s}
              className={`filter-chip${filter === s ? ' active' : ''}`}
              onClick={() => setFilter(s)}
            >
              {s}
              {s !== '全部' && (
                <span className="filter-count">
                  {tasks.filter((t) => t.status === s).length}
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="tasks-search">
          <input type="text" className="tasks-search-input" placeholder="搜索任务..." />
          <select className="tasks-select">
            <option>全部 AI</option>
            <option>客服 AI</option>
            <option>HR AI</option>
            <option>财务 AI</option>
            <option>行政 AI</option>
            <option>运维 AI</option>
          </select>
        </div>
      </div>

      <div className="tasks-list">
        {filtered.map((task) => (
          <div key={task.id} className={`task-card ${task.status === '异常' ? 'error' : ''}`}>
            <div className="task-card-left">
              <div className="task-id">{task.id}</div>
              <div className="task-priority-dot" data-priority={task.priority} />
            </div>
            <div className="task-card-center">
              <div className="task-title">{task.title}</div>
              <div className="task-meta">
                <span className="task-ai">{task.ai}</span>
                <span className="task-dept">{task.dept}</span>
                <span className="task-time">{task.time}</span>
              </div>
            </div>
            <div className="task-card-right">
              <span className={`task-status ${task.status === '已完成' ? 'done' : task.status === '异常' ? 'error' : task.status === '待处理' ? 'pending' : 'active'}`}>
                {task.status}
              </span>
              <div className="task-card-actions">
                <button className="action-link">查看</button>
                <button className="action-link">督办</button>
                {task.status === '异常' && <button className="action-link danger">处理</button>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
