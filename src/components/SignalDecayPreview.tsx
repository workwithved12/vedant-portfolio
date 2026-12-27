"use client";
import { motion } from 'framer-motion';
import { Activity, Globe, Network, ShieldAlert, TrendingUp } from 'lucide-react';

const NODES = [
  { id: 'na', x: 22, y: 34, label: 'NA', color: '#22d3ee' },
  { id: 'eu', x: 49, y: 27, label: 'EU', color: '#60a5fa' },
  { id: 'mena', x: 56, y: 46, label: 'MENA', color: '#a78bfa' },
  { id: 'sa', x: 31, y: 66, label: 'SA', color: '#38bdf8' },
  { id: 'apac', x: 77, y: 42, label: 'APAC', color: '#22d3ee' },
  { id: 'af', x: 51, y: 62, label: 'AF', color: '#818cf8' },
];

const EDGES = [
  ['na', 'eu'],
  ['eu', 'mena'],
  ['eu', 'af'],
  ['mena', 'apac'],
  ['na', 'sa'],
  ['sa', 'af'],
  ['af', 'apac'],
];

export const SignalDecayPreview = () => {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-white/15 bg-[#060B1E]/90 p-5 sm:p-6 shadow-[0_20px_50px_rgba(6,182,212,0.12)]">
      {/* Top atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl"
      />

      {/* Top status bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300">
            SIGNALDECAY · EARLY WARNING ENGINE
          </span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-widest text-slate-400">
          GLOBAL TELEMETRY
        </span>
      </div>

      {/* Main visual grid: Network map + Statistical signal */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
        {/* Left: Animated Global Network Graph */}
        <div className="sm:col-span-7 relative rounded-xl border border-white/10 bg-white/[0.02] p-3 min-h-[175px] overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-slate-300">
              <Globe size={11} className="text-cyan-400" />
              REGIONAL RISK TOPOLOGY
            </span>
            <span className="font-mono text-[9px] text-slate-400">NetworkX</span>
          </div>

          <svg viewBox="0 0 100 80" className="w-full h-36 overflow-visible">
            {/* Subtle grid lines */}
            <line x1="0" y1="40" x2="100" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
            <line x1="50" y1="0" x2="50" y2="80" stroke="rgba(255,255,255,0.05)" strokeWidth="0.4" strokeDasharray="1.5 1.5" />

            {/* Network edges */}
            {EDGES.map(([fromId, toId], idx) => {
              const from = NODES.find((n) => n.id === fromId)!;
              const to = NODES.find((n) => n.id === toId)!;
              return (
                <motion.line
                  key={`${fromId}-${toId}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke="rgba(56, 189, 248, 0.35)"
                  strokeWidth="0.55"
                  initial={{ pathLength: 0.3, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3.5, delay: idx * 0.25, repeat: Infinity, ease: 'easeInOut' }}
                />
              );
            })}

            {/* Regional nodes */}
            {NODES.map((node, idx) => (
              <g key={node.id}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r="4.2"
                  fill={node.color}
                  fillOpacity="0.16"
                  animate={{ r: [4.2, 6.2, 4.2], opacity: [0.2, 0.55, 0.2] }}
                  transition={{ duration: 3, delay: idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                />
                <circle cx={node.x} cy={node.y} r="1.7" fill={node.color} />
                <text
                  x={node.x}
                  y={node.y - 3.6}
                  textAnchor="middle"
                  fill="rgba(226,232,240,0.85)"
                  fontSize="3.4"
                  fontFamily="monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Right: Anomaly & Changepoint Signal */}
        <div className="sm:col-span-5 flex flex-col justify-between gap-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-slate-300">
                <Activity size={11} className="text-violet-400" />
                ANOMALY &amp; CHANGEPOINT
              </span>
              <span className="font-mono text-[9px] text-cyan-300">SciPy</span>
            </div>

            <svg viewBox="0 0 120 44" className="w-full h-14 overflow-visible">
              <defs>
                <linearGradient id="sd-spark" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="55%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#a78bfa" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 2 32 Q 16 28, 28 30 T 52 24 T 74 12 T 96 18 T 118 8"
                fill="none"
                stroke="url(#sd-spark)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0.2 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.2, ease: 'easeOut' }}
              />
              {/* Changepoint marker */}
              <line x1="74" y1="4" x2="74" y2="40" stroke="rgba(167,139,250,0.45)" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx="74" cy="12" r="2.6" fill="#a78bfa" />
            </svg>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-2.5">
              <div className="flex items-center gap-1 text-cyan-300 mb-1">
                <ShieldAlert size={11} />
                <span className="font-mono text-[8px] uppercase tracking-wider">Risk Index</span>
              </div>
              <div className="text-[11px] font-semibold text-white">Composite</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-2.5">
              <div className="flex items-center gap-1 text-blue-300 mb-1">
                <TrendingUp size={11} />
                <span className="font-mono text-[8px] uppercase tracking-wider">Indicators</span>
              </div>
              <div className="text-[11px] font-semibold text-white">Multi-Region</div>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-slate-300">
              <Network size={11} className="text-cyan-400" />
              Epistemic Policy
            </span>
            <span className="font-mono text-[8px] uppercase tracking-wider text-slate-400">
              Signal ≠ Causation
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
