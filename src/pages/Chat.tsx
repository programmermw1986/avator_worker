import { useState, useRef, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import './Chat.css'

const aiList = [
  { id: 'cs', name: '客服 AI', icon: '🎧', status: '在线' },
  { id: 'hr', name: 'HR AI', icon: '👥', status: '在线' },
  { id: 'fin', name: '财务 AI', icon: '💰', status: '在线' },
  { id: 'admin', name: '行政 AI', icon: '📋', status: '忙碌' },
  { id: 'ops', name: '运维 AI', icon: '🔧', status: '在线' },
]

interface Message {
  id: number
  role: 'user' | 'ai'
  content: string
  time: string
}

const initialMessages: Message[] = [
  { id: 1, role: 'ai', content: '您好！我是客服 AI，很高兴为您服务。请问有什么可以帮您的？', time: '10:30' },
  { id: 2, role: 'user', content: '我想查看最近的工单处理情况', time: '10:31' },
  { id: 3, role: 'ai', content: '好的，我正在为您查询最近 7 天的工单数据...\n\n📊 **工单概览**\n- 总工单数：156\n- 已完成：132 (84.6%)\n- 处理中：18 (11.5%)\n- 异常：6 (3.8%)\n\n整体解决率较上周提升 2.3%，表现良好。需要查看详细报表吗？', time: '10:31' },
]

export default function Chat() {
  const [searchParams] = useSearchParams()
  const aiId = searchParams.get('ai') || 'cs'
  const currentAI = aiList.find((a) => a.id === aiId) || aiList[0]
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')
  const [showPanel, setShowPanel] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return
    const now = new Date()
    const time = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`
    const userMsg: Message = { id: Date.now(), role: 'user', content: input.trim(), time }
    const aiMsg: Message = {
      id: Date.now() + 1,
      role: 'ai',
      content: '我已收到您的消息，正在处理中...',
      time,
    }
    setMessages((prev) => [...prev, userMsg, aiMsg])
    setInput('')
  }

  return (
    <div className="chat-page">
      <div className="chat-left">
        <div className="chat-topbar">
          <div className="chat-topbar-left">
            <div className="chat-ai-avatar">{currentAI.icon}</div>
            <div className="chat-ai-info">
              <div className="chat-ai-name">
                {currentAI.name}
                <span className={`ai-status ${currentAI.status === '在线' ? 'online' : 'busy'}`}>
                  {currentAI.status}
                </span>
              </div>
              <div className="chat-ai-model">GPT-4o · 知识库 v2.3</div>
            </div>
          </div>
          <div className="chat-topbar-actions">
            <select className="chat-ai-select" value={aiId} onChange={(e) => {
              const url = new URL(window.location.href)
              url.searchParams.set('ai', e.target.value)
              window.history.pushState({}, '', url.toString())
              window.location.reload()
            }}>
              {aiList.map((ai) => (
                <option key={ai.id} value={ai.id}>{ai.icon} {ai.name}</option>
              ))}
            </select>
            <button className="chat-action-btn" title="历史记录">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="8" r="6.5" /><path d="M8 4v4l2.5 1.5" />
              </svg>
            </button>
            <button className="chat-action-btn" title="导出对话">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 11v2a1 1 0 001 1h10a1 1 0 001-1v-2M8 2v9M5 5l3-3 3 3" />
              </svg>
            </button>
            <button className={`chat-action-btn${showPanel ? ' active' : ''}`} title="工作面板" onClick={() => setShowPanel(!showPanel)}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="1" y="1" width="5.5" height="14" rx="1" /><rect x="9.5" y="1" width="5.5" height="14" rx="1" />
              </svg>
            </button>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-message ${msg.role}`}>
              {msg.role === 'ai' && <div className="chat-msg-avatar">{currentAI.icon}</div>}
              <div className="chat-msg-body">
                <div className="chat-msg-content">
                  {msg.content.split('\n').map((line, i) => (
                    <span key={i}>
                      {line.replace(/\*\*(.*?)\*\*/g, '$1')}
                      {i < msg.content.split('\n').length - 1 && <br />}
                    </span>
                  ))}
                </div>
                <div className="chat-msg-time">{msg.time}</div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <div className="chat-input-quick">
            <button className="chat-quick-btn">查询工单</button>
            <button className="chat-quick-btn">生成报表</button>
            <button className="chat-quick-btn">转交人工</button>
          </div>
          <div className="chat-input-row">
            <button className="chat-attach-btn" title="上传附件">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 9l-6.6 6.6a4 4 0 01-5.66-5.66L10.3 3.4a2.67 2.67 0 013.77 3.77L7.5 13.73a1.33 1.33 0 01-1.88-1.88L11.5 6" />
              </svg>
            </button>
            <input
              type="text"
              className="chat-input"
              placeholder="输入消息，或使用快捷指令..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            />
            <button className="chat-send-btn" onClick={handleSend} disabled={!input.trim()}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 9l14-7-5 14-3-6-6-3z" />
              </svg>
            </button>
          </div>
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
            <div className="panel-title">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 2h10v10H2z" /><path d="M2 5h10M5 2v10" /></svg>
              知识库引用
            </div>
            <div className="panel-references">
              <div className="panel-ref">
                <div className="panel-ref-name">客服FAQ-工单查询.md</div>
                <div className="panel-ref-match">匹配度 98%</div>
              </div>
              <div className="panel-ref">
                <div className="panel-ref-name">运营数据周报.xlsx</div>
                <div className="panel-ref-match">匹配度 85%</div>
              </div>
              <div className="panel-ref">
                <div className="panel-ref-name">SLA 服务标准.pdf</div>
                <div className="panel-ref-match">匹配度 72%</div>
              </div>
            </div>
          </div>

          <div className="panel-section">
            <div className="panel-title">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="1" width="12" height="12" rx="2" /><path d="M5 7l2 2 4-4" /></svg>
              当前任务
            </div>
            <div className="panel-task">
              <div className="panel-task-name">查询工单数据</div>
              <div className="panel-task-steps">
                <div className="panel-step done">
                  <span className="step-dot" />
                  <span>接收请求</span>
                </div>
                <div className="panel-step done">
                  <span className="step-dot" />
                  <span>意图解析</span>
                </div>
                <div className="panel-step done">
                  <span className="step-dot" />
                  <span>检索知识库</span>
                </div>
                <div className="panel-step active">
                  <span className="step-dot" />
                  <span>生成回复</span>
                </div>
              </div>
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
