
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AgentStatus, LogEntry, ActionLog, SystemMetric, NeuralMemory } from './types';
import { performDeepAnalysis, compressMemory } from './services/geminiService';
import Terminal from './components/Terminal';
import MetricCard from './components/MetricCard';
import CodeWorkspace from './components/CodeWorkspace';

const App: React.FC = () => {
  const [status, setStatus] = useState<AgentStatus>(AgentStatus.IDLE);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [actions, setActions] = useState<ActionLog[]>([]);
  const [memories, setMemories] = useState<NeuralMemory[]>([]);
  const [metrics, setMetrics] = useState<SystemMetric[]>([
    { name: 'Stability Index', value: 99.9, unit: '%', trend: 'stable', status: 'healthy' },
    { name: 'Mean Time to Repair', value: 0.8, unit: 'min', trend: 'down', status: 'healthy' },
    { name: 'Agent Autonomy', value: 98, unit: '%', trend: 'up', status: 'healthy' },
    { name: 'Neural Capacity', value: 1.4, unit: 'TB', trend: 'up', status: 'healthy' },
  ]);
  const [currentDiff, setCurrentDiff] = useState<string>('');
  const [activeCycle, setActiveCycle] = useState<string | null>(null);

  const cycleRef = useRef<number>(0);

  const addLog = useCallback((message: string, level: LogEntry['level'] = 'INFO', module?: string) => {
    setLogs(prev => [...prev.slice(-100), {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toLocaleTimeString(),
      level, message, module
    }]);
  }, []);

  const addAction = useCallback((phase: AgentStatus, decision: string) => {
    setActions(prev => [{
      id: Math.random().toString(36).substr(2, 9),
      cycleId: cycleRef.current.toString(),
      phase, decision, timestamp: new Date().toLocaleTimeString()
    }, ...prev]);
  }, []);

  const runAutonomousCycle = async (issue: string) => {
    cycleRef.current += 1;
    const cid = cycleRef.current.toString();
    setActiveCycle(cid);
    
    // 1. OBSERVE
    setStatus(AgentStatus.OBSERVING);
    addAction(AgentStatus.OBSERVING, `Ingesting multimodal telemetry for event: ${issue}`);
    addLog("Observing system state and cross-referencing repository history...", "SYSTEM", "observer");
    await new Promise(r => setTimeout(r, 1500));

    // 2. REASON
    setStatus(AgentStatus.REASONING);
    addAction(AgentStatus.REASONING, "Performing logic-mimic inference using Gemini 3 Pro.");
    const analysis = await performDeepAnalysis(logs.map(l => l.message), issue);
    
    if (analysis) {
      addLog(`Root Cause Identified: ${analysis.rootCause}`, "WARN", "reasoner");
      addLog(`Generating failing test case to reproduce bug locally...`, "INFO", "tester");
      await new Promise(r => setTimeout(r, 1000));
      
      // 3. PLANNING
      setStatus(AgentStatus.PLANNING);
      addAction(AgentStatus.PLANNING, "Finalizing SDLC remediation strategy.");
      setCurrentDiff(analysis.diff);
      await new Promise(r => setTimeout(r, 1200));

      // 4. ACT
      setStatus(AgentStatus.ACTING);
      addAction(AgentStatus.ACTING, "Executing atomic commit and hot-patch deployment.");
      addLog("Applying 'The Invisible Hand' patch to source tree...", "SYSTEM", "architect");
      await new Promise(r => setTimeout(r, 2500));

      // 5. VERIFY (Recursive check)
      setStatus(AgentStatus.VERIFYING);
      addAction(AgentStatus.VERIFYING, "Triggering recursive regression suite.");
      addLog("Validating patch stability in shadow environment...", "INFO", "verifier");
      await new Promise(r => setTimeout(r, 2000));
      
      // Update metrics
      setMetrics(prev => prev.map(m => ({ 
        ...m, 
        status: 'healthy', 
        trend: m.name === 'Stability Index' ? 'up' : 'down',
        value: m.name === 'Stability Index' ? 99.9 : m.value 
      })));
      addLog("Ecosystem health verified. Remediation successful.", "SUCCESS", "verifier");

      // 6. REFLECT
      setStatus(AgentStatus.REFLECTING);
      addAction(AgentStatus.REFLECTING, "Synthesizing neural pattern into synaptic ledger.");
      const mem = await compressMemory(actions);
      if (mem) {
        setMemories(prev => [{
          id: Math.random().toString(36),
          pattern: mem.pattern || analysis.rootCause,
          solution: mem.solution || analysis.diff,
          confidence: analysis.confidence,
          timestamp: new Date().toLocaleTimeString()
        }, ...prev]);
      }
      await new Promise(r => setTimeout(r, 1000));
    }

    setStatus(AgentStatus.IDLE);
    setActiveCycle(null);
    setCurrentDiff('');
  };

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const cmd = e.currentTarget.value;
      e.currentTarget.value = '';
      addLog(`$ ${cmd}`, "INFO", "user");
      
      if (cmd.toLowerCase().includes('fail') || cmd.toLowerCase().includes('leak') || cmd.toLowerCase().includes('crash')) {
        setMetrics(prev => prev.map(m => m.name === 'Stability Index' ? {...m, status: 'critical', value: 82.4, trend: 'down'} : m));
        addLog(`CRITICAL: External failure injected via CLI: ${cmd}`, "ERROR", "daemon");
        runAutonomousCycle(cmd);
      } else if (cmd === 'clear') {
        setLogs([]);
      } else {
        addLog(`Command recognized but no failure detected. Standby.`, "SYSTEM", "autonyx");
      }
    }
  };

  return (
    <div className="h-screen bg-[#02040a] text-slate-200 flex flex-col font-sans selection:bg-cyan-500/30 overflow-hidden">
      {/* Dynamic Header */}
      <header className="h-14 border-b border-slate-800/60 bg-[#0d1117]/90 backdrop-blur-2xl flex items-center px-6 justify-between z-50">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3 group cursor-default">
            <div className={`w-3 h-3 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)] ${status !== AgentStatus.IDLE ? 'bg-cyan-400 animate-pulse' : 'bg-slate-600'}`}></div>
            <span className="font-black tracking-tighter text-xl bg-gradient-to-r from-white via-slate-300 to-slate-600 bg-clip-text text-transparent group-hover:from-cyan-400 group-hover:to-blue-600 transition-all duration-500">AUTONYX 3.0</span>
          </div>
          <div className="h-4 w-[1px] bg-slate-800"></div>
          <div className="flex items-center space-x-4">
            <div className="flex flex-col">
              <span className="text-[9px] text-slate-500 uppercase font-black tracking-widest leading-none mb-1">Agent Mode</span>
              <span className={`text-[10px] mono font-bold ${status === AgentStatus.IDLE ? 'text-slate-500' : 'text-cyan-400'}`}>
                {status}
              </span>
            </div>
            {activeCycle && (
              <div className="flex flex-col border-l border-slate-800 pl-4">
                <span className="text-[9px] text-slate-500 uppercase font-black tracking-widest leading-none mb-1">Cycle Hash</span>
                <span className="text-[10px] mono text-blue-400 font-bold uppercase">
                  {Math.random().toString(16).substr(2, 8)}
                </span>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="h-8 w-80 bg-slate-900/50 border border-slate-800 rounded-lg flex items-center px-3 group focus-within:border-cyan-500/50 transition-all duration-300 shadow-inner">
            <span className="text-cyan-500/50 mr-2 mono text-xs">λ</span>
            <input 
              onKeyDown={handleCommand}
              placeholder="Inject chaos (e.g., 'fail auth-service')..." 
              className="bg-transparent border-none outline-none text-xs mono text-slate-300 w-full placeholder:text-slate-700"
            />
          </div>
          <button 
            onClick={() => runAutonomousCycle("Manual override - System-wide health probe")}
            className="text-[10px] font-black text-white bg-gradient-to-br from-cyan-600 to-blue-700 hover:from-cyan-500 hover:to-blue-600 px-4 py-2 rounded-lg transition-all shadow-lg shadow-cyan-900/20 active:scale-95 uppercase tracking-widest"
          >
            Trigger Probe
          </button>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <main className="flex-1 grid grid-cols-12 gap-5 p-5 overflow-hidden">
        
        {/* Left Col: Neural Infrastructure */}
        <div className="col-span-3 flex flex-col space-y-5 overflow-hidden">
          <div className="grid grid-cols-1 gap-4">
            {metrics.map((m, i) => <MetricCard key={i} metric={m} />)}
          </div>
          
          <div className="flex-1 bg-[#0d1117] border border-slate-800 rounded-xl p-5 flex flex-col overflow-hidden shadow-xl relative group">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none opacity-50"></div>
            <div className="flex items-center justify-between mb-5 relative">
               <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center">
                 <svg className="w-3 h-3 mr-2 text-cyan-500" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z"/></svg>
                 Synaptic Ledger
               </h3>
               <span className="text-[9px] mono text-slate-600">v3.0.4-core</span>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4 terminal-scroll pr-2 relative">
              {memories.map(m => (
                <div key={m.id} className="p-4 bg-slate-900/80 border border-slate-800 rounded-lg group/item hover:border-cyan-500/50 hover:bg-slate-900 transition-all duration-300">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] text-cyan-400 mono font-black px-1.5 py-0.5 bg-cyan-400/10 rounded">PATTERN DETECTED</span>
                    <span className="text-[9px] text-slate-600 mono">{m.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-relaxed font-bold mb-3">{m.pattern}</p>
                  <div className="text-[10px] text-slate-500 mono bg-black/60 p-2.5 rounded border border-slate-800 leading-snug break-all line-clamp-3 italic">
                    {m.solution}
                  </div>
                </div>
              ))}
              {memories.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-40 py-20">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-slate-800 animate-[spin_10s_linear_infinite]"></div>
                  <span className="text-xs text-slate-600 font-bold tracking-widest uppercase">Initializing Brain...</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Center Col: The Invisible Architecture */}
        <div className="col-span-6 flex flex-col space-y-5 overflow-hidden">
          <div className="h-[45%] overflow-hidden">
            <CodeWorkspace 
              currentFile="auth-gate.ts" 
              diff={currentDiff} 
              isApplying={status === AgentStatus.ACTING} 
            />
          </div>
          <div className="h-[55%] overflow-hidden">
            <Terminal logs={logs} />
          </div>
        </div>

        {/* Right Col: SDLC Decision Log */}
        <div className="col-span-3 bg-[#0d1117] border border-slate-800 rounded-xl p-6 flex flex-col overflow-hidden shadow-2xl relative">
          <div className="absolute top-0 right-0 p-4">
            <div className="w-20 h-20 bg-cyan-500/5 blur-3xl rounded-full"></div>
          </div>
          <h2 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.25em] mb-8 flex items-center">
            <span className="w-2.5 h-2.5 bg-blue-500 rounded-full mr-3 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></span>
            Agentic Timeline
          </h2>
          <div className="flex-1 overflow-y-auto pr-3 terminal-scroll space-y-8 relative">
            {actions.map((a, i) => (
              <div key={a.id} className="relative pl-8 border-l border-slate-800 pb-2 animate-in slide-in-from-right duration-500">
                <div className={`absolute -left-[6px] top-1.5 w-3 h-3 rounded-full border-2 border-[#0d1117] transition-all duration-300 ${
                  i === 0 ? 'bg-cyan-500 scale-125 shadow-[0_0_10px_rgba(6,182,212,0.6)]' : 'bg-slate-700'
                }`}></div>
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded tracking-tighter uppercase ${
                    a.phase === AgentStatus.ACTING ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                    a.phase === AgentStatus.VERIFYING ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 
                    a.phase === AgentStatus.REASONING ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' : 'bg-slate-800/50 text-slate-500'
                  }`}>{a.phase}</span>
                  <span className="text-[10px] text-slate-600 mono font-bold">{a.timestamp}</span>
                </div>
                <p className="text-xs text-slate-100 font-semibold leading-relaxed group-hover:text-white transition-colors">{a.decision}</p>
                {a.phase === AgentStatus.REASONING && (
                  <div className="mt-3 flex space-x-1">
                    <div className="h-1 flex-1 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 w-[94%] animate-pulse"></div>
                    </div>
                    <span className="text-[8px] mono text-slate-600">INFERENCE_STABLE</span>
                  </div>
                )}
              </div>
            ))}
            {actions.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-10">
                <svg className="w-24 h-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86 1.412l-1.854 1.483a4.182 4.182 0 01-2.73 1.007H6.511a2 2 0 01-1.414-.586l-2.122-2.121a2 2 0 01-.586-1.414V9.243a2 2 0 01.586-1.414L5.097 5.707a2 2 0 011.414-.586h2.592c.94 0 1.842.339 2.54 0.954l1.854 1.625a6 6 0 003.86 1.412l2.387-.477c.365-.073.74-.035 1.08.11l1.27.54a2 2 0 011.129 1.815v2.857a2 2 0 01-1.128 1.815l-1.27.54z" />
                </svg>
                <span className="text-sm font-black tracking-[0.4em] uppercase">Ready</span>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Futuristic Status Bar */}
      <footer className="h-9 border-t border-slate-800/60 bg-[#0d1117] px-6 flex items-center justify-between text-[10px] text-slate-500 uppercase font-black tracking-[0.25em] mono">
        <div className="flex space-x-8 items-center">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-emerald-500/80">Gemini-3-Pro-V3</span>
          </div>
          <span className="text-slate-800 text-lg">|</span>
          <div className="flex items-center space-x-2">
            <span className="text-slate-400">Context Window:</span>
            <span className="text-cyan-500">2M Tokens</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-3">
            <span className="text-slate-600">Region:</span>
            <span className="text-slate-300">CRONOS-HACK-MAIN</span>
          </div>
          <div className="flex items-center space-x-3 group cursor-pointer">
            <span className="text-slate-600 group-hover:text-cyan-400 transition-colors">Safety Protocol:</span>
            <span className="text-emerald-500 font-bold border border-emerald-500/20 px-2 py-0.5 rounded bg-emerald-500/5">Active</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
