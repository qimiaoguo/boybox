"use client";
import { useState, useEffect } from "react";
import ToolLayout from "@/components/ToolLayout";

interface Note { id: string; title: string; content: string; dueDate: string; created: string; }

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("anytools-notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => { localStorage.setItem("anytools-notes", JSON.stringify(notes)); }, [notes]);

  const add = () => {
    if (!title) return;
    setNotes([{ id: Date.now().toString(), title, content, dueDate, created: new Date().toLocaleString("zh-CN") }, ...notes]);
    setTitle(""); setContent(""); setDueDate("");
    if (dueDate && "Notification" in window) {
      Notification.requestPermission().then((p) => {
        if (p === "granted") {
          const ms = new Date(dueDate).getTime() - Date.now();
          if (ms > 0) setTimeout(() => new Notification("备忘提醒", { body: title }), ms);
        }
      });
    }
  };

  const remove = (id: string) => setNotes(notes.filter((n) => n.id !== id));

  return (
    <ToolLayout title="📋 备忘提醒" description="创建备忘录，支持到期浏览器通知提醒">
      <div style={{ display: "grid", gap: 12, padding: 20, background: "var(--bg-secondary)", borderRadius: 12, border: "1px solid var(--border)" }}>
        <input className="input-field" placeholder="标题" value={title} onChange={(e) => setTitle(e.target.value)} />
        <textarea className="input-field" rows={3} placeholder="内容..." value={content} onChange={(e) => setContent(e.target.value)} />
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <input type="datetime-local" className="input-field" style={{ width: "auto" }} value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          <button className="btn btn-primary" onClick={add}>添加</button>
        </div>
      </div>
      <div style={{ marginTop: 20, display: "grid", gap: 10 }}>
        {notes.map((n) => (
          <div key={n.id} style={{ padding: 16, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, display: "flex", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontWeight: 600 }}>{n.title}</div>
              {n.content && <div style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 4 }}>{n.content}</div>}
              <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 6 }}>
                创建: {n.created} {n.dueDate && ` | 提醒: ${n.dueDate}`}
              </div>
            </div>
            <button className="copy-btn" onClick={() => remove(n.id)} style={{ color: "#ef4444" }}>删除</button>
          </div>
        ))}
        {notes.length === 0 && <div style={{ textAlign: "center", color: "var(--text-secondary)", padding: 40 }}>暂无备忘录</div>}
      </div>
    </ToolLayout>
  );
}
