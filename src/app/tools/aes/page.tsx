"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function hexToBytes(hex: string) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) bytes[i / 2] = parseInt(hex.substr(i, 2), 16);
  return bytes;
}

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function aesEncrypt(text: string, keyHex: string, ivHex: string) {
  const key = await crypto.subtle.importKey("raw", hexToBytes(keyHex), { name: "AES-CBC" }, false, ["encrypt"]);
  const iv = hexToBytes(ivHex);
  const data = new TextEncoder().encode(text);
  const encrypted = await crypto.subtle.encrypt({ name: "AES-CBC", iv }, key, data);
  return bytesToHex(new Uint8Array(encrypted));
}

async function aesDecrypt(hexData: string, keyHex: string, ivHex: string) {
  const key = await crypto.subtle.importKey("raw", hexToBytes(keyHex), { name: "AES-CBC" }, false, ["decrypt"]);
  const iv = hexToBytes(ivHex);
  const decrypted = await crypto.subtle.decrypt({ name: "AES-CBC", iv }, key, hexToBytes(hexData));
  return new TextDecoder().decode(decrypted);
}

export default function AesTool() {
  const [mode, setMode] = useState<"encrypt" | "decrypt">("encrypt");
  const [input, setInput] = useState("");
  const [key, setKey] = useState("0123456789abcdef0123456789abcdef");
  const [iv, setIv] = useState("abcdef0123456789abcdef0123456789");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const process = async () => {
    try {
      if (mode === "encrypt") setOutput(await aesEncrypt(input, key, iv));
      else setOutput(await aesDecrypt(input, key, iv));
      setError("");
    } catch (e) { setError((e as Error).message); setOutput(""); }
  };

  const copy = () => navigator.clipboard.writeText(output);

  return (
    <ToolLayout title="🔐 AES 加密/解密" description="AES-CBC 模式加密解密，支持自定义 Key 和 IV">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button className={`btn ${mode === "encrypt" ? "btn-primary" : ""}`} onClick={() => setMode("encrypt")}>加密</button>
        <button className={`btn ${mode === "decrypt" ? "btn-primary" : ""}`} onClick={() => setMode("decrypt")}>解密</button>
      </div>
      <textarea className="input-field" rows={4} placeholder={mode === "encrypt" ? "输入明文..." : "输入密文(hex)..."} value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)" }}>Key (32位 hex)</label>
          <input className="input-field" value={key} onChange={(e) => setKey(e.target.value)} style={{ fontFamily: "monospace" }} />
        </div>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)" }}>IV (32位 hex)</label>
          <input className="input-field" value={iv} onChange={(e) => setIv(e.target.value)} style={{ fontFamily: "monospace" }} />
        </div>
      </div>
      <div style={{ marginTop: 12 }}><button className="btn btn-primary" onClick={process}>{mode === "encrypt" ? "加密" : "解密"}</button></div>
      {error && <div style={{ color: "#ef4444", marginTop: 12, fontSize: 14 }}>{error}</div>}
      {output && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>结果</span>
            <button className="copy-btn" onClick={copy}>复制</button>
          </div>
          <div className="result-box">{output}</div>
        </div>
      )}
    </ToolLayout>
  );
}
