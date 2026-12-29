import { Award, Lock, Scale } from 'lucide-react';
import { ENDORSEMENT_SECTION } from '../data/siteContent';
import { Reveal } from './Reveal';

export function EndorsementSection() {
  const pillarIcons = [Award, Scale, Lock];

  return (
    <section
      id="endorsement"
      className="border-b border-slate-200/70 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-[13px] font-semibold tracking-wide text-[#1D4ED8]">
              {ENDORSEMENT_SECTION.kicker}
            </div>
            <h2 className="mt-2.5 text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold leading-tight tracking-tight text-[#0B1F3A]">
              {ENDORSEMENT_SECTION.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-slate-600">
              {ENDORSEMENT_SECTION.subtitle}
            </p>
          </div>
        </Reveal>

        {/* 三大信任支柱 */}
        <Reveal delayMs={60}>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ENDORSEMENT_SECTION.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx % pillarIcons.length];
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-slate-200/80 bg-[#F6F8FB]/70 p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200/80 text-[#0B1F3A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-[17px] font-bold text-[#0B1F3A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-slate-600">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
