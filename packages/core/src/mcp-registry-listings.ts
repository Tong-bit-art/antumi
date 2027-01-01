import type { McpListing } from './mcp-registry-entry'

// The servers the market lists before any search, in the order of a developer's day: each a
// maker's own, by its registry name. How it runs comes from the registry; here is only what the
// registry does not say, or says wrongly. Whether one signs in by itself was checked against its
// authorization server (registration_endpoint): one that registers no clients is not listed,
// unless a key gets in. To add one: its maker must have published it, and a call to it must work.
export const MCP_LISTINGS: readonly McpListing[] = [
  // GitHub registers no clients by itself, so a token is the way in.
  { id: 'io.github.github/github-mcp-server', category: 'code', name: 'github', required: ['Authorization'], zh: '在 GitHub 上读代码、提 Issue、处理 PR 和工作流。需要填个人访问令牌。', keywords: ['代码托管'] },
  { id: 'com.gitlab/mcp', category: 'code', name: 'gitlab', title: 'GitLab', zh: '查 GitLab 项目，处理 Issue 和合并请求。', keywords: ['代码托管'] },
  { id: 'io.github.upstash/context7', category: 'code', name: 'context7', title: 'Context7', signIn: true, zh: '写代码前先查库的最新用法，少用过时的接口。', keywords: ['文档', 'docs'] },
  { id: 'io.github.algolia/algolia-docsearch', category: 'code', name: 'docsearch', title: 'DocSearch', zh: '一次搜遍众多开源项目的官方文档，附原文链接。', keywords: ['文档', 'docs', 'algolia'] },
  { id: 'com.smartbear/swagger-mcp', category: 'code', name: 'swagger', title: 'Swagger', signIn: true, zh: '读取和维护 Swagger 里的接口定义。', keywords: ['api', '接口', 'openapi'] },
  { id: 'io.github.tolgee/tolgee', category: 'code', name: 'tolgee', title: 'Tolgee', zh: '管理应用的多语言文案：查词条、补翻译。需要填 API 密钥。', keywords: ['翻译', 'i18n', '多语言'] },

  { id: 'io.github.mobile-next/mobile-mcp', category: 'test', name: 'mobile', title: 'Mobile MCP', zh: '操作 iOS 和 Android 设备或模拟器：点击、滑动、输入、截图。', keywords: ['手机', '模拟器', 'android', 'ios'] },
  { id: 'io.github.ChromeDevTools/chrome-devtools-mcp', category: 'test', name: 'chrome-devtools', title: 'Chrome DevTools', zh: '在 Chrome 里查网页问题：控制台报错、网络请求、性能。', keywords: ['浏览器', 'browser'] },
  { id: 'io.github.microsoft/playwright-mcp', category: 'test', name: 'playwright', title: 'Playwright', zh: '让智能体自己开网页、点按钮、填表，验证页面能不能用。', keywords: ['浏览器', 'browser'] },
  { id: 'io.github.browserstack/mcp-server', category: 'test', name: 'browserstack', title: 'BrowserStack', signIn: true, zh: '在真实的手机和浏览器上跑测试，查看失败原因。', keywords: ['真机', '兼容性'] },
  { id: 'io.cypress.mcp/cypress-cloud', category: 'test', name: 'cypress', title: 'Cypress Cloud', zh: '读取 Cypress 的测试结果和无障碍报告。', keywords: ['端到端', 'e2e'] },
  { id: 'io.github.getsentry/sentry-mcp', category: 'test', name: 'sentry', title: 'Sentry', zh: '把线上报错和堆栈拿来直接排查。', keywords: ['错误', '监控'] },
  { id: 'dev.pydantic/logfire', category: 'test', name: 'logfire', title: 'Pydantic Logfire', zh: '用 SQL 查调用链和指标，管理告警。', keywords: ['监控', '日志', 'python'] },
  { id: 'io.honeycomb/mcp', category: 'test', name: 'honeycomb', title: 'Honeycomb', zh: '查调用链、事件和 SLO，定位线上变慢的原因。', keywords: ['监控', '链路'] },
  { id: 'com.newrelic/mcp-server', category: 'test', name: 'newrelic', title: 'New Relic', signIn: true, zh: '查应用的指标、日志和调用链。', keywords: ['监控', '日志'] },

  { id: 'io.github.TencentCloudBase/cloudbase-mcp', category: 'deploy', name: 'cloudbase', title: '腾讯云 CloudBase', zh: '在腾讯云开发上部署云函数、数据库和静态网站。', keywords: ['云开发', '小程序'] },
  { id: 'com.cloudflare.mcp/mcp', category: 'deploy', name: 'cloudflare-docs', title: 'Cloudflare Docs', zh: '查 Cloudflare Workers、R2 等产品的官方文档。', keywords: ['文档', 'workers'] },
  { id: 'com.digitalocean/mcp', category: 'deploy', name: 'digitalocean', title: 'DigitalOcean', zh: '部署和排查 DigitalOcean 上的应用与服务器。', keywords: ['服务器', '部署'] },
  { id: 'com.vercel/vercel-mcp', category: 'deploy', name: 'vercel', title: 'Vercel', zh: '看部署为什么失败，查 Vercel 项目和日志。', keywords: ['部署', '前端'] },

  { id: 'io.github.redis/mcp-redis', category: 'database', name: 'redis', title: 'Redis', env: [{ key: 'REDIS_HOST', description: '127.0.0.1', plain: true }, { key: 'REDIS_PWD', description: '', optional: true }], zh: '读写和搜索 Redis 里的数据。', keywords: ['缓存', '数据库'] },
  { id: 'io.github.upstash/upstash-mcp-server', category: 'database', name: 'upstash', title: 'Upstash', zh: '管理 Upstash 的 Redis、消息队列和向量库。', keywords: ['redis', '队列', '向量'] },
  { id: 'io.github.mongodb-js/mongodb-mcp-server', category: 'database', name: 'mongodb', title: 'MongoDB', zh: '查 MongoDB 的集合和数据，管理 Atlas 集群。', keywords: ['数据库'] },
  { id: 'com.supabase/mcp', category: 'database', name: 'supabase', title: 'Supabase', zh: '管理 Supabase 项目：建表、查数据、看日志。', keywords: ['数据库', 'postgres'] },
  { id: 'io.github.appwrite/mcp', category: 'database', name: 'appwrite', title: 'Appwrite', zh: '管理 Appwrite 后端：登录、数据库、存储和函数。', keywords: ['后端', '数据库'] },
  { id: 'io.github.GreptimeTeam/greptimedb-mcp-server', category: 'database', name: 'greptimedb', title: 'GreptimeDB', zh: '查 GreptimeDB 里的指标、日志和调用链。', keywords: ['时序', '数据库'] },

  { id: 'io.github.yuque/yuque-mcp', category: 'work', name: 'yuque', title: '语雀 Yuque', zh: '搜索语雀知识库，阅读和编写文档。', keywords: ['yuque', '文档', '知识库'] },
  { id: 'app.linear/linear', category: 'work', name: 'linear', title: 'Linear', zh: '领任务、改状态、写进展，不用离开对话。', keywords: ['任务'] },
  { id: 'com.notion/mcp', category: 'work', name: 'notion', title: 'Notion', zh: '查找和编写 Notion 页面，更新数据库。', keywords: ['笔记', '文档'] },
  { id: 'com.atlassian/atlassian-mcp-server', category: 'work', name: 'atlassian', title: 'Jira / Confluence', zh: '处理 Jira 任务，查写 Confluence 文档。', keywords: ['atlassian', '任务', '文档'] },
  { id: 'com.basecamp/mcp', category: 'work', name: 'basecamp', title: 'Basecamp', zh: '管理 Basecamp 的项目、待办、讨论和日程。', keywords: ['任务', '项目'] },
  { id: 'com.evernote/mcp', category: 'work', name: 'evernote', title: 'Evernote', zh: '搜索和编辑 Evernote 国际版里的笔记与任务。', keywords: ['印象笔记', '笔记'] },
  { id: 'do.craft.mcp/server', category: 'work', name: 'craft', title: 'Craft', zh: '阅读和编辑 Craft 文档。', keywords: ['笔记', '文档'] },

  { id: 'io.github.antvis/mcp-server-chart', category: 'create', name: 'antv-chart', title: 'AntV 图表', zh: '把数据画成折线图、柱状图、流程图等几十种图表。', keywords: ['antv', 'chart', '可视化', '蚂蚁'] },
  // Figma's remote server takes only the clients it has approved; its desktop app's takes any.
  { id: 'com.figma.mcp/mcp', category: 'create', name: 'figma', title: 'Figma', url: 'http://127.0.0.1:3845/mcp', zh: '照着 Figma 设计稿写界面。要先在 Figma 桌面版的 Dev Mode 里打开 MCP 服务。', keywords: ['设计稿'] },
  { id: 'app.lucid.mcp/lucid', category: 'create', name: 'lucid', title: 'Lucid', zh: '画流程图和架构图，查找与整理已有的图。', keywords: ['流程图', '架构图', 'lucidchart'] },
  { id: 'com.cloudinary/asset-management-mcp', category: 'create', name: 'cloudinary', title: 'Cloudinary', signIn: true, zh: '上传、查找和处理图片与视频素材。', keywords: ['图片', '视频', '素材'] },
  { id: 'io.github.klingai-dev/kling-ai-cn', category: 'create', name: 'kling', title: '可灵 AI', zh: '用可灵生成图片和视频，使用国内账号。', keywords: ['kling', '视频', '图片'] },
  { id: 'com.heygen/hyperframes', category: 'create', name: 'hyperframes', title: 'HyperFrames', zh: '用对话做视频：加字幕、动效，导出 MP4。', keywords: ['heygen', '视频', '剪辑'] },
  { id: 'com.deepl/deepl', category: 'create', name: 'deepl', title: 'DeepL', zh: '翻译和润色文字。', keywords: ['翻译', 'translate'] },

  { id: 'ai.parallel/search-mcp', category: 'web', name: 'parallel-search', title: 'Parallel Search', zh: '联网搜索，返回适合智能体阅读的摘录。', keywords: ['搜索'] },
  { id: 'ai.exa/exa', category: 'web', name: 'exa', title: 'Exa', zh: '按意思搜网页，也能读取网页正文。', keywords: ['搜索'] },
  { id: 'io.github.serpapi/serpapi-mcp', category: 'web', name: 'serpapi', title: 'SerpApi', zh: '取 Google、Bing 等搜索引擎的结果。需要填 API 密钥。', keywords: ['搜索', 'google', 'bing'] },
  { id: 'io.github.firecrawl/firecrawl-mcp-server', category: 'web', name: 'firecrawl', title: 'Firecrawl', zh: '把网页或整个网站抓成干净的文本。', keywords: ['爬虫', '抓取'] },
  { id: 'io.github.brightdata/brightdata-mcp', category: 'web', name: 'brightdata', title: 'Bright Data', zh: '搜索和抓取那些不好访问的网页。需要填 API 令牌。', keywords: ['爬虫', '抓取'] }
]
