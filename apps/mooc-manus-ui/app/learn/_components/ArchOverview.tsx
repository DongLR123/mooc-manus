const layers = [
  {
    label: "前端层",
    color: "#60a5fa",
    bg: "#60a5fa12",
    border: "#60a5fa30",
    items: ["Next.js 15 App Router", "shadcn/ui + Tailwind", "Better Auth 认证", "Server Actions"],
  },
  {
    label: "API 服务层",
    color: "#34d399",
    bg: "#34d39912",
    border: "#34d39930",
    items: ["ElysiaJS (Bun)", "OpenAPI 文档", "Redis Stream 消息队列", "Worker 后台任务"],
  },
  {
    label: "Agent 核心层",
    color: "#f59e0b",
    bg: "#f59e0b12",
    border: "#f59e0b30",
    items: ["PlannerAgent 规划器", "ReActAgent 执行器", "ToolCollection 工具集", "Memory 上下文管理"],
  },
  {
    label: "基础设施层",
    color: "#a78bfa",
    bg: "#a78bfa12",
    border: "#a78bfa30",
    items: ["Prisma + PostgreSQL", "Redis 缓存/流", "Docker 沙箱", "Tencent COS 存储"],
  },
];

export function ArchOverview() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-xs font-mono text-[#555] tracking-widest mb-2">ARCHITECTURE</p>
        <h2 className="text-2xl font-bold text-white">整体架构分层</h2>
        <p className="text-[#666] mt-2 text-sm">
          项目采用 Monorepo 结构，分为 UI、API、Sandbox 三个应用，以及多个共享包。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {layers.map((layer) => (
          <div
            key={layer.label}
            className="rounded-lg border p-5 flex flex-col gap-3"
            style={{ borderColor: layer.border, background: layer.bg }}
          >
            <span
              className="text-xs font-mono font-semibold tracking-wider"
              style={{ color: layer.color }}
            >
              {layer.label}
            </span>
            <ul className="flex flex-col gap-2">
              {layer.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-[#ccc]">
                  <span
                    className="w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: layer.color }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 数据流向 */}
      <div className="mt-8 rounded-lg border border-[#ffffff0f] bg-[#ffffff05] p-6">
        <p className="text-xs font-mono text-[#555] tracking-widest mb-4">DATA FLOW</p>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {["用户输入", "→", "Next.js API", "→", "ElysiaJS Router", "→", "PlannerAgent", "→", "ReActAgent", "→", "Tool 执行", "→", "Redis Stream", "→", "SSE 推送", "→", "前端渲染"].map(
            (step, i) => (
              <span
                key={`${step}-${i}`}
                className={
                  step === "→"
                    ? "text-[#444] font-mono"
                    : "px-2.5 py-1 rounded border border-[#ffffff12] text-[#aaa] bg-[#ffffff08] font-mono text-xs"
                }
              >
                {step}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
