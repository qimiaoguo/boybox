"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const KEYWORDS = [
  "SELECT","FROM","WHERE","AND","OR","INSERT","INTO","VALUES","UPDATE","SET",
  "DELETE","CREATE","TABLE","ALTER","DROP","JOIN","INNER","LEFT","RIGHT","OUTER",
  "ON","GROUP","BY","ORDER","ASC","DESC","HAVING","LIMIT","OFFSET","UNION",
  "ALL","DISTINCT","AS","IN","NOT","NULL","IS","LIKE","BETWEEN","EXISTS","CASE",
  "WHEN","THEN","ELSE","END","COUNT","SUM","AVG","MIN","MAX","INDEX","PRIMARY","KEY",
  "FOREIGN","REFERENCES","CONSTRAINT","DEFAULT","AUTO_INCREMENT","IF","CASCADE",
];

const NEWLINE_BEFORE = new Set(["SELECT","FROM","WHERE","AND","OR","JOIN","INNER","LEFT","RIGHT","OUTER","GROUP","ORDER","HAVING","LIMIT","UNION","INSERT","UPDATE","DELETE","SET","VALUES","ON","CREATE","ALTER","DROP"]);

function formatSQL(sql: string): string {
  const tokens = sql.replace(/\s+/g, " ").trim().split(/(\s+|,|;|\(|\))/g).filter(Boolean);
  let result = "";
  let indent = 0;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i].trim();
    if (!t) continue;
    const upper = t.toUpperCase();
    if (t === "(") { result += " ("; indent++; continue; }
    if (t === ")") { indent = Math.max(0, indent - 1); result += ")"; continue; }
    if (t === ",") { result += ",\n" + "  ".repeat(indent + 1); continue; }
    if (t === ";") { result += ";\n\n"; indent = 0; continue; }
    if (NEWLINE_BEFORE.has(upper)) {
      if (upper === "AND" || upper === "OR") {
        result += "\n" + "  ".repeat(indent + 1) + upper;
      } else {
        result += (result ? "\n" : "") + "  ".repeat(indent) + upper;
      }
    } else {
      result += (result && !result.endsWith("\n") && !result.endsWith("(") ? " " : "") + (KEYWORDS.includes(upper) ? upper : t);
    }
  }
  return result.trim();
}

function minifySQL(sql: string): string {
  return sql.replace(/\s+/g, " ").replace(/\s*,\s*/g, ",").replace(/\s*;\s*/g, ";").trim();
}

export default function SQLFormatterTool() {
  const [input, setInput] = useState("select id, name, email from users where active = 1 and age > 18 order by name asc limit 10;");
  const [output, setOutput] = useState("");

  return (
    <ToolLayout title="🗃️ SQL 格式化" description="SQL 语句美化、压缩，支持关键字高亮">
      <textarea className="input-field" rows={8} placeholder="粘贴 SQL 语句..." value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button className="btn btn-primary" onClick={() => setOutput(formatSQL(input))}>美化</button>
        <button className="btn" onClick={() => setOutput(minifySQL(input))}>压缩</button>
      </div>
      {output && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>结果</span>
            <button className="copy-btn" onClick={() => navigator.clipboard.writeText(output)}>复制</button>
          </div>
          <div className="result-box">{output}</div>
        </div>
      )}
    </ToolLayout>
  );
}
