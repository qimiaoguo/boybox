"use client";
import { useState, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function TextToSpeechTool() {
  const [text, setText] = useState("你好，欢迎使用文字转语音工具！");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceIdx, setVoiceIdx] = useState(0);
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    const load = () => {
      const v = speechSynthesis.getVoices();
      if (v.length) {
        setVoices(v);
        const zhIdx = v.findIndex((x) => x.lang.startsWith("zh"));
        if (zhIdx >= 0) setVoiceIdx(zhIdx);
      }
    };
    load();
    speechSynthesis.addEventListener("voiceschanged", load);
    return () => speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);

  const speak = () => {
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    if (voices[voiceIdx]) utter.voice = voices[voiceIdx];
    utter.rate = rate;
    utter.pitch = pitch;
    utter.onstart = () => setSpeaking(true);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    speechSynthesis.speak(utter);
  };

  const stop = () => {
    speechSynthesis.cancel();
    setSpeaking(false);
  };

  return (
    <ToolLayout title="🔊 文字转语音" description="使用浏览器语音合成 API 将文字朗读出来">
      <textarea className="input-field" rows={6} placeholder="输入要朗读的文字..." value={text} onChange={(e) => setText(e.target.value)} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12, marginTop: 16 }}>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>语音</label>
          <select className="input-field" value={voiceIdx} onChange={(e) => setVoiceIdx(Number(e.target.value))}>
            {voices.map((v, i) => <option key={i} value={i}>{v.name} ({v.lang})</option>)}
          </select>
        </div>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>语速: {rate.toFixed(1)}</label>
          <input type="range" min={0.5} max={2} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} style={{ width: "100%" }} />
        </div>
        <div>
          <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>音调: {pitch.toFixed(1)}</label>
          <input type="range" min={0.5} max={2} step={0.1} value={pitch} onChange={(e) => setPitch(Number(e.target.value))} style={{ width: "100%" }} />
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button className="btn btn-primary" onClick={speak} disabled={speaking || !text.trim()}>
          {speaking ? "朗读中..." : "开始朗读"}
        </button>
        {speaking && <button className="btn" onClick={stop}>停止</button>}
      </div>
    </ToolLayout>
  );
}
