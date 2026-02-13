"use client";
import { useState, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";

const cities = [
  { name: "北京", tz: "Asia/Shanghai", flag: "🇨🇳" },
  { name: "东京", tz: "Asia/Tokyo", flag: "🇯🇵" },
  { name: "首尔", tz: "Asia/Seoul", flag: "🇰🇷" },
  { name: "新加坡", tz: "Asia/Singapore", flag: "🇸🇬" },
  { name: "迪拜", tz: "Asia/Dubai", flag: "🇦🇪" },
  { name: "莫斯科", tz: "Europe/Moscow", flag: "🇷🇺" },
  { name: "伦敦", tz: "Europe/London", flag: "🇬🇧" },
  { name: "巴黎", tz: "Europe/Paris", flag: "🇫🇷" },
  { name: "柏林", tz: "Europe/Berlin", flag: "🇩🇪" },
  { name: "纽约", tz: "America/New_York", flag: "🇺🇸" },
  { name: "洛杉矶", tz: "America/Los_Angeles", flag: "🇺🇸" },
  { name: "悉尼", tz: "Australia/Sydney", flag: "🇦🇺" },
];

export default function WorldClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);

  return (
    <ToolLayout title="🌍 世界时钟" description="全球主要城市实时时间对照">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {cities.map((c) => {
          const t = time.toLocaleString("zh-CN", { timeZone: c.tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
          const d = time.toLocaleString("zh-CN", { timeZone: c.tz, year: "numeric", month: "2-digit", day: "2-digit" });
          return (
            <div key={c.tz} style={{ padding: 16, background: "var(--bg-secondary)", border: "1px solid var(--border)", borderRadius: 10, textAlign: "center" }}>
              <div style={{ fontSize: 24, marginBottom: 4 }}>{c.flag}</div>
              <div style={{ fontWeight: 600, marginBottom: 4 }}>{c.name}</div>
              <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "monospace", color: "var(--accent)" }}>{t}</div>
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 4 }}>{d}</div>
            </div>
          );
        })}
      </div>
    </ToolLayout>
  );
}
