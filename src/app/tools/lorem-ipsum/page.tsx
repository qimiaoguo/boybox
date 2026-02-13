"use client";
import { useState } from "react";
import ToolLayout from "@/components/ToolLayout";

const loremEn = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
const loremZh = "天地玄黄，宇宙洪荒。日月盈昃，辰宿列张。寒来暑往，秋收冬藏。闰余成岁，律吕调阳。云腾致雨，露结为霜。金生丽水，玉出昆冈。剑号巨阙，珠称夜光。果珍李柰，菜重芥姜。海咸河淡，鳞潜羽翔。龙师火帝，鸟官人皇。始制文字，乃服衣裳。推位让国，有虞陶唐。吊民伐罪，周发殷汤。坐朝问道，垂拱平章。";

export default function LoremIpsum() {
  const [count, setCount] = useState(3);
  const [lang, setLang] = useState<"en" | "zh">("en");
  const [text, setText] = useState("");

  const generate = () => {
    const source = lang === "en" ? loremEn : loremZh;
    setText(Array.from({ length: count }, () => source).join("\n\n"));
  };
  const copy = () => navigator.clipboard.writeText(text);

  return (
    <ToolLayout title="📝 Lorem Ipsum" description="生成占位文本，支持中英文">
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <div style={{ display: "flex", gap: 8 }}>
          <button className={`btn ${lang === "en" ? "btn-primary" : ""}`} onClick={() => setLang("en")}>English</button>
          <button className={`btn ${lang === "zh" ? "btn-primary" : ""}`} onClick={() => setLang("zh")}>中文</button>
        </div>
        <label style={{ fontSize: 14 }}>段落数：</label>
        <input type="number" className="input-field" style={{ width: 80 }} min={1} max={20} value={count} onChange={(e) => setCount(Number(e.target.value))} />
        <button className="btn btn-primary" onClick={generate}>生成</button>
      </div>
      {text && (
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>结果</span>
            <button className="copy-btn" onClick={copy}>复制</button>
          </div>
          <div className="result-box" style={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{text}</div>
        </div>
      )}
    </ToolLayout>
  );
}
