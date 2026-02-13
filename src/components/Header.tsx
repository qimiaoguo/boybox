"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Header() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setTheme("dark");
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        borderBottom: "1px solid var(--border)",
        background: "var(--bg)",
        backdropFilter: "blur(8px)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: "var(--text-primary)" }}>
          <span style={{ fontSize: 22 }}>📦</span>
          <span style={{ fontSize: 18, fontWeight: 700 }}>BoxBoy</span>
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={toggleTheme} className="btn" style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px" }}>
            {theme === "light" ? "🌙" : "☀️"}
            <span style={{ fontSize: 13 }}>{theme === "light" ? "暗色" : "亮色"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
