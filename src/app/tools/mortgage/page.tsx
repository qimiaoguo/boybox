"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function calcEqualPayment(principal: number, annualRate: number, months: number) {
  const r = annualRate / 100 / 12;
  if (r === 0) {
    const monthly = principal / months;
    return { monthly, totalPayment: principal, totalInterest: 0, schedule: Array.from({ length: months }, (_, i) => ({ month: i + 1, payment: monthly, principalPart: monthly, interest: 0, remaining: principal - monthly * (i + 1) })) };
  }
  const monthly = principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
  let remaining = principal;
  const schedule = [];
  for (let i = 1; i <= months; i++) {
    const interest = remaining * r;
    const principalPart = monthly - interest;
    remaining -= principalPart;
    schedule.push({ month: i, payment: monthly, principalPart, interest, remaining: Math.max(0, remaining) });
  }
  return { monthly, totalPayment: monthly * months, totalInterest: monthly * months - principal, schedule };
}

function calcEqualPrincipal(principal: number, annualRate: number, months: number) {
  const r = annualRate / 100 / 12;
  const monthlyPrincipal = principal / months;
  let remaining = principal;
  const schedule = [];
  let totalPayment = 0;
  for (let i = 1; i <= months; i++) {
    const interest = remaining * r;
    const payment = monthlyPrincipal + interest;
    remaining -= monthlyPrincipal;
    totalPayment += payment;
    schedule.push({ month: i, payment, principalPart: monthlyPrincipal, interest, remaining: Math.max(0, remaining) });
  }
  return { monthly: schedule[0]?.payment || 0, totalPayment, totalInterest: totalPayment - principal, schedule };
}

function fmt(n: number) { return n.toFixed(2); }

export default function MortgageTool() {
  const [principal, setPrincipal] = useState("1000000");
  const [rate, setRate] = useState("3.85");
  const [years, setYears] = useState("30");
  const [mode, setMode] = useState<"equal" | "principal">("equal");
  const [showSchedule, setShowSchedule] = useState(false);

  const p = parseFloat(principal) || 0;
  const r = parseFloat(rate) || 0;
  const m = (parseInt(years) || 0) * 12;

  const result = m > 0 && p > 0
    ? mode === "equal" ? calcEqualPayment(p, r, m) : calcEqualPrincipal(p, r, m)
    : null;

  return (
    <ToolLayout title="🏠 房贷计算器" description="等额本息/等额本金还款方式计算月供">
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button className={`btn ${mode === "equal" ? "btn-primary" : ""}`} onClick={() => setMode("equal")}>等额本息</button>
        <button className={`btn ${mode === "principal" ? "btn-primary" : ""}`} onClick={() => setMode("principal")}>等额本金</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, marginBottom: 16 }}>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>贷款总额 (元)</label>
          <input className="input-field" type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} />
        </div>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>年利率 (%)</label>
          <input className="input-field" type="number" value={rate} onChange={(e) => setRate(e.target.value)} step={0.01} />
        </div>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>贷款年限 (年)</label>
          <input className="input-field" type="number" value={years} onChange={(e) => setYears(e.target.value)} min={1} max={50} />
        </div>
      </div>
      {result && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, marginBottom: 16 }}>
            <div style={{ padding: 16, background: "var(--accent-light)", borderRadius: 12, border: "1px solid var(--accent)" }}>
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{mode === "equal" ? "每月还款" : "首月还款"}</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: "var(--accent)" }}>¥{fmt(result.monthly)}</div>
            </div>
            <div style={{ padding: 16, background: "var(--bg-secondary)", borderRadius: 12, border: "1px solid var(--border)" }}>
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>还款总额</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>¥{fmt(result.totalPayment)}</div>
            </div>
            <div style={{ padding: 16, background: "var(--bg-secondary)", borderRadius: 12, border: "1px solid var(--border)" }}>
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>利息总额</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: "#ef4444" }}>¥{fmt(result.totalInterest)}</div>
            </div>
          </div>
          <button className="btn" onClick={() => setShowSchedule(!showSchedule)}>
            {showSchedule ? "隐藏" : "查看"}还款明细
          </button>
          {showSchedule && (
            <div style={{ marginTop: 16, maxHeight: 400, overflow: "auto", border: "1px solid var(--border)", borderRadius: 8 }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ background: "var(--bg-secondary)", position: "sticky", top: 0 }}>
                    {["期数", "月供", "本金", "利息", "剩余"].map((h) => (
                      <th key={h} style={{ padding: "8px 12px", textAlign: "right", borderBottom: "1px solid var(--border)" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.schedule.map((row) => (
                    <tr key={row.month}>
                      <td style={{ padding: "6px 12px", textAlign: "right", borderBottom: "1px solid var(--border)" }}>{row.month}</td>
                      <td style={{ padding: "6px 12px", textAlign: "right", borderBottom: "1px solid var(--border)" }}>{fmt(row.payment)}</td>
                      <td style={{ padding: "6px 12px", textAlign: "right", borderBottom: "1px solid var(--border)" }}>{fmt(row.principalPart)}</td>
                      <td style={{ padding: "6px 12px", textAlign: "right", borderBottom: "1px solid var(--border)" }}>{fmt(row.interest)}</td>
                      <td style={{ padding: "6px 12px", textAlign: "right", borderBottom: "1px solid var(--border)" }}>{fmt(row.remaining)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </ToolLayout>
  );
}
