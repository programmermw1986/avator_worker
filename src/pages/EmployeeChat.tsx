import { useState, useRef, useEffect, useCallback } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import './Chat.css'
import './EmployeeChat.css'

const aiProfiles: Record<string, { name: string; icon: string; model: string; username: string; dept: string }> = {
  'cs-1': { name: '客服 AI - 小雅', icon: '🎧', model: 'GPT-4o', username: 'zhangming', dept: 'cs' },
  'cs-2': { name: '客服 AI - 小杰', icon: '🎧', model: 'GPT-4o', username: 'lifang', dept: 'cs' },
  'cs-3': { name: '客服 AI - 小慧', icon: '🎧', model: 'GPT-4o', username: 'zhangming', dept: 'cs' },
  'hr-1': { name: 'HR AI - 小文', icon: '👥', model: 'GPT-4o', username: 'wangli', dept: 'hr' },
  'hr-2': { name: 'HR AI - 小达', icon: '👥', model: 'GPT-4o', username: 'zhaoqiang', dept: 'hr' },
  'fin-1': { name: '财务 AI - 小算', icon: '💰', model: 'Claude-3.5', username: 'chenjing', dept: 'fin' },
  'fin-2': { name: '财务 AI - 小账', icon: '💰', model: 'Claude-3.5', username: 'liuyang', dept: 'fin' },
  'admin-1': { name: '行政 AI - 小勤', icon: '📋', model: 'GPT-4o', username: 'zhoumin', dept: 'admin' },
  'ops-1': { name: '运维 AI - 小巡', icon: '🔧', model: 'GPT-4o', username: 'wutao', dept: 'ops' },
  'ops-2': { name: '运维 AI - 小修', icon: '🔧', model: 'GPT-4o', username: 'wutao', dept: 'ops' },
  'chairman-1': { name: '董事长助理 AI - 小智', icon: '🏛️', model: 'GPT-4o', username: 'dongshizhang', dept: 'chairman' },
  'prod-1': { name: '生产管理 AI - 小匠', icon: '🏭', model: 'GPT-4o', username: 'shengchanjingli', dept: 'prod' },
  'prod-2': { name: '热工 AI - 小火', icon: '🔥', model: 'GPT-4o', username: 'shengchanjingli', dept: 'prod' },
  'prod-3': { name: '专工 AI - 小专', icon: '🔧', model: 'GPT-4o', username: 'shengchanjingli', dept: 'prod' },
  'prod-4': { name: '网络 AI - 小络', icon: '🌐', model: 'GPT-4o', username: 'shengchanjingli', dept: 'prod' },
  'invest-1': { name: '战略投资 AI - 小谋', icon: '📈', model: 'GPT-4o', username: 'zhaozong', dept: 'invest' },
  'safety-1': { name: '安环 AI - 小安', icon: '🌿', model: 'GPT-4o', username: 'liujingli', dept: 'safety' },
  'legal-1': { name: '法务 AI - 小正', icon: '⚖️', model: 'GPT-4o', username: 'chenlvshi', dept: 'legal' },
  'construct-1': { name: '工程 AI - 小建', icon: '🏗️', model: 'GPT-4o', username: 'zhougong', dept: 'construct' },
  'market-1': { name: '市场 AI - 小拓', icon: '📊', model: 'GPT-4o', username: 'wuzong', dept: 'market' },
}

const deptNames: Record<string, string> = {
  cs: '客服部', hr: '人力资源部', fin: '财务部', admin: '行政部', ops: '运维部', rd: '科创部', chairman: '董事长办公室', prod: '生产运营部', invest: '战略投资部', safety: '安环环保部', legal: '法务合规部', construct: '工程建设部', market: '市场业务部',
}

const deptSkills: Record<string, string[]> = {
  cs: ['智能客服', '工单处理', '售后支持', '投诉处理'],
  hr: ['招聘筛选', '员工咨询', '考勤管理', '入职引导'],
  fin: ['报销审批', '报表分析', '预算管理', '合同审核'],
  admin: ['会议安排', '物资管理', '公告通知', '访客接待'],
  ops: ['监控告警', '故障排查', '部署管理', '日志分析'],
  rd: ['技术研发', '产品创新', '算法优化', '原型验证'],
  chairman: ['战略决策', '高管汇报', '公文审批', '会议决策'],
  prod: ['生产排程', '质量检测', '工艺优化', '设备监控'],
  invest: ['投资分析', '市场调研', '风险评估', '项目尽调'],
  safety: ['安全巡检', '环境监测', '隐患排查', '应急预案'],
  legal: ['合同审核', '法律咨询', '合规检查', '诉讼管理'],
  construct: ['项目规划', '施工管理', '质量监理', '造价控制'],
  market: ['市场推广', '客户拓展', '品牌运营', '数据分析'],
}

const initialThoughtLogs: Record<string, string[]> = {
  'cs-1': ['接收用户请求...', '解析意图: 工单查询', '检索知识库: 客服FAQ-工单查询.md (98%)', '匹配SLA服务标准...', '生成回复内容...'],
  'cs-2': ['接收用户请求...', '解析意图: 售后支持', '检索历史工单记录...', '匹配退换货政策...'],
  'cs-3': ['接收用户请求...', '解析意图: 投诉处理', '检索投诉处理流程...', '生成安抚方案...'],
  'hr-1': ['接收用户请求...', '解析意图: 招聘咨询', '检索岗位信息库...', '匹配候选人数据...'],
  'hr-2': ['接收用户请求...', '解析意图: 入职引导', '检索入职流程文档...', '生成引导步骤...'],
  'fin-1': ['接收用户请求...', '解析意图: 报销审批', '检索报销政策...', '校验发票信息...'],
  'fin-2': ['接收用户请求...', '解析意图: 报表分析', '拉取财务数据...', '生成分析报告...'],
  'admin-1': ['接收用户请求...', '解析意图: 会议安排', '检索会议室资源...', '检查日程冲突...'],
  'ops-1': ['接收用户请求...', '解析意图: 监控告警', '检索系统状态...', '分析异常指标...'],
  'ops-2': ['接收用户请求...', '解析意图: 故障排查', '检索日志记录...', '定位异常模块...'],
  'chairman-1': ['接收指令...', '分析会议议题...', '整理汇报材料...', '生成决策建议...'],
  'prod-1': ['接收生产请求...', '解析排程需求...', '检查物料库存...', '生成生产计划...'],
  'prod-2': ['监测锅炉温度...', '分析热效率曲线...', '调整燃烧参数...', '生成热工报告...'],
  'prod-3': ['接收技术问题...', '诊断设备故障...', '匹配解决方案...', '输出技术方案...'],
  'prod-4': ['巡检网络设备...', '检查带宽占用...', '分析安全日志...', '生成网络状态报告...'],
  'invest-1': ['接收分析请求...', '采集市场数据...', '建立估值模型...', '生成投资建议...'],
  'safety-1': ['启动安全巡检...', '检查传感器数据...', '分析环境指标...', '生成巡检报告...'],
  'legal-1': ['接收合同文件...', '解析条款内容...', '比对合规标准...', '生成审核意见...'],
  'construct-1': ['接收项目需求...', '制定施工方案...', '资源调配计算...', '生成进度计划...'],
  'market-1': ['获取市场数据...', '分析竞品动态...', '用户画像更新...', '生成营销策略...'],
}

const completedTasksData: Record<string, { name: string; time: string }[]> = {
  'cs-1': [{ name: '处理工单 #20458', time: '10:32' }, { name: '回复客户咨询 x3', time: '10:15' }, { name: '更新FAQ文档', time: '09:48' }],
  'cs-2': [{ name: '处理退货申请 #1204', time: '10:28' }, { name: '发送物流通知 x2', time: '09:55' }],
  'cs-3': [{ name: '处理投诉 #3312', time: '10:40' }, { name: '转交高级客服 x1', time: '10:10' }],
  'hr-1': [{ name: '筛选简历 x12', time: '10:25' }, { name: '发送面试邀请 x3', time: '09:50' }],
  'hr-2': [{ name: '引导新员工入职 x2', time: '10:00' }, { name: '更新员工手册', time: '09:30' }],
  'fin-1': [{ name: '审批报销单 x5', time: '10:20' }, { name: '生成月度报表', time: '09:45' }],
  'fin-2': [{ name: '对账完成 Q3', time: '10:05' }, { name: '预算分析报告', time: '09:30' }],
  'admin-1': [{ name: '安排周会 x2', time: '10:15' }, { name: '发布行政公告', time: '09:40' }],
  'ops-1': [{ name: '处理告警 x4', time: '10:35' }, { name: '巡检服务器集群', time: '09:50' }],
  'ops-2': [{ name: '修复登录异常', time: '10:30' }, { name: '重启缓存服务', time: '10:00' }],
  'chairman-1': [{ name: '整理周报材料', time: '10:45' }, { name: '安排董事会议', time: '10:00' }, { name: '审批公文 x3', time: '09:20' }],
  'prod-1': [{ name: '排产订单 #P-892', time: '10:30' }, { name: '质检报告审核', time: '09:50' }, { name: '设备巡检', time: '09:00' }],
  'prod-2': [{ name: '锅炉效率优化', time: '10:45' }, { name: '热力参数校准', time: '09:30' }],
  'prod-3': [{ name: '设备故障诊断 x4', time: '10:20' }, { name: '维修方案确认', time: '09:15' }],
  'prod-4': [{ name: '核心交换机巡检', time: '10:50' }, { name: '安全补丁更新', time: '09:40' }, { name: '带宽分析报告', time: '08:55' }],
  'invest-1': [{ name: '完成Q2投资报告', time: '11:00' }, { name: '项目尽调 #ID-023', time: '10:15' }],
  'safety-1': [{ name: '月度安全报告', time: '10:40' }, { name: '隐患整改跟踪 x3', time: '09:30' }],
  'legal-1': [{ name: '合同审核 x5', time: '10:50' }, { name: '合规检查表更新', time: '09:45' }],
  'construct-1': [{ name: '工地巡检记录', time: '10:20' }, { name: '施工进度更新', time: '09:10' }],
  'market-1': [{ name: '周报数据汇总', time: '10:55' }, { name: '竞品分析报告', time: '09:35' }, { name: '客户拜访记录 x2', time: '08:50' }],
}

const thoughtLogPool = [
  '分析用户语义...', '检索相关文档...', '匹配知识条目...', '计算置信度...', '优化回复策略...',
  '校验数据一致性...', '生成结构化输出...', '引用相关标准...', '交叉验证结果...', '补充上下文信息...',
]

interface Message {
  id: number
  role: 'user' | 'ai'
  content: string
  time: string
}

export default function EmployeeChat() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const deptId = searchParams.get('dept') || 'cs'
  const aiId = searchParams.get('ai') || 'cs-1'
  const profile = aiProfiles[aiId] || { name: 'AI 员工', icon: '🤖', model: 'GPT-4o', username: 'unknown', dept: 'cs' }
  const deptName = deptNames[deptId] || '部门'
  const skills = deptSkills[profile.dept] || []
  const thoughtLogs0 = initialThoughtLogs[aiId] || ['初始化...']
  const completedTasks = completedTasksData[aiId] || []

  const [messages, setMessages] = useState<Message[]>([
    { id: 1, role: 'ai', content: `您好！我是${profile.name}，来自${deptName}。请问有什么可以帮您的？`, time: getCurrentTime() },
  ])
  const [input, setInput] = useState('')
  const [showPanel, setShowPanel] = useState(true)
  const [taskExpanded, setTaskExpanded] = useState(true)
  const [completedExpanded, setCompletedExpanded] = useState(true)
  const [thoughtLogs, setThoughtLogs] = useState<string[]>(thoughtLogs0)
  const chatEndRef = useRef<HTMLDivElement>(null)
  const thoughtEndRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (taskExpanded) {
      intervalRef.current = setInterval(() => {
        const next = thoughtLogPool[Math.floor(Math.random() * thoughtLogPool.length)]
        setThoughtLogs((prev) => [...prev, next])
      }, 4000)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [taskExpanded])

  useEffect(() => {
    if (taskExpanded) {
      thoughtEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [thoughtLogs, taskExpanded])

  const handleSend = useCallback(() => {
    if (!input.trim()) return
    const time = getCurrentTime()
    const userMsg: Message = { id: Date.now(), role: 'user', content: input.trim(), time }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTimeout(() => {
      const aiMsg: Message = {
        id: Date.now() + 1,
        role: 'ai',
        content: '我已收到您的消息，正在处理中...',
        time: getCurrentTime(),
      }
      setMessages((prev) => [...prev, aiMsg])
    }, 600)
  }, [input])

  return (
    <div className="empchat-page">
      <div className="empchat-left">
        <div className="empchat-topbar">
          <div className="empchat-topbar-left">
            <button className="empchat-back" onClick={() => navigate(`/employees?dept=${deptId}`)} title="返回部门">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4L6 9l5 5" />
              </svg>
            </button>
            <div className="empchat-ai-avatar">{profile.icon}</div>
            <div className="empchat-ai-info">
              <div className="empchat-ai-name">
                {profile.name}
                <span className="empchat-username">@{profile.username}</span>
              </div>
              <div className="empchat-ai-dept">{deptName} · {profile.model}</div>
            </div>
          </div>
          <div className="empchat-topbar-actions">
            <button className={`chat-action-btn${showPanel ? ' active' : ''}`} title="工作面板" onClick={() => setShowPanel(!showPanel)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="1" width="5.5" height="14" rx="1" /><rect x="9.5" y="1" width="5.5" height="14" rx="1" />
              </svg>
            </button>
          </div>
        </div>

        <div className="empchat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`empchat-msg ${msg.role}`}>
              {msg.role === 'ai' && <div className="empchat-msg-avatar">{profile.icon}</div>}
              <div className="empchat-msg-bubble">{msg.content}</div>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="empchat-input-area">
          <input
            type="text"
            className="empchat-input"
            placeholder={`向 ${profile.name} 发送消息...`}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
          />
          <button className="empchat-send" onClick={handleSend} disabled={!input.trim()}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 8l12-6-5 14-3-6-6-3z" />
            </svg>
          </button>
        </div>
      </div>

      {showPanel && (
        <div className="chat-right">
          <div className="panel-section">
            <div className="panel-title">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="5.5" /><path d="M7 4v3l2 1" /></svg>
              意图识别
            </div>
            <div className="panel-tags">
              <span className="panel-tag primary">工单查询</span>
              <span className="panel-tag">数据统计</span>
              <span className="panel-tag">状态检查</span>
            </div>
          </div>

          <div className="panel-section">
            <div className="panel-title">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 1v2m0 8v2M1 7h2m8 0h2" /><circle cx="7" cy="7" r="3" /></svg>
              情绪分析
            </div>
            <div className="panel-meter">
              <div className="panel-meter-label">
                <span>中性</span>
                <span>置信度 92%</span>
              </div>
              <div className="panel-meter-bar">
                <div className="panel-meter-fill" style={{ width: '92%' }} />
              </div>
            </div>
          </div>

          <div className="panel-section">
            <div className="panel-title collapsible" onClick={() => setTaskExpanded(!taskExpanded)}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="1" width="12" height="12" rx="2" /><path d="M5 7l2 2 4-4" /></svg>
              当前任务
              <svg className={`collapse-arrow${taskExpanded ? ' expanded' : ''}`} width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5l3 3 3-3" />
              </svg>
            </div>
            {taskExpanded && (
              <div className="panel-task">
                <div className="panel-task-name">查询工单数据</div>
                <div className="panel-task-steps">
                  <div className="panel-step done"><span className="step-dot" /><span>接收请求</span></div>
                  <div className="panel-step done"><span className="step-dot" /><span>意图解析</span></div>
                  <div className="panel-step done"><span className="step-dot" /><span>检索知识库</span></div>
                  <div className="panel-step active"><span className="step-dot" /><span>生成回复</span></div>
                </div>
                <div className="thought-chain">
                  <div className="thought-chain-title">思维链</div>
                  <div className="thought-chain-logs">
                    {thoughtLogs.map((log, i) => (
                      <div key={i} className="thought-log">
                        <span className="thought-log-dot" />
                        <span className="thought-log-text">{log}</span>
                      </div>
                    ))}
                    <div ref={thoughtEndRef} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="panel-section">
            <div className="panel-title collapsible" onClick={() => setCompletedExpanded(!completedExpanded)}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 2h10v10H2z" /><path d="M5 7l2 2 4-4" /></svg>
              已完成任务
              <svg className={`collapse-arrow${completedExpanded ? ' expanded' : ''}`} width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5l3 3 3-3" />
              </svg>
            </div>
            {completedExpanded && (
              <div className="completed-tasks">
                {completedTasks.map((t, i) => (
                  <div key={i} className="completed-task">
                    <span className="completed-task-name">{t.name}</span>
                    <span className="completed-task-time">{t.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="panel-section">
            <div className="panel-title">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 2h10v10H2z" /><path d="M2 5h10M5 2v10" /></svg>
              部门技能
            </div>
            <div className="panel-tags">
              {skills.map((s) => (
                <span key={s} className="panel-tag">{s}</span>
              ))}
            </div>
          </div>

          <div className="panel-actions">
            <button className="btn btn-outline panel-btn">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M7 1v12M1 7h12" /></svg>
              转交人工
            </button>
            <button className="btn btn-outline panel-btn">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M1 10l4 3 8-12" /></svg>
              Escalate
            </button>
            <button className="btn btn-outline panel-btn">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="1" y="1" width="12" height="12" rx="2" /><path d="M5 7l2 2 4-4" /></svg>
              生成工单
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function getCurrentTime() {
  const d = new Date()
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}
