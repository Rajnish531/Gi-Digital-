import {
  ArrowRight,
  BarChart3,
  Calendar,
  Check,
  CheckCheck,
  Clock,
  Eye,
  Film,
  Heart,
  Image as ImageIcon,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  MousePointerClick,
  Send,
  Smartphone,
  Star,
  Store,
  Tablet,
  Target,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';

interface MockupProps {
  variant?: 'card' | 'feature';
  className?: string;
}

function DemoTag({ label = 'DEMO DATA', dark = false }: { label?: string; dark?: boolean }) {
  return (
    <span
      className={`font-mono-tabular text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[2px] border whitespace-nowrap shrink-0 ${
        dark
          ? 'border-[#C79A62]/70 text-[#E8C798] bg-[#2B1523]'
          : 'border-[#C79A62] text-[#681F43] bg-[#F3EBDD]'
      }`}
    >
      {label}
    </span>
  );
}

/* =========================================================================
   B. LOCAL SEO & GOOGLE BUSINESS PROFILE
   ========================================================================= */
export function LocalSeoGmbVisual({ variant = 'feature', className = '' }: MockupProps) {
  const isCard = variant === 'card';

  return (
    <div
      className={`w-full h-full bg-[#FAF6F0] text-[#242326] flex flex-col justify-between overflow-hidden ${
        isCard ? 'p-3' : 'gi-stage-3d rounded-sm border border-[#D8CCB8] p-4 sm:p-5'
      } ${className}`}
    >
      {/* Top chrome */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E4DAC9]">
        <div className="flex items-center gap-1.5 min-w-0">
          <MapPin className="w-3.5 h-3.5 text-[#681F43] shrink-0" />
          <span className={`${isCard ? 'text-[10.5px]' : 'text-xs'} font-semibold truncate`}>
            Local Search &amp; Business Profile Manager
          </span>
        </div>
        <DemoTag label="SAMPLE LISTING" />
      </div>

      {/* Main Split: Map + Storefront + Profile Listing */}
      <div className={`grid grid-cols-12 gap-2.5 flex-1 ${isCard ? 'py-2' : 'py-3.5'} min-h-0`}>
        {/* Map panel with animated copper pin & storefront */}
        <div className="col-span-5 relative bg-[#EDE3D1] border border-[#D8CCB8] rounded-[2px] overflow-hidden flex flex-col justify-between p-2">
          {/* Clean architectural street map */}
          <svg
            viewBox="0 0 220 180"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <rect width="220" height="180" fill="#EAE0CE" />
            <g fill="#DFD2BC">
              <rect x="14" y="14" width="52" height="36" rx="2" />
              <rect x="82" y="12" width="60" height="44" rx="2" />
              <rect x="158" y="16" width="48" height="40" rx="2" />
              <rect x="16" y="72" width="48" height="50" rx="2" />
              <rect x="156" y="78" width="50" height="52" rx="2" />
              <rect x="20" y="138" width="76" height="30" rx="2" />
              <rect x="114" y="142" width="90" height="28" rx="2" />
            </g>
            <g stroke="#FAF6F0" strokeWidth="7">
              <line x1="0" y1="62" x2="220" y2="62" />
              <line x1="0" y1="130" x2="220" y2="130" />
              <line x1="72" y1="0" x2="72" y2="180" />
              <line x1="150" y1="0" x2="150" y2="180" />
            </g>
            <circle
              cx="111"
              cy="94"
              r="24"
              fill="#C79A62"
              fillOpacity="0.22"
              stroke="#C79A62"
              strokeWidth="1.3"
            />
            <circle
              cx="111"
              cy="94"
              r="14"
              fill="#681F43"
              fillOpacity="0.14"
            />
            <g transform="translate(111 86)">
              <path
                d="M 0 -20 C -11 -20 -17 -12 -17 -4 C -17 9 0 24 0 24 C 0 24 17 9 17 -4 C 17 -12 11 -20 0 -20 Z"
                fill="#681F43"
                stroke="#FAF6F0"
                strokeWidth="1.8"
              />
              <circle cx="0" cy="-5" r="5.5" fill="#C79A62" />
            </g>
          </svg>
          <div className="relative z-10 inline-flex items-center gap-1 bg-white/95 border border-[#D8CCB8] px-1.5 py-0.5 rounded-[2px] text-[9px] font-semibold text-[#43162F] w-fit">
            <Store className="w-2.5 h-2.5 text-[#681F43]" /> Storefront Map
          </div>
          {!isCard && (
            <div className="relative z-10 bg-[#242326]/92 text-[#FAF6F0] px-2 py-1 rounded-[2px] text-[9px]">
              Local Pack Search · Near Me
            </div>
          )}
        </div>

        {/* Business Profile Listing Card */}
        <div className="col-span-7 bg-white border border-[#D8CCB8] rounded-[2px] p-2.5 flex flex-col justify-between gap-1.5">
          <div>
            <div className="flex items-start justify-between gap-1.5">
              <div className="min-w-0">
                <div className={`${isCard ? 'text-[10.5px]' : 'text-xs'} font-bold text-[#242326] truncate`}>
                  Local Business Profile
                </div>
                <div className="text-[9.5px] text-[#5A575E] flex items-center gap-1 mt-0.5">
                  <span className="inline-flex items-center text-[#9F7541]">
                    <Star className="w-2.5 h-2.5 fill-[#C79A62] text-[#C79A62]" />
                    <Star className="w-2.5 h-2.5 fill-[#C79A62] text-[#C79A62]" />
                    <Star className="w-2.5 h-2.5 fill-[#C79A62] text-[#C79A62]" />
                    <Star className="w-2.5 h-2.5 fill-[#C79A62] text-[#C79A62]" />
                    <Star className="w-2.5 h-2.5 text-[#C79A62]" />
                  </span>
                  <span>Reviews (Sample)</span>
                </div>
              </div>
              <span className="text-[8.5px] font-semibold px-1.5 py-0.5 bg-[#681F43] text-[#FAF6F0] rounded-[2px] shrink-0">
                Verified Guide
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9.5px] text-[#5A575E]">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-2.5 h-2.5 text-[#681F43]" /> Open 9:00–19:00
              </span>
              <span className="inline-flex items-center gap-1">
                <ImageIcon className="w-2.5 h-2.5 text-[#9F7541]" /> Photos Ready
              </span>
            </div>
          </div>

          {/* Checklist bars */}
          <div className="space-y-1.5 pt-1.5 border-t border-[#E4DAC9]">
            {[
              { label: 'Primary Category & Services', pct: 95, color: '#681F43' },
              { label: 'NAP & Business Hours Match', pct: 85, color: '#C79A62' },
              ...(!isCard
                ? [{ label: 'Review Reply Playbook', pct: 78, color: '#43162F' }]
                : []),
            ].map((row) => (
              <div key={row.label} className="space-y-0.5">
                <div className="flex justify-between text-[9px]">
                  <span className="text-[#242326] font-medium truncate">{row.label}</span>
                  <span className="font-mono-tabular text-[#5A575E]">{row.pct}%</span>
                </div>
                <div className="h-1 bg-[#F3EBDD] rounded-full overflow-hidden">
                  <div className="h-full" style={{ width: `${row.pct}%`, backgroundColor: row.color }} />
                </div>
              </div>
            ))}
          </div>

          {!isCard && (
            <div className="bg-[#FAF6F0] border border-[#E4DAC9] rounded-[2px] p-2 text-[9.5px] flex items-center justify-between gap-2">
              <span className="text-[#43162F] font-medium truncate">
                Latest Review: “Quick response &amp; clear pricing.”
              </span>
              <span className="text-[#681F43] font-semibold shrink-0">Reply ✓</span>
            </div>
          )}
        </div>
      </div>

      {/* Bottom local search summary */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E4DAC9] text-[9.5px]">
        <div className="flex items-center gap-1 text-[#242326] font-medium">
          <Check className="w-3 h-3 text-[#681F43] shrink-0" /> Maps Pin Setup
        </div>
        <div className="flex items-center gap-1 text-[#242326] font-medium">
          <Check className="w-3 h-3 text-[#681F43] shrink-0" /> Photo Checklist
        </div>
        <div className="flex items-center gap-1 text-[#242326] font-medium">
          <Check className="w-3 h-3 text-[#681F43] shrink-0" /> Review System
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   C. FACEBOOK & INSTAGRAM ADS
   ========================================================================= */
export function MetaAdsVisual({ variant = 'feature', className = '' }: MockupProps) {
  const isCard = variant === 'card';

  return (
    <div
      className={`w-full h-full bg-[#24141F] text-[#FAF6F0] flex flex-col justify-between overflow-hidden ${
        isCard ? 'p-3' : 'gi-stage-3d rounded-sm border border-[#4B1A35] p-4 sm:p-5'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
        <div className="flex items-center gap-1.5 min-w-0">
          <Target className="w-3.5 h-3.5 text-[#C79A62] shrink-0" />
          <span className={`${isCard ? 'text-[10.5px]' : 'text-xs'} font-semibold truncate`}>
            Paid Social Ads Manager &amp; Ad Preview
          </span>
        </div>
        <DemoTag label="DEMO DATA" dark />
      </div>

      <div className={`grid grid-cols-12 gap-2.5 flex-1 ${isCard ? 'py-2' : 'py-3.5'} min-h-0`}>
        {/* Laptop Campaign Dashboard */}
        <div className="col-span-7 bg-[#FAF6F0] text-[#242326] rounded-[3px] border border-[#D8CCB8] p-2.5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between border-b border-[#E4DAC9] pb-1.5">
            <span className="text-[10px] font-bold text-[#43162F]">Campaign Dashboard</span>
            <span className="text-[9px] text-[#5A575E] font-mono-tabular">Meta Ads</span>
          </div>

          {/* Budget Split */}
          <div className="space-y-1">
            <div className="flex justify-between text-[9px] text-[#5A575E]">
              <span>Budget Split</span>
              <span className="font-mono-tabular text-[#242326]">50 / 30 / 20</span>
            </div>
            <div className="h-2.5 rounded-[1px] overflow-hidden flex">
              <div className="w-[50%] bg-[#681F43]" />
              <div className="w-[30%] bg-[#C79A62]" />
              <div className="w-[20%] bg-[#242326]" />
            </div>
            <div className="flex gap-2.5 text-[8.5px] text-[#5A575E]">
              <span>■ Prospecting</span>
              <span className="text-[#9F7541]">■ Retarget</span>
              <span>■ Test</span>
            </div>
          </div>

          {/* Ad set table */}
          <div className="space-y-1 text-[9px]">
            {[
              { name: 'Lead Offer A', target: 'Lookalike', bar: 82 },
              { name: 'Carousel B', target: 'City 15km', bar: 64 },
              ...(!isCard ? [{ name: 'Retarget C', target: 'Site Visitors', bar: 91 }] : []),
            ].map((row) => (
              <div
                key={row.name}
                className="grid grid-cols-12 items-center gap-1.5 py-1 border-b border-[#EFE6D8] last:border-b-0"
              >
                <span className="col-span-5 font-semibold text-[#242326] truncate">{row.name}</span>
                <span className="col-span-3 text-[#5A575E] truncate">{row.target}</span>
                <div className="col-span-4 h-1.5 bg-[#E4DAC9] rounded-full overflow-hidden">
                  <div className="h-full bg-[#681F43]" style={{ width: `${row.bar}%` }} />
                </div>
              </div>
            ))}
          </div>

          {/* Funnel mini strip */}
          <div className="grid grid-cols-3 gap-1 pt-1 border-t border-[#E4DAC9] text-center">
            <div className="bg-white border border-[#E4DAC9] rounded-[2px] py-1">
              <div className="text-[8px] text-[#5A575E]">Reach</div>
              <div className="font-mono-tabular text-[10px] font-bold text-[#242326]">48K</div>
            </div>
            <div className="bg-white border border-[#E4DAC9] rounded-[2px] py-1">
              <div className="text-[8px] text-[#5A575E]">Clicks</div>
              <div className="font-mono-tabular text-[10px] font-bold text-[#681F43]">1.2K</div>
            </div>
            <div className="bg-[#681F43] text-[#FAF6F0] rounded-[2px] py-1">
              <div className="text-[8px] text-[#E8C798]">Leads</div>
              <div className="font-mono-tabular text-[10px] font-bold">84</div>
            </div>
          </div>
        </div>

        {/* Realistic Smartphone Ad Preview */}
        <div className="col-span-5 bg-[#161418] rounded-[12px] border-2 border-[#C79A62]/60 p-1.5 flex flex-col">
          <div className="w-8 h-1 bg-white/20 rounded-full mx-auto mb-1.5" />
          <div className="bg-white text-[#242326] rounded-[6px] flex-1 p-2 flex flex-col justify-between gap-1.5">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded-full bg-[#681F43] shrink-0" />
              <div className="min-w-0 leading-none">
                <div className="text-[8.5px] font-bold truncate">Your Brand</div>
                <div className="text-[7.5px] text-[#5A575E]">Sponsored</div>
              </div>
            </div>

            <div className="flex-1 min-h-[48px] rounded-[3px] bg-gradient-to-br from-[#681F43] via-[#43162F] to-[#242326] p-2 flex flex-col justify-end">
              <div className="text-[8px] uppercase tracking-wider text-[#E8C798]">Ad Creative</div>
              <div className={`${isCard ? 'text-[9.5px]' : 'text-[10.5px]'} font-display font-semibold text-[#FAF6F0] leading-tight`}>
                Book a Free Audit
              </div>
            </div>

            <div className="flex items-center justify-between gap-1 pt-0.5">
              <span className="text-[8px] text-[#5A575E] truncate">Learn more</span>
              <span className="px-1.5 py-0.5 bg-[#C79A62] text-[#242326] text-[8px] font-bold rounded-[2px] shrink-0">
                Enquire
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10 text-[9.5px] text-[#DFD5C5]">
        <span className="inline-flex items-center gap-1">
          <Users className="w-3 h-3 text-[#C79A62]" /> Audience Targeting
        </span>
        <span className="inline-flex items-center gap-1">
          <MousePointerClick className="w-3 h-3 text-[#C79A62]" /> Conversion Tracking
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   D. WHATSAPP BUSINESS MARKETING
   ========================================================================= */
export function WhatsAppMarketingVisual({ variant = 'feature', className = '' }: MockupProps) {
  const isCard = variant === 'card';

  return (
    <div
      className={`w-full h-full bg-[#F3EBDD] text-[#242326] flex flex-col justify-between overflow-hidden ${
        isCard ? 'p-3' : 'gi-stage-3d rounded-sm border border-[#D8CCB8] p-4 sm:p-5'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#D8CCB8]">
        <div className="flex items-center gap-1.5 min-w-0">
          <MessageCircle className="w-3.5 h-3.5 text-[#681F43] shrink-0" />
          <span className={`${isCard ? 'text-[10.5px]' : 'text-xs'} font-semibold truncate`}>
            WhatsApp Business Inbox &amp; Automation
          </span>
        </div>
        <DemoTag label="PREVIEW ONLY" />
      </div>

      <div className={`grid grid-cols-12 gap-3 flex-1 ${isCard ? 'py-2' : 'py-3.5'} items-center min-h-0`}>
        {/* Realistic Smartphone Inbox */}
        <div className="col-span-6 h-full bg-[#242326] rounded-[14px] p-1.5 border border-[#C79A62]/50 flex flex-col shadow-lg">
          <div className="bg-[#681F43] text-[#FAF6F0] rounded-t-[8px] px-2.5 py-1.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="w-4 h-4 rounded-full bg-[#C79A62] text-[#242326] text-[8px] font-bold flex items-center justify-center shrink-0">
                GI
              </div>
              <span className="text-[9.5px] font-semibold truncate">Business Inbox</span>
            </div>
            <span className="text-[8px] text-[#E8C798]">Template</span>
          </div>

          <div className="bg-[#FAF6F0] flex-1 rounded-b-[8px] p-2 space-y-1.5 flex flex-col justify-center text-[8.5px] leading-snug">
            <div className="bg-white border border-[#E4DAC9] rounded-[4px] px-2 py-1 max-w-[88%]">
              Hi! I saw your website SEO audit page.
            </div>
            <div className="bg-[#681F43] text-[#FAF6F0] rounded-[4px] px-2 py-1 max-w-[92%] ml-auto">
              Welcome! Share your website URL &amp; city to prepare your checklist.
              <div className="flex justify-end mt-0.5 text-[#E8C798]">
                <CheckCheck className="w-2.5 h-2.5" />
              </div>
            </div>
            {!isCard && (
              <div className="bg-[#EFE4D2] border border-[#C79A62]/50 rounded-[4px] px-2 py-1 max-w-[90%]">
                Follow-up scheduled: Share proposal summary.
              </div>
            )}
          </div>
        </div>

        {/* Connected Automation Flowchart */}
        <div className="col-span-6 space-y-1.5">
          <div className="text-[9.5px] font-semibold uppercase tracking-wider text-[#681F43] mb-1">
            Automation Workflow
          </div>
          {[
            { step: '1', label: 'Website / Ad Click', sub: 'Opt-in chat link' },
            { step: '2', label: 'Welcome Template', sub: 'Instant reply preview' },
            { step: '3', label: 'Qualify Requirement', sub: 'Service & city' },
            ...(!isCard
              ? [{ step: '4', label: 'Team CRM Handoff', sub: 'Human follow-up' }]
              : []),
          ].map((node, i, arr) => (
            <div key={node.step}>
              <div className="bg-white border border-[#D8CCB8] rounded-[2px] px-2.5 py-1.5 flex items-center gap-2">
                <span className="w-4 h-4 rounded-[2px] bg-[#681F43] text-[#FAF6F0] font-mono-tabular text-[9px] font-bold flex items-center justify-center shrink-0">
                  {node.step}
                </span>
                <div className="min-w-0 leading-tight">
                  <div className="text-[9.5px] font-semibold text-[#242326] truncate">
                    {node.label}
                  </div>
                  <div className="text-[8.5px] text-[#5A575E] truncate">{node.sub}</div>
                </div>
              </div>
              {i < arr.length - 1 && (
                <div className="flex justify-center py-0.5">
                  <div className="w-px h-2 bg-[#C79A62]" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-[9px] text-[#5A575E] pt-1.5 border-t border-[#D8CCB8]">
        <span>Consent-based · Official API ready</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#681F43]">
          <Send className="w-2.5 h-2.5" /> Not sent automatically
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   E. SOCIAL MEDIA MANAGEMENT
   ========================================================================= */
export function SocialMediaVisual({ variant = 'feature', className = '' }: MockupProps) {
  const isCard = variant === 'card';
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const slots = [
    { day: 'Mon', type: 'Post', color: '#681F43' },
    { day: 'Wed', type: 'Reel', color: '#C79A62' },
    { day: 'Fri', type: 'Story', color: '#43162F' },
    { day: 'Sun', type: 'Guide', color: '#242326' },
  ];

  return (
    <div
      className={`w-full h-full bg-[#FAF6F0] text-[#242326] flex flex-col justify-between overflow-hidden ${
        isCard ? 'p-3' : 'gi-stage-3d rounded-sm border border-[#D8CCB8] p-4 sm:p-5'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E4DAC9]">
        <div className="flex items-center gap-1.5 min-w-0">
          <Calendar className="w-3.5 h-3.5 text-[#681F43] shrink-0" />
          <span className={`${isCard ? 'text-[10.5px]' : 'text-xs'} font-semibold truncate`}>
            Social Content Workstation &amp; Calendar
          </span>
        </div>
        <DemoTag label="DEMO DATA" />
      </div>

      <div className={`space-y-2.5 flex-1 ${isCard ? 'py-2' : 'py-3'} flex flex-col justify-center`}>
        {/* Row 1: Instagram Post + Reel + Facebook Post Previews */}
        <div className="grid grid-cols-3 gap-2">
          {/* Instagram-style Post */}
          <div className="bg-white border border-[#D8CCB8] rounded-[3px] p-1.5 space-y-1">
            <div className="flex items-center justify-between text-[8px] font-semibold text-[#681F43]">
              <span>IG Post</span>
              <Heart className="w-2.5 h-2.5 text-[#C79A62]" />
            </div>
            <div className="aspect-square rounded-[2px] bg-gradient-to-br from-[#681F43] to-[#3B1128] p-1.5 flex items-end">
              <span className="text-[8.5px] font-display text-[#FAF6F0] leading-tight">
                3 SEO Checks
              </span>
            </div>
            <div className="h-1 bg-[#E4DAC9] rounded w-4/5" />
          </div>

          {/* Reel Thumbnail */}
          <div className="bg-white border border-[#D8CCB8] rounded-[3px] p-1.5 space-y-1">
            <div className="flex items-center justify-between text-[8px] font-semibold text-[#9F7541]">
              <span>Reel</span>
              <Film className="w-2.5 h-2.5 text-[#681F43]" />
            </div>
            <div className="aspect-square rounded-[2px] bg-gradient-to-br from-[#C79A62] to-[#8F6532] p-1.5 flex flex-col items-center justify-center text-[#242326]">
              <div className="w-6 h-6 rounded-full bg-[#FAF6F0]/90 flex items-center justify-center">
                <div className="w-0 h-0 border-l-[6px] border-l-[#681F43] border-y-[4px] border-y-transparent ml-0.5" />
              </div>
              <span className="text-[8px] font-bold mt-1">Local Tip</span>
            </div>
            <div className="h-1 bg-[#E4DAC9] rounded w-3/4" />
          </div>

          {/* Facebook Business Post */}
          <div className="bg-white border border-[#D8CCB8] rounded-[3px] p-1.5 space-y-1">
            <div className="flex items-center justify-between text-[8px] font-semibold text-[#242326]">
              <span>FB Post</span>
              <Eye className="w-2.5 h-2.5 text-[#681F43]" />
            </div>
            <div className="aspect-square rounded-[2px] bg-[#242326] p-1.5 flex flex-col justify-between text-[#FAF6F0]">
              <span className="text-[7.5px] text-[#E8C798]">Brand Guide</span>
              <span className="text-[8.5px] font-display leading-tight">
                Clear Offer &amp; CTA
              </span>
            </div>
            <div className="h-1 bg-[#E4DAC9] rounded w-5/6" />
          </div>
        </div>

        {/* Row 2: 7-Day Content Calendar Timeline */}
        <div className="bg-white border border-[#D8CCB8] rounded-[3px] p-2 space-y-1.5">
          <div className="flex items-center justify-between text-[9px]">
            <span className="font-semibold text-[#242326]">Scheduled Content Calendar</span>
            <span className="text-[#681F43] font-medium">Caption Approved ✓</span>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((d) => {
              const slot = slots.find((s) => s.day === d);
              return (
                <div key={d} className="text-center space-y-1">
                  <div className="text-[8px] text-[#5A575E]">{d}</div>
                  <div
                    className={`h-5 rounded-[2px] text-[7.5px] font-semibold flex items-center justify-center ${
                      slot
                        ? 'text-[#FAF6F0]'
                        : 'bg-[#FAF6F0] border border-dashed border-[#D8CCB8] text-[#9E9385]'
                    }`}
                    style={slot ? { backgroundColor: slot.color } : undefined}
                  >
                    {slot ? slot.type : '—'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {!isCard && (
          <div className="bg-[#43162F] text-[#FAF6F0] rounded-[3px] px-3 py-2 flex items-center justify-between gap-3">
            <div>
              <div className="text-[9px] text-[#E8C798]">Monthly Consistency Snapshot</div>
              <div className="text-[11px] font-semibold">Engagement &amp; Enquiry Cadence</div>
            </div>
            <div className="flex items-end gap-1 h-8">
              {[35, 52, 46, 68, 74, 88].map((h, i) => (
                <div
                  key={i}
                  className="w-2.5 rounded-t-[1px]"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i >= 4 ? '#C79A62' : '#F3EBDD',
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   F. EMAIL MARKETING
   ========================================================================= */
export function EmailMarketingVisual({ variant = 'feature', className = '' }: MockupProps) {
  const isCard = variant === 'card';

  return (
    <div
      className={`w-full h-full bg-[#EFE5D4] text-[#242326] flex flex-col justify-between overflow-hidden ${
        isCard ? 'p-3' : 'gi-stage-3d rounded-sm border border-[#D8CCB8] p-4 sm:p-5'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#D8CCB8]">
        <div className="flex items-center gap-1.5 min-w-0">
          <Mail className="w-3.5 h-3.5 text-[#681F43] shrink-0" />
          <span className={`${isCard ? 'text-[10.5px]' : 'text-xs'} font-semibold truncate`}>
            Email Campaign &amp; Nurture Dashboard
          </span>
        </div>
        <DemoTag label="DEMO DATA" />
      </div>

      <div className={`grid grid-cols-12 gap-2.5 flex-1 ${isCard ? 'py-2' : 'py-3'} min-h-0`}>
        {/* Newsletter Preview */}
        <div className="col-span-7 bg-white border border-[#D8CCB8] rounded-[3px] overflow-hidden flex flex-col">
          <div className="bg-[#681F43] text-[#FAF6F0] px-2.5 py-1.5 text-[9px] flex justify-between items-center">
            <span className="font-semibold">Newsletter Preview</span>
            <span className="text-[#E8C798] font-mono-tabular">SPF/DKIM ✓</span>
          </div>
          <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
            <div>
              <div className="text-[8.5px] text-[#5A575E]">
                Subject: <strong className="text-[#242326]">Your Growth Checklist</strong>
              </div>
              <div className="mt-1.5 p-2 rounded-[2px] bg-[#FAF6F0] border border-[#E4DAC9] space-y-1">
                <div className="text-[10px] font-display font-semibold text-[#43162F]">
                  3 Quick Conversion Wins
                </div>
                <div className="h-1 bg-[#D8CCB8] rounded w-full" />
                <div className="h-1 bg-[#D8CCB8] rounded w-4/5" />
                <span className="inline-block mt-1 px-2 py-0.5 bg-[#C79A62] text-[#242326] text-[8px] font-bold rounded-[2px]">
                  Read Guide
                </span>
              </div>
            </div>

            {/* Automated sequence strip */}
            <div className="grid grid-cols-3 gap-1 pt-1 border-t border-[#E4DAC9] text-[8px] text-center">
              <div className="bg-[#FAF6F0] border border-[#E4DAC9] rounded-[2px] py-1 font-medium">
                Day 0 · Welcome
              </div>
              <div className="bg-[#FAF6F0] border border-[#E4DAC9] rounded-[2px] py-1 font-medium">
                Day 3 · Guide
              </div>
              <div className="bg-[#681F43] text-[#FAF6F0] rounded-[2px] py-1 font-medium">
                Day 7 · Call
              </div>
            </div>
          </div>
        </div>

        {/* Segmentation + Delivery Bars */}
        <div className="col-span-5 flex flex-col justify-between gap-2">
          <div className="bg-white border border-[#D8CCB8] rounded-[3px] p-2 space-y-1.5">
            <div className="text-[9px] font-semibold text-[#681F43]">Audience Segments</div>
            {[
              { name: 'New Enquiries', pct: 88, color: '#681F43' },
              { name: 'Warm Prospects', pct: 62, color: '#C79A62' },
              { name: 'Repeat Clients', pct: 45, color: '#242326' },
            ].map((s) => (
              <div key={s.name} className="space-y-0.5">
                <div className="text-[8.5px] font-medium text-[#242326] truncate">{s.name}</div>
                <div className="h-1.5 bg-[#F3EBDD] rounded-full overflow-hidden">
                  <div className="h-full" style={{ width: `${s.pct}%`, backgroundColor: s.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#242326] text-[#FAF6F0] rounded-[3px] p-2 space-y-1">
            <div className="text-[8.5px] text-[#E8C798]">Engagement (Sample)</div>
            <div className="flex items-end justify-between gap-1 h-9">
              {[
                { label: 'Del', h: 96, c: '#F3EBDD' },
                { label: 'Opn', h: 52, c: '#C79A62' },
                { label: 'Clk', h: 24, c: '#8C2F5D' },
              ].map((b) => (
                <div key={b.label} className="flex-1 flex flex-col items-center gap-0.5 h-full justify-end">
                  <div className="w-full rounded-t-[1px]" style={{ height: `${b.h}%`, backgroundColor: b.c }} />
                  <span className="text-[7.5px] text-[#DFD5C5]">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="text-[9px] text-[#5A575E] pt-1.5 border-t border-[#D8CCB8] flex justify-between">
        <span>Opt-in lists only · Clean hygiene</span>
        <span className="font-medium text-[#681F43]">Automated Sequence</span>
      </div>
    </div>
  );
}

/* =========================================================================
   G. WEBSITE DESIGN & DEVELOPMENT
   ========================================================================= */
function MiniSiteBody({ compact = false }: { compact?: boolean }) {
  return (
    <div className="bg-[#FAF6F0] text-[#242326] h-full flex flex-col justify-between p-1.5">
      <div className="flex items-center justify-between pb-1 border-b border-[#E4DAC9]">
        <div className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-[1px] bg-[#681F43]" />
          <span className="text-[6.5px] font-bold tracking-wide">GI STUDIO</span>
        </div>
        {!compact && (
          <div className="flex gap-1 text-[5.5px] text-[#5A575E]">
            <span>Work</span>
            <span>Services</span>
          </div>
        )}
      </div>
      <div className="py-1 space-y-0.5">
        <div className={`${compact ? 'text-[6px]' : 'text-[8.5px]'} font-display font-semibold leading-tight text-[#242326]`}>
          Modern Web Growth
        </div>
        <div className="h-0.5 bg-[#D8CCB8] w-4/5 rounded" />
        <span className="inline-block mt-0.5 px-1.5 py-0.5 bg-[#681F43] text-[#FAF6F0] text-[5.5px] font-semibold rounded-[1px]">
          Get Quote
        </span>
      </div>
      <div className={`grid ${compact ? 'grid-cols-1 gap-0.5' : 'grid-cols-3 gap-1'}`}>
        <div className="h-3 bg-white border border-[#E4DAC9] rounded-[1px]" />
        {!compact && (
          <>
            <div className="h-3 bg-[#F3EBDD] border border-[#C79A62]/50 rounded-[1px]" />
            <div className="h-3 bg-white border border-[#E4DAC9] rounded-[1px]" />
          </>
        )}
      </div>
    </div>
  );
}

export function WebDevVisual({ variant = 'feature', className = '' }: MockupProps) {
  const isCard = variant === 'card';

  return (
    <div
      className={`w-full h-full bg-[#F3EBDD] text-[#242326] flex flex-col justify-between overflow-hidden ${
        isCard ? 'p-3' : 'gi-stage-3d rounded-sm border border-[#D8CCB8] p-4 sm:p-5'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#D8CCB8]">
        <div className="flex items-center gap-1.5 min-w-0">
          <Layers className="w-3.5 h-3.5 text-[#681F43] shrink-0" />
          <span className={`${isCard ? 'text-[10.5px]' : 'text-xs'} font-semibold truncate`}>
            Responsive Website Design &amp; Build
          </span>
        </div>
        <DemoTag label="UI PREVIEW" />
      </div>

      {/* Multi-device trio showing the SAME responsive site */}
      <div className={`relative flex-1 flex items-end justify-center gap-2 sm:gap-3 ${isCard ? 'py-2' : 'py-4'}`}>
        {/* Desktop Monitor */}
        <div className="w-[60%] flex flex-col items-center">
          <div className="w-full rounded-[4px] border-[3px] border-[#242326] bg-[#242326] shadow-lg overflow-hidden">
            <div className="flex items-center gap-1 px-2 py-1 bg-[#353238]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C79A62]" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              <span className="ml-1 text-[7px] text-[#FAF6F0]/90 font-mono-tabular">
                Desktop · 1440px
              </span>
            </div>
            <div className={isCard ? 'h-[82px]' : 'h-[132px]'}>
              <MiniSiteBody />
            </div>
          </div>
          <div className="w-10 h-2 bg-[#242326]" />
          <div className="w-20 h-1 bg-[#353238] rounded-full" />
        </div>

        {/* Tablet */}
        <div className="w-[24%] rounded-[6px] border-[3px] border-[#43162F] bg-[#43162F] shadow-lg overflow-hidden">
          <div className={isCard ? 'h-[72px]' : 'h-[112px]'}>
            <MiniSiteBody compact />
          </div>
        </div>

        {/* Smartphone */}
        <div className="w-[14%] rounded-[7px] border-[2.5px] border-[#C79A62] bg-[#242326] shadow-lg overflow-hidden">
          <div className={isCard ? 'h-[58px]' : 'h-[88px]'}>
            <MiniSiteBody compact />
          </div>
        </div>
      </div>

      {/* Component & Responsive Bar */}
      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#D8CCB8] text-[9px]">
        <span className="flex items-center justify-center gap-1 font-medium text-[#242326]">
          <Monitor className="w-3 h-3 text-[#681F43]" /> Desktop UI
        </span>
        <span className="flex items-center justify-center gap-1 font-medium text-[#242326]">
          <Tablet className="w-3 h-3 text-[#9F7541]" /> Tablet Grid
        </span>
        <span className="flex items-center justify-center gap-1 font-medium text-[#242326]">
          <Smartphone className="w-3 h-3 text-[#681F43]" /> Mobile First
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   H. LEAD GENERATION & CONVERSION PIPELINE
   ========================================================================= */
const LEAD_STAGES = [
  { label: 'Visitor', sub: 'Search / Ads', icon: Users, color: '#242326' },
  { label: 'Lead Form', sub: 'Consent UX', icon: MousePointerClick, color: '#43162F' },
  { label: 'New Enquiry', sub: 'Auto Saved', icon: Mail, color: '#681F43' },
  { label: 'CRM Board', sub: 'Tracked', icon: BarChart3, color: '#8F6A3B' },
  { label: 'Qualified', sub: 'Follow-Up', icon: UserCheck, color: '#C79A62' },
  { label: 'Customer', sub: 'Converted', icon: TrendingUp, color: '#681F43' },
];

export function LeadGenFunnelVisual({ variant = 'feature', className = '' }: MockupProps) {
  const isCard = variant === 'card';

  return (
    <div
      className={`w-full h-full bg-[#FAF6F0] text-[#242326] flex flex-col justify-between overflow-hidden ${
        isCard ? 'p-3' : 'gi-stage-3d rounded-sm border border-[#D8CCB8] p-4 sm:p-5'
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E4DAC9]">
        <div className="flex items-center gap-1.5 min-w-0">
          <TrendingUp className="w-3.5 h-3.5 text-[#681F43] shrink-0" />
          <span className={`${isCard ? 'text-[10.5px]' : 'text-xs'} font-semibold truncate`}>
            Lead Generation → CRM Conversion Flow
          </span>
        </div>
        <DemoTag label="DEMO PIPELINE" />
      </div>

      {/* Connected 6-step pipeline */}
      <div className={`flex-1 flex flex-col justify-center ${isCard ? 'gap-2 py-2' : 'gap-3.5 py-3'}`}>
        <div className="grid grid-cols-3 gap-1.5">
          {LEAD_STAGES.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={st.label}
                className="relative bg-white border border-[#D8CCB8] rounded-[2px] p-2 flex items-center gap-1.5"
              >
                <div
                  className="w-5 h-5 rounded-[2px] text-[#FAF6F0] flex items-center justify-center shrink-0"
                  style={{ backgroundColor: st.color }}
                >
                  <Icon className="w-3 h-3" />
                </div>
                <div className="min-w-0 leading-tight">
                  <div className="text-[9px] font-bold text-[#242326] truncate">
                    {idx + 1}. {st.label}
                  </div>
                  <div className="text-[7.5px] text-[#5A575E] truncate">{st.sub}</div>
                </div>
                {(idx === 0 || idx === 1 || idx === 3 || idx === 4) && (
                  <ArrowRight className="w-2.5 h-2.5 text-[#C79A62] absolute -right-2 top-1/2 -translate-y-1/2 z-10 hidden sm:block" />
                )}
              </div>
            );
          })}
        </div>

        {/* Mini Lead Card + CRM Stage Bar */}
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-5 bg-white border border-[#D8CCB8] rounded-[2px] p-2 space-y-1">
            <div className="text-[8.5px] font-semibold text-[#681F43]">Contact Form → Lead</div>
            <div className="h-2 bg-[#FAF6F0] border border-[#E4DAC9] rounded-[1px]" />
            <div className="h-2 bg-[#FAF6F0] border border-[#E4DAC9] rounded-[1px]" />
            <div className="px-1.5 py-0.5 bg-[#681F43] text-[#FAF6F0] text-[7.5px] font-semibold text-center rounded-[1px]">
              Submit Enquiry
            </div>
          </div>

          <div className="col-span-7 bg-[#242326] text-[#FAF6F0] rounded-[2px] p-2 space-y-1.5 flex flex-col justify-between">
            <div className="flex justify-between text-[8.5px]">
              <span className="text-[#E8C798] font-semibold">CRM Pipeline Snapshot</span>
              <span className="font-mono-tabular text-[#DFD5C5]">Sample</span>
            </div>
            <div className="space-y-1">
              {[
                { name: 'New', w: 92, c: '#F3EBDD' },
                { name: 'Qualified', w: 58, c: '#C79A62' },
                { name: 'Won', w: 32, c: '#8C2F5D' },
              ].map((b) => (
                <div key={b.name} className="grid grid-cols-12 items-center gap-1 text-[8px]">
                  <span className="col-span-4 text-[#DFD5C5]">{b.name}</span>
                  <div className="col-span-8 h-1.5 bg-white/12 rounded-full overflow-hidden">
                    <div className="h-full" style={{ width: `${b.w}%`, backgroundColor: b.c }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="text-[9px] text-[#5A575E] pt-1.5 border-t border-[#E4DAC9] flex justify-between">
        <span>Zero lost enquiries</span>
        <span className="font-semibold text-[#681F43]">Attribution + Consent Logged</span>
      </div>
    </div>
  );
}

/* =========================================================================
   I. MARKETING ANALYTICS & REPORTING INTELLIGENCE (Services Hero)
   ========================================================================= */
export function MarketingAnalyticsDashboardVisual({ className = '' }: { className?: string }) {
  const channels = [
    { label: 'Organic SEO', leads: 42, share: 88, color: '#681F43' },
    { label: 'Local GMB', leads: 28, share: 62, color: '#C79A62' },
    { label: 'Meta Ads', leads: 34, share: 74, color: '#8C2F5D' },
    { label: 'WhatsApp', leads: 22, share: 51, color: '#E8C798' },
  ];

  return (
    <div
      className={`gi-stage-3d w-full rounded-sm overflow-hidden border border-[#4B1A35] bg-[#1E121B] text-[#FAF6F0] ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#2B1523] border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <BarChart3 className="w-4 h-4 text-[#C79A62] shrink-0" />
          <span className="text-xs font-semibold truncate">
            Marketing Analytics &amp; ROI Reporting Dashboard
          </span>
        </div>
        <DemoTag label="DEMO DATA · Illustrative" dark />
      </div>

      <div className="p-4 space-y-3.5">
        {/* Top 3 Report Tiles */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: 'SEO Report', value: 'Indexed ✓', sub: 'Technical health' },
            { label: 'Campaign Leads', value: '126', sub: 'Sample monthly' },
            { label: 'Planning ROI', value: '2.4×', sub: 'Model scenario' },
          ].map((tile) => (
            <div key={tile.label} className="bg-[#2B1725] border border-white/10 rounded-[2px] p-2.5">
              <div className="text-[9.5px] text-[#E8C798]">{tile.label}</div>
              <div className="font-display text-lg sm:text-xl font-semibold text-[#FAF6F0] mt-0.5 leading-tight">
                {tile.value}
              </div>
              <div className="text-[9px] text-[#DFD5C5]/75">{tile.sub}</div>
            </div>
          ))}
        </div>

        {/* Channel Performance Bars */}
        <div className="bg-[#271622] border border-white/10 rounded-[2px] p-3 space-y-2">
          <div className="flex justify-between text-[10px] text-[#DFD5C5]">
            <span className="font-semibold text-[#FAF6F0]">Channel Performance Comparison</span>
            <span className="font-mono-tabular text-[#E8C798]">Enquiries (Demo)</span>
          </div>
          {channels.map((ch) => (
            <div key={ch.label} className="grid grid-cols-12 items-center gap-2 text-[10px]">
              <span className="col-span-4 text-[#F3EBDD] truncate">{ch.label}</span>
              <div className="col-span-6 h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-500"
                  style={{ width: `${ch.share}%`, backgroundColor: ch.color }}
                />
              </div>
              <span className="col-span-2 text-right font-mono-tabular text-[#E8C798]">
                {ch.leads}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Conversion Trend Line */}
        <div className="bg-[#FAF6F0] text-[#242326] rounded-[2px] px-3 py-2 flex items-center justify-between gap-3">
          <div>
            <div className="text-[9px] uppercase tracking-wider font-semibold text-[#681F43]">
              Monthly Trend Overview
            </div>
            <div className="text-[11px] font-semibold">
              Spend → Leads → Closed Enquiries
            </div>
          </div>
          <svg viewBox="0 0 180 42" className="w-28 sm:w-36 h-9 shrink-0" aria-hidden="true">
            <polyline
              points="6,36 38,31 70,27 102,20 134,15 172,7"
              fill="none"
              stroke="#681F43"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <polyline
              points="6,38 38,36 70,32 102,29 134,24 172,18"
              fill="none"
              stroke="#C79A62"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <circle cx="172" cy="7" r="3" fill="#C79A62" stroke="#681F43" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}
