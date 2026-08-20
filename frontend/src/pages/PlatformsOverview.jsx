import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Layers, Sparkles } from 'lucide-react';

export default function PlatformsOverview() {
  const platforms = [
    { name: 'Connect', path: '/platforms/connect', desc: 'Real-time telemetry and ultra-low latency mesh networking for distributed robotics.' },
    { name: 'Vision', path: '/platforms/vision', desc: 'Spatial intelligence and neural camera pipelines for sub-millisecond hazard detection.' },
    { name: 'Insight', path: '/platforms/insight', desc: 'Predictive analytics and behavioral modeling engine for industrial workforces.' },
    { name: 'Predict', path: '/platforms/predict', desc: 'Autonomous failure prevention system forecasting mechanical anomalies before occurrence.' },
    { name: 'Twin', path: '/platforms/twin', desc: 'High-fidelity digital twin simulation environments powered by real-world telemetry.' },
    { name: 'Edge', path: '/platforms/edge', desc: 'Sub-millisecond on-device neural processing clusters for hardware-agnostic nodes.' },
    { name: 'Fleet', path: '/platforms/fleet', desc: 'Swarm orchestration and multi-agent routing for autonomous guided vehicles.' }
  ];

  return (
    <div data-testid="platforms-overview-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Autonomous Infrastructure</span>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">OJAS Platforms</h1>
        <p className="text-gray-300 text-lg">
          The comprehensive modular stack powering physical AI, humanoid training, and distributed edge intelligence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {platforms.map((p, idx) => (
          <Link
            key={p.path}
            to={p.path}
            data-testid={`platform-card-${idx}`}
            className="group p-8 rounded-2xl bg-[#0A0E17]/90 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">{p.name}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{p.desc}</p>
            </div>
            <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
              Explore {p.name} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
