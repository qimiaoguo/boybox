"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function CaseConverter() {
  const [text, setText] = useState("");

  const conversions = [
    { label: "大写", fn: (s: string) => s.toUpperCase() },
    { label: "小写", fn: (s: string) => s.toLowerCase() },
    { label: "首字母大写", fn: (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase()) },
    { label: "驼峰命名", fn: (s: string) => s.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()) },
    { label: "帕斯卡命名", fn: (s: string) => s.replace(/(?:^|[^a-zA-Z0-9]+)(.)/g, (_, c) => c.toUpperCase()).replace(/[^a-zA-Z0-9]/g, "") },
    { label: "下划线命名", fn: (s: string) => s.replace(/([a-z])([A-Z])/g, "$1_$2").replace(/[\s-]+/g, "_").toLowerCase() },
    { label: "短横线命名", fn: (s: string) => s.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase() },
    { label: "常量命名", fn: (s: string) => s.replace(/([a-z])([A-Z])/g, "$1_$2").replace(/[\s-]+/g, "_").toUpperCase() },
  ];

  const copy = (val: string) => navigator.clipboard.writeText(val);

  return (
    <ToolLayout title="🔤 大小写转换" description="文本大小写、驼峰、下划线等格式转换">
      <textarea className="input-field" rows={4} placeholder="输入文本..." value={text} onChange={(e) => setText(e.target.value)} />
      <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
        {conversions.map((c) => {
          const result = text ? c.fn(text) : "";
          return (
            <div key={c.label} style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 8, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4 }}>{c.label}</div>
                <div style={{ fontFamily: "monospace", fontSize: 14 }}>{result || "—"}</div>
              </div>
              {result && <button className="copy-btn" onClick={() => copy(result)}>复制</button>}
            </div>
          );
        })}
      </div>
    </ToolLayout>
  );
}
