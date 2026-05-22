import { useState, useRef, useEffect } from 'react'
import './Collaboration.css'

type CollabTab = 'cockpit' | 'innova' | 'duty' | 'create'

interface Collaborator {
  name: string
  role: string
  avatar: string
}

interface CollabTask {
  id: string
  name: string
  description: string
  initiator: string
  status: '进行中' | '审核中' | '已完成' | '已暂停'
  progress: number
  members: Collaborator[]
  dept: string
  createdAt: string
}

interface WorkflowStep {
  text: string
  executor: string
  isAI: boolean
}

const statusColors: Record<string, string> = {
  '进行中': '#00d4ff', '审核中': '#ffb340', '已完成': '#00e5a0', '已暂停': '#ff4d6a',
}

const workflowStepsPool: WorkflowStep[] = [
  { text: '数据预处理中...', executor: '系统', isAI: false },
  { text: '调用知识库检索接口...', executor: '小雅', isAI: true },
  { text: '匹配相关文档段落...', executor: '小慧', isAI: true },
  { text: '执行语义分析...', executor: '小巡', isAI: true },
  { text: '生成初步结论...', executor: '小杰', isAI: true },
  { text: '交叉验证结果一致性...', executor: '小算', isAI: true },
  { text: '更新任务进度表...', executor: '小勤', isAI: true },
  { text: '同步数据至协作节点...', executor: '小文', isAI: true },
  { text: '通知下游依赖模块...', executor: '系统', isAI: false },
  { text: '检查异常状态...', executor: '小巡', isAI: true },
  { text: '写入执行日志...', executor: '系统', isAI: false },
  { text: '评估输出质量...', executor: '张明', isAI: false },
  { text: '向协同成员推送结果...', executor: '吴涛', isAI: false },
  { text: '更新任务状态标识...', executor: '李芳', isAI: false },
  { text: '清理临时缓存...', executor: '系统', isAI: false },
  { text: '记录性能指标...', executor: '小账', isAI: true },
  { text: '触发下一环节...', executor: '系统', isAI: false },
  { text: '等待依赖任务完成...', executor: '系统', isAI: false },
]

const cockpitTasks: CollabTask[] = [
  { id: 'cp-1', name: '年度战略规划制定', description: '制定下一年度公司级战略目标，明确各事业部KPI和资源分配方案', initiator: '董事长', status: '进行中', progress: 35, dept: '董事长办公室', createdAt: '2026-05-06', members: [
    { name: '小智', role: '数据分析', avatar: '🤖' }, { name: '小谋', role: '市场调研', avatar: '🤖' }, { name: '赵总', role: '战略总监', avatar: '👤' }
  ]},
  { id: 'cp-2', name: '组织架构优化调整', description: '评估当前组织效率，设计扁平化架构方案，推动跨部门协作流程再造', initiator: '赵总', status: '审核中', progress: 72, dept: '战略投资部', createdAt: '2026-05-04', members: [
    { name: '小谋', role: '组织分析', avatar: '🤖' }, { name: '李芳', role: 'HR总监', avatar: '👤' }
  ]},
  { id: 'cp-3', name: '海外市场进入策略', description: '分析东南亚市场机会，制定本地化产品策略和渠道拓展计划', initiator: '吴总', status: '进行中', progress: 52, dept: '市场业务部', createdAt: '2026-05-02', members: [
    { name: '小拓', role: '市场分析', avatar: '🤖' }, { name: '小谋', role: '投资评估', avatar: '🤖' }, { name: '吴总', role: '业务负责人', avatar: '👤' }
  ]},
  { id: 'cp-4', name: '高管绩效考核方案', description: '设计2026年度高管绩效考核指标体系，平衡财务与非财务指标', initiator: '董事长', status: '进行中', progress: 28, dept: '董事长办公室', createdAt: '2026-05-01', members: [
    { name: '小智', role: '数据建模', avatar: '🤖' }, { name: '王丽', role: 'HR经理', avatar: '👤' }
  ]},
  { id: 'cp-5', name: '数字化转型路线图', description: '制定全公司数字化转型三年规划，明确IT基础设施升级路径', initiator: '赵总', status: '已完成', progress: 100, dept: '战略投资部', createdAt: '2026-04-20', members: [
    { name: '小谋', role: '技术评估', avatar: '🤖' }, { name: '小巡', role: '系统规划', avatar: '🤖' }, { name: '赵总', role: '项目发起人', avatar: '👤' }
  ]},
]

const innovaTasks: CollabTask[] = [
  { id: 'in-1', name: '下一代AI对话引擎研发', description: '基于最新大模型技术，研发具备更强推理能力的AI对话引擎', initiator: '刘经理', status: '进行中', progress: 42, dept: '科创部', createdAt: '2026-05-07', members: [
    { name: '小慧', role: '算法研发', avatar: '🤖' }, { name: '小巡', role: '系统架构', avatar: '🤖' }, { name: '刘经理', role: '技术主管', avatar: '👤' }
  ]},
  { id: 'in-2', name: '多模态感知能力构建', description: '集成视觉、语音、文本多模态输入，让AI能理解图片和语音指令', initiator: '小慧', status: '进行中', progress: 58, dept: '科创部', createdAt: '2026-05-05', members: [
    { name: '小慧', role: '多模态研发', avatar: '🤖' }, { name: '小达', role: '数据处理', avatar: '🤖' }
  ]},
  { id: 'in-3', name: '自动化知识图谱构建', description: '实现从非结构化文档自动提取实体关系，构建领域知识图谱', initiator: '小雅', status: '审核中', progress: 81, dept: '客服部', createdAt: '2026-05-03', members: [
    { name: '小雅', role: '知识工程', avatar: '🤖' }, { name: '小杰', role: '文档处理', avatar: '🤖' }, { name: '小巡', role: '技术评审', avatar: '🤖' }
  ]},
  { id: 'in-4', name: '自适应学习与反馈闭环', description: '构建AI从用户反馈中持续自我优化的强化学习框架', initiator: '刘经理', status: '进行中', progress: 25, dept: '科创部', createdAt: '2026-05-08', members: [
    { name: '小巡', role: '算法实现', avatar: '🤖' }, { name: '小慧', role: '测试验证', avatar: '🤖' }, { name: '刘经理', role: '项目指导', avatar: '👤' }
  ]},
  { id: 'in-5', name: '边缘端AI推理部署', description: '将轻量化AI模型部署到边缘设备，实现低延迟本地推理', initiator: '刘经理', status: '已暂停', progress: 15, dept: '运维部', createdAt: '2026-04-25', members: [
    { name: '小修', role: '模型优化', avatar: '🤖' }, { name: '小巡', role: '部署架构', avatar: '🤖' }
  ]},
]

const dutyTasks: CollabTask[] = [
  { id: 'dy-1', name: '今日生产调度排程', description: '根据订单优先级和设备状态，优化今日各产线生产排程', initiator: '王磊', status: '进行中', progress: 100, dept: '生产运营部', createdAt: '2026-05-15', members: [
    { name: '小匠', role: '排程计算', avatar: '🤖' }, { name: '小火', role: '热工监测', avatar: '🤖' }, { name: '王磊', role: '生产主管', avatar: '👤' }
  ]},
  { id: 'dy-2', name: '设备预防性维护计划', description: '执行本周设备维护计划，完成3号产线设备检修和校准', initiator: '王磊', status: '进行中', progress: 65, dept: '生产运营部', createdAt: '2026-05-14', members: [
    { name: '小专', role: '故障诊断', avatar: '🤖' }, { name: '小火', role: '热力检测', avatar: '🤖' }
  ]},
  { id: 'dy-3', name: '安全环保专项巡查', description: '全厂区安全隐患排查，重点检查危化品存储和废气排放指标', initiator: '刘经理', status: '进行中', progress: 40, dept: '安环环保部', createdAt: '2026-05-13', members: [
    { name: '小安', role: '环境监测', avatar: '🤖' }, { name: '小专', role: '设备检查', avatar: '🤖' }, { name: '刘经理', role: '安环主管', avatar: '👤' }
  ]},
  { id: 'dy-4', name: '核心网络设备巡检', description: '对核心交换机、防火墙等网络设备进行例行巡检和日志审查', initiator: '吴涛', status: '进行中', progress: 78, dept: '运维部', createdAt: '2026-05-14', members: [
    { name: '小络', role: '网络检测', avatar: '🤖' }, { name: '小巡', role: '安全分析', avatar: '🤖' }, { name: '吴涛', role: '运维主管', avatar: '👤' }
  ]},
  { id: 'dy-5', name: '交接班日志审核', description: '审核各班组交接班记录，汇总异常事件并更新值班看板', initiator: '吴涛', status: '已完成', progress: 100, dept: '运维部', createdAt: '2026-05-14', members: [
    { name: '小巡', role: '日志汇总', avatar: '🤖' }, { name: '小修', role: '事件分析', avatar: '🤖' }
  ]},
]

const taskWorkflows: Record<string, WorkflowStep[]> = {}

const taskWorkflowsExtra: Record<string, WorkflowStep[]> = {
  'cp-1': [
    { text: '启动战略规划流程', executor: '董事长', isAI: false },
    { text: '采集各事业部经营数据', executor: '小智', isAI: true },
    { text: '宏观环境PEST分析', executor: '小谋', isAI: true },
    { text: '竞品战略对标分析', executor: '小拓', isAI: true },
    { text: 'SWOT综合评估', executor: '赵总', isAI: false },
    { text: '战略目标拆解至各部门', executor: '小智', isAI: true },
    { text: '形成战略规划草案', executor: '董事长', isAI: false },
  ],
  'cp-2': [
    { text: '组织架构现状调研', executor: '赵总', isAI: false },
    { text: '部门协作效率分析', executor: '小谋', isAI: true },
    { text: '扁平化方案建模', executor: '小谋', isAI: true },
    { text: '岗位职责重新梳理', executor: '李芳', isAI: false },
    { text: '跨部门流程优化建议', executor: '小智', isAI: true },
    { text: '方案成本效益评估', executor: '小谋', isAI: true },
    { text: '提报董事会审批', executor: '赵总', isAI: false },
  ],
  'cp-3': [
    { text: '目标市场筛选', executor: '吴总', isAI: false },
    { text: '东南亚市场规模测算', executor: '小拓', isAI: true },
    { text: '本地竞品格局分析', executor: '小拓', isAI: true },
    { text: '政策法规风险排查', executor: '小正', isAI: true },
    { text: '渠道合作伙伴评估', executor: '吴总', isAI: false },
    { text: '本地化产品方案设计', executor: '小拓', isAI: true },
    { text: '投资回报测算', executor: '小谋', isAI: true },
  ],
  'cp-4': [
    { text: '收集行业KPI基准', executor: '小智', isAI: true },
    { text: '设计考核维度', executor: '董事长', isAI: false },
    { text: '财务指标建模', executor: '小算', isAI: true },
    { text: '非财务指标定义', executor: '王丽', isAI: false },
    { text: '权重分配算法', executor: '小智', isAI: true },
    { text: '方案可行性校验', executor: '小算', isAI: true },
    { text: '生成考核方案终稿', executor: '董事长', isAI: false },
  ],
  'cp-5': [
    { text: '现有IT资产盘点', executor: '小巡', isAI: true },
    { text: '技术短板分析', executor: '小谋', isAI: true },
    { text: '分阶段路线图设计', executor: '赵总', isAI: false },
    { text: '预算投入估算', executor: '小算', isAI: true },
    { text: '技术选型评估', executor: '小巡', isAI: true },
    { text: 'ROI测算报告', executor: '小谋', isAI: true },
    { text: '方案发布', executor: '赵总', isAI: false },
  ],
  'in-1': [
    { text: '定义技术选型方向', executor: '刘经理', isAI: false },
    { text: '调研最新大模型进展', executor: '小慧', isAI: true },
    { text: '搭建实验环境', executor: '小巡', isAI: true },
    { text: '基线模型评估', executor: '小慧', isAI: true },
    { text: '推理优化方案设计', executor: '小巡', isAI: true },
    { text: '原型开发迭代', executor: '小慧', isAI: true },
    { text: '中期技术评审', executor: '刘经理', isAI: false },
  ],
  'in-2': [
    { text: '视觉编码器选型', executor: '小慧', isAI: true },
    { text: '语音特征提取方案', executor: '小慧', isAI: true },
    { text: '多模态对齐策略设计', executor: '小慧', isAI: true },
    { text: '训练数据标注管线', executor: '小达', isAI: true },
    { text: '端到端联合训练', executor: '小慧', isAI: true },
    { text: '多模态理解准确率测试', executor: '小慧', isAI: true },
    { text: '集成至对话引擎', executor: '小巡', isAI: true },
  ],
  'in-3': [
    { text: '现有文档格式梳理', executor: '小雅', isAI: true },
    { text: 'NER实体抽取模型训练', executor: '小杰', isAI: true },
    { text: '关系抽取规则定义', executor: '小雅', isAI: true },
    { text: '图谱构建管线搭建', executor: '小巡', isAI: true },
    { text: '知识融合与去重', executor: '小杰', isAI: true },
    { text: '图数据库导入', executor: '小巡', isAI: true },
    { text: '知识检索准确率验证', executor: '小雅', isAI: true },
  ],
  'in-4': [
    { text: '用户反馈数据采集', executor: '小慧', isAI: true },
    { text: '反馈信号建模', executor: '小巡', isAI: true },
    { text: '奖励函数设计', executor: '小巡', isAI: true },
    { text: '强化学习环境搭建', executor: '小慧', isAI: true },
    { text: '策略网络训练', executor: '小巡', isAI: true },
    { text: 'A/B对比测试框架', executor: '小慧', isAI: true },
    { text: '效果评估报告', executor: '刘经理', isAI: false },
  ],
  'in-5': [
    { text: '模型压缩方案评估', executor: '小修', isAI: true },
    { text: '量化与剪枝实验', executor: '小修', isAI: true },
    { text: '边缘端硬件适配', executor: '小巡', isAI: true },
    { text: '推理引擎选型', executor: '小修', isAI: true },
    { text: '端侧延迟测试', executor: '小修', isAI: true },
    { text: '部署方案设计', executor: '小巡', isAI: true },
    { text: '暂停-资源重新评估', executor: '刘经理', isAI: false },
  ],
  'dy-1': [
    { text: '获取今日订单列表', executor: '小匠', isAI: true },
    { text: '检查各产线设备状态', executor: '小火', isAI: true },
    { text: '生产优先级排序', executor: '小匠', isAI: true },
    { text: '排程优化算法计算', executor: '小匠', isAI: true },
    { text: '物料库存校验', executor: '小匠', isAI: true },
    { text: '生成排产工单', executor: '小匠', isAI: true },
    { text: '确认排程方案', executor: '王磊', isAI: false },
  ],
  'dy-2': [
    { text: '加载设备维护台账', executor: '小专', isAI: true },
    { text: '分析3号产线运行数据', executor: '小专', isAI: true },
    { text: '热力传感器数据读取', executor: '小火', isAI: true },
    { text: '预测性维护模型分析', executor: '小专', isAI: true },
    { text: '生成维护工单', executor: '小专', isAI: true },
    { text: '备件库存确认', executor: '小匠', isAI: true },
    { text: '维护计划确认', executor: '王磊', isAI: false },
  ],
  'dy-3': [
    { text: '加载巡查路线', executor: '小安', isAI: true },
    { text: '危化品存储区检查', executor: '小安', isAI: true },
    { text: '废气排放指标读取', executor: '小安', isAI: true },
    { text: '设备接地与防护检查', executor: '小专', isAI: true },
    { text: '消防设施完好率统计', executor: '小安', isAI: true },
    { text: '隐患拍照记录', executor: '小安', isAI: true },
    { text: '生成巡查报告', executor: '刘经理', isAI: false },
  ],
  'dy-4': [
    { text: '核心交换机状态检查', executor: '小络', isAI: true },
    { text: '防火墙规则审查', executor: '小络', isAI: true },
    { text: '带宽利用率分析', executor: '小络', isAI: true },
    { text: '安全日志异常检测', executor: '小巡', isAI: true },
    { text: '固件版本核对', executor: '小络', isAI: true },
    { text: '生成巡检报告', executor: '小络', isAI: true },
    { text: '报告审核确认', executor: '吴涛', isAI: false },
  ],
  'dy-5': [
    { text: '汇总各班组交接记录', executor: '小巡', isAI: true },
    { text: '异常事件归类分析', executor: '小修', isAI: true },
    { text: '待办事项跟踪', executor: '小巡', isAI: true },
    { text: '值班看板数据更新', executor: '小修', isAI: true },
    { text: '生成交接汇总报告', executor: '小巡', isAI: true },
    { text: '报告审核', executor: '吴涛', isAI: false },
    { text: '归档完成', executor: '系统', isAI: false },
  ],
}

const allWorkflows = { ...taskWorkflows, ...taskWorkflowsExtra }

interface OrchFlow {
  id: string
  name: string
  deps: string[]
  steps: WorkflowStep[]
}

const publishedFlows: OrchFlow[] = [
  {
    id: 'flow-1', name: '员工全生命周期管理',
    deps: ['简历筛选', '入职引导', '会议管理'],
    steps: [
      { text: '启动员工全生命周期流程', executor: '王丽', isAI: false },
      { text: '简历筛选与匹配', executor: '小文', isAI: true },
      { text: '发送面试邀请', executor: '小文', isAI: true },
      { text: '入职引导材料准备', executor: '小达', isAI: true },
      { text: '工位与权限分配', executor: '小勤', isAI: true },
      { text: '新员工培训计划制定', executor: '小达', isAI: true },
      { text: '流程完成-进入在职管理', executor: '王丽', isAI: false },
    ],
  },
  {
    id: 'flow-2', name: '跨部门协同审批',
    deps: ['报销审核', '合同审核', '公文审批'],
    steps: [
      { text: '发起跨部门审批流程', executor: '陈静', isAI: false },
      { text: '报销单据合规审核', executor: '小算', isAI: true },
      { text: '合同条款法务审查', executor: '小正', isAI: true },
      { text: '公文内容格式校验', executor: '小智', isAI: true },
      { text: '审批意见汇总', executor: '小算', isAI: true },
      { text: '跨部门会签流转', executor: '小勤', isAI: true },
      { text: '审批完成-归档', executor: '陈静', isAI: false },
    ],
  },
  {
    id: 'flow-3', name: '智能客服升级',
    deps: ['工单分类', '客服话术', '知识库检索'],
    steps: [
      { text: '启动客服系统升级', executor: '张明', isAI: false },
      { text: '工单分类模型优化', executor: '小杰', isAI: true },
      { text: '话术库清洗与扩充', executor: '小雅', isAI: true },
      { text: '知识库索引重建', executor: '小慧', isAI: true },
      { text: '多轮对话测试', executor: '小雅', isAI: true },
      { text: 'A/B效果对比验证', executor: '小杰', isAI: true },
      { text: '升级完成-发布上线', executor: '张明', isAI: false },
    ],
  },
  {
    id: 'flow-4', name: '战略投资决策支持',
    deps: ['投资分析', '风险评估', '市场调研'],
    steps: [
      { text: '启动投资决策流程', executor: '赵总', isAI: false },
      { text: '目标企业财务分析', executor: '小谋', isAI: true },
      { text: '市场前景与竞争评估', executor: '小拓', isAI: true },
      { text: '法律合规风险排查', executor: '小正', isAI: true },
      { text: '估值模型构建', executor: '小谋', isAI: true },
      { text: '投资建议书生成', executor: '小谋', isAI: true },
      { text: '提报投委会决策', executor: '赵总', isAI: false },
    ],
  },
]

export default function Collaboration() {
  const [tab, setTab] = useState<CollabTab>('cockpit')
  const [tabBeforeCreate, setTabBeforeCreate] = useState<CollabTab>('cockpit')
  const [selectedTask, setSelectedTask] = useState<CollabTask | null>(null)
  const [chatInput, setChatInput] = useState('')
  const [chatMessages, setChatMessages] = useState<{ role: string; text: string }[]>([])
  const [workflowSteps, setWorkflowSteps] = useState<WorkflowStep[]>([])
  const workflowEndRef = useRef<HTMLDivElement>(null)
  const wfIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const taskMap: Record<CollabTab, CollabTask[]> = {
    cockpit: cockpitTasks,
    innova: innovaTasks,
    duty: dutyTasks,
    create: [],
  }

  const viewTask = (task: CollabTask) => {
    setSelectedTask(task)
    setChatMessages([{ role: 'system', text: `进入协同任务「${task.name}」对话模式` }])
    const initialSteps = allWorkflows[task.id] || []
    setWorkflowSteps(initialSteps.slice(0, 3))
  }

  useEffect(() => {
    if (selectedTask) {
      wfIntervalRef.current = setInterval(() => {
        setWorkflowSteps((prev) => {
          const pool = allWorkflows[selectedTask.id] || workflowStepsPool
          const next = pool[prev.length % pool.length]
          const randomStep = workflowStepsPool[Math.floor(Math.random() * workflowStepsPool.length)]
          const merged: WorkflowStep = {
            text: `${next.text} → ${randomStep.text}`,
            executor: randomStep.executor,
            isAI: randomStep.isAI,
          }
          return [...prev, merged].slice(-30)
        })
      }, 3000)
    } else {
      if (wfIntervalRef.current) clearInterval(wfIntervalRef.current)
    }
    return () => { if (wfIntervalRef.current) clearInterval(wfIntervalRef.current) }
  }, [selectedTask])

  useEffect(() => {
    workflowEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [workflowSteps])

  const sendChat = () => {
    if (!chatInput.trim()) return
    setChatMessages((prev) => [...prev, { role: 'user', text: chatInput.trim() }])
    setChatInput('')
    setTimeout(() => {
      setChatMessages((prev) => [...prev, { role: 'ai', text: '已收到您的消息，正在协调各AI员工处理...' }])
    }, 500)
  }

  const tabs: { key: CollabTab; label: string }[] = [
    { key: 'cockpit', label: '领导驾驶仓任务' },
    { key: 'innova', label: '科创助手任务' },
    { key: 'duty', label: '值班长任务' },
  ]

  const [formTitle, setFormTitle] = useState('')
  const [formDesc, setFormDesc] = useState('')
  const [formInitiator, setFormInitiator] = useState('')
  const [formDept, setFormDept] = useState('')
  const [formFlow, setFormFlow] = useState('')

  const submitNewTask = () => {
    if (!formTitle.trim()) return
    const prevTab = tabBeforeCreate
    const newId = `new-${Date.now()}`
    const selectedFlow = publishedFlows.find((f) => f.id === formFlow)
    const members = selectedFlow
      ? selectedFlow.steps
          .filter((s) => s.executor !== '系统')
          .map((s) => ({ name: s.executor, role: '执行者', avatar: s.isAI ? '🤖' as const : '👤' as const }))
          .filter((m, i, arr) => arr.findIndex((x) => x.name === m.name) === i)
      : [{ name: '系统', role: '执行者', avatar: '🤖' as const }]
    const newTask: CollabTask = {
      id: newId, name: formTitle.trim(), description: formDesc.trim() || '待补充',
      initiator: formInitiator.trim() || '管理员', status: '进行中', progress: 0,
      dept: formDept.trim() || '通用', createdAt: new Date().toISOString().slice(0, 10),
      members,
    }
    taskMap[prevTab].push(newTask)
    allWorkflows[newId] = selectedFlow ? selectedFlow.steps : [{ text: '任务已创建，等待启动...', executor: '系统', isAI: false }]
    setFormTitle(''); setFormDesc(''); setFormInitiator(''); setFormDept(''); setFormFlow('')
    setTab(prevTab)
  }

  if (selectedTask) {
    return (
      <div className="collab-detail-page">
        <div className="collab-left">
          <div className="collab-topbar">
            <button className="collab-back" onClick={() => setSelectedTask(null)}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4L6 9l5 5" /></svg>
              返回列表
            </button>
            <div className="collab-topbar-info">
              <h2>{selectedTask.name}</h2>
              <span className="collab-status" style={{ background: `${statusColors[selectedTask.status]}18`, color: statusColors[selectedTask.status], padding: '2px 10px', borderRadius: 'var(--radius-full)', fontSize: 12, fontWeight: 600 }}>{selectedTask.status}</span>
            </div>
          </div>
          <div className="collab-detail-body">
            <div className="collab-detail-section">
              <div className="collab-detail-label">任务描述</div>
              <p className="collab-detail-text">{selectedTask.description}</p>
            </div>
            <div className="collab-detail-section">
              <div className="collab-detail-label">进度</div>
              <div className="collab-progress-bar"><div className="collab-progress-fill" style={{ width: `${selectedTask.progress}%` }} /></div>
              <span className="collab-progress-text">{selectedTask.progress}%</span>
            </div>
            <div className="collab-detail-section">
              <div className="collab-detail-label">基本信息</div>
              <div className="collab-detail-grid">
                <div><span className="collab-detail-key">发起人</span><span>{selectedTask.initiator}</span></div>
                <div><span className="collab-detail-key">部门</span><span>{selectedTask.dept}</span></div>
                <div><span className="collab-detail-key">创建时间</span><span>{selectedTask.createdAt}</span></div>
              </div>
            </div>
            <div className="collab-detail-section">
              <div className="collab-detail-label">参与成员 ({selectedTask.members.length})</div>
              <div className="collab-members">
                {selectedTask.members.map((m, i) => (
                  <div key={i} className="collab-member"><span className="collab-member-avatar">{m.avatar}</span><div><div className="collab-member-name">{m.name}</div><div className="collab-member-role">{m.role}</div></div></div>
                ))}
              </div>
            </div>
            <div className="collab-detail-section workflow-section">
              <div className="collab-detail-label">
                实时工作流
                <span className="wf-badge">LIVE</span>
              </div>
              <div className="workflow-canvas">
                {workflowSteps.map((step, i) => (
                  <div key={i} className="wf-node">
                    <div className="wf-node-line">
                      <span className={`wf-dot ${i === workflowSteps.length - 1 ? 'active' : 'done'}`} />
                      {i < workflowSteps.length - 1 && <span className="wf-connector" />}
                    </div>
                    <div className={`wf-card ${i === workflowSteps.length - 1 ? 'active' : ''}`}>
                      <span className="wf-step-idx">#{i + 1}</span>
                      <span className="wf-step-text">{step.text}</span>
                      <span className={`wf-executor ${step.isAI ? 'ai' : 'human'}`}>
                        {step.isAI ? '🤖' : '👤'} {step.executor}
                      </span>
                    </div>
                  </div>
                ))}
                <div ref={workflowEndRef} />
              </div>
            </div>
          </div>
        </div>
        <div className="collab-right">
          <div className="collab-chat-header">任务对话</div>
          <div className="collab-chat-messages">
            {chatMessages.map((m, i) => (
              <div key={i} className={`collab-chat-msg ${m.role}`}>
                <div className="collab-chat-bubble">{m.text}</div>
              </div>
            ))}
          </div>
          <div className="collab-chat-input">
            <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendChat()} placeholder="输入消息协调任务..." />
            <button onClick={sendChat} disabled={!chatInput.trim()}>发送</button>
          </div>
        </div>
      </div>
    )
  }

  const currentTasks = tab !== 'create' ? taskMap[tab] : []

  return (
    <div className="collab-page">
      <header className="page-header">
        <div>
          <h1>全域协同</h1>
          <p className="page-desc">跨部门AI员工协同工作，推动重点任务落地</p>
        </div>
      </header>

      <div className="rc-tabs" style={{ marginBottom: 24 }}>
        {tabs.map((t) => (
          <button key={t.key} className={`rc-tab${tab === t.key ? ' active' : ''}`} onClick={() => { setSelectedTask(null); setTab(t.key) }}>
            {t.label}
          </button>
        ))}
        <button className={`rc-tab${tab === 'create' ? ' active' : ''}`} onClick={() => { setTabBeforeCreate(tab); setTab('create') }} style={{ color: 'var(--accent)', fontWeight: 600 }}>
          + 新建
        </button>
      </div>

      {tab === 'cockpit' || tab === 'innova' || tab === 'duty' ? (
        <>
          <div className="page-header-actions" style={{ marginBottom: 16 }}>
            <button className="btn btn-outline">筛选</button>
            <button className="btn btn-primary">+ 新建任务</button>
          </div>
          <div className="collab-list">
            {currentTasks.map((task) => (
              <div key={task.id} className="collab-card" onClick={() => viewTask(task)}>
                <div className="collab-card-top">
                  <h3 className="collab-card-name">{task.name}</h3>
                  <span className="collab-status-badge" style={{ background: `${statusColors[task.status]}18`, color: statusColors[task.status] }}>{task.status}</span>
                </div>
                <p className="collab-card-desc">{task.description}</p>
                <div className="collab-card-meta">
                  <span>发起人: {task.initiator}</span>
                  <span>创建于 {task.createdAt}</span>
                </div>
                <div className="collab-card-bottom">
                  <div className="collab-card-progress">
                    <div className="collab-card-progress-bar"><div className="collab-card-progress-fill" style={{ width: `${task.progress}%` }} /></div>
                    <span className="collab-card-progress-text">{task.progress}%</span>
                  </div>
                  <div className="collab-card-members">
                    {task.members.slice(0, 4).map((m, i) => (
                      <span key={i} className="collab-card-member" title={m.name}>{m.avatar}</span>
                    ))}
                    {task.members.length > 4 && <span className="collab-card-member-more">+{task.members.length - 4}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : tab === 'create' ? (
        <div className="create-task-page">
          <h3 className="cockpit-section-title">新建任务</h3>
          <div className="create-task-form">
            <div className="form-group">
              <label>任务名称</label>
              <input className="form-input" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} placeholder="输入任务名称" />
            </div>
            <div className="form-group">
              <label>任务描述</label>
              <textarea className="form-textarea" value={formDesc} onChange={(e) => setFormDesc(e.target.value)} placeholder="描述任务目标和范围" rows={3} />
            </div>
            <div className="create-task-row">
              <div className="form-group">
                <label>发起人</label>
                <input className="form-input" value={formInitiator} onChange={(e) => setFormInitiator(e.target.value)} placeholder="发起人姓名" />
              </div>
              <div className="form-group">
                <label>所属部门</label>
                <input className="form-input" value={formDept} onChange={(e) => setFormDept(e.target.value)} placeholder="部门名称" />
              </div>
            </div>
            <div className="form-group">
              <label>关联编排流程 <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: 12 }}>（从已发布的协同技能中选择）</span></label>
              <select className="form-input" value={formFlow} onChange={(e) => setFormFlow(e.target.value)} style={{ cursor: 'pointer' }}>
                <option value="">-- 不关联编排流程 --</option>
                {publishedFlows.map((f) => (
                  <option key={f.id} value={f.id}>{f.name}（{f.deps.join('、')}）</option>
                ))}
              </select>
            </div>
            {formFlow && (() => {
              const flow = publishedFlows.find((f) => f.id === formFlow)
              if (!flow) return null
              return (
                <div className="form-flow-preview">
                  <div className="form-flow-preview-title">编排流程预览</div>
                  <div className="form-flow-preview-steps">
                    {flow.steps.map((s, i) => (
                      <div key={i} className="form-flow-preview-step">
                        <span className={`wf-executor ${s.isAI ? 'ai' : 'human'}`} style={{ fontSize: 10, padding: '1px 6px' }}>
                          {s.isAI ? '🤖' : '👤'} {s.executor}
                        </span>
                        <span className="form-flow-preview-text">{s.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })()}
            <div className="create-task-actions">
              <button className="btn btn-outline" onClick={() => setTab(tabBeforeCreate)}>取消</button>
              <button className="btn btn-primary" onClick={submitNewTask} disabled={!formTitle.trim()}>创建任务</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
