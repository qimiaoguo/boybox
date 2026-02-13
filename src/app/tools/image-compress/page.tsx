"use client";
import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function ImageCompress() {
  const [original, setOriginal] = useState<{ url: string; size: number } | null>(null);
  const [compressed, setCompressed] = useState<{ url: string; size: number } | null>(null);
  const [quality, setQuality] = useState(0.7);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setOriginal({ url: URL.createObjectURL(file), size: file.size });
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d")!.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        if (blob) setCompressed({ url: URL.createObjectURL(blob), size: blob.size });
      }, "image/jpeg", quality);
    };
    img.src = URL.createObjectURL(file);
  };

  const recompress = () => {
    if (!original) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d")!.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        if (blob) setCompressed({ url: URL.createObjectURL(blob), size: blob.size });
      }, "image/jpeg", quality);
    };
    img.src = original.url;
  };

  const download = () => {
    if (!compressed) return;
    const a = document.createElement("a");
    a.href = compressed.url;
    a.download = "compressed.jpg";
    a.click();
  };

  const fmt = (bytes: number) => bytes > 1024 * 1024 ? (bytes / 1024 / 1024).toFixed(2) + " MB" : (bytes / 1024).toFixed(1) + " KB";

  return (
    <ToolLayout title="📦 图片压缩" description="在线无损/有损压缩，不上传服务器">
      <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: 40, textAlign: "center", cursor: "pointer" }} onClick={() => inputRef.current?.click()}>
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
        <div style={{ fontSize: 32, marginBottom: 8 }}>📦</div>
        <div style={{ color: "var(--text-secondary)" }}>点击或拖拽上传图片</div>
      </div>
      {original && (
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
            <label style={{ fontSize: 14 }}>质量: {Math.round(quality * 100)}%</label>
            <input type="range" min={0.1} max={1} step={0.05} value={quality} onChange={(e) => setQuality(Number(e.target.value))} style={{ flex: 1 }} />
            <button className="btn btn-primary" onClick={recompress}>重新压缩</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>原图 ({fmt(original.size)})</div>
              <img src={original.url} alt="original" style={{ maxWidth: "100%", borderRadius: 8, border: "1px solid var(--border)" }} />
            </div>
            {compressed && (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>压缩后 ({fmt(compressed.size)}) <span style={{ color: "#22c55e" }}>-{Math.round((1 - compressed.size / original.size) * 100)}%</span></div>
                <img src={compressed.url} alt="compressed" style={{ maxWidth: "100%", borderRadius: 8, border: "1px solid var(--border)" }} />
                <button className="btn btn-primary" style={{ marginTop: 12 }} onClick={download}>下载</button>
              </div>
            )}
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
