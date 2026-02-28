const concepts = [
  {
    term: "AsyncGenerator<Event>",
    category: "Agent",
    explanation:
      "Agent 的 invoke() 方法返回 AsyncGenerator，通过 yield 逐步发出 PlanEvent / StepEvent / ToolEvent / MessageEvent / ErrorEvent / WaitEvent，实现流式的执行状态推送，上层可用 for await...of 消费。",
  },
  {
    term: "Planner → ReAct 双 Agent",
    category: "Agent",
    explanation:
      "PlannerAgent 负责高层规划（输出 JSON 格式的 Plan），ReActAgent 逐步执行每个 Step，执行完成后 PlannerAgent 可根据结果更新后续步骤。两个 Agent 协作形成完整的任务闭环。",
  },
  {
    term: "@tool() 装饰器",
    category: "Tool",
    explanation:
      "利用 ES2023 ClassMethodDecoratorContext 的 addInitializer 钩子，在类实例化时自动将方法注册到构造函数上的 Symbol Key Map 中，无需手动维护工具列表，实现声明式工具注册。",
  },
  {
    term: "MCP (Model Context Protocol)",
    category: "Tool",
    explanation:
      "由 Anthropic 提出的标准化工具通信协议。通过 @modelcontextprotocol/sdk，Agent 可以动态连接实现了 MCP 的外部服务（如数据库查询、代码运行器），扩展 Agent 能力而无需修改核心代码。",
  },
  {
    term: "RAG 四阶段流水线",
    category: "RAG",
    explanation:
      "Parsing（提取文本）→ Splitting（分片，按 token 控制大小）→ Indexing（关键词索引）→ Saving（写入 PGVector 向量库）。每个阶段完成后更新 Document 状态，支持断点续传和错误恢复。",
  },
  {
    term: "Redis Stream 消息队列",
    category: "Infrastructure",
    explanation:
      "使用 Redis XADD/XREAD 实现生产者-消费者模式。前端提交任务后写入 Stream，Worker 监听消费并触发 Agent 执行，执行结果再写回 Stream，前端通过 SSE 接收实时进度。",
  },
  {
    term: "DDD 六边形架构",
    category: "Architecture",
    explanation:
      "domain 层只定义接口（ports），infrastructure 层提供实现（adapters）。例如 domain/external/llm.ts 定义 LlmClient 接口，infrastructure/external/llm/openai-llm.ts 实现它。这使得替换 LLM 提供商只需更换 adapter。",
  },
  {
    term: "Intercepting Routes",
    category: "Frontend",
    explanation:
      "Next.js App Router 特性。(.)datasets/[id]/edit 会在当前路由上「拦截」跳转，渲染为弹窗而不是完整页面，但直接访问 /datasets/[id]/edit 仍然渲染完整页面，同一份代码两种展示形式。",
  },
  {
    term: "Eden 类型安全 RPC",
    category: "Infrastructure",
    explanation:
      "@elysiajs/eden 通过 TypeScript 泛型推导，从 ElysiaJS 路由定义自动生成客户端类型。mooc-manus-api 通过 eden-sandbox-client.ts 调用 sandbox API，享有完整的请求/响应类型提示，无需手写类型定义。",
  },
];

const categoryColors: Record<string, { text: string; bg: string; border: string }> = {
  Agent: { text: "#f59e0b", bg: "#f59e0b10", border: "#f59e0b30" },
  Tool: { text: "#60a5fa", bg: "#60a5fa10", border: "#60a5fa30" },
  RAG: { text: "#34d399", bg: "#34d39910", border: "#34d39930" },
  Infrastructure: { text: "#a78bfa", bg: "#a78bfa10", border: "#a78bfa30" },
  Architecture: { text: "#f472b6", bg: "#f472b610", border: "#f472b630" },
  Frontend: { text: "#22c55e", bg: "#22c55e10", border: "#22c55e30" },
};

export function KeyConcepts() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 border-t border-[#ffffff08]">
      <div className="mb-10">
        <p className="text-xs font-mono text-[#555] tracking-widest mb-2">KEY CONCEPTS</p>
        <h2 className="text-2xl font-bold text-white">核心概念速查</h2>
        <p className="text-[#666] mt-2 text-sm">项目中最重要的技术概念与设计决策解释。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {concepts.map((concept) => {
          const colors = categoryColors[concept.category];
          return (
            <div
              key={concept.term}
              className="rounded-lg border border-[#ffffff0a] bg-[#ffffff04] p-5 flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <code className="text-sm font-mono text-white leading-snug">{concept.term}</code>
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded border flex-shrink-0"
                  style={{ color: colors.text, background: colors.bg, borderColor: colors.border }}
                >
                  {concept.category}
                </span>
              </div>
              <p className="text-[#666] text-sm leading-relaxed">{concept.explanation}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
