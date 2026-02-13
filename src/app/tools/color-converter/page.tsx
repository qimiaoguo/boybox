"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function hexToRgb(hex: string) {
  const m = hex.replace("#", "").match(/.{2}/g);
  if (!m) return null;
  return { r: parseInt(m[0], 16), g: parseInt(m[1], 16), b: parseInt(m[2], 16) };
}

function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: Math.round(l * 100) };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
  else if (max === g) h = ((b - r) / d + 2) / 6;
  else h = ((r - g) / d + 4) / 6;
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export default function ColorConverter() {
  const [hex, setHex] = useState("#2563eb");
  const rgb = hexToRgb(hex);
  const hsl = rgb ? rgbToHsl(rgb.r, rgb.g, rgb.b) : null;
  const copy = (v: string) => navigator.clipboard.writeText(v);

  return (
    <ToolLayout title="🎨 颜色转换" description="HEX、RGB、HSL 颜色格式互转与预览">
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", flexWrap: "wrap" }}>
        <div style={{ width: 120, height: 120, borderRadius: 12, background: hex, border: "1px solid var(--border)" }} />
        <div style={{ flex: 1, minWidth: 250 }}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4, display: "block" }}>HEX</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input type="color" value={hex} onChange={(e) => setHex(e.target.value)} style={{ width: 40, height: 38, border: "none", cursor: "pointer" }} />
              <input className="input-field" value={hex} onChange={(e) => setHex(e.target.value)} />
              <button className="copy-btn" onClick={() => copy(hex)}>复制</button>
            </div>
          </div>
          {rgb && (
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4, display: "block" }}>RGB</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input className="input-field" readOnly value={`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`} />
                <button className="copy-btn" onClick={() => copy(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`)}>复制</button>
              </div>
            </div>
          )}
          {hsl && (
            <div>
              <label style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 4, display: "block" }}>HSL</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input className="input-field" readOnly value={`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`} />
                <button className="copy-btn" onClick={() => copy(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`)}>复制</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
