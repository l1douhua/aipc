import { useState } from "react";
import { motion } from "motion/react";
import {
  Brain, X, Send, Lightbulb, AlertCircle, Terminal,
  CheckCircle2, ImageIcon, MessageSquare, Copy, ThumbsUp, ThumbsDown
} from "lucide-react";
import type { AISource } from "../App";

interface Props {
  source: AISource;
  onClose: () => void;
}

const ASK_RESULT = {
  question: "请分析这段 React 代码的性能问题并给出优化方案",
  summary: "检测到 3 处性能瓶颈：组件每次渲染都重新创建了事件处理函数，列表缺少 key 优化，以及存在不必要的 useEffect 依赖项。",
  causes: [
    "事件处理函数未用 useCallback 包裹，导致子组件无谓重渲染",
    "列表渲染使用数组 index 作为 key，破坏 diff 算法效率",
    "useEffect 依赖数组包含每次渲染都变化的对象引用",
  ],
  steps: [
    "用 useCallback 包裹 onSubmit 和 onChange 处理函数",
    "将列表 key 替换为稳定的唯一 ID (如 item.id)",
    "将对象依赖提取到 useMemo 或移至 effect 内部",
  ],
  code: `// 优化前
const handleClick = () => doSomething(value);

// 优化后
const handleClick = useCallback(
  () => doSomething(value),
  [value]
);`,
};

const SCREENSHOT_RESULT = {
  question: "截图区域分析",
  summary: "画面中检测到一个 Node.js 应用错误界面。主要错误为 PostgreSQL 连接超时 (ECONNREFUSED 127.0.0.1:5432)，堆栈追踪指向 pg-pool 模块。",
  causes: [
    "PostgreSQL 服务未启动或端口 5432 未监听",
    "数据库连接字符串中的主机地址不正确",
    "防火墙规则阻断了对本地端口的访问",
  ],
  steps: [
    "执行 pg_isready 命令确认数据库服务状态",
    "检查 .env 文件中 DATABASE_URL 变量是否正确",
    "使用 sudo lsof -i :5432 排查端口占用情况",
  ],
  code: `# 快速诊断命令
pg_isready -h localhost -p 5432
sudo lsof -i :5432
systemctl status postgresql`,
};

export function AIAnalysisPanel({ source, onClose }: Props) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const data = source === "screenshot" ? SCREENSHOT_RESULT : ASK_RESULT;

  const handleCopy = () => {
    navigator.clipboard.writeText(data.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="glass-panel flex flex-col h-full overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-white/[0.06] flex-shrink-0">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center shadow-md shadow-violet-500/25">
          {source === "screenshot" ? (
            <ImageIcon className="w-4 h-4 text-white" />
          ) : (
            <Brain className="w-4 h-4 text-white" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-[13px] font-semibold text-white leading-tight">
            {source === "screenshot" ? "截图分析结果" : "AI 分析结果"}
          </h2>
          <div className="text-[10px] text-white/35 mt-0.5">由 GPT-4 Turbo 生成 · 1.4s</div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/[0.06] transition-all">
            <ThumbsUp className="w-3.5 h-3.5" />
          </button>
          <button className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/[0.06] transition-all">
            <ThumbsDown className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto min-h-0 px-5 py-4 space-y-4">
        {/* Question bubble */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.05, duration: 0.25 }}
          className="flex items-start gap-2.5"
        >
          <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
            <MessageSquare className="w-3 h-3 text-blue-400" />
          </div>
          <div className="flex-1 px-3 py-2 bg-blue-500/10 border border-blue-500/15 rounded-xl">
            <p className="text-[12px] text-white/70 leading-relaxed">{data.question}</p>
          </div>
        </motion.div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-[10px] font-semibold text-white/50 uppercase tracking-wider">问题概要</span>
          </div>
          <div className="px-3 py-2.5 bg-amber-500/[0.08] border border-amber-500/15 rounded-xl">
            <p className="text-[12px] text-white/72 leading-relaxed">{data.summary}</p>
          </div>
        </motion.div>

        {/* Causes */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-3.5 h-3.5 text-red-400/80" />
            <span className="text-[10px] font-semibold text-white/50 uppercase tracking-wider">可能原因</span>
          </div>
          <div className="space-y-1.5">
            {data.causes.map((cause, i) => (
              <div key={i} className="flex items-start gap-2.5 px-3 py-2 glass-card">
                <div className="w-4 h-4 rounded-full bg-red-500/15 border border-red-500/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[9px] text-red-400 font-bold">{i + 1}</span>
                </div>
                <p className="text-[12px] text-white/62 leading-relaxed">{cause}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Steps */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-[10px] font-semibold text-white/50 uppercase tracking-wider">建议步骤</span>
          </div>
          <div className="space-y-1.5">
            {data.steps.map((step, i) => (
              <div key={i} className="flex items-start gap-2.5 px-3 py-2 glass-card hover:bg-white/[0.05] transition-colors cursor-pointer group">
                <div className="w-5 h-5 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[10px] text-blue-400 font-semibold">{i + 1}</span>
                </div>
                <p className="text-[12px] text-white/68 leading-relaxed flex-1">{step}</p>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400/0 group-hover:text-emerald-400/60 transition-colors flex-shrink-0 mt-0.5" />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Code block */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.3 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] font-semibold text-white/50 uppercase tracking-wider">
              {source === "screenshot" ? "诊断命令" : "代码示例"}
            </span>
          </div>
          <div className="bg-black/50 border border-white/[0.07] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/[0.05]">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
                <div className="w-2 h-2 rounded-full bg-[#febc2e]" />
                <div className="w-2 h-2 rounded-full bg-[#28c840]" />
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-[10px] text-white/30 hover:text-white/60 transition-colors"
              >
                {copied ? (
                  <><CheckCircle2 className="w-3 h-3 text-emerald-400" /><span className="text-emerald-400">已复制</span></>
                ) : (
                  <><Copy className="w-3 h-3" />复制</>
                )}
              </button>
            </div>
            <pre className="px-4 py-3 text-[11px] text-emerald-400/85 font-mono leading-relaxed overflow-x-auto whitespace-pre-wrap">
              {data.code}
            </pre>
          </div>
        </motion.div>
      </div>

      {/* Input area */}
      <div className="px-5 pb-5 pt-3 border-t border-white/[0.06] flex-shrink-0">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="继续追问..."
            className="flex-1 h-9 px-3 bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.12] focus:border-blue-500/40 focus:outline-none rounded-xl text-[12px] text-white placeholder:text-white/20 transition-colors"
            onKeyDown={(e) => { if (e.key === "Enter") setInput(""); }}
          />
          <button
            onClick={() => setInput("")}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 flex items-center justify-center text-white transition-all shadow-md shadow-blue-600/20 flex-shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
