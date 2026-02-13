"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

async function hashFile(file: File, algorithm: string): Promise<string> {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest(algorithm, buffer);
  return Array.from(new Uint8Array(hashBuffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export default function FileHashTool() {
  const [results, setResults] = useState<{ name: string; size: string; hashes: Record<string, string> } | null>(null);
  const [loading, setLoading] = useState(false);
  const [verify, setVerify] = useState("");

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    try {
      const algos = ["SHA-1", "SHA-256", "SHA-512"];
      const hashes: Record<string, string> = {};
      for (const algo of algos) {
        hashes[algo] = await hashFile(file, algo);
      }
      const size = file.size < 1024 ? `${file.size} B` :
        file.size < 1048576 ? `${(file.size / 1024).toFixed(1)} KB` :
        `${(file.size / 1048576).toFixed(1)} MB`;
      setResults({ name: file.name, size, hashes });
    } catch {
      setResults(null);
    }
    setLoading(false);
  };

  const matchResult = verify.trim() && results
    ? Object.entries(results.hashes).find(([, h]) => h.toLowerCase() === verify.trim().toLowerCase())
    : null;

  return (
    <ToolLayout title="📁 文件哈希校验" description="计算文件的 SHA 哈希值用于完整性校验">
      <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: 32, textAlign: "center", marginBottom: 16 }}>
        <input type="file" onChange={handleFile} style={{ display: "none" }} id="file-input" />
        <label htmlFor="file-input" style={{ cursor: "pointer", color: "var(--accent)", fontWeight: 600 }}>
          {loading ? "计算中..." : "点击选择文件"}
        </label>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 8 }}>文件仅在浏览器本地处理，不会上传</p>
      </div>
      {results && (
        <div>
          <div style={{ marginBottom: 16, padding: 12, background: "var(--bg-secondary)", borderRadius: 8, border: "1px solid var(--border)" }}>
            <span style={{ fontWeight: 600 }}>{results.name}</span>
            <span style={{ color: "var(--text-secondary)", marginLeft: 12 }}>{results.size}</span>
          </div>
          {Object.entries(results.hashes).map(([algo, hash]) => (
            <div key={algo} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{algo}</span>
                <button className="copy-btn" onClick={() => navigator.clipboard.writeText(hash)}>复制</button>
              </div>
              <div className="result-box" style={{ fontSize: 13, wordBreak: "break-all" }}>{hash}</div>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            <label style={{ fontSize: 14, fontWeight: 600, display: "block", marginBottom: 8 }}>校验比对</label>
            <input className="input-field" placeholder="粘贴哈希值进行比对..." value={verify} onChange={(e) => setVerify(e.target.value)} />
            {verify.trim() && (
              <p style={{ marginTop: 8, fontSize: 14, fontWeight: 600, color: matchResult ? "#10b981" : "#ef4444" }}>
                {matchResult ? `✅ 匹配 ${matchResult[0]}` : "❌ 不匹配"}
              </p>
            )}
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
