import {
  Waves,
  Cpu,
  Battery,
  Shield,
  Layers,
  Radio,
} from 'lucide-react';
import { FadeInSection, HoverCard } from '../components/MotionPrimitives';
import { SectionHeader } from '../components/SectionHeader';
import { Pod3DThumbnail } from '../components/Pod3DThumbnail';

const podComponents = [
  {
    icon: Waves,
    title: 'Piezo Acoustic Sensor',
    description:
      'Proposed piezoelectric sensing element positioned at the skin interface to capture low-amplitude abdominal acoustic vibrations (~200–1000 Hz band, ~$2.00).',
  },
  {
    icon: Cpu,
    title: 'Electronic Processing Unit',
    description:
      'Compact signal conditioning and microcontroller concept designed to amplify, filter, and digitize raw acoustic signals (~$4.20 combined board with BLE radio).',
  },
  {
    icon: Battery,
    title: 'Battery and Power System',
    description:
      'Integrated single-use coin-cell power source sized for the intended 5-day postoperative monitoring window of a disposable wearable pod (~$1.10, zero capital cost).',
  },
  {
    icon: Shield,
    title: 'Protective Shell',
    description:
      'Low-profile 40 mm × 9 mm outer housing concept intended to shield internal electronics from moisture and everyday clinical handling (~$1.40 shell + $1.00 silicone skirt).',
  },
  {
    icon: Layers,
    title: 'Adhesive Layer',
    description:
      'Skin-friendly medical-grade hydrogel adhesive interface conceptualized to maintain steady acoustic coupling on the abdomen (~$2.30).',
  },
  {
    icon: Radio,
    title: 'Wireless Communication Concept',
    description:
      'Low-energy wireless telemetry concept (BLE-based) to transmit summarized activity metrics toward a ward monitoring dashboard.',
  },
];

const podVisuals = [
  {
    title: 'Assembled 3D View',
    subtitle: 'Conceptual exterior geometry of the single-use disposable pod.',
    imageSrc: '/assets/pod/assembled-3d.png',
    badge: 'Assembled 3D',
  },
  {
    title: 'Exploded View',
    subtitle: 'Conceptual 5-layer stack: shell, electronics, coin-cell power, piezo sensor, and adhesive ($12 BOM).',
    imageSrc: '/assets/pod/exploded-view.png',
    badge: 'Exploded 3D',
  },
  {
    title: 'Cross-Sectional View',
    subtitle: 'Internal acoustic coupling path from skin interface to piezo element.',
    imageSrc: '/assets/pod/cross-section.png',
    badge: 'Cross-Section 3D',
  },
  {
    title: 'On-Patient Placement Illustration',
    subtitle: 'Proposed abdominal placement zone for non-invasive monitoring beside dressing.',
    imageSrc: '/assets/pod/on-patient-placement.png',
    badge: 'On-Patient 3D',
  },
];

export function InnovationSection() {
  return (
    <section id="innovation" className="py-20 sm:py-28 bg-[#F5F8FA] border-y border-[#102D46]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeInSection>
          <SectionHeader
            eyebrow="Our Innovation"
            title="Introducing Peristal"
            description="Peristal is conceptualized as a compact, wearable disposable acoustic monitoring pod. It is designed to sit gently on the abdomen, sense bowel-related acoustic activity, and relay structured trends for clinical review."
          />
        </FadeInSection>

        {/* 6 Component Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {podComponents.map((item, idx) => {
            const Icon = item.icon;
            return (
              <FadeInSection key={item.title} delay={idx * 0.05}>
                <HoverCard className="h-full rounded-2xl border border-[#102D46]/10 bg-white p-6 shadow-2xs transition-shadow hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102D46]/6 text-[#147D83]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#102D46]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </HoverCard>
              </FadeInSection>
            );
          })}
        </div>

        {/* BOM Summary Line */}
        <FadeInSection delay={0.08} className="mt-6 text-center">
          <p className="text-xs font-medium text-slate-500">
            Estimated total Bill of Materials (BOM): ~$12.00 per single-use pod • Proposed ward unit price: ~$30.00 • Zero capital hardware required.
          </p>
        </FadeInSection>

        {/* 4 Conceptual Visual Placeholders */}
        <FadeInSection className="mt-14">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h3 className="text-lg font-bold text-[#102D46]">
              Conceptual Pod Architecture Views
            </h3>
            <span className="text-xs font-medium text-slate-500">
              Conceptual diagrams — physical pod not yet manufactured
            </span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {podVisuals.map((visual) => (
              <Pod3DThumbnail
                key={visual.title}
                title={visual.title}
                subtitle={visual.subtitle}
                mode={visual.mode}
                imageSrc={visual.imageSrc}
                badge={visual.badge}
              />
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
