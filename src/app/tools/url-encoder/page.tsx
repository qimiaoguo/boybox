"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function UrlEncoder() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const process = () => {
    try {
      setOutput(mode === "encode" ? encodeURIComponent(input) : decodeURIComponent(input));
    } catch { setOutput("转换失败"); }
  };
  const copy = () => navigator.clipboard.writeText(output);

  return (
    <ToolLayout title="🔗 URL 编解码" description="URL 编码与解码转换">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button className={`btn ${mode === "encode" ? "btn-primary" : ""}`} onClick={() => setMode("encode")}>编码</button>
        <button className={`btn ${mode === "decode" ? "btn-primary" : ""}`} onClick={() => setMode("decode")}>解码</button>
      </div>
      <textarea className="input-field" rows={4} placeholder="输入文本或 URL..." value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ marginTop: 12 }}><button className="btn btn-primary" onClick={process}>转换</button></div>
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
