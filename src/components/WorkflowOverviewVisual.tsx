import React from 'react';
import { PhoneCall, Bot, CheckCircle2, ArrowRight } from 'lucide-react';

export const WorkflowOverviewVisual: React.FC = () => {
  const stages = [
    {
      icon: PhoneCall,
      step: '01',
      title: 'Call Trigger',
      description: 'An incoming customer call arrives or an approved outbound reminder is initiated.',
      tags: ['Inbound Enquiry', 'Scheduled Follow-up'],
    },
    {
      icon: Bot,
      step: '02',
      title: 'AI Voice Interaction',
      description: 'The voice agent greets the caller naturally, understands intent, and follows your business script.',
      tags: ['Natural Dialogue', 'Intent Capture'],
    },
    {
      icon: CheckCircle2,
      step: '03',
      title: 'Structured Outcome',
      description: 'Appointments are noted, summaries are organized, and complex requests are routed to your team.',
      tags: ['Call Summary', 'Team Handoff'],
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-card">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            Conceptual Architecture
          </span>
          <h3 className="mt-1 font-display text-lg font-bold text-navy-900">
            How SambhashAI Automates a Business Call
          </h3>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600">
          Platform Concept
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <div
              key={stage.step}
              className="relative flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/60 p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-slate-400">
                    STAGE {stage.step}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-base font-semibold text-navy-900">
                  {stage.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {stage.description}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/60">
                {stage.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 border border-slate-200/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {idx < stages.length - 1 && (
                <div
                  className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-subtle"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
