"use client";
import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function ImageToBase64() {
  const [base64, setBase64] = useState("");
  const [preview, setPreview] = useState("");
  const [mode, setMode] = useState<"toBase64" | "toImage">("toBase64");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setBase64(result);
      setPreview(result);
    };
    reader.readAsDataURL(file);
  };

  const base64ToImage = () => {
    let src = base64.trim();
    if (!src.startsWith("data:")) src = "data:image/png;base64," + src;
    setPreview(src);
  };

  const copy = () => navigator.clipboard.writeText(base64);

  return (
    <ToolLayout title="🖼️ 图片转 Base64" description="图片与 Base64 字符串互转">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button className={`btn ${mode === "toBase64" ? "btn-primary" : ""}`} onClick={() => setMode("toBase64")}>图片 → Base64</button>
        <button className={`btn ${mode === "toImage" ? "btn-primary" : ""}`} onClick={() => setMode("toImage")}>Base64 → 图片</button>
      </div>
      {mode === "toBase64" ? (
        <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: 40, textAlign: "center", cursor: "pointer" }} onClick={() => inputRef.current?.click()}>
          <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleFile} />
          <div style={{ color: "var(--text-secondary)" }}>点击上传图片</div>
        </div>
      ) : (
        <div>
          <textarea className="input-field" rows={6} placeholder="粘贴 Base64 字符串..." value={base64} onChange={(e) => setBase64(e.target.value)} />
          <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={base64ToImage}>转换</button>
        </div>
      )}
      {base64 && mode === "toBase64" && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>Base64 ({(base64.length / 1024).toFixed(1)} KB)</span>
            <button className="copy-btn" onClick={copy}>复制</button>
          </div>
          <div className="result-box" style={{ maxHeight: 200, overflow: "auto", fontSize: 11 }}>{base64}</div>
        </div>
      )}
      {preview && (
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>预览</div>
          <img src={preview} alt="preview" style={{ maxWidth: "100%", maxHeight: 400, borderRadius: 8, border: "1px solid var(--border)" }} />
        </div>
      )}
    </ToolLayout>
  );
}
