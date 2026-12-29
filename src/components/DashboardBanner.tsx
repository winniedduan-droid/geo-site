import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DASHBOARD_BANNER, DASHBOARD_URL } from '../data/siteContent';
import { Reveal } from './Reveal';

interface DashboardBannerProps {
  onOpenLeadModal: (mode: 'demo' | 'diagnosis') => void;
}

export function DashboardBanner({ onOpenLeadModal }: DashboardBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="dashboard"
      className="border-b border-slate-200/70 bg-[#F6F8FB] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-[#0B1F3A] shadow-[0_24px_60px_-20px_rgba(11,31,58,0.38)]">
            {!imgFailed && (
              <img
                src={DASHBOARD_BANNER.backgroundImage}
                alt="深海蓝建筑几何玻璃背景"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
              />
            )}
            {/* 精准渐变遮罩，保障左侧文字达到 WCAG AA 高对比度 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A]/92 to-[#0B1F3A]/70"
            />

            <div className="relative grid grid-cols-1 items-center gap-8 px-7 py-12 sm:px-10 sm:py-14 lg:grid-cols-12 lg:px-14 lg:py-16">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2.5 text-[13px] font-semibold tracking-wide text-[#93C5FD]">
                  <span className="inline-block h-2 w-2 rounded-[2px] bg-[#C8102E]" aria-hidden="true" />
                  <span>{DASHBOARD_BANNER.kicker}</span>
                </div>

                <h2 className="mt-4 text-[clamp(1.65rem,2.6vw,2.25rem)] font-bold leading-snug tracking-tight text-white">
                  {DASHBOARD_BANNER.title}
                </h2>

                <p className="mt-4 max-w-2xl text-[15px] leading-[1.75] text-slate-300">
                  {DASHBOARD_BANNER.subtitle}
                </p>

                {/* 无胶囊纯文本功能清单 */}
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] font-medium text-slate-200">
                  {DASHBOARD_BANNER.features.map((feat, idx) => (
                    <span key={feat} className="inline-flex items-center gap-3">
                      <span>{feat}</span>
                      {idx < DASHBOARD_BANNER.features.length - 1 && (
                        <span className="text-slate-500" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-stretch gap-3.5 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
                <a
                  href={DASHBOARD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-7 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(29,78,216,0.35)] transition-all hover:bg-[#2563EB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1F3A]"
                >
                  {DASHBOARD_BANNER.primaryCta}
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenLeadModal('demo')}
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-6 text-[14px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {DASHBOARD_BANNER.secondaryCta}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
