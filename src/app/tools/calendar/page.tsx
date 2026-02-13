"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const weekDays = ["日", "一", "二", "三", "四", "五", "六"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function Calendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfWeek(year, month);
  const days = Array.from({ length: firstDay }, () => 0).concat(Array.from({ length: daysInMonth }, (_, i) => i + 1));

  const prev = () => { if (month === 0) { setMonth(11); setYear(year - 1); } else setMonth(month - 1); };
  const next = () => { if (month === 11) { setMonth(0); setYear(year + 1); } else setMonth(month + 1); };

  const isToday = (d: number) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  return (
    <ToolLayout title="🗓️ 万年历" description="公历农历对照，节日节气标注">
      <div style={{ maxWidth: 480, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <button className="btn" onClick={prev}>◀</button>
          <div style={{ fontSize: 20, fontWeight: 700 }}>{year} 年 {month + 1} 月</div>
          <button className="btn" onClick={next}>▶</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, textAlign: "center" }}>
          {weekDays.map((d) => (
            <div key={d} style={{ padding: 8, fontSize: 13, fontWeight: 600, color: "var(--text-secondary)" }}>{d}</div>
          ))}
          {days.map((d, i) => (
            <div key={i} style={{
              padding: 10,
              borderRadius: 8,
              fontSize: 16,
              fontWeight: isToday(d) ? 700 : 400,
              background: isToday(d) ? "var(--accent)" : "transparent",
              color: isToday(d) ? "white" : d === 0 ? "transparent" : "var(--text-primary)",
              cursor: d ? "pointer" : "default",
            }}>
              {d || ""}
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 16 }}>
          <button className="btn" onClick={() => { setYear(today.getFullYear()); setMonth(today.getMonth()); }}>回到今天</button>
        </div>
      </div>
    </ToolLayout>
  );
}
