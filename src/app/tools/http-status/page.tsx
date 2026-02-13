"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const statuses = [
  { code: 100, text: "Continue", desc: "继续。客户端应继续其请求" },
  { code: 101, text: "Switching Protocols", desc: "切换协议" },
  { code: 200, text: "OK", desc: "请求成功" },
  { code: 201, text: "Created", desc: "已创建。成功请求并创建了新的资源" },
  { code: 204, text: "No Content", desc: "无内容。服务器成功处理但未返回内容" },
  { code: 206, text: "Partial Content", desc: "部分内容。服务器成功处理了部分请求" },
  { code: 301, text: "Moved Permanently", desc: "永久重定向" },
  { code: 302, text: "Found", desc: "临时重定向" },
  { code: 304, text: "Not Modified", desc: "未修改。资源未改变，可使用缓存" },
  { code: 307, text: "Temporary Redirect", desc: "临时重定向，保持请求方法不变" },
  { code: 308, text: "Permanent Redirect", desc: "永久重定向，保持请求方法不变" },
  { code: 400, text: "Bad Request", desc: "错误请求。语法错误导致服务器无法理解" },
  { code: 401, text: "Unauthorized", desc: "未授权。请求需要身份验证" },
  { code: 403, text: "Forbidden", desc: "禁止。服务器拒绝请求" },
  { code: 404, text: "Not Found", desc: "未找到。请求的资源不存在" },
  { code: 405, text: "Method Not Allowed", desc: "方法不允许" },
  { code: 408, text: "Request Timeout", desc: "请求超时" },
  { code: 409, text: "Conflict", desc: "冲突。请求与服务器当前状态冲突" },
  { code: 413, text: "Payload Too Large", desc: "请求体过大" },
  { code: 415, text: "Unsupported Media Type", desc: "不支持的媒体类型" },
  { code: 422, text: "Unprocessable Entity", desc: "无法处理的实体" },
  { code: 429, text: "Too Many Requests", desc: "请求过多。触发限流" },
  { code: 500, text: "Internal Server Error", desc: "服务器内部错误" },
  { code: 502, text: "Bad Gateway", desc: "错误网关" },
  { code: 503, text: "Service Unavailable", desc: "服务不可用" },
  { code: 504, text: "Gateway Timeout", desc: "网关超时" },
];

function codeColor(code: number) {
  if (code < 200) return "#6b7280";
  if (code < 300) return "#22c55e";
  if (code < 400) return "#3b82f6";
  if (code < 500) return "#f59e0b";
  return "#ef4444";
}

export default function HttpStatus() {
  const [search, setSearch] = useState("");
  const filtered = statuses.filter((s) => s.code.toString().includes(search) || s.text.toLowerCase().includes(search.toLowerCase()) || s.desc.includes(search));

  return (
    <ToolLayout title="📡 HTTP 状态码" description="HTTP 状态码速查表，含说明和使用场景">
      <input className="input-field" placeholder="搜索状态码或描述..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <div style={{ marginTop: 16, display: "grid", gap: 8 }}>
        {filtered.map((s) => (
          <div key={s.code} style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, border: "1px solid var(--border)", borderRadius: 8, background: "var(--bg-secondary)" }}>
            <span style={{ fontWeight: 700, fontSize: 18, color: codeColor(s.code), minWidth: 48 }}>{s.code}</span>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{s.text}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </ToolLayout>
  );
}
