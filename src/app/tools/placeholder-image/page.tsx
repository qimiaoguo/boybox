"use client";
import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function PlaceholderImageTool() {
  const [width, setWidth] = useState(640);
  const [height, setHeight] = useState(480);
  const [bgColor, setBgColor] = useState("#e5e7eb");
  const [textColor, setTextColor] = useState("#6b7280");
  const [text, setText] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [generated, setGenerated] = useState(false);

  const generate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);
    const label = text || `${width} × ${height}`;
    const fontSize = Math.max(16, Math.min(width, height) / 8);
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.fillStyle = textColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, width / 2, height / 2);
    setGenerated(true);
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement("a");
    a.download = `placeholder-${width}x${height}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  return (
    <ToolLayout title="🖼️ 占位图生成" description="生成自定义尺寸和颜色的占位图片">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12, marginBottom: 16 }}>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>宽度 (px)</label>
          <input className="input-field" type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} min={1} max={4096} />
        </div>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>高度 (px)</label>
          <input className="input-field" type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} min={1} max={4096} />
        </div>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>背景色</label>
          <div style={{ display: "flex", gap: 4 }}>
            <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} style={{ width: 40, height: 38, border: "none", cursor: "pointer" }} />
            <input className="input-field" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
          </div>
        </div>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>文字色</label>
          <div style={{ display: "flex", gap: 4 }}>
            <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} style={{ width: 40, height: 38, border: "none", cursor: "pointer" }} />
            <input className="input-field" value={textColor} onChange={(e) => setTextColor(e.target.value)} />
          </div>
        </div>
      </div>
      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>自定义文字（留空默认显示尺寸）</label>
        <input className="input-field" value={text} onChange={(e) => setText(e.target.value)} placeholder={`${width} × ${height}`} />
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button className="btn btn-primary" onClick={generate}>生成</button>
        {generated && <button className="btn" onClick={download}>下载 PNG</button>}
      </div>
      <div style={{ marginTop: 16, textAlign: "center" }}>
        <canvas ref={canvasRef} style={{ maxWidth: "100%", borderRadius: 8, border: "1px solid var(--border)" }} />
      </div>
    </ToolLayout>
  );
}
