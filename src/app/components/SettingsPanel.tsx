import { useState } from "react";
import { Settings, Key, Cpu, Monitor, Shield, Power, Keyboard, Save, Zap, Check, Eye, EyeOff, ChevronDown } from "lucide-react";

const models = [
  { value: "gpt-4-turbo", label: "GPT-4 Turbo", badge: "推荐" },
  { value: "gpt-4o", label: "GPT-4o" },
  { value: "claude-3-5-sonnet", label: "Claude 3.5 Sonnet" },
  { value: "gemini-pro", label: "Gemini 1.5 Pro" },
];

interface Permission {
  label: string;
  sub: string;
  status: "granted" | "denied" | "running";
  icon: React.ElementType;
}

const permissions: Permission[] = [
  { label: "本地代理", sub: "Agent 进程", status: "running", icon: Monitor },
  { label: "屏幕截图", sub: "屏幕录制权限", status: "granted", icon: Monitor },
  { label: "辅助功能", sub: "Accessibility API", status: "granted", icon: Shield },
];

function StatusBadge({ status }: { status: Permission["status"] }) {
  const map = {
    granted: { dot: "bg-emerald-400", text: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", label: "已授权" },
    running: { dot: "bg-blue-400 animate-pulse", text: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20", label: "运行中" },
    denied: { dot: "bg-red-400", text: "text-red-400", bg: "bg-red-500/10 border-red-500/20", label: "未授权" },
  };
  const s = map[status];
  return (
    <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${s.bg}`}>
      <div className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
      <span className={`text-[10px] font-medium ${s.text}`}>{s.label}</span>
    </div>
  );
}

export function SettingsPanel() {
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [model, setModel] = useState("gpt-4-turbo");
  const [autoStart, setAutoStart] = useState(true);
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testOk, setTestOk] = useState(false);
  const [modelOpen, setModelOpen] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleTest = () => {
    setTesting(true);
    setTestOk(false);
    setTimeout(() => {
      setTesting(false);
      setTestOk(true);
      setTimeout(() => setTestOk(false), 3000);
    }, 1500);
  };

  const selectedModel = models.find((m) => m.value === model);

  return (
    <div className="glass-panel flex flex-col gap-0 overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <Settings className="w-4 h-4 text-blue-400" />
          <h2 className="text-[13px] font-semibold text-white">设置</h2>
        </div>
      </div>

      <div className="px-5 py-4 flex flex-col gap-4">
        {/* API Key */}
        <div>
          <label className="flex items-center gap-1.5 mb-2">
            <Key className="w-3 h-3 text-white/40" />
            <span className="text-[10px] font-medium text-white/40 uppercase tracking-wider">API 密钥</span>
          </label>
          <div className="relative">
            <input
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="sk-••••••••••••••••••••"
              className="w-full h-9 pl-3 pr-9 bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.12] focus:border-blue-500/40 focus:outline-none rounded-xl text-[12px] text-white placeholder:text-white/20 font-mono transition-colors"
            />
            <button
              onClick={() => setShowKey(!showKey)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/25 hover:text-white/50 transition-colors"
            >
              {showKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Model select */}
        <div>
          <label className="flex items-center gap-1.5 mb-2">
            <Cpu className="w-3 h-3 text-white/40" />
            <span className="text-[10px] font-medium text-white/40 uppercase tracking-wider">模型选择</span>
          </label>
          <div className="relative">
            <button
              onClick={() => setModelOpen(!modelOpen)}
              className="w-full h-9 pl-3 pr-9 bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.12] rounded-xl text-[12px] text-white/80 text-left flex items-center gap-2 transition-colors"
            >
              <span className="flex-1">{selectedModel?.label}</span>
              {selectedModel?.badge && (
                <span className="text-[10px] text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded-full border border-blue-500/20 flex-shrink-0">
                  {selectedModel.badge}
                </span>
              )}
              <ChevronDown className={`absolute right-3 w-3.5 h-3.5 text-white/30 transition-transform ${modelOpen ? "rotate-180" : ""}`} />
            </button>
            {modelOpen && (
              <div className="absolute top-full mt-1 left-0 right-0 z-20 bg-[#0e0e28]/95 border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl">
                {models.map((m) => (
                  <button
                    key={m.value}
                    onClick={() => { setModel(m.value); setModelOpen(false); }}
                    className={`w-full px-3 py-2.5 text-left flex items-center justify-between hover:bg-white/[0.06] transition-colors ${m.value === model ? "bg-blue-500/10" : ""}`}
                  >
                    <span className={`text-[12px] ${m.value === model ? "text-blue-400" : "text-white/70"}`}>{m.label}</span>
                    <div className="flex items-center gap-2">
                      {m.badge && (
                        <span className="text-[10px] text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded-full">{m.badge}</span>
                      )}
                      {m.value === model && <Check className="w-3 h-3 text-blue-400" />}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Permissions */}
        <div>
          <label className="flex items-center gap-1.5 mb-2">
            <Shield className="w-3 h-3 text-white/40" />
            <span className="text-[10px] font-medium text-white/40 uppercase tracking-wider">系统权限</span>
          </label>
          <div className="space-y-1.5">
            {permissions.map((perm) => (
              <div key={perm.label} className="flex items-center justify-between px-3 py-2.5 rounded-xl glass-card">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center">
                    <perm.icon className="w-3.5 h-3.5 text-white/40" />
                  </div>
                  <div>
                    <div className="text-[12px] text-white/80 leading-tight">{perm.label}</div>
                    <div className="text-[10px] text-white/30 leading-tight">{perm.sub}</div>
                  </div>
                </div>
                <StatusBadge status={perm.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Auto-start toggle */}
        <div className="flex items-center justify-between px-3 py-2.5 rounded-xl glass-card">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center">
              <Power className="w-3.5 h-3.5 text-white/40" />
            </div>
            <div>
              <div className="text-[12px] text-white/80 leading-tight">开机启动</div>
              <div className="text-[10px] text-white/30 leading-tight">登录后自动运行</div>
            </div>
          </div>
          <button
            onClick={() => setAutoStart(!autoStart)}
            className={`w-10 h-[22px] rounded-full relative transition-all duration-200 flex-shrink-0 ${autoStart ? "bg-blue-500" : "bg-white/10"}`}
          >
            <div
              className={`absolute top-[3px] w-4 h-4 rounded-full bg-white shadow-sm transition-all duration-200 ${autoStart ? "left-[22px]" : "left-[3px]"}`}
            />
          </button>
        </div>

        {/* Global shortcuts */}
        <div className="px-3 py-3 rounded-xl glass-card">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center">
              <Keyboard className="w-3.5 h-3.5 text-white/40" />
            </div>
            <div>
              <div className="text-[12px] text-white/80 leading-tight">全局快捷键</div>
              <div className="text-[10px] text-white/30 leading-tight">唤起 AI 助手</div>
            </div>
          </div>
          <div className="ml-[38px] space-y-2">
            <div className="flex items-center gap-1.5">
              {["⌘", "Shift", "S"].map((key) => (
                <kbd key={key} className="px-2 py-1 text-[11px] font-medium text-white/55 bg-white/[0.05] border border-white/[0.09] rounded-md font-mono">
                  {key}
                </kbd>
              ))}
              <span className="text-[10px] text-white/25 ml-1">截图分析</span>
            </div>
            <div className="flex items-center gap-1.5">
              {["⌘", "Shift", "A"].map((key) => (
                <kbd key={key} className="px-2 py-1 text-[11px] font-medium text-white/55 bg-white/[0.05] border border-white/[0.09] rounded-md font-mono">
                  {key}
                </kbd>
              ))}
              <span className="text-[10px] text-white/25 ml-1">询问 AI</span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 pt-1">
          <button
            onClick={handleTest}
            disabled={testing}
            className="flex-1 flex items-center justify-center gap-1.5 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.09] disabled:opacity-60 transition-all text-[12px] font-medium text-white/65"
          >
            {testing ? (
              <>
                <div className="w-3 h-3 rounded-full border border-white/30 border-t-white/70 animate-spin" />
                连接中
              </>
            ) : testOk ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">连接成功</span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5" />
                测试连接
              </>
            )}
          </button>
          <button
            onClick={handleSave}
            className="flex-1 flex items-center justify-center gap-1.5 h-9 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white text-[12px] font-semibold transition-all shadow-md shadow-blue-600/20"
          >
            {saved ? (
              <>
                <Check className="w-3.5 h-3.5" />
                已保存
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                保存设置
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
