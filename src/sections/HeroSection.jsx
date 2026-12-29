import { ArrowUpRight, Play, Award, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FadeInSection } from '../components/MotionPrimitives';
import { Pod3DViewer } from '../components/Pod3DViewer';

export function HeroSection() {
  const hasVideo = Boolean(siteConfig.videoUrl);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F8FA] via-white to-white pb-20 sm:pb-28 border-b border-[#102D46]/8"
    >
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#0F2942] via-[#123859] to-[#0F7B78] text-white border-b border-[#2EC4B6]/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 text-center">
          <p className="text-[11px] sm:text-xs md:text-sm font-medium leading-relaxed tracking-wide text-slate-100">
            <span className="font-semibold text-[#2EC4B6]">CuraSense Medical: </span>
            &ldquo;{siteConfig.topBannerText}&rdquo;
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 lg:pt-16">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12">
          {/* Left Column: Copy & CTAs */}
          <FadeInSection className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F7B78]/25 bg-[#0F7B78]/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0F7B78]">
              <Award className="h-3.5 w-3.5" />
              <span>{siteConfig.competitionLabel}</span>
            </div>

            <h1 className="mt-5 sm:mt-6 text-3xl font-extrabold tracking-tight text-[#102D46] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Listening to the Gut. Supporting Better Recovery.
            </h1>

            <p className="mt-4 sm:mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
              A proposed wearable acoustic monitoring concept designed to explore
              postoperative bowel activity through non-invasive signal sensing.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={siteConfig.simulationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0F2942] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0F7B78] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#2EC4B6] focus:ring-offset-2"
              >
                Explore Live Simulation
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {hasVideo ? (
                <a
                  href={siteConfig.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#102D46]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#102D46] shadow-2xs transition-colors hover:border-[#147D83] hover:text-[#147D83]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Watch Innovation Video
                </a>
              ) : (
                siteConfig.showDisabledVideoButton && (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title="Innovation video is not yet deployed"
                    className="inline-flex w-full sm:w-auto cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-medium text-slate-400"
                  >
                    <Play className="h-4 w-4" />
                    Watch Innovation Video
                    <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                      Coming Soon
                    </span>
                  </button>
                )
              )}
            </div>

            {/* Transparent Concept Status Note */}
            <div className="mt-8 flex items-start gap-2.5 rounded-xl border border-[#102D46]/10 bg-[#F5F8FA] p-3.5 text-xs leading-relaxed text-slate-600 max-w-xl">
              <Info className="h-4 w-4 shrink-0 text-[#147D83] mt-0.5" />
              <span>
                <strong>Current Stage:</strong> Software simulation using synthetic data.
                Physical pod manufacturing, sensor testing, and clinical validation are
                planned future stages.
              </span>
            </div>
          </FadeInSection>

          {/* Right Column: Interactive 3D Pod Concept Explorer */}
          <FadeInSection delay={0.12} className="lg:col-span-6">
            <Pod3DViewer />
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
