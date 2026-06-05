import { Camera, MessageSquare, Settings, Activity, Cpu, Zap, ChevronRight } from "lucide-react";

interface Props {
  onScreenshot: () => void;
  onAskAI: () => void;
}

export function FloatingWidget({ onScreenshot, onAskAI }: Props) {
  const usagePercent = 24;

  return (
    <div className="glass-panel flex flex-col gap-0 overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="relative flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-600/30">
              <Zap className="w-[18px] h-[18px] text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#07071a] shadow-sm shadow-emerald-400/50" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-semibold text-white leading-tight">AI 屏幕助手</div>
            <div className="text-[11px] text-white/40 leading-tight mt-0.5">v2.1.0 · 已激活</div>
          </div>
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/[0.06] transition-all">
            <Settings className="w-[14px] h-[14px]" />
          </button>
        </div>
      </div>

      {/* Connection status */}
      <div className="px-5 py-3 border-b border-white/[0.06]">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[10px] text-white/40 font-medium uppercase tracking-wider">连接状态</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-[11px] text-emerald-400 font-medium">已连接</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="glass-card flex items-center gap-2 px-2.5 py-1.5 flex-1">
            <Cpu className="w-3 h-3 text-blue-400 flex-shrink-0" />
            <span className="text-[11px] text-white/70 truncate">GPT-4 Turbo</span>
          </div>
          <div className="glass-card flex items-center gap-2 px-2.5 py-1.5">
            <Activity className="w-3 h-3 text-violet-400 flex-shrink-0" />
            <span className="text-[11px] text-white/70 font-mono">12ms</span>
          </div>
        </div>
      </div>

      {/* Usage bar */}
      <div className="px-5 py-3 border-b border-white/[0.06]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-white/40 font-medium uppercase tracking-wider">今日用量</span>
          <span className="text-[11px] text-white/70 font-mono">{usagePercent} / 100</span>
        </div>
        <div className="h-[3px] bg-white/[0.06] rounded-full overflow-hidden mb-1.5">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-violet-500 rounded-full"
            style={{ width: `${usagePercent}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-white/30">剩余 76 次</span>
          <span className="text-[10px] text-white/30">重置 08:00</span>
        </div>
      </div>

      {/* Quick stats */}
      <div className="px-5 py-3 grid grid-cols-2 gap-2 border-b border-white/[0.06]">
        <div className="glass-card p-2.5 flex flex-col gap-0.5">
          <span className="text-[10px] text-white/35 uppercase tracking-wide">响应时间</span>
          <span className="text-[14px] font-semibold text-white font-mono">1.2s</span>
        </div>
        <div className="glass-card p-2.5 flex flex-col gap-0.5">
          <span className="text-[10px] text-white/35 uppercase tracking-wide">准确率</span>
          <span className="text-[14px] font-semibold text-emerald-400 font-mono">98.3%</span>
        </div>
      </div>

      {/* Action buttons */}
      <div className="px-5 py-4 flex flex-col gap-2">
        <button
          onClick={onScreenshot}
          className="group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:bg-blue-500/10 hover:border-blue-500/25 transition-all duration-200"
        >
          <div className="w-7 h-7 rounded-lg bg-blue-500/15 flex items-center justify-center group-hover:bg-blue-500/25 transition-colors flex-shrink-0">
            <Camera className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="text-[12px] font-medium text-white/85 leading-tight">截图分析</div>
            <div className="text-[10px] text-white/35 leading-tight">选择屏幕区域</div>
          </div>
          <kbd className="text-[10px] text-white/30 bg-white/[0.05] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity font-mono flex-shrink-0">
            ⌘⇧S
          </kbd>
          <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-blue-400/60 transition-colors flex-shrink-0" />
        </button>

        <button
          onClick={onAskAI}
          className="group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gradient-to-r from-blue-600/12 to-violet-600/12 border border-blue-500/18 hover:from-blue-600/22 hover:to-violet-600/22 hover:border-blue-500/30 transition-all duration-200"
        >
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-sm shadow-blue-500/30 flex-shrink-0">
            <MessageSquare className="w-3.5 h-3.5 text-white" />
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="text-[12px] font-medium text-white/90 leading-tight">询问 AI</div>
            <div className="text-[10px] text-white/40 leading-tight">提问或文字分析</div>
          </div>
          <kbd className="text-[10px] text-white/30 bg-white/[0.05] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity font-mono flex-shrink-0">
            ⌘⇧A
          </kbd>
          <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-violet-400/70 transition-colors flex-shrink-0" />
        </button>

        <button className="group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:bg-white/[0.07] transition-all duration-200">
          <div className="w-7 h-7 rounded-lg bg-white/[0.07] flex items-center justify-center group-hover:bg-white/[0.12] transition-colors flex-shrink-0">
            <Settings className="w-3.5 h-3.5 text-white/50" />
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="text-[12px] font-medium text-white/65 leading-tight">设置</div>
            <div className="text-[10px] text-white/30 leading-tight">配置和权限管理</div>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/40 transition-colors flex-shrink-0" />
        </button>
      </div>

      {/* Footer */}
      <div className="px-5 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
          <span className="text-[10px] text-white/30">本地代理运行中</span>
        </div>
        <span className="text-[10px] text-white/20">内存 48 MB</span>
      </div>
    </div>
  );
}
