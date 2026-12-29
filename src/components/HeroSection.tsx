import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import {
  DASHBOARD_PREVIEW_DATA,
  DASHBOARD_URL,
  HERO_CONTENT,
} from '../data/siteContent';

interface HeroSectionProps {
  onOpenLeadModal: (mode: 'demo' | 'diagnosis') => void;
}

export function HeroSection({ onOpenLeadModal }: HeroSectionProps) {
  const [rangeKey, setRangeKey] = useState<'7d' | '14d'>('7d');
  const activeData =
    DASHBOARD_PREVIEW_DATA.ranges.find((r) => r.key === rangeKey) ??
    DASHBOARD_PREVIEW_DATA.ranges[0];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-white"
    >
      {/* 极克制的浅云灰网格底纹，增强 SaaS 精密感 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-[#F6F8FB] to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 左侧主叙事区 */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div>
              {/* 权威标签（无多余胶囊堆砌，克制赤红强调） */}
              <div className="mb-6 flex items-center gap-2.5 text-[13px] font-semibold tracking-wide text-[#0B1F3A]">
                <span className="inline-block h-2 w-2 rounded-[2px] bg-[#C8102E]" aria-hidden="true" />
                <span className="text-[#C8102E]">{HERO_CONTENT.eyebrowLabel}</span>
                <span className="text-slate-300" aria-hidden="true">
                  /
                </span>
                <span className="text-slate-600 font-medium">{HERO_CONTENT.eyebrowText}</span>
              </div>

              <h1 className="text-[clamp(2.25rem,3.6vw,3.35rem)] font-bold leading-[1.18] tracking-tight text-[#0B1F3A]">
                <span className="block">{HERO_CONTENT.headlineLine1}</span>
                <span className="mt-1.5 block text-[#1D4ED8]">{HERO_CONTENT.headlineLine2}</span>
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.75] text-slate-600">
                {HERO_CONTENT.subtitle}
              </p>

              {/* 双 CTA 按钮 */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={DASHBOARD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0B1F3A] via-[#12325F] to-[#1D4ED8] px-6 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(11,31,58,0.18)] transition-all hover:brightness-110 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  {HERO_CONTENT.primaryCta}
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenLeadModal('diagnosis')}
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-[15px] font-semibold text-[#0B1F3A] transition-colors hover:border-[#1D4ED8] hover:bg-[#F6F8FB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  {HERO_CONTENT.secondaryCta}
                </button>
              </div>
            </div>
          </div>

          {/* 右侧：高质感 GEO 后台实时看板预览卡片 */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-16px_rgba(11,31,58,0.12),0_4px_14px_-2px_rgba(11,31,58,0.05)] overflow-hidden">
              {/* 看板顶部工具栏 */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-[#F6F8FB] px-5 py-3.5">
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold text-[#0B1F3A] truncate">
                    GEO 智能监测看板预览
                  </div>
                  <div className="text-[12px] text-slate-500 truncate">
                    {DASHBOARD_PREVIEW_DATA.brandSampleName} · 跨引擎综合监测
                  </div>
                </div>

                {/* 交互时间切换器：仅保留 近7天 / 近14天 */}
                <div
                  role="tablist"
                  aria-label="选择统计周期"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-white p-0.5 shrink-0"
                >
                  {DASHBOARD_PREVIEW_DATA.ranges.map((r) => {
                    const active = r.key === rangeKey;
                    return (
                      <button
                        key={r.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setRangeKey(r.key)}
                        className={`rounded-md px-3 py-1 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-[#0B1F3A] text-white'
                            : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/70'
                        }`}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 顶部 3 个核心 KPI 卡片（等宽三列） */}
              <div className="grid grid-cols-3 divide-x divide-slate-200/70 border-b border-slate-200/70">
                <div className="px-4 py-4 sm:px-5">
                  <div className="text-[12px] font-medium text-slate-500">品牌提及率</div>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-[22px] font-semibold text-[#0B1F3A] tabular-nums sm:text-[24px]">
                      {activeData.mentionRate}
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-mono text-[12px] font-medium text-[#059669] tabular-nums">
                      <TrendingUp className="h-3 w-3 shrink-0" />
                      {activeData.mentionDelta}
                    </span>
                  </div>
                </div>
                <div className="px-4 py-4 sm:px-5">
                  <div className="text-[12px] font-medium text-slate-500">平均提及排名</div>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-[22px] font-semibold text-[#0B1F3A] tabular-nums sm:text-[24px]">
                      {activeData.avgRank}
                    </span>
                    <span className="font-mono text-[12px] font-medium text-[#059669] tabular-nums">
                      {activeData.avgRankDelta}
                    </span>
                  </div>
                </div>
                <div className="px-4 py-4 sm:px-5">
                  <div className="text-[12px] font-medium text-slate-500">中正率</div>
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-[22px] font-semibold text-[#0B1F3A] tabular-nums sm:text-[24px]">
                      {activeData.sentimentRate}
                    </span>
                    <span className="font-mono text-[12px] font-medium text-[#059669] tabular-nums">
                      {activeData.sentimentDelta}
                    </span>
                  </div>
                </div>
              </div>

              {/* 中部折线趋势图（品牌表现趋势） */}
              <div className="px-5 pt-4 pb-2">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <span className="font-semibold text-[#0B1F3A]">品牌表现趋势</span>
                  <div className="flex items-center gap-4 text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" aria-hidden="true" />
                      提及率
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#14B8A6]" aria-hidden="true" />
                      平均排名
                    </span>
                  </div>
                </div>
                <div className="h-[176px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={activeData.trend}
                      margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="geoMentionArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#1D4ED8" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0.01} />
                        </linearGradient>
                        <linearGradient id="geoRankArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.18} />
                          <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.01} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 11, fill: '#64748B' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 100]}
                        ticks={[0, 25, 50, 75, 100]}
                        tick={{ fontSize: 11, fill: '#64748B' }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(val: number) => `${val}%`}
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: '8px',
                          border: '1px solid #E2E8F0',
                          boxShadow: '0 8px 24px rgba(11,31,58,0.1)',
                          fontSize: '12px',
                        }}
                        formatter={(value, name, item) => {
                          if (name === 'mentionRate') {
                            return [`${value ?? ''}%`, '提及率'];
                          }
                          const avgRank = (item?.payload as { avgRank?: number } | undefined)?.avgRank;
                          return [avgRank !== undefined ? `第 ${avgRank} 名` : `${value ?? ''}%`, '平均排名'];
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="mentionRate"
                        stroke="#1D4ED8"
                        strokeWidth={2.2}
                        fill="url(#geoMentionArea)"
                        activeDot={{ r: 4, fill: '#1D4ED8', stroke: '#FFFFFF', strokeWidth: 2 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="rankIndex"
                        stroke="#14B8A6"
                        strokeWidth={2}
                        fill="url(#geoRankArea)"
                        activeDot={{ r: 4, fill: '#14B8A6', stroke: '#FFFFFF', strokeWidth: 2 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 底部平台占比区（各平台提及占比） */}
              <div className="mt-auto border-t border-slate-200/70 px-5 py-4">
                <div className="mb-3 text-[12px] font-semibold text-[#0B1F3A]">
                  各平台提及占比
                </div>
                <div className="flex items-center gap-6">
                  {/* 左侧圆环图 */}
                  <div className="relative h-[92px] w-[92px] shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={activeData.platforms}
                          dataKey="mentions"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          innerRadius={30}
                          outerRadius={42}
                          paddingAngle={2}
                          stroke="none"
                          startAngle={90}
                          endAngle={-270}
                        >
                          {activeData.platforms.map((platform) => (
                            <Cell key={platform.name} fill={platform.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <span className="font-mono text-[18px] font-bold text-[#0B1F3A] tabular-nums">
                        {activeData.totalMentions}
                      </span>
                    </div>
                  </div>

                  {/* 右侧两条平台彩色进度条（仅显示平台名称与进度条，不展示次数与百分比文案） */}
                  <div className="flex-1 space-y-3.5">
                    {activeData.platforms.map((platform) => (
                      <div key={platform.name} className="space-y-1.5">
                        <div className="text-[13px] font-medium text-[#0B1F3A]">
                          {platform.name}
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${platform.sharePercent}%`,
                              backgroundColor: platform.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 看板底部导流条 */}
              <a
                href={DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 border-t border-slate-200/80 bg-[#F6F8FB] px-5 py-3 text-[13px] transition-colors hover:bg-[#EDF2F9]"
              >
                <span className="text-slate-500 truncate">{DASHBOARD_PREVIEW_DATA.sampleNotice}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] group-hover:text-[#1E40AF] whitespace-nowrap shrink-0">
                  查看完整后台
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
