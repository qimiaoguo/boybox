"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const BUTTONS = [
  ["sin", "cos", "tan", "π"],
  ["ln", "log", "√", "^"],
  ["(", ")", "%", "÷"],
  ["7", "8", "9", "×"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["0", ".", "C", "="],
];

function safeEval(expr: string): string {
  try {
    const sanitized = expr
      .replace(/π/g, `(${Math.PI})`)
      .replace(/e(?![a-z])/g, `(${Math.E})`)
      .replace(/sin\(/g, "Math.sin(")
      .replace(/cos\(/g, "Math.cos(")
      .replace(/tan\(/g, "Math.tan(")
      .replace(/ln\(/g, "Math.log(")
      .replace(/log\(/g, "Math.log10(")
      .replace(/√\(/g, "Math.sqrt(")
      .replace(/\^/g, "**")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/%/g, "/100");

    if (/[^0-9+\-*/().%eE ,Math.sincotaglqrtp\s]/.test(sanitized.replace(/Math\.\w+/g, ""))) {
      return "表达式无效";
    }
    const fn = new Function(`"use strict"; return (${sanitized})`);
    const result = fn();
    if (typeof result !== "number" || !isFinite(result)) return "计算错误";
    return Number.isInteger(result) ? result.toString() : result.toPrecision(12).replace(/\.?0+$/, "");
  } catch {
    return "表达式错误";
  }
}

export default function CalculatorTool() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState<string[]>([]);

  const handleBtn = (btn: string) => {
    if (btn === "C") { setExpr(""); setResult(""); return; }
    if (btn === "=") {
      const r = safeEval(expr);
      setResult(r);
      if (!r.includes("错误") && !r.includes("无效")) {
        setHistory((h) => [`${expr} = ${r}`, ...h].slice(0, 10));
      }
      return;
    }
    if (["sin", "cos", "tan", "ln", "log", "√"].includes(btn)) {
      setExpr((e) => e + btn + "(");
      return;
    }
    setExpr((e) => e + btn);
  };

  return (
    <ToolLayout title="🔬 科学计算器" description="支持三角函数、对数、幂运算的科学计算器">
      <div style={{ maxWidth: 400, margin: "0 auto" }}>
        <input
          className="input-field"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleBtn("=")}
          placeholder="输入表达式..."
          style={{ fontSize: 20, textAlign: "right", marginBottom: 8 }}
        />
        {result && (
          <div style={{ textAlign: "right", fontSize: 28, fontWeight: 700, color: "var(--accent)", marginBottom: 16, fontFamily: "'SF Mono','Menlo','Consolas',monospace" }}>
            = {result}
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {BUTTONS.flat().map((btn, i) => (
            <button
              key={i}
              className={`btn ${btn === "=" ? "btn-primary" : ""}`}
              onClick={() => handleBtn(btn)}
              style={{ padding: "14px 0", fontSize: 18, fontWeight: 500 }}
            >
              {btn}
            </button>
          ))}
        </div>
        {history.length > 0 && (
          <div style={{ marginTop: 24 }}>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>历史记录</div>
            {history.map((h, i) => (
              <div key={i} style={{ fontSize: 13, color: "var(--text-secondary)", padding: "4px 0", borderBottom: "1px solid var(--border)" }}>{h}</div>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
}
