import { ArrowRight, Check } from 'lucide-react';
import type { ServiceDefinition } from '../data/defaultServices.ts';
import { ScrollReveal } from '../components/ScrollReveal.tsx';
import { MarketingAnalyticsIllustration, ServiceVisual } from '../components/ServiceVisuals.tsx';

interface ServicesPageProps {
  services: Array<ServiceDefinition & { id?: string }>;
  navigate: (to: string) => void;
}

const TOOL_LABELS: Record<string, string> = {
  seo_checker: 'Website SEO Checker',
  gmb_audit: 'Google Business Profile Audit',
  meta_audit: 'Ads Budget Planner',
  ads_planner: 'Ads Budget Planner',
  whatsapp_builder: 'WhatsApp Message Builder',
  social_audit: 'Social Media Profile Audit',
  roi_calculator: 'Marketing ROI Calculator',
  landing_checklist: 'Landing Page Conversion Checklist',
};

const CATEGORY_GROUPS = [
  { id: 'seo-services', label: 'SEO & Search' },
  { id: 'local-seo-google-business', label: 'Local & GMB' },
  { id: 'meta-advertising', label: 'Paid Social' },
  { id: 'whatsapp-automation', label: 'WhatsApp' },
  { id: 'social-media-management', label: 'Social Content' },
  { id: 'email-marketing', label: 'Email' },
  { id: 'website-landing-pages', label: 'Web & Landing' },
  { id: 'lead-generation-cro', label: 'Lead Gen & CRO' },
];

export function ServicesPage({ services, navigate }: ServicesPageProps) {
  return (
    <div className="space-y-20">
      {/* Editorial Intro Band with Bespoke Marketing Analytics Artwork */}
      <section className="bg-gradient-to-b from-[#FAF6F0] to-[#F3EBDD]/60 border-b border-[#E4DAC9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5 animate-gi-fade-up">
            <p className="text-xs font-semibold tracking-wider text-[#9F7541]">
              GI DIGITAL Services
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#242326] text-balance leading-[1.08]">
              Digital growth services designed for clear deliverables.
            </h1>
            <p className="text-base text-[#5A575E] leading-relaxed max-w-xl">
              Every engagement pairs practical execution with transparent scope and honest
              measurement — never guaranteed ranking promises or bloated retainers.
            </p>

            {/* Quick editorial jump links */}
            <div className="flex flex-wrap gap-2 pt-3">
              {CATEGORY_GROUPS.map((g) => (
                <a
                  key={g.id}
                  href={`#${g.id}`}
                  className="px-3 py-1.5 text-xs font-medium text-[#43162F] bg-white border border-[#D8CCB8] hover:border-[#681F43] rounded-sm transition-colors whitespace-nowrap"
                >
                  {g.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 animate-gi-hero-settle">
            <MarketingAnalyticsIllustration />
          </div>
        </div>
      </section>

      {/* Alternating Image-and-Text Service Editorial Sections */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        {services.map((service, idx) => {
          const reversed = idx % 2 === 1;
          const matchingToolLabel = TOOL_LABELS[service.relatedToolId] || 'Growth Lab';

          return (
            <ScrollReveal key={service.slug} delayMs={40}>
              <article
                id={service.slug}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center pb-16 border-b border-[#E4DAC9] last:border-b-0 last:pb-0 group"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <ServiceVisual
                    slug={service.slug}
                    variant="feature"
                    priority={idx < 2}
                  />
                </div>

                <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tabular font-medium text-[#9F7541]">
                      Service {String(idx + 1).padStart(2, '0')} · {service.shortTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/growth-lab?tool=${service.relatedToolId}`)}
                      className="font-medium text-[#681F43] underline underline-offset-4 hover:text-[#43162F]"
                    >
                      Try {matchingToolLabel}
                    </button>
                  </div>

                  <h2 className="font-display text-3xl font-semibold text-[#242326] text-balance leading-tight">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#5A575E] leading-relaxed">
                    {service.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-[#E4DAC9]">
                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold tracking-wider text-[#681F43]">
                        What Is Included
                      </h3>
                      <ul className="space-y-2 text-sm text-[#242326]">
                        {service.included.slice(0, 3).map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-[#681F43] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-xs font-semibold tracking-wider text-[#9F7541]">
                        Key Deliverables
                      </h3>
                      <ul className="space-y-2 text-sm text-[#5A575E]">
                        {service.deliverables.slice(0, 3).map((del) => (
                          <li key={del} className="flex items-start gap-2">
                            <span className="text-[#C79A62] font-bold">·</span>
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    <button
                      type="button"
                      onClick={() => navigate(`/services/${service.slug}`)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#FAF6F0] bg-[#681F43] hover:bg-[#43162F] rounded-sm transition-colors"
                    >
                      View full scope
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/contact?service=${encodeURIComponent(service.shortTitle)}`)
                      }
                      className="text-sm font-semibold text-[#43162F] underline underline-offset-4 hover:text-[#681F43]"
                    >
                      Request a proposal
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>

      {/* How Our Process Works + Consultation Band */}
      <section className="bg-[#43162F] text-[#F3EBDD] py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#C79A62]">
                Delivery Standard
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#FAF6F0]">
                Clear scope before spend. Honest reporting every month.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#F3EBDD] text-[#43162F] hover:bg-white rounded-sm transition-colors whitespace-nowrap self-start"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/15 pt-8 text-sm">
            {[
              { step: '01', label: 'Baseline Audit', text: 'Inspect live signals and current enquiry gaps.' },
              { step: '02', label: 'Roadmap & Scope', text: 'Agree deliverables and budget comfort upfront.' },
              { step: '03', label: 'Disciplined Rollout', text: 'Execute fixes, campaigns, and follow-up flows.' },
              { step: '04', label: 'Measured Review', text: 'Track actual enquiry quality without vanity fluff.' },
            ].map((item) => (
              <div key={item.step} className="space-y-1.5">
                <div className="font-mono-tabular text-xs text-[#C79A62]">{item.step}</div>
                <div className="font-display text-lg font-semibold text-[#FAF6F0]">
                  {item.label}
                </div>
                <p className="text-xs text-[#DFD5C5] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
