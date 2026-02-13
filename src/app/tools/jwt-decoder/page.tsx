"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function decodeJwt(token: string) {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("无效的 JWT 格式");
  const decode = (s: string) => {
    const padded = s.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(padded));
  };
  return { header: decode(parts[0]), payload: decode(parts[1]), signature: parts[2] };
}

export default function JwtDecoder() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState<{ header: unknown; payload: unknown; signature: string } | null>(null);
  const [error, setError] = useState("");

  const decode = () => {
    try { setResult(decodeJwt(token.trim())); setError(""); } catch (e) { setError((e as Error).message); setResult(null); }
  };

  return (
    <ToolLayout title="🎫 JWT 解析" description="解码并查看 JWT Token 的 Header 和 Payload">
      <textarea className="input-field" rows={4} placeholder="粘贴 JWT Token..." value={token} onChange={(e) => setToken(e.target.value)} />
      <div style={{ marginTop: 12 }}><button className="btn btn-primary" onClick={decode}>解析</button></div>
      {error && <div style={{ color: "#ef4444", marginTop: 12, fontSize: 14 }}>{error}</div>}
      {result && (
        <div style={{ marginTop: 20, display: "grid", gap: 16 }}>
          <div>
            <div style={{ fontWeight: 600, marginBottom: 8, color: "#ef4444" }}>Header</div>
            <div className="result-box">{JSON.stringify(result.header, null, 2)}</div>
          </div>
          <div>
            <div style={{ fontWeight: 600, marginBottom: 8, color: "#8b5cf6" }}>Payload</div>
            <div className="result-box">{JSON.stringify(result.payload, null, 2)}</div>
          </div>
          <div>
            <div style={{ fontWeight: 600, marginBottom: 8, color: "#3b82f6" }}>Signature</div>
            <div className="result-box" style={{ wordBreak: "break-all" }}>{result.signature}</div>
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
