import { CheckCircle2, CircleDashed, Terminal, ArrowRight } from 'lucide-react';
import { FadeInSection } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';

const currentDevelopment = [
  'Software simulation developed.',
  'Synthetic acoustic signal generation.',
  'Signal processing pipeline.',
  'Activity Index calculation.',
  'Simulated BLE communication and offline buffering.',
  'Contact-loss and battery scenarios.',
  'Conceptual 3D pod design.',
  '14/14 reported automated software self-tests passed.',
];

const futureRoadmap = [
  {
    phase: 'Phase 1',
    title: 'Physical Prototype Development',
    detail:
      'Fabricate initial benchtop hardware incorporating piezo sensing and housing. Target: ~$5,000–$10,000 in non-dilutive seed funding (student grants, maker-space support) to fabricate and bench-test the first pods.',
  },
  {
    phase: 'Phase 2',
    title: 'Sensor and Signal Acquisition Testing',
    detail: 'Evaluate physical acoustic coupling, noise floor, and analog front-end behavior.',
  },
  {
    phase: 'Phase 3',
    title: 'Engineering and Power Validation',
    detail: 'Assess battery life, wireless telemetry reliability, and enclosure durability.',
  },
  {
    phase: 'Phase 4',
    title: 'Research and Clinical Collaboration',
    detail: 'Engage with medical advisors and research partners to refine study protocols.',
  },
  {
    phase: 'Phase 5',
    title: 'Appropriate Clinical Evaluation',
    detail: 'Pursue structured, ethically approved validation studies before any clinical claims.',
  },
];

export function ValidationSection() {
  return (
    <section
      id="validation"
      className="py-20 sm:py-28 bg-[#F5F8FA] border-y border-[#102D46]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeader
            eyebrow="Validation & Roadmap"
            title="From Simulation to Future Validation"
            description="A transparent distinction between completed software-development milestones and planned physical engineering and clinical evaluation stages."
          />
        </FadeInSection>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* A. Current Development */}
          <FadeInSection delay={0.06}>
            <div className="h-full rounded-2xl border border-[#147D83]/25 bg-white p-7 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <Terminal className="h-5 w-5 text-[#147D83]" />
                  <h3 className="text-xl font-bold text-[#102D46]">
                    A. Current Development
                  </h3>
                </div>
                <span className="rounded-full bg-[#147D83]/12 px-3 py-1 text-xs font-semibold text-[#147D83]">
                  Software-Development Achievements
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                The milestones below represent software simulation and conceptual design
                work—not physical hardware testing or clinical validation.
              </p>

              <ul className="mt-5 space-y-3">
                {currentDevelopment.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#147D83] mt-0.5" />
                    <span className="text-sm font-medium text-[#102D46]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInSection>

          {/* B. Future Roadmap */}
          <FadeInSection delay={0.12}>
            <div className="h-full rounded-2xl border border-[#102D46]/12 bg-white p-7 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <ArrowRight className="h-5 w-5 text-[#102D46]" />
                  <h3 className="text-xl font-bold text-[#102D46]">
                    B. Future Roadmap
                  </h3>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  Planned Stages
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                Upcoming engineering, laboratory, and collaborative clinical milestones
                required to evaluate real-world feasibility.
              </p>

              <ol className="mt-5 space-y-4">
                {futureRoadmap.map((stage, idx) => (
                  <li
                    key={stage.title}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-[#F5F8FA] p-3.5"
                  >
                    <CircleDashed className="h-5 w-5 shrink-0 text-slate-400 mt-0.5" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase text-[#147D83]">
                          {idx + 1}. {stage.phase}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-[#102D46]">
                        {stage.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {stage.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </FadeInSection>
        </div>

        {/* Funding & Next Steps — Phase 1 Seed Plan */}
        <FadeInSection delay={0.14} className="mt-8">
          <div className="rounded-2xl border border-[#0F7B78]/25 bg-white p-6 sm:p-7 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-[#0F2942]">
                  Funding &amp; Next Steps — Phase 1 Seed Plan (~$5,000–$10,000)
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Non-dilutive grants, maker-space support, and pitch competitions to build and bench-test the first physical pods.
                </p>
              </div>
              <span className="rounded-full bg-[#0F7B78]/10 px-3 py-1 text-xs font-semibold text-[#0F7B78]">
                Planned Seed Allocation
              </span>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-100 bg-[#F3F8F9] p-4">
                <div className="text-xs font-bold text-[#0F2942]">Hardware &amp; Fabrication</div>
                <div className="mt-1 font-mono text-sm font-bold text-[#0F7B78]">~$2,500</div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Pod shells, piezo sensors, BLE boards, coin cells, and adhesives.
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-[#F3F8F9] p-4">
                <div className="text-xs font-bold text-[#0F2942]">Bench &amp; Acoustic Testing</div>
                <div className="mt-1 font-mono text-sm font-bold text-[#0F7B78]">~$2,000</div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Test gel pad rig, speaker calibration, and waveform recording tools.
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-[#F3F8F9] p-4">
                <div className="text-xs font-bold text-[#0F2942]">IP &amp; Clinical Advisory</div>
                <div className="mt-1 font-mono text-sm font-bold text-[#0F7B78]">~$1,500–$3,000</div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  Provisional patent preparation, mentor review, and clinical advisory.
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-[#F3F8F9] p-4">
                <div className="text-xs font-bold text-[#0F2942]">Post-Bench Funding</div>
                <div className="mt-1 font-mono text-sm font-bold text-[#0F2942]">SBIR / STTR &amp; Angel</div>
                <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                  SBIR/STTR-style grants and angel seed funding for regulatory pathways and pilot hospital studies.
                </p>
              </div>
            </div>

            <p className="mt-4 text-[11px] text-slate-500">
              Note: Remaining buffer covers shipping, taxes, and spare consumables.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
