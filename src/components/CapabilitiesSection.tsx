import {
  BarChart3,
  FileCheck2,
  GitBranch,
  Radar,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CAPABILITIES_SECTION, type CapabilityItem } from '../data/siteContent';
import { Reveal } from './Reveal';

function renderCapabilityIcon(type: CapabilityItem['visualType']) {
  const cls = 'h-5 w-5 text-[#1D4ED8]';
  switch (type) {
    case 'visibility':
      return <Radar className={cls} aria-hidden="true" />;
    case 'source':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'graph':
      return <GitBranch className={cls} aria-hidden="true" />;
    case 'competitor':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'risk':
      return <ShieldAlert className="h-5 w-5 text-[#C8102E]" aria-hidden="true" />;
    case 'report':
      return <FileCheck2 className={cls} aria-hidden="true" />;
  }
}

function VisibilityMiniVisual() {
  const bars = [
    { label: 'DeepSeek', pct: 74 },
    { label: '豆包', pct: 68 },
    { label: '腾讯元宝', pct: 64 },
    { label: 'Kimi', pct: 59 },
  ];
  return (
    <div className="mt-6 rounded-xl bg-[#F6F8FB] p-4 border border-slate-200/70">
      <div className="mb-3 flex items-center justify-between text-[12px]">
        <span className="font-semibold text-[#0B1F3A]">跨引擎可见度采样示意</span>
        <span className="font-mono text-slate-500 tabular-nums">示例口径</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {bars.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-slate-600 truncate">{item.label}</span>
              <span className="font-mono font-semibold text-[#0B1F3A] tabular-nums">
                {item.pct}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-200/80">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#1D4ED8]"
                style={{ width: `${item.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SourceMiniVisual() {
  const tiers = [
    { tier: '一级权威媒体', share: '46%', note: '央媒 / 主流新闻客户端' },
    { tier: '行业机构与百科', share: '31%', note: '协会报告 / 官方标准库' },
    { tier: '企业官方阵地', share: '23%', note: '官网白皮书 / 产品文档' },
  ];
  return (
    <div className="mt-6 rounded-xl bg-[#F6F8FB] p-4 border border-slate-200/70">
      <div className="mb-3 flex items-center justify-between text-[12px]">
        <span className="font-semibold text-[#0B1F3A]">目标信源权重结构示意</span>
        <span className="text-slate-500">正本清源</span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.tier} className="flex flex-col justify-between gap-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[12px] font-semibold text-[#0B1F3A]">{t.tier}</span>
              <span className="font-mono text-[13px] font-semibold text-[#1D4ED8] tabular-nums">
                {t.share}
              </span>
            </div>
            <span className="text-[11px] text-slate-500">{t.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-b border-slate-200/70 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <div className="text-[13px] font-semibold tracking-wide text-[#1D4ED8]">
              {CAPABILITIES_SECTION.kicker}
            </div>
            <h2 className="mt-2.5 text-[clamp(1.75rem,2.8vw,2.35rem)] font-bold leading-tight tracking-tight text-[#0B1F3A]">
              {CAPABILITIES_SECTION.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-slate-600">
              {CAPABILITIES_SECTION.subtitle}
            </p>
          </div>
        </Reveal>

        {/* 2x2 对称能力矩阵 */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {CAPABILITIES_SECTION.items.map((item, idx) => {
            const colSpan = item.wide ? 'lg:col-span-6' : 'lg:col-span-6 md:col-span-1';
            return (
              <Reveal key={item.id} delayMs={idx * 45} className={colSpan}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-200 hover:border-[#1D4ED8]/40 hover:shadow-[0_12px_32px_-12px_rgba(11,31,58,0.1)]">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[13px] font-semibold text-slate-400 tabular-nums">
                        {item.index}.
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F6F8FB] transition-colors group-hover:bg-[#1D4ED8]/10">
                        {renderCapabilityIcon(item.visualType)}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[19px] font-bold leading-snug text-[#0B1F3A]">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.7] text-slate-600">
                      {item.summary}
                    </p>

                    {item.visualType === 'visibility' && <VisibilityMiniVisual />}
                    {item.visualType === 'source' && <SourceMiniVisual />}
                  </div>

                  {/* 无胶囊纯文本分隔能力项 */}
                  <div className="mt-6 border-t border-slate-100 pt-4 text-[12px] font-medium text-slate-500 leading-relaxed">
                    {item.highlights.join(' · ')}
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
