"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function describeCronField(value: string, type: string): string {
  if (value === "*") return `每${type}`;
  if (value.includes("/")) { const [, step] = value.split("/"); return `每隔 ${step} ${type}`; }
  if (value.includes(",")) return `第 ${value} ${type}`;
  if (value.includes("-")) { const [a, b] = value.split("-"); return `${a} 到 ${b} ${type}`; }
  return `第 ${value} ${type}`;
}

function parseCron(expr: string): string {
  const parts = expr.trim().split(/\s+/);
  if (parts.length < 5) return "Cron 表达式至少需要 5 个字段";
  const [min, hour, day, month, weekday] = parts;
  const fields = ["分钟", "小时", "日", "月", "星期"];
  const values = [min, hour, day, month, weekday];
  return values.map((v, i) => describeCronField(v, fields[i])).join("，");
}

export default function CronParser() {
  const [expr, setExpr] = useState("0 */2 * * *");

  const presets = [
    { label: "每分钟", value: "* * * * *" },
    { label: "每小时", value: "0 * * * *" },
    { label: "每天零点", value: "0 0 * * *" },
    { label: "每周一", value: "0 0 * * 1" },
    { label: "每月1号", value: "0 0 1 * *" },
    { label: "工作日9点", value: "0 9 * * 1-5" },
  ];

  return (
    <ToolLayout title="⏱️ Cron 表达式" description="Cron 表达式可视化编辑和解读">
      <input className="input-field" style={{ fontFamily: "monospace", fontSize: 18, textAlign: "center" }} value={expr} onChange={(e) => setExpr(e.target.value)} />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
        {presets.map((p) => (
          <button key={p.value} className="btn" onClick={() => setExpr(p.value)}>{p.label}</button>
        ))}
      </div>
      <div style={{ marginTop: 20 }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>解析结果</div>
        <div className="result-box">{parseCron(expr)}</div>
      </div>
      <div style={{ marginTop: 20 }}>
        <div style={{ fontWeight: 600, marginBottom: 8 }}>字段说明</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8, textAlign: "center" }}>
          {["分钟 (0-59)", "小时 (0-23)", "日 (1-31)", "月 (1-12)", "星期 (0-7)"].map((f) => (
            <div key={f} style={{ padding: 8, background: "var(--bg-secondary)", borderRadius: 8, fontSize: 12, border: "1px solid var(--border)" }}>{f}</div>
          ))}
        </div>
      </div>
    </ToolLayout>
  );
}
