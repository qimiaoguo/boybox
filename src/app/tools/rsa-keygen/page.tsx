"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function arrayBufferToBase64(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary);
}

function formatPem(base64: string, type: string) {
  const lines = base64.match(/.{1,64}/g) || [];
  return `-----BEGIN ${type}-----\n${lines.join("\n")}\n-----END ${type}-----`;
}

export default function RsaKeygen() {
  const [keySize, setKeySize] = useState(2048);
  const [publicKey, setPublicKey] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const keyPair = await crypto.subtle.generateKey(
        { name: "RSA-OAEP", modulusLength: keySize, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
        true,
        ["encrypt", "decrypt"]
      );
      const pub = await crypto.subtle.exportKey("spki", keyPair.publicKey);
      const priv = await crypto.subtle.exportKey("pkcs8", keyPair.privateKey);
      setPublicKey(formatPem(arrayBufferToBase64(pub), "PUBLIC KEY"));
      setPrivateKey(formatPem(arrayBufferToBase64(priv), "PRIVATE KEY"));
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const copy = (v: string) => navigator.clipboard.writeText(v);

  return (
    <ToolLayout title="🗝️ RSA 密钥生成" description="在线生成 RSA 公钥/私钥对">
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <label style={{ fontSize: 14 }}>密钥长度：</label>
        {[1024, 2048, 4096].map((s) => (
          <button key={s} className={`btn ${keySize === s ? "btn-primary" : ""}`} onClick={() => setKeySize(s)}>{s}</button>
        ))}
        <button className="btn btn-primary" onClick={generate} disabled={loading}>
          {loading ? "生成中..." : "生成密钥"}
        </button>
      </div>
      {publicKey && (
        <div style={{ marginTop: 20, display: "grid", gap: 16 }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontWeight: 600 }}>公钥</span>
              <button className="copy-btn" onClick={() => copy(publicKey)}>复制</button>
            </div>
            <div className="result-box" style={{ fontSize: 11 }}>{publicKey}</div>
          </div>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontWeight: 600 }}>私钥</span>
              <button className="copy-btn" onClick={() => copy(privateKey)}>复制</button>
            </div>
            <div className="result-box" style={{ fontSize: 11 }}>{privateKey}</div>
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
