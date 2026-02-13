"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function TextSortTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const process = (fn: (lines: string[]) => string[]) => {
    const lines = input.split("\n");
    setOutput(fn(lines).join("\n"));
  };

  return (
    <ToolLayout title="📑 文本去重/排序" description="按行去重、排序、去空行，快速整理文本">
      <textarea className="input-field" rows={10} placeholder="每行一个文本..." value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
        <button className="btn btn-primary" onClick={() => process((l) => [...new Set(l)])}>去重</button>
        <button className="btn" onClick={() => process((l) => [...l].sort((a, b) => a.localeCompare(b, "zh")))}>升序排序</button>
        <button className="btn" onClick={() => process((l) => [...l].sort((a, b) => b.localeCompare(a, "zh")))}>降序排序</button>
        <button className="btn" onClick={() => process((l) => l.filter((s) => s.trim()))}>去空行</button>
        <button className="btn" onClick={() => process((l) => l.map((s) => s.trim()))}>去首尾空格</button>
        <button className="btn" onClick={() => process((l) => [...l].reverse())}>反转顺序</button>
        <button className="btn" onClick={() => process((l) => { const set = new Set<string>(); return l.filter((s) => { const t = s.trim(); if (!t || set.has(t)) return false; set.add(t); return true; }); })}>去重+去空行</button>
      </div>
      {output && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>结果 ({output.split("\n").length} 行)</span>
            <button className="copy-btn" onClick={() => navigator.clipboard.writeText(output)}>复制</button>
          </div>
          <div className="result-box">{output}</div>
        </div>
      )}
    </ToolLayout>
  );
}
