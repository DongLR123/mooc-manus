const stats = [
  { label: "应用模块", value: "3", unit: "apps" },
  { label: "共享包", value: "6+", unit: "packages" },
  { label: "Agent 类型", value: "2", unit: "agents" },
  { label: "内置工具", value: "5+", unit: "tools" },
  { label: "RAG 阶段", value: "4", unit: "stages" },
  { label: "技术栈", value: "10+", unit: "techs" },
];

export function LearnFooter() {
  return (
    <section className="border-t border-[#ffffff08]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="text-3xl font-bold text-white font-mono">{stat.value}</span>
              <span className="text-xs font-mono text-[#555]">{stat.unit}</span>
              <span className="text-sm text-[#666]">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-[#ffffff0a] bg-[#ffffff04] p-6">
          <p className="text-xs font-mono text-[#555] tracking-widest mb-3">STUDY TIPS</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "从 base.ts 开始，理解 Agent 的通用骨架，再阅读具体实现",
              "运行项目时打开 OpenAPI 文档（/api/reference），直观看到所有接口",
              "使用 console.log 在 Agent 的 invoke 循环中打印 message，观察 LLM 的决策过程",
              "对比 PlannerAgent 和 ReActAgent 的 systemPrompt 差异，理解 Prompt 工程",
              "阅读 @repo/dataset 包源码，理解 LangChain 在 RAG 中的角色",
              "通过 Redis CLI 的 XREAD 命令直接观察消息队列中的事件数据",
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-sm text-[#777]">
                <span className="text-[#60a5fa] flex-shrink-0 mt-0.5">›</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <p className="text-xs font-mono text-[#333]">Mooc-Manus Learning Guide</p>
          <a
            href="/"
            className="text-xs font-mono text-[#555] hover:text-[#aaa] transition-colors"
          >
            返回主页 →
          </a>
        </div>
      </div>
    </section>
  );
}
