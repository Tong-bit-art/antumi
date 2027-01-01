import type { McpListing } from './mcp-registry-entry'

// The servers the market lists before any search: each a service's own, by its registry name. How
// it runs comes from the registry; here is only what the registry does not say, or says wrongly.
// Whether one signs in by itself was checked against its authorization server (registration_endpoint).
export const MCP_LISTINGS: readonly McpListing[] = [
  // GitHub registers no clients by itself, so a token is the way in.
  { id: 'io.github.github/github-mcp-server', category: 'development', name: 'github', required: ['Authorization'], zh: '管理仓库、Issue、PR 和工作流。需要填 GitHub 个人访问令牌。' },
  { id: 'io.github.microsoft/playwright-mcp', category: 'development', name: 'playwright', title: 'Playwright', zh: '操作浏览器：打开网页、点击、填表、截图。', keywords: ['浏览器', 'browser'] },
  { id: 'io.github.ChromeDevTools/chrome-devtools-mcp', category: 'development', name: 'chrome-devtools', title: 'Chrome DevTools', zh: '用 Chrome 调试网页：看控制台、网络请求和性能。', keywords: ['浏览器', 'browser'] },
  { id: 'io.github.upstash/context7', category: 'development', name: 'context7', signIn: true, zh: '查各种库和框架的最新文档与示例代码。', keywords: ['文档', 'docs'] },
  { id: 'com.gitlab/mcp', category: 'development', name: 'gitlab', title: 'GitLab', zh: '查看和管理 GitLab 的项目、Issue 和合并请求。' },
  { id: 'io.github.getsentry/sentry-mcp', category: 'development', name: 'sentry', zh: '查询 Sentry 里的报错和性能问题。', keywords: ['错误', '监控'] },
  { id: 'com.postman/postman-mcp-server', category: 'development', name: 'postman', title: 'Postman', signIn: true, zh: '管理 Postman 的集合、环境和接口。', keywords: ['api', '接口'] },
  { id: 'com.circleci/mcp', category: 'development', name: 'circleci', signIn: true, zh: '查看 CircleCI 的构建结果和失败原因。', keywords: ['ci', '构建'] },
  { id: 'com.microsoft/microsoft-learn-mcp', category: 'development', name: 'microsoft-learn', title: 'Microsoft Learn', zh: '搜索微软官方技术文档。', keywords: ['文档', 'docs', 'azure'] },
  { id: 'co.huggingface/hf-mcp-server', category: 'development', name: 'huggingface', zh: '搜索 Hugging Face 上的模型、数据集和论文。', keywords: ['模型', 'ai'] },
  { id: 'io.snyk/mcp', category: 'development', name: 'snyk', title: 'Snyk', zh: '扫描代码和依赖里的安全漏洞。', keywords: ['安全', 'security'] },
  { id: 'com.stripe/mcp', category: 'development', name: 'stripe', title: 'Stripe', zh: '查询和管理 Stripe 的客户、支付和订阅。', keywords: ['支付', 'payment'] },

  { id: 'com.vercel/vercel-mcp', category: 'cloud', name: 'vercel', title: 'Vercel', zh: '查看 Vercel 的项目、部署和日志。', keywords: ['部署'] },
  { id: 'com.cloudflare.mcp/mcp', category: 'cloud', name: 'cloudflare-docs', title: 'Cloudflare Docs', zh: '搜索 Cloudflare 官方文档。', keywords: ['文档'] },
  { id: 'com.microsoft/azure', category: 'cloud', name: 'azure', title: 'Azure', zh: '管理 Azure 云资源，使用本机已登录的 Azure 账号。', keywords: ['微软云'] },
  { id: 'io.github.hashicorp/terraform-mcp-server', category: 'cloud', name: 'terraform', zh: '查询 Terraform 的 Provider 和模块，生成更准确的配置。' },
  { id: 'io.github.grafana/mcp-grafana', category: 'cloud', name: 'grafana', zh: '查询 Grafana 的仪表盘、指标和日志。', keywords: ['监控'] },
  { id: 'io.github.TencentCloudBase/cloudbase-mcp', category: 'cloud', name: 'cloudbase', title: 'CloudBase', zh: '腾讯云开发：管理云函数、数据库和静态托管。', keywords: ['腾讯云', '云开发'] },

  { id: 'com.supabase/mcp', category: 'data', name: 'supabase', zh: '管理 Supabase 项目，查询数据库。', keywords: ['数据库', 'postgres'] },
  { id: 'com.neon/mcp', category: 'data', name: 'neon', signIn: true, zh: '管理 Neon 上的 Postgres 数据库。', keywords: ['数据库', 'postgres'] },
  { id: 'io.prisma/mcp', category: 'data', name: 'prisma', title: 'Prisma', signIn: true, zh: '管理 Prisma Postgres 数据库。', keywords: ['数据库'] },
  { id: 'io.github.mongodb-js/mongodb-mcp-server', category: 'data', name: 'mongodb', title: 'MongoDB', zh: '查询 MongoDB 数据库，管理 Atlas 集群。', keywords: ['数据库'] },
  { id: 'io.github.ClickHouse/mcp-clickhouse', category: 'data', name: 'clickhouse', zh: '查询 ClickHouse 里的数据。', keywords: ['数据库'] },
  { id: 'io.github.firebase/firebase-mcp', category: 'data', name: 'firebase', title: 'Firebase', zh: '管理 Firebase 项目、数据库和登录用户。', keywords: ['数据库'] },
  { id: 'com.posthog/mcp', category: 'data', name: 'posthog', zh: '查询 PostHog 的产品分析数据和功能开关。', keywords: ['分析'] },

  { id: 'com.notion/mcp', category: 'productivity', name: 'notion', title: 'Notion', zh: '搜索、阅读和编辑 Notion 里的页面和数据库。', keywords: ['笔记', '文档'] },
  { id: 'app.linear/linear', category: 'productivity', name: 'linear', zh: '查看、创建和更新 Linear 里的任务与项目。', keywords: ['任务'] },
  { id: 'com.atlassian/atlassian-mcp-server', category: 'productivity', name: 'atlassian', title: 'Atlassian', zh: '使用 Jira 任务和 Confluence 文档。', keywords: ['jira', 'confluence', '任务'] },
  { id: 'net.todoist/mcp', category: 'productivity', name: 'todoist', zh: '管理 Todoist 里的待办和项目。', keywords: ['待办'] },
  { id: 'com.airtable/mcp', category: 'productivity', name: 'airtable', title: 'Airtable', zh: '读写 Airtable 表格里的数据。', keywords: ['表格'] },
  { id: 'com.monday/monday.com', category: 'productivity', name: 'monday', title: 'monday.com', signIn: true, zh: '管理 monday.com 的看板和任务。', keywords: ['任务'] },
  { id: 'com.zapier/mcp', category: 'productivity', name: 'zapier', zh: '通过 Zapier 连接几千种应用。', keywords: ['自动化'] },
  { id: 'io.github.yuque/yuque-mcp', category: 'productivity', name: 'yuque', title: '语雀 Yuque', zh: '搜索、阅读和编辑语雀文档。', keywords: ['yuque', '文档', '知识库'] },

  { id: 'ai.exa/exa', category: 'search', name: 'exa', zh: '联网搜索，并读取网页内容。', keywords: ['搜索'] },
  { id: 'io.github.tavily-ai/tavily-mcp', category: 'search', name: 'tavily', title: 'Tavily', zh: '为智能体做的联网搜索和网页提取。', keywords: ['搜索'] },
  { id: 'io.github.brave/brave-search-mcp-server', category: 'search', name: 'brave-search', title: 'Brave Search', zh: '用 Brave 搜索网页、新闻和图片。', keywords: ['搜索'] },
  { id: 'ai.perplexity/mcp-server', category: 'search', name: 'perplexity', title: 'Perplexity', zh: '用 Perplexity 联网搜索和调研。', keywords: ['搜索'], env: [{ key: 'PERPLEXITY_API_KEY', description: 'https://console.perplexity.ai' }] },
  { id: 'io.github.firecrawl/firecrawl-mcp-server', category: 'search', name: 'firecrawl', title: 'Firecrawl', zh: '抓取网页和整个网站，转成干净的文本。', keywords: ['爬虫', '抓取'] },
  { id: 'com.apify/apify-mcp-server', category: 'search', name: 'apify', signIn: true, zh: '运行 Apify 上现成的网页抓取工具。', keywords: ['爬虫', '抓取'] },

  // Figma's remote server takes only the clients it has approved; its desktop app's takes any.
  { id: 'com.figma.mcp/mcp', category: 'design', name: 'figma', title: 'Figma', url: 'http://127.0.0.1:3845/mcp', zh: '读取 Figma 设计稿。要先在 Figma 桌面版的 Dev Mode 里打开 MCP 服务。', keywords: ['设计'] },
  { id: 'com.canva.mcp/mcp', category: 'design', name: 'canva', title: 'Canva', zh: '搜索、创建和导出 Canva 设计。', keywords: ['可画', '设计'] },
  { id: 'io.github.miroapp/mcp-server', category: 'design', name: 'miro', zh: '读取和编辑 Miro 白板。', keywords: ['白板'] },
  { id: 'com.webflow/mcp', category: 'design', name: 'webflow', title: 'Webflow', zh: '管理 Webflow 网站的页面和内容。', keywords: ['网站'] },
  { id: 'io.github.klingai-dev/kling-ai-cn', category: 'design', name: 'kling', title: '可灵 AI', zh: '用可灵生成图片和视频（国内账号）。', keywords: ['kling', '视频'] }
]
