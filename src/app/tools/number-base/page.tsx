"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function NumberBase() {
  const [input, setInput] = useState("255");
  const [base, setBase] = useState(10);

  let dec = NaN;
  try { dec = parseInt(input, base); } catch {}

  const copy = (v: string) => navigator.clipboard.writeText(v);
  const bases = [
    { label: "二进制 (2)", base: 2 },
    { label: "八进制 (8)", base: 8 },
    { label: "十进制 (10)", base: 10 },
    { label: "十六进制 (16)", base: 16 },
  ];

  return (
    <ToolLayout title="🔢 进制转换" description="二进制、八进制、十进制、十六进制互转">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {bases.map((b) => (
          <button key={b.base} className={`btn ${base === b.base ? "btn-primary" : ""}`} onClick={() => setBase(b.base)}>{b.label}</button>
        ))}
      </div>
      <input className="input-field" placeholder="输入数值..." value={input} onChange={(e) => setInput(e.target.value)} style={{ fontFamily: "monospace", fontSize: 18 }} />
      {!isNaN(dec) && (
        <div style={{ display: "grid", gap: 12, marginTop: 20 }}>
          {bases.map((b) => {
            const val = dec.toString(b.base).toUpperCase();
            return (
              <div key={b.base} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 14, background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 8 }}>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>{b.label}</div>
                  <div style={{ fontFamily: "monospace", fontSize: 16, fontWeight: 600 }}>{val}</div>
                </div>
                <button className="copy-btn" onClick={() => copy(val)}>复制</button>
              </div>
            );
          })}
        </div>
      )}
    </ToolLayout>
  );
}
