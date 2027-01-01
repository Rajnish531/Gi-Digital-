import { GlobalSeoWorkspaceVisual } from './GlobalMarketVisuals.tsx';
import {
  EmailMarketingVisual,
  LeadGenFunnelVisual,
  LocalSeoGmbVisual,
  MarketingAnalyticsDashboardVisual,
  MetaAdsVisual,
  SocialMediaVisual,
  WebDevVisual,
  WhatsAppMarketingVisual,
} from './ServiceFunctionMockups.tsx';

export const SERVICE_IMAGE_MAP: Record<string, { label: string; visualType: string }> = {
  'seo-services': {
    label: 'Global SEO & Worldwide Ranking Dashboard',
    visualType: 'Interactive World Map + Country SERP Rankings',
  },
  'local-seo-google-business': {
    label: 'Local SEO & Google Business Profile Manager',
    visualType: 'Storefront Map Pin + Listing & Reviews',
  },
  'meta-advertising': {
    label: 'Paid Social Ads Campaign Workspace',
    visualType: 'Campaign Dashboard + Sponsored Ad Preview',
  },
  'whatsapp-automation': {
    label: 'WhatsApp Business Inbox & Flow',
    visualType: 'Messaging Templates + Automation Flowchart',
  },
  'social-media-management': {
    label: 'Social Content Calendar & Post Studio',
    visualType: 'IG/FB Previews + Reels + Weekly Calendar',
  },
  'email-marketing': {
    label: 'Email Campaign & Nurture Dashboard',
    visualType: 'Newsletter Preview + Segments + Sequence',
  },
  'website-landing-pages': {
    label: 'Responsive Website Design & Build',
    visualType: 'Desktop, Tablet & Mobile Synced Preview',
  },
  'lead-generation-cro': {
    label: 'Lead Generation → CRM Funnel',
    visualType: '6-Stage Visitor-to-Customer Flow',
  },
};

export function MarketingAnalyticsIllustration() {
  return <MarketingAnalyticsDashboardVisual />;
}

interface ServiceVisualProps {
  slug: string;
  className?: string;
  aspectClassName?: string;
  imageClassName?: string;
  priority?: boolean;
  variant?: 'card' | 'feature';
}

export function ServiceVisual({
  slug,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  variant = 'card',
}: ServiceVisualProps) {
  const isFeature = variant === 'feature';

  // Feature mode expands naturally to keep all interactive dashboards crystal clear without clipping
  const wrapperClass = isFeature
    ? `w-full ${className}`
    : `${aspectClassName} w-full overflow-hidden ${className}`;

  switch (slug) {
    case 'seo-services':
      return (
        <div className={wrapperClass}>
          <GlobalSeoWorkspaceVisual variant={isFeature ? 'feature' : 'card'} />
        </div>
      );
    case 'local-seo-google-business':
      return (
        <div className={wrapperClass}>
          <LocalSeoGmbVisual variant={variant} />
        </div>
      );
    case 'meta-advertising':
      return (
        <div className={wrapperClass}>
          <MetaAdsVisual variant={variant} />
        </div>
      );
    case 'whatsapp-automation':
      return (
        <div className={wrapperClass}>
          <WhatsAppMarketingVisual variant={variant} />
        </div>
      );
    case 'social-media-management':
      return (
        <div className={wrapperClass}>
          <SocialMediaVisual variant={variant} />
        </div>
      );
    case 'email-marketing':
      return (
        <div className={wrapperClass}>
          <EmailMarketingVisual variant={variant} />
        </div>
      );
    case 'website-landing-pages':
      return (
        <div className={wrapperClass}>
          <WebDevVisual variant={variant} />
        </div>
      );
    case 'lead-generation-cro':
    default:
      return (
        <div className={wrapperClass}>
          <LeadGenFunnelVisual variant={variant} />
        </div>
      );
  }
}
