"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function estimateTokens(text: string): { gpt: number; claude: number; chars: number; words: number } {
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const cjkCount = (text.match(/[\u4e00-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
  const nonCjk = chars - cjkCount;
  const gpt = Math.ceil(cjkCount * 0.6 + nonCjk / 4);
  const claude = Math.ceil(cjkCount * 0.7 + nonCjk / 3.5);
  return { gpt, claude, chars, words };
}

export default function TokenCounterTool() {
  const [text, setText] = useState("");
  const stats = estimateTokens(text);

  return (
    <ToolLayout title="🤖 AI Token 计数器" description="估算文本在 GPT/Claude 等模型中的 Token 数">
      <textarea className="input-field" rows={10} placeholder="输入或粘贴文本..." value={text} onChange={(e) => setText(e.target.value)} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12, marginTop: 16 }}>
        {[
          { label: "字符数", value: stats.chars, color: "#6b7280" },
          { label: "单词数", value: stats.words, color: "#6b7280" },
          { label: "GPT Token (估)", value: stats.gpt, color: "#10b981" },
          { label: "Claude Token (估)", value: stats.claude, color: "#8b5cf6" },
        ].map((item) => (
          <div key={item.label} style={{ padding: 16, background: "var(--bg-secondary)", borderRadius: 12, border: "1px solid var(--border)" }}>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>{item.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, color: item.color }}>{item.value.toLocaleString()}</div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: 16, fontSize: 13, color: "var(--text-secondary)" }}>
        * Token 数为估算值，实际值因分词器不同略有差异。中文字符约 0.6~0.7 token/字，英文约 0.25~0.3 token/字符。
      </p>
    </ToolLayout>
  );
}
