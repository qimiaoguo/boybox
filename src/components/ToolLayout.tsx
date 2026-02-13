"use client";
import Link from "next/link";

export default function ToolLayout({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <div className="tool-page" style={{ paddingTop: 80 }}>
      <div className="tool-header">
        <Link href="/" style={{ color: "var(--accent)", textDecoration: "none", fontSize: 14, display: "inline-flex", alignItems: "center", gap: 4, marginBottom: 16 }}>
          ← 返回首页
        </Link>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}
