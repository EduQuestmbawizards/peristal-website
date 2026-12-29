import { useRef, useState } from 'react';
import {
  LayoutDashboard,
  Activity,
  TrendingUp,
  BellRing,
  FlaskConical,
  Box,
  ArrowUpRight,
  AlertCircle,
  Maximize2,
  Monitor,
  Image as ImageIcon,
  Play,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FadeInSection, HoverCard } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';
import { PlaceholderFrame } from '../components/PlaceholderFrame';

const simulationFeatures = [
  {
    icon: LayoutDashboard,
    title: 'Ward View',
    description: 'Overview of simulated patient beds with synthetic Activity Index status.',
  },
  {
    icon: Activity,
    title: 'Live Monitor',
    description: 'Real-time synthetic acoustic waveform and bandpass-filtered signal stream.',
  },
  {
    icon: TrendingUp,
    title: 'Trends',
    description: 'Longitudinal Activity Index progression across simulated recovery intervals.',
  },
  {
    icon: BellRing,
    title: 'Alerts',
    description: 'Simulated notification triggers for low activity, contact loss, or low battery.',
  },
  {
    icon: FlaskConical,
    title: 'Validation Lab',
    description: 'Interactive environment to test synthetic scenarios and software self-checks.',
  },
  {
    icon: Box,
    title: '3D Pod Model',
    description: 'Conceptual 3D visualization of the proposed disposable wearable pod.',
  },
];

export function SimulationSection() {
  const frameRef = useRef(null);
  const [viewMode, setViewMode] = useState(
    typeof navigator !== 'undefined' && !navigator.onLine ? 'fallback' : 'embed'
  );
  const [screenshotMissing, setScreenshotMissing] = useState(false);

  const handleFullscreen = () => {
    if (frameRef.current?.requestFullscreen) {
      frameRef.current.requestFullscreen();
    }
  };

  return (
    <section
      id="simulation"
      className="py-20 sm:py-28 bg-[#F5F8FA] border-y border-[#102D46]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <FadeInSection>
            <SectionHeader
              eyebrow="Interactive Simulation"
              title="Explore the Peristal Simulation"
              description="Experience our software simulation demonstrating the proposed acoustic monitoring workflow."
            />
          </FadeInSection>

          <FadeInSection delay={0.1} className="flex flex-wrap sm:flex-nowrap shrink-0 items-center gap-3">
            <a
              href={siteConfig.simulationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-xl bg-[#147D83] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#102D46] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#147D83] focus:ring-offset-2"
            >
              Explore Live Simulation
              <ArrowUpRight className="h-4 w-4" />
            </a>
            {siteConfig.videoUrl && (
              <a
                href={siteConfig.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-xl border border-[#102D46]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[#102D46] shadow-2xs transition-colors hover:border-[#0F7B78] hover:text-[#0F7B78]"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Innovation Video
              </a>
            )}
          </FadeInSection>
        </div>

        {/* Live Interactive Simulation Embed + Fullscreen + Screenshot Fallback */}
        <FadeInSection delay={0.08} className="mt-10">
          <div
            ref={frameRef}
            className="overflow-hidden rounded-2xl border border-[#102D46]/15 bg-[#090d16] shadow-lg"
          >
            {/* Browser Frame Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0d1527] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 hidden md:inline-block rounded-md bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-slate-300 border border-slate-700/80">
                  {siteConfig.simulationUrl}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Embed vs Screenshot Fallback Toggle */}
                <div className="flex items-center rounded-md border border-slate-700 bg-slate-900 p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setViewMode('embed')}
                    className={`inline-flex items-center gap-1 rounded px-2 py-1 transition-colors ${
                      viewMode === 'embed'
                        ? 'bg-[#147D83] text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Monitor className="h-3 w-3" />
                    Live Embed
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('fallback')}
                    className={`inline-flex items-center gap-1 rounded px-2 py-1 transition-colors ${
                      viewMode === 'fallback'
                        ? 'bg-[#147D83] text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <ImageIcon className="h-3 w-3" />
                    Preview Fallback
                  </button>
                </div>

                {viewMode === 'embed' && (
                  <button
                    type="button"
                    onClick={handleFullscreen}
                    title="View Embed in Fullscreen"
                    className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 border border-slate-700 hover:bg-slate-700 transition-colors"
                  >
                    <Maximize2 className="h-3 w-3" />
                    Fullscreen
                  </button>
                )}

                <a
                  href={siteConfig.simulationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-[#147D83]/20 px-2.5 py-1 text-[11px] font-semibold text-[#54B9B0] border border-[#54B9B0]/30 hover:bg-[#147D83]/35 transition-colors"
                >
                  Open New Tab
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            {viewMode === 'embed' ? (
              <iframe
                src={siteConfig.simulationUrl}
                title="Peristal Live Engineering Simulator"
                loading="lazy"
                onError={() => setViewMode('fallback')}
                className="h-[380px] sm:h-[520px] lg:h-[620px] w-full border-0 bg-[#090d16]"
              />
            ) : (
              <div className="bg-[#F5F8FA] p-4 sm:p-6">
                {!screenshotMissing ? (
                  <div className="overflow-hidden rounded-xl border border-[#102D46]/15 bg-white">
                    <img
                      src="/assets/simulation/dashboard-preview.png"
                      alt="Peristal Simulation Dashboard Preview"
                      onError={() => setScreenshotMissing(true)}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ) : (
                  <PlaceholderFrame
                    title="Peristal Software Simulation — Fallback Preview"
                    subtitle="Place a simulation screenshot at public/assets/simulation/dashboard-preview.png for offline fallback, or click Open New Tab above."
                    assetPath="public/assets/simulation/dashboard-preview.png"
                    variant="simulation"
                    aspectRatio="aspect-[16/9] lg:aspect-[21/9]"
                    badge="Screenshot Fallback"
                    className="bg-white"
                  />
                )}
              </div>
            )}
          </div>
        </FadeInSection>

        {/* 6 Simulation Feature Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {simulationFeatures.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <FadeInSection key={feature.title} delay={idx * 0.05}>
                <HoverCard className="h-full rounded-2xl border border-[#102D46]/10 bg-white p-6 shadow-2xs transition-shadow hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#54B9B0]/15 text-[#147D83]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#102D46]">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </HoverCard>
              </FadeInSection>
            );
          })}
        </div>

        {/* Prominent CTA + Clear Disclaimer */}
        <FadeInSection delay={0.12} className="mt-10">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#147D83]/25 bg-white p-6 sm:p-7 md:flex-row md:items-center shadow-2xs">
            <div className="flex items-start gap-3.5 max-w-2xl">
              <AlertCircle className="h-5 w-5 shrink-0 text-[#147D83] mt-0.5" />
              <p className="text-sm leading-relaxed text-slate-700">
                Peristal is currently demonstrated through a software simulation using
                synthetic data. Physical sensor performance and clinical effectiveness
                have not yet been validated.
              </p>
            </div>

            <a
              href={siteConfig.simulationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#102D46] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#147D83]"
            >
              Explore Live Simulation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
