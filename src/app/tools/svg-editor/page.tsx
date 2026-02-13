"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const DEFAULT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <rect width="200" height="200" rx="20" fill="#2563eb"/>
  <circle cx="100" cy="80" r="35" fill="#fff"/>
  <rect x="60" y="125" width="80" height="10" rx="5" fill="#fff"/>
  <rect x="75" y="145" width="50" height="10" rx="5" fill="#fff" opacity="0.7"/>
</svg>`;

export default function SVGEditorTool() {
  const [code, setCode] = useState(DEFAULT_SVG);
  const [color, setColor] = useState("#2563eb");
  const [size, setSize] = useState(200);

  const modifiedCode = code
    .replace(/(width=")(\d+)(")/g, `$1${size}$3`)
    .replace(/(height=")(\d+)(")/g, `$1${size}$3`);

  const download = () => {
    const blob = new Blob([modifiedCode], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.download = "icon.svg";
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
  };

  const applyColor = () => {
    setCode(code.replace(/fill="(#[0-9a-fA-F]{3,8})"/g, (match, c) => {
      if (c === "#fff" || c === "#ffffff" || c === "#FFF" || c === "#FFFFFF") return match;
      return `fill="${color}"`;
    }));
  };

  return (
    <ToolLayout title="✏️ SVG 图标编辑" description="在线编辑和预览 SVG 代码，调整样式">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, minHeight: 400 }}>
        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center" }}>
            <label style={{ fontSize: 13, color: "var(--text-secondary)" }}>主色：</label>
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} style={{ width: 32, height: 32, border: "none", cursor: "pointer" }} />
            <button className="btn" onClick={applyColor} style={{ fontSize: 13 }}>应用颜色</button>
            <label style={{ fontSize: 13, color: "var(--text-secondary)", marginLeft: 8 }}>尺寸：</label>
            <input className="input-field" type="number" value={size} onChange={(e) => setSize(Number(e.target.value))} style={{ width: 80 }} min={16} max={1024} />
          </div>
          <textarea className="input-field" value={code} onChange={(e) => setCode(e.target.value)} style={{ resize: "none", minHeight: 360 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg-secondary)", borderRadius: 12, border: "1px solid var(--border)", width: "100%", minHeight: 300 }}>
            <div dangerouslySetInnerHTML={{ __html: modifiedCode }} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="copy-btn" onClick={() => navigator.clipboard.writeText(modifiedCode)}>复制 SVG</button>
            <button className="copy-btn" onClick={download}>下载 SVG</button>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
