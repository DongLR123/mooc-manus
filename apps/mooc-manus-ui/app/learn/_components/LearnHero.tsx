"use client";

import { useState, useEffect } from "react";

const techBadges = [
  "Bun Runtime",
  "ElysiaJS",
  "Next.js 15",
  "Prisma ORM",
  "Redis Streams",
  "OpenAI API",
  "MCP SDK",
  "Playwright",
  "Docker",
  "Turborepo",
];

export function LearnHero() {
  const [visibleBadge, setVisibleBadge] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleBadge((prev) => (prev + 1) % techBadges.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative border-b border-[#ffffff12] overflow-hidden">
      {/* grid background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#3b82f620] bg-[#3b82f610] text-[#60a5fa] text-xs font-mono tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#60a5fa] animate-pulse" />
            MOOC-MANUS 项目解析
          </span>
        </div>

        <h1 className="text-5xl font-bold leading-tight text-balance mb-4 text-white">
          AI Agent 平台
          <br />
          <span className="text-[#60a5fa]">完整学习指南</span>
        </h1>

        <p className="text-[#888] text-lg leading-relaxed max-w-2xl mb-8">
          一个基于 <span className="text-[#ededed]">Bun + ElysiaJS + Next.js</span> 的高性能 AI Agent 编排平台。
          通过本指南，系统掌握 MCP 工具链、RAG 知识库、Planner/ReAct
          双智能体架构与沙箱执行环境的设计思想与实现细节。
        </p>

        <div className="flex flex-wrap gap-2">
          {techBadges.map((badge, i) => (
            <span
              key={badge}
              className={`px-3 py-1 rounded border text-xs font-mono transition-all duration-500 ${
                i === visibleBadge
                  ? "border-[#60a5fa] bg-[#60a5fa15] text-[#60a5fa]"
                  : "border-[#ffffff14] text-[#555] bg-transparent"
              }`}
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
