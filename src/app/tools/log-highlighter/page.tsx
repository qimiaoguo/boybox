"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const levelColors: Record<string, string> = {
  ERROR: "#ef4444", FATAL: "#dc2626", WARN: "#f59e0b", WARNING: "#f59e0b",
  INFO: "#3b82f6", DEBUG: "#8b5cf6", TRACE: "#6b7280",
};

function highlightLine(line: string) {
  const upper = line.toUpperCase();
  for (const [level, color] of Object.entries(levelColors)) {
    if (upper.includes(level)) return { color, level };
  }
  return { color: "var(--text-primary)", level: "" };
}

export default function LogHighlighter() {
  const [logs, setLogs] = useState("");

  const lines = logs.split("\n");

  return (
    <ToolLayout title="📜 日志高亮" description="粘贴日志自动识别级别并高亮显示">
      <textarea className="input-field" rows={10} placeholder="粘贴日志内容..." value={logs} onChange={(e) => setLogs(e.target.value)} />
      {logs && (
        <div className="result-box" style={{ marginTop: 16 }}>
          {lines.map((line, i) => {
            const { color } = highlightLine(line);
            return <div key={i} style={{ color, fontFamily: "monospace", fontSize: 13, lineHeight: 1.6 }}>{line || "\u00A0"}</div>;
          })}
        </div>
      )}
    </ToolLayout>
  );
}
