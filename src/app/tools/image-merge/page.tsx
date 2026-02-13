"use client";
import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function ImageMerge() {
  const [images, setImages] = useState<{ url: string; img: HTMLImageElement }[]>([]);
  const [direction, setDirection] = useState<"horizontal" | "vertical">("horizontal");
  const [resultUrl, setResultUrl] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const loaded: { url: string; img: HTMLImageElement }[] = [];
    files.forEach((file) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        loaded.push({ url, img });
        if (loaded.length === files.length) setImages(loaded);
      };
      img.src = url;
    });
  };

  const merge = () => {
    if (images.length < 2) return;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    if (direction === "horizontal") {
      canvas.width = images.reduce((s, i) => s + i.img.width, 0);
      canvas.height = Math.max(...images.map((i) => i.img.height));
      let x = 0;
      images.forEach((i) => { ctx.drawImage(i.img, x, 0); x += i.img.width; });
    } else {
      canvas.width = Math.max(...images.map((i) => i.img.width));
      canvas.height = images.reduce((s, i) => s + i.img.height, 0);
      let y = 0;
      images.forEach((i) => { ctx.drawImage(i.img, 0, y); y += i.img.height; });
    }
    setResultUrl(canvas.toDataURL());
  };

  const download = () => {
    const a = document.createElement("a");
    a.download = "merged.png";
    a.href = resultUrl;
    a.click();
  };

  return (
    <ToolLayout title="🧩 图片拼接" description="多张图片横向或纵向拼接">
      <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: 40, textAlign: "center", cursor: "pointer" }} onClick={() => inputRef.current?.click()}>
        <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={handleFiles} />
        <div style={{ color: "var(--text-secondary)" }}>点击选择多张图片</div>
      </div>
      {images.length > 0 && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
            <button className={`btn ${direction === "horizontal" ? "btn-primary" : ""}`} onClick={() => setDirection("horizontal")}>横向拼接</button>
            <button className={`btn ${direction === "vertical" ? "btn-primary" : ""}`} onClick={() => setDirection("vertical")}>纵向拼接</button>
            <button className="btn btn-primary" onClick={merge}>拼接</button>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {images.map((img, i) => (
              <img key={i} src={img.url} alt={`img-${i}`} style={{ height: 80, borderRadius: 6, border: "1px solid var(--border)" }} />
            ))}
          </div>
        </div>
      )}
      {resultUrl && (
        <div style={{ marginTop: 20, textAlign: "center" }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>拼接结果</div>
          <img src={resultUrl} alt="merged" style={{ maxWidth: "100%", borderRadius: 8, border: "1px solid var(--border)" }} />
          <div style={{ marginTop: 12 }}><button className="btn btn-primary" onClick={download}>下载</button></div>
        </div>
      )}
    </ToolLayout>
  );
}
