import React from 'react';
import {
  Bot,
  PhoneIncoming,
  PhoneOutgoing,
  Megaphone,
  SlidersHorizontal,
  BarChart3,
  Repeat,
  Workflow,
} from 'lucide-react';

export const FeatureVisual: React.FC<{ index: number }> = ({ index }) => {
  switch (index) {
    case 0: // AI Voice Agents
      return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <Bot className="h-3.5 w-3.5 text-brand-500" />
              Voice Agent Persona
            </span>
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
              Active
            </span>
          </div>
          <div className="flex items-center gap-1 pt-1" aria-hidden="true">
            {[40, 75, 55, 90, 65, 80, 45, 70, 50].map((h, i) => (
              <span
                key={i}
                className="h-4 w-1.5 rounded-full bg-brand-500/75"
                style={{ height: `${Math.max(6, Math.round((h / 100) * 20))}px` }}
              />
            ))}
          </div>
        </div>
      );
    case 1: // Inbound Calling
      return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <PhoneIncoming className="h-3.5 w-3.5 text-brand-500" />
              Incoming Enquiry
            </span>
            <span className="text-[10px] text-slate-500">Auto-routed</span>
          </div>
          <div className="rounded-lg bg-white px-2.5 py-1.5 border border-slate-200/70 text-[11px] text-slate-600">
            Answered &rarr; Intent captured &rarr; Ticket logged
          </div>
        </div>
      );
    case 2: // Outbound Calling
      return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <PhoneOutgoing className="h-3.5 w-3.5 text-brand-500" />
              Scheduled Reminder
            </span>
            <span className="text-[10px] text-brand-600 font-medium">Queued</span>
          </div>
          <div className="rounded-lg bg-white px-2.5 py-1.5 border border-slate-200/70 text-[11px] text-slate-600">
            Appointment confirmation &amp; callback option
          </div>
        </div>
      );
    case 3: // Bulk Calling
      return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <Megaphone className="h-3.5 w-3.5 text-brand-500" />
              Campaign Batch
            </span>
            <span className="text-[10px] text-slate-500">Paced</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
            <div className="h-full w-2/3 rounded-full bg-brand-500" />
          </div>
        </div>
      );
    case 4: // Smart Call Management
      return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <SlidersHorizontal className="h-3.5 w-3.5 text-brand-500" />
              Call Status Log
            </span>
            <span className="text-[10px] text-emerald-700 font-medium">Tracked</span>
          </div>
          <div className="flex gap-1.5 text-[10px]">
            <span className="rounded bg-white px-2 py-0.5 border border-slate-200 text-slate-700">Completed</span>
            <span className="rounded bg-white px-2 py-0.5 border border-slate-200 text-slate-700">Follow-up</span>
          </div>
        </div>
      );
    case 5: // Conversation Analytics
      return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <BarChart3 className="h-3.5 w-3.5 text-brand-500" />
              Outcome Insights
            </span>
          </div>
          <div className="flex items-end gap-1.5 h-6" aria-hidden="true">
            {[45, 70, 55, 85, 75, 95].map((h, i) => (
              <div key={i} className="w-3 rounded-t bg-brand-500/80" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      );
    case 6: // Automated Follow-ups
      return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <Repeat className="h-3.5 w-3.5 text-brand-500" />
              Follow-up Trigger
            </span>
            <span className="text-[10px] text-brand-600 font-medium">Automated</span>
          </div>
          <div className="rounded-lg bg-white px-2.5 py-1.5 border border-slate-200/70 text-[11px] text-slate-600">
            Missed call &rarr; Scheduled callback
          </div>
        </div>
      );
    default: // Business Communication Workflows
      return (
        <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-semibold text-navy-900">
              <Workflow className="h-3.5 w-3.5 text-brand-500" />
              Workflow Builder
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-slate-600">
            <span className="rounded bg-white px-2 py-0.5 border border-slate-200">Trigger</span>
            <span>&rarr;</span>
            <span className="rounded bg-white px-2 py-0.5 border border-slate-200">Voice</span>
            <span>&rarr;</span>
            <span className="rounded bg-white px-2 py-0.5 border border-slate-200">Action</span>
          </div>
        </div>
      );
  }
};
