import { useState, useEffect, useCallback } from 'react'
import './DigitalHuman.css'

type Expression = 'neutral' | 'happy' | 'thinking' | 'speaking'
type Pose = 'front' | 'left' | 'right'

interface DigitalHumanProps {
  name?: string
  speaking?: boolean
  expression?: Expression
  pose?: Pose
  size?: 'sm' | 'md' | 'lg'
}

export default function DigitalHuman({
  name = 'AI 小助手',
  speaking = false,
  expression: expressionProp = 'neutral',
  pose = 'front',
  size = 'md',
}: DigitalHumanProps) {
  const [mouthTick, setMouthTick] = useState(false)
  const [blinkState, setBlinkState] = useState(false)
  const [manualExpression, setManualExpression] = useState<Expression | null>(null)
  const [breathOffset, setBreathOffset] = useState(0)

  const expression: Expression = manualExpression ?? (speaking ? 'speaking' : expressionProp)
  const mouthOpen = speaking && mouthTick

  useEffect(() => {
    const interval = setInterval(() => {
      setMouthTick((prev) => !prev)
    }, 180)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (blinkState) return
    const blinkTimeout = setTimeout(() => {
      setBlinkState(true)
      setTimeout(() => setBlinkState(false), 150)
    }, 3000 + Math.random() * 2000)
    return () => clearTimeout(blinkTimeout)
  }, [blinkState])

  useEffect(() => {
    const breathInterval = setInterval(() => {
      setBreathOffset((prev) => (prev === 0 ? 2 : 0))
    }, 2500)
    return () => clearInterval(breathInterval)
  }, [])

  const handleExpressionChange = useCallback((expr: Expression) => {
    setManualExpression((prev) => (prev === expr ? null : expr))
  }, [])

  const getMouthPath = () => {
    switch (expression) {
      case 'happy': return mouthOpen ? 'M-6 0 Q0 8 6 0' : 'M-5 1 Q0 5 5 1'
      case 'speaking': return mouthOpen ? 'M-5 -2 Q0 6 5 -2' : 'M-4 0 Q0 2 4 0'
      case 'thinking': return 'M-3 1 Q0 3 3 1'
      default: return mouthOpen ? 'M-4 -1 Q0 4 4 -1' : 'M-4 1 Q0 1 4 1'
    }
  }

  const getBrowOffset = () => {
    switch (expression) {
      case 'thinking': return -3
      case 'happy': return -1
      default: return 0
    }
  }

  const poseOffset = pose === 'left' ? -15 : pose === 'right' ? 15 : 0

  return (
    <div className={`digital-human dh-${size}`}>
      <div className="dh-glow" />
      <div className="dh-scene" style={{ transform: `translateY(${breathOffset}px)` }}>
        <svg
          className="dh-body"
          viewBox="0 0 200 300"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--accent)" />
              <stop offset="100%" stopColor="var(--purple)" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fde8d8" />
              <stop offset="100%" stopColor="#f5d0b8" />
            </linearGradient>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.15" />
            </filter>
            <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2d1b69" />
              <stop offset="100%" stopColor="#4a2c8a" />
            </linearGradient>
          </defs>

          <g transform={`translate(${poseOffset}, 0)`}>
            <ellipse cx="100" cy="290" rx="50" ry="10" fill="rgba(0,0,0,0.06)" />

            <path d="M60 170 Q60 260 75 280 L125 280 Q140 260 140 170" fill="url(#bodyGrad)" filter="url(#shadow)" />

            <rect x="70" y="180" width="20" height="50" rx="10" fill="url(#skinGrad)" />
            <rect x="110" y="180" width="20" height="50" rx="10" fill="url(#skinGrad)" />

            <ellipse cx="100" cy="110" rx="48" ry="55" fill="url(#skinGrad)" filter="url(#shadow)" />

            <path d="M52 95 Q52 45 100 40 Q148 45 148 95 Q145 65 100 60 Q55 65 52 95Z" fill="url(#hairGrad)" />
            <path d="M52 95 Q48 110 50 130 Q52 115 55 100Z" fill="url(#hairGrad)" />
            <path d="M148 95 Q152 110 150 130 Q148 115 145 100Z" fill="url(#hairGrad)" />

            <ellipse cx="100" cy="168" rx="8" ry="3" fill="#f0b8a0" opacity="0.5" />

            <g transform="translate(80, 95)">
              <ellipse cx="0" cy="0" rx="9" ry={blinkState ? 1 : 10} fill="white" />
              {!blinkState && <ellipse cx="0" cy="1" rx="5" ry="5" fill="#1a2332" />}
              {!blinkState && <ellipse cx="1" cy="0" rx="2" ry="2" fill="white" opacity="0.7" />}
            </g>
            <g transform="translate(120, 95)">
              <ellipse cx="0" cy="0" rx="9" ry={blinkState ? 1 : 10} fill="white" />
              {!blinkState && <ellipse cx="0" cy="1" rx="5" ry="5" fill="#1a2332" />}
              {!blinkState && <ellipse cx="1" cy="0" rx="2" ry="2" fill="white" opacity="0.7" />}
            </g>

            <g transform="translate(72, 83)">
              <path d={`M0 ${getBrowOffset()} Q5 ${getBrowOffset() - 3} 10 ${getBrowOffset()}`} stroke="#2d1b69" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            </g>
            <g transform="translate(118, 83)">
              <path d={`M0 ${getBrowOffset()} Q5 ${getBrowOffset() - 3} 10 ${getBrowOffset()}`} stroke="#2d1b69" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            </g>

            <g transform="translate(100, 138)">
              <path d={getMouthPath()} stroke="#e07060" strokeWidth="2" fill={mouthOpen || expression === 'happy' ? 'rgba(224,112,96,0.3)' : 'none'} strokeLinecap="round" />
            </g>

            {expression === 'happy' && (
              <>
                <ellipse cx="72" cy="128" rx="6" ry="3" fill="rgba(255,150,150,0.3)" />
                <ellipse cx="128" cy="128" rx="6" ry="3" fill="rgba(255,150,150,0.3)" />
              </>
            )}

            <path d="M60 170 L58 165 Q60 168 62 165 L60 170" fill="var(--accent)" opacity="0.6" />
            <path d="M140 170 L138 165 Q140 168 142 165 L140 170" fill="var(--accent)" opacity="0.6" />
          </g>
        </svg>

        <div className={`dh-status-indicator${speaking ? ' speaking' : ''}`}>
          <span className="dh-status-dot" />
          {speaking ? '播报中' : '待命中'}
        </div>
      </div>

      <div className="dh-name">{name}</div>

      <div className="dh-expression-controls">
        <button className={`dh-expr-btn${expression === 'neutral' ? ' active' : ''}`} onClick={() => handleExpressionChange('neutral')} title="平静">
          😐
        </button>
        <button className={`dh-expr-btn${expression === 'happy' ? ' active' : ''}`} onClick={() => handleExpressionChange('happy')} title="开心">
          😊
        </button>
        <button className={`dh-expr-btn${expression === 'thinking' ? ' active' : ''}`} onClick={() => handleExpressionChange('thinking')} title="思考">
          🤔
        </button>
        <button className={`dh-expr-btn${expression === 'speaking' ? ' active' : ''}`} onClick={() => handleExpressionChange('speaking')} title="播报">
          🗣️
        </button>
      </div>
    </div>
  )
}
