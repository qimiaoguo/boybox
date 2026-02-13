"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function jsonToYaml(obj: unknown, indent = 0): string {
  const pad = "  ".repeat(indent);
  if (obj === null) return "null";
  if (obj === undefined) return "~";
  if (typeof obj === "boolean") return obj.toString();
  if (typeof obj === "number") return obj.toString();
  if (typeof obj === "string") {
    if (/[\n:#{}\[\],&*?|>!'"%@`]/.test(obj) || obj.trim() !== obj || obj === "") return JSON.stringify(obj);
    return obj;
  }
  if (Array.isArray(obj)) {
    if (obj.length === 0) return "[]";
    return obj.map((item) => {
      const v = jsonToYaml(item, indent + 1);
      if (typeof item === "object" && item !== null && !Array.isArray(item)) return `${pad}- ${v.trimStart()}`;
      return `${pad}- ${v}`;
    }).join("\n");
  }
  if (typeof obj === "object") {
    const entries = Object.entries(obj as Record<string, unknown>);
    if (entries.length === 0) return "{}";
    return entries.map(([key, val]) => {
      const k = /[:#{}[\],&*?|>!'"%@`\s]/.test(key) ? JSON.stringify(key) : key;
      if (typeof val === "object" && val !== null) {
        return `${pad}${k}:\n${jsonToYaml(val, indent + 1)}`;
      }
      return `${pad}${k}: ${jsonToYaml(val, indent + 1)}`;
    }).join("\n");
  }
  return String(obj);
}

function yamlToJson(yaml: string): unknown {
  const lines = yaml.split("\n");
  let pos = 0;

  function getIndent(line: string) { return line.search(/\S/); }

  function parseValue(val: string): unknown {
    const v = val.trim();
    if (v === "" || v === "~" || v === "null") return null;
    if (v === "true") return true;
    if (v === "false") return false;
    if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) return v.slice(1, -1);
    return v;
  }

  function parseBlock(baseIndent: number): unknown {
    if (pos >= lines.length) return null;
    const first = lines[pos];
    if (first.trimStart().startsWith("- ")) return parseArray(baseIndent);
    return parseObject(baseIndent);
  }

  function parseArray(baseIndent: number): unknown[] {
    const result: unknown[] = [];
    while (pos < lines.length) {
      const line = lines[pos];
      if (!line.trim() || line.trim().startsWith("#")) { pos++; continue; }
      const ind = getIndent(line);
      if (ind < baseIndent) break;
      if (ind > baseIndent) break;
      const content = line.trim();
      if (!content.startsWith("- ")) break;
      const val = content.slice(2);
      if (val.includes(": ")) {
        pos++;
        const inner: Record<string, unknown> = {};
        const parts = val.split(": ");
        inner[parts[0]] = parseValue(parts.slice(1).join(": "));
        while (pos < lines.length && getIndent(lines[pos]) > baseIndent && !lines[pos].trimStart().startsWith("- ")) {
          const l = lines[pos].trim();
          if (!l || l.startsWith("#")) { pos++; continue; }
          const kv = l.split(": ");
          inner[kv[0]] = parseValue(kv.slice(1).join(": "));
          pos++;
        }
        result.push(inner);
      } else if (!val.trim()) {
        pos++;
        if (pos < lines.length && getIndent(lines[pos]) > baseIndent) {
          result.push(parseBlock(getIndent(lines[pos])));
        } else { result.push(null); }
      } else {
        result.push(parseValue(val));
        pos++;
      }
    }
    return result;
  }

  function parseObject(baseIndent: number): Record<string, unknown> {
    const result: Record<string, unknown> = {};
    while (pos < lines.length) {
      const line = lines[pos];
      if (!line.trim() || line.trim().startsWith("#")) { pos++; continue; }
      const ind = getIndent(line);
      if (ind < baseIndent) break;
      if (ind > baseIndent) break;
      const content = line.trim();
      const colonIdx = content.indexOf(": ");
      if (colonIdx === -1 && content.endsWith(":")) {
        const key = content.slice(0, -1);
        pos++;
        if (pos < lines.length && getIndent(lines[pos]) > baseIndent) {
          result[key] = parseBlock(getIndent(lines[pos]));
        } else { result[key] = null; }
      } else if (colonIdx !== -1) {
        const key = content.slice(0, colonIdx);
        const val = content.slice(colonIdx + 2);
        result[key] = parseValue(val);
        pos++;
      } else { pos++; }
    }
    return result;
  }

  while (pos < lines.length && !lines[pos].trim()) pos++;
  if (pos >= lines.length) return null;
  return parseBlock(getIndent(lines[pos]));
}

export default function JsonYamlTool() {
  const [input, setInput] = useState('{\n  "name": "example",\n  "version": "1.0",\n  "dependencies": {\n    "react": "^19.0"\n  },\n  "scripts": ["build", "test"]\n}');
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"j2y" | "y2j">("j2y");
  const [error, setError] = useState("");

  const convert = () => {
    try {
      setError("");
      if (mode === "j2y") {
        setOutput(jsonToYaml(JSON.parse(input)));
      } else {
        setOutput(JSON.stringify(yamlToJson(input), null, 2));
      }
    } catch {
      setError("解析失败，请检查输入格式");
      setOutput("");
    }
  };

  return (
    <ToolLayout title="🔀 JSON ↔ YAML" description="JSON 与 YAML 格式互相转换">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button className={`btn ${mode === "j2y" ? "btn-primary" : ""}`} onClick={() => setMode("j2y")}>JSON → YAML</button>
        <button className={`btn ${mode === "y2j" ? "btn-primary" : ""}`} onClick={() => setMode("y2j")}>YAML → JSON</button>
      </div>
      <textarea className="input-field" rows={10} placeholder={mode === "j2y" ? "粘贴 JSON..." : "粘贴 YAML..."} value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ marginTop: 12 }}><button className="btn btn-primary" onClick={convert}>转换</button></div>
      {error && <p style={{ color: "#ef4444", marginTop: 8, fontSize: 14 }}>{error}</p>}
      {output && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>{mode === "j2y" ? "YAML" : "JSON"}</span>
            <button className="copy-btn" onClick={() => navigator.clipboard.writeText(output)}>复制</button>
          </div>
          <div className="result-box">{output}</div>
        </div>
      )}
    </ToolLayout>
  );
}
