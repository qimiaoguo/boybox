"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [password, setPassword] = useState("");

  const generate = () => {
    let chars = "";
    if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (symbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    if (!chars) return;
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    setPassword(Array.from(arr, (v) => chars[v % chars.length]).join(""));
  };

  const copy = () => navigator.clipboard.writeText(password);
  const strength = length >= 20 && symbols ? "强" : length >= 12 ? "中" : "弱";
  const strengthColor = strength === "强" ? "#22c55e" : strength === "中" ? "#f59e0b" : "#ef4444";

  return (
    <ToolLayout title="🔑 密码生成器" description="自定义长度和字符类型的安全密码生成">
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center", marginBottom: 16 }}>
        <label style={{ fontSize: 14 }}>长度: {length}</label>
        <input type="range" min={4} max={64} value={length} onChange={(e) => setLength(Number(e.target.value))} style={{ flex: 1, minWidth: 150 }} />
      </div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
        {[
          { label: "大写字母", checked: upper, set: setUpper },
          { label: "小写字母", checked: lower, set: setLower },
          { label: "数字", checked: numbers, set: setNumbers },
          { label: "符号", checked: symbols, set: setSymbols },
        ].map((o) => (
          <label key={o.label} style={{ fontSize: 14, display: "flex", alignItems: "center", gap: 4 }}>
            <input type="checkbox" checked={o.checked} onChange={(e) => o.set(e.target.checked)} /> {o.label}
          </label>
        ))}
      </div>
      <button className="btn btn-primary" onClick={generate}>生成密码</button>
      {password && (
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontWeight: 600 }}>生成结果</span>
              <span style={{ fontSize: 12, padding: "2px 8px", borderRadius: 4, background: strengthColor + "20", color: strengthColor }}>强度: {strength}</span>
            </div>
            <button className="copy-btn" onClick={copy}>复制</button>
          </div>
          <div className="result-box" style={{ fontSize: 18, letterSpacing: 1 }}>{password}</div>
        </div>
      )}
    </ToolLayout>
  );
}
