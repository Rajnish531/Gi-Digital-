import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SeoCheckerTool } from '../components/tools/SeoCheckerTool.tsx';
import {
  GmbAuditTool,
  LandingChecklistTool,
  SocialAuditTool,
} from '../components/tools/ChecklistAuditTools.tsx';
import {
  AdsBudgetPlannerTool,
  KeywordIdeasTool,
  RoiCalculatorTool,
  WhatsAppBuilderTool,
} from '../components/tools/CalculatorTools.tsx';
import { LeadCaptureForm } from '../components/LeadCaptureForm.tsx';
import { GrowthLabThumbnail } from '../components/GrowthLabThumbnails.tsx';

export type GrowthToolId =
  | 'seo_checker'
  | 'gmb_audit'
  | 'social_audit'
  | 'landing_checklist'
  | 'ads_planner'
  | 'whatsapp_builder'
  | 'keyword_ideas'
  | 'roi_calculator';

interface ToolCardMeta {
  id: GrowthToolId;
  label: string;
  modeTag: 'Live Audit' | 'Manual Audit' | 'Simulation';
  summary: string;
}

const TOOL_GROUPS: Array<{
  title: string;
  modeLabel: string;
  accentClass: string;
  tools: ToolCardMeta[];
}> = [
  {
    title: 'Website Analysis',
    modeLabel: 'Live Public HTML Audit',
    accentClass: 'text-[#681F43]',
    tools: [
      {
        id: 'seo_checker',
        label: 'Website SEO Audit',
        modeTag: 'Live Audit',
        summary: 'Titles, meta tags, H1s, canonicals, HTTPS, sitemap, and Open Graph.',
      },
      {
        id: 'landing_checklist',
        label: 'Landing Page Conversion Checker',
        modeTag: 'Live Audit',
        summary: 'HTML signal scan paired with a 5-point conversion readiness check.',
      },
    ],
  },
  {
    title: 'Local & Social Analysis',
    modeLabel: 'Guided Manual Audit',
    accentClass: 'text-[#9F7541]',
    tools: [
      {
        id: 'gmb_audit',
        label: 'Google Business Profile Audit',
        modeTag: 'Manual Audit',
        summary: 'Profile completeness, local categories, photos, and review workflow.',
      },
      {
        id: 'social_audit',
        label: 'Social Media Audit',
        modeTag: 'Manual Audit',
        summary: 'Bio clarity, contact path, brand tone, content pillars, and cadence.',
      },
    ],
  },
  {
    title: 'Campaign Planning & Calculators',
    modeLabel: 'Interactive Simulation',
    accentClass: 'text-[#43162F]',
    tools: [
      {
        id: 'ads_planner',
        label: 'Ads Budget Calculator',
        modeTag: 'Simulation',
        summary: 'Model prospecting, testing, and retargeting splits cleanly.',
      },
      {
        id: 'whatsapp_builder',
        label: 'WhatsApp Campaign Builder',
        modeTag: 'Simulation',
        summary: 'Draft compliant welcome & follow-up click-to-chat links.',
      },
      {
        id: 'keyword_ideas',
        label: 'SEO Keyword Ideas',
        modeTag: 'Simulation',
        summary: 'Structured commercial, local, and informational topic clusters.',
      },
      {
        id: 'roi_calculator',
        label: 'Marketing ROI Calculator',
        modeTag: 'Simulation',
        summary: 'Transparent CPL, customer, revenue, and profit scenarios.',
      },
    ],
  },
];

interface GrowthLabPageProps {
  initialTool?: string | null;
  navigate: (to: string) => void;
}

export function GrowthLabPage({ initialTool, navigate }: GrowthLabPageProps) {
  const validIds = new Set<string>(TOOL_GROUPS.flatMap((g) => g.tools.map((t) => t.id)));
  const [activeTool, setActiveTool] = useState<GrowthToolId>(
    initialTool && validIds.has(initialTool) ? (initialTool as GrowthToolId) : 'seo_checker',
  );
  const [leadContext, setLeadContext] = useState<{
    toolType: string;
    service: string;
    url: string;
    auditReference: string | null;
  } | null>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);
  const leadSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialTool && validIds.has(initialTool)) {
      setActiveTool(initialTool as GrowthToolId);
    }
  }, [initialTool]);

  const handleSelectTool = (toolId: GrowthToolId) => {
    setActiveTool(toolId);
    navigate(`/growth-lab?tool=${toolId}`);
    requestAnimationFrame(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleRequestReport = (ctx: {
    toolType: string;
    service: string;
    url: string;
    auditReference: string | null;
  }) => {
    setLeadContext(ctx);
    requestAnimationFrame(() => {
      leadSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Editorial Growth Lab Header */}
      <section className="bg-gradient-to-b from-[#FAF6F0] to-[#F3EBDD]/65 border-b border-[#E4DAC9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4 animate-gi-fade-up">
            <p className="text-xs font-semibold tracking-wider text-[#681F43]">
              GI DIGITAL Growth Lab · Free Business Analysis Centre
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#242326] text-balance leading-[1.08]">
              Free preliminary audits &amp; growth calculators.
            </h1>
            <p className="text-sm sm:text-base text-[#5A575E] leading-relaxed max-w-2xl">
              Run any tool immediately without an account. Each category clearly separates live
              public HTML inspections from guided manual checklists and editable planning
              simulations.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#5A575E] pt-2 border-t border-[#D8CCB8]">
              <span>Live Audit — Real server-side HTML fetch</span>
              <span>Manual Audit — Structured self-checklist</span>
              <span>Simulation — Editable formula models</span>
            </div>
          </div>

          <div className="lg:col-span-5 animate-gi-fade-up gi-delay-2">
            <div className="aspect-[16/10] rounded-sm overflow-hidden border border-[#E4DAC9] bg-[#242326] shadow-[0_20px_40px_-28px_rgba(36,35,38,0.4)]">
              <img
                src="/assets/3d/growthlab-studio.webp"
                alt="GI DIGITAL Growth Lab editorial table with grid paper, burgundy notebook, and copper ruler"
                width={1100}
                height={620}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Visual Category-Grouped Tool Cards */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {TOOL_GROUPS.slice(0, 2).map((group) => (
              <section key={group.title} className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#E4DAC9]">
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#242326]">
                    {group.title}
                  </h2>
                  <span className={`text-xs font-semibold ${group.accentClass}`}>
                    {group.modeLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {group.tools.map((t) => {
                    const active = activeTool === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => handleSelectTool(t.id)}
                        aria-pressed={active}
                        className={`group text-left gi-tilt-card rounded-sm overflow-hidden flex flex-col justify-between border transition-all ${
                          active
                            ? 'bg-[#FAF6F0] border-[#681F43] ring-1 ring-[#681F43]/30'
                            : 'bg-white border-[#E4DAC9] hover:border-[#681F43]/70'
                        }`}
                      >
                        <div>
                          <div className="aspect-[16/9] border-b border-[#E4DAC9] overflow-hidden bg-[#FAF6F0]">
                            <GrowthLabThumbnail
                              toolId={t.id}
                              className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                          </div>
                          <div className="p-4 space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#9F7541]">
                              <span>{t.modeTag}</span>
                              {active && <span className="text-[#681F43] font-semibold">Active</span>}
                            </div>
                            <div className="font-display text-lg font-semibold text-[#242326] group-hover:text-[#681F43] transition-colors leading-snug">
                              {t.label}
                            </div>
                            <p className="text-xs text-[#5A575E] leading-relaxed">{t.summary}</p>
                          </div>
                        </div>
                        <div className="px-4 pb-4 pt-1">
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#681F43]">
                            {active ? 'Open below' : 'Launch tool'}
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          {TOOL_GROUPS.slice(2).map((group) => (
            <section key={group.title} className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#E4DAC9]">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#242326]">
                  {group.title}
                </h2>
                <span className={`text-xs font-semibold ${group.accentClass}`}>
                  {group.modeLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {group.tools.map((t) => {
                  const active = activeTool === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleSelectTool(t.id)}
                      aria-pressed={active}
                      className={`group text-left gi-tilt-card rounded-sm overflow-hidden flex flex-col justify-between border transition-all ${
                        active
                          ? 'bg-[#FAF6F0] border-[#681F43] ring-1 ring-[#681F43]/30'
                          : 'bg-white border-[#E4DAC9] hover:border-[#681F43]/70'
                      }`}
                    >
                      <div>
                        <div className="aspect-[16/9] border-b border-[#E4DAC9] overflow-hidden bg-[#FAF6F0]">
                          <GrowthLabThumbnail
                            toolId={t.id}
                            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                        <div className="p-4 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#9F7541]">
                            <span>{t.modeTag}</span>
                            {active && <span className="text-[#681F43] font-semibold">Active</span>}
                          </div>
                          <div className="font-display text-lg font-semibold text-[#242326] group-hover:text-[#681F43] transition-colors leading-snug">
                            {t.label}
                          </div>
                          <p className="text-xs text-[#5A575E] leading-relaxed">{t.summary}</p>
                        </div>
                      </div>
                      <div className="px-4 pb-4 pt-1">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#681F43]">
                          {active ? 'Open below' : 'Launch tool'}
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Active Tool Workspace */}
        <div ref={workspaceRef} className="scroll-mt-24 pt-4">
          {activeTool === 'seo_checker' && (
            <SeoCheckerTool onRequestReport={handleRequestReport} navigate={navigate} />
          )}
          {activeTool === 'gmb_audit' && (
            <GmbAuditTool onRequestReport={handleRequestReport} navigate={navigate} />
          )}
          {activeTool === 'social_audit' && (
            <SocialAuditTool onRequestReport={handleRequestReport} navigate={navigate} />
          )}
          {activeTool === 'landing_checklist' && (
            <LandingChecklistTool onRequestReport={handleRequestReport} navigate={navigate} />
          )}
          {activeTool === 'ads_planner' && (
            <AdsBudgetPlannerTool onRequestReport={handleRequestReport} />
          )}
          {activeTool === 'whatsapp_builder' && (
            <WhatsAppBuilderTool onRequestReport={handleRequestReport} />
          )}
          {activeTool === 'keyword_ideas' && (
            <KeywordIdeasTool onRequestReport={handleRequestReport} />
          )}
          {activeTool === 'roi_calculator' && (
            <RoiCalculatorTool onRequestReport={handleRequestReport} />
          )}
        </div>

        {/* Optional detailed report request form (never blocks basic result!) */}
        <div ref={leadSectionRef} className="pt-8 border-t border-[#E4DAC9] max-w-3xl">
          <LeadCaptureForm
            defaultService={leadContext?.service || 'Detailed Audit Review'}
            defaultWebsiteUrl={leadContext?.url || ''}
            leadSource="growth_lab"
            toolType={leadContext?.toolType || activeTool}
            auditReference={leadContext?.auditReference || null}
            heading="Get My Detailed Growth Report"
            subheading="Optional: ask the GI DIGITAL team to review your preliminary result personally and send a prioritized roadmap."
            submitLabel="Request Detailed Expert Review"
          />
        </div>
      </div>
    </div>
  );
}
