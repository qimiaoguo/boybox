"use client";
import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function ImageCrop() {
  const [imgSrc, setImgSrc] = useState("");
  const [crop, setCrop] = useState({ x: 0, y: 0, w: 200, h: 200 });
  const [imgSize, setImgSize] = useState({ w: 0, h: 0 });
  const inputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImgSrc(url);
    const img = new Image();
    img.onload = () => { setImgSize({ w: img.width, h: img.height }); setCrop({ x: 0, y: 0, w: Math.min(200, img.width), h: Math.min(200, img.height) }); };
    img.src = url;
  };

  const doCrop = () => {
    if (!imgSrc) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const scaleX = img.naturalWidth / (imgRef.current?.width || img.width);
      const scaleY = img.naturalHeight / (imgRef.current?.height || img.height);
      canvas.width = crop.w * scaleX;
      canvas.height = crop.h * scaleY;
      canvas.getContext("2d")!.drawImage(img, crop.x * scaleX, crop.y * scaleY, crop.w * scaleX, crop.h * scaleY, 0, 0, canvas.width, canvas.height);
      const a = document.createElement("a");
      a.download = "cropped.png";
      a.href = canvas.toDataURL();
      a.click();
    };
    img.src = imgSrc;
  };

  return (
    <ToolLayout title="✂️ 图片裁剪" description="在线裁剪图片，自定义尺寸和比例">
      <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: 40, textAlign: "center", cursor: "pointer" }} onClick={() => inputRef.current?.click()}>
        <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
        <div style={{ color: "var(--text-secondary)" }}>点击上传图片</div>
      </div>
      {imgSrc && (
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 12 }}>
            <label style={{ fontSize: 14 }}>X:</label>
            <input type="number" className="input-field" style={{ width: 80 }} value={crop.x} onChange={(e) => setCrop({ ...crop, x: Number(e.target.value) })} />
            <label style={{ fontSize: 14 }}>Y:</label>
            <input type="number" className="input-field" style={{ width: 80 }} value={crop.y} onChange={(e) => setCrop({ ...crop, y: Number(e.target.value) })} />
            <label style={{ fontSize: 14 }}>宽:</label>
            <input type="number" className="input-field" style={{ width: 80 }} value={crop.w} onChange={(e) => setCrop({ ...crop, w: Number(e.target.value) })} />
            <label style={{ fontSize: 14 }}>高:</label>
            <input type="number" className="input-field" style={{ width: 80 }} value={crop.h} onChange={(e) => setCrop({ ...crop, h: Number(e.target.value) })} />
            <button className="btn btn-primary" onClick={doCrop}>裁剪并下载</button>
          </div>
          <div style={{ position: "relative", display: "inline-block" }}>
            <img ref={imgRef} src={imgSrc} alt="source" style={{ maxWidth: "100%", borderRadius: 8 }} />
            <div style={{
              position: "absolute", left: crop.x, top: crop.y, width: crop.w, height: crop.h,
              border: "2px dashed var(--accent)", background: "rgba(37,99,235,0.1)",
              pointerEvents: "none",
            }} />
          </div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 8 }}>原图尺寸: {imgSize.w} x {imgSize.h}</div>
        </div>
      )}
    </ToolLayout>
  );
}
