"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function DateCalculator() {
  const [date1, setDate1] = useState(new Date().toISOString().split("T")[0]);
  const [date2, setDate2] = useState("");
  const [addDays, setAddDays] = useState(0);

  const diff = date1 && date2 ? Math.round((new Date(date2).getTime() - new Date(date1).getTime()) / 86400000) : null;
  const added = date1 && addDays ? new Date(new Date(date1).getTime() + addDays * 86400000).toISOString().split("T")[0] : null;

  return (
    <ToolLayout title="📅 日期计算" description="计算日期差、加减天数、倒计时等">
      <div style={{ display: "grid", gap: 24 }}>
        <div style={{ padding: 20, background: "var(--bg-secondary)", borderRadius: 12, border: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>计算日期差</h3>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <input type="date" className="input-field" style={{ width: "auto" }} value={date1} onChange={(e) => setDate1(e.target.value)} />
            <span>到</span>
            <input type="date" className="input-field" style={{ width: "auto" }} value={date2} onChange={(e) => setDate2(e.target.value)} />
          </div>
          {diff !== null && (
            <div style={{ marginTop: 16, fontSize: 24, fontWeight: 700, color: "var(--accent)" }}>
              相差 {Math.abs(diff)} 天
            </div>
          )}
        </div>

        <div style={{ padding: 20, background: "var(--bg-secondary)", borderRadius: 12, border: "1px solid var(--border)" }}>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>日期加减</h3>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <input type="date" className="input-field" style={{ width: "auto" }} value={date1} onChange={(e) => setDate1(e.target.value)} />
            <span>+</span>
            <input type="number" className="input-field" style={{ width: 80 }} value={addDays} onChange={(e) => setAddDays(Number(e.target.value))} />
            <span>天</span>
          </div>
          {added && (
            <div style={{ marginTop: 16, fontSize: 24, fontWeight: 700, color: "var(--accent)" }}>
              = {added}
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
