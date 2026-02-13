"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

type EscapeMode = "html" | "url" | "js" | "unicode";

const MODES: { key: EscapeMode; label: string }[] = [
  { key: "html", label: "HTML" },
  { key: "url", label: "URL" },
  { key: "js", label: "JavaScript" },
  { key: "unicode", label: "Unicode" },
];

function escapeText(text: string, mode: EscapeMode): string {
  switch (mode) {
    case "html":
      return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    case "url":
      return encodeURIComponent(text);
    case "js":
      return text.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
    case "unicode":
      return Array.from(text).map((c) => {
        const code = c.codePointAt(0)!;
        return code > 127 ? `\\u${code.toString(16).padStart(4, "0")}` : c;
      }).join("");
  }
}

function unescapeText(text: string, mode: EscapeMode): string {
  switch (mode) {
    case "html": {
      const el = typeof document !== "undefined" ? document.createElement("textarea") : null;
      if (el) { el.innerHTML = text; return el.value; }
      return text;
    }
    case "url":
      try { return decodeURIComponent(text); } catch { return text; }
    case "js":
      try { return text.replace(/\\n/g, "\n").replace(/\\r/g, "\r").replace(/\\t/g, "\t").replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\\\\/g, "\\"); } catch { return text; }
    case "unicode":
      return text.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)));
  }
}

export default function EscapeToolPage() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<EscapeMode>("html");

  return (
    <ToolLayout title="🛡️ 转义工具" description="HTML/URL/JS 特殊字符转义与反转义">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        {MODES.map((m) => (
          <button key={m.key} className={`btn ${mode === m.key ? "btn-primary" : ""}`} onClick={() => setMode(m.key)}>{m.label}</button>
        ))}
      </div>
      <textarea className="input-field" rows={6} placeholder="输入文本..." value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button className="btn btn-primary" onClick={() => setOutput(escapeText(input, mode))}>转义</button>
        <button className="btn" onClick={() => setOutput(unescapeText(input, mode))}>反转义</button>
      </div>
      {output && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>结果</span>
            <button className="copy-btn" onClick={() => navigator.clipboard.writeText(output)}>复制</button>
          </div>
          <div className="result-box">{output}</div>
        </div>
      )}
    </ToolLayout>
  );
}
