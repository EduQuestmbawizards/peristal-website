import { HeartHandshake, UserPlus, Building2, ShoppingCart, Tag, TrendingUp, DollarSign, ArrowUpRight, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FadeInSection, HoverCard } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';

const impactCards = [
  {
    icon: HeartHandshake,
    title: 'For Patients',
    description:
      'Comfortable, cable-free postoperative monitoring designed to track bowel recovery quietly beside the surgical dressing without disrupting rest.',
  },
  {
    icon: UserPlus,
    title: 'For Healthcare Professionals',
    description:
      'Ward-wide activity trends and explicit contact-loss alerts designed to help surgical teams see who needs a closer look—with zero charging trays or bedside setup.',
  },
  {
    icon: Building2,
    title: 'For Healthcare Systems',
    description:
      'A zero-capital, single-use disposable model (~$30/pod) built to fit normal ward supply budgets while targeting costly postoperative ileus readmissions.',
  },
];

const unitEconomics = [
  {
    icon: ShoppingCart,
    metric: 'Parts Cost (BOM)',
    value: '~$12.00 / pod',
    note: '6 costed items; single-use, sealed coin cell',
  },
  {
    icon: Tag,
    metric: 'Target Price',
    value: '$30.00 / pod',
    note: 'Fits a normal ward supplies budget',
  },
  {
    icon: TrendingUp,
    metric: 'Gross Margin',
    value: '60%',
    note: '$18.00 gross profit per pod',
  },
  {
    icon: DollarSign,
    metric: 'Capital Cost',
    value: '$0',
    note: 'No reusable charging tray or bedside hardware',
  },
];

export function ImpactSection() {
  return (
    <section id="impact" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeader
            eyebrow="Impact & Future Vision"
            title="Exploring a New Perspective on Postoperative Monitoring"
            description="If future physical testing and clinical evaluation confirm feasibility, a non-invasive disposable acoustic monitoring approach could offer meaningful value across the care continuum."
          />
        </FadeInSection>

        {/* Three Impact Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {impactCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <FadeInSection key={card.title} delay={idx * 0.08}>
                <HoverCard className="h-full rounded-2xl border border-[#102D46]/10 bg-[#F5F8FA] p-7 shadow-2xs transition-shadow hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#147D83]/12 text-[#147D83]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#102D46]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </HoverCard>
              </FadeInSection>
            );
          })}
        </div>

        {/* 4-Stat Strip — Unit Economics */}
        <FadeInSection delay={0.1} className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {unitEconomics.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.metric}
                  className="rounded-2xl border border-[#102D46]/10 bg-white p-5 shadow-2xs"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Icon className="h-4 w-4 text-[#0F7B78]" />
                    <span>{item.metric}</span>
                  </div>
                  <div className="mt-2 font-mono text-2xl font-extrabold text-[#0F2942]">
                    {item.value}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{item.note}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
            On a 400-bed surgical service (~900 abdominal surgery patients/year), avoiding even 1–2 surgical readmissions can typically pay for an entire year&apos;s supply of disposable pods. Note: Our 5-layer single-use pod maps directly to the 6 costed items in the ~$12.00 BOM (electronics board $4.20, adhesive ring $2.30, piezo sensor $2.00, top shell $1.40, coin cell $1.10, and silicone skirt $1.00).
          </p>
        </FadeInSection>

        {/* Future Vision & Phase 1 Seed Plan */}
        <FadeInSection delay={0.12} className="mt-12">
          <div className="grid gap-8 rounded-2xl border border-[#102D46]/10 bg-[#F3F8F9] p-7 sm:p-9 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <h3 className="text-xl font-bold text-[#0F2942]">
                Looking Ahead
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Our long-term goal is to bridge early acoustic signal modeling with
                rigorous engineering and clinical collaboration—ensuring every step
                from benchtop prototype to bedside evaluation is guided by scientific
                integrity and patient safety.
              </p>
            </div>

            <div className="lg:col-span-8">
              <h4 className="text-base font-bold text-[#0F2942]">
                Phase 1 Seed Plan (~$5,000–$10,000)
              </h4>
              <p className="mt-1 text-xs text-slate-600">
                Non-dilutive grants, maker-space support, and pitch competitions to build and bench-test the first physical pods.
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2942]">
                    <span>• Hardware &amp; Fabrication</span>
                    <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-[#0F7B78] border border-[#102D46]/10">
                      ~$2,500
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Pod shells, piezo sensors, BLE boards, coin cells, and adhesives.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2942]">
                    <span>• IP &amp; Clinical Advisory</span>
                    <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-[#0F7B78] border border-[#102D46]/10">
                      ~$1,500–$3,000
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Provisional patent preparation, mentor review, and clinical advisory.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2942]">
                    <span>• Bench &amp; Acoustic Testing</span>
                    <span className="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-[#0F7B78] border border-[#102D46]/10">
                      ~$2,000
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Test gel pad rig, speaker calibration, and waveform recording tools.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2942]">
                    <span>• Phase 2 (Post-Bench)</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    SBIR/STTR-style grants and angel seed funding for regulatory pathways and pilot hospital studies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* Premium Closing CTA */}
        <FadeInSection delay={0.15} className="mt-12">
          <div className="rounded-3xl bg-gradient-to-r from-[#0F2942] via-[#123757] to-[#0F7B78] px-6 py-12 sm:px-12 sm:py-16 text-center text-white shadow-md">
            <span className="inline-block rounded-full bg-[#2EC4B6]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2EC4B6] border border-[#2EC4B6]/30">
              {siteConfig.competitionLabel}
            </span>
            <h3 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Discover the Idea. Explore the Innovation.
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed">
              Interact with the Peristal software simulation to see how synthetic
              intestinal acoustic signals are processed into ward-level monitoring
              trends.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={siteConfig.simulationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2EC4B6] px-7 py-4 text-sm font-bold text-[#0F2942] shadow-sm transition-all hover:bg-white hover:shadow-md"
              >
                Explore Live Simulation
                <ArrowUpRight className="h-4 w-4" />
              </a>
              {siteConfig.videoUrl && (
                <a
                  href={siteConfig.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Watch Innovation Video
                </a>
              )}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
