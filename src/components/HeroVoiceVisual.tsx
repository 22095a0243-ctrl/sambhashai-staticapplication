import React from 'react';
import { PhoneCall, CheckCircle2, Clock, Sparkles } from 'lucide-react';

export const HeroVoiceVisual: React.FC = () => {
  const bars = [35, 65, 90, 50, 80, 95, 60, 40, 75, 88, 55, 70, 45, 85, 60, 40];

  return (
    <div className="relative rounded-2xl border border-slate-200/90 bg-navy-950 p-4 sm:p-6 text-white shadow-elevated overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-brand-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-0 h-48 w-48 rounded-full bg-brand-400/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Header bar */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/20 text-brand-400">
            <PhoneCall className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs font-semibold text-white">AI Voice Agent Flow</div>
            <div className="text-[11px] text-slate-400">Multilingual Voice Experience</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300">
          Concept Preview
        </span>
      </div>

      {/* Waveform Visualizer */}
      <div className="relative my-5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-5">
        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-brand-200">
            <Sparkles className="h-3.5 w-3.5 text-brand-400" />
            Natural Voice Dialogue
          </span>
          <span className="font-mono text-slate-400">Sample Flow</span>
        </div>
        <div className="flex h-12 items-center justify-center gap-1.5" aria-hidden="true">
          {bars.map((height, idx) => (
            <span
              key={idx}
              className="voice-bar w-1.5 rounded-full bg-gradient-to-t from-brand-500 to-brand-400"
              style={{
                height: `${height}%`,
                animationDelay: `${idx * 90}ms`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Sample Conversation Flow */}
      <div className="relative space-y-2.5 text-xs">
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <div className="mb-1 flex items-center justify-between text-[11px] text-slate-400">
            <span className="font-semibold text-brand-200">SambhashAI Agent</span>
            <span>Greeting</span>
          </div>
          <p className="text-slate-200 leading-relaxed">
            &ldquo;Hello, thank you for calling. How may I assist you with your appointment or enquiry today?&rdquo;
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
          <div className="mb-1 flex items-center justify-between text-[11px] text-slate-400">
            <span className="font-semibold text-slate-300">Caller</span>
            <span>Enquiry</span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            &ldquo;I would like to schedule a consultation for tomorrow morning.&rdquo;
          </p>
        </div>
      </div>

      {/* Outcome Footer */}
      <div className="relative mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-3.5 text-[11px]">
        <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-2 text-slate-300">
          <CheckCircle2 className="h-3.5 w-3.5 text-brand-400 shrink-0" />
          <span className="truncate">Intent Captured</span>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-2 text-slate-300">
          <Clock className="h-3.5 w-3.5 text-brand-400 shrink-0" />
          <span className="truncate">Follow-up Logged</span>
        </div>
      </div>
    </div>
  );
};
