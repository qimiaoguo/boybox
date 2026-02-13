"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const EMOJIS: [string, string][] = [
  ["😀","开心"],["😂","笑哭"],["🥹","感动"],["😊","微笑"],["😍","花痴"],["🥰","喜爱"],["😘","亲亲"],["😎","酷"],
  ["🤔","思考"],["😴","睡觉"],["🤮","呕吐"],["😡","愤怒"],["😭","大哭"],["🥺","恳求"],["😱","惊恐"],["🤯","爆炸"],
  ["👍","赞"],["👎","踩"],["👏","鼓掌"],["🙏","祈祷"],["💪","加油"],["🤝","握手"],["✌️","胜利"],["🖐️","手掌"],
  ["❤️","红心"],["🧡","橙心"],["💛","黄心"],["💚","绿心"],["💙","蓝心"],["💜","紫心"],["🖤","黑心"],["🤍","白心"],
  ["🔥","火"],["⭐","星星"],["✨","闪光"],["🎉","庆祝"],["🎊","彩球"],["🎈","气球"],["💎","钻石"],["🏆","奖杯"],
  ["🚀","火箭"],["✈️","飞机"],["🚗","汽车"],["🚲","自行车"],["🏠","房子"],["🏢","办公楼"],["⛰️","山"],["🌊","海浪"],
  ["🌞","太阳"],["🌙","月亮"],["⭐","星"],["🌈","彩虹"],["☁️","云"],["⚡","闪电"],["❄️","雪花"],["🌸","樱花"],
  ["🍎","苹果"],["🍕","披萨"],["🍔","汉堡"],["☕","咖啡"],["🍺","啤酒"],["🎂","蛋糕"],["🍦","冰淇淋"],["🍜","面条"],
  ["⚽","足球"],["🏀","篮球"],["🎮","游戏"],["🎸","吉他"],["🎬","电影"],["📚","书"],["💻","电脑"],["📱","手机"],
  ["🐱","猫"],["🐶","狗"],["🐼","熊猫"],["🦊","狐狸"],["🐸","青蛙"],["🦋","蝴蝶"],["🐝","蜜蜂"],["🐢","乌龟"],
  ["✅","对勾"],["❌","叉"],["⚠️","警告"],["❓","问号"],["💡","灯泡"],["🔔","铃铛"],["📌","图钉"],["🔗","链接"],
  ["🎯","靶心"],["🔑","钥匙"],["🔒","锁"],["📧","邮件"],["📎","回形针"],["✏️","铅笔"],["📝","备忘"],["🗑️","垃圾桶"],
];

export default function EmojiSearchTool() {
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");

  const filtered = search.trim()
    ? EMOJIS.filter(([emoji, name]) => name.includes(search) || emoji.includes(search))
    : EMOJIS;

  const copy = (emoji: string) => {
    navigator.clipboard.writeText(emoji);
    setCopied(emoji);
    setTimeout(() => setCopied(""), 1500);
  };

  return (
    <ToolLayout title="😀 Emoji 搜索" description="搜索和浏览 Emoji 表情，一键复制">
      <input className="input-field" placeholder="搜索 Emoji（输入中文关键词）..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ fontSize: 16, marginBottom: 16 }} />
      <p style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 12 }}>
        点击 Emoji 即可复制 · 共 {filtered.length} 个
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))", gap: 8 }}>
        {filtered.map(([emoji, name], i) => (
          <button
            key={i}
            onClick={() => copy(emoji)}
            style={{
              padding: "12px 4px",
              borderRadius: 8,
              border: "1px solid var(--border)",
              background: copied === emoji ? "var(--accent-light)" : "var(--bg-card)",
              cursor: "pointer",
              textAlign: "center",
              transition: "all 0.15s",
            }}
          >
            <div style={{ fontSize: 28 }}>{emoji}</div>
            <div style={{ fontSize: 11, color: "var(--text-secondary)", marginTop: 4 }}>{name}</div>
          </button>
        ))}
      </div>
      {filtered.length === 0 && <p style={{ textAlign: "center", color: "var(--text-secondary)", padding: 32 }}>没有找到匹配的 Emoji</p>}
    </ToolLayout>
  );
}
