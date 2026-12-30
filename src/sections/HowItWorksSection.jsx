import { ArrowRight, Sliders, Info, Clock, ShieldAlert, Bell, HardDrive } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FadeInSection } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';

const workflowSteps = [
  {
    step: '01',
    title: 'Intestinal Acoustic Activity',
    detail: 'Physiological bowel contractions generate subtle internal acoustic events.',
  },
  {
    step: '02',
    title: 'Tissue Propagation',
    detail: 'Acoustic waves travel through abdominal tissue toward the skin surface.',
  },
  {
    step: '03',
    title: 'Piezo Sensor',
    detail: 'Surface piezo element converts micro-vibrations into an electrical signal.',
  },
  {
    step: '04',
    title: 'Signal Acquisition',
    detail: 'Analog front-end conditions and digitizes the waveform in duty-cycled windows for analysis.',
  },
  {
    step: '05',
    title: 'Signal Processing',
    detail: 'Bandpass filtering isolates the 200–1000 Hz bowel sound band and suppresses heartbeat, breathing, speech, and ambient pump noise.',
  },
  {
    step: '06',
    title: 'Activity Index',
    detail: 'Processed acoustic features map to a structured 0–100 Activity Index (conceptual/simulated metric; not a clinically validated threshold).',
  },
  {
    step: '07',
    title: 'Ward Dashboard',
    detail: 'Summarized trends and alerts are sent via low-power BLE to a bedside/ward relay and displayed on a ward monitoring interface.',
  },
];

const operationalProtocols = [
  {
    icon: Clock,
    title: 'Duty Cycle',
    detail: '2 min listening / 8 min sleeping (~5-day single-use coin cell)',
  },
  {
    icon: ShieldAlert,
    title: 'Contact-Loss Safety',
    detail: 'Detached pod flags a fault—never misread as a quiet bowel',
  },
  {
    icon: Bell,
    title: 'Alert Rule',
    detail: 'Low-activity alert fires only after 3 consecutive valid low windows',
  },
  {
    icon: HardDrive,
    title: 'Offline Buffer',
    detail: '24-hour onboard memory',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeader
            eyebrow="How It Works"
            title="Technology Behind Peristal"
            description="A seven-stage conceptual signal pipeline from abdominal acoustic sensing to structured ward-level visualization."
          />
        </FadeInSection>

        {/* 7-Step Technical Workflow */}
        <FadeInSection delay={0.08} className="mt-12">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            {workflowSteps.map((item, idx) => (
              <div key={item.step} className="relative flex flex-col">
                <div className="flex-1 rounded-2xl border border-[#102D46]/12 bg-[#F5F8FA] p-4 shadow-2xs transition-colors hover:border-[#147D83]/40">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#147D83]">
                      {item.step}
                    </span>
                    {idx < workflowSteps.length - 1 && (
                      <ArrowRight className="hidden lg:block h-3.5 w-3.5 text-[#54B9B0]" />
                    )}
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-[#102D46] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>

        {/* Operational Parameters & Protocols Strip */}
        <FadeInSection delay={0.12} className="mt-10">
          <div className="rounded-2xl border border-[#0F7B78]/30 bg-[#0F2942] p-5 sm:p-6 text-white shadow-sm">
            <div className="text-center mb-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#2EC4B6]">
                Operational Parameters &amp; Protocols
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {operationalProtocols.map((proto) => {
                const Icon = proto.icon;
                return (
                  <div
                    key={proto.title}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#2EC4B6] mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-white">{proto.title}</div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                        {proto.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeInSection>

        {/* Simulation Configuration vs Physical Specs Distinction */}
        <FadeInSection delay={0.14} className="mt-6">
          <div className="rounded-2xl border border-[#102D46]/12 bg-[#102D46] p-6 sm:p-8 text-white shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/12 pb-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#54B9B0]/15 text-[#54B9B0]">
                  <Sliders className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Software Simulation Configuration
                  </h3>
                  <p className="text-xs text-slate-300">
                    Parameters currently modeled in the Peristal software simulation
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-[#54B9B0]/15 px-3 py-1 text-xs font-semibold text-[#54B9B0] border border-[#54B9B0]/30">
                <Info className="h-3.5 w-3.5" />
                Simulation Parameters (Not Verified Hardware Specs)
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {siteConfig.simulationParameters.map((param) => (
                <div
                  key={param.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="text-xs font-medium text-slate-300">
                    {param.label}
                  </div>
                  <div className="mt-1.5 font-mono text-xl font-bold text-[#54B9B0]">
                    {param.value}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-400">
                    {param.note}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
