import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

export default function SolutionsOverview() {
  const solutions = [
    { name: 'Physical AI', path: '/solutions/physical-ai', desc: 'Embodied foundation models for autonomous multi-modal robotics and manipulators.' },
    { name: 'Smart Factory', path: '/solutions/smart-factory', desc: 'Self-optimizing manufacturing lines with real-time adaptive machine control.' },
    { name: 'AI Quality Inspection', path: '/solutions/ai-quality-inspection', desc: 'Sub-micron defect detection at line speed with continuous neural learning.' },
    { name: 'Predictive Operations', path: '/solutions/predictive-operations', desc: 'Zero-downtime industrial infrastructure monitoring and automated intervention.' },
    { name: 'Worker Safety', path: '/solutions/worker-safety', desc: 'Proactive hazard prevention and ergonomic intelligence in heavy industrial plants.' },
    { name: 'Autonomous Material Movement', path: '/solutions/autonomous-material-movement', desc: 'Intelligent AMR/AGV routing for zero-latency facility logistics.' },
    { name: 'Energy Intelligence', path: '/solutions/energy-intelligence', desc: 'Grid load forecasting and dynamic power optimization for smart industrial campuses.' }
  ];

  return (
    <div data-testid="solutions-overview-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Enterprise Impact</span>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight">OJAS Solutions</h1>
        <p className="text-gray-300 text-lg">
          Transforming heavy industry, manufacturing, and autonomous logistics through physical AI and real-time intelligence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {solutions.map((s, idx) => (
          <Link
            key={s.path}
            to={s.path}
            data-testid={`solution-card-${idx}`}
            className="group p-8 rounded-2xl bg-[#0A0E17]/90 border border-white/10 hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">{s.name}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
            </div>
            <div className="pt-6 flex items-center gap-2 text-xs font-semibold text-cyan-400 tracking-wider uppercase">
              Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
