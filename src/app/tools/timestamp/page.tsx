"use client";
import { useState, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function Timestamp() {
  const [now, setNow] = useState(Math.floor(Date.now() / 1000));
  const [ts, setTs] = useState(now.toString());
  const [datetime, setDatetime] = useState("");

  useEffect(() => {
    const t = setInterval(() => setNow(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(t);
  }, []);

  const tsToDate = () => {
    const n = Number(ts);
    const d = ts.length > 10 ? new Date(n) : new Date(n * 1000);
    setDatetime(d.toLocaleString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
  };

  const dateToTs = () => {
    if (!datetime) return;
    const d = new Date(datetime);
    setTs(Math.floor(d.getTime() / 1000).toString());
  };

  const copy = (v: string) => navigator.clipboard.writeText(v);

  return (
    <ToolLayout title="⏰ 时间戳转换" description="Unix 时间戳与日期时间互转">
      <div style={{ textAlign: "center", padding: 20, background: "var(--bg-secondary)", borderRadius: 12, border: "1px solid var(--border)", marginBottom: 24 }}>
        <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>当前时间戳</div>
        <div style={{ fontSize: 36, fontWeight: 700, fontFamily: "monospace", color: "var(--accent)", cursor: "pointer" }} onClick={() => { copy(now.toString()); setTs(now.toString()); }}>{now}</div>
        <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>点击复制并填入</div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 12, alignItems: "end" }}>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>时间戳</label>
          <input className="input-field" value={ts} onChange={(e) => setTs(e.target.value)} style={{ fontFamily: "monospace" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <button className="btn btn-primary" onClick={tsToDate}>→</button>
          <button className="btn" onClick={dateToTs}>←</button>
        </div>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>日期时间</label>
          <input className="input-field" value={datetime} onChange={(e) => setDatetime(e.target.value)} placeholder="2024-01-01 12:00:00" />
        </div>
      </div>
    </ToolLayout>
  );
}
