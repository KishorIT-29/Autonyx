
import React from 'react';

interface CodeWorkspaceProps {
  currentFile: string;
  diff?: string;
  isApplying: boolean;
}

const CodeWorkspace: React.FC<CodeWorkspaceProps> = ({ currentFile, diff, isApplying }) => {
  return (
    <div className="bg-[#0b0e14] border border-slate-800 rounded-xl flex flex-col h-full overflow-hidden shadow-2xl relative group">
      <div className="bg-[#161b22] px-5 py-3 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-blue-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
          </span>
          <span className="text-[11px] mono text-slate-300 font-black uppercase tracking-widest">src/services/auth-gate.ts</span>
        </div>
        <div className="flex items-center space-x-2">
           {isApplying && (
             <span className="flex items-center text-[10px] bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full border border-cyan-500/20 animate-pulse font-black uppercase tracking-widest">
               <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mr-2"></span>
               Applying Invisible Hand
             </span>
           )}
           <span className="text-[10px] text-slate-600 mono">LF • UTF-8 • TS</span>
        </div>
      </div>
      <div className="flex-1 p-8 mono text-[13px] overflow-auto terminal-scroll bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-900/40 via-transparent to-transparent">
        <div className="flex items-start space-x-4">
          <div className="text-slate-700 select-none pr-4 border-r border-slate-800/50 text-right w-10 shrink-0">
            1<br/>2<br/>3<br/>4<br/>5<br/>6<br/>7<br/>8<br/>9<br/>10
          </div>
          <pre className="text-slate-400 flex-1 leading-relaxed">
            <code className="text-blue-400">export class</code> <code>AuthGate &#123;</code><br/>
            <code>  <span className="text-purple-400">async</span> <span className="text-yellow-400">validate</span>(token: <span className="text-green-400">string</span>) &#123;</code><br/>
            <code>    <span className="text-purple-400">if</span> (!token) <span className="text-purple-400">throw new</span> <span className="text-yellow-400">Error</span>(<span className="text-emerald-400">"Missing Token"</span>);</code><br/>
            <code className={isApplying ? 'text-emerald-400 bg-emerald-500/10 block my-1 rounded p-1 border-l-2 border-emerald-500' : 'text-slate-600 italic'}>
              {isApplying ? `+   // AUTONYX: Neural Patch v3.0\n+   const sanitized = token?.trim() || "";` : `    // Analyzing security vulnerability...`}
            </code>
            <code className={isApplying ? 'text-rose-400 bg-rose-500/10 block opacity-50 line-through rounded p-1 border-l-2 border-rose-500' : 'text-slate-400'}>
              {isApplying ? `-   const sanitized = token.trim();` : `    const sanitized = token.trim();`}
            </code>
            <code>    <span className="text-purple-400">return await</span> db.<span className="text-yellow-400">lookup</span>(sanitized);</code><br/>
            <code>  &#125;</code><br/>
            <code>&#125;</code>
          </pre>
        </div>
        
        {diff && !isApplying && (
          <div className="mt-8 p-5 bg-slate-950/80 border border-slate-800 rounded-lg shadow-2xl animate-in slide-in-from-bottom duration-500">
            <div className="flex items-center justify-between mb-4">
              <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                Remediation Diff Suggestion
              </div>
              <span className="text-[9px] text-slate-700 mono">COMMIT_HASH: {Math.random().toString(16).substr(2, 6)}</span>
            </div>
            <pre className="text-[11px] text-cyan-500/80 bg-black/40 p-4 rounded border border-slate-800/50 leading-relaxed font-mono">
              {diff}
            </pre>
          </div>
        )}
      </div>
      
      {/* Invisible Overlay for 'Hand' feel */}
      {isApplying && (
        <div className="absolute inset-0 bg-cyan-500/5 pointer-events-none backdrop-blur-[1px] animate-pulse"></div>
      )}
    </div>
  );
};

export default CodeWorkspace;
