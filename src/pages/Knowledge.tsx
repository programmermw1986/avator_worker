import { useState, useRef, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import './Knowledge.css'

type Tab = 'kb' | 'db' | 'storage' | 'api'

const categories = [
  { name: '客服知识库', docs: 128, updated: '2026-05-14', status: '已发布', icon: '🎧' },
  { name: 'HR政策库', docs: 86, updated: '2026-05-13', status: '已发布', icon: '👥' },
  { name: '财务规范库', docs: 54, updated: '2026-05-12', status: '已发布', icon: '💰' },
  { name: '行政流程库', docs: 67, updated: '2026-05-10', status: '更新中', icon: '📋' },
  { name: '运维手册库', docs: 93, updated: '2026-05-14', status: '已发布', icon: '🔧' },
  { name: '产品文档库', docs: 45, updated: '2026-05-08', status: '已发布', icon: '📦' },
]

const recentDocs = [
  { name: '退款流程FAQ_v3.md', kb: '客服知识库', time: '10分钟前' },
  { name: '2026年考勤制度.pdf', kb: 'HR政策库', time: '2小时前' },
  { name: 'Q2预算分配表.xlsx', kb: '财务规范库', time: '4小时前' },
  { name: '新办公区预约流程.docx', kb: '行政流程库', time: '昨天' },
]

const databases = [
  { id: 'mysql', name: 'MySQL', version: '8.0', icon: '🐬', status: '已连接', host: '10.0.1.20:3306', db: 'ai_customer', tables: 24, records: '1.2M' },
  { id: 'pgsql', name: 'PostgreSQL', version: '16', icon: '🐘', status: '已连接', host: '10.0.1.21:5432', db: 'ai_hr', tables: 18, records: '860K' },
  { id: 'mongo', name: 'MongoDB', version: '7.0', icon: '🍃', status: '已连接', host: '10.0.1.22:27017', db: 'ai_docs', tables: 12, records: '3.4M' },
  { id: 'redis', name: 'Redis', version: '7.2', icon: '🔴', status: '已连接', host: '10.0.1.23:6379', db: 'db0', tables: 1, records: '520K' },
  { id: 'clickhouse', name: 'ClickHouse', version: '24.3', icon: '⚡', status: '待配置', host: '-', db: '-', tables: 0, records: '-' },
  { id: 'es', name: 'Elasticsearch', version: '8.13', icon: '🔍', status: '已连接', host: '10.0.1.25:9200', db: 'ai_search', tables: 8, records: '5.6M' },
]

const storageServices = [
  { id: 's3', name: 'AWS S3', icon: '🪣', status: '已接入', bucket: 'ai-workspace-prod', region: 'ap-east-1', size: '128 GB', objects: 12480 },
  { id: 'oss', name: '阿里云 OSS', icon: '☁️', status: '已接入', bucket: 'ai-assets-cn', region: 'cn-hangzhou', size: '86 GB', objects: 8930 },
  { id: 'cos', name: '腾讯云 COS', icon: '🌩️', status: '已接入', bucket: 'ai-data-backup', region: 'ap-guangzhou', size: '42 GB', objects: 3210 },
  { id: 'minio', name: 'MinIO', icon: '📦', status: '已接入', bucket: 'ai-local-cache', region: '内网', size: '210 GB', objects: 28400 },
  { id: 'gcs', name: 'Google Cloud Storage', icon: '🌐', status: '待配置', bucket: '-', region: '-', size: '-', objects: 0 },
]

interface ApiEndpoint {
  id: string
  name: string
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  path: string
  description: string
  source: string
}

const apiEndpoints: ApiEndpoint[] = [
  { id: 'api-1', name: '获取客户列表', method: 'GET', path: '/api/v1/customers', description: '分页查询客户信息，支持筛选和排序', source: 'CRM系统' },
  { id: 'api-2', name: '创建工单', method: 'POST', path: '/api/v1/tickets', description: '创建新的服务工单，自动分配处理人', source: '工单系统' },
  { id: 'api-3', name: '查询员工信息', method: 'GET', path: '/api/v1/employees/:id', description: '根据ID获取员工详细资料', source: 'HR系统' },
  { id: 'api-4', name: '提交报销', method: 'POST', path: '/api/v1/expenses', description: '提交报销申请，触发审批流程', source: '财务系统' },
  { id: 'api-5', name: '获取监控指标', method: 'GET', path: '/api/v1/metrics', description: '获取服务器实时监控数据和告警信息', source: '运维平台' },
  { id: 'api-6', name: '更新知识文档', method: 'PUT', path: '/api/v1/kb/docs/:id', description: '更新知识库文档内容和元信息', source: '知识库' },
  { id: 'api-7', name: '发送通知', method: 'POST', path: '/api/v1/notifications', description: '向指定用户或群组发送消息通知', source: '消息中心' },
  { id: 'api-8', name: '删除缓存', method: 'DELETE', path: '/api/v1/cache/:key', description: '清除指定键的缓存数据', source: '缓存服务' },
]

const sampleLogMessages = [
  '{"code":200,"data":{"id":10234,"name":"张明","dept":"客服部","status":"active"}}',
  '{"code":200,"data":{"id":10235,"name":"李芳","dept":"HR部","status":"active"}}',
  '{"code":200,"data":{"ticket_id":"T-20458","subject":"退款咨询","priority":"high"}}',
  '{"code":200,"data":{"metric":"cpu_usage","value":"67.2%","host":"node-03"}}',
  '{"code":200,"data":{"metric":"mem_usage","value":"82.1%","host":"node-03"}}',
  '{"code":201,"data":{"expense_id":"EXP-892","amount":1250.00,"status":"pending"}}',
  '{"code":200,"data":{"notification_id":"N-3341","channel":"wecom","sent":true}}',
  '{"code":204,"message":"Cache cleared successfully","key":"user_profile_10234"}',
  '{"code":200,"data":{"doc_id":"KB-0089","title":"退款流程FAQ","version":"v3.1"}}',
  '{"code":200,"data":{"alert_id":"A-556","type":"warning","msg":"Disk > 85%"}}',
  '{"code":200,"data":{"id":10236,"name":"王丽","dept":"科创部","status":"active"}}',
  '{"code":200,"data":{"ticket_id":"T-20459","subject":"登录异常","priority":"medium"}}',
]

export default function Knowledge() {
  const [searchParams] = useSearchParams()
  const activeTab = (searchParams.get('tab') as Tab) || 'kb'
  const [selectedApi, setSelectedApi] = useState<ApiEndpoint | null>(null)
  const prevTabRef = useRef(activeTab)

  useEffect(() => {
    if (prevTabRef.current !== activeTab) {
      setSelectedApi(null)
      prevTabRef.current = activeTab
    }
  }, [activeTab])
  const [apiLogs, setApiLogs] = useState<{ time: string; body: string }[]>([])
  const logEndRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (selectedApi) {
      setApiLogs([])
      intervalRef.current = setInterval(() => {
        const now = new Date()
        const ts = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`
        const body = sampleLogMessages[Math.floor(Math.random() * sampleLogMessages.length)]
        setApiLogs((prev) => [...prev.slice(-50), { time: ts, body }])
      }, 800)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
      setApiLogs([])
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [selectedApi])

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [apiLogs])

  const methodColor = (m: string) => {
    if (m === 'GET') return 'method-get'
    if (m === 'POST') return 'method-post'
    if (m === 'PUT') return 'method-put'
    return 'method-delete'
  }

  const tabLabels: Record<string, { title: string; desc: string }> = {
    kb: { title: '知识库', desc: '管理 AI 员工的知识文档和 FAQ' },
    db: { title: '数据库', desc: '管理接入的数据库连接和数据源' },
    storage: { title: '对象存储', desc: '管理对象存储服务和文件资源' },
    api: { title: 'API 接口', desc: '管理对外提供的 API 接口和文档' },
  }

  return (
    <div className="knowledge-page">
      <header className="page-header">
        <div>
          <h1>{tabLabels[activeTab]?.title || '数据中心'}</h1>
          <p className="page-desc">{tabLabels[activeTab]?.desc || ''}</p>
        </div>
      </header>

      {activeTab === 'kb' && (
        <>
          <div className="page-header-actions" style={{ marginBottom: 16 }}>
            <button className="btn btn-outline">导入文档</button>
            <button className="btn btn-primary">+ 新建知识库</button>
          </div>
          <div className="kb-grid">
            {categories.map((cat) => (
              <div key={cat.name} className="kb-card">
                <div className="kb-card-header">
                  <span className="kb-icon">{cat.icon}</span>
                  <span className={`kb-status ${cat.status === '已发布' ? 'published' : 'updating'}`}>{cat.status}</span>
                </div>
                <h3 className="kb-name">{cat.name}</h3>
                <div className="kb-meta">
                  <span>{cat.docs} 篇文档</span>
                  <span>更新于 {cat.updated}</span>
                </div>
                <div className="kb-card-actions">
                  <button className="action-link">查看</button>
                  <button className="action-link">编辑</button>
                  <button className="action-link">绑定AI</button>
                </div>
              </div>
            ))}
          </div>
          <section className="kb-recent">
            <h2>最近更新</h2>
            <div className="kb-recent-list">
              {recentDocs.map((doc) => (
                <div key={doc.name} className="kb-recent-item">
                  <div className="kb-recent-icon">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M10 2H5a1.5 1.5 0 00-1.5 1.5v11A1.5 1.5 0 005 16h8a1.5 1.5 0 001.5-1.5V6L10 2z" /><path d="M10 2v4h4" /></svg>
                  </div>
                  <div className="kb-recent-info">
                    <div className="kb-recent-name">{doc.name}</div>
                    <div className="kb-recent-meta">{doc.kb} · {doc.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {activeTab === 'db' && (
        <>
          <div className="page-header-actions" style={{ marginBottom: 16 }}>
            <button className="btn btn-outline">测试连接</button>
            <button className="btn btn-primary">+ 接入数据库</button>
          </div>
          <div className="db-grid">
            {databases.map((db) => (
              <div key={db.id} className="db-card">
                <div className="db-card-header">
                  <span className="db-icon">{db.icon}</span>
                  <span className={`db-status ${db.status === '已连接' ? 'connected' : 'pending'}`}>{db.status}</span>
                </div>
                <h3 className="db-name">{db.name} <span className="db-version">v{db.version}</span></h3>
                <div className="db-meta">
                  <div className="db-meta-row"><span className="db-meta-label">主机</span><span className="db-meta-value">{db.host}</span></div>
                  <div className="db-meta-row"><span className="db-meta-label">数据库</span><span className="db-meta-value">{db.db}</span></div>
                  <div className="db-meta-row"><span className="db-meta-label">表数量</span><span className="db-meta-value">{db.tables}</span></div>
                  <div className="db-meta-row"><span className="db-meta-label">记录数</span><span className="db-meta-value">{db.records}</span></div>
                </div>
                <div className="db-card-actions">
                  <button className="action-link">详情</button>
                  <button className="action-link">查询</button>
                  <button className="action-link">配置</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'storage' && (
        <>
          <div className="page-header-actions" style={{ marginBottom: 16 }}>
            <button className="btn btn-outline">同步状态</button>
            <button className="btn btn-primary">+ 接入存储</button>
          </div>
          <div className="storage-grid">
            {storageServices.map((s) => (
              <div key={s.id} className="storage-card">
                <div className="storage-card-header">
                  <span className="storage-icon">{s.icon}</span>
                  <span className={`storage-status ${s.status === '已接入' ? 'connected' : 'pending'}`}>{s.status}</span>
                </div>
                <h3 className="storage-name">{s.name}</h3>
                <div className="storage-meta">
                  <div className="db-meta-row"><span className="db-meta-label">Bucket</span><span className="db-meta-value">{s.bucket}</span></div>
                  <div className="db-meta-row"><span className="db-meta-label">区域</span><span className="db-meta-value">{s.region}</span></div>
                  <div className="db-meta-row"><span className="db-meta-label">用量</span><span className="db-meta-value">{s.size}</span></div>
                  <div className="db-meta-row"><span className="db-meta-label">对象数</span><span className="db-meta-value">{s.objects.toLocaleString()}</span></div>
                </div>
                <div className="db-card-actions">
                  <button className="action-link">浏览</button>
                  <button className="action-link">上传</button>
                  <button className="action-link">配置</button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'api' && !selectedApi && (
        <>
          <div className="page-header-actions" style={{ marginBottom: 16 }}>
            <button className="btn btn-outline">测试全部</button>
            <button className="btn btn-primary">+ 注册接口</button>
          </div>
          <div className="api-list">
            {apiEndpoints.map((ep) => (
              <div key={ep.id} className="api-row" onClick={() => setSelectedApi(ep)}>
                <div className="api-row-left">
                  <span className={`api-method ${methodColor(ep.method)}`}>{ep.method}</span>
                  <div className="api-row-info">
                    <div className="api-row-name">{ep.name}</div>
                    <div className="api-row-path">{ep.path}</div>
                  </div>
                </div>
                <div className="api-row-right">
                  <span className="api-row-source">{ep.source}</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3l5 5-5 5" /></svg>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {activeTab === 'api' && selectedApi && (
        <div className="api-detail">
          <div className="api-detail-header">
            <button className="api-back" onClick={() => setSelectedApi(null)}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4L6 9l5 5" /></svg>
              返回接口列表
            </button>
            <div className="api-detail-info">
              <span className={`api-method ${methodColor(selectedApi.method)}`} style={{ fontSize: 13, padding: '3px 10px' }}>{selectedApi.method}</span>
              <div>
                <div className="api-detail-name">{selectedApi.name}</div>
                <div className="api-detail-path">{selectedApi.path}</div>
              </div>
            </div>
          </div>
          <div className="api-detail-body">
            <div className="api-detail-desc">
              <div className="api-detail-label">接口描述</div>
              <p>{selectedApi.description}</p>
              <div className="api-detail-source">来源: {selectedApi.source}</div>
            </div>
            <div className="api-detail-logs">
              <div className="api-detail-label">
                实时数据流
                <span className="api-stream-badge">LIVE</span>
              </div>
              <div className="api-log-container">
                {apiLogs.map((log, i) => (
                  <div key={i} className="api-log-item">
                    <span className="api-log-time">{log.time}</span>
                    <span className="api-log-body">{log.body}</span>
                  </div>
                ))}
                <div ref={logEndRef} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
