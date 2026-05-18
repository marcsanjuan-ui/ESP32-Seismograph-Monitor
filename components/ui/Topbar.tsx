"use client";

interface TopbarProps {
  title: string;
  subtitle?: string;
  live?: boolean;
  children?: React.ReactNode;
}

export default function Topbar({ title, subtitle, live, children }: TopbarProps) {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white">
      <div className="flex items-center gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-semibold text-gray-900">{title}</h1>
            {live && (
              <span className="flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 bg-green-100 text-green-700 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                LIVE
              </span>
            )}
          </div>
          {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </header>
  );
}
