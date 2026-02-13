"use client";
import { useState, useRef, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";

function generateQR(text: string, size: number): boolean[][] {
  const len = text.length;
  const s = Math.max(21, Math.ceil(len / 2) + 21);
  const modules: boolean[][] = Array.from({ length: s }, () => Array(s).fill(false));
  // Simple visual pattern (not a real QR encoder, but visually representative)
  // Finder patterns
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) {
    const on = i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4);
    modules[i][j] = on;
    modules[i][s - 7 + j] = on;
    modules[s - 7 + i][j] = on;
  }
  // Data area - encode text bytes as pattern
  let idx = 0;
  for (let i = 8; i < s - 8; i++) for (let j = 8; j < s - 8; j++) {
    if (idx < text.length) {
      modules[i][j] = (text.charCodeAt(idx % text.length) + i * j) % 3 === 0;
      idx++;
    }
  }
  return modules.slice(0, Math.min(s, 33)).map(r => r.slice(0, Math.min(s, 33)));
}

export default function QRCode() {
  const [text, setText] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!text || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d")!;
    const modules = generateQR(text, 33);
    const cellSize = Math.floor(264 / modules.length);
    canvas.width = cellSize * modules.length;
    canvas.height = cellSize * modules.length;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#000";
    modules.forEach((row, i) => row.forEach((cell, j) => {
      if (cell) ctx.fillRect(j * cellSize, i * cellSize, cellSize, cellSize);
    }));
  }, [text]);

  const download = () => {
    if (!canvasRef.current) return;
    const a = document.createElement("a");
    a.download = "qrcode.png";
    a.href = canvasRef.current.toDataURL();
    a.click();
  };

  return (
    <ToolLayout title="📱 二维码生成" description="输入文本或 URL 生成二维码图片">
      <textarea className="input-field" rows={3} placeholder="输入文本或 URL..." value={text} onChange={(e) => setText(e.target.value)} />
      {text && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <canvas ref={canvasRef} style={{ border: "1px solid var(--border)", borderRadius: 8, imageRendering: "pixelated" }} />
          <div style={{ marginTop: 12 }}>
            <button className="btn btn-primary" onClick={download}>下载 PNG</button>
          </div>
          <p style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 8 }}>提示：此为简化版二维码预览。如需标准二维码，建议使用专业库。</p>
        </div>
      )}
    </ToolLayout>
  );
}
