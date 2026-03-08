"use client";

interface StatusIndicatorProps {
  isOnline: boolean;
}

export default function StatusIndicator({ isOnline }: StatusIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      <div
        className={`h-2.5 w-2.5 ${
          isOnline
            ? "bg-[#c5a228] shadow-[0_0_8px_rgba(197,162,40,0.6)]"
            : "bg-[#cc2200] shadow-[0_0_8px_rgba(204,34,0,0.6)]"
        } animate-pulse`}
        style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
      />
      <span
        className={`text-xs font-mono font-semibold tracking-widest ${
          isOnline ? "text-[#c5a228]" : "text-[#cc2200]"
        }`}
      >
        {isOnline ? "ACTIVE" : "OFFLINE"}
      </span>
    </div>
  );
}
