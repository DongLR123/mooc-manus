"use client";

import { useState } from "react";

type Module = {
  id: string;
  title: string;
  subtitle: string;
  difficulty: "入门" | "进阶" | "高级";
  difficultyColor: string;
  path: string;
  description: string;
  files: string[];
  keyPoints: string[];
  designPattern: string;
};

const modules: Module[] = [
  {
    id: "agent-core",
    title: "Agent 核心引擎",
    subtitle: "智能体编排的心脏",
    difficulty: "高级",
    difficultyColor: "#ef4444",
    path: "apps/mooc-manus-api/src/domain/services/agents/",
    description:
      "包含 BaseAgent、PlannerAgent、ReActAgent 三个核心类。BaseAgent 封装 LLM 调用、工具执行、记忆管理等通用逻辑；PlannerAgent 负责将用户请求分解为可执行的步骤计划；ReActAgent 按步骤逐一执行并汇总结果。",
    files: ["base.ts", "planner.ts", "react.ts"],
    keyPoints: [
      "AsyncGenerator 实现流式事件输出",
      "PlannerAgent → json_object 格式强制输出",
      "ReActAgent 循环执行，支持 tool_calls",
      "Memory 管理历史上下文（compact 压缩）",
      "rollBack 机制处理 message_ask_user 工具",
    ],
    designPattern: "模板方法模式 + 策略模式",
  },
  {
    id: "tool-system",
    title: "工具系统",
    subtitle: "可扩展的工具调用框架",
    difficulty: "进阶",
    difficultyColor: "#f59e0b",
    path: "apps/mooc-manus-api/src/domain/services/tools/",
    description:
      "基于 TypeScript 装饰器实现的工具注册系统。通过 @tool() 装饰器自动将方法注册为工具，ToolCollection 作为工具集容器管理一组相关工具。支持内置工具（搜索、浏览器、Shell、文件）和 MCP 外部工具。",
    files: ["base.ts", "browser.ts", "search.ts", "shell.ts", "file.ts", "mcp.ts"],
    keyPoints: [
      "@tool() 装饰器 + Symbol Key 实现自动注册",
      "ToolSchema 对应 OpenAI function calling 格式",
      "filterToolParameters 参数过滤防注入",
      "MCP 工具动态挂载远程服务",
      "Playwright 驱动浏览器工具",
    ],
    designPattern: "装饰器模式 + 责任链模式",
  },
  {
    id: "rag-pipeline",
    title: "RAG 知识库管道",
    subtitle: "文档解析、分片与向量索引",
    difficulty: "高级",
    difficultyColor: "#ef4444",
    path: "apps/mooc-manus-api/src/application/services/",
    description:
      "IndexService 实现完整的 RAG 处理流水线：文件解析 → 文本清洗 → 智能分片 → 关键词索引 → 向量存储。使用 LangChain 文档加载器、自定义文本分割器、PGVector 向量存储。支持并发批量处理与状态机管理。",
    files: ["index-service.ts", "dataset-worker.ts", "document-worker.ts"],
    keyPoints: [
      "四阶段状态机：parsing → splitting → indexing → saving",
      "createTextSplitter 根据 processRule 自适应分片",
      "extractKeywords + buildKeywordMap 关键词索引",
      "createParallelTask(10) 并发控制批量向量写入",
      "Prisma 事务保证状态一致性",
    ],
    designPattern: "管道模式 + 状态机",
  },
  {
    id: "sandbox",
    title: "沙箱执行环境",
    subtitle: "隔离安全的代码运行时",
    difficulty: "进阶",
    difficultyColor: "#f59e0b",
    path: "apps/mooc-manus-sandbox/src/",
    description:
      "独立的 ElysiaJS 应用，运行在 Docker 容器中。提供 Shell 命令执行、文件系统操作、进程管理（supervisord）三类 API。通过 Eden Client 与主 API 通信，实现类型安全的内部调用。",
    files: ["index.ts", "shell-router.ts", "file-router.ts", "supervisor.ts"],
    keyPoints: [
      "supervisord 管理多进程（Xvfb、VNC、浏览器等）",
      "keepAlive 插件维持容器心跳",
      "Eden 类型安全 RPC 客户端",
      "shell.ts 封装 Bun 子进程执行",
      "file.ts 处理文件上传下载",
    ],
    designPattern: "微服务 + 网关模式",
  },
  {
    id: "message-queue",
    title: "消息队列与事件流",
    subtitle: "Redis Stream 驱动的实时通信",
    difficulty: "进阶",
    difficultyColor: "#f59e0b",
    path: "apps/mooc-manus-api/src/infrastructure/external/",
    description:
      "使用 Redis Stream 实现任务分发和事件推送。Worker 插件监听 Redis 消息，触发 Agent 执行；执行过程中产生的 Event（MessageEvent、ToolEvent、StepEvent、PlanEvent）通过 Stream 推送到前端 SSE 连接。",
    files: ["redis-stream-message-queue.ts", "redis-stream-task.ts", "redis.ts"],
    keyPoints: [
      "Redis XADD/XREAD 实现消息流",
      "Worker 插件在 ElysiaJS 启动时注册消费者",
      "Event 类型体系：Plan/Step/Tool/Message/Error/Wait",
      "SSE 长连接推送实时进度",
      "BullMQ 备选任务队列方案（@repo/bullmq-task）",
    ],
    designPattern: "发布订阅 + CQRS",
  },
  {
    id: "ui-architecture",
    title: "前端架构设计",
    subtitle: "Next.js App Router 高级特性实践",
    difficulty: "进阶",
    difficultyColor: "#f59e0b",
    path: "apps/mooc-manus-ui/app/",
    description:
      "UI 采用 Next.js App Router 的并行路由（@modal、@action 插槽）实现 Intercepting Routes，无需额外页面跳转即可展示弹窗。结合 Better Auth 实现服务端会话验证，Server Actions 处理表单提交，SWR 管理客户端状态。",
    files: ["(auth)/layout.tsx", "(space)/layout.tsx", "@modal/", "@action/"],
    keyPoints: [
      "Intercepting Routes: (.)datasets/[id]/edit 拦截弹窗",
      "Parallel Routes: @modal + @action 并行插槽",
      "auth.api.getSession 服务端鉴权",
      "Server Actions 替代 API Routes",
      "Better Auth + 自定义 userId 插件注入请求头",
    ],
    designPattern: "岛屿架构 + 流式服务端渲染",
  },
  {
    id: "ddd-structure",
    title: "DDD 领域驱动设计",
    subtitle: "清晰的分层架构与依赖规则",
    difficulty: "进阶",
    difficultyColor: "#f59e0b",
    path: "apps/mooc-manus-api/src/",
    description:
      "API 严格遵循 DDD 分层：domain（纯业务逻辑，无框架依赖）→ application（用例编排）→ infrastructure（技术实现）→ interface（HTTP 路由）。外层依赖内层，内层定义抽象接口，基础设施层负责实现。",
    files: ["domain/", "application/", "infrastructure/", "interface/"],
    keyPoints: [
      "domain/external/ 定义接口（LlmClient、Sandbox 等）",
      "infrastructure/ 提供具体实现（OpenAI、Docker）",
      "application/services/ 协调 Domain 服务完成用例",
      "interface/ 只处理 HTTP 协议转换",
      "Zod Schema 作为领域模型验证器",
    ],
    designPattern: "DDD + 六边形架构（Ports & Adapters）",
  },
  {
    id: "monorepo",
    title: "Monorepo 工程化",
    subtitle: "Turborepo 管理多包依赖",
    difficulty: "入门",
    difficultyColor: "#22c55e",
    path: "packages/ + turbo.json",
    description:
      "使用 Turborepo 管理 apps/ 和 packages/ 的构建顺序与缓存。共享包包括 prisma-database（数据库模型）、common（工具函数/日志）、dataset（RAG 组件）、internal-langchain（LangChain 封装）、tencent-cos（对象存储）。",
    files: ["turbo.json", "package.json (root)", "packages/*/package.json"],
    keyPoints: [
      "workspace:* 协议引用本地包",
      "Biome 统一代码格式化与 Lint",
      "Turborepo 任务流水线与增量构建缓存",
      "@repo/ 命名空间区分内部包",
      "Bun 原生 workspace 支持",
    ],
    designPattern: "Monorepo + 模块联邦",
  },
];

const difficultyOrder = ["入门", "进阶", "高级"];

export function ModuleCards() {
  const [active, setActive] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("全部");

  const filters = ["全部", "入门", "进阶", "高级"];
  const filtered =
    filter === "全部" ? modules : modules.filter((m) => m.difficulty === filter);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 border-t border-[#ffffff08]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-mono text-[#555] tracking-widest mb-2">MODULES</p>
          <h2 className="text-2xl font-bold text-white">核心模块详解</h2>
          <p className="text-[#666] mt-2 text-sm">点击卡片展开详细学习内容与设计要点。</p>
        </div>
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded text-xs font-mono border transition-colors ${
                filter === f
                  ? "border-[#60a5fa] bg-[#60a5fa15] text-[#60a5fa]"
                  : "border-[#ffffff14] text-[#555] hover:text-[#999] hover:border-[#ffffff25]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((mod) => (
          <div
            key={mod.id}
            className={`rounded-lg border transition-all duration-200 cursor-pointer ${
              active === mod.id
                ? "border-[#60a5fa40] bg-[#60a5fa08]"
                : "border-[#ffffff0f] bg-[#ffffff04] hover:border-[#ffffff18] hover:bg-[#ffffff07]"
            }`}
            onClick={() => setActive(active === mod.id ? null : mod.id)}
          >
            <div className="p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded border mb-2 inline-block"
                    style={{
                      color: mod.difficultyColor,
                      borderColor: `${mod.difficultyColor}40`,
                      background: `${mod.difficultyColor}10`,
                    }}
                  >
                    {mod.difficulty}
                  </span>
                  <h3 className="text-white font-semibold text-base">{mod.title}</h3>
                  <p className="text-[#666] text-xs mt-0.5">{mod.subtitle}</p>
                </div>
                <span className="text-[#444] font-mono text-lg mt-1">
                  {active === mod.id ? "−" : "+"}
                </span>
              </div>

              <p className="text-[#777] text-sm leading-relaxed">{mod.description}</p>

              <div className="mt-3 flex items-center gap-1.5">
                <span className="text-[#444] text-xs font-mono">路径:</span>
                <code className="text-[#60a5fa] text-xs font-mono bg-[#60a5fa0a] px-2 py-0.5 rounded">
                  {mod.path}
                </code>
              </div>
            </div>

            {active === mod.id && (
              <div className="px-5 pb-5 border-t border-[#ffffff08] pt-4 flex flex-col gap-5">
                {/* 核心文件 */}
                <div>
                  <p className="text-xs font-mono text-[#555] tracking-widest mb-2">
                    CORE FILES
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {mod.files.map((f) => (
                      <span
                        key={f}
                        className="text-xs font-mono px-2 py-1 rounded border border-[#ffffff10] text-[#888] bg-[#ffffff05]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 学习要点 */}
                <div>
                  <p className="text-xs font-mono text-[#555] tracking-widest mb-2">
                    KEY POINTS
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {mod.keyPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-[#bbb]"
                      >
                        <span className="text-[#60a5fa] mt-0.5 flex-shrink-0">›</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 设计模式 */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-[#444]">设计模式:</span>
                  <span className="text-xs font-mono text-[#a78bfa] bg-[#a78bfa10] border border-[#a78bfa30] px-2 py-0.5 rounded">
                    {mod.designPattern}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
