
export enum AgentStatus {
  IDLE = 'IDLE',
  OBSERVING = 'OBSERVING',
  REASONING = 'REASONING',
  PLANNING = 'PLANNING',
  ACTING = 'ACTING',
  VERIFYING = 'VERIFYING',
  REFLECTING = 'REFLECTING',
  RECOVERING = 'RECOVERING'
}

export interface LogEntry {
  id: string;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'SYSTEM' | 'SUCCESS';
  message: string;
  module?: string;
}

export interface ActionLog {
  id: string;
  cycleId: string;
  phase: AgentStatus;
  decision: string;
  timestamp: string;
  data?: any;
}

export interface SystemMetric {
  name: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  status: 'healthy' | 'warning' | 'critical';
}

export interface NeuralMemory {
  id: string;
  pattern: string;
  solution: string;
  confidence: number;
  timestamp: string;
}

export interface CodeFile {
  path: string;
  content: string;
  language: string;
}
