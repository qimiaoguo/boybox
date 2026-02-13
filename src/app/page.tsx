"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { categories } from "@/lib/tools";

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("全部");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return categories
      .filter((cat) => activeCategory === "全部" || cat.name === activeCategory)
      .map((cat) => ({
        ...cat,
        tools: cat.tools.filter(
          (t) =>
            !q ||
            t.name.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.tools.length > 0);
  }, [search, activeCategory]);

  const totalCount = filtered.reduce((s, c) => s + c.tools.length, 0);

  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px", paddingTop: 80 }}>
      {/* Hero */}
      <section style={{ textAlign: "center", padding: "48px 0 32px" }}>
        <h1 style={{ fontSize: 44, fontWeight: 800, marginBottom: 16, letterSpacing: -1 }}>
          📦 <span style={{ color: "var(--accent)" }}>Box</span>Boy
        </h1>
        <p style={{ fontSize: 18, color: "var(--text-secondary)", maxWidth: 500, margin: "0 auto", lineHeight: 1.6 }}>
          你的在线百宝箱，打开就能用
        </p>
        <p style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 8 }}>
          🔒 所有数据仅在浏览器本地处理，无需安装
        </p>
      </section>

      {/* Search & Filter */}
      <section style={{ maxWidth: 640, margin: "0 auto 32px", padding: "0 16px" }}>
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 18, color: "var(--text-secondary)", pointerEvents: "none" }}>🔍</span>
          <input
            className="input-field"
            type="text"
            placeholder="搜索工具名称或描述..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 42, fontSize: 16, height: 48, borderRadius: 12 }}
          />
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16, justifyContent: "center" }}>
          {["全部", ...categories.map((c) => c.name)].map((name) => {
            const cat = categories.find((c) => c.name === name);
            const label = cat ? `${cat.icon} ${name}` : name;
            const isActive = activeCategory === name;
            return (
              <button
                key={name}
                onClick={() => setActiveCategory(name)}
                style={{
                  padding: "6px 16px",
                  borderRadius: 9999,
                  border: "1px solid",
                  borderColor: isActive ? "var(--accent)" : "var(--border)",
                  background: isActive ? "var(--accent)" : "var(--bg-card)",
                  color: isActive ? "#fff" : "var(--text-primary)",
                  fontSize: 14,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  fontWeight: isActive ? 600 : 400,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
        <p style={{ textAlign: "center", marginTop: 12, fontSize: 14, color: "var(--text-secondary)" }}>
          共 {totalCount} 个工具
        </p>
      </section>

      {/* Categories */}
      {filtered.map((cat) => (
        <section key={cat.name} style={{ marginBottom: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <span className="category-badge">
              {cat.icon} {cat.name}
            </span>
            <span style={{ color: "var(--text-secondary)", fontSize: 14 }}>({cat.tools.length})</span>
          </div>
          <div className="grid-tools">
            {cat.tools.map((tool) => (
              <Link key={tool.path} href={tool.path} className="tool-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <span style={{ fontSize: 20 }}>{tool.icon}</span>
                      <span style={{ fontSize: 16, fontWeight: 600 }}>{tool.name}</span>
                    </div>
                    <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{tool.description}</p>
                  </div>
                  <span style={{ color: "var(--text-secondary)", fontSize: 18 }}>→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "64px 0", color: "var(--text-secondary)" }}>
          <p style={{ fontSize: 48, marginBottom: 16 }}>🔍</p>
          <p style={{ fontSize: 16 }}>没有找到匹配的工具</p>
        </div>
      )}
    </main>
  );
}
