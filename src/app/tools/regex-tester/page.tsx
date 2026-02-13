"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function RegexTester() {
  const [pattern, setPattern] = useState("");
  const [flags, setFlags] = useState("g");
  const [text, setText] = useState("");

  let matches: RegExpMatchArray[] = [];
  let error = "";
  try {
    if (pattern) {
      const re = new RegExp(pattern, flags);
      let m;
      while ((m = re.exec(text)) !== null) {
        matches.push(m);
        if (!re.global) break;
      }
    }
  } catch (e) { error = (e as Error).message; }

  const highlighted = () => {
    if (!pattern || error) return text;
    try {
      const re = new RegExp(pattern, flags.includes("g") ? flags : flags + "g");
      const parts: { text: string; match: boolean }[] = [];
      let last = 0;
      let m;
      while ((m = re.exec(text)) !== null) {
        if (m.index > last) parts.push({ text: text.slice(last, m.index), match: false });
        parts.push({ text: m[0], match: true });
        last = m.index + m[0].length;
        if (m[0].length === 0) { re.lastIndex++; }
      }
      if (last < text.length) parts.push({ text: text.slice(last), match: false });
      return parts;
    } catch { return text; }
  };

  const parts = highlighted();

  return (
    <ToolLayout title="🎯 正则测试" description="在线正则表达式测试与匹配高亮">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <div style={{ flex: 1 }}>
          <input className="input-field" placeholder="正则表达式，如 \d+" value={pattern} onChange={(e) => setPattern(e.target.value)} />
        </div>
        <input className="input-field" style={{ width: 80 }} placeholder="flags" value={flags} onChange={(e) => setFlags(e.target.value)} />
      </div>
      {error && <div style={{ color: "#ef4444", fontSize: 13, marginBottom: 8 }}>{error}</div>}
      <textarea className="input-field" rows={6} placeholder="输入要测试的文本..." value={text} onChange={(e) => setText(e.target.value)} />
      {text && pattern && !error && (
        <>
          <div style={{ fontWeight: 600, marginTop: 16, marginBottom: 8 }}>匹配结果 ({matches.length} 个匹配)</div>
          <div className="result-box" style={{ whiteSpace: "pre-wrap" }}>
            {typeof parts === "string" ? parts : parts.map((p, i) => (
              <span key={i} style={p.match ? { background: "rgba(37,99,235,0.25)", borderRadius: 2, padding: "1px 0" } : undefined}>{p.text}</span>
            ))}
          </div>
          {matches.length > 0 && (
            <div style={{ marginTop: 12 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>匹配列表</div>
              {matches.map((m, i) => (
                <div key={i} style={{ fontSize: 13, fontFamily: "monospace", padding: "4px 8px", background: "var(--bg-secondary)", borderRadius: 4, marginBottom: 4 }}>
                  [{i}] &quot;{m[0]}&quot; (位置: {m.index})
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </ToolLayout>
  );
}
