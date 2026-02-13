"use client";
import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";

const sizes = [16, 32, 48, 64, 128, 256];

export default function FaviconGenerator() {
  const [imgSrc, setImgSrc] = useState("");
  const [results, setResults] = useState<{ size: number; url: string }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImgSrc(url);
    const img = new Image();
    img.onload = () => {
      const res = sizes.map((size) => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        canvas.getContext("2d")!.drawImage(img, 0, 0, size, size);
        return { size, url: canvas.toDataURL("image/png") };
      });
      setResults(res);
    };
    img.src = url;
  };

  const download = (url: string, size: number) => {
    const a = document.createElement("a");
    a.download = `favicon-${size}x${size}.png`;
    a.href = url;
    a.click();
  };

  return (
    <ToolLayout title="⭐ Favicon 生成" description="上传图片生成多尺寸 Favicon">
      <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: 40, textAlign: "center", cursor: "pointer" }} onClick={() => inputRef.current?.click()}>
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
        <div style={{ color: "var(--text-secondary)" }}>点击上传图片</div>
      </div>
      {imgSrc && (
        <div style={{ marginTop: 20 }}>
          <div style={{ fontWeight: 600, marginBottom: 12 }}>生成结果</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 16 }}>
            {results.map((r) => (
              <div key={r.size} style={{ textAlign: "center", padding: 16, background: "var(--bg-secondary)", borderRadius: 10, border: "1px solid var(--border)" }}>
                <img src={r.url} alt={`${r.size}px`} style={{ width: r.size, height: r.size, imageRendering: "pixelated", margin: "0 auto 8px" }} />
                <div style={{ fontSize: 13, fontWeight: 600 }}>{r.size}x{r.size}</div>
                <button className="copy-btn" style={{ marginTop: 8 }} onClick={() => download(r.url, r.size)}>下载</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
