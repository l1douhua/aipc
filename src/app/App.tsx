import { useState } from "react";
import { FloatingWidget } from "./components/FloatingWidget";
import { DashboardPanel } from "./components/DashboardPanel";
import { SettingsPanel } from "./components/SettingsPanel";
import { AIAnalysisPanel } from "./components/AIAnalysisPanel";
import { ScreenshotOverlay } from "./components/ScreenshotOverlay";

export type AppMode = "default" | "screenshot" | "ai-chat";
export type AISource = "ask" | "screenshot";

const WALLPAPER =
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1440&h=900&fit=crop&auto=format";

export default function App() {
  const [mode, setMode] = useState<AppMode>("default");
  const [aiSource, setAISource] = useState<AISource>("ask");

  const handleScreenshot = () => setMode("screenshot");

  const handleAskAI = () => {
    setAISource("ask");
    setMode("ai-chat");
  };

  const handleScreenshotConfirm = () => {
    setAISource("screenshot");
    setMode("ai-chat");
  };

  const handleClose = () => setMode("default");

  return (
    <div className="w-[1440px] h-[900px] relative overflow-hidden mx-auto">
      {/* Wallpaper */}
      <img
        src={WALLPAPER}
        alt="desktop wallpaper"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Layered vignette overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#07071a]/80 via-[#07071a]/55 to-[#0d0530]/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

      {/* Screenshot overlay — renders above all panels */}
      {mode === "screenshot" && (
        <ScreenshotOverlay
          onConfirm={handleScreenshotConfirm}
          onCancel={handleClose}
        />
      )}

      {/* macOS-style menu bar */}
      <div className="absolute top-0 left-0 right-0 h-[28px] bg-black/35 backdrop-blur-md flex items-center px-4 gap-5 z-10 border-b border-white/[0.05]">
        <div className="flex items-center gap-1.5">
          <div className="w-[11px] h-[11px] rounded-full bg-[#ff5f57] border border-[#e0443e]/60" />
          <div className="w-[11px] h-[11px] rounded-full bg-[#febc2e] border border-[#d6a022]/60" />
          <div className="w-[11px] h-[11px] rounded-full bg-[#28c840] border border-[#1daa2f]/60" />
        </div>
        <span className="text-[12px] font-semibold text-white/85 tracking-tight">AI 屏幕助手</span>
        <div className="flex items-center gap-5 ml-1">
          {["文件", "编辑", "查看", "工具", "帮助"].map((item) => (
            <span
              key={item}
              className="text-[12px] text-white/55 hover:text-white/85 cursor-default transition-colors select-none"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-4 text-[11px] text-white/45 select-none">
          <span>Wi-Fi</span>
          <span>🔋 87%</span>
          <span>周四 10:42</span>
        </div>
      </div>

      {/* Main panels */}
      <div className="relative flex items-start gap-5 pt-[40px] px-8 pb-8 h-full">
        {/* Left: Floating Widget */}
        <div className="flex-shrink-0 w-[268px] self-start mt-3">
          <FloatingWidget
            onScreenshot={handleScreenshot}
            onAskAI={handleAskAI}
          />
        </div>

        {/* Center: Dashboard or AI result */}
        <div className="flex-1 flex flex-col gap-4 h-[calc(100%-8px)] mt-3 overflow-hidden">
          {mode === "ai-chat" ? (
            <AIAnalysisPanel source={aiSource} onClose={handleClose} />
          ) : (
            <DashboardPanel />
          )}
        </div>

        {/* Right: Settings panel */}
        <div className="flex-shrink-0 w-[384px] h-[calc(100%-8px)] mt-3 overflow-y-auto">
          <SettingsPanel />
        </div>
      </div>
    </div>
  );
}
