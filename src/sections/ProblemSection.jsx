import { Activity, Stethoscope, Clock } from 'lucide-react';
import { FadeInSection, HoverCard } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';

const problemCards = [
  {
    icon: Activity,
    title: 'Monitoring Challenges',
    description:
      'Following abdominal or pelvic surgery, up to 1 in 5 patients can develop postoperative ileus, where normal bowel motility temporarily slows or pauses. Tracking when normal activity resumes is an important part of postoperative care, yet continuous non-invasive monitoring options remain limited.',
  },
  {
    icon: Stethoscope,
    title: 'Clinical Observation',
    description:
      'Conventional bedside assessment often relies on intermittent stethoscope checks lasting only seconds a day and patient-reported symptoms, which can vary across observation intervals and provide limited longitudinal trend data.',
  },
  {
    icon: Clock,
    title: 'Timely Insights',
    description:
      'Structured, continuous acoustic trend information could help care teams observe recovery patterns more consistently. While existing FDA-cleared systems like AbStats exist, Peristal explores a zero-capital, single-use disposable pod designed to fit standard ward supply budgets.',
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeader
            eyebrow="The Problem"
            title="Postoperative Recovery Needs Better Monitoring Insights."
            description="Understanding when bowel function stabilizes after surgery is central to recovery planning, nutrition timing, and discharge readiness—yet routine tracking often lacks continuous, structured acoustic data."
          />
        </FadeInSection>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {problemCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <FadeInSection key={card.title} delay={index * 0.08}>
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
      </div>
    </section>
  );
}
