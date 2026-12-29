import { ArrowRight } from 'lucide-react';
import { PROCESS_SECTION } from '../data/siteContent';
import { Reveal } from './Reveal';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-slate-200/70 bg-[#F6F8FB] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-[13px] font-semibold tracking-wide text-[#1D4ED8]">
              {PROCESS_SECTION.kicker}
            </div>
            <h2 className="mt-2.5 text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold leading-tight tracking-tight text-[#0B1F3A]">
              {PROCESS_SECTION.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-slate-600">
              {PROCESS_SECTION.subtitle}
            </p>
          </div>
        </Reveal>

        {/* 横向 5 步标准流程 */}
        <Reveal delayMs={80}>
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-5">
            {PROCESS_SECTION.steps.map((item, idx) => (
              <div
                key={item.step}
                className="flex flex-col items-start rounded-xl border border-slate-200/80 bg-white p-5 transition-colors hover:border-[#1D4ED8]/40"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono text-[13px] font-semibold text-[#1D4ED8] tabular-nums">
                    {item.step}
                  </span>
                  {idx < PROCESS_SECTION.steps.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 shrink-0 text-slate-300 md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="mt-3 text-[16px] font-bold leading-snug text-[#0B1F3A]">
                  {item.title}
                </div>
                <p className="mt-2 text-[13px] leading-[1.6] text-slate-600">
                  {item.shortDesc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
