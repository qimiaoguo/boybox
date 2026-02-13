"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function jsonToTs(json: unknown, name = "Root", indent = 0): string {
  const pad = "  ".repeat(indent);
  if (Array.isArray(json)) {
    if (json.length === 0) return "unknown[]";
    const inner = jsonToTs(json[0], name + "Item", indent);
    return inner.includes("\n") ? `Array<{\n${inner}\n${pad}}>` : `${inner}[]`;
  }
  if (json !== null && typeof json === "object") {
    const lines = Object.entries(json).map(([key, val]) => {
      const type = jsonToTs(val, key.charAt(0).toUpperCase() + key.slice(1), indent + 1);
      return `${pad}  ${/^[a-zA-Z_$][\w$]*$/.test(key) ? key : `"${key}"`}: ${type};`;
    });
    if (indent === 0) return `interface ${name} {\n${lines.join("\n")}\n}`;
    return `{\n${lines.join("\n")}\n${pad}}`;
  }
  if (json === null) return "null";
  return typeof json;
}

export default function JsonToTsTool() {
  const [input, setInput] = useState('{\n  "name": "Alice",\n  "age": 30,\n  "active": true,\n  "tags": ["admin", "user"],\n  "address": {\n    "city": "Beijing",\n    "zip": "100000"\n  }\n}');
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [rootName, setRootName] = useState("Root");

  const convert = () => {
    try {
      setError("");
      const parsed = JSON.parse(input);
      setOutput(jsonToTs(parsed, rootName));
    } catch {
      setError("JSON 解析失败，请检查格式");
      setOutput("");
    }
  };

  return (
    <ToolLayout title="🏷️ JSON → TypeScript" description="将 JSON 数据自动转换为 TypeScript 类型定义">
      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
        <label style={{ fontSize: 14, color: "var(--text-secondary)" }}>接口名称：</label>
        <input className="input-field" value={rootName} onChange={(e) => setRootName(e.target.value)} style={{ width: 160 }} />
        <button className="btn btn-primary" onClick={convert}>转换</button>
      </div>
      <textarea className="input-field" rows={10} placeholder="粘贴 JSON 数据..." value={input} onChange={(e) => setInput(e.target.value)} />
      {error && <p style={{ color: "#ef4444", marginTop: 8, fontSize: 14 }}>{error}</p>}
      {output && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>TypeScript 类型</span>
            <button className="copy-btn" onClick={() => navigator.clipboard.writeText(output)}>复制</button>
          </div>
          <div className="result-box">{output}</div>
        </div>
      )}
    </ToolLayout>
  );
}
