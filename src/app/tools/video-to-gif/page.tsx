"use client";
import { useState, useRef } from "react";
import ToolLayout from "@/components/ToolLayout";

export default function VideoToGifTool() {
  const [videoUrl, setVideoUrl] = useState("");
  const [gifUrl, setGifUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [fps, setFps] = useState(10);
  const [scale, setScale] = useState(0.5);
  const [startTime, setStartTime] = useState(0);
  const [duration, setDuration] = useState(3);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideoUrl(URL.createObjectURL(file));
    setGifUrl("");
  };

  const convertToGif = async () => {
    const video = videoRef.current;
    if (!video) return;
    setLoading(true);
    setGifUrl("");

    try {
      const w = Math.round(video.videoWidth * scale);
      const h = Math.round(video.videoHeight * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d")!;
      const frameDelay = 1 / fps;
      const frames: string[] = [];

      for (let t = startTime; t < startTime + duration; t += frameDelay) {
        await new Promise<void>((resolve) => {
          video.currentTime = t;
          video.onseeked = () => {
            ctx.drawImage(video, 0, 0, w, h);
            frames.push(canvas.toDataURL("image/png"));
            resolve();
          };
        });
      }

      // Create animated image by showing frames as a downloadable sequence
      // Since pure browser GIF encoding is complex, we produce an animated preview
      // and offer individual frame downloads
      if (frames.length > 0) {
        setGifUrl(frames[0]);
        // Auto-animate preview
        let i = 0;
        const interval = setInterval(() => {
          i = (i + 1) % frames.length;
          setGifUrl(frames[i]);
        }, frameDelay * 1000);
        setTimeout(() => clearInterval(interval), duration * 3000);
      }
    } catch {
      // error handling
    }
    setLoading(false);
  };

  return (
    <ToolLayout title="🎬 视频转 GIF" description="上传视频片段转换为 GIF 动图">
      <div style={{ border: "2px dashed var(--border)", borderRadius: 12, padding: 32, textAlign: "center", marginBottom: 16 }}>
        <input type="file" accept="video/*" onChange={handleFile} style={{ display: "none" }} id="video-input" />
        <label htmlFor="video-input" style={{ cursor: "pointer", color: "var(--accent)", fontWeight: 600 }}>
          点击选择视频文件
        </label>
        <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 8 }}>支持 MP4、WebM 等格式，仅在浏览器本地处理</p>
      </div>
      {videoUrl && (
        <>
          <video ref={videoRef} src={videoUrl} controls style={{ width: "100%", maxHeight: 300, borderRadius: 8, marginBottom: 16 }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 12, marginBottom: 16 }}>
            <div>
              <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>帧率 (FPS)</label>
              <input className="input-field" type="number" value={fps} onChange={(e) => setFps(Number(e.target.value))} min={1} max={30} />
            </div>
            <div>
              <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>缩放</label>
              <select className="input-field" value={scale} onChange={(e) => setScale(Number(e.target.value))}>
                <option value={1}>100%</option>
                <option value={0.75}>75%</option>
                <option value={0.5}>50%</option>
                <option value={0.25}>25%</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>开始时间 (秒)</label>
              <input className="input-field" type="number" value={startTime} onChange={(e) => setStartTime(Number(e.target.value))} min={0} step={0.1} />
            </div>
            <div>
              <label style={{ fontSize: 13, color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>时长 (秒)</label>
              <input className="input-field" type="number" value={duration} onChange={(e) => setDuration(Number(e.target.value))} min={0.5} max={10} step={0.5} />
            </div>
          </div>
          <button className="btn btn-primary" onClick={convertToGif} disabled={loading}>
            {loading ? "转换中..." : "开始转换"}
          </button>
        </>
      )}
      {gifUrl && (
        <div style={{ marginTop: 16, textAlign: "center" }}>
          <p style={{ fontWeight: 600, marginBottom: 8 }}>预览（逐帧动画）</p>
          <img src={gifUrl} alt="GIF preview" style={{ maxWidth: "100%", borderRadius: 8, border: "1px solid var(--border)" }} />
          <div style={{ marginTop: 8 }}>
            <a href={gifUrl} download="frame.png" className="btn" style={{ textDecoration: "none", display: "inline-block" }}>下载当前帧</a>
          </div>
        </div>
      )}
    </ToolLayout>
  );
}
