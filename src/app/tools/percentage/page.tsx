"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function fmt(n: number): string {
  if (!isFinite(n)) return "—";
  return Number.isInteger(n) ? n.toString() : n.toFixed(4).replace(/\.?0+$/, "");
}

export default function PercentageTool() {
  const [a1, setA1] = useState(""); const [b1, setB1] = useState("");
  const [a2, setA2] = useState(""); const [b2, setB2] = useState("");
  const [a3, setA3] = useState(""); const [b3, setB3] = useState("");
  const [a4, setA4] = useState(""); const [b4, setB4] = useState("");

  const r1 = a1 && b1 ? fmt(parseFloat(a1) * parseFloat(b1) / 100) : "";
  const r2 = a2 && b2 ? fmt(parseFloat(a2) / parseFloat(b2) * 100) + "%" : "";
  const r3 = a3 && b3 ? fmt((parseFloat(b3) - parseFloat(a3)) / parseFloat(a3) * 100) + "%" : "";
  const r4 = a4 && b4 ? fmt(parseFloat(a4) * (1 + parseFloat(b4) / 100)) : "";

  const sections = [
    { label: "X 的 Y% 是多少？", inputs: [["X", a1, setA1], ["Y%", b1, setB1]], result: r1 },
    { label: "X 是 Y 的百分之几？", inputs: [["X", a2, setA2], ["Y", b2, setB2]], result: r2 },
    { label: "从 X 变到 Y 的变化率是？", inputs: [["原值 X", a3, setA3], ["新值 Y", b3, setB3]], result: r3 },
    { label: "X 增加/减少 Y% 后是？", inputs: [["X", a4, setA4], ["Y%（负数为减少）", b4, setB4]], result: r4 },
  ] as const;

  return (
    <ToolLayout title="💯 百分比计算" description="百分比增减、占比、变化率等常用计算">
      <div style={{ display: "grid", gap: 24 }}>
        {sections.map((sec, i) => (
          <div key={i} style={{ padding: 16, background: "var(--bg-secondary)", borderRadius: 12, border: "1px solid var(--border)" }}>
            <div style={{ fontWeight: 600, marginBottom: 12 }}>{sec.label}</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {sec.inputs.map(([placeholder, value, setter]) => (
                <input
                  key={placeholder as string}
                  className="input-field"
                  type="number"
                  placeholder={placeholder as string}
                  value={value as string}
                  onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                  style={{ width: 160 }}
                />
              ))}
              <span style={{ fontSize: 16 }}>=</span>
              <span style={{ fontSize: 20, fontWeight: 700, color: "var(--accent)", minWidth: 80 }}>{sec.result || "—"}</span>
            </div>
          </div>
        ))}
      </div>
    </ToolLayout>
  );
}
