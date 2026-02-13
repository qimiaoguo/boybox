"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function diffLines(a: string, b: string) {
  const aLines = a.split("\n");
  const bLines = b.split("\n");
  const result: { type: "same" | "add" | "remove"; text: string }[] = [];
  const max = Math.max(aLines.length, bLines.length);
  for (let i = 0; i < max; i++) {
    if (i >= aLines.length) result.push({ type: "add", text: bLines[i] });
    else if (i >= bLines.length) result.push({ type: "remove", text: aLines[i] });
    else if (aLines[i] === bLines[i]) result.push({ type: "same", text: aLines[i] });
    else {
      result.push({ type: "remove", text: aLines[i] });
      result.push({ type: "add", text: bLines[i] });
    }
  }
  return result;
}

export default function TextDiff() {
  const [textA, setTextA] = useState("");
  const [textB, setTextB] = useState("");

  const diff = diffLines(textA, textB);
  const colors = { same: "transparent", add: "rgba(34,197,94,0.15)", remove: "rgba(239,68,68,0.15)" };
  const prefixes = { same: " ", add: "+", remove: "-" };

  return (
    <ToolLayout title="📄 文本对比" description="对比两段文本的差异，高亮显示不同之处">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>原始文本</div>
          <textarea className="input-field" rows={12} placeholder="输入原始文本..." value={textA} onChange={(e) => setTextA(e.target.value)} />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>修改文本</div>
          <textarea className="input-field" rows={12} placeholder="输入修改后文本..." value={textB} onChange={(e) => setTextB(e.target.value)} />
        </div>
      </div>
      {(textA || textB) && (
        <div className="result-box" style={{ marginTop: 20 }}>
          {diff.map((d, i) => (
            <div key={i} style={{ background: colors[d.type], padding: "2px 8px", fontFamily: "monospace", fontSize: 13 }}>
              <span style={{ color: d.type === "add" ? "#22c55e" : d.type === "remove" ? "#ef4444" : "var(--text-secondary)", marginRight: 8 }}>{prefixes[d.type]}</span>
              {d.text}
            </div>
          ))}
        </div>
      )}
    </ToolLayout>
  );
}
