"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function jsonToCsv(json: unknown[]): string {
  if (!Array.isArray(json) || json.length === 0) return "";
  const headers = new Set<string>();
  json.forEach((row) => { if (typeof row === "object" && row !== null) Object.keys(row).forEach((k) => headers.add(k)); });
  const cols = [...headers];
  const escape = (v: unknown) => {
    const s = v === null || v === undefined ? "" : String(v);
    return s.includes(",") || s.includes('"') || s.includes("\n") ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const rows = json.map((row) => cols.map((col) => escape((row as Record<string, unknown>)[col])).join(","));
  return [cols.join(","), ...rows].join("\n");
}

export default function JsonToCsvTool() {
  const [input, setInput] = useState('[\n  { "name": "Alice", "age": 30, "city": "Beijing" },\n  { "name": "Bob", "age": 25, "city": "Shanghai" },\n  { "name": "Charlie", "age": 35, "city": "Shenzhen" }\n]');
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      setError("");
      const parsed = JSON.parse(input);
      if (!Array.isArray(parsed)) throw new Error("not array");
      setOutput(jsonToCsv(parsed));
    } catch {
      setError("请输入有效的 JSON 数组");
      setOutput("");
    }
  };

  const download = () => {
    const blob = new Blob([output], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ToolLayout title="📊 JSON → CSV" description="将 JSON 数组转换为 CSV 格式并下载">
      <textarea className="input-field" rows={8} placeholder="粘贴 JSON 数组..." value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ marginTop: 12 }}><button className="btn btn-primary" onClick={convert}>转换</button></div>
      {error && <p style={{ color: "#ef4444", marginTop: 8, fontSize: 14 }}>{error}</p>}
      {output && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>CSV 结果</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="copy-btn" onClick={() => navigator.clipboard.writeText(output)}>复制</button>
              <button className="copy-btn" onClick={download}>下载 CSV</button>
            </div>
          </div>
          <div className="result-box">{output}</div>
        </div>
      )}
    </ToolLayout>
  );
}
