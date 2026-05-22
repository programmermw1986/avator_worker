import { useState } from 'react'
import './FloatingAI.css'

export default function FloatingAI() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        className={`floating-ai${open ? ' active' : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="AI 助手"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={open ? 'var(--accent)' : 'white'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {open ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </>
          )}
        </svg>
      </button>

      {open && (
        <div className="floating-ai-panel">
          <div className="floating-ai-header">
            <div className="floating-ai-title">
              <div className="floating-ai-dot" />
              AI 助手
            </div>
            <span className="floating-ai-hint">随时为您服务</span>
          </div>
          <div className="floating-ai-body">
            <div className="floating-ai-welcome">
              <p>您好！我是 AI 助手，有什么可以帮您的？</p>
            </div>
            <div className="floating-ai-quick">
              <button className="floating-ai-chip">新建对话</button>
              <button className="floating-ai-chip">派任务</button>
              <button className="floating-ai-chip">查看工单</button>
              <button className="floating-ai-chip">训练 AI</button>
            </div>
          </div>
          <div className="floating-ai-input-area">
            <input type="text" className="floating-ai-input" placeholder="输入消息..." />
            <button className="floating-ai-send" aria-label="发送">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 8l12-6-5 12-2-5-5-2z" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
