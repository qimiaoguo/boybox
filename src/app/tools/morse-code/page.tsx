"use client";
import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";

const CHAR_TO_MORSE: Record<string, string> = {
  A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",
  K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",
  U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",
  "0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....",
  "6":"-....","7":"--...","8":"---..","9":"----.",
  ".":".-.-.-",",":"--..--","?":"..--..","/":"-..-.","-":"-....-","(":"-.--.",")":"-.--.-",
  " ":" / ",
};

const MORSE_TO_CHAR: Record<string, string> = {};
Object.entries(CHAR_TO_MORSE).forEach(([k, v]) => { if (k !== " ") MORSE_TO_CHAR[v] = k; });

function textToMorse(text: string): string {
  return text.toUpperCase().split("").map((c) => CHAR_TO_MORSE[c] || c).join(" ");
}

function morseToText(morse: string): string {
  return morse.split(" / ").map((word) => word.split(" ").map((code) => MORSE_TO_CHAR[code] || code).join("")).join(" ");
}

export default function MorseCodeTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const audioCtxRef = useRef<AudioContext | null>(null);

  const convert = () => {
    setOutput(mode === "encode" ? textToMorse(input) : morseToText(input));
  };

  const playMorse = () => {
    const morse = mode === "encode" ? output : textToMorse(morseToText(input));
    if (!morse) return;
    if (!audioCtxRef.current) audioCtxRef.current = new AudioContext();
    const ctx = audioCtxRef.current;
    let time = ctx.currentTime;
    const dot = 0.08;
    for (const c of morse) {
      if (c === ".") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 600;
        gain.gain.value = 0.3;
        osc.start(time);
        osc.stop(time + dot);
        time += dot + dot;
      } else if (c === "-") {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = 600;
        gain.gain.value = 0.3;
        osc.start(time);
        osc.stop(time + dot * 3);
        time += dot * 3 + dot;
      } else if (c === " ") {
        time += dot * 2;
      } else if (c === "/") {
        time += dot * 4;
      }
    }
  };

  return (
    <ToolLayout title="📡 摩尔斯电码" description="文本与摩尔斯电码互转，支持播放音频">
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button className={`btn ${mode === "encode" ? "btn-primary" : ""}`} onClick={() => setMode("encode")}>文本 → 摩尔斯</button>
        <button className={`btn ${mode === "decode" ? "btn-primary" : ""}`} onClick={() => setMode("decode")}>摩尔斯 → 文本</button>
      </div>
      <textarea className="input-field" rows={4} placeholder={mode === "encode" ? "输入英文文本..." : "输入摩尔斯电码（空格分隔，/ 分词）..."} value={input} onChange={(e) => setInput(e.target.value)} />
      <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button className="btn btn-primary" onClick={convert}>转换</button>
        {output && <button className="btn" onClick={playMorse}>播放音频</button>}
      </div>
      {output && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontWeight: 600 }}>结果</span>
            <button className="copy-btn" onClick={() => navigator.clipboard.writeText(output)}>复制</button>
          </div>
          <div className="result-box" style={{ fontSize: mode === "encode" ? 18 : 16, letterSpacing: mode === "encode" ? 2 : 0 }}>{output}</div>
        </div>
      )}
    </ToolLayout>
  );
}
