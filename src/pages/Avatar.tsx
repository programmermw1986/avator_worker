import { useState, useRef, useEffect } from 'react'
import './Avatar.css'

export default function Avatar() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([
    { role: 'ai', content: '您好！欢迎来到 AI 员工平台，我是朝阳小智，请问有什么可以帮您的？' },
  ])
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true
      videoRef.current.play().catch(() => {})
    }
    const handler = () => {
      if (videoRef.current) {
        videoRef.current.muted = false
        setMuted(false)
      }
    }
    document.addEventListener('click', handler, { once: true })
    document.addEventListener('touchstart', handler, { once: true })
    return () => {
      document.removeEventListener('click', handler)
      document.removeEventListener('touchstart', handler)
    }
  }, [])

  const toggleSound = () => {
    if (videoRef.current) {
      const next = !videoRef.current.muted
      videoRef.current.muted = next
      setMuted(next)
    }
  }

  const handleSend = () => {
    if (!chatInput.trim()) return
    setChatMessages((prev) => [...prev, { role: 'user', content: chatInput.trim() }])
    setChatInput('')
    setTimeout(() => {
      setChatMessages((prev) => [...prev, { role: 'ai', content: '已收到您的消息，正在为您处理...' }])
    }, 600)
  }

  return (
    <div className="avatar-page">
      <header className="avatar-header">
        <div className="avatar-header-left">
          <h1>朝阳小智</h1>
          <p className="page-desc">AI 数字人形象展示</p>
        </div>
      </header>
      <div className="reception-layout">
        <div className="reception-avatar-area">
          <div className="reception-stage">
            <video
              ref={videoRef}
              className="avatar-video"
              src="/resource/cyxz.mp4"
              autoPlay
              loop
              playsInline
            />
            <button className="avatar-sound-btn" onClick={toggleSound}>
              {muted ? (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 7v4h3l4 4V3L4 7H1zM15 6.5a4.5 4.5 0 010 5M13.5 9h.5" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 7v4h3l4 4V3L4 7H1zM12 6l4 6M16 6l-4 6" /></svg>
              )}
            </button>
          </div>
        </div>
        <div className="reception-chat">
          <div className="reception-chat-header">
            <h3>对话区</h3>
            <div className="reception-chat-status">
              <span className="reception-status-dot" />
              在线接待中
            </div>
          </div>
          <div className="reception-chat-messages">
            {chatMessages.map((msg, i) => (
              <div key={i} className={`reception-msg ${msg.role}`}>
                {msg.role === 'ai' && <div className="reception-msg-avatar">🤖</div>}
                <div className="reception-msg-bubble">{msg.content}</div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="reception-chat-input">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="输入消息与朝阳小智对话..."
            />
            <button className="reception-send-btn" onClick={handleSend}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 8l12-6-5 14-3-6-6-3z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
