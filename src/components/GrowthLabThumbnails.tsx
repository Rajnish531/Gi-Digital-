interface GrowthLabThumbnailProps {
  toolId: string;
  className?: string;
}

export function GrowthLabThumbnail({ toolId, className = '' }: GrowthLabThumbnailProps) {
  const baseClass = `w-full h-full block select-none ${className}`;

  switch (toolId) {
    case 'seo_checker':
      return (
        <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={baseClass} aria-hidden="true">
          <rect width="320" height="180" fill="#F3EBDD" />
          {/* Browser Audit Frame */}
          <rect x="20" y="18" width="280" height="144" rx="5" fill="#FFFFFF" stroke="#D8CCB8" strokeWidth="1.2" />
          <rect x="20" y="18" width="280" height="26" rx="5" fill="#43162F" />
          <rect x="20" y="34" width="280" height="10" fill="#43162F" />
          <circle cx="34" cy="31" r="3" fill="#C79A62" />
          <rect x="46" y="25" width="160" height="12" rx="2" fill="#2C0F20" />
          <text x="53" y="34" fill="#F3EBDD" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
            https://yourwebsite.com
          </text>
          <text x="290" y="34" textAnchor="end" fill="#E8C798" fontSize="7.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            SEO AUDIT
          </text>

          {/* Left: Page Preview */}
          <rect x="34" y="56" width="112" height="92" rx="3" fill="#FAF6F0" stroke="#E4DAC9" />
          <rect x="44" y="66" width="68" height="8" rx="1.5" fill="#242326" />
          <rect x="44" y="80" width="88" height="5" rx="1" fill="#C7B9A4" />
          <rect x="44" y="90" width="76" height="5" rx="1" fill="#D8CCB8" />
          <rect x="44" y="106" width="46" height="14" rx="2" fill="#681F43" />
          <text x="67" y="115.5" textAnchor="middle" fill="#FAF6F0" fontSize="6.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            HTML Scan
          </text>
          <rect x="44" y="128" width="88" height="12" rx="1.5" fill="#EFE5D4" />
          <text x="88" y="136.3" textAnchor="middle" fill="#681F43" fontSize="6.4" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            &lt;title&gt; · &lt;h1&gt; · meta
          </text>

          {/* Right: Live SEO Checklist */}
          <text x="162" y="66" fill="#681F43" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            TECHNICAL CHECKLIST
          </text>
          {[
            { y: 80, label: 'Title & Meta Tags', status: 'PASS', bg: '#681F43', tx: '#FAF6F0' },
            { y: 100, label: 'H1 & Canonical URL', status: 'PASS', bg: '#681F43', tx: '#FAF6F0' },
            { y: 120, label: 'Image Alt Attributes', status: 'FIX', bg: '#C79A62', tx: '#242326' },
            { y: 140, label: 'Sitemap / Open Graph', status: 'CHECK', bg: '#E4DAC9', tx: '#43162F' },
          ].map((r) => (
            <g key={r.label}>
              <rect x="160" y={r.y - 9} width="128" height="16" rx="2" fill="#FAF6F0" stroke="#EAE0CE" />
              <text x="167" y={r.y + 1.5} fill="#242326" fontSize="7.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                {r.label}
              </text>
              <rect x="252" y={r.y - 6.5} width="32" height="11" rx="1.5" fill={r.bg} />
              <text x="268" y={r.y + 1.2} textAnchor="middle" fill={r.tx} fontSize="6.2" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                {r.status}
              </text>
            </g>
          ))}
        </svg>
      );

    case 'gmb_audit':
      return (
        <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={baseClass} aria-hidden="true">
          <rect width="320" height="180" fill="#EAE0CE" />
          {/* Street map grid */}
          <g stroke="#FAF6F0" strokeWidth="7">
            <line x1="0" y1="60" x2="320" y2="96" />
            <line x1="88" y1="0" x2="62" y2="180" />
            <line x1="170" y1="0" x2="190" y2="180" />
          </g>
          {/* Location Pin */}
          <g transform="translate(76 92)">
            <ellipse cx="0" cy="36" rx="18" ry="5" fill="#242326" opacity="0.2" />
            <path
              d="M 0 -32 C -17 -32 -27 -20 -27 -6 C -27 14 0 36 0 36 C 0 36 27 14 27 -6 C 27 -20 17 -32 0 -32 Z"
              fill="#681F43"
              stroke="#FAF6F0"
              strokeWidth="2.5"
            />
            <circle cx="0" cy="-8" r="10" fill="#C79A62" />
          </g>
          <rect x="20" y="140" width="96" height="22" rx="3" fill="#242326" />
          <text x="68" y="154" textAnchor="middle" fill="#E8C798" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Local Maps Pin
          </text>

          {/* Business Listing & Completeness Card */}
          <rect x="132" y="18" width="168" height="144" rx="5" fill="#FFFFFF" stroke="#D8CCB8" strokeWidth="1.2" />
          <rect x="132" y="18" width="168" height="24" rx="5" fill="#681F43" />
          <rect x="132" y="34" width="168" height="8" fill="#681F43" />
          <text x="142" y="33" fill="#FAF6F0" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            GOOGLE BUSINESS CHECK
          </text>
          <text x="142" y="58" fill="#242326" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Your Business Listing
          </text>
          <text x="142" y="70" fill="#9F7541" fontSize="7.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Hours · Photos · Categories
          </text>
          {/* Progress checklist */}
          {[
            { y: 86, label: 'Profile Completeness', w: 112, c: '#681F43' },
            { y: 108, label: 'Local Categories & NAP', w: 94, c: '#C79A62' },
            { y: 130, label: 'Review Response Queue', w: 72, c: '#43162F' },
          ].map((b) => (
            <g key={b.label}>
              <text x="142" y={b.y} fill="#5A575E" fontSize="7" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                {b.label}
              </text>
              <rect x="142" y={b.y + 4} width="144" height="6" rx="2" fill="#F3EBDD" />
              <rect x="142" y={b.y + 4} width={b.w} height="6" rx="2" fill={b.c} />
            </g>
          ))}
          <text x="286" y="154" textAnchor="end" fill="#681F43" fontSize="6.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            SAMPLE CHECKLIST
          </text>
        </svg>
      );

    case 'social_audit':
      return (
        <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={baseClass} aria-hidden="true">
          <rect width="320" height="180" fill="#F3EBDD" />
          <rect x="24" y="16" width="272" height="148" rx="6" fill="#FFFFFF" stroke="#D8CCB8" strokeWidth="1.2" />
          {/* Profile header */}
          <circle cx="56" cy="46" r="18" fill="#681F43" stroke="#C79A62" strokeWidth="2.5" />
          <text x="56" y="49.5" textAnchor="middle" fill="#FAF6F0" fontSize="10" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            GI
          </text>
          <text x="84" y="42" fill="#242326" fontSize="9.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            @yourbrand.profile
          </text>
          <text x="84" y="54" fill="#5A575E" fontSize="7" fontFamily="Plus Jakarta Sans, sans-serif">
            Bio clarity · Contact CTA · Brand tone
          </text>
          <rect x="230" y="36" width="52" height="18" rx="2" fill="#C79A62" />
          <text x="256" y="48" textAnchor="middle" fill="#242326" fontSize="7" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Audit Bio
          </text>

          {/* 3-col content grid preview */}
          <rect x="38" y="76" width="72" height="50" rx="3" fill="#681F43" />
          <text x="74" y="100" textAnchor="middle" fill="#FAF6F0" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Carousel
          </text>
          <text x="74" y="112" textAnchor="middle" fill="#E8C798" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Edu Pillar
          </text>

          <rect x="124" y="76" width="72" height="50" rx="3" fill="#FAF6F0" stroke="#C79A62" strokeWidth="1.2" />
          <text x="160" y="100" textAnchor="middle" fill="#43162F" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Reel Cover
          </text>
          <text x="160" y="112" textAnchor="middle" fill="#9F7541" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Consistent
          </text>

          <rect x="210" y="76" width="72" height="50" rx="3" fill="#242326" />
          <text x="246" y="100" textAnchor="middle" fill="#FAF6F0" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Offer Post
          </text>
          <text x="246" y="112" textAnchor="middle" fill="#C79A62" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Clear CTA
          </text>

          {/* Bottom calendar cadence row */}
          <text x="38" y="148" fill="#681F43" fontSize="7.2" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Posting Cadence: Mon · Wed · Fri · Sun
          </text>
          <text x="282" y="148" textAnchor="end" fill="#5A575E" fontSize="6.8" fontFamily="IBM Plex Mono, monospace">
            BRAND CHECK ✓
          </text>
        </svg>
      );

    case 'ads_planner':
      return (
        <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={baseClass} aria-hidden="true">
          <rect width="320" height="180" fill="#24131E" />
          <rect x="20" y="18" width="280" height="144" rx="5" fill="#2F1926" stroke="#C79A62" strokeOpacity="0.5" strokeWidth="1.2" />
          <text x="36" y="38" fill="#E8C798" fontSize="8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            ADS BUDGET ALLOCATION
          </text>
          <text x="284" y="38" textAnchor="end" fill="#DFD5C5" fontSize="7" fontFamily="IBM Plex Mono, monospace">
            MODEL
          </text>

          {/* Stacked allocation bar */}
          <rect x="36" y="48" width="124" height="22" rx="2" fill="#681F43" stroke="#E8C798" strokeOpacity="0.4" />
          <text x="98" y="62" textAnchor="middle" fill="#FAF6F0" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Prospecting 50%
          </text>
          <rect x="162" y="48" width="74" height="22" rx="2" fill="#C79A62" />
          <text x="199" y="62" textAnchor="middle" fill="#242326" fontSize="7.2" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Retarget 30%
          </text>
          <rect x="238" y="48" width="46" height="22" rx="2" fill="#F3EBDD" />
          <text x="261" y="62" textAnchor="middle" fill="#43162F" fontSize="7" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Test 20%
          </text>

          {/* Sliders */}
          <text x="36" y="94" fill="#F3EBDD" fontSize="7.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Monthly Ad Spend Budget
          </text>
          <rect x="36" y="100" width="248" height="6" rx="3" fill="#4C2B3D" />
          <rect x="36" y="100" width="152" height="6" rx="3" fill="#C79A62" />
          <circle cx="188" cy="103" r="8" fill="#FAF6F0" stroke="#681F43" strokeWidth="2.5" />

          <text x="36" y="128" fill="#F3EBDD" fontSize="7.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Est. Cost Per Lead (Editable)
          </text>
          <rect x="36" y="134" width="248" height="6" rx="3" fill="#4C2B3D" />
          <rect x="36" y="134" width="102" height="6" rx="3" fill="#8C2F5D" />
          <circle cx="138" cy="137" r="8" fill="#FAF6F0" stroke="#C79A62" strokeWidth="2.5" />
        </svg>
      );

    case 'whatsapp_builder':
      return (
        <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={baseClass} aria-hidden="true">
          <rect width="320" height="180" fill="#F3EBDD" />
          {/* Template list on left */}
          <rect x="20" y="20" width="110" height="140" rx="4" fill="#FFFFFF" stroke="#D8CCB8" />
          <text x="32" y="38" fill="#681F43" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            TEMPLATES
          </text>
          {[
            { y: 50, text: 'Welcome Reply', active: true },
            { y: 78, text: 'Enquiry Quote', active: false },
            { y: 106, text: 'Follow-Up Nudge', active: false },
          ].map((t) => (
            <g key={t.text}>
              <rect
                x="30"
                y={t.y}
                width="90"
                height="21"
                rx="2"
                fill={t.active ? '#681F43' : '#FAF6F0'}
                stroke={t.active ? '#681F43' : '#E4DAC9'}
              />
              <text
                x="38"
                y={t.y + 13}
                fill={t.active ? '#FAF6F0' : '#242326'}
                fontSize="7"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {t.text}
              </text>
            </g>
          ))}
          <text x="32" y="146" fill="#9F7541" fontSize="6.5" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
            wa.me/?text=...
          </text>

          {/* Smartphone chat preview on right */}
          <rect x="150" y="14" width="146" height="152" rx="12" fill="#242326" />
          <rect x="158" y="24" width="130" height="132" rx="6" fill="#FAF6F0" />
          <rect x="158" y="24" width="130" height="22" rx="6" fill="#681F43" />
          <rect x="158" y="38" width="130" height="8" fill="#681F43" />
          <text x="168" y="38" fill="#FAF6F0" fontSize="7.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Business Chat Preview
          </text>
          <rect x="166" y="54" width="88" height="26" rx="4" fill="#FFFFFF" stroke="#E4DAC9" />
          <text x="173" y="65" fill="#242326" fontSize="6.8" fontFamily="Plus Jakarta Sans, sans-serif">
            Hi, I need SEO pricing
          </text>
          <text x="173" y="74" fill="#5A575E" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">
            for my website.
          </text>
          <rect x="186" y="88" width="94" height="32" rx="4" fill="#681F43" />
          <text x="193" y="100" fill="#FAF6F0" fontSize="6.6" fontFamily="Plus Jakarta Sans, sans-serif">
            Thanks! Share your URL
          </text>
          <text x="193" y="110" fill="#E8C798" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">
            to begin your audit. ✓✓
          </text>
          <rect x="166" y="130" width="114" height="18" rx="3" fill="#C79A62" />
          <text x="223" y="142" textAnchor="middle" fill="#242326" fontSize="7" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Copy Click-to-Chat Link
          </text>
        </svg>
      );

    case 'keyword_ideas':
      return (
        <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={baseClass} aria-hidden="true">
          <rect width="320" height="180" fill="#FAF6F0" />
          <rect x="20" y="18" width="280" height="144" rx="5" fill="#FFFFFF" stroke="#D8CCB8" />
          {/* Search query input bar */}
          <rect x="34" y="32" width="252" height="24" rx="3" fill="#FAF6F0" stroke="#681F43" strokeWidth="1.4" />
          <text x="46" y="47" fill="#242326" fontSize="8" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Seed: “seo agency”
          </text>
          <rect x="224" y="36" width="56" height="16" rx="2" fill="#681F43" />
          <text x="252" y="46.5" textAnchor="middle" fill="#FAF6F0" fontSize="6.8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            IN · US · UK
          </text>

          {/* Keyword Intent Groups */}
          {[
            { x: 34, title: 'COMMERCIAL', color: '#681F43', terms: ['seo services pricing', 'b2b seo consultant'] },
            { x: 164, title: 'LOCAL / GLOBAL', color: '#C79A62', terms: ['seo agency india', 'seo company dubai'] },
          ].map((grp) => (
            <g key={grp.title}>
              <text x={grp.x} y="76" fill={grp.color === '#C79A62' ? '#9F7541' : grp.color} fontSize="7" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                {grp.title}
              </text>
              {grp.terms.map((term, i) => (
                <g key={term}>
                  <rect x={grp.x} y={84 + i * 26} width="122" height="20" rx="2" fill="#FAF6F0" stroke="#E4DAC9" />
                  <circle cx={grp.x + 10} cy={94 + i * 26} r="3" fill={grp.color} />
                  <text x={grp.x + 18} y={96.5 + i * 26} fill="#242326" fontSize="7" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                    {term}
                  </text>
                </g>
              ))}
            </g>
          ))}
          <text x="34" y="149" fill="#5A575E" fontSize="6.5" fontFamily="IBM Plex Mono, monospace">
            Structured intent themes · No fake volumes
          </text>
        </svg>
      );

    case 'roi_calculator':
      return (
        <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={baseClass} aria-hidden="true">
          <rect width="320" height="180" fill="#24131E" />
          <rect x="20" y="18" width="280" height="144" rx="5" fill="#2E1826" stroke="#C79A62" strokeOpacity="0.45" />
          <text x="36" y="37" fill="#E8C798" fontSize="8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            MARKETING ROI MODEL
          </text>
          <text x="284" y="37" textAnchor="end" fill="#DFD5C5" fontSize="6.8" fontFamily="IBM Plex Mono, monospace">
            DEMO FORMULA
          </text>

          {/* Left: Editable Formula Metrics */}
          <rect x="36" y="48" width="114" height="30" rx="3" fill="#20111B" stroke="#533246" />
          <text x="44" y="60" fill="#DFD5C5" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">Ad Spend</text>
          <text x="44" y="72" fill="#FAF6F0" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">₹50,000</text>

          <rect x="36" y="84" width="114" height="30" rx="3" fill="#20111B" stroke="#533246" />
          <text x="44" y="96" fill="#DFD5C5" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">Est. Revenue</text>
          <text x="44" y="108" fill="#E8C798" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">₹1,80,000</text>

          <rect x="36" y="120" width="114" height="28" rx="3" fill="#681F43" />
          <text x="93" y="137" textAnchor="middle" fill="#FAF6F0" fontSize="8.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
            Net ROI: +160%
          </text>

          {/* Right: Spend vs Return Bars */}
          <line x1="168" y1="136" x2="284" y2="136" stroke="#F3EBDD" strokeOpacity="0.2" />
          <rect x="176" y="104" width="24" height="32" rx="1.5" fill="#8C2F5D" />
          <text x="188" y="146" textAnchor="middle" fill="#DFD5C5" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">Spend</text>

          <rect x="214" y="82" width="24" height="54" rx="1.5" fill="#F3EBDD" opacity="0.78" />
          <text x="226" y="146" textAnchor="middle" fill="#DFD5C5" fontSize="6.5" fontFamily="Plus Jakarta Sans, sans-serif">Profit</text>

          <rect x="252" y="52" width="24" height="84" rx="1.5" fill="#C79A62" />
          <text x="264" y="146" textAnchor="middle" fill="#E8C798" fontSize="6.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">Return</text>
        </svg>
      );

    case 'landing_checklist':
    default:
      return (
        <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={baseClass} aria-hidden="true">
          <rect width="320" height="180" fill="#F3EBDD" />
          <rect x="20" y="16" width="280" height="148" rx="5" fill="#FFFFFF" stroke="#D8CCB8" />
          <rect x="20" y="16" width="280" height="22" rx="5" fill="#242326" />
          <rect x="20" y="30" width="280" height="8" fill="#242326" />
          <text x="32" y="30" fill="#E8C798" fontSize="7.2" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            LANDING PAGE CONVERSION AUDIT
          </text>

          {/* Wireframe preview */}
          <rect x="34" y="48" width="128" height="104" rx="3" fill="#FAF6F0" stroke="#E4DAC9" />
          <rect x="44" y="58" width="76" height="8" rx="1.5" fill="#242326" />
          <rect x="44" y="71" width="96" height="5" rx="1" fill="#C7B9A4" />
          <rect x="44" y="84" width="66" height="18" rx="2" fill="#681F43" stroke="#C79A62" strokeWidth="1.5" />
          <text x="77" y="95.5" textAnchor="middle" fill="#FAF6F0" fontSize="6.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            PRIMARY CTA
          </text>
          <rect x="44" y="110" width="108" height="32" rx="2" fill="#FFFFFF" stroke="#C79A62" strokeDasharray="3 2" />
          <text x="98" y="129" textAnchor="middle" fill="#681F43" fontSize="6.8" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Lead Form Zone
          </text>

          {/* 5-point UX checklist */}
          {[
            { y: 58, t: 'Clear Above-Fold Hook' },
            { y: 78, t: 'Visible Primary CTA' },
            { y: 98, t: 'Short Consent Form' },
            { y: 118, t: 'Mobile Layout Ready' },
            { y: 138, t: 'Trust & Proof Clarity' },
          ].map((item) => (
            <g key={item.t}>
              <circle cx="182" cy={item.y} r="6" fill="#681F43" />
              <text x="182" y={item.y + 2.5} textAnchor="middle" fill="#FAF6F0" fontSize="6.8" fontWeight="700">
                ✓
              </text>
              <text x="194" y={item.y + 2.5} fill="#242326" fontSize="7.4" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                {item.t}
              </text>
            </g>
          ))}
        </svg>
      );
  }
}
