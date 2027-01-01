import { useMemo } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import countriesAtlas from 'world-atlas/countries-110m.json';

export interface TargetMarket {
  iso: string;
  code: string;
  name: string;
  shortName: string;
  coords: [number, number]; // [lon, lat]
  demoKeyword: string;
  demoRank: number;
  demoPrevRank: number;
  demoVisibility: number; // % illustrative
  demoTrafficShare: number; // % illustrative
  demoChannel: string;
  demoReach: string;
  demoConvIndex: number; // 0-100 illustrative index
  isHub?: boolean;
}

export const TARGET_MARKETS: TargetMarket[] = [
  {
    iso: '356',
    code: 'IN',
    name: 'India',
    shortName: 'India',
    coords: [78.9, 21.5],
    demoKeyword: 'digital marketing agency india',
    demoRank: 2,
    demoPrevRank: 5,
    demoVisibility: 82,
    demoTrafficShare: 36,
    demoChannel: 'SEO + WhatsApp',
    demoReach: '142K',
    demoConvIndex: 88,
    isHub: true,
  },
  {
    iso: '840',
    code: 'US',
    name: 'United States',
    shortName: 'USA',
    coords: [-98.5, 39.8],
    demoKeyword: 'b2b seo growth services',
    demoRank: 6,
    demoPrevRank: 11,
    demoVisibility: 68,
    demoTrafficShare: 21,
    demoChannel: 'Global SEO + Ads',
    demoReach: '94K',
    demoConvIndex: 76,
  },
  {
    iso: '826',
    code: 'UK',
    name: 'United Kingdom',
    shortName: 'UK',
    coords: [-2.5, 54.0],
    demoKeyword: 'technical seo consultant uk',
    demoRank: 4,
    demoPrevRank: 8,
    demoVisibility: 74,
    demoTrafficShare: 11,
    demoChannel: 'SEO + Email',
    demoReach: '48K',
    demoConvIndex: 81,
  },
  {
    iso: '124',
    code: 'CA',
    name: 'Canada',
    shortName: 'Canada',
    coords: [-106.3, 56.1],
    demoKeyword: 'local seo agency canada',
    demoRank: 7,
    demoPrevRank: 12,
    demoVisibility: 61,
    demoTrafficShare: 8,
    demoChannel: 'Local SEO + Paid',
    demoReach: '32K',
    demoConvIndex: 69,
  },
  {
    iso: '784',
    code: 'AE',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    coords: [54.4, 24.3],
    demoKeyword: 'seo company dubai',
    demoRank: 3,
    demoPrevRank: 7,
    demoVisibility: 79,
    demoTrafficShare: 9,
    demoChannel: 'Meta Ads + WhatsApp',
    demoReach: '41K',
    demoConvIndex: 84,
  },
  {
    iso: '036',
    code: 'AU',
    name: 'Australia',
    shortName: 'Australia',
    coords: [133.8, -25.3],
    demoKeyword: 'performance marketing sydney',
    demoRank: 5,
    demoPrevRank: 9,
    demoVisibility: 66,
    demoTrafficShare: 6,
    demoChannel: 'SEO + Social',
    demoReach: '28K',
    demoConvIndex: 72,
  },
  {
    iso: '276',
    code: 'DE',
    name: 'Germany',
    shortName: 'Germany',
    coords: [10.4, 51.2],
    demoKeyword: 'international seo europe',
    demoRank: 8,
    demoPrevRank: 14,
    demoVisibility: 54,
    demoTrafficShare: 5,
    demoChannel: 'Technical SEO',
    demoReach: '24K',
    demoConvIndex: 64,
  },
  {
    iso: '702',
    code: 'SG',
    name: 'Singapore',
    shortName: 'Singapore',
    coords: [103.8, 1.35],
    demoKeyword: 'digital growth agency sg',
    demoRank: 4,
    demoPrevRank: 9,
    demoVisibility: 73,
    demoTrafficShare: 4,
    demoChannel: 'Search + LinkedIn',
    demoReach: '22K',
    demoConvIndex: 79,
  },
];

const MAP_WIDTH = 720;
const MAP_HEIGHT = 350;

const HIGHLIGHT_IDS = new Set(TARGET_MARKETS.map((m) => m.iso));

interface PreparedCountry {
  id: string;
  d: string;
  isTarget: boolean;
}

let cachedMapData: {
  countries: PreparedCountry[];
  markers: Array<TargetMarket & { x: number; y: number }>;
  hubPoint: [number, number];
} | null = null;

function getPreparedWorldMap() {
  if (cachedMapData) return cachedMapData;

  const topo = countriesAtlas as unknown as Topology<{ countries: GeometryCollection }>;
  const collection = feature(topo, topo.objects.countries);

  // Exclude Antarctica ('010') for crisp balanced editorial framing
  const filteredFeatures = collection.features.filter((f) => String(f.id) !== '010');

  const projection = geoNaturalEarth1().fitExtent(
    [
      [14, 14],
      [MAP_WIDTH - 14, MAP_HEIGHT - 10],
    ],
    {
      type: 'FeatureCollection',
      features: filteredFeatures,
    },
  );

  const pathGenerator = geoPath(projection);

  const countries: PreparedCountry[] = filteredFeatures
    .map((f) => {
      const id = String(f.id ?? '').padStart(3, '0');
      const d = pathGenerator(f) || '';
      return {
        id,
        d,
        isTarget: HIGHLIGHT_IDS.has(id),
      };
    })
    .filter((c) => Boolean(c.d));

  const markers = TARGET_MARKETS.map((m) => {
    const projected = projection(m.coords) ?? [0, 0];
    return {
      ...m,
      x: projected[0],
      y: projected[1],
    };
  });

  const indiaMarker = markers.find((m) => m.code === 'IN');
  const hubPoint: [number, number] = indiaMarker ? [indiaMarker.x, indiaMarker.y] : [495, 195];

  cachedMapData = { countries, markers, hubPoint };
  return cachedMapData;
}

interface WorldMapSvgProps {
  activeCode?: string;
  onSelectMarket?: (code: string) => void;
  showLabels?: boolean;
  showArcs?: boolean;
  theme?: 'dark' | 'light';
  className?: string;
}

const LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
  IN: { dx: 0, dy: 16, anchor: 'middle' },
  US: { dx: -8, dy: -10, anchor: 'middle' },
  UK: { dx: -10, dy: -8, anchor: 'end' },
  CA: { dx: 0, dy: -10, anchor: 'middle' },
  AE: { dx: -8, dy: 14, anchor: 'end' },
  AU: { dx: 0, dy: 16, anchor: 'middle' },
  DE: { dx: 10, dy: -7, anchor: 'start' },
  SG: { dx: 10, dy: 4, anchor: 'start' },
};

export function WorldMapSvg({
  activeCode = 'IN',
  onSelectMarket,
  showLabels = true,
  showArcs = true,
  theme = 'dark',
  className = '',
}: WorldMapSvgProps) {
  const { countries, markers, hubPoint } = useMemo(() => getPreparedWorldMap(), []);

  const isDark = theme === 'dark';
  const baseLand = isDark ? '#3A2332' : '#E7DEC9';
  const baseStroke = isDark ? '#543547' : '#D2C4AD';
  const targetLand = isDark ? '#8B2E5C' : '#681F43';
  const activeLand = '#C79A62';
  const labelColor = isDark ? '#FAF6F0' : '#242326';
  const labelBg = isDark ? '#20131C' : '#FAF6F0';

  const activeIso = TARGET_MARKETS.find((m) => m.code === activeCode)?.iso;

  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className={`w-full h-auto block select-none ${className}`}
      role="img"
      aria-label="Accurate world map highlighting GI DIGITAL target markets: India, USA, UK, Canada, UAE, Australia, Germany, and Singapore"
    >
      {/* Subtle latitude/longitude architectural guide lines */}
      <g
        stroke={isDark ? '#F3EBDD' : '#9F7541'}
        strokeOpacity={isDark ? '0.07' : '0.14'}
        strokeWidth="0.7"
        strokeDasharray="3 5"
      >
        <line x1="20" y1="88" x2={MAP_WIDTH - 20} y2="88" />
        <line x1="20" y1="175" x2={MAP_WIDTH - 20} y2="175" />
        <line x1="20" y1="262" x2={MAP_WIDTH - 20} y2="262" />
      </g>

      {/* Real geographic country shapes */}
      <g>
        {countries.map((c) => {
          const isActive = c.id === activeIso;
          return (
            <path
              key={`${c.id}-${c.d.slice(0, 12)}`}
              d={c.d}
              fill={isActive ? activeLand : c.isTarget ? targetLand : baseLand}
              stroke={isActive ? '#FAF6F0' : c.isTarget ? '#C79A62' : baseStroke}
              strokeWidth={isActive ? 1.1 : c.isTarget ? 0.75 : 0.4}
              strokeOpacity={c.isTarget ? 0.9 : 0.6}
              className={c.isTarget && onSelectMarket ? 'cursor-pointer transition-colors duration-200' : 'transition-colors duration-200'}
              onClick={() => {
                if (c.isTarget && onSelectMarket) {
                  const found = TARGET_MARKETS.find((m) => m.iso === c.id);
                  if (found) onSelectMarket(found.code);
                }
              }}
            />
          );
        })}
      </g>

      {/* Curved international visibility routes from India Hub */}
      {showArcs && (
        <g fill="none">
          {markers
            .filter((m) => !m.isHub)
            .map((m) => {
              const isSelected = m.code === activeCode;
              const mx = (hubPoint[0] + m.x) / 2;
              const my = Math.min(hubPoint[1], m.y) - Math.max(26, Math.abs(hubPoint[0] - m.x) * 0.16);
              return (
                <path
                  key={`arc-${m.code}`}
                  d={`M ${hubPoint[0]} ${hubPoint[1]} Q ${mx} ${my} ${m.x} ${m.y}`}
                  stroke={isSelected ? '#FAF6F0' : '#C79A62'}
                  strokeWidth={isSelected ? 1.6 : 0.95}
                  strokeOpacity={isSelected ? 0.92 : 0.45}
                  strokeDasharray={isSelected ? '5 4' : '2 4'}
                />
              );
            })}
        </g>
      )}

      {/* Market Pins & Readable Country Labels */}
      <g>
        {markers.map((m) => {
          const isSelected = m.code === activeCode;
          const off = LABEL_OFFSETS[m.code] || { dx: 0, dy: -10, anchor: 'middle' as const };
          return (
            <g
              key={m.code}
              className={onSelectMarket ? 'cursor-pointer' : undefined}
              onClick={() => onSelectMarket?.(m.code)}
            >
              {isSelected && (
                <>
                  <circle
                    cx={m.x}
                    cy={m.y}
                    r="13"
                    fill="#C79A62"
                    fillOpacity="0.22"
                    stroke="#E8C798"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx={m.x}
                    cy={m.y}
                    r="8.5"
                    fill="none"
                    stroke="#FAF6F0"
                    strokeWidth="1"
                    strokeOpacity="0.7"
                  />
                </>
              )}
              <circle
                cx={m.x}
                cy={m.y}
                r={isSelected ? 5 : m.isHub ? 4.5 : 3.6}
                fill={isSelected ? '#FAF6F0' : m.isHub ? '#E8C798' : '#C79A62'}
                stroke={isDark ? '#20131C' : '#FAF6F0'}
                strokeWidth="1.6"
              />
              {showLabels && (
                <g transform={`translate(${m.x + off.dx}, ${m.y + off.dy})`}>
                  <text
                    textAnchor={off.anchor}
                    fontSize={isSelected ? '11.5' : '9.5'}
                    fontWeight={isSelected ? '700' : '600'}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fill={labelColor}
                    stroke={labelBg}
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                    paintOrder="stroke fill"
                  >
                    {m.shortName}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
