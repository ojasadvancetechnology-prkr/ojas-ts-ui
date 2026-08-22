import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { TalkToOjasButton } from "@/components/ContactDialog";

export default function SolutionDetail() {
  const { solutionName } = useParams();
  const formattedName = solutionName ? solutionName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') : 'Solution';

  return (
    <div data-testid="solution-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div>
        <Link to="/solutions" data-testid="back-to-solutions" className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to All Solutions
        </Link>
        <div className="space-y-4">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">OJAS Industry Solution</span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">{formattedName}</h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            Advanced physical AI deployment designed specifically for {formattedName.toLowerCase()}, eliminating downtime and maximizing autonomous throughput.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-8 rounded-3xl bg-[#0A0E17] border border-white/10 space-y-6">
          <h3 className="text-2xl font-bold text-white">Solution Impact & Deployment</h3>
          <p className="text-gray-300 leading-relaxed">
            OJAS brings world-class foundation models and edge telemetry to {formattedName.toLowerCase()}, enabling autonomous decision-making and real-time self-optimization across enterprise facilities.
          </p>
          <div className="space-y-4 pt-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-semibold">Autonomous Adaptation</h4>
                <p className="text-sm text-gray-400">Continuous neural learning adjusting to dynamic operational environments.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-semibold">Zero Unplanned Downtime</h4>
                <p className="text-sm text-gray-400">Predictive interventions stopping mechanical failures before they occur.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-[#0A0E17] border border-cyan-500/30 flex flex-col justify-between space-y-6 shadow-[0_0_30px_rgba(0,240,255,0.05)]">
          <div className="space-y-4">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Enterprise Rollout</span>
            <h4 className="text-xl font-bold text-white">Deploy {formattedName}</h4>
            <p className="text-sm text-gray-400">Speak with our enterprise solutions architects today.</p>
          </div>
          <TalkToOjasButton
            testId="solution-talk-to-ojas"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-center flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)]"
          >
            Talk to OJAS <ArrowRight className="w-4 h-4" />
          </TalkToOjasButton>
        </div>
      </div>
    </div>
  );
}
