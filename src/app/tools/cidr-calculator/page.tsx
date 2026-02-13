"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

function parseCIDR(cidr: string) {
  const match = cidr.trim().match(/^(\d+\.\d+\.\d+\.\d+)\/(\d+)$/);
  if (!match) return null;
  const parts = match[1].split(".").map(Number);
  if (parts.some((p) => p < 0 || p > 255)) return null;
  const prefix = parseInt(match[2]);
  if (prefix < 0 || prefix > 32) return null;

  const ip = ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
  const mask = prefix === 0 ? 0 : (~0 << (32 - prefix)) >>> 0;
  const network = (ip & mask) >>> 0;
  const broadcast = (network | ~mask) >>> 0;
  const firstHost = prefix >= 31 ? network : (network + 1) >>> 0;
  const lastHost = prefix >= 31 ? broadcast : (broadcast - 1) >>> 0;
  const totalHosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.pow(2, 32 - prefix) - 2;

  const toIP = (n: number) => `${(n >>> 24) & 255}.${(n >>> 16) & 255}.${(n >>> 8) & 255}.${n & 255}`;

  return {
    ip: toIP(ip),
    netmask: toIP(mask),
    network: toIP(network),
    broadcast: toIP(broadcast),
    firstHost: toIP(firstHost),
    lastHost: toIP(lastHost),
    totalHosts,
    prefix,
  };
}

export default function CIDRCalculatorTool() {
  const [input, setInput] = useState("192.168.1.0/24");
  const [result, setResult] = useState<ReturnType<typeof parseCIDR>>(null);
  const [error, setError] = useState("");

  const calculate = () => {
    const r = parseCIDR(input);
    if (!r) { setError("无效的 CIDR 格式，例如 192.168.1.0/24"); setResult(null); }
    else { setError(""); setResult(r); }
  };

  return (
    <ToolLayout title="🌐 CIDR/子网计算" description="CIDR 地址解析、子网掩码与 IP 范围计算">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <input className="input-field" placeholder="输入 CIDR，如 192.168.1.0/24" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && calculate()} />
        <button className="btn btn-primary" onClick={calculate}>计算</button>
      </div>
      {error && <p style={{ color: "#ef4444", fontSize: 14 }}>{error}</p>}
      {result && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
            {[
              ["IP 地址", result.ip],
              ["子网掩码", result.netmask],
              ["前缀长度", `/${result.prefix}`],
              ["网络地址", result.network],
              ["广播地址", result.broadcast],
              ["可用 IP 起始", result.firstHost],
              ["可用 IP 结束", result.lastHost],
              ["可用主机数", result.totalHosts.toLocaleString()],
            ].map(([label, value]) => (
              <div key={label as string} style={{ padding: 12, background: "var(--bg-secondary)", borderRadius: 8, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 12, color: "var(--text-secondary)", marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 16, fontWeight: 600, fontFamily: "'SF Mono','Menlo','Consolas',monospace" }}>{value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
