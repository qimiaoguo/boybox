"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function WordCounter() {
  const [text, setText] = useState("");

  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, "").length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
  const lines = text ? text.split("\n").length : 0;
  const paragraphs = text.trim() ? text.trim().split(/\n\s*\n/).length : 0;

  return (
    <ToolLayout title="🔢 字数统计" description="统计字符数、单词数、行数，支持中英文">
      <textarea
        className="input-field"
        rows={10}
        placeholder="在此输入或粘贴文本..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12, marginTop: 20 }}>
        {[
          ["字符数", chars],
          ["字符数(不含空格)", charsNoSpace],
          ["单词数", words],
          ["中文字数", chineseChars],
          ["行数", lines],
          ["段落数", paragraphs],
        ].map(([label, value]) => (
          <div key={label as string} style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 8, padding: 16, textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: "var(--accent)" }}>{value}</div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>
    </ToolLayout>
  );
}
