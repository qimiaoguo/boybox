"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function uuidv4() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export default function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [uppercase, setUppercase] = useState(false);
  const [uuids, setUuids] = useState<string[]>(() => Array.from({ length: 5 }, uuidv4));

  const generate = () => setUuids(Array.from({ length: count }, () => { const u = uuidv4(); return uppercase ? u.toUpperCase() : u; }));
  const copyAll = () => navigator.clipboard.writeText(uuids.join("\n"));
  const copySingle = (u: string) => navigator.clipboard.writeText(u);

  return (
    <ToolLayout title="🆔 UUID 生成器" description="批量生成 UUID v4，一键复制">
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <label style={{ fontSize: 14 }}>数量：</label>
        <input type="number" className="input-field" style={{ width: 80 }} min={1} max={100} value={count} onChange={(e) => setCount(Number(e.target.value))} />
        <label style={{ fontSize: 14, display: "flex", alignItems: "center", gap: 4 }}>
          <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} /> 大写
        </label>
        <button className="btn btn-primary" onClick={generate}>生成</button>
        <button className="btn" onClick={copyAll}>复制全部</button>
      </div>
      <div style={{ marginTop: 16, display: "grid", gap: 6 }}>
        {uuids.map((u, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 12px", background: "var(--bg-secondary)", borderRadius: 6, fontFamily: "monospace", fontSize: 14, border: "1px solid var(--border)" }}>
            <span>{u}</span>
            <button className="copy-btn" onClick={() => copySingle(u)}>复制</button>
          </div>
        ))}
      </div>
    </ToolLayout>
  );
}
