const phases = [
  {
    phase: "01",
    title: "工程基础",
    duration: "第 1-2 周",
    color: "#22c55e",
    steps: [
      {
        title: "Monorepo 与工具链",
        desc: "了解 Turborepo 的任务流水线、Bun workspace、Biome 代码规范配置。从根 package.json 和 turbo.json 入手，理解包之间的依赖关系。",
        files: ["package.json", "turbo.json", "biome.json"],
      },
      {
        title: "ElysiaJS 框架与插件体系",
        desc: "学习 ElysiaJS 的路由、插件、错误处理机制。重点阅读 index.ts 入口和各 plugin/ 目录下的插件实现，理解 userId / requestId 如何注入。",
        files: ["src/index.ts", "interface/plugin/", "interface/endpoint/"],
      },
      {
        title: "Prisma 数据库层",
        desc: "阅读 @repo/prisma-database 包的 schema.prisma，理解各实体关系。学习 databaseClient 的使用方式与事务操作。",
        files: ["infrastructure/storage/database.ts"],
      },
    ],
  },
  {
    phase: "02",
    title: "工具系统",
    duration: "第 3 周",
    color: "#60a5fa",
    steps: [
      {
        title: "Tool 装饰器原理",
        desc: "深入阅读 domain/services/tools/base.ts，理解 @tool() 装饰器如何利用 ClassMethodDecoratorContext 和 Symbol Key 实现自动注册，以及 ToolCollection 如何管理工具集。",
        files: ["domain/services/tools/base.ts"],
      },
      {
        title: "内置工具实现",
        desc: "依次阅读 browser.ts（Playwright 自动化）、search.ts（Bing 搜索）、shell.ts（沙箱 Shell）、file.ts（文件操作）。理解每个工具的输入输出格式和沙箱客户端调用方式。",
        files: ["tools/browser.ts", "tools/search.ts", "tools/shell.ts", "tools/file.ts"],
      },
      {
        title: "MCP 工具集成",
        desc: "阅读 tools/mcp.ts，理解如何通过 @modelcontextprotocol/sdk 动态连接外部 MCP 服务并将其工具挂载到 ToolCollection 中。",
        files: ["tools/mcp.ts"],
      },
    ],
  },
  {
    phase: "03",
    title: "Agent 核心",
    duration: "第 4-5 周",
    color: "#f59e0b",
    steps: [
      {
        title: "BaseAgent 与事件系统",
        desc: "精读 domain/services/agents/base.ts 和 domain/model/event.ts。理解 invokeLLM、invokeTool 的重试逻辑，以及 AsyncGenerator<Event> 如何实现流式输出。",
        files: ["agents/base.ts", "model/event.ts", "model/memory.ts"],
      },
      {
        title: "PlannerAgent - 任务规划",
        desc: "阅读 planner.ts 和对应的 prompts/planner.ts。理解如何通过强制 JSON 输出格式让 LLM 生成结构化计划，以及如何在步骤执行后动态更新计划。",
        files: ["agents/planner.ts", "prompts/planner.ts", "model/plan.ts"],
      },
      {
        title: "ReActAgent - 步骤执行",
        desc: "阅读 react.ts 和 prompts/react.ts。理解 ReAct 循环的实现：LLM 决策 → 工具调用 → 结果反馈 → 继续决策。重点关注 message_ask_user 的等待机制。",
        files: ["agents/react.ts", "prompts/react.ts", "prompts/system.ts"],
      },
    ],
  },
  {
    phase: "04",
    title: "RAG 与知识库",
    duration: "第 6-7 周",
    color: "#a78bfa",
    steps: [
      {
        title: "文档处理流水线",
        desc: "深入阅读 application/services/index-service.ts 中的四个私有方法：parsingDocument、splittingDocument、indexingDocument、savingDocument。理解每个阶段的职责和状态转换。",
        files: ["services/index-service.ts"],
      },
      {
        title: "向量存储与检索",
        desc: "研究 @repo/dataset 包中的 getVectorStore、load、createTextSplitter 等函数。了解 PGVector 如何存储 Embedding，以及关键词索引与向量检索的结合使用。",
        files: ["@repo/dataset/", "model/search.ts"],
      },
      {
        title: "Worker 异步处理",
        desc: "阅读 worker/dataset-worker.ts 和 worker/document-worker.ts，理解 Redis Stream 消费者组如何触发异步文档处理任务，以及与 interface/plugin/worker.ts 的关联。",
        files: ["worker/dataset-worker.ts", "worker/document-worker.ts", "plugin/worker.ts"],
      },
    ],
  },
  {
    phase: "05",
    title: "前端进阶",
    duration: "第 8 周",
    color: "#f472b6",
    steps: [
      {
        title: "路由与鉴权",
        desc: "阅读 app/(auth)/layout.tsx，理解 Better Auth 服务端会话验证。然后研究 (space)/layout.tsx 的并行路由槽（@modal、@action），理解 Intercepting Routes 的工作原理。",
        files: ["(auth)/layout.tsx", "(space)/layout.tsx", "@modal/", "@action/"],
      },
      {
        title: "Server Actions 表单处理",
        desc: "阅读 actions/ 目录下的 api-tool-action.ts、dataset-action.ts，理解 Next.js Server Actions 如何与后端 API 交互，以及如何进行表单验证和错误处理。",
        files: ["actions/api-tool-action.ts", "actions/dataset-action.ts"],
      },
    ],
  },
];

export function LearningPath() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 border-t border-[#ffffff08]">
      <div className="mb-10">
        <p className="text-xs font-mono text-[#555] tracking-widest mb-2">LEARNING PATH</p>
        <h2 className="text-2xl font-bold text-white">推荐学习路径</h2>
        <p className="text-[#666] mt-2 text-sm">
          按阶段循序渐进，每阶段的学习内容相互独立，也可根据兴趣跳读。
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {phases.map((phase) => (
          <div key={phase.phase} className="flex gap-6">
            {/* 左侧阶段标记 */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold font-mono"
                style={{ background: `${phase.color}20`, color: phase.color, border: `1px solid ${phase.color}40` }}
              >
                {phase.phase}
              </div>
              <div className="w-px flex-1 bg-[#ffffff08]" />
            </div>

            {/* 右侧内容 */}
            <div className="flex-1 pb-2">
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-white font-semibold text-lg">{phase.title}</h3>
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded"
                  style={{ color: phase.color, background: `${phase.color}15` }}
                >
                  {phase.duration}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {phase.steps.map((step, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-[#ffffff0a] bg-[#ffffff04] p-4"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className="text-xs font-mono w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
                        style={{ background: `${phase.color}20`, color: phase.color }}
                      >
                        {i + 1}
                      </span>
                      <div className="flex-1">
                        <h4 className="text-[#ddd] font-medium text-sm mb-1.5">{step.title}</h4>
                        <p className="text-[#666] text-sm leading-relaxed mb-3">{step.desc}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {step.files.map((f) => (
                            <code
                              key={f}
                              className="text-xs font-mono text-[#777] bg-[#ffffff06] border border-[#ffffff0a] px-2 py-0.5 rounded"
                            >
                              {f}
                            </code>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
