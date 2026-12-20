                                                                               
import { escapeHtml } from './format.js?v=76eb7d8e';

function motifEmblem(motif        , accent        , ink        )         {
  switch (motif) {
    case 'BRUTE':
      return `
        <path d="M-28,-22 L-16,-36 L0,-24 L16,-36 L28,-22 L24,18 L0,34 L-24,18 Z" fill="none" stroke="${accent}" stroke-width="3.2"/>
        <path d="M-16,-8 L-6,-2 L-16,4 M16,-8 L6,-2 L16,4" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M-12,16 L-4,10 L4,16 L12,10" fill="none" stroke="${accent}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <text y="52" text-anchor="middle" font-family="'Barlow Condensed', sans-serif" font-size="14" font-weight="800" letter-spacing="3" fill="${ink}">THE BRUTE</text>
      `;
    case 'VHS':
      return `
        <rect x="-42" y="-24" width="84" height="48" rx="4" fill="#0B0D12" stroke="${accent}" stroke-width="2.5"/>
        <rect x="-32" y="-14" width="64" height="22" rx="2" fill="${accent}" fill-opacity="0.16" stroke="${ink}" stroke-width="1"/>
        <circle cx="-18" cy="-3" r="6" fill="none" stroke="${ink}" stroke-width="2"/>
        <circle cx="18" cy="-3" r="6" fill="none" stroke="${ink}" stroke-width="2"/>
        <rect x="-30" y="13" width="60" height="6" rx="1" fill="${accent}"/>
        <text y="42" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="700" letter-spacing="1.6" fill="${ink}">TAPE #04 // SP</text>
      `;
    case 'DRIVEIN':
      return `
        <polygon points="-40,18 0,-28 40,18" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="2"/>
        <rect x="-30" y="-10" width="60" height="28" rx="2" fill="#0A0D12" stroke="${ink}" stroke-width="1.8"/>
        <line x1="-22" y1="0" x2="22" y2="0" stroke="${accent}" stroke-width="2"/>
        <line x1="-16" y1="8" x2="16" y2="8" stroke="${ink}" stroke-width="1.4" stroke-opacity="0.65"/>
        <circle cx="0" cy="-28" r="4" fill="${accent}"/>
        <text y="38" text-anchor="middle" font-family="'Barlow Condensed', sans-serif" font-size="14" font-weight="800" letter-spacing="2.8" fill="${ink}">DATE NIGHT</text>
      `;
    case 'SCRIPT':
      return `
        <rect x="-28" y="-34" width="56" height="68" rx="2" fill="#F3EBD8" fill-opacity="0.12" stroke="${accent}" stroke-width="2"/>
        <circle cx="-20" cy="-20" r="2.6" fill="${accent}"/>
        <circle cx="-20" cy="20" r="2.6" fill="${accent}"/>
        <line x1="-10" y1="-16" x2="18" y2="-16" stroke="${ink}" stroke-width="2.2"/>
        <line x1="-10" y1="-6" x2="16" y2="-6" stroke="${ink}" stroke-width="1.6" stroke-opacity="0.6"/>
        <rect x="-10" y="2" width="24" height="5" fill="${accent}" fill-opacity="0.75"/>
        <line x1="-10" y1="14" x2="18" y2="14" stroke="${ink}" stroke-width="1.6" stroke-opacity="0.5"/>
        <text y="50" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="700" letter-spacing="1.8" fill="${ink}">DRAFT // REV.03</text>
      `;
    case 'RUSTLE':
      return `
        <path d="M-28,26 L-18,-6 L-10,2 L0,-28 L10,2 L18,-6 L28,26 Z" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="0" cy="-34" r="3.5" fill="${ink}"/>
        <line x1="-34" y1="26" x2="34" y2="26" stroke="${ink}" stroke-width="2" stroke-opacity="0.7"/>
        <text y="45" text-anchor="middle" font-family="'Barlow Condensed', sans-serif" font-size="14" font-weight="800" letter-spacing="3" fill="${ink}">THE RUSTLE</text>
      `;
    case 'ROT':
      return `
        <circle cx="0" cy="-6" r="24" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2.4"/>
        <circle cx="-8" cy="-12" r="5" fill="${accent}"/>
        <circle cx="10" cy="-6" r="7" fill="none" stroke="${ink}" stroke-width="2"/>
        <circle cx="-4" cy="6" r="3.5" fill="${ink}"/>
        <path d="M-16,18 L16,18" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
        <text y="38" text-anchor="middle" font-family="'Barlow Condensed', sans-serif" font-size="13.5" font-weight="800" letter-spacing="3" fill="${ink}">SPECIMEN // ROT</text>
      `;
    case 'KEY':
      return `
        <circle cx="0" cy="-18" r="13" fill="none" stroke="${accent}" stroke-width="3"/>
        <circle cx="0" cy="-18" r="5" fill="none" stroke="${ink}" stroke-width="1.6"/>
        <line x1="0" y1="-5" x2="0" y2="30" stroke="${accent}" stroke-width="3.2" stroke-linecap="round"/>
        <line x1="0" y1="16" x2="11" y2="16" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
        <line x1="0" y1="24" x2="8" y2="24" stroke="${accent}" stroke-width="3" stroke-linecap="round"/>
        <text y="48" text-anchor="middle" font-family="'Barlow Condensed', sans-serif" font-size="13" font-weight="800" letter-spacing="3.2" fill="${ink}">INHERITANCE</text>
      `;
    case 'SPOOKY':
      return `
        <path d="M0,-28 L24,-10 L24,22 L-24,22 L-24,-10 Z" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="-7" y="4" width="14" height="18" fill="${ink}" fill-opacity="0.85"/>
        <circle cx="-11" cy="-5" r="3" fill="${ink}"/>
        <circle cx="11" cy="-5" r="3" fill="${ink}"/>
        <path d="M-30,-10 L0,-34 L30,-10" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
        <text y="41" text-anchor="middle" font-family="'Barlow Condensed', sans-serif" font-size="13.5" font-weight="800" letter-spacing="2.4" fill="${ink}">SPOOKY TOWN</text>
      `;
    case 'TAPE':
      return `
        <rect x="-40" y="-22" width="80" height="46" rx="5" fill="#0B0C11" stroke="${accent}" stroke-width="2.4"/>
        <circle cx="-16" cy="-1" r="10" fill="none" stroke="${accent}" stroke-width="2.2"/>
        <circle cx="-16" cy="-1" r="3" fill="${ink}"/>
        <circle cx="16" cy="-1" r="10" fill="none" stroke="${accent}" stroke-width="2.2"/>
        <circle cx="16" cy="-1" r="3" fill="${ink}"/>
        <polygon points="-24,24 -16,14 16,14 24,24" fill="${accent}" fill-opacity="0.28" stroke="${accent}" stroke-width="1.4"/>
        <text y="42" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="700" letter-spacing="2" fill="${ink}">CULBURN // CH.09</text>
      `;
    case 'TRANSIT':
      return `
        <path d="M-36,16 L-12,16 L8,-14 L36,-14" fill="none" stroke="${accent}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M-36,-6 L-6,-6 L14,16 L36,16" fill="none" stroke="${ink}" stroke-width="2.2" stroke-opacity="0.7" stroke-linecap="round"/>
        <circle cx="-12" cy="16" r="5" fill="#0A0C12" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="8" cy="-14" r="5" fill="#0A0C12" stroke="${accent}" stroke-width="2.5"/>
        <circle cx="28" cy="-14" r="4" fill="${ink}"/>
        <text y="40" text-anchor="middle" font-family="'Barlow Condensed', sans-serif" font-size="12.5" font-weight="800" letter-spacing="2.2" fill="${ink}">TUNNELS TO NEW</text>
      `;
    default:
      return `
        <polygon points="0,-24 22,18 -22,18" fill="none" stroke="${accent}" stroke-width="2.5"/>
        <text y="40" text-anchor="middle" font-family="'Barlow Condensed', sans-serif" font-size="13" font-weight="800" letter-spacing="2.4" fill="${ink}">${escapeHtml(motif)}</text>
      `;
  }
}

function renderFormatShell(format            , colorway                , motif        , sku        , batch        )         {
  const { hex, accentHex, textHex } = colorway;
  const emblem = motifEmblem(motif, accentHex, textHex);

  if (format === 'Apparel') {
    return `
      <g transform="translate(200, 154)">
        <path d="M-112,-66 L-66,-98 L-28,-98 C-20,-80 20,-80 28,-98 L66,-98 L112,-66 L86,-18 L62,-32 L62,102 L-62,102 L-62,-32 L-86,-18 Z"
              fill="${hex}" stroke="${accentHex}" stroke-opacity="0.55" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M-28,-98 C-16,-78 16,-78 28,-98" fill="none" stroke="${textHex}" stroke-opacity="0.3" stroke-width="2"/>
        <g transform="translate(0, 6) scale(0.92)">${emblem}</g>
        <rect x="-26" y="76" width="52" height="14" rx="2" fill="#090A0E" stroke="${accentHex}" stroke-width="1"/>
        <text y="86" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" fill="${accentHex}" letter-spacing="0.8">${escapeHtml(sku)}</text>
      </g>
    `;
  }

  if (format === 'Enamel Pins') {
    return `
      <g transform="translate(200, 150)">
        <rect x="-78" y="-104" width="156" height="208" rx="10" fill="${hex}" stroke="${accentHex}" stroke-opacity="0.45" stroke-width="2"/>
        <rect x="-22" y="-92" width="44" height="9" rx="4.5" fill="#090A0E"/>
        <line x1="-60" y1="62" x2="60" y2="62" stroke="${textHex}" stroke-opacity="0.22" stroke-dasharray="4 3"/>
        <circle cx="0" cy="-12" r="56" fill="#0B0D12" stroke="${accentHex}" stroke-width="3.2"/>
        <circle cx="0" cy="-12" r="49" fill="none" stroke="${textHex}" stroke-opacity="0.22" stroke-width="1.2"/>
        <g transform="translate(0, -14) scale(0.82)">${emblem}</g>
        <text y="80" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8.5" font-weight="700" letter-spacing="1.4" fill="${accentHex}">${escapeHtml(sku)} // ${escapeHtml(batch.toUpperCase())}</text>
        <text y="93" text-anchor="middle" font-family="'Space Grotesk', sans-serif" font-size="7.2" fill="${textHex}" fill-opacity="0.65">DIE-STRUCK ENAMEL ARCHIVE</text>
      </g>
    `;
  }

  if (format === 'Posters') {
    return `
      <g transform="translate(200, 150)">
        <rect x="-86" y="-114" width="172" height="228" rx="3" fill="#06070A" stroke="#2D323E" stroke-width="7"/>
        <rect x="-78" y="-106" width="156" height="212" fill="${hex}"/>
        <rect x="-68" y="-96" width="136" height="192" fill="none" stroke="${accentHex}" stroke-opacity="0.55" stroke-width="1.4"/>
        <text y="-78" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.2" letter-spacing="2" fill="${accentHex}">THE VIRTUAL QUEUE PRESENTS</text>
        <g transform="translate(0, -2) scale(1.06)">${emblem}</g>
        <line x1="-54" y1="68" x2="54" y2="68" stroke="${textHex}" stroke-opacity="0.25"/>
        <text y="83" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.5" letter-spacing="1.6" fill="${textHex}" fill-opacity="0.72">18×24 ARCHIVAL • ${escapeHtml(batch.toUpperCase())}</text>
      </g>
    `;
  }

  if (format === 'Zines/Scripts') {
    return `
      <g transform="translate(200, 150)">
        <rect x="-72" y="-96" width="144" height="198" rx="3" fill="${hex}" transform="rotate(-4)" opacity="0.5"/>
        <rect x="-74" y="-100" width="148" height="202" rx="3" fill="${hex}" stroke="${accentHex}" stroke-opacity="0.65" stroke-width="2"/>
        <rect x="-74" y="-100" width="14" height="202" fill="#090A0E" fill-opacity="0.55"/>
        <circle cx="-67" cy="-58" r="3" fill="${accentHex}"/>
        <circle cx="-67" cy="58" r="3" fill="${accentHex}"/>
        <text x="6" y="-76" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.4" letter-spacing="1.6" fill="${accentHex}">CONFIDENTIAL DOSSIER</text>
        <g transform="translate(6, -6) scale(0.95)">${emblem}</g>
        <text x="6" y="84" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="7.5" letter-spacing="1.5" fill="${textHex}" fill-opacity="0.65">${escapeHtml(sku)} • ${escapeHtml(batch.toUpperCase())}</text>
      </g>
    `;
  }

  // Audio / Digital Bundles
  return `
    <g transform="translate(200, 150)">
      <rect x="-108" y="-74" width="174" height="156" rx="8" fill="${hex}" stroke="${accentHex}" stroke-opacity="0.7" stroke-width="2.2"/>
      <rect x="48" y="-58" width="66" height="124" rx="8" fill="#182118" stroke="${textHex}" stroke-opacity="0.28" stroke-width="1.5"/>
      <text x="81" y="-26" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" letter-spacing="1.2" fill="${accentHex}">DIGITAL</text>
      <text x="81" y="-14" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.8" letter-spacing="1.2" fill="${textHex}">PASS</text>
      <line x1="60" y1="6" x2="102" y2="6" stroke="${accentHex}" stroke-dasharray="3 2"/>
      <rect x="61" y="20" width="40" height="28" rx="3" fill="${accentHex}" fill-opacity="0.2" stroke="${accentHex}" stroke-width="1"/>
      <text x="81" y="38" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="8" font-weight="700" fill="${textHex}">FLAC</text>
      <g transform="translate(-30, -4) scale(0.84)">${emblem}</g>
      <text x="-30" y="64" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.6" letter-spacing="1.1" fill="${textHex}" fill-opacity="0.72">${escapeHtml(sku)} • AUDIO BUNDLE</text>
    </g>
  `;
}

export function renderMerchArtwork(
  drop                                                                                           ,
  colorway                ,
  compact = false
)         {
  const isArchive = drop.availability === 'Archive';
  const gridColor = colorway.accentHex;
  const uid = escapeHtml(`${drop.sku}-${colorway.id}-${compact ? 'sm' : 'lg'}`);

  return `
    <svg class="merch-art-svg ${isArchive ? 'is-archived' : ''}" viewBox="0 0 400 300" role="img" aria-label="${escapeHtml(drop.artMotif)} ${escapeHtml(drop.format)} mockup in ${escapeHtml(colorway.label)}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="glow-${uid}" cx="50%" cy="46%" r="62%">
          <stop offset="0%" stop-color="${isArchive ? '#E2E6DF' : '#FFFFFF'}" stop-opacity="0.95"/>
          <stop offset="68%" stop-color="${isArchive ? '#E5E7E3' : '#EEF3EB'}" stop-opacity="1"/>
          <stop offset="100%" stop-color="${isArchive ? '#D8DDD6' : '#E2EAE0'}" stop-opacity="1"/>
        </radialGradient>
        <pattern id="grid-${uid}" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${gridColor}" stroke-opacity="0.06" stroke-width="0.8"/>
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#glow-${uid})"/>
      <rect width="400" height="300" fill="url(#grid-${uid})"/>
      <ellipse cx="200" cy="264" rx="92" ry="11" fill="#1F2E1A" fill-opacity="0.1"/>
      ${renderFormatShell(drop.format, colorway, drop.artMotif, drop.sku, drop.batchLabel)}
      ${
        compact
          ? ''
          : `<g opacity="0.85">
              <text x="18" y="24" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" letter-spacing="1.6" fill="#2E4427" fill-opacity="0.72">${escapeHtml(drop.banner.toUpperCase())}</text>
              <text x="382" y="284" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="9" font-weight="700" letter-spacing="1.3" fill="#3F5A36" fill-opacity="0.78">${escapeHtml(drop.format.toUpperCase())}</text>
            </g>`
      }
      ${
        isArchive
          ? `<g transform="translate(200,150) rotate(-12)">
              <rect x="-112" y="-22" width="224" height="44" rx="6" fill="#FFFFFF" fill-opacity="0.92" stroke="#52604D" stroke-width="2.2" stroke-dasharray="6 4"/>
              <text y="7" text-anchor="middle" font-family="'Plus Jakarta Sans', sans-serif" font-size="18" font-weight="800" letter-spacing="3.5" fill="#2E4427">VAULTED // ARCHIVE</text>
            </g>`
          : ''
      }
    </svg>
  `;
}


//# sourceURL=utils\art.ts