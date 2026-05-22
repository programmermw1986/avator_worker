import { useState, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import './Training.css'

type InnTab = 'iterate' | 'create' | 'orchestrate'

const skillData = [
  // ===== 业务类 =====
  // 客服部
  { id: 'sk-1', name: '客服话术优化', cat: 'business', dept: '客服部', accuracy: 96.2, ais: ['小雅', '小杰'], status: '已发布', lastUpdated: '10分钟前', desc: '智能优化客服对话话术，提升应答质量和用户满意度' },
  { id: 'sk-2', name: '工单分类模型', cat: 'business', dept: '客服部', accuracy: 94.5, ais: ['小杰', '小慧'], status: '已发布', lastUpdated: '2小时前', desc: '自动对服务工单进行多级分类，提高流转效率' },
  { id: 'sk-3', name: '投诉情绪识别', cat: 'business', dept: '客服部', accuracy: 88.3, ais: ['小慧'], status: '审核中', lastUpdated: '1小时前', desc: '实时识别用户投诉中的情绪变化，预警升级风险' },
  // HR部
  { id: 'sk-4', name: '招聘简历筛选', cat: 'business', dept: 'HR部', accuracy: 97.1, ais: ['小文', '小达'], status: '已发布', lastUpdated: '30分钟前', desc: '基于岗位需求自动筛选简历，匹配最佳候选人' },
  { id: 'sk-5', name: '入职引导流程', cat: 'business', dept: 'HR部', accuracy: 91.8, ais: ['小达'], status: '测试中', lastUpdated: '3小时前', desc: '新员工入职全流程自动引导，提升入职体验' },
  // 财务部
  { id: 'sk-6', name: '报销合规审核', cat: 'business', dept: '财务部', accuracy: 95.6, ais: ['小算', '小账'], status: '已发布', lastUpdated: '4小时前', desc: '自动审核报销单据的合规性与完整性' },
  { id: 'sk-7', name: '财务报表分析', cat: 'business', dept: '财务部', accuracy: 87.4, ais: ['小账'], status: '迭代中', lastUpdated: '昨天', desc: '自动生成财务报表并分析关键指标变化趋势' },
  // 行政部
  { id: 'sk-8', name: '会议室调度算法', cat: 'business', dept: '行政部', accuracy: 98.2, ais: ['小勤'], status: '已发布', lastUpdated: '2天前', desc: '智能调度会议室资源，自动处理冲突和预约' },
  // 运维部
  { id: 'sk-9', name: '故障诊断推理', cat: 'business', dept: '运维部', accuracy: 93.0, ais: ['小巡', '小修'], status: '已发布', lastUpdated: '1小时前', desc: '基于日志和指标数据自动诊断系统故障根因' },
  { id: 'sk-10', name: '自动修复引擎', cat: 'business', dept: '运维部', accuracy: 82.5, ais: ['小修'], status: '迭代中', lastUpdated: '5小时前', desc: '针对常见故障自动执行修复脚本，减少人工介入' },
  // 董事长办公室
  { id: 'sk-11', name: '会议决策纪要', cat: 'business', dept: '董事长办公室', accuracy: 92.7, ais: ['小智'], status: '审核中', lastUpdated: '2小时前', desc: '自动生成会议纪要和决策要点，跟踪执行情况' },
  // 生产运营部
  { id: 'sk-12', name: '智能排产算法', cat: 'business', dept: '生产运营部', accuracy: 95.8, ais: ['小匠', '小专'], status: '已发布', lastUpdated: '30分钟前', desc: '根据订单优先级和设备状态智能优化生产排程' },
  { id: 'sk-13', name: '热力参数监测', cat: 'business', dept: '生产运营部', accuracy: 89.1, ais: ['小火'], status: '测试中', lastUpdated: '4小时前', desc: '实时监测锅炉和热力系统参数，预警异常波动' },
  { id: 'sk-14', name: '设备预测维护', cat: 'business', dept: '生产运营部', accuracy: 78.4, ais: ['小专'], status: '迭代中', lastUpdated: '昨天', desc: '基于设备运行数据预测故障，提前安排预防性维护' },
  { id: 'sk-15', name: '网络拓扑管理', cat: 'business', dept: '生产运营部', accuracy: 94.2, ais: ['小络'], status: '已发布', lastUpdated: '1天前', desc: '自动发现和管理网络拓扑，实时监控连接状态' },
  // 战略投资部
  { id: 'sk-16', name: '投资估值模型', cat: 'business', dept: '战略投资部', accuracy: 86.9, ais: ['小谋'], status: '测试中', lastUpdated: '6小时前', desc: '建立多因子估值模型，辅助投资决策' },
  // 安环环保部
  { id: 'sk-17', name: '环境监测预警', cat: 'business', dept: '安环环保部', accuracy: 97.3, ais: ['小安'], status: '已发布', lastUpdated: '3小时前', desc: '实时监测环境指标，自动触发超标预警' },
  // 法务合规部
  { id: 'sk-18', name: '合同条款审查', cat: 'business', dept: '法务合规部', accuracy: 93.6, ais: ['小正'], status: '审核中', lastUpdated: '2小时前', desc: '自动审查合同条款的合规性和潜在风险' },
  // 工程建设部
  { id: 'sk-19', name: '施工进度管理', cat: 'business', dept: '工程建设部', accuracy: 84.2, ais: ['小建'], status: '迭代中', lastUpdated: '昨天', desc: '跟踪施工进度，自动识别延误风险并建议调整' },
  // 市场业务部
  { id: 'sk-20', name: '竞品分析引擎', cat: 'business', dept: '市场业务部', accuracy: 96.7, ais: ['小拓', '小谋'], status: '已发布', lastUpdated: '1小时前', desc: '自动采集和分析竞品动态，生成竞争策略报告' },
  // ===== 通用文档类 =====
  // 新闻
  { id: 'sk-21', name: '专访', cat: 'doc', dept: '新闻', accuracy: 91.2, ais: ['小雅'], status: '已发布', lastUpdated: '30分钟前', desc: '围绕特定人物的专业领域展开深度对话' },
  { id: 'sk-22', name: '述评', cat: 'doc', dept: '新闻', accuracy: 89.5, ais: ['小杰'], status: '已发布', lastUpdated: '1小时前', desc: '融合事实报道与深度分析的评论性文章' },
  { id: 'sk-23', name: '新闻特稿', cat: 'doc', dept: '新闻', accuracy: 93.8, ais: ['小慧'], status: '已发布', lastUpdated: '2小时前', desc: '对新闻事件的深度切片式报道' },
  { id: 'sk-24', name: '时评', cat: 'doc', dept: '新闻', accuracy: 87.6, ais: ['小智'], status: '审核中', lastUpdated: '3小时前', desc: '针对新闻事件的即时性观点输出' },
  { id: 'sk-25', name: '消息', cat: 'doc', dept: '新闻', accuracy: 95.1, ais: ['小雅', '小杰'], status: '已发布', lastUpdated: '4小时前', desc: '消息体裁的新闻报道应围绕核心事实展开' },
  { id: 'sk-26', name: '综述', cat: 'doc', dept: '新闻', accuracy: 90.3, ais: ['小慧'], status: '已发布', lastUpdated: '5小时前', desc: '对某一领域或主题在特定时期内的综合论述' },
  { id: 'sk-27', name: '通讯', cat: 'doc', dept: '新闻', accuracy: 92.7, ais: ['小巡'], status: '已发布', lastUpdated: '6小时前', desc: '深度报道典型事件或人物的通讯文体' },
  { id: 'sk-28', name: '新闻纪录片', cat: 'doc', dept: '新闻', accuracy: 85.4, ais: ['小修'], status: '测试中', lastUpdated: '7小时前', desc: '基于长期跟踪记录的深度影像叙事' },
  // 报告
  { id: 'sk-29', name: '调研报告', cat: 'doc', dept: '报告', accuracy: 93.5, ais: ['小雅', '小拓'], status: '已发布', lastUpdated: '1小时前', desc: '基于调研数据生成结构化的调研分析报告' },
  { id: 'sk-30', name: '年度总结报告', cat: 'doc', dept: '报告', accuracy: 94.2, ais: ['小慧'], status: '已发布', lastUpdated: '2小时前', desc: '自动汇总年度数据生成综合性总结报告' },
  { id: 'sk-31', name: '可行性研究报告', cat: 'doc', dept: '报告', accuracy: 90.8, ais: ['小谋'], status: '已发布', lastUpdated: '3小时前', desc: '针对项目立项需求输出可行性研究分析报告' },
  { id: 'sk-32', name: '行业分析报告', cat: 'doc', dept: '报告', accuracy: 91.6, ais: ['小拓', '小谋'], status: '审核中', lastUpdated: '4小时前', desc: '深度分析行业趋势、竞争格局和发展机会' },
  // 讲话
  { id: 'sk-33', name: '开幕致辞', cat: 'doc', dept: '讲话', accuracy: 92.3, ais: ['小智'], status: '已发布', lastUpdated: '2小时前', desc: '撰写会议或活动的开幕致辞稿件' },
  { id: 'sk-34', name: '主题演讲', cat: 'doc', dept: '讲话', accuracy: 90.5, ais: ['小雅'], status: '已发布', lastUpdated: '3小时前', desc: '围绕特定主题撰写有影响力的演讲稿' },
  { id: 'sk-35', name: '颁奖词', cat: 'doc', dept: '讲话', accuracy: 88.7, ais: ['小杰'], status: '测试中', lastUpdated: '4小时前', desc: '撰写表彰先进人物的颁奖词和致敬语' },
  { id: 'sk-36', name: '祝酒词', cat: 'doc', dept: '讲话', accuracy: 86.3, ais: ['小慧'], status: '审核中', lastUpdated: '5小时前', desc: '撰写宴会、庆典等场合的祝酒词' },
  { id: 'sk-37', name: '电视讲话稿', cat: 'doc', dept: '讲话', accuracy: 89.9, ais: ['小智'], status: '已发布', lastUpdated: '6小时前', desc: '撰写适合电视播报的正式讲话稿件' },
  // 品宣
  { id: 'sk-38', name: '品牌故事', cat: 'doc', dept: '品宣', accuracy: 94.1, ais: ['小拓'], status: '已发布', lastUpdated: '1小时前', desc: '撰写品牌起源、发展和核心价值的叙事文章' },
  { id: 'sk-39', name: '产品说明书', cat: 'doc', dept: '品宣', accuracy: 95.3, ais: ['小匠'], status: '已发布', lastUpdated: '2小时前', desc: '编写清晰准确的产品功能和使用说明文档' },
  { id: 'sk-40', name: '宣传文案', cat: 'doc', dept: '品宣', accuracy: 92.8, ais: ['小拓', '小雅'], status: '已发布', lastUpdated: '3小时前', desc: '撰写具有传播力和感染力的宣传推广文案' },
  { id: 'sk-41', name: '新闻通稿', cat: 'doc', dept: '品宣', accuracy: 91.4, ais: ['小杰'], status: '已发布', lastUpdated: '4小时前', desc: '撰写企业新闻事件的官方通稿' },
  { id: 'sk-42', name: '社交媒体推文', cat: 'doc', dept: '品宣', accuracy: 93.7, ais: ['小慧', '小拓'], status: '已发布', lastUpdated: '5小时前', desc: '撰写适合社交平台传播的短文案内容' },
  // 运营
  { id: 'sk-43', name: '运营周报', cat: 'doc', dept: '运营', accuracy: 94.6, ais: ['小巡'], status: '已发布', lastUpdated: '1小时前', desc: '自动汇总运营数据生成周度运营报告' },
  { id: 'sk-44', name: '活动策划方案', cat: 'doc', dept: '运营', accuracy: 90.2, ais: ['小勤'], status: '已发布', lastUpdated: '2小时前', desc: '策划完整的线上线下活动执行方案' },
  { id: 'sk-45', name: '用户运营手册', cat: 'doc', dept: '运营', accuracy: 88.9, ais: ['小达'], status: '测试中', lastUpdated: '3小时前', desc: '编写用户分层运营策略和操作手册' },
  { id: 'sk-46', name: '数据分析报告', cat: 'doc', dept: '运营', accuracy: 92.5, ais: ['小账'], status: '已发布', lastUpdated: '4小时前', desc: '对运营数据进行多维度分析并输出报告' },
  { id: 'sk-47', name: 'SOP 标准作业流程', cat: 'doc', dept: '运营', accuracy: 91.1, ais: ['小匠'], status: '已发布', lastUpdated: '5小时前', desc: '编写标准化的作业流程和操作指南' },
  { id: 'sk-48', name: '项目复盘报告', cat: 'doc', dept: '运营', accuracy: 87.4, ais: ['小专'], status: '审核中', lastUpdated: '6小时前', desc: '对项目执行过程进行系统复盘和总结' },
  // 请示
  { id: 'sk-49', name: '工作请示', cat: 'doc', dept: '请示', accuracy: 93.2, ais: ['小文'], status: '已发布', lastUpdated: '1小时前', desc: '撰写日常工作事项的请示报告' },
  { id: 'sk-50', name: '经费请示', cat: 'doc', dept: '请示', accuracy: 91.8, ais: ['小算'], status: '已发布', lastUpdated: '2小时前', desc: '撰写经费申请和预算审批的请示文件' },
  { id: 'sk-51', name: '人事请示', cat: 'doc', dept: '请示', accuracy: 90.4, ais: ['小文'], status: '已发布', lastUpdated: '3小时前', desc: '撰写人事任免、调动等事项的请示' },
  { id: 'sk-52', name: '立项请示', cat: 'doc', dept: '请示', accuracy: 89.6, ais: ['小谋'], status: '审核中', lastUpdated: '4小时前', desc: '撰写项目立项申请的正式请示文件' },
  // 通知
  { id: 'sk-53', name: '会议通知', cat: 'doc', dept: '通知', accuracy: 95.7, ais: ['小勤'], status: '已发布', lastUpdated: '1小时前', desc: '撰写各类会议的通知和议程安排' },
  { id: 'sk-54', name: '放假通知', cat: 'doc', dept: '通知', accuracy: 94.3, ais: ['小勤'], status: '已发布', lastUpdated: '2小时前', desc: '撰写节假日放假安排和值班通知' },
  { id: 'sk-55', name: '任免通知', cat: 'doc', dept: '通知', accuracy: 92.8, ais: ['小文'], status: '已发布', lastUpdated: '3小时前', desc: '撰写人事任免和职务调整的正式通知' },
  { id: 'sk-56', name: '制度发布通知', cat: 'doc', dept: '通知', accuracy: 91.5, ais: ['小正'], status: '已发布', lastUpdated: '4小时前', desc: '撰写新制度、新政策的发布通知文件' },
  { id: 'sk-57', name: '活动通知', cat: 'doc', dept: '通知', accuracy: 90.1, ais: ['小拓'], status: '已发布', lastUpdated: '5小时前', desc: '撰写各类文体活动、培训活动的通知' },
  { id: 'sk-58', name: '紧急通知', cat: 'doc', dept: '通知', accuracy: 93.6, ais: ['小安'], status: '测试中', lastUpdated: '6小时前', desc: '撰写突发事件和安全警示的紧急通知' },
  // ===== 通用数据类 =====
  // 数据采集
  { id: 'sk-59', name: '网页数据抓取', cat: 'data', dept: '数据采集', accuracy: 94.8, ais: ['小巡'], status: '已发布', lastUpdated: '1小时前', desc: '自动抓取目标网页的结构化数据' },
  { id: 'sk-60', name: 'API 数据接入', cat: 'data', dept: '数据采集', accuracy: 93.2, ais: ['小络'], status: '已发布', lastUpdated: '2小时前', desc: '通过 API 接口自动接入外部数据源' },
  { id: 'sk-61', name: '传感器数据采集', cat: 'data', dept: '数据采集', accuracy: 91.5, ais: ['小火'], status: '已发布', lastUpdated: '3小时前', desc: '采集 IoT 传感器和设备实时数据' },
  { id: 'sk-62', name: '日志数据汇聚', cat: 'data', dept: '数据采集', accuracy: 92.7, ais: ['小巡'], status: '已发布', lastUpdated: '4小时前', desc: '多源日志数据的统一汇聚和格式化' },
  // 数据处理
  { id: 'sk-63', name: '数据清洗', cat: 'data', dept: '数据处理', accuracy: 95.6, ais: ['小账'], status: '已发布', lastUpdated: '1小时前', desc: '自动检测和修复数据中的异常和缺失值' },
  { id: 'sk-64', name: '数据脱敏', cat: 'data', dept: '数据处理', accuracy: 94.3, ais: ['小正'], status: '已发布', lastUpdated: '2小时前', desc: '对敏感数据进行自动脱敏处理' },
  { id: 'sk-65', name: '数据格式转换', cat: 'data', dept: '数据处理', accuracy: 93.8, ais: ['小匠'], status: '已发布', lastUpdated: '3小时前', desc: '多格式数据间的自动转换与映射' },
  { id: 'sk-66', name: '数据标注', cat: 'data', dept: '数据处理', accuracy: 90.4, ais: ['小达'], status: '测试中', lastUpdated: '4小时前', desc: '自动标注训练数据集中的实体和标签' },
  // 数据分析
  { id: 'sk-67', name: '趋势分析', cat: 'data', dept: '数据分析', accuracy: 93.5, ais: ['小账'], status: '已发布', lastUpdated: '1小时前', desc: '识别数据中的长期趋势和周期性模式' },
  { id: 'sk-68', name: '相关性分析', cat: 'data', dept: '数据分析', accuracy: 91.8, ais: ['小拓'], status: '已发布', lastUpdated: '2小时前', desc: '分析变量之间的相关关系和影响因子' },
  { id: 'sk-69', name: '异常检测', cat: 'data', dept: '数据分析', accuracy: 92.6, ais: ['小巡'], status: '已发布', lastUpdated: '3小时前', desc: '自动识别数据中的异常模式和离群点' },
  { id: 'sk-70', name: '归因分析', cat: 'data', dept: '数据分析', accuracy: 88.9, ais: ['小谋'], status: '测试中', lastUpdated: '4小时前', desc: '追踪结果变化的驱动因素和贡献度' },
  { id: 'sk-71', name: '预测建模', cat: 'data', dept: '数据分析', accuracy: 86.3, ais: ['小慧'], status: '迭代中', lastUpdated: '5小时前', desc: '基于历史数据构建预测模型和趋势推演' },
  // 数据可视化
  { id: 'sk-72', name: '图表自动生成', cat: 'data', dept: '数据可视化', accuracy: 94.7, ais: ['小雅'], status: '已发布', lastUpdated: '1小时前', desc: '根据数据特征自动选择并生成最佳图表' },
  { id: 'sk-73', name: '大屏看板设计', cat: 'data', dept: '数据可视化', accuracy: 92.1, ais: ['小慧'], status: '已发布', lastUpdated: '2小时前', desc: '设计数据大屏和实时监控看板布局' },
  { id: 'sk-74', name: '报表模板生成', cat: 'data', dept: '数据可视化', accuracy: 91.3, ais: ['小杰'], status: '已发布', lastUpdated: '3小时前', desc: '自动生成格式化的数据报表模板' },
  { id: 'sk-75', name: '数据故事化', cat: 'data', dept: '数据可视化', accuracy: 87.6, ais: ['小拓'], status: '审核中', lastUpdated: '4小时前', desc: '将数据洞察转化为叙事性的图文报告' },
  // ===== 办公OCR =====
  // 支付凭证识别
  { id: 'sk-76', name: '银行回单识别', cat: 'ocr', dept: '支付凭证识别', accuracy: 96.3, ais: ['小算'], status: '已发布', lastUpdated: '1小时前', desc: '自动识别银行回单中的交易信息' },
  { id: 'sk-77', name: '发票识别', cat: 'ocr', dept: '支付凭证识别', accuracy: 95.8, ais: ['小算', '小账'], status: '已发布', lastUpdated: '2小时前', desc: '识别增值税发票和普通发票的全部字段' },
  { id: 'sk-78', name: '收据识别', cat: 'ocr', dept: '支付凭证识别', accuracy: 93.4, ais: ['小账'], status: '已发布', lastUpdated: '3小时前', desc: '识别各类收据的手写和打印内容' },
  // 票据识别
  { id: 'sk-79', name: '支票识别', cat: 'ocr', dept: '票据识别', accuracy: 94.7, ais: ['小算'], status: '已发布', lastUpdated: '1小时前', desc: '识别支票上的金额、日期和签章信息' },
  { id: 'sk-80', name: '汇票识别', cat: 'ocr', dept: '票据识别', accuracy: 92.9, ais: ['小账'], status: '已发布', lastUpdated: '2小时前', desc: '识别银行汇票和商业汇票的关键信息' },
  { id: 'sk-81', name: '本票识别', cat: 'ocr', dept: '票据识别', accuracy: 91.5, ais: ['小算'], status: '测试中', lastUpdated: '3小时前', desc: '识别银行本票的票面信息和防伪标识' },
  // 合同识别
  { id: 'sk-82', name: '合同关键条款提取', cat: 'ocr', dept: '合同识别', accuracy: 93.8, ais: ['小正'], status: '已发布', lastUpdated: '1小时前', desc: '自动提取合同中的核心条款和关键数据' },
  { id: 'sk-83', name: '印章识别', cat: 'ocr', dept: '合同识别', accuracy: 92.4, ais: ['小正'], status: '已发布', lastUpdated: '2小时前', desc: '识别合同上的公章、签署章和骑缝章' },
  { id: 'sk-84', name: '合同对比', cat: 'ocr', dept: '合同识别', accuracy: 90.1, ais: ['小正', '小文'], status: '测试中', lastUpdated: '3小时前', desc: '对比两份合同的内容差异和条款变更' },
  // 收入确认
  { id: 'sk-85', name: '收入流水识别', cat: 'ocr', dept: '收入确认', accuracy: 95.2, ais: ['小账'], status: '已发布', lastUpdated: '1小时前', desc: '识别银行流水中的收入项目和金额' },
  { id: 'sk-86', name: '回单匹配', cat: 'ocr', dept: '收入确认', accuracy: 93.6, ais: ['小算'], status: '已发布', lastUpdated: '2小时前', desc: '自动匹配回单与应收账款的对应关系' },
  { id: 'sk-87', name: '收入确认报告', cat: 'ocr', dept: '收入确认', accuracy: 91.3, ais: ['小账', '小算'], status: '审核中', lastUpdated: '3小时前', desc: '生成基于识别结果的收入确认报告' },
]

const newSkillTemplates = [
  { name: '情感识别增强', desc: '提升AI对用户情绪的识别准确率', category: 'NLP' },
  { name: '多轮对话管理', desc: '优化复杂对话流程的状态管理能力', category: '对话' },
  { name: '数据分析可视化', desc: '让AI能自动生成数据报表和可视化图表', category: '分析' },
  { name: '知识图谱构建', desc: '构建领域知识图谱，提升关联查询能力', category: '知识' },
]

const collabSkills = [
  { id: 'cs-1', name: '跨部门工单协同', cat: 'business', members: ['小雅', '小杰', '小算'], status: '已发布', deps: ['工单分类', '客服话术', '报销审核'], desc: '打通客服与财务部门的工单流转，实现跨部门自动协同处理' },
  { id: 'cs-2', name: '员工全生命周期管理', cat: 'business', members: ['小文', '小勤', '小达'], status: '已发布', deps: ['简历筛选', '入职引导', '会议管理'], desc: '从招聘到离职的全流程员工管理自动化协同' },
  { id: 'cs-3', name: '智能运维大脑', cat: 'business', members: ['小巡', '小修', '小雅'], status: '已发布', deps: ['故障诊断', '自动修复', '客服话术'], desc: 'AI驱动的智能运维中枢，自动发现、诊断、修复并通知用户' },
  { id: 'cs-4', name: '财务合规双审', cat: 'business', members: ['小算', '小账', '小文'], status: '已发布', deps: ['报销审核', '报表分析', '简历筛选'], desc: '财务与合规双重审核流程，确保报销和报表的准确性' },
  { id: 'cs-5', name: '企业新闻发布流程', cat: 'general', members: ['小雅', '小拓', '小杰'], status: '已发布', deps: ['新闻通稿', '品牌传播', '媒体分发'], desc: '企业新闻内容的撰写、审核与多渠道发布协同' },
  { id: 'cs-6', name: '文档协作编审', cat: 'general', members: ['小慧', '小正', '小勤'], status: '已发布', deps: ['文档编辑', '合规审查', '归档管理'], desc: '多部门协作的文档编写、合规审查与归档管理流程' },
]

const orchestrateAgents = [
  { id: 'oa-1', name: '领导驾驶仓', cat: 'business', icon: '📊', desc: '为管理层提供全局数据视图和决策支持的AI驾驶舱', members: ['小智', '小谋', '小拓'], status: '已发布', skills: ['数据聚合', '趋势分析', '异常预警'] },
  { id: 'oa-2', name: '科创助手', cat: 'business', icon: '🔬', desc: '辅助技术研发和创新探索的AI科创助手', members: ['小慧', '小巡', '小雅'], status: '已发布', skills: ['技术调研', '专利分析', '实验设计'] },
  { id: 'oa-3', name: '朝阳小智（数字宣传员）', cat: 'general', icon: '🌟', desc: '企业品牌形象的数字宣传员，负责对外内容输出', members: ['小拓', '小雅', '小杰'], status: '已发布', skills: ['品牌传播', '内容创作', '媒体分发'] },
  { id: 'oa-4', name: '值班长助手', cat: 'business', icon: '🛡️', desc: '7x24小时值班监控与应急响应的智能助手', members: ['小巡', '小修', '小安'], status: '已发布', skills: ['状态监控', '告警处理', '应急调度'] },
]

export default function Training() {
  const [searchParams] = useSearchParams()
  const tab = (searchParams.get('tab') as InnTab) || 'iterate'
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null)
  const [selectedSkill, setSelectedSkill] = useState<typeof skillData[0] | null>(null)
  const [activeCat, setActiveCat] = useState('business')
  const [deptTab, setDeptTab] = useState('')
  const [formDepts, setFormDepts] = useState<string[]>([])
  const [deptOpen, setDeptOpen] = useState(false)
  const [testInput, setTestInput] = useState('')
  const [testLog, setTestLog] = useState<{ role: string; text: string }[]>([])
  const [orchCat, setOrchCat] = useState('business')
  const [orchExpanded, setOrchExpanded] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingSkill, setEditingSkill] = useState<typeof skillData[0] | null>(null)
  const [editDialog, setEditDialog] = useState<{ role: string; text: string }[]>([])
  const [editInput, setEditInput] = useState('')
  const [editRunLog, setEditRunLog] = useState<string[]>([])
  const [topoEdges, setTopoEdges] = useState<{ from: number; to: number }[]>([])
  const [topoSelected, setTopoSelected] = useState<number | null>(null)
  const [topoCtx, setTopoCtx] = useState<{ x: number; y: number; idx: number } | null>(null)
  const [dragNode, setDragNode] = useState<{ idx: number; startX: number; startY: number; nodeTop: number; nodeLeft: number } | null>(null)
  const [nodePositions, setNodePositions] = useState<{ top: number; left: number }[]>([])
  const [selectedEmps, setSelectedEmps] = useState<string[]>(editingSkill ? [...editingSkill.ais] : [])
  const [selectedDS, setSelectedDS] = useState<string[]>(['知识库'])
  const [selectedSkills, setSelectedSkills] = useState<string[]>(editingSkill ? [editingSkill.name] : [])

  useEffect(() => {
    if (editingSkill) {
      const steps = ['加载技能配置...', '初始化推理引擎...', '加载关联数据...', '技能就绪，等待输入...']
      let i = 0
      setEditRunLog([steps[0]])
      runIntervalRef.current = setInterval(() => {
        i++
        if (i < steps.length) {
          setEditRunLog((prev) => [...prev, steps[i]])
        } else {
          if (runIntervalRef.current) clearInterval(runIntervalRef.current)
        }
      }, 800)
    }
    return () => { if (runIntervalRef.current) clearInterval(runIntervalRef.current) }
  }, [editingSkill])

  const runIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const categories = [
    { key: 'business', label: '业务类', icon: 'rect' },
    { key: 'doc', label: '通用文档类', icon: 'file' },
    { key: 'data', label: '通用数据类', icon: 'chart' },
    { key: 'ocr', label: '办公OCR', icon: 'scan' },
  ]

  const catSkills = skillData.filter((s) => s.cat === activeCat)
  const deptList = [...new Set(catSkills.map((s) => s.dept))]
  const activeDept = deptTab && deptList.includes(deptTab) ? deptTab : deptList[0] || ''
  const filteredSkills = catSkills.filter((s) => s.dept === activeDept)

  const deptOptions = [
    { value: 'cs', label: '客服部' }, { value: 'hr', label: '人力资源部' }, { value: 'fin', label: '财务部' },
    { value: 'admin', label: '行政部' }, { value: 'ops', label: '运维部' }, { value: 'rd', label: '科创部' },
    { value: 'chairman', label: '董事长办公室' }, { value: 'prod', label: '生产运营部' },
    { value: 'invest', label: '战略投资部' }, { value: 'safety', label: '安环环保部' },
    { value: 'legal', label: '法务合规部' }, { value: 'construct', label: '工程建设部' },
    { value: 'market', label: '市场业务部' },
  ]

  const toggleDept = (v: string) => {
    setFormDepts((prev) => prev.includes(v) ? prev.filter((d) => d !== v) : [...prev, v])
  }

  const statusClass = (s: string) => {
    if (s === '迭代中' || s === '测试中' || s === '编排中' || s === '设计中') return 'updating'
    if (s === '审核中') return 'warning'
    return 'published'
  }

  const sendTest = () => {
    if (!testInput.trim() || !selectedSkill) return
    setTestLog((prev) => [...prev, { role: 'user', text: testInput.trim() }])
    setTestInput('')
    setTimeout(() => {
      setTestLog((prev) => [...prev, { role: 'ai', text: `基于「${selectedSkill!.name}」技能分析：已收到测试请求，当前准确率 ${selectedSkill!.accuracy}%，正在推理中...` }])
    }, 600)
  }

  const allEmployees = [
    { name: '小雅', role: '客服 AI', dept: '客服部', avatar: '🎧' },
    { name: '小杰', role: '客服 AI', dept: '客服部', avatar: '🎧' },
    { name: '小慧', role: '客服 AI', dept: '客服部', avatar: '🎧' },
    { name: '小文', role: 'HR AI', dept: 'HR部', avatar: '👥' },
    { name: '小达', role: 'HR AI', dept: 'HR部', avatar: '👥' },
    { name: '小算', role: '财务 AI', dept: '财务部', avatar: '💰' },
    { name: '小账', role: '财务 AI', dept: '财务部', avatar: '💰' },
    { name: '小勤', role: '行政 AI', dept: '行政部', avatar: '📋' },
    { name: '小巡', role: '运维 AI', dept: '运维部', avatar: '🔧' },
    { name: '小修', role: '运维 AI', dept: '运维部', avatar: '🔧' },
    { name: '小智', role: '董事长助理', dept: '董事长办公室', avatar: '🏛️' },
    { name: '小匠', role: '生产管理 AI', dept: '生产运营部', avatar: '🏭' },
    { name: '小火', role: '热工 AI', dept: '生产运营部', avatar: '🔥' },
    { name: '小专', role: '专工 AI', dept: '生产运营部', avatar: '🔧' },
    { name: '小络', role: '网络 AI', dept: '生产运营部', avatar: '🌐' },
    { name: '小谋', role: '战略投资 AI', dept: '战略投资部', avatar: '📈' },
    { name: '小安', role: '安环 AI', dept: '安环环保部', avatar: '🌿' },
    { name: '小正', role: '法务 AI', dept: '法务合规部', avatar: '⚖️' },
    { name: '小建', role: '工程 AI', dept: '工程建设部', avatar: '🏗️' },
    { name: '小拓', role: '市场 AI', dept: '市场业务部', avatar: '📊' },
    { name: '张明', role: '项目经理', dept: '客服部', avatar: '👤' },
    { name: '李芳', role: 'HR经理', dept: 'HR部', avatar: '👤' },
    { name: '陈静', role: '财务经理', dept: '财务部', avatar: '👤' },
    { name: '吴涛', role: '运维主管', dept: '运维部', avatar: '👤' },
    { name: '王磊', role: '生产主管', dept: '生产运营部', avatar: '👤' },
    { name: '赵总', role: '战略总监', dept: '战略投资部', avatar: '👤' },
  ]

  const allSkillNames = skillData.map((s) => s.name)

  const generateDefaultEdges = (dataSources: string[], skillNames: string[], employees: string[]) => {
    const totalInputs = dataSources.length
    const totalProcesses = skillNames.length
    const edges: { from: number; to: number }[] = []
    dataSources.forEach((_, di) => {
      skillNames.forEach((_, si) => {
        edges.push({ from: di, to: totalInputs + si })
      })
    })
    skillNames.forEach((_, si) => {
      employees.forEach((_, ei) => {
        edges.push({ from: totalInputs + si, to: totalInputs + totalProcesses + ei })
      })
    })
    return edges
  }

  if (editingSkill) {
    return (
      <div className="training-page">
        <div className="edit-skill-topbar">
          <div className="edit-skill-topbar-left">
            <button className="skill-back" onClick={() => { setEditingSkill(null); setEditDialog([]); setEditRunLog([]); if (runIntervalRef.current) clearInterval(runIntervalRef.current) }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4L6 9l5 5" /></svg>
              返回
            </button>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>编辑技能 - {editingSkill.name}</h2>
            <span className="kb-status published" style={{ marginLeft: 8 }}>{editingSkill.status}</span>
          </div>
          <div className="edit-skill-topbar-right">
            <select className="form-input" style={{ width: 100, cursor: 'pointer', fontSize: 12 }}>
              <option>v2.3.1</option>
              <option>v2.3.0</option>
              <option>v2.2.0</option>
              <option>v2.1.0</option>
              <option>v2.0.0</option>
              <option>v1.3.0</option>
            </select>
            <button className="btn btn-outline" style={{ fontSize: 12, padding: '6px 14px' }}>自主演进</button>
            <button className="btn btn-outline" style={{ fontSize: 12, padding: '6px 14px' }}>评估</button>
            <button className="btn btn-outline" style={{ fontSize: 12, padding: '6px 14px' }}>调试</button>
            <button className="btn btn-primary" style={{ fontSize: 12, padding: '6px 14px' }}>发布</button>
          </div>
        </div>
        <div className="edit-skill-layout">
          <div className="edit-skill-left">
            <div className="edit-skill-panel">
              <h3 className="edit-skill-panel-title">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="5" cy="4" r="2" /><path d="M1 12v-1a4 4 0 014-4h2a4 4 0 014 4v1" /></svg>
                员工 + AI 员工
              </h3>
              <div className="edit-skill-employee-list">
                {allEmployees.map((emp, i) => (
                  <div key={i} className="edit-emp-item">
                    <span className="edit-emp-avatar">{emp.avatar}</span>
                    <div className="edit-emp-info">
                      <div className="edit-emp-name">{emp.name}</div>
                      <div className="edit-emp-role">{emp.dept} · {emp.role}</div>
                    </div>
                    <label className="edit-emp-check">
                      <input type="checkbox" checked={selectedEmps.includes(emp.name)} onChange={() => {
                        setSelectedEmps((prev) => prev.includes(emp.name) ? prev.filter((n) => n !== emp.name) : [...prev, emp.name])
                      }} />
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div className="edit-skill-panel">
              <h3 className="edit-skill-panel-title">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 2h10v10H2z" /><path d="M2 5h10M5 2v10" /></svg>
                数据源
              </h3>
              <div className="edit-skill-list-scroll" style={{ maxHeight: 130 }}>
                {['知识库', '数据库', '对象存储', 'API 接口'].map((ds) => (
                  <div key={ds} className="edit-emp-item">
                    <span className="edit-emp-name" style={{ flex: 1 }}>{ds}</span>
                    <label className="edit-emp-check"><input type="checkbox" checked={selectedDS.includes(ds)} onChange={() => {
                      setSelectedDS((prev) => prev.includes(ds) ? prev.filter((n) => n !== ds) : [...prev, ds])
                    }} /></label>
                  </div>
                ))}
              </div>
            </div>
            <div className="edit-skill-panel">
              <h3 className="edit-skill-panel-title">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="1" width="12" height="12" rx="2" /><path d="M5 7l2 2 4-4" /></svg>
                技能列表
              </h3>
              <div className="edit-skill-list-scroll" style={{ maxHeight: 160 }}>
                {allSkillNames.map((name, i) => (
                  <div key={i} className="edit-emp-item">
                    <span className="edit-emp-name" style={{ flex: 1 }}>{name}</span>
                    <label className="edit-emp-check"><input type="checkbox" checked={selectedSkills.includes(name)} onChange={() => {
                      setSelectedSkills((prev) => prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name])
                    }} /></label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="edit-skill-mid">
            <h3 className="edit-skill-panel-title">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="7" cy="7" r="5" /><path d="M7 4v3l2 2" /></svg>
              技能拓扑
            </h3>
            <div className="edit-topology">
              <div className="topo-canvas" onClick={() => setTopoCtx(null)} onMouseMove={(e) => {
                if (!dragNode) return
                const dx = e.clientX - dragNode.startX
                const dy = e.clientY - dragNode.startY
                setNodePositions((prev) => {
                  const next = [...prev]
                  next[dragNode.idx] = { top: Math.max(0, dragNode.nodeTop + dy), left: Math.max(0, dragNode.nodeLeft + dx) }
                  return next
                })
              }} onMouseUp={() => setDragNode(null)} onMouseLeave={() => setDragNode(null)}>
                {(() => {
                  const topoInputs = selectedDS.map((n) => ({ name: n, type: 'input' as const }))
                  const topoProcesses = selectedSkills.map((n) => ({ name: n, type: 'process' as const }))
                  const topoOutputs = selectedEmps.map((n) => ({ name: n, type: 'output' as const }))
                  const nodes = [...topoInputs, ...topoProcesses, ...topoOutputs]
                  const defaultPositions = nodes.map((_, i) => {
                    const col = i < topoInputs.length ? 0 : i < topoInputs.length + topoProcesses.length ? 1 : 2
                    const row = col === 0 ? i : col === 1 ? i - topoInputs.length : i - topoInputs.length - topoProcesses.length
                    return { top: 40 + row * 50, left: 20 + col * 170 }
                  })
                  if (nodePositions.length !== nodes.length) setNodePositions(defaultPositions)
                  const positions = nodePositions.length === nodes.length ? nodePositions : defaultPositions
                  return (
                    <>
                      {nodes.map((n, i) => (
                        <div
                          key={i}
                          className={`topo-node topo-${n.type}${topoSelected === i ? ' selected' : ''}${dragNode?.idx === i ? ' dragging' : ''}`}
                          style={{ top: positions[i].top, left: positions[i].left }}
                           onMouseDown={(e) => {
                            if (e.button !== 0) return
                            setDragNode({ idx: i, startX: e.clientX, startY: e.clientY, nodeTop: positions[i].top, nodeLeft: positions[i].left })
                          }}
                          onClick={(e) => {
                            e.stopPropagation()
                            if (topoSelected !== null && topoSelected !== i) {
                              setTopoEdges((prev) => {
                                const exists = prev.some((e) => e.from === topoSelected && e.to === i)
                                return exists ? prev : [...prev, { from: topoSelected, to: i }]
                              })
                              setTopoSelected(null)
                            } else {
                              setTopoSelected(topoSelected === i ? null : i)
                            }
                          }}
                          onContextMenu={(e) => {
                            e.preventDefault()
                            setTopoCtx({ x: e.clientX, y: e.clientY, idx: i })
                          }}
                        >
                          <span className="topo-node-type">{n.type === 'input' ? '📥' : n.type === 'process' ? '⚙️' : '📤'}</span>
                          {n.name}
                        </div>
                      ))}
                      <svg className="topo-lines" width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0, zIndex: 1, pointerEvents: 'none' }}>
                        {topoEdges.map((e, i) => {
                          const f = positions[e.from], t = positions[e.to]
                          if (!f || !t) return null
                          return (
                            <path
                              key={i}
                              d={`M${f.left + 60} ${f.top + 14} L${t.left} ${t.top + 14}`}
                              stroke={topoSelected === e.from ? 'var(--accent)' : 'rgba(0,212,255,0.3)'}
                              strokeWidth="2"
                              fill="none"
                              strokeDasharray={e.from < 4 && e.to >= 4 ? 'none' : '4,4'}
                              style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                              onClick={() => setTopoSelected(e.from === topoSelected ? e.to : e.from)}
                              onContextMenu={(ev) => {
                                ev.preventDefault()
                                setTopoEdges((prev) => prev.filter((_, ei) => ei !== i))
                              }}
                            />
                          )
                        })}
                      </svg>
                    </>
                    )
                })()}
              </div>
              {topoSelected !== null && (
                <div className="topo-hint">已选中节点，点击另一节点创建连线</div>
              )}
              {topoCtx && (
                <div className="topo-context-menu" style={{ position: 'fixed', top: topoCtx.y, left: topoCtx.x, zIndex: 1000 }}>
                  <button className="topo-context-item" onClick={() => { setTopoCtx(null) }}>断开此节点所有连线</button>
                  <button className="topo-context-item" onClick={() => {
                    setTopoEdges((prev) => prev.filter((e) => e.from !== topoCtx.idx && e.to !== topoCtx.idx))
                    setTopoCtx(null)
                  }}>删除节点连线</button>
                </div>
              )}
            </div>
          </div>
          <div className="edit-skill-right">
            <h3 className="edit-skill-panel-title">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 7A4 4 0 113 7a4 4 0 018 0z" /><path d="M4 7h6" /></svg>
              运行对话框
            </h3>
            <div className="edit-dialog-log">
              {editRunLog.map((log, i) => (
                <div key={i} className="edit-run-log">{log}</div>
              ))}
            </div>
            <div className="edit-dialog-msgs">
              {editDialog.map((m, i) => (
                <div key={i} className={`edit-dialog-msg ${m.role}`}>
                  <div className="edit-dialog-bubble">{m.text}</div>
                </div>
              ))}
            </div>
            <div className="edit-dialog-input">
              <input value={editInput} onChange={(e) => setEditInput(e.target.value)} onKeyDown={(e) => {
                if (e.key === 'Enter' && editInput.trim()) {
                  setEditDialog((prev) => [...prev, { role: 'user', text: editInput.trim() }])
                  setEditInput('')
                  setTimeout(() => {
                    setEditDialog((prev) => [...prev, { role: 'ai', text: `技能「${editingSkill.name}」运行中，当前准确率 ${editingSkill.accuracy}%` }])
                  }, 500)
                }
              }} placeholder={`测试「${editingSkill.name}」...`} />
              <button onClick={() => {
                if (!editInput.trim()) return
                setEditDialog((prev) => [...prev, { role: 'user', text: editInput.trim() }])
                setEditInput('')
                setTimeout(() => {
                  setEditDialog((prev) => [...prev, { role: 'ai', text: `技能「${editingSkill.name}」运行中，当前准确率 ${editingSkill.accuracy}%` }])
                }, 500)
              }}>发送</button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (selectedSkill) {
    return (
      <div className="training-page">
        <div className="skill-detail-topbar">
          <button className="skill-back" onClick={() => { setSelectedSkill(null); setTestLog([]) }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4L6 9l5 5" /></svg>
            返回技能列表
          </button>
          <div className="skill-detail-title">
            <h2>{selectedSkill.name}</h2>
            <span className="skill-detail-meta">{selectedSkill.dept} · 准确率 {selectedSkill.accuracy}%</span>
          </div>
        </div>
        <div className="skill-detail-grid">
          <div className="skill-detail-section">
            <h3 className="skill-detail-section-title">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2H5a1.5 1.5 0 00-1.5 1.5v9A1.5 1.5 0 005 14h6a1.5 1.5 0 001.5-1.5V5L10 2z" /><path d="M10 2v4h4" /></svg>
              训练数据集
            </h3>
            <div className="skill-dataset-list">
              <div className="skill-dataset-item"><span className="skill-dataset-name">客服对话语料_v7.json</span><span className="skill-dataset-meta">12,500条 · 已标注</span><span className="skill-dataset-status done">已加载</span></div>
              <div className="skill-dataset-item"><span className="skill-dataset-name">历史工单记录_2026Q1.csv</span><span className="skill-dataset-meta">8,320条 · 已清洗</span><span className="skill-dataset-status done">已加载</span></div>
              <div className="skill-dataset-item"><span className="skill-dataset-name">用户反馈标注集_v3.xlsx</span><span className="skill-dataset-meta">3,150条</span><span className="skill-dataset-status done">已加载</span></div>
              <div className="skill-dataset-item"><span className="skill-dataset-name">新增-在线会话抽样.jsonl</span><span className="skill-dataset-meta">2,800条 · 待标注</span><span className="skill-dataset-status pending">待处理</span></div>
            </div>
          </div>
          <div className="skill-detail-section">
            <h3 className="skill-detail-section-title">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="8" r="5.5" /><path d="M6 8l1.5 1.5L10 6" /></svg>
              测试数据集
            </h3>
            <div className="skill-dataset-list">
              <div className="skill-dataset-item"><span className="skill-dataset-name">回归测试集_v2.json</span><span className="skill-dataset-meta">3,200条</span><span className="skill-dataset-status done">通过</span></div>
              <div className="skill-dataset-item"><span className="skill-dataset-name">边缘Case集.json</span><span className="skill-dataset-meta">856条</span><span className="skill-dataset-status done">通过</span></div>
              <div className="skill-dataset-item"><span className="skill-dataset-name">对抗样本集_v1.jsonl</span><span className="skill-dataset-meta">420条</span><span className="skill-dataset-status warning">异常 2.3%</span></div>
              <div className="skill-dataset-item"><span className="skill-dataset-name">新场景-多轮对话测试.json</span><span className="skill-dataset-meta">1,100条</span><span className="skill-dataset-status pending">待测试</span></div>
            </div>
          </div>
          <div className="skill-detail-section skill-detail-chat">
            <h3 className="skill-detail-section-title">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 8A5 5 0 112 8a5 5 0 0111 0z" /><path d="M5 8h6" /></svg>
              临时测试对话框
            </h3>
            <div className="skill-test-log">
              {testLog.length === 0 && <div className="skill-test-empty">输入消息测试该技能的表现</div>}
              {testLog.map((m, i) => (
                <div key={i} className={`skill-test-msg ${m.role}`}>
                  <div className="skill-test-bubble">{m.text}</div>
                </div>
              ))}
            </div>
            <div className="skill-test-input">
              <input value={testInput} onChange={(e) => setTestInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendTest()} placeholder={`测试「${selectedSkill.name}」...`} />
              <button onClick={sendTest} disabled={!testInput.trim()}>发送</button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const tabLabels: Record<string, { title: string; desc: string }> = {
    iterate: { title: '常用技能', desc: 'AI员工常用技能列表与分类管理' },
    orchestrate: { title: '定制、协同、复杂技能', desc: '定制技能编排、跨AI协同流程与复杂技能管理' },
  }

  return (
    <div className="training-page">
      <header className="page-header">
        <div>
          <h1>{tabLabels[tab]?.title || '技能工厂'}</h1>
          <p className="page-desc">{tabLabels[tab]?.desc || ''}</p>
        </div>
      </header>

      {tab === 'iterate' && (
        <>
          <div className="inn-cat-tabs">
            {categories.map((c) => (
              <button key={c.key} className={`inn-cat-tab${activeCat === c.key ? ' active' : ''}`} onClick={() => { setActiveCat(c.key); setDeptTab('') }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  {c.icon === 'rect' ? <><rect x="1" y="1" width="14" height="14" rx="2" /><path d="M1 5h14M5 1v14" /></> : c.icon === 'file' ? <><path d="M10 2H4a1.5 1.5 0 00-1.5 1.5v9A1.5 1.5 0 004 14h8a1.5 1.5 0 001.5-1.5V6L10 2z" /><path d="M10 2v4h4" /></> : c.icon === 'chart' ? <><path d="M3 3h14v14H3z" /><path d="M3 8h14M8 3v14" /><circle cx="14" cy="12" r="2" /></> : <><path d="M3 3h10a2 2 0 012 2v10a2 2 0 01-2 2H3V3z" /><path d="M7 3v14M13 7h2M13 11h2" /></>}
                </svg>
                {c.label}
              </button>
            ))}
          </div>
          <div className="inn-dept-tabs">
            {deptList.map((d) => (
              <button key={d} className={`inn-dept-tab${activeDept === d ? ' active' : ''}`} onClick={() => setDeptTab(d)}>{d}</button>
            ))}
          </div>
          <div className="page-header-actions" style={{ marginBottom: 16 }}>
            <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>+ 新建技能</button>
          </div>
          <div className="inn-grid">
            {filteredSkills.map((sk) => (
              <div key={sk.id} className="inn-card" onClick={() => setExpandedSkill(expandedSkill === sk.id ? null : sk.id)}>
                <div className="inn-card-header">
                  <h3 className="inn-card-name">{sk.name}</h3>
                  <span className={`kb-status ${statusClass(sk.status)}`}>{sk.status}</span>
                </div>
                <div className="inn-card-meta">
                  <span>{sk.dept}</span>
                </div>
                <div className="inn-card-desc">{sk.desc}</div>
                <div className="inn-card-ais">
                  {sk.ais.map((a) => (
                    <span key={a} className="inn-ai-tag">{a}</span>
                  ))}
                </div>
                <div className="inn-card-footer">
                  <span className="inn-card-time">更新于 {sk.lastUpdated}</span>
                  <div className="inn-card-actions">
                    <button className="action-link" onClick={() => {
                      const ds = ['知识库']
                      const skills = [sk.name]
                      const emps = [...sk.ais]
                      setEditingSkill(sk); setSelectedDS(ds); setSelectedSkills(skills); setSelectedEmps(emps); setTopoEdges(generateDefaultEdges(ds, skills, emps)); setNodePositions([])
                    }}>编辑技能</button>
                  </div>
                </div>
                {expandedSkill === sk.id && (
                  <div className="inn-card-expanded">
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">当前版本</span><span>v2.3.1</span></div>
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">迭代次数</span><span>12次</span></div>
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">准确率</span><span className="inn-card-expanded-accent">{sk.accuracy}%</span></div>
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">拥有者</span><span>{sk.ais.join('、')}</span></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-card inn-create-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-card-header">
              <h3>新建技能</h3>
              <button className="modal-close" onClick={() => setShowCreateModal(false)}>×</button>
            </div>
            <div className="inn-create-layout">
              <div className="inn-create-templates">
                <h3 className="inn-section-title">技能模板</h3>
                <div className="inn-template-list">
                  {newSkillTemplates.map((tpl) => (
                    <div key={tpl.name} className="inn-template-card">
                      <div className="inn-template-top">
                        <h4>{tpl.name}</h4>
                        <span className="inn-template-cat">{tpl.category}</span>
                      </div>
                      <p className="inn-template-desc">{tpl.desc}</p>
                      <button className="btn btn-outline" style={{ width: '100%' }}>使用模板</button>
                    </div>
                  ))}
                </div>
              </div>
              <div className="inn-create-form">
                <h3 className="inn-section-title">快速创建技能</h3>
                <div className="inn-form">
                  <div className="form-group">
                    <label>技能名称</label>
                    <input type="text" className="form-input" placeholder="输入技能名称" />
                  </div>
                  <div className="form-group">
                    <label>技能描述</label>
                    <textarea className="form-textarea" placeholder="描述技能的功能和使用场景" rows={3} />
                  </div>
                  <div className="form-group">
                    <label>关联AI员工</label>
                    <select className="form-select">
                      <option>选择员工（可多选）</option>
                      <option>客服 AI - 小雅</option>
                      <option>HR AI - 小文</option>
                      <option>财务 AI - 小算</option>
                      <option>运维 AI - 小巡</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>所属部门（可多选）</label>
                    <div className="multi-select" onClick={() => setDeptOpen(!deptOpen)} onBlur={() => setTimeout(() => setDeptOpen(false), 200)} tabIndex={0}>
                      <div className="multi-select-trigger">
                        {formDepts.length === 0 ? <span className="multi-select-placeholder">选择部门...</span> : (
                          <div className="multi-select-tags">
                            {formDepts.map((d) => {
                              const opt = deptOptions.find((o) => o.value === d)
                              return <span key={d} className="multi-tag">{opt?.label || d}<button className="multi-tag-remove" onClick={(e) => { e.stopPropagation(); toggleDept(d) }}>×</button></span>
                            })}
                          </div>
                        )}
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 5l3 3 3-3" /></svg>
                      </div>
                      {deptOpen && (
                        <div className="multi-select-dropdown">
                          {deptOptions.map((opt) => (
                            <label key={opt.value} className="multi-option">
                              <input type="checkbox" checked={formDepts.includes(opt.value)} onChange={() => toggleDept(opt.value)} />
                              <span>{opt.label}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>创建方式类型</label>
                    <select className="form-input" style={{ cursor: 'pointer' }}>
                      <option>自进化</option>
                      <option>流程编排</option>
                      <option>模板</option>
                    </select>
                  </div>
                  <button className="btn btn-primary" style={{ width: '100%', marginTop: 8 }} onClick={() => setShowCreateModal(false)}>创建技能</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'orchestrate' && (
        <>
          <div className="page-header-actions" style={{ marginBottom: 16 }}>
            <button className="btn btn-primary" onClick={() => setShowCreateModal(true)}>+ 新建技能</button>
          </div>
          <div className="inn-cat-tabs" style={{ marginTop: 0 }}>
            <button className={`inn-cat-tab${orchCat === 'business' ? ' active' : ''}`} onClick={() => setOrchCat('business')}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="1" width="14" height="14" rx="2" /><path d="M1 5h14M5 1v14" /></svg>
              业务类
            </button>
            <button className={`inn-cat-tab${orchCat === 'general' ? ' active' : ''}`} onClick={() => setOrchCat('general')}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2H4a1.5 1.5 0 00-1.5 1.5v9A1.5 1.5 0 004 14h8a1.5 1.5 0 001.5-1.5V6L10 2z" /><path d="M10 2v4h4" /></svg>
              通用类
            </button>
          </div>
          <div className="inn-grid" style={{ marginBottom: 32 }}>
            {orchestrateAgents.filter((a) => a.cat === orchCat).map((ag) => (
              <div key={ag.id} className="inn-card" onClick={() => setOrchExpanded(orchExpanded === ag.id ? null : ag.id)}>
                <div className="inn-card-header">
                  <span style={{ fontSize: 24, marginRight: 8 }}>{ag.icon}</span>
                  <h3 className="inn-card-name" style={{ flex: 1 }}>{ag.name}</h3>
                  <span className="kb-status published">{ag.status}</span>
                </div>
                <div className="inn-card-desc">{ag.desc}</div>
                <div className="inn-card-meta">
                  <span>参与成员: {ag.members.join('、')}</span>
                </div>
                <div className="inn-card-deps">
                  <div className="inn-card-deps-label">核心技能</div>
                  <div className="inn-card-deps-list">
                    {ag.skills.map((s) => (
                      <span key={s} className="inn-dep-tag">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="inn-card-footer">
                  <button className="action-link" onClick={(e) => {
                    e.stopPropagation()
                    const ds = ['知识库', '数据库']
                    const skills = ag.skills
                    const emps = ag.members
                    setEditingSkill({ ...ag, dept: '智能体', accuracy: 93.7, ais: emps, lastUpdated: '刚刚', desc: ag.desc } as unknown as typeof skillData[0])
                    setSelectedDS(ds); setSelectedSkills(skills); setSelectedEmps(emps); setTopoEdges(generateDefaultEdges(ds, skills, emps)); setNodePositions([])
                  }}>编辑技能</button>
                </div>
                {orchExpanded === ag.id && (
                  <div className="inn-card-expanded">
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">当前版本</span><span>v1.2.0</span></div>
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">迭代次数</span><span>8次</span></div>
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">综合准确率</span><span className="inn-card-expanded-accent">93.7%</span></div>
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">关联技能</span><span>{ag.skills.join('、')}</span></div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="inn-grid">
            {collabSkills.filter((cs) => cs.cat === orchCat).map((cs) => (
              <div key={cs.id} className="inn-card" onClick={() => setOrchExpanded(orchExpanded === cs.id ? null : cs.id)}>
                <div className="inn-card-header">
                  <h3 className="inn-card-name">{cs.name}</h3>
                  <span className={`kb-status ${statusClass(cs.status)}`}>{cs.status}</span>
                </div>
                <div className="inn-card-desc">{cs.desc}</div>
                <div className="inn-card-meta">
                  <span>参与成员: {cs.members.join('、')}</span>
                </div>
                <div className="inn-card-deps">
                  <div className="inn-card-deps-label">依赖技能</div>
                  <div className="inn-card-deps-list">
                    {cs.deps.map((d) => (
                      <span key={d} className="inn-dep-tag">{d}</span>
                    ))}
                  </div>
                </div>
                <div className="inn-card-footer">
                  <button className="action-link" onClick={(e) => {
                    e.stopPropagation()
                    const ds = ['知识库', '数据库']
                    const skills = cs.deps
                    const emps = cs.members
                    setEditingSkill({ ...cs, dept: '协同流程', accuracy: 94.5, ais: emps, lastUpdated: '刚刚', desc: cs.desc } as unknown as typeof skillData[0])
                    setSelectedDS(ds); setSelectedSkills(skills); setSelectedEmps(emps); setTopoEdges(generateDefaultEdges(ds, skills, emps)); setNodePositions([])
                  }}>编辑技能</button>
                </div>
                {orchExpanded === cs.id && (
                  <div className="inn-card-expanded">
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">当前版本</span><span>v2.0.1</span></div>
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">迭代次数</span><span>15次</span></div>
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">综合准确率</span><span className="inn-card-expanded-accent">94.5%</span></div>
                    <div className="inn-card-expanded-row"><span className="inn-card-expanded-label">关联部门</span><span>{cs.members.length} 个</span></div>
                  </div>
                )}
              </div>
              ))}
            </div>
          </>
        )}
      </div>
    )
  }
