"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function simpleMarkdown(md: string): string {
  let html = md
    .replace(/^### (.*$)/gm, "<h3>$1</h3>")
    .replace(/^## (.*$)/gm, "<h2>$1</h2>")
    .replace(/^# (.*$)/gm, "<h1>$1</h1>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`(.*?)`/g, '<code style="background:var(--bg-secondary);padding:2px 6px;border-radius:4px;font-size:13px">$1</code>')
    .replace(/^\- (.*$)/gm, "<li>$1</li>")
    .replace(/^\d+\. (.*$)/gm, "<li>$1</li>")
    .replace(/\n\n/g, "<br/><br/>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:var(--accent)">$1</a>')
    .replace(/^> (.*$)/gm, '<blockquote style="border-left:3px solid var(--accent);padding-left:12px;color:var(--text-secondary)">$1</blockquote>')
    .replace(/^---$/gm, "<hr/>");
  return html;
}

export default function MarkdownPreview() {
  const [md, setMd] = useState("# Hello\n\n**Bold** and *italic*\n\n- Item 1\n- Item 2\n\n> Blockquote\n\n`inline code`");

  return (
    <ToolLayout title="📝 Markdown 预览" description="实时 Markdown 编辑与预览">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, minHeight: 400 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>编辑</div>
          <textarea className="input-field" style={{ height: "calc(100% - 30px)" }} value={md} onChange={(e) => setMd(e.target.value)} />
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>预览</div>
          <div style={{ padding: 16, border: "1px solid var(--border)", borderRadius: 8, background: "var(--bg-secondary)", minHeight: "calc(100% - 30px)", lineHeight: 1.8 }} dangerouslySetInnerHTML={{ __html: simpleMarkdown(md) }} />
        </div>
      </div>
    </ToolLayout>
  );
}
