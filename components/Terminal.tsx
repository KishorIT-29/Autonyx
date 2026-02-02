
import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface TerminalProps {
  logs: LogEntry[];
}

const Terminal: React.FC<TerminalProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'ERROR': return 'text-rose-500';
      case 'WARN': return 'text-amber-400';
      case 'SYSTEM': return 'text-cyan-400';
      case 'SUCCESS': return 'text-emerald-400';
      default: return 'text-slate-500';
    }
  };

  return (
    <div className="bg-[#0b0e14] border border-slate-800 rounded-xl overflow-hidden flex flex-col h-full shadow-2xl relative group">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent animate-[pulse_3s_infinite]"></div>
      
      <div className="bg-[#161b22] px-5 py-3 border-b border-slate-800 flex items-center justify-between sticky top-0 z-10">
        <div className="flex space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
          <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mono">Multimodal Observability Stream</span>
        </div>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 p-6 overflow-y-auto terminal-scroll mono text-[12px] leading-[1.8] bg-[linear-gradient(rgba(18,22,30,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,3px_100%]"
      >
        {logs.length === 0 && (
          <div className="text-slate-800 font-black uppercase tracking-[0.5em] flex flex-col items-center justify-center h-full opacity-20">
            <span className="mb-4">No Signals</span>
            <div className="w-32 h-[1px] bg-slate-800"></div>
          </div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="mb-2 flex items-start group/log animate-in fade-in slide-in-from-left duration-300">
            <span className="text-slate-700 mr-4 shrink-0 font-bold tracking-tighter">{log.timestamp}</span>
            <span className={`font-black mr-4 shrink-0 text-[10px] mt-0.5 tracking-widest px-1.5 py-0.5 rounded-sm bg-black/40 ${getLevelColor(log.level)}`}>
              {log.level}
            </span>
            <span className="text-slate-400 group-hover/log:text-white transition-colors break-all leading-normal font-medium">
              <span className="text-slate-600 italic mr-2">[{log.module || 'sys'}]</span>
              {log.message}
            </span>
          </div>
        ))}
      </div>
      
      {/* Scanning effect line */}
      <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-cyan-500/5 to-transparent pointer-events-none"></div>
    </div>
  );
};

export default Terminal;
