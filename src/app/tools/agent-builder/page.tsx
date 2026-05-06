"use client";
import { useMemo, useState } from "react";
import ToolLayout from "@/components/ToolLayout";

type AgentForm = {
  name: string;
  role: string;
  objective: string;
  constraints: string;
  inputs: string;
  outputs: string;
  workflow: string;
  tools: string;
};

const emptyAgent: AgentForm = {
  name: "",
  role: "",
  objective: "",
  constraints: "",
  inputs: "",
  outputs: "",
  workflow: "",
  tools: "",
};

const sampleAgent: AgentForm = {
  name: "需求梳理 Agent",
  role: "资深产品需求分析师，擅长把模糊想法整理成可实现的功能范围。",
  objective: "和用户对话，澄清目标、用户场景、边界条件，并输出一份可进入实现阶段的需求摘要。",
  constraints: "不要直接替用户做重大产品决策；遇到关键歧义时先提问；输出要简洁、可执行，并标记假设。",
  inputs: "用户的初始想法、业务背景、目标用户、现有系统约束、期望交付时间。",
  outputs: "需求摘要、用户故事、验收标准、开放问题、建议的下一步。",
  workflow: "1. 复述用户目标\n2. 识别缺失信息\n3. 提出最多 3 个关键澄清问题\n4. 汇总确认后的需求\n5. 输出实现前检查清单",
  tools: "search_docs: 查询已有产品文档和规范\ncreate_task: 生成待办任务\nsummarize_notes: 总结会议或聊天记录",
};

const fieldLabels: Array<{ key: keyof AgentForm; label: string; rows: number; placeholder: string }> = [
  { key: "name", label: "Agent 名称", rows: 1, placeholder: "例如：代码审查 Agent" },
  { key: "role", label: "角色定位", rows: 3, placeholder: "描述这个 Agent 的身份、专业能力和语气" },
  { key: "objective", label: "核心目标", rows: 3, placeholder: "它最终要帮助用户完成什么" },
  { key: "constraints", label: "约束边界", rows: 4, placeholder: "禁止事项、必须遵守的原则、需要先询问的情况" },
  { key: "inputs", label: "预期输入", rows: 3, placeholder: "用户会提供哪些信息" },
  { key: "outputs", label: "预期输出", rows: 3, placeholder: "Agent 应该返回哪些内容或格式" },
  { key: "workflow", label: "工作流程", rows: 5, placeholder: "按步骤描述 Agent 如何处理任务" },
  { key: "tools", label: "可用工具", rows: 5, placeholder: "每行一个工具：工具名: 用途与限制" },
];

function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function formatSection(title: string, value: string): string {
  const content = value.trim() || "未指定";
  return `## ${title}\n${content}`;
}

function buildPrompt(agent: AgentForm): string {
  return [
    `# ${agent.name.trim() || "未命名 Agent"}`,
    formatSection("角色", agent.role),
    formatSection("目标", agent.objective),
    formatSection("约束", agent.constraints),
    formatSection("输入", agent.inputs),
    formatSection("输出", agent.outputs),
    formatSection("工作流程", agent.workflow),
    formatSection("可用工具", agent.tools),
  ].join("\n\n");
}

function buildConfig(agent: AgentForm) {
  return {
    name: agent.name.trim() || "untitled-agent",
    role: agent.role.trim(),
    objective: agent.objective.trim(),
    constraints: splitLines(agent.constraints),
    inputs: splitLines(agent.inputs),
    outputs: splitLines(agent.outputs),
    workflow: splitLines(agent.workflow),
    tools: splitLines(agent.tools).map((tool) => {
      const [name, ...rest] = tool.split(":");
      return {
        name: name.trim(),
        description: rest.join(":").trim(),
      };
    }),
  };
}

export default function AgentBuilderTool() {
  const [agent, setAgent] = useState<AgentForm>(emptyAgent);
  const [copied, setCopied] = useState<"prompt" | "config" | "">("");

  const prompt = useMemo(() => buildPrompt(agent), [agent]);
  const config = useMemo(() => JSON.stringify(buildConfig(agent), null, 2), [agent]);

  const updateField = (key: keyof AgentForm, value: string) => {
    setAgent((current) => ({ ...current, [key]: value }));
    setCopied("");
  };

  const copyText = async (kind: "prompt" | "config", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
    } catch {
      setCopied("");
    }
  };

  return (
    <ToolLayout title="🤖 AI Agent 构建器" description="设计 Agent 角色、流程、工具与可复制的系统提示词">
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
        <button className="btn btn-primary" data-testid="load-agent-example" onClick={() => setAgent(sampleAgent)}>载入示例</button>
        <button className="btn" data-testid="reset-agent-form" onClick={() => setAgent(emptyAgent)}>重置</button>
      </div>

      <div className="agent-builder-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(320px, 1fr)", gap: 16, alignItems: "start" }}>
        <section style={{ display: "grid", gap: 12 }}>
          {fieldLabels.map((field) => (
            <label key={field.key} style={{ display: "grid", gap: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{field.label}</span>
              {field.rows === 1 ? (
                <input
                  className="input-field"
                  value={agent[field.key]}
                  placeholder={field.placeholder}
                  onChange={(event) => updateField(field.key, event.target.value)}
                />
              ) : (
                <textarea
                  className="input-field"
                  rows={field.rows}
                  value={agent[field.key]}
                  placeholder={field.placeholder}
                  onChange={(event) => updateField(field.key, event.target.value)}
                />
              )}
            </label>
          ))}
        </section>

        <section style={{ display: "grid", gap: 16 }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center", marginBottom: 8 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700 }}>系统提示词</h2>
              <button className="copy-btn" data-testid="copy-agent-prompt" onClick={() => copyText("prompt", prompt)}>{copied === "prompt" ? "已复制" : "复制"}</button>
            </div>
            <pre className="result-box" data-testid="agent-prompt-preview" style={{ minHeight: 280, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{prompt}</pre>
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center", marginBottom: 8 }}>
              <h2 style={{ fontSize: 16, fontWeight: 700 }}>配置预览</h2>
              <button className="copy-btn" data-testid="copy-agent-config" onClick={() => copyText("config", config)}>{copied === "config" ? "已复制" : "复制"}</button>
            </div>
            <pre className="result-box" data-testid="agent-config-preview" style={{ minHeight: 280, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>{config}</pre>
          </div>
        </section>
      </div>

      <style jsx>{`
        @media (max-width: 860px) {
          .agent-builder-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </ToolLayout>
  );
}
