"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function CsvToJson() {
  const [csv, setCsv] = useState("");
  const [json, setJson] = useState("");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      const lines = csv.trim().split("\n");
      if (lines.length < 2) { setError("至少需要表头和一行数据"); return; }
      const headers = lines[0].split(",").map((h) => h.trim().replace(/^"|"$/g, ""));
      const result = lines.slice(1).map((line) => {
        const values = line.split(",").map((v) => v.trim().replace(/^"|"$/g, ""));
        const obj: Record<string, string> = {};
        headers.forEach((h, i) => { obj[h] = values[i] || ""; });
        return obj;
      });
      setJson(JSON.stringify(result, null, 2));
      setError("");
    } catch { setError("CSV 解析失败"); }
  };

  const copy = () => navigator.clipboard.writeText(json);

  return (
    <ToolLayout title="📊 CSV 转 JSON" description="粘贴 CSV 文本快速转换为 JSON 格式">
      <textarea className="input-field" rows={8} placeholder="粘贴 CSV 文本，第一行为表头..." value={csv} onChange={(e) => setCsv(e.target.value)} />
      <div style={{ marginTop: 12 }}>
        <button className="btn btn-primary" onClick={convert}>转换</button>
      </div>
      {error && <div style={{ color: "#ef4444", marginTop: 12, fontSize: 14 }}>{error}</div>}
      {json && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>JSON 结果</span>
            <button className="copy-btn" onClick={copy}>复制</button>
          </div>
          <div className="result-box">{json}</div>
        </div>
      )}
    </ToolLayout>
  );
}
