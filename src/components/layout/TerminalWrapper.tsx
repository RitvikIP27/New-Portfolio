import { ReactNode } from "react";

export const TerminalWrapper = ({ children }: { children: ReactNode }) => {
  return (
    <div className="max-w-7xl mx-auto mt-16 rounded-xl overflow-hidden border border-primary-500/20 shadow-glow bg-bg-surface backdrop-blur-sm">
      
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-bg-elevated border-b border-neutral-700">
        <div className="flex gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-400" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="text-xs font-mono text-primary-500">
          ritvik@cloud:~
        </div>
      </div>

      {/* Terminal Body */}
      <div>
        {children}
      </div>
    </div>
  );
};