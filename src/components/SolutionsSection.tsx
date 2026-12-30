import { SOLUTIONS_SECTION } from '../data/siteContent';
import { Reveal } from './Reveal';

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="border-b border-slate-200/70 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-[13px] font-semibold tracking-wide text-[#1D4ED8]">
              {SOLUTIONS_SECTION.kicker}
            </div>
            <h2 className="mt-2.5 text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold leading-tight tracking-tight text-[#0B1F3A]">
              {SOLUTIONS_SECTION.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-slate-600">
              {SOLUTIONS_SECTION.subtitle}
            </p>
          </div>
        </Reveal>

        {/* 2 行横向分层矩阵：每行左侧 1 栏主模块，右侧 3 栏重点子卡片 */}
        <div className="mt-12 space-y-5">
          {SOLUTIONS_SECTION.services.map((service, rowIdx) => (
            <Reveal key={service.id} delayMs={rowIdx * 80}>
              <div className="grid grid-cols-1 gap-5 rounded-2xl border border-slate-200/80 bg-[#F6F8FB] p-5 sm:p-6 lg:grid-cols-12 lg:items-stretch">
                {/* 左侧主模块 */}
                <div className="flex flex-col justify-center rounded-xl bg-[#0B1F3A] p-6 text-white lg:col-span-3">
                  <div className="font-mono text-[12px] font-semibold tracking-wide text-[#93C5FD] tabular-nums">
                    {service.code}
                  </div>
                  <h3 className="mt-2.5 text-[22px] font-bold leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-slate-300">
                    {service.description}
                  </p>
                </div>

                {/* 右侧 3 栏重点子卡片 */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:col-span-9">
                  {service.highlights.map((item) => (
                    <article
                      key={item.label}
                      className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 transition-colors hover:border-[#1D4ED8]/40"
                    >
                      <div>
                        <div className="font-mono text-[12px] font-semibold text-[#1D4ED8] tabular-nums">
                          {item.label}
                        </div>
                        <h4 className="mt-2.5 text-[16px] font-bold leading-snug text-[#0B1F3A]">
                          {item.title}
                        </h4>
                        <p className="mt-2 text-[14px] leading-[1.7] text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 新增子模块：四层可信信源矩阵 */}
        <Reveal delayMs={140}>
          <div className="mt-6 rounded-2xl border border-slate-200/80 bg-[#F6F8FB] p-6 sm:p-7">
            <div className="max-w-3xl">
              <div className="font-mono text-[12px] font-semibold tracking-wide text-[#1D4ED8] tabular-nums">
                {SOLUTIONS_SECTION.sourceMatrix.kicker}
              </div>
              <h3 className="mt-2 text-[clamp(1.2rem,2vw,1.5rem)] font-bold leading-snug tracking-tight text-[#0B1F3A]">
                {SOLUTIONS_SECTION.sourceMatrix.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.7] text-slate-600">
                {SOLUTIONS_SECTION.sourceMatrix.subtitle}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {SOLUTIONS_SECTION.sourceMatrix.layers.map((layer) => (
                <article
                  key={layer.code}
                  className="flex h-full flex-col rounded-xl border border-slate-200/80 bg-white p-5 transition-colors hover:border-[#1D4ED8]/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-semibold text-[#1D4ED8] tabular-nums">
                      {layer.code}
                    </span>
                    <span className="text-[12px] font-medium text-slate-500">
                      {layer.category}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-[16px] font-bold leading-snug text-[#0B1F3A]">
                    {layer.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-[1.75] text-slate-600 tabular-nums">
                    {layer.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
