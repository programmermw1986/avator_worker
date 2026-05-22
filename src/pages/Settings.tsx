import './Settings.css'

export default function Settings() {
  return (
    <div className="settings-page">
      <header className="page-header">
        <div>
          <h1>系统设置</h1>
          <p className="page-desc">配置平台参数、权限和模型</p>
        </div>
      </header>

      <div className="settings-sections">
        <div className="settings-card">
          <h3>基本设置</h3>
          <div className="settings-form">
            <div className="form-group">
              <label>平台名称</label>
              <input type="text" className="form-input" defaultValue="AI 员工平台" />
            </div>
            <div className="form-group">
              <label>默认大模型</label>
              <select className="form-select">
                <option>GPT-4o</option>
                <option>Claude-3.5</option>
                <option>GLM-4</option>
                <option>Qwen-Max</option>
              </select>
            </div>
            <div className="form-group">
              <label>最大对话轮次</label>
              <input type="number" className="form-input" defaultValue={50} />
            </div>
          </div>
        </div>

        <div className="settings-card">
          <h3>权限管理</h3>
          <div className="settings-table">
            <div className="settings-table-header">
              <span>角色</span>
              <span>AI 对话</span>
              <span>配置训练</span>
              <span>数据监控</span>
              <span>系统管理</span>
            </div>
            <div className="settings-table-row">
              <span className="role-name">超级管理员</span>
              <span className="perm-check on">✓</span>
              <span className="perm-check on">✓</span>
              <span className="perm-check on">✓</span>
              <span className="perm-check on">✓</span>
            </div>
            <div className="settings-table-row">
              <span className="role-name">部门管理员</span>
              <span className="perm-check on">✓</span>
              <span className="perm-check on">✓</span>
              <span className="perm-check on">✓</span>
              <span className="perm-check off">—</span>
            </div>
            <div className="settings-table-row">
              <span className="role-name">普通员工</span>
              <span className="perm-check on">✓</span>
              <span className="perm-check off">—</span>
              <span className="perm-check off">—</span>
              <span className="perm-check off">—</span>
            </div>
          </div>
        </div>

        <div className="settings-card">
          <h3>通知与告警</h3>
          <div className="settings-form">
            <div className="form-group inline">
              <div>
                <div className="form-label">异常告警通知</div>
                <div className="form-hint">AI 处理异常时自动通知管理员</div>
              </div>
              <div className="toggle on"><div className="toggle-dot" /></div>
            </div>
            <div className="form-group inline">
              <div>
                <div className="form-label">转人工提醒</div>
                <div className="form-hint">AI 转交人工时发送通知</div>
              </div>
              <div className="toggle on"><div className="toggle-dot" /></div>
            </div>
            <div className="form-group inline">
              <div>
                <div className="form-label">每日工作日报</div>
                <div className="form-hint">每日 18:00 发送 AI 工作汇总</div>
              </div>
              <div className="toggle"><div className="toggle-dot" /></div>
            </div>
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn btn-primary">保存设置</button>
          <button className="btn btn-outline">重置</button>
        </div>
      </div>
    </div>
  )
}
