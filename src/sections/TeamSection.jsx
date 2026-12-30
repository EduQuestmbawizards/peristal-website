import { Compass, Eye, Sparkles, Quote } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { FadeInSection, HoverCard } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';

const teamMembers = [
  {
    id: 'marisa',
    name: 'Marisa Zhao',
    role: 'Chief Product Officer (CPO)',
    photo: '/assets/team/marisa.jpg',
    bio: 'Leads product architecture and human-centered ward design for Peristal, shaping the zero-friction, single-use disposable pod concept, placement ergonomics, and clinical dashboard experience.',
    focus: ['Product Architecture', 'Wearable Pod Design', 'Ward UX'],
  },
  {
    id: 'shreenidhi',
    name: 'Shreenidhi Manthala',
    role: 'Founder & Chief Executive Officer (CEO)',
    photo: '/assets/team/shreenidhi.jpg',
    bio: "Leads CuraSense Medical and Peristal's overall vision, signal-processing architecture, zero-capital business strategy, and Conrad Challenge 2026–2027 innovation roadmap.",
    focus: ['Founder & Strategy', 'Signal Engineering', 'Zero-Capital Model'],
  },
  {
    id: 'pia',
    name: 'Pia Mody',
    role: 'Chief Research Officer (CRO)',
    photo: '/assets/team/pia.jpg',
    bio: 'Leads data analysis, validation planning, and software testing for Peristal—managing simulated trend reporting, running the 14-test software verification suite (non-clinical), and building the 3-minute guided judges demo.',
    focus: ['Data Analysis', 'Validation', 'Software Testing'],
  },
];

const values = [
  'Innovation',
  'Scientific Integrity',
  'Patient-Centered Thinking',
  'Collaboration',
  'Responsible Development',
];

export function TeamSection() {
  return (
    <section id="team" className="py-20 sm:py-28 bg-[#F3F8F9] border-t border-[#102D46]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeader
            eyebrow="OUR TEAM • CuraSense Medical"
            preserveEyebrowCase
            title="Driven by Curiosity. United by Innovation."
            description="Peristal (2026–2027) is the flagship project under CuraSense Medical, founded by Shreenidhi Manthala (Founder & CEO), with Marisa Zhao (CPO) and Pia Mody (CRO)."
          />
        </FadeInSection>

        {/* About Us Quote Banner */}
        <FadeInSection delay={0.05} className="mt-8">
          <div className="rounded-2xl border border-[#0F7B78]/25 bg-gradient-to-r from-[#0F2942] via-[#133757] to-[#0F7B78] p-6 sm:p-8 text-white shadow-sm">
            <div className="flex items-start gap-4">
              <Quote className="h-7 w-7 shrink-0 text-[#2EC4B6] mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#2EC4B6]">
                  About CuraSense Medical &amp; Peristal
                </div>
                <p className="mt-2 text-base sm:text-lg font-medium leading-relaxed text-slate-100">
                  &ldquo;{siteConfig.topBannerText}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* Mission, Vision, Values */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <FadeInSection delay={0.05}>
            <div className="h-full rounded-2xl border border-[#102D46]/10 bg-white p-6">
              <div className="flex items-center gap-2.5 text-[#0F7B78]">
                <Compass className="h-5 w-5" />
                <h3 className="text-base font-bold text-[#0F2942]">Our Mission</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Explore accessible, zero-capital acoustic monitoring concepts that support
                continuous tracking of postoperative bowel recovery.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.1}>
            <div className="h-full rounded-2xl border border-[#102D46]/10 bg-white p-6">
              <div className="flex items-center gap-2.5 text-[#0F7B78]">
                <Eye className="h-5 w-5" />
                <h3 className="text-base font-bold text-[#0F2942]">Our Vision</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Advance the future of postoperative patient monitoring through thoughtful,
                evidence-based healthcare innovation.
              </p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.15}>
            <div className="h-full rounded-2xl border border-[#102D46]/10 bg-white p-6">
              <div className="flex items-center gap-2.5 text-[#0F7B78]">
                <Sparkles className="h-5 w-5" />
                <h3 className="text-base font-bold text-[#0F2942]">Core Values</h3>
              </div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {values.map((val) => (
                  <li
                    key={val}
                    className="rounded-lg border border-[#0F7B78]/20 bg-[#F3F8F9] px-3 py-1.5 text-xs font-semibold text-[#0F2942]"
                  >
                    {val}
                  </li>
                ))}
              </ul>
            </div>
          </FadeInSection>
        </div>

        {/* Team Member Cards (3 Confirmed Founders) */}
        <div className="mt-12 grid gap-6 grid-cols-1 md:grid-cols-3">
          {teamMembers.map((member, idx) => (
            <FadeInSection key={member.id} delay={idx * 0.08}>
              <HoverCard className="h-full overflow-hidden rounded-2xl border border-[#102D46]/10 bg-white shadow-2xs transition-shadow hover:shadow-md flex flex-col">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#F3F8F9]">
                  <img
                    src={member.photo}
                    alt={`${member.name} — ${member.role}`}
                    className="h-full w-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="text-lg font-bold text-[#0F2942]">
                    {member.name}
                  </h4>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#0F7B78]">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 flex-1">
                    {member.bio}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {member.focus.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#F3F8F9] px-2.5 py-1 text-[11px] font-medium text-[#0F2942] border border-[#0F2942]/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </HoverCard>
            </FadeInSection>
          ))}
        </div>

        {/* Team Group Photo */}
        <FadeInSection delay={0.1} className="mt-10">
          <div className="overflow-hidden rounded-2xl border border-[#102D46]/12 bg-white shadow-2xs grid md:grid-cols-12 items-center">
            <div className="md:col-span-7 aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src="/assets/team/team-group.jpg"
                alt="CuraSense Medical Founding Team"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="md:col-span-5 p-6 sm:p-8 space-y-4">
              <span className="inline-block rounded-full bg-[#0F7B78]/12 px-3 py-1 text-xs font-semibold text-[#0F7B78]">
                CuraSense Medical Founding Team
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F2942]">
                Team Peristal
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                United by a shared commitment to advancing non-invasive postoperative
                monitoring, our founding team brings together strategic leadership,
                wearable product architecture, and evidence-conscious acoustic research
                for the Conrad Challenge 2026–2027.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                <span className="rounded-lg bg-[#F3F8F9] px-3 py-1.5 text-xs font-semibold text-[#0F2942] border border-[#0F2942]/10">
                  Shreenidhi Manthala · Founder &amp; CEO
                </span>
                <span className="rounded-lg bg-[#F3F8F9] px-3 py-1.5 text-xs font-semibold text-[#0F2942] border border-[#0F2942]/10">
                  Marisa Zhao · CPO
                </span>
                <span className="rounded-lg bg-[#F3F8F9] px-3 py-1.5 text-xs font-semibold text-[#0F2942] border border-[#0F2942]/10">
                  Pia Mody · CRO
                </span>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
