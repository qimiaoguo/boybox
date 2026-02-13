"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const format = () => {
    try { setOutput(JSON.stringify(JSON.parse(input), null, 2)); setError(""); } catch { setError("JSON 格式不正确"); setOutput(""); }
  };
  const minify = () => {
    try { setOutput(JSON.stringify(JSON.parse(input))); setError(""); } catch { setError("JSON 格式不正确"); setOutput(""); }
  };
  const copy = () => navigator.clipboard.writeText(output);

  return (
    <ToolLayout title="📋 JSON 格式化" description="JSON 美化、压缩、校验，支持语法高亮">
      <textarea className="input-field" rows={10} placeholder='输入 JSON，如 {"key": "value"}' value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button className="btn btn-primary" onClick={format}>美化</button>
        <button className="btn" onClick={minify}>压缩</button>
      </div>
      {error && <div style={{ color: "#ef4444", marginTop: 12, fontSize: 14 }}>{error}</div>}
      {output && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>结果</span>
            <button className="copy-btn" onClick={copy}>复制</button>
          </div>
          <div className="result-box">{output}</div>
        </div>
      )}
    </ToolLayout>
  );
}
