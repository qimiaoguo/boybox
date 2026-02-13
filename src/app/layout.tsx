import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "BoxBoy - 免费在线工具箱",
  description: "你的在线百宝箱，打开就能用。所有数据仅在浏览器本地处理，无需安装。",
  themeColor: "#2563eb",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body style={{ minHeight: "100vh" }}>
        <Header />
        {children}
        <footer style={{ borderTop: "1px solid var(--border)", padding: "32px 16px", marginTop: 80, textAlign: "center", color: "var(--text-secondary)", fontSize: 14 }}>
          © 2026 BoxBoy.
        </footer>
      </body>
    </html>
  );
}
