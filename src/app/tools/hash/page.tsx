"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

async function computeHash(algo: string, text: string) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest(algo, data);
  return Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default function HashCalculator() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<Record<string, string>>({});

  const calculate = async () => {
    if (!input) return;
    const algos = [
      { name: "SHA-1", algo: "SHA-1" },
      { name: "SHA-256", algo: "SHA-256" },
      { name: "SHA-384", algo: "SHA-384" },
      { name: "SHA-512", algo: "SHA-512" },
    ];
    const r: Record<string, string> = {};
    for (const a of algos) {
      r[a.name] = await computeHash(a.algo, input);
    }
    setResults(r);
  };

  const copy = (v: string) => navigator.clipboard.writeText(v);

  return (
    <ToolLayout title="🧮 Hash 计算" description="SHA-1、SHA-256、SHA-512 等哈希值计算">
      <textarea className="input-field" rows={4} placeholder="输入要计算哈希的文本..." value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ marginTop: 12 }}><button className="btn btn-primary" onClick={calculate}>计算</button></div>
      {Object.keys(results).length > 0 && (
        <div style={{ marginTop: 20, display: "grid", gap: 10 }}>
          {Object.entries(results).map(([name, hash]) => (
            <div key={name} style={{ padding: 12, background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>{name}</span>
                <button className="copy-btn" onClick={() => copy(hash)}>复制</button>
              </div>
              <div style={{ fontFamily: "monospace", fontSize: 12, wordBreak: "break-all" }}>{hash}</div>
            </div>
          ))}
        </div>
      )}
    </ToolLayout>
  );
}
