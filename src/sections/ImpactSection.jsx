import { HeartHandshake, UserPlus, Building2, Mail, ArrowUpRight, Play } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FadeInSection, HoverCard } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';

const impactCards = [
  {
    icon: HeartHandshake,
    title: 'For Patients',
    description:
      'Potentially more structured monitoring insights during postoperative recovery.',
  },
  {
    icon: UserPlus,
    title: 'For Healthcare Professionals',
    description:
      'Potential access to additional activity trends for review, subject to future validation.',
  },
  {
    icon: Building2,
    title: 'For Healthcare Systems',
    description:
      'A potential additional approach to postoperative monitoring if feasibility and clinical value are established.',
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

        {/* Future Vision & Contact Placeholder */}
        <FadeInSection delay={0.1} className="mt-14">
          <div className="grid gap-8 rounded-2xl border border-[#102D46]/10 bg-[#F5F8FA] p-7 sm:p-9 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-xl font-bold text-[#102D46]">
                Looking Ahead
              </h3>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                Our long-term goal is to bridge early acoustic signal modeling with
                rigorous engineering and clinical collaboration—ensuring every step
                from benchtop prototype to bedside evaluation is guided by scientific
                integrity and patient safety.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#102D46]/10 bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#102D46]">
                <Mail className="h-4 w-4 text-[#147D83]" />
                <span>Contact Information (Placeholder)</span>
              </div>
              <dl className="mt-3 space-y-2 text-xs text-slate-600">
                <div>
                  <dt className="font-semibold text-[#102D46]">Competition:</dt>
                  <dd>{siteConfig.contact.competitionTrack}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#102D46]">Team Email:</dt>
                  <dd className="font-mono text-slate-500">
                    {siteConfig.contact.emailPlaceholder}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#102D46]">Location:</dt>
                  <dd className="text-slate-500">
                    {siteConfig.contact.locationPlaceholder}
                  </dd>
                </div>
              </dl>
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
