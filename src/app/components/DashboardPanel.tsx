import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp, Clock, CheckCircle2, FileCode, Eye, Bug, AlignLeft, RefreshCw, BarChart3 } from "lucide-react";

const chartData = [
  { day: "周一", count: 12 },
  { day: "周二", count: 19 },
  { day: "周三", count: 8 },
  { day: "周四", count: 25 },
  { day: "周五", count: 16 },
  { day: "周六", count: 31 },
  { day: "周日", count: 24 },
];

const recentTasks = [
  { icon: Bug, label: "错误日志分析", sub: "已识别 3 处异常堆栈", time: "2 分钟前", color: "text-red-400", bg: "bg-red-500/10" },
  { icon: FileCode, label: "代码质量审查", sub: "React 组件优化建议", time: "18 分钟前", color: "text-blue-400", bg: "bg-blue-500/10" },
  { icon: Eye, label: "界面截图分析", sub: "检测到 UI 布局问题", time: "1 小时前", color: "text-violet-400", bg: "bg-violet-500/10" },
  { icon: AlignLeft, label: "文档内容理解", sub: "API 文档摘要生成", time: "3 小时前", color: "text-emerald-400", bg: "bg-emerald-500/10" },
];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="px-3 py-2 bg-[#0e0e28]/95 border border-white/10 rounded-lg shadow-xl backdrop-blur-xl">
      <p className="text-[10px] text-white/40 mb-0.5">{label}</p>
      <p className="text-[13px] font-semibold text-white font-mono">{payload[0].value} 次</p>
    </div>
  );
}

export function DashboardPanel() {
  return (
    <div className="glass-panel flex flex-col overflow-hidden h-full">
      {/* Header */}
      <div className="px-5 pt-5 pb-3 flex items-center justify-between border-b border-white/[0.06] flex-shrink-0">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-blue-400" />
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-[11px] text-emerald-400">已连接</span>
          </div>
          <button className="w-6 h-6 rounded-md flex items-center justify-center text-white/30 hover:text-white/60 hover:bg-white/[0.06] transition-all">
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="px-5 py-3 grid grid-cols-3 gap-3 border-b border-white/[0.06] flex-shrink-0">
        <div className="glass-card p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span className="text-[10px] text-white/40 uppercase tracking-wide">今日分析</span>
          </div>
          <div className="text-[20px] font-bold text-white font-mono leading-none">24</div>
          <div className="flex items-center gap-1 mt-1.5">
            <TrendingUp className="w-2.5 h-2.5 text-emerald-400" />
            <span className="text-[10px] text-emerald-400">+12%</span>
          </div>
        </div>

        <div className="glass-card p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Clock className="w-3 h-3 text-blue-400" />
            <span className="text-[10px] text-white/40 uppercase tracking-wide">平均响应</span>
          </div>
          <div className="text-[20px] font-bold text-white font-mono leading-none">
            1.2<span className="text-[12px] text-white/50">s</span>
          </div>
          <div className="flex items-center gap-1 mt-1.5">
            <TrendingUp className="w-2.5 h-2.5 text-blue-400" />
            <span className="text-[10px] text-blue-400">-0.3s</span>
          </div>
        </div>

        <div className="glass-card p-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <BarChart3 className="w-3 h-3 text-violet-400" />
            <span className="text-[10px] text-white/40 uppercase tracking-wide">Token 用量</span>
          </div>
          <div className="text-[20px] font-bold text-white font-mono leading-none">
            24<span className="text-[12px] text-white/50">k</span>
          </div>
          <div className="flex items-center gap-1 mt-1.5">
            <TrendingUp className="w-2.5 h-2.5 text-violet-400" />
            <span className="text-[10px] text-violet-400">本周</span>
          </div>
        </div>
      </div>

      {/* Area chart */}
      <div className="px-5 pt-4 pb-3 border-b border-white/[0.06] flex-shrink-0">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-medium text-white/45 uppercase tracking-wider">近 7 日分析趋势</span>
          <span className="text-[11px] text-white/25 font-mono">共 135 次</span>
        </div>
        <ResponsiveContainer width="100%" height={88}>
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -32, bottom: 0 }}>
            <defs>
              <linearGradient id="usageGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#5b8af5" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#5b8af5" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="day"
              tick={{ fill: "rgba(255,255,255,0.28)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "rgba(255,255,255,0.18)", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.08)", strokeWidth: 1 }} />
            <Area
              type="monotone"
              dataKey="count"
              stroke="#5b8af5"
              strokeWidth={1.5}
              fill="url(#usageGrad)"
              dot={false}
              activeDot={{ r: 3.5, fill: "#5b8af5", stroke: "#fff", strokeWidth: 1.5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent tasks */}
      <div className="px-5 pt-4 pb-5 flex-1 overflow-y-auto min-h-0">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-medium text-white/45 uppercase tracking-wider">最近任务</span>
          <button className="text-[11px] text-blue-400/60 hover:text-blue-400 transition-colors">查看全部</button>
        </div>
        <div className="space-y-2">
          {recentTasks.map((task, i) => (
            <div
              key={i}
              className="flex items-center gap-3 p-3 rounded-xl glass-card hover:bg-white/[0.06] transition-all cursor-pointer group"
            >
              <div className={`w-8 h-8 rounded-lg ${task.bg} flex items-center justify-center flex-shrink-0`}>
                <task.icon className={`w-3.5 h-3.5 ${task.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[12px] font-medium text-white/85 leading-tight truncate">{task.label}</div>
                <div className="text-[10px] text-white/35 leading-tight truncate mt-0.5">{task.sub}</div>
              </div>
              <div className="flex-shrink-0 text-right">
                <div className="text-[10px] text-white/25">{task.time}</div>
                <div className="flex items-center gap-1 justify-end mt-1">
                  <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400/60" />
                  <span className="text-[10px] text-emerald-400/60">完成</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
