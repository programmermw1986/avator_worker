import './Analytics.css'

const todayStats = [
  { label: '今日处理任务', value: '374', change: '+12%', up: true },
  { label: 'AI 满意度', value: '96.8%', change: '+0.3%', up: true },
  { label: '平均响应时长', value: '1.2s', change: '-0.1s', up: true },
  { label: '异常告警', value: '3', change: '+1', up: false },
]

const metrics = [
  { label: '平均响应时长', value: '1.2s', trend: '-8%', up: true, icon: '⚡' },
  { label: '解决率', value: '94.5%', trend: '+2.3%', up: true, icon: '✅' },
  { label: '转接率', value: '5.2%', trend: '-1.1%', up: true, icon: '🔄' },
  { label: '客户满意度', value: '96.8%', trend: '+0.5%', up: true, icon: '⭐' },
]

const rankings = [
  { name: '客服 AI', tasks: 128, satisfaction: 96.8 },
  { name: '行政 AI', tasks: 89, satisfaction: 93.5 },
  { name: '运维 AI', tasks: 67, satisfaction: 94.8 },
  { name: 'HR AI', tasks: 56, satisfaction: 95.2 },
  { name: '财务 AI', tasks: 34, satisfaction: 97.1 },
]

const hotWords = [
  { word: '退款', size: 24, opacity: 0.9 },
  { word: '入职', size: 18, opacity: 0.7 },
  { word: '报销', size: 22, opacity: 0.85 },
  { word: '会议室', size: 16, opacity: 0.65 },
  { word: 'CPU告警', size: 20, opacity: 0.8 },
  { word: '考勤', size: 26, opacity: 0.95 },
  { word: '工单', size: 28, opacity: 1.0 },
  { word: '预算', size: 17, opacity: 0.68 },
  { word: '部署', size: 19, opacity: 0.75 },
  { word: '投诉', size: 21, opacity: 0.82 },
  { word: '培训', size: 15, opacity: 0.6 },
  { word: '合同', size: 14, opacity: 0.55 },
]

export default function Analytics() {
  return (
    <div className="analytics-page">
      <header className="page-header">
        <div>
          <h1>数据看板</h1>
          <p className="page-desc">今日 AI 工作概览 · 效率与质量分析</p>
        </div>
        <div className="page-header-actions">
          <select className="analytics-period">
            <option>今日</option>
            <option>本周</option>
            <option>本月</option>
            <option>自定义</option>
          </select>
          <button className="btn btn-outline">导出报表</button>
        </div>
      </header>

      <div className="analytics-today">
        <h3 className="analytics-section-title">今日工作概览</h3>
        <div className="analytics-today-grid">
          {todayStats.map((s) => (
            <div key={s.label} className="today-card">
              <div className="today-label">{s.label}</div>
              <div className="today-value">{s.value}</div>
              <div className={`today-change${s.up ? ' up' : ' down'}`}>
                {s.change}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="analytics-metrics">
        {metrics.map((m) => (
          <div key={m.label} className="metric-card">
            <div className="metric-icon">{m.icon}</div>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
            <div className={`metric-trend${m.up ? ' up' : ' down'}`}>{m.trend}</div>
          </div>
        ))}
      </div>

      <div className="analytics-grid">
        <div className="analytics-chart-card">
          <h3>工作量趋势</h3>
          <div className="chart-placeholder">
            <div className="chart-bars">
              {[65, 80, 45, 90, 70, 85, 55, 95, 75, 60, 88, 72].map((h, i) => (
                <div key={i} className="chart-bar" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="chart-labels">
              {['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'].map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="analytics-chart-card">
          <h3>工作量排行</h3>
          <div className="rankings">
            {rankings.map((r, i) => (
              <div key={r.name} className="ranking-item">
                <span className="ranking-pos">{i + 1}</span>
                <span className="ranking-name">{r.name}</span>
                <div className="ranking-bar-wrap">
                  <div className="ranking-bar" style={{ width: `${(r.tasks / 128) * 100}%` }} />
                </div>
                <span className="ranking-tasks">{r.tasks}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="analytics-grid two-col">
        <div className="analytics-chart-card">
          <h3>热点问题词云</h3>
          <div className="word-cloud">
            {hotWords.map((item) => (
              <span key={item.word} className="word-cloud-item" style={{ fontSize: `${item.size}px`, opacity: item.opacity }}>
                {item.word}
              </span>
            ))}
          </div>
        </div>

        <div className="analytics-chart-card">
          <h3>用户情绪统计</h3>
          <div className="emotion-stats">
            <div className="emotion-item">
              <span className="emotion-label">😊 满意</span>
              <div className="emotion-bar-wrap"><div className="emotion-bar" style={{ width: '72%', background: 'var(--success)' }} /></div>
              <span className="emotion-pct">72%</span>
            </div>
            <div className="emotion-item">
              <span className="emotion-label">😐 中性</span>
              <div className="emotion-bar-wrap"><div className="emotion-bar" style={{ width: '20%', background: 'var(--accent)' }} /></div>
              <span className="emotion-pct">20%</span>
            </div>
            <div className="emotion-item">
              <span className="emotion-label">😟 不满</span>
              <div className="emotion-bar-wrap"><div className="emotion-bar" style={{ width: '6%', background: 'var(--warning)' }} /></div>
              <span className="emotion-pct">6%</span>
            </div>
            <div className="emotion-item">
              <span className="emotion-label">😡 愤怒</span>
              <div className="emotion-bar-wrap"><div className="emotion-bar" style={{ width: '2%', background: 'var(--danger)' }} /></div>
              <span className="emotion-pct">2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
