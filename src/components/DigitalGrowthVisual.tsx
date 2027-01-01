import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Compass,
  Globe,
  SearchCheck,
  TrendingUp,
  UserCheck,
} from 'lucide-react';

interface WorkflowStage {
  id: string;
  label: string;
  subtitle: string;
  description: string;
  action: string;
  href: string;
  icon: typeof Globe;
}

const STAGES: WorkflowStage[] = [
  {
    id: 'visitor',
    label: 'Website Visitor',
    subtitle: 'Search, Local & Paid Reach',
    description:
      'Qualified prospects discover your business across organic search, Google Business listings, social campaigns, or direct referral links.',
    action: 'Explore SEO & Ads Services',
    href: '/services',
    icon: Globe,
  },
  {
    id: 'audit',
    label: 'Digital Audit',
    subtitle: 'Growth Lab Inspection',
    description:
      'Run honest live HTML checks, local profile checklists, and conversion readiness scans to uncover technical gaps without guesswork.',
    action: 'Launch Website SEO Audit',
    href: '/growth-lab?tool=seo_checker',
    icon: SearchCheck,
  },
  {
    id: 'insights',
    label: 'Business Insights',
    subtitle: 'Real Economics & Gaps',
    description:
      'Turn raw findings and editable budget/ROI models into plain-English priorities before committing spend.',
    action: 'Open ROI Calculator',
    href: '/growth-lab?tool=roi_calculator',
    icon: BarChart3,
  },
  {
    id: 'strategy',
    label: 'Marketing Strategy',
    subtitle: 'Clear Scope & Roadmap',
    description:
      'Align technical fixes, landing pages, Meta ads, and consent-based WhatsApp flows around one practical execution plan.',
    action: 'Request a Strategy Proposal',
    href: '/contact',
    icon: Compass,
  },
  {
    id: 'lead',
    label: 'Qualified Lead',
    subtitle: 'Tracked Enquiry Capture',
    description:
      'Frictionless forms and structured WhatsApp click-to-chat journeys route every consented enquiry straight into our CRM.',
    action: 'Try WhatsApp Builder',
    href: '/growth-lab?tool=whatsapp_builder',
    icon: UserCheck,
  },
  {
    id: 'growth',
    label: 'Business Growth',
    subtitle: 'Measurable Follow-Through',
    description:
      'Consistent reporting, status tracking, and disciplined campaign iteration build compounding visibility over time.',
    action: 'Open Growth Lab',
    href: '/growth-lab',
    icon: TrendingUp,
  },
];

interface DigitalGrowthVisualProps {
  navigate: (to: string) => void;
}

export function DigitalGrowthVisual({ navigate }: DigitalGrowthVisualProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STAGES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused]);

  const active = STAGES[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <div
      className="bg-[#242326] text-[#F3EBDD] border border-[#43162F] rounded-sm overflow-hidden shadow-[0_24px_54px_-32px_rgba(36,35,38,0.65)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="p-6 sm:p-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#C79A62]">
              Marketing Workflow Journey · Illustrative Sequence
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#FAF6F0] text-balance">
              From website visitor to measurable business growth.
            </h2>
          </div>
          <p className="text-xs text-[#C2B8AA] max-w-xs">
            Interactive 6-stage overview showing how audits, strategy, and lead follow-up connect.
          </p>
        </div>

        {/* 6-Stage Animated Visual Pipeline Strip */}
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3"
          role="tablist"
          aria-label="Six-stage digital growth workflow"
        >
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative text-left p-4 rounded-sm border transition-all duration-300 ${
                  isActive
                    ? 'bg-[#43162F] border-[#C79A62] shadow-[0_10px_24px_-14px_rgba(199,154,98,0.45)] -translate-y-0.5'
                    : isCompleted
                      ? 'bg-white/[0.06] border-[#C79A62]/35 hover:border-[#C79A62]/70'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tabular text-[11px] font-medium text-[#C79A62]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-[#FAF6F0]' : isCompleted ? 'text-[#C79A62]' : 'text-[#A89E90]'
                    }`}
                  />
                </div>
                <div className="text-sm font-semibold text-[#FAF6F0] leading-snug">
                  {stage.label}
                </div>
                <div className="text-[11px] text-[#BFB5A6] mt-1 leading-tight">
                  {stage.subtitle}
                </div>
                {/* Animated bottom progress connector line */}
                <div
                  aria-hidden="true"
                  className={`mt-3 h-0.5 rounded-full transition-all duration-500 ${
                    isActive
                      ? 'w-full bg-[#C79A62]'
                      : isCompleted
                        ? 'w-3/4 bg-[#681F43]'
                        : 'w-1/4 bg-white/15'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
          <div className="lg:col-span-7">
            <div
              key={active.id}
              className="animate-gi-enter bg-white/[0.04] border border-white/10 rounded-sm p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-sm bg-[#681F43] border border-[#C79A62]/50 flex items-center justify-center text-[#C79A62] shrink-0">
                  <ActiveIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[#C79A62]">
                    Stage {String(activeIndex + 1).padStart(2, '0')} · {active.subtitle}
                  </div>
                  <div className="font-display text-2xl font-semibold text-[#FAF6F0]">
                    {active.label}
                  </div>
                </div>
              </div>
              <p className="text-sm sm:text-base text-[#E2D9C9] leading-relaxed">
                {active.description}
              </p>
              <button
                type="button"
                onClick={() => navigate(active.href)}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#C79A62] hover:text-[#FAF6F0] transition-colors"
              >
                {active.action}
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right: Animated Curved Growth Trajectory Diagram */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <svg
              viewBox="0 0 360 190"
              className="w-full max-w-[360px] h-auto"
              role="img"
              aria-label="Ascending 6-node digital growth curve connecting Website Visitor to Business Growth"
            >
              <defs>
                <linearGradient id="giWfArc" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#681F43" />
                  <stop offset="52%" stopColor="#C79A62" />
                  <stop offset="100%" stopColor="#FAF6F0" />
                </linearGradient>
              </defs>
              {[50, 96, 142].map((y) => (
                <line key={y} x1="20" y1={y} x2="340" y2={y} stroke="#F3EBDD" strokeOpacity="0.1" strokeWidth="1" />
              ))}
              <path
                d="M 32 152 C 95 142, 138 112, 184 92 S 276 48, 328 32"
                fill="none"
                stroke="url(#giWfArc)"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-gi-draw-arc"
              />
              <path
                d="M 32 152 C 95 142, 138 112, 184 92 S 276 48, 328 32"
                fill="none"
                stroke="#FAF6F0"
                strokeWidth="1.3"
                strokeOpacity="0.65"
                className="animate-gi-flow-dash"
              />
              {[
                { x: 32, y: 152 },
                { x: 90, y: 135 },
                { x: 148, y: 110 },
                { x: 206, y: 82 },
                { x: 266, y: 55 },
                { x: 328, y: 32 },
              ].map((pt, idx) => {
                const isAct = idx === activeIndex;
                return (
                  <g
                    key={STAGES[idx].id}
                    onClick={() => setActiveIndex(idx)}
                    className="cursor-pointer"
                  >
                    {isAct && (
                      <circle cx={pt.x} cy={pt.y} r="14" fill="#C79A62" fillOpacity="0.24" stroke="#C79A62" strokeWidth="1.4" />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isAct ? 7.5 : 5}
                      fill={isAct ? '#C79A62' : idx < activeIndex ? '#681F43' : '#2E2A30'}
                      stroke="#FAF6F0"
                      strokeWidth={isAct ? 2 : 1.2}
                    />
                    <text
                      x={pt.x}
                      y={pt.y + 22}
                      textAnchor="middle"
                      fill={isAct ? '#FAF6F0' : '#A99F91'}
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
