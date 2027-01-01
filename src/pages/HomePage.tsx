import { useState } from 'react';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import type { ServiceDefinition } from '../data/defaultServices.ts';
import { DigitalGrowthVisual } from '../components/DigitalGrowthVisual.tsx';
import { ScrollReveal } from '../components/ScrollReveal.tsx';
import { ServiceVisual } from '../components/ServiceVisuals.tsx';
import { GrowthLabThumbnail } from '../components/GrowthLabThumbnails.tsx';
import {
  GlobalMarketingDashboardVisual,
  GlobalSeoWorkspaceVisual,
} from '../components/GlobalMarketVisuals.tsx';

interface HomePageProps {
  services: Array<ServiceDefinition & { id?: string; isActive?: boolean }>;
  navigate: (to: string) => void;
}

const GROWTH_LAB_PREVIEW = [
  {
    id: 'seo_checker',
    category: 'Live Audit',
    title: 'Website SEO Audit',
    description:
      'Inspect live public HTML for titles, meta descriptions, H1 structure, canonicals, HTTPS, sitemap, alt tags, and Open Graph.',
  },
  {
    id: 'gmb_audit',
    category: 'Manual Audit',
    title: 'Google Business Profile Audit',
    description:
      'Review profile completeness, local categories, photo checklist, and review response readiness honestly.',
  },
  {
    id: 'social_audit',
    category: 'Manual Audit',
    title: 'Social Media Audit',
    description:
      'Assess bio clarity, contact paths, brand consistency, content pillars, and posting rhythm without scraping.',
  },
  {
    id: 'ads_planner',
    category: 'Simulation',
    title: 'Ads Budget Calculator',
    description:
      'Model transparent prospecting, testing, and retargeting splits using your own editable assumptions.',
  },
  {
    id: 'whatsapp_builder',
    category: 'Simulation',
    title: 'WhatsApp Campaign Builder',
    description:
      'Preview compliant welcome, enquiry, offer, and follow-up templates and build safe click-to-chat links.',
  },
  {
    id: 'keyword_ideas',
    category: 'Simulation',
    title: 'SEO Keyword Ideas',
    description:
      'Generate structured commercial, informational, and local keyword themes without fabricated search volumes.',
  },
  {
    id: 'roi_calculator',
    category: 'Simulation',
    title: 'Marketing ROI Calculator',
    description:
      'Calculate cost per lead, estimated customers, revenue, and gross profit using transparent formulas.',
  },
  {
    id: 'landing_checklist',
    category: 'Live Audit',
    title: 'Landing Page Conversion Checker',
    description:
      'Combine real HTML signal checks with a focused 5-point UX checklist before scaling paid traffic.',
  },
];

const HOME_FAQS = [
  {
    q: 'Are the Growth Lab audit tools genuinely free?',
    a: 'Yes. You can run preliminary checks, checklists, and calculators immediately without creating an account or paying a fee. Detailed expert reviews and ongoing management are optional paid services.',
  },
  {
    q: 'Do you guarantee Google rankings or specific lead volumes?',
    a: 'No. Search engines, ad auctions, and buyer behavior vary across industries and cities. We focus on sound technical foundations, honest reporting, disciplined testing, and fast lead follow-up.',
  },
  {
    q: 'What makes the Website SEO Checker different from generic mock tools?',
    a: 'It genuinely fetches accessible public HTML on our server with strict security checks and inspects real tags — never fabricated Lighthouse scores or random numbers.',
  },
  {
    q: 'Do you work with businesses outside India?',
    a: 'Yes. While rooted in India, our workflows, currency options (INR and USD), and reporting are built for both Indian and international clients.',
  },
  {
    q: 'Is my enquiry data kept private?',
    a: 'Yes. Lead submissions require explicit consent and are stored securely in our private PostgreSQL database accessible only to authorized GI DIGITAL administrators.',
  },
];

const INDUSTRIES = [
  'Healthcare & Clinics',
  'Education & Coaching',
  'Real Estate & Architecture',
  'Retail & D2C Brands',
  'Professional Services',
  'Hospitality & Wellness',
  'Manufacturing & B2B Exporters',
  'Local Service Businesses',
];

export function HomePage({ services, navigate }: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const rawWhatsApp = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined) ?? '';
  const cleanWhatsApp = rawWhatsApp.replace(/\D+/g, '');

  return (
    <div className="overflow-x-clip">
      {/* 1. Asymmetric Editorial Hero with Subtle Layered Depth */}
      <section className="relative bg-gradient-to-b from-[#FAF6F0] via-[#F7F1E7] to-[#FAF6F0] border-b border-[#E4DAC9]/70">
        {/* Subtle restrained architectural grid backdrop */}
        <svg
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full opacity-[0.38]"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="giHeroGrid" width="72" height="72" patternUnits="userSpaceOnUse">
              <path
                d="M 72 0 L 0 0 0 72"
                fill="none"
                stroke="#E4DAC9"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#giHeroGrid)" />
        </svg>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-14 md:pt-12 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 lg:space-y-7">
              <div className="space-y-5">
                <p className="animate-gi-hero-settle text-xs font-semibold tracking-wider text-[#681F43]">
                  GI DIGITAL by Global Infosoft · India &amp; Global
                </p>

                <h1 className="animate-gi-hero-settle font-display text-[clamp(2.25rem,4.2vw,3.65rem)] font-semibold leading-[1.06] tracking-tight text-[#242326] text-balance">
                  Your Business Deserves More Than Just Online Presence.
                </h1>

                <p className="animate-gi-hero-settle text-base sm:text-lg text-[#5A575E] leading-relaxed max-w-xl">
                  We turn digital visibility into meaningful business growth through SEO,
                  advertising, automation, and intelligent marketing.
                </p>
              </div>

              <div className="space-y-5 animate-gi-hero-settle">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigate('/growth-lab?tool=seo_checker')}
                    className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-[#FAF6F0] bg-[#681F43] hover:bg-[#43162F] rounded-sm transition-all duration-200 shadow-sm hover:shadow-md whitespace-nowrap"
                  >
                    GET A FREE GROWTH AUDIT
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/growth-lab')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-[#43162F] bg-[#F3EBDD] hover:bg-white border border-[#D8CCB8] hover:border-[#681F43]/50 rounded-sm transition-colors duration-200 whitespace-nowrap"
                  >
                    EXPLORE GROWTH LAB
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-[#5A575E] pt-3 border-t border-[#D8CCB8]">
                  <span className="whitespace-nowrap">No account needed for basic tools</span>
                  <span className="whitespace-nowrap">Honest preliminary diagnostics</span>
                  <span className="whitespace-nowrap">Zero guaranteed-ranking hype</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative">
                {/* Decorative offset copper architectural frame */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-2.5 -right-2.5 top-3 left-3 border border-[#C79A62]/55 rounded-sm pointer-events-none"
                />

                {/* Live Interactive Global SEO & Worldwide Ranking Workspace (accurate world-atlas map) */}
                <div className="relative">
                  <GlobalSeoWorkspaceVisual variant="hero" />
                </div>
              </div>
              <p className="mt-5 text-[11px] text-[#5A575E] text-right hidden sm:block">
                Click any country on the map to inspect illustrative SERP rankings (Demo Data)
              </p>
            </div>
          </div>

          {/* Full-width quiet capability strip below hero split */}
          <div className="mt-14 pt-8 border-t border-[#D8CCB8] grid grid-cols-2 lg:grid-cols-4 gap-8 animate-gi-fade-up gi-delay-4">
            {[
              {
                num: '01',
                title: 'Search & Local SEO',
                text: 'Technical clarity and local visibility grounded in clean site structure.',
              },
              {
                num: '02',
                title: 'Paid Social Ads',
                text: 'Disciplined Facebook & Instagram lead campaigns with clear tracking.',
              },
              {
                num: '03',
                title: 'WhatsApp Workflows',
                text: 'Fast, consent-based click-to-chat journeys and reply templates.',
              },
              {
                num: '04',
                title: 'Conversion & CRM',
                text: 'Structured landing pages and lead pipelines so enquiries do not slip away.',
              },
            ].map((item) => (
              <div key={item.num}>
                <div className="font-mono-tabular text-sm font-medium text-[#681F43]">
                  {item.num}
                </div>
                <div className="font-semibold text-sm text-[#242326] mt-1">{item.title}</div>
                <p className="text-xs text-[#5A575E] mt-1 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          {/* Interactive Animated Digital Marketing Growth Ecosystem */}
          <ScrollReveal className="mt-16" delayMs={80}>
            <DigitalGrowthVisual navigate={navigate} />
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Services Overview — Image-Rich Editorial Showcase */}
      <section className="bg-white border-b border-[#E4DAC9] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4DAC9]">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#9F7541]">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#242326] text-balance">
                Focused digital marketing services built around enquiries.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#681F43] hover:text-[#43162F] whitespace-nowrap shrink-0"
            >
              View all 8 services
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </ScrollReveal>

          {/* Asymmetric Bento Hierarchy: 2 Wide Featured Horizontal Cards + 6 Functional Editorial Cards */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {services.slice(0, 2).map((service, idx) => (
                <ScrollReveal key={service.slug} delayMs={idx * 70}>
                  <article
                    onClick={() => navigate(`/services/${service.slug}`)}
                    className="group gi-card-lift h-full cursor-pointer bg-[#FAF6F0]/65 hover:bg-white border border-[#E4DAC9] hover:border-[#681F43]/70 rounded-sm overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
                  >
                    <div className="sm:col-span-7">
                      <ServiceVisual
                        slug={service.slug}
                        aspectClassName="aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[260px]"
                        className="border-b sm:border-b-0 sm:border-r border-[#E4DAC9]"
                        priority={idx === 0}
                        variant="card"
                      />
                    </div>
                    <div className="sm:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="font-mono-tabular text-xs font-medium text-[#9F7541]">
                          0{idx + 1} · Marquee Service
                        </div>
                        <h3 className="font-display text-2xl font-semibold text-[#242326] leading-snug group-hover:text-[#681F43] transition-colors">
                          {service.shortTitle}
                        </h3>
                        <p className="text-sm text-[#5A575E] leading-relaxed">{service.summary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/services/${service.slug}`);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#681F43] hover:text-[#43162F] w-fit"
                      >
                        Explore scope
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(2, 8).map((service, idx) => (
                <ScrollReveal key={service.slug} delayMs={(idx % 3) * 60}>
                  <article
                    onClick={() => navigate(`/services/${service.slug}`)}
                    className="group gi-card-lift h-full cursor-pointer bg-[#FAF6F0]/45 hover:bg-white border border-[#E4DAC9] hover:border-[#681F43]/70 rounded-sm overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <ServiceVisual
                        slug={service.slug}
                        aspectClassName="aspect-[4/3]"
                        className="border-b border-[#E4DAC9]"
                        variant="card"
                      />
                      <div className="p-5 sm:p-6 space-y-2.5">
                        <div className="font-mono-tabular text-xs font-medium text-[#9F7541]">
                          {String(idx + 3).padStart(2, '0')}
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[#242326] leading-snug group-hover:text-[#681F43] transition-colors">
                          {service.shortTitle}
                        </h3>
                        <p className="text-sm text-[#5A575E] leading-relaxed line-clamp-3">
                          {service.summary}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/services/${service.slug}`);
                        }}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#681F43] hover:text-[#43162F]"
                      >
                        Explore scope
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2B. Dedicated Global Digital Marketing Coverage Showcase */}
      <section className="bg-[#FAF6F0] border-b border-[#E4DAC9] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#681F43]">
                India &amp; International Reach
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#242326] text-balance">
                Global digital marketing intelligence built for multi-country growth.
              </h2>
              <p className="text-sm sm:text-base text-[#5A575E] leading-relaxed">
                Explore how we structure search, paid media, messaging, and reporting across India,
                USA, UK, Canada, UAE, Australia, Germany, and Singapore.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/services/seo-services')}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#681F43] hover:text-[#43162F] whitespace-nowrap shrink-0"
            >
              Explore Global SEO
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </ScrollReveal>

          <ScrollReveal delayMs={60}>
            <GlobalMarketingDashboardVisual />
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Growth Lab Showcase — All 8 Tools with Unique Visuals */}
      <section className="py-20 max-w-7xl mx-auto px-5 sm:px-8">
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#681F43]">
              GI DIGITAL Growth Lab
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#242326] text-balance">
              Test practical preliminary audit tools before hiring anyone.
            </h2>
            <p className="text-sm sm:text-base text-[#5A575E] leading-relaxed max-w-xl">
              Every tool clearly states whether it runs a live public HTML inspection, a guided
              manual audit, or an interactive planning simulation. No fake scores, no forced signup
              wall.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/growth-lab')}
                className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF6F0] bg-[#43162F] hover:bg-[#681F43] rounded-sm transition-colors"
              >
                Open All 8 Growth Lab Tools
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/9] rounded-sm overflow-hidden border border-[#E4DAC9] bg-[#242326] shadow-[0_20px_40px_-28px_rgba(36,35,38,0.4)]">
              <img
                src="/assets/3d/growthlab-studio.webp"
                alt="Editorial strategy table with ivory paper grids, burgundy notebook, and copper architectural ruler"
                width={1100}
                height={620}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GROWTH_LAB_PREVIEW.map((tool, idx) => (
            <ScrollReveal key={tool.id} delayMs={(idx % 4) * 55}>
              <button
                type="button"
                onClick={() => navigate(`/growth-lab?tool=${tool.id}`)}
                className="w-full h-full text-left gi-tilt-card bg-white border border-[#E4DAC9] hover:border-[#681F43] rounded-sm overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/9] border-b border-[#E4DAC9] overflow-hidden bg-[#FAF6F0]">
                    <GrowthLabThumbnail
                      toolId={tool.id}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="text-xs font-medium text-[#9F7541]">{tool.category}</div>
                    <h3 className="font-display text-lg font-semibold text-[#242326] group-hover:text-[#681F43] transition-colors leading-snug">
                      {tool.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A575E] leading-relaxed">
                      {tool.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#681F43]">
                    Try tool
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 4. How It Works */}
      <section id="how-it-works" className="bg-[#43162F] text-[#F3EBDD] py-20">
        <ScrollReveal className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#C79A62]">How We Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] text-balance">
              From honest preliminary review to disciplined execution.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 border-t border-white/15 pt-10">
            {[
              {
                step: '01',
                title: 'Run a Preliminary Check',
                detail:
                  'Use Growth Lab tools to inspect your website HTML, local profile checklist, or ad economics immediately.',
              },
              {
                step: '02',
                title: 'Share Business Goals',
                detail:
                  'Optionally request a detailed expert review with your city, service priority, and budget comfort.',
              },
              {
                step: '03',
                title: 'Receive a Clear Plan',
                detail:
                  'We review every enquiry manually and prepare a prioritized roadmap with transparent scope and limitations.',
              },
              {
                step: '04',
                title: 'Execute & Measure',
                detail:
                  'Implement fixes, launch tracked campaigns, and monitor actual enquiry quality through clean follow-up.',
              },
            ].map((item) => (
              <div key={item.step} className="space-y-3">
                <div className="font-mono-tabular text-sm text-[#C79A62]">{item.step}</div>
                <h3 className="font-display text-xl font-semibold text-[#FAF6F0]">{item.title}</h3>
                <p className="text-sm text-[#DFD5C5] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Why Choose Us + Honesty Commitment */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-[#E4DAC9] bg-[#F3EBDD]">
              <img
                src="/assets/3d/agency-methodology.webp"
                alt="Calm editorial agency meeting room with warm ivory walls, burgundy chairs, dark graphite table, and copper light"
                width={1000}
                height={750}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold tracking-wider text-[#9F7541]">Why GI DIGITAL</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#242326] text-balance">
              Built on plain reporting and zero fabricated proof.
            </h2>
            <p className="text-sm sm:text-base text-[#5A575E] leading-relaxed">
              Many agency websites display invented client logos, placeholder star ratings, and
              guaranteed ranking promises. We intentionally omit unverified claims. Case studies and
              client outcomes are published here only when real, verifiable project data is approved
              for sharing.
            </p>

            <ul className="space-y-4 pt-2 border-t border-[#E4DAC9]">
              <li className="flex gap-4">
                <span className="font-mono-tabular text-xs font-medium text-[#681F43] pt-1">01</span>
                <div>
                  <div className="text-sm font-semibold text-[#242326]">Clear Scope Before Spend</div>
                  <p className="text-sm text-[#5A575E] mt-0.5">
                    Every proposal separates technical fixes, content deliverables, and optional paid
                    ad spend.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="font-mono-tabular text-xs font-medium text-[#681F43] pt-1">02</span>
                <div>
                  <div className="text-sm font-semibold text-[#242326]">Ownership Stays With You</div>
                  <p className="text-sm text-[#5A575E] mt-0.5">
                    Your website domain, ad accounts, pixel history, and enquiry database remain
                    yours.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="font-mono-tabular text-xs font-medium text-[#681F43] pt-1">03</span>
                <div>
                  <div className="text-sm font-semibold text-[#242326]">Consent-First Lead Systems</div>
                  <p className="text-sm text-[#5A575E] mt-0.5">
                    No unsolicited WhatsApp blasting or purchased email lists — just clean inbound
                    growth.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </ScrollReveal>
      </section>

      {/* 6. Industries Served */}
      <section className="bg-[#F3EBDD] border-y border-[#E4DAC9] py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#242326]">
              Industries We Support
            </h2>
            <p className="text-sm text-[#5A575E]">
              Practical search, advertising, and enquiry workflows across local and B2B markets.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4 border-t border-[#D8CCB8] pt-6">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind}
                className="text-sm font-medium text-[#242326] py-1.5 border-b border-[#D8CCB8]/60"
              >
                {ind}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-20 space-y-8">
        <div className="space-y-2 text-center">
          <p className="text-xs font-semibold tracking-wider text-[#9F7541]">Common Questions</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#242326]">
            Straight answers before we start.
          </h2>
        </div>

        <div className="divide-y divide-[#E4DAC9] border-y border-[#E4DAC9]">
          {HOME_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left text-base font-semibold text-[#242326] hover:text-[#681F43] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#681F43] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm text-[#5A575E] leading-relaxed max-w-2xl">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. Final Enquiry CTA Band */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="bg-[#681F43] text-[#FAF6F0] rounded-sm p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-balance">
              First make it work. Then make it big.
            </h2>
            <p className="text-sm sm:text-base text-[#EBDCE3] leading-relaxed">
              Run a free preliminary check in Growth Lab or request a tailored proposal from our
              team at GI DIGITAL.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#F3EBDD] text-[#43162F] hover:bg-white rounded-sm transition-colors whitespace-nowrap"
            >
              Request a Proposal
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            {cleanWhatsApp && (
              <a
                href={`https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(
                  'Hello GI DIGITAL, I would like to request a growth consultation.',
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold border border-[#C79A62] text-[#FAF6F0] hover:bg-[#43162F] rounded-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#C79A62]" />
                WhatsApp Us
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
