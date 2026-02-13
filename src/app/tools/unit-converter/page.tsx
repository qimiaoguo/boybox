"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

interface UnitGroup {
  name: string;
  units: { name: string; factor: number }[];
  convert?: (val: number, from: string, to: string) => number;
}

const GROUPS: UnitGroup[] = [
  {
    name: "长度",
    units: [
      { name: "米 (m)", factor: 1 },
      { name: "千米 (km)", factor: 1000 },
      { name: "厘米 (cm)", factor: 0.01 },
      { name: "毫米 (mm)", factor: 0.001 },
      { name: "英寸 (in)", factor: 0.0254 },
      { name: "英尺 (ft)", factor: 0.3048 },
      { name: "码 (yd)", factor: 0.9144 },
      { name: "英里 (mi)", factor: 1609.344 },
    ],
  },
  {
    name: "重量",
    units: [
      { name: "千克 (kg)", factor: 1 },
      { name: "克 (g)", factor: 0.001 },
      { name: "毫克 (mg)", factor: 0.000001 },
      { name: "吨 (t)", factor: 1000 },
      { name: "磅 (lb)", factor: 0.453592 },
      { name: "盎司 (oz)", factor: 0.0283495 },
      { name: "斤", factor: 0.5 },
    ],
  },
  {
    name: "温度",
    units: [
      { name: "摄氏度 (°C)", factor: 0 },
      { name: "华氏度 (°F)", factor: 0 },
      { name: "开尔文 (K)", factor: 0 },
    ],
    convert: (val, from, to) => {
      let celsius = val;
      if (from.includes("°F")) celsius = (val - 32) * 5 / 9;
      else if (from.includes("K")) celsius = val - 273.15;
      if (to.includes("°F")) return celsius * 9 / 5 + 32;
      if (to.includes("K")) return celsius + 273.15;
      return celsius;
    },
  },
  {
    name: "面积",
    units: [
      { name: "平方米 (m²)", factor: 1 },
      { name: "平方千米 (km²)", factor: 1e6 },
      { name: "公顷 (ha)", factor: 1e4 },
      { name: "亩", factor: 666.667 },
      { name: "平方英尺 (ft²)", factor: 0.092903 },
      { name: "英亩 (ac)", factor: 4046.86 },
    ],
  },
  {
    name: "数据存储",
    units: [
      { name: "字节 (B)", factor: 1 },
      { name: "KB", factor: 1024 },
      { name: "MB", factor: 1048576 },
      { name: "GB", factor: 1073741824 },
      { name: "TB", factor: 1099511627776 },
    ],
  },
];

export default function UnitConverterTool() {
  const [groupIdx, setGroupIdx] = useState(0);
  const [fromIdx, setFromIdx] = useState(0);
  const [toIdx, setToIdx] = useState(1);
  const [value, setValue] = useState("1");

  const group = GROUPS[groupIdx];
  const num = parseFloat(value);
  let result = "";
  if (!isNaN(num)) {
    if (group.convert) {
      result = group.convert(num, group.units[fromIdx].name, group.units[toIdx].name).toPrecision(10).replace(/\.?0+$/, "");
    } else {
      const base = num * group.units[fromIdx].factor;
      result = (base / group.units[toIdx].factor).toPrecision(10).replace(/\.?0+$/, "");
    }
  }

  return (
    <ToolLayout title="📏 单位换算" description="长度、重量、温度、面积等常用单位换算">
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {GROUPS.map((g, i) => (
          <button key={g.name} className={`btn ${groupIdx === i ? "btn-primary" : ""}`} onClick={() => { setGroupIdx(i); setFromIdx(0); setToIdx(1); }}>{g.name}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 12, alignItems: "end" }}>
        <div>
          <select className="input-field" value={fromIdx} onChange={(e) => setFromIdx(Number(e.target.value))} style={{ marginBottom: 8 }}>
            {group.units.map((u, i) => <option key={i} value={i}>{u.name}</option>)}
          </select>
          <input className="input-field" type="number" value={value} onChange={(e) => setValue(e.target.value)} placeholder="输入数值" />
        </div>
        <button className="btn" onClick={() => { setFromIdx(toIdx); setToIdx(fromIdx); }} style={{ fontSize: 20, padding: "8px 12px" }}>⇄</button>
        <div>
          <select className="input-field" value={toIdx} onChange={(e) => setToIdx(Number(e.target.value))} style={{ marginBottom: 8 }}>
            {group.units.map((u, i) => <option key={i} value={i}>{u.name}</option>)}
          </select>
          <div className="result-box" style={{ minHeight: 42, display: "flex", alignItems: "center" }}>{result || "—"}</div>
        </div>
      </div>
    </ToolLayout>
  );
}
