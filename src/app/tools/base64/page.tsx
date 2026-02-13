"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const process = () => {
    try {
      if (mode === "encode") setOutput(btoa(unescape(encodeURIComponent(input))));
      else setOutput(decodeURIComponent(escape(atob(input))));
    } catch { setOutput("转换失败，请检查输入"); }
  };
  const copy = () => navigator.clipboard.writeText(output);

  return (
    <ToolLayout title="🔐 Base64 编解码" description="Base64 编码与解码，支持文本和文件">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button className={`btn ${mode === "encode" ? "btn-primary" : ""}`} onClick={() => setMode("encode")}>编码</button>
        <button className={`btn ${mode === "decode" ? "btn-primary" : ""}`} onClick={() => setMode("decode")}>解码</button>
      </div>
      <textarea className="input-field" rows={6} placeholder={mode === "encode" ? "输入要编码的文本..." : "输入 Base64 字符串..."} value={input} onChange={(e) => setInput(e.target.value)} />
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
