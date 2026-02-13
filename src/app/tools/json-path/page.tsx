"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function queryJsonPath(obj: unknown, path: string): unknown {
  const parts = path.replace(/^\$\.?/, "").split(".").filter(Boolean);
  let current: unknown = obj;
  for (const part of parts) {
    const arrMatch = part.match(/^(\w+)\[(\d+)\]$/);
    if (arrMatch) {
      current = (current as Record<string, unknown>)?.[arrMatch[1]];
      current = (current as unknown[])?.[parseInt(arrMatch[2])];
    } else if (part === "*" && Array.isArray(current)) {
      return current;
    } else {
      current = (current as Record<string, unknown>)?.[part];
    }
    if (current === undefined) return undefined;
  }
  return current;
}

export default function JsonPath() {
  const [json, setJson] = useState("");
  const [path, setPath] = useState("$.");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const query = () => {
    try {
      const obj = JSON.parse(json);
      const r = queryJsonPath(obj, path);
      setResult(JSON.stringify(r, null, 2));
      setError("");
    } catch (e) { setError((e as Error).message); setResult(""); }
  };

  return (
    <ToolLayout title="🔎 JSON Path 查询" description="使用 JSONPath 语法查询 JSON 数据">
      <textarea className="input-field" rows={8} placeholder="输入 JSON 数据..." value={json} onChange={(e) => setJson(e.target.value)} />
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <input className="input-field" placeholder="JSONPath，如 $.store.book[0].title" value={path} onChange={(e) => setPath(e.target.value)} />
        <button className="btn btn-primary" onClick={query}>查询</button>
      </div>
      {error && <div style={{ color: "#ef4444", marginTop: 12, fontSize: 14 }}>{error}</div>}
      {result && <div className="result-box" style={{ marginTop: 16 }}>{result}</div>}
    </ToolLayout>
  );
}
