"use client";
import { useState, useMemo } from "react";
import ToolLayout from "@/components/ToolLayout";

const DEFAULT_HTML = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: linear-gradient(135deg, #667eea, #764ba2); }
    .card { background: white; padding: 32px; border-radius: 12px; box-shadow: 0 8px 32px rgba(0,0,0,0.2); text-align: center; }
    h1 { color: #333; margin-bottom: 8px; }
    p { color: #666; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello World!</h1>
    <p>在左侧编辑 HTML 代码</p>
  </div>
</body>
</html>`;

export default function HTMLPreviewTool() {
  const [code, setCode] = useState(DEFAULT_HTML);

  const srcdoc = useMemo(() => code, [code]);

  return (
    <ToolLayout title="🌐 HTML 实时预览" description="在线编辑 HTML/CSS/JS 并实时预览效果">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, minHeight: 480 }}>
        <textarea
          className="input-field"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          style={{ resize: "none", minHeight: 480 }}
          placeholder="输入 HTML 代码..."
        />
        <div style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden", background: "#fff" }}>
          <iframe srcDoc={srcdoc} style={{ width: "100%", height: "100%", border: "none" }} sandbox="allow-scripts" title="预览" />
        </div>
      </div>
    </ToolLayout>
  );
}
