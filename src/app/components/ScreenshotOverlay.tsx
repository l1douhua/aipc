import { useState, useRef, useCallback } from "react";
import { Check, X, Crosshair } from "lucide-react";

interface Props {
  onConfirm: () => void;
  onCancel: () => void;
}

interface Pt { x: number; y: number }
interface Rect { x: number; y: number; w: number; h: number }

function toRect(a: Pt, b: Pt): Rect {
  return {
    x: Math.round(Math.min(a.x, b.x)),
    y: Math.round(Math.min(a.y, b.y)),
    w: Math.round(Math.abs(b.x - a.x)),
    h: Math.round(Math.abs(b.y - a.y)),
  };
}

const CORNER = "absolute w-2.5 h-2.5 bg-blue-400 rounded-sm border border-blue-300/70 shadow-md shadow-blue-400/50";
const EDGE = "absolute bg-blue-400/60";

export function ScreenshotOverlay({ onConfirm, onCancel }: Props) {
  const [start, setStart] = useState<Pt | null>(null);
  const [current, setCurrent] = useState<Pt | null>(null);
  const [confirmed, setConfirmed] = useState<Rect | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const isDragging = start !== null && confirmed === null;

  const getRelative = useCallback((e: React.MouseEvent): Pt => {
    const bounds = overlayRef.current!.getBoundingClientRect();
    return { x: e.clientX - bounds.left, y: e.clientY - bounds.top };
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (confirmed) {
      setConfirmed(null);
      setStart(null);
      setCurrent(null);
      return;
    }
    e.preventDefault();
    const pt = getRelative(e);
    setStart(pt);
    setCurrent(pt);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setCurrent(getRelative(e));
  };

  const handleMouseUp = () => {
    if (!start || !current) return;
    const rect = toRect(start, current);
    if (rect.w > 20 && rect.h > 20) {
      setConfirmed(rect);
    }
    setStart(null);
    setCurrent(null);
  };

  const dragRect = isDragging && start && current ? toRect(start, current) : null;
  const activeRect = dragRect ?? confirmed;

  const toolbarAbove = confirmed ? confirmed.y > 60 : false;

  return (
    <div className="absolute inset-0 z-50 select-none" style={{ cursor: confirmed ? "default" : "crosshair" }}>
      {/* Background dim — rendered by the selection's box-shadow when a rect exists, otherwise full dim */}
      {!activeRect && (
        <div className="absolute inset-0 bg-black/55" />
      )}

      {/* Instruction banner */}
      {!confirmed && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5 px-4 py-2 bg-black/80 backdrop-blur-xl border border-white/15 rounded-full shadow-xl pointer-events-none">
          <Crosshair className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-[12px] font-medium text-white/80">
            {isDragging ? "释放鼠标确认选区" : "点击并拖动选择分析区域"}
          </span>
          <button
            className="ml-2 pointer-events-auto flex items-center gap-1 text-[11px] text-white/40 hover:text-white/70 transition-colors"
            onClick={(e) => { e.stopPropagation(); onCancel(); }}
          >
            <X className="w-3 h-3" /> 取消
          </button>
        </div>
      )}

      {/* Mouse tracking surface */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        {/* Active selection rectangle */}
        {activeRect && activeRect.w > 4 && activeRect.h > 4 && (
          <div
            style={{
              position: "absolute",
              left: activeRect.x,
              top: activeRect.y,
              width: activeRect.w,
              height: activeRect.h,
              boxShadow: "0 0 0 9999px rgba(0,0,0,0.6)",
              pointerEvents: "none",
            }}
          >
            {/* Selection border */}
            <div
              className="absolute inset-0 border-2 border-blue-400/90"
              style={{ pointerEvents: "none" }}
            />

            {/* Corner handles */}
            <div className={`${CORNER} -top-1.5 -left-1.5`} />
            <div className={`${CORNER} -top-1.5 -right-1.5`} />
            <div className={`${CORNER} -bottom-1.5 -left-1.5`} />
            <div className={`${CORNER} -bottom-1.5 -right-1.5`} />

            {/* Edge midpoint handles */}
            <div className={`${EDGE} top-[1px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-1 rounded-full`} />
            <div className={`${EDGE} bottom-[1px] left-1/2 -translate-x-1/2 translate-y-1/2 w-6 h-1 rounded-full`} />
            <div className={`${EDGE} left-[1px] top-1/2 -translate-y-1/2 -translate-x-1/2 h-6 w-1 rounded-full`} />
            <div className={`${EDGE} right-[1px] top-1/2 -translate-y-1/2 translate-x-1/2 h-6 w-1 rounded-full`} />

            {/* Dimension label inside (bottom-right corner) */}
            {activeRect.w > 80 && activeRect.h > 40 && (
              <div
                className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-blue-500/30 border border-blue-400/40 rounded text-[10px] text-blue-300 font-mono backdrop-blur-sm"
                style={{ pointerEvents: "none" }}
              >
                {activeRect.w} × {activeRect.h}
              </div>
            )}
          </div>
        )}

        {/* Toolbar — shown when confirmed */}
        {confirmed && (
          <div
            className="absolute z-10 flex items-center gap-1.5 px-3 py-2 bg-[#0a0a20]/90 backdrop-blur-xl border border-white/15 rounded-xl shadow-2xl"
            style={{
              left: confirmed.x + confirmed.w / 2,
              transform: "translateX(-50%)",
              top: toolbarAbove ? confirmed.y - 54 : confirmed.y + confirmed.h + 12,
              pointerEvents: "auto",
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="text-[10px] text-white/40 font-mono mr-1">
              {confirmed.w} × {confirmed.h}
            </div>
            <div className="w-px h-4 bg-white/10" />
            <span className="text-[11px] text-white/50 mx-1">选区已就绪</span>
            <div className="w-px h-4 bg-white/10" />
            <button
              onClick={(e) => { e.stopPropagation(); onCancel(); }}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] text-white/50 hover:text-white/80 hover:bg-white/[0.07] transition-all"
            >
              <X className="w-3 h-3" />
              取消
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); onConfirm(); }}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-500 hover:bg-blue-400 text-white text-[11px] font-semibold transition-all shadow-md shadow-blue-500/30"
            >
              <Check className="w-3 h-3" />
              分析截图
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
