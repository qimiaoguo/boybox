"use client";
import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";

const formats = [
  { label: "PNG", mime: "image/png", ext: "png" },
  { label: "JPEG", mime: "image/jpeg", ext: "jpg" },
  { label: "WebP", mime: "image/webp", ext: "webp" },
];

export default function ImageConvert() {
  const [imgSrc, setImgSrc] = useState("");
  const [fileName, setFileName] = useState("");
  const [format, setFormat] = useState("image/png");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setImgSrc(URL.createObjectURL(file));
  };

  const convert = () => {
    if (!imgSrc) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d")!.drawImage(img, 0, 0);
      const ext = formats.find((f) => f.mime === format)?.ext || "png";
      canvas.toBlob((blob) => {
        if (!blob) return;
        const a = document.createElement("a");
        a.download = `converted.${ext}`;
        a.href = URL.createObjectURL(blob);
        a.click();
      }, format);
    };
    img.src = imgSrc;
  };

  return (
    <ToolLayout title="🔄 图片格式转换" description="JPG、PNG、WebP 格式互转">
      <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: 40, textAlign: "center", cursor: "pointer" }} onClick={() => inputRef.current?.click()}>
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
        <div style={{ color: "var(--text-secondary)" }}>{fileName || "点击上传图片"}</div>
      </div>
      {imgSrc && (
        <div style={{ marginTop: 20 }}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, display: "block" }}>目标格式</label>
            <div style={{ display: "flex", gap: 8 }}>
              {formats.map((f) => (
                <button key={f.mime} className={`btn ${format === f.mime ? "btn-primary" : ""}`} onClick={() => setFormat(f.mime)}>{f.label}</button>
              ))}
            </div>
          </div>
          <button className="btn btn-primary" onClick={convert}>转换并下载</button>
          <div style={{ marginTop: 16, textAlign: "center" }}>
            <img src={imgSrc} alt="preview" style={{ maxWidth: "100%", maxHeight: 300, borderRadius: 8, border: "1px solid var(--border)" }} />
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
