import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { TalkToOjasButton } from "@/components/ContactDialog";

export default function PlatformDetail() {
  const { platformName } = useParams();
  const formattedName = platformName ? platformName.charAt(0).toUpperCase() + platformName.slice(1) : 'Platform';

  return (
    <div data-testid="platform-detail-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div>
        <Link to="/platforms" data-testid="back-to-platforms" className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to All Platforms
        </Link>
        <div className="space-y-4">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">OJAS Platform Module</span>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">OJAS {formattedName}</h1>
          <p className="text-gray-300 text-lg max-w-2xl leading-relaxed">
            Enterprise-grade infrastructure delivering sub-millisecond telemetry, robust security, and seamless hardware-agnostic integration for {formattedName.toLowerCase()} operations.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-8 rounded-3xl bg-[#0A0E17] border border-white/10 space-y-6">
          <h3 className="text-2xl font-bold text-white">Architecture & Capabilities</h3>
          <p className="text-gray-300 leading-relaxed">
            The OJAS {formattedName} module integrates directly into existing industrial and robotic workflows, providing continuous real-time synchronization across distributed edge clusters and centralized H100 GPU nodes.
          </p>
          <div className="space-y-4 pt-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-semibold">Sub-millisecond processing</h4>
                <p className="text-sm text-gray-400">Optimized neural algorithms running directly on hardware accelerators.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-semibold">Hardware Agnostic Mesh</h4>
                <p className="text-sm text-gray-400">Fully compatible with humanoid platforms, AMRs, and industrial actuators.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-semibold">Enterprise Security & Compliance</h4>
                <p className="text-sm text-gray-400">End-to-end encryption with zero-trust device verification protocols.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-[#0A0E17] border border-cyan-500/30 flex flex-col justify-between space-y-6 shadow-[0_0_30px_rgba(0,240,255,0.05)]">
          <div className="space-y-4">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Deployment Ready</span>
            <h4 className="text-xl font-bold text-white">Deploy {formattedName} Today</h4>
            <p className="text-sm text-gray-400">Schedule an engineering walkthrough and live sandbox demonstration.</p>
          </div>
          <TalkToOjasButton
            testId="platform-talk-to-ojas"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-center flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)]"
          >
            Talk to OJAS <ArrowRight className="w-4 h-4" />
          </TalkToOjasButton>
        </div>
      </div>
    </div>
  );
}
