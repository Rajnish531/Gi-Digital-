import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Globe,
  Monitor,
  Search,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { TARGET_MARKETS, WorldMapSvg } from './WorldMapSvg.tsx';

interface GlobalSeoWorkspaceVisualProps {
  variant?: 'hero' | 'feature' | 'card';
  className?: string;
}

const TREND_POINTS = '8,46 34,42 60,36 86,38 112,26 138,22 164,14 190,10';

export function GlobalSeoWorkspaceVisual({
  variant = 'feature',
  className = '',
}: GlobalSeoWorkspaceVisualProps) {
  const [activeCode, setActiveCode] = useState<string>('IN');
  const [userPicked, setUserPicked] = useState(false);

  const isHero = variant === 'hero';
  const isCard = variant === 'card';
  const isInteractive = !isCard;

  useEffect(() => {
    if (!isInteractive || userPicked) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveCode((prev) => {
        const idx = TARGET_MARKETS.findIndex((m) => m.code === prev);
        return TARGET_MARKETS[(idx + 1) % TARGET_MARKETS.length].code;
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isInteractive, userPicked]);

  const active = TARGET_MARKETS.find((m) => m.code === activeCode) ?? TARGET_MARKETS[0];
  const delta = active.demoPrevRank - active.demoRank;

  const handleSelect = (code: string) => {
    setUserPicked(true);
    setActiveCode(code);
  };

  if (isCard) {
    return (
      <div
        className={`w-full h-full bg-[#24131E] text-[#FAF6F0] flex flex-col justify-between p-3.5 sm:p-4 select-none ${className}`}
      >
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
          <div className="flex items-center gap-1.5 min-w-0">
            <Globe className="w-3.5 h-3.5 text-[#C79A62] shrink-0" />
            <span className="text-[11px] font-semibold tracking-wide truncate">
              Global SEO Ranking Monitor
            </span>
          </div>
          <span className="font-mono-tabular text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] border border-[#C79A62]/60 text-[#E8C798] shrink-0">
            Demo Data
          </span>
        </div>

        <div className="flex-1 flex items-center py-1 min-h-0">
          <WorldMapSvg activeCode="IN" showLabels showArcs theme="dark" />
        </div>

        <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-white/10">
          {TARGET_MARKETS.slice(0, 3).map((m) => (
            <div key={m.code} className="bg-white/5 border border-white/10 rounded-[2px] px-2 py-1.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-semibold text-[#F3EBDD]">{m.shortName}</span>
                <span className="font-mono-tabular text-[#E8C798]">#{m.demoRank}</span>
              </div>
              <div className="mt-1 h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#C79A62]"
                  style={{ width: `${m.demoVisibility}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`gi-stage-3d w-full rounded-sm overflow-hidden border border-[#4B1A35] bg-[#1E121B] text-[#FAF6F0] ${className}`}
    >
      {/* Realistic Workspace Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-4 py-2.5 bg-[#2B1523] border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[#C79A62]" />
            <span className="w-2 h-2 rounded-full bg-[#F3EBDD]/40" />
            <span className="w-2 h-2 rounded-full bg-[#F3EBDD]/20" />
          </div>
          <span className="text-[11px] font-semibold tracking-wide text-[#FAF6F0] truncate">
            Global SEO &amp; Worldwide Ranking Intelligence
          </span>
        </div>
        <span className="font-mono-tabular text-[9.5px] uppercase tracking-wider px-2 py-0.5 border border-[#C79A62]/70 text-[#E8C798] rounded-[2px] whitespace-nowrap">
          DEMO DATA · Illustrative
        </span>
      </div>

      {/* Main Content Area */}
      <div className="p-3 sm:p-4 space-y-3">
        {/* Interactive Country Selector Row — 2×4 on mobile, 4×2 symmetrical grid on tablet+ */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5"
          role="tablist"
          aria-label="Target SEO countries"
        >
          {TARGET_MARKETS.map((m) => {
            const selected = m.code === active.code;
            return (
              <button
                key={m.code}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleSelect(m.code)}
                className={`px-1.5 py-1 text-[10px] font-semibold rounded-[2px] border transition-colors whitespace-nowrap truncate flex items-center justify-between gap-1 ${
                  selected
                    ? 'bg-[#C79A62] border-[#E8C798] text-[#1E121B]'
                    : 'bg-white/5 border-white/12 text-[#DFD5C5] hover:border-[#C79A62]/60'
                }`}
              >
                <span className="truncate">{m.shortName}</span>
                <span className={`font-mono-tabular ${selected ? 'text-[#242326]' : 'text-[#C79A62]'}`}>
                  #{m.demoRank}
                </span>
              </button>
            );
          })}
        </div>

        {/* World Map + Country Ranking Intelligence */}
        <div className={`grid grid-cols-1 ${isHero ? 'sm:grid-cols-12' : 'md:grid-cols-12'} gap-3 items-stretch`}>
          <div
            className={`${
              isHero ? 'sm:col-span-7' : 'md:col-span-7'
            } bg-[#271622] border border-white/10 rounded-[2px] p-2 flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between px-1 pb-1">
              <span className="text-[10px] font-medium text-[#E8C798] flex items-center gap-1">
                <Globe className="w-3 h-3" /> Search Visibility · 8 Markets
              </span>
              <span className="font-mono-tabular text-[9.5px] text-[#DFD5C5]/80">
                Hub: India → Global
              </span>
            </div>
            <WorldMapSvg
              activeCode={active.code}
              onSelectMarket={handleSelect}
              showLabels
              showArcs
              theme="dark"
            />
          </div>

          <div
            className={`${
              isHero ? 'sm:col-span-5' : 'md:col-span-5'
            } flex flex-col gap-2 justify-between`}
          >
            {/* Active Country Position Summary */}
            <div className="bg-[#FAF6F0] text-[#242326] rounded-[2px] p-2.5 border border-[#D8CCB8]">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#681F43]">
                  {active.name} ({active.code})
                </div>
                <span className="inline-flex items-center gap-0.5 font-mono-tabular text-[10px] font-semibold text-[#681F43]">
                  <ArrowUpRight className="w-3 h-3 text-[#9F7541]" />+{delta} pos
                </span>
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-2xl font-semibold text-[#242326] leading-none">
                  #{active.demoRank}
                </span>
                <span className="text-[10px] text-[#5A575E] truncate">
                  “{active.demoKeyword}”
                </span>
              </div>
              <div className="mt-2 space-y-1">
                <div className="flex justify-between text-[9.5px] text-[#5A575E]">
                  <span>Search Visibility</span>
                  <span className="font-mono-tabular font-semibold text-[#242326]">
                    {active.demoVisibility}%
                  </span>
                </div>
                <div className="h-1.5 bg-[#E4DAC9] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#681F43] transition-all duration-500"
                    style={{ width: `${active.demoVisibility}%` }}
                  />
                </div>
              </div>
            </div>

            {/* SERP Desktop + Mobile Preview */}
            <div className="bg-white text-[#242326] rounded-[2px] p-2.5 border border-[#D8CCB8] space-y-1.5">
              <div className="flex items-center justify-between text-[9.5px] text-[#5A575E]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#43162F]">
                  <Search className="w-2.5 h-2.5" /> SERP Preview
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Monitor className="w-2.5 h-2.5 text-[#681F43]" />
                  <Smartphone className="w-2.5 h-2.5 text-[#9F7541]" />
                </span>
              </div>
              <div className="text-[9px] text-[#5A575E] truncate">
                globalinfosoft.in › {active.code.toLowerCase()} › seo-services
              </div>
              <div className="text-[11px] font-semibold text-[#681F43] leading-snug line-clamp-2">
                {active.shortName} SEO &amp; Technical Search
              </div>
              <div className="text-[9.5px] text-[#5A575E] leading-tight line-clamp-2">
                Crawlability, keyword intent mapping, and clean reporting across {active.name}.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Organic Visibility Trend + Country Traffic Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2 border-t border-white/10">
          <div className="sm:col-span-6 bg-[#271622] border border-white/10 rounded-[2px] px-3 py-2 flex items-center justify-between gap-2.5">
            <div className="min-w-0">
              <div className="text-[9.5px] text-[#E8C798] flex items-center gap-1 font-medium whitespace-nowrap">
                <TrendingUp className="w-3 h-3 shrink-0" /> Organic Trend
              </div>
              <div className="text-[11px] font-semibold text-[#FAF6F0] mt-0.5 whitespace-nowrap">
                6M Visibility
              </div>
            </div>
            <svg viewBox="0 0 198 54" className="w-28 sm:w-32 h-11 shrink-0" aria-hidden="true">
              <line x1="8" y1="46" x2="190" y2="46" stroke="#F3EBDD" strokeOpacity="0.16" />
              <line x1="8" y1="26" x2="190" y2="26" stroke="#F3EBDD" strokeOpacity="0.1" />
              <polyline
                points={TREND_POINTS}
                fill="none"
                stroke="#C79A62"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="190" cy="10" r="3.5" fill="#FAF6F0" stroke="#681F43" strokeWidth="1.8" />
            </svg>
          </div>

          <div className="sm:col-span-6 bg-[#271622] border border-white/10 rounded-[2px] px-3 py-2 flex flex-col justify-center">
            <div className="flex justify-between text-[9.5px] text-[#DFD5C5] mb-1.5">
              <span>Top Markets · Share of Organic Sessions</span>
              <span className="font-mono-tabular text-[#E8C798]">Demo</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {TARGET_MARKETS.slice(0, 4).map((m) => (
                <div key={m.code} className="space-y-1">
                  <div className="flex justify-between text-[9px] text-[#F3EBDD]">
                    <span>{m.code}</span>
                    <span className="font-mono-tabular text-[#E8C798]">{m.demoTrafficShare}%</span>
                  </div>
                  <div className="h-1 bg-white/12 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#C79A62]"
                      style={{ width: `${Math.min(100, m.demoTrafficShare * 2.5)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const CHANNEL_COVERAGE = [
  { name: 'Global & Local SEO', share: 38, color: '#681F43' },
  { name: 'Meta Paid Social Ads', share: 26, color: '#C79A62' },
  { name: 'WhatsApp Follow-Up', share: 20, color: '#43162F' },
  { name: 'Social & Email Nurture', share: 16, color: '#8F6A3B' },
];

export function GlobalMarketingDashboardVisual() {
  const [selectedCode, setSelectedCode] = useState('IN');
  const market = TARGET_MARKETS.find((m) => m.code === selectedCode) ?? TARGET_MARKETS[0];

  return (
    <div className="gi-stage-3d bg-white border border-[#D8CCB8] rounded-sm overflow-hidden">
      {/* Header chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-[#FAF6F0] border-b border-[#E4DAC9]">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#681F43]" />
          <span className="text-xs font-semibold text-[#242326]">
            International Digital Marketing Coverage Dashboard
          </span>
        </div>
        <span className="font-mono-tabular text-[10px] uppercase tracking-wider px-2 py-0.5 border border-[#C79A62] text-[#681F43] bg-[#F3EBDD] rounded-[2px]">
          DEMO DATA · Illustrative Preview
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left: World map campaign coverage */}
        <div className="lg:col-span-7 p-4 sm:p-6 bg-[#FAF6F0]/55 border-b lg:border-b-0 lg:border-r border-[#E4DAC9] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#43162F]">
              Active Market Coverage · India &amp; International
            </span>
            <span className="text-[11px] text-[#5A575E]">
              Click any highlighted country
            </span>
          </div>
          <div className="bg-white border border-[#E4DAC9] rounded-[2px] p-2">
            <WorldMapSvg
              activeCode={selectedCode}
              onSelectMarket={setSelectedCode}
              showLabels
              showArcs
              theme="light"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {TARGET_MARKETS.slice(0, 4).map((m) => (
              <button
                key={m.code}
                type="button"
                onClick={() => setSelectedCode(m.code)}
                className={`text-left p-2.5 rounded-[2px] border transition-colors ${
                  selectedCode === m.code
                    ? 'bg-[#681F43] border-[#681F43] text-[#FAF6F0]'
                    : 'bg-white border-[#E4DAC9] text-[#242326] hover:border-[#C79A62]'
                }`}
              >
                <div className="text-[11px] font-semibold">{m.shortName}</div>
                <div
                  className={`text-[10px] mt-0.5 truncate ${
                    selectedCode === m.code ? 'text-[#E8C798]' : 'text-[#5A575E]'
                  }`}
                >
                  {m.demoChannel}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Channel mix + Regional comparison + Selected region detail */}
        <div className="lg:col-span-5 p-4 sm:p-6 space-y-5 bg-white">
          <div className="bg-[#43162F] text-[#FAF6F0] rounded-[2px] p-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] text-[#E8C798]">
              <span>Selected Region · {market.name}</span>
              <span className="font-mono-tabular">Sample</span>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div>
                <div className="font-display text-xl font-semibold">{market.demoReach}</div>
                <div className="text-[10px] text-[#DFD5C5]">Illustrative Reach</div>
              </div>
              <div>
                <div className="font-display text-xl font-semibold">{market.demoVisibility}%</div>
                <div className="text-[10px] text-[#DFD5C5]">Visibility Index</div>
              </div>
              <div>
                <div className="font-display text-xl font-semibold">{market.demoConvIndex}</div>
                <div className="text-[10px] text-[#DFD5C5]">Readiness Score</div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#242326]">Channel Mix Allocation</span>
              <span className="text-[10px] text-[#5A575E]">Planning Model</span>
            </div>
            <div className="h-3 rounded-[2px] overflow-hidden flex border border-[#E4DAC9]">
              {CHANNEL_COVERAGE.map((ch) => (
                <div
                  key={ch.name}
                  style={{ width: `${ch.share}%`, backgroundColor: ch.color }}
                  title={`${ch.name}: ${ch.share}%`}
                />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px]">
              {CHANNEL_COVERAGE.map((ch) => (
                <div key={ch.name} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-[#5A575E] truncate">
                    <span
                      className="w-2.5 h-2.5 rounded-[1px] shrink-0"
                      style={{ backgroundColor: ch.color }}
                    />
                    <span className="truncate">{ch.name}</span>
                  </span>
                  <span className="font-mono-tabular font-semibold text-[#242326]">
                    {ch.share}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-[#E4DAC9]">
            <div className="text-xs font-semibold text-[#242326]">
              Regional Conversion Comparison (Demo Index)
            </div>
            <div className="space-y-1.5">
              {TARGET_MARKETS.slice(0, 6).map((m) => (
                <div key={m.code} className="grid grid-cols-12 items-center gap-2 text-[11px]">
                  <span className="col-span-3 font-medium text-[#242326] truncate">
                    {m.shortName}
                  </span>
                  <div className="col-span-7 h-2 bg-[#F3EBDD] rounded-[1px] overflow-hidden">
                    <div
                      className="h-full transition-all duration-500"
                      style={{
                        width: `${m.demoConvIndex}%`,
                        backgroundColor: m.code === selectedCode ? '#C79A62' : '#681F43',
                      }}
                    />
                  </div>
                  <span className="col-span-2 text-right font-mono-tabular text-[#5A575E]">
                    {m.demoConvIndex}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
