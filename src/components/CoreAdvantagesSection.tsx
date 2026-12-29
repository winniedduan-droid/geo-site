import {
  Compass,
  GraduationCap,
  Network,
  Radio,
  Scale,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { CORE_ADVANTAGES_SECTION } from '../data/siteContent';
import { Reveal } from './Reveal';

const ADVANTAGE_ICONS = [
  ShieldCheck,
  Workflow,
  Radio,
  Scale,
  Compass,
  GraduationCap,
  Network,
];

export function CoreAdvantagesSection() {
  return (
    <section
      id="advantages"
      className="border-b border-slate-200/70 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-[13px] font-semibold tracking-wide text-[#1D4ED8]">
              {CORE_ADVANTAGES_SECTION.kicker}
            </div>
            <h2 className="mt-2.5 text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold leading-tight tracking-tight text-[#0B1F3A]">
              {CORE_ADVANTAGES_SECTION.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-slate-600">
              {CORE_ADVANTAGES_SECTION.subtitle}
            </p>
          </div>
        </Reveal>

        {/* 桌面端 3x2 主网格 + 末行 1 张通栏卡片 */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CORE_ADVANTAGES_SECTION.items.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[idx % ADVANTAGE_ICONS.length];
            const isFullWidthLast = idx === CORE_ADVANTAGES_SECTION.items.length - 1;

            return (
              <Reveal
                key={item.title}
                delayMs={idx * 40}
                className={`h-full ${isFullWidthLast ? 'md:col-span-2 lg:col-span-3' : ''}`}
              >
                <article
                  className={`group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-[#F6F8FB]/70 p-6 transition-all duration-200 hover:border-[#1D4ED8]/40 hover:bg-white hover:shadow-[0_12px_32px_-12px_rgba(11,31,58,0.1)] ${
                    isFullWidthLast ? 'lg:flex-row lg:items-start lg:gap-5' : ''
                  }`}
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-[#1D4ED8] transition-colors group-hover:border-[#1D4ED8]/25 group-hover:bg-[#1D4ED8]/[0.06]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className={isFullWidthLast ? 'mt-5 lg:mt-0' : 'mt-5'}>
                    <h3 className="text-[18px] font-bold leading-snug text-[#0B1F3A]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.75] text-slate-600 tabular-nums">
                      {item.summary}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
