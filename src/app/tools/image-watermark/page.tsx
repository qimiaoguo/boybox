"use client";
import { useState, useRef, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function ImageWatermark() {
  const [imgSrc, setImgSrc] = useState("");
  const [text, setText] = useState("AnyFreeTools");
  const [fontSize, setFontSize] = useState(24);
  const [opacity, setOpacity] = useState(0.3);
  const [color, setColor] = useState("#000000");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgObjRef = useRef<HTMLImageElement | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => { imgObjRef.current = img; setImgSrc(URL.createObjectURL(file)); };
    img.src = URL.createObjectURL(file);
  };

  useEffect(() => {
    if (!imgObjRef.current || !canvasRef.current) return;
    const img = imgObjRef.current;
    const canvas = canvasRef.current;
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(img, 0, 0);
    ctx.globalAlpha = opacity;
    ctx.fillStyle = color;
    ctx.font = `${fontSize}px sans-serif`;
    ctx.rotate(-Math.PI / 6);
    for (let y = -img.height; y < img.height * 2; y += fontSize * 4) {
      for (let x = -img.width; x < img.width * 2; x += text.length * fontSize * 0.8) {
        ctx.fillText(text, x, y);
      }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
  }, [imgSrc, text, fontSize, opacity, color]);

  const download = () => {
    if (!canvasRef.current) return;
    const a = document.createElement("a");
    a.download = "watermarked.png";
    a.href = canvasRef.current.toDataURL();
    a.click();
  };

  return (
    <ToolLayout title="💧 图片水印" description="给图片添加文字水印">
      <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: 40, textAlign: "center", cursor: "pointer" }} onClick={() => inputRef.current?.click()}>
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
        <div style={{ color: "var(--text-secondary)" }}>点击上传图片</div>
      </div>
      {imgSrc && (
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 16 }}>
            <input className="input-field" style={{ width: 200 }} placeholder="水印文字" value={text} onChange={(e) => setText(e.target.value)} />
            <label style={{ fontSize: 13 }}>大小: {fontSize}px</label>
            <input type="range" min={12} max={72} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
            <label style={{ fontSize: 13 }}>透明度: {Math.round(opacity * 100)}%</label>
            <input type="range" min={0.05} max={1} step={0.05} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} />
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} />
            <button className="btn btn-primary" onClick={download}>下载</button>
          </div>
          <canvas ref={canvasRef} style={{ maxWidth: "100%", borderRadius: 8, border: "1px solid var(--border)" }} />
        </div>
      )}
    </ToolLayout>
  );
}
