export function GtmBlueprintSvg() {
  return (
    <div className="relative w-full select-none">
      <svg
        viewBox="0 0 540 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full text-[#2a2823] dark:text-[#f2efe9]"
        role="img"
        aria-label="GTM Engineering architectural drafting schematic"
      >
        {/* Subtle drafting axes & corner crosshairs */}
        <line x1="24" y1="24" x2="516" y2="24" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 4" />
        <line x1="24" y1="436" x2="516" y2="436" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 4" />
        <line x1="270" y1="12" x2="270" y2="448" stroke="currentColor" strokeOpacity="0.1" strokeDasharray="2 4" />

        {/* Document reference code top-right */}
        <text
          x="512"
          y="16"
          textAnchor="end"
          fill="currentColor"
          fillOpacity="0.45"
          fontSize="9"
          fontFamily="var(--font-geist-mono), monospace"
          letterSpacing="1.6"
        >
          FIG 01 // REVENUE ENGINE SCHEMATIC
        </text>

        {/* Central concentric drafting rings */}
        <circle cx="270" cy="230" r="142" stroke="currentColor" strokeOpacity="0.16" />
        <circle cx="270" cy="230" r="98" stroke="currentColor" strokeOpacity="0.24" strokeDasharray="4 4" />
        <circle cx="270" cy="230" r="52" stroke="var(--blue)" strokeOpacity="0.85" strokeWidth="1.4" />

        {/* Central Engine Core */}
        <text
          x="270"
          y="224"
          textAnchor="middle"
          fill="currentColor"
          fontSize="11"
          fontFamily="var(--font-geist-mono), monospace"
          letterSpacing="1.8"
        >
          GTM CORE
        </text>
        <text
          x="270"
          y="242"
          textAnchor="middle"
          fill="var(--gold)"
          fontSize="10"
          fontFamily="var(--font-geist-mono), monospace"
        >
          300:1 CTL
        </text>

        {/* Connector lines to 5 numbered schematic nodes */}
        {/* 01 Top-Left: ICP & TAM */}
        <path d="M 188 158 L 122 104 L 68 104" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1" />
        <circle cx="188" cy="158" r="3" fill="var(--gold)" />
        <rect x="28" y="68" width="144" height="58" fill="var(--surface)" stroke="currentColor" strokeOpacity="0.22" />
        <text x="40" y="88" fill="var(--gold)" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
          01 // RESEARCH
        </text>
        <text x="40" y="106" fill="currentColor" fontSize="12" fontFamily="var(--font-geist-sans), sans-serif" fontWeight="500">
          ICP &amp; TAM Sizing
        </text>
        <text x="40" y="119" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
          60% REACHABLE RULE
        </text>

        {/* 02 Top-Right: Zintlr Enrich */}
        <path d="M 352 158 L 412 104 L 464 104" stroke="var(--blue)" strokeOpacity="0.8" strokeWidth="1.3" />
        <circle cx="352" cy="158" r="3.5" fill="var(--blue)" />
        <rect x="358" y="68" width="154" height="62" fill="var(--surface)" stroke="var(--blue)" strokeWidth="1.3" />
        <text x="370" y="88" fill="var(--blue)" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
          02 // ENRICHMENT
        </text>
        <text x="370" y="106" fill="currentColor" fontSize="12" fontFamily="var(--font-geist-sans), sans-serif" fontWeight="500">
          Zintlr Waterfall
        </text>
        <text x="370" y="120" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
          EMAILS + DIRECT DIALS
        </text>

        {/* 03 Mid-Left: Verify & Qualify */}
        <path d="M 134 252 L 90 252" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
        <circle cx="134" cy="252" r="3" fill="currentColor" />
        <rect x="28" y="226" width="136" height="54" fill="var(--surface)" stroke="currentColor" strokeOpacity="0.24" />
        <text x="40" y="245" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
          03 // HYGIENE
        </text>
        <text x="40" y="263" fill="currentColor" fontSize="12" fontFamily="var(--font-geist-sans), sans-serif" fontWeight="500">
          Verify &lt;3% Bounce
        </text>

        {/* 04 Bottom-Left: Sending Infra */}
        <path d="M 192 316 L 136 368 L 96 368" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1" />
        <circle cx="192" cy="316" r="3" fill="currentColor" />
        <rect x="28" y="340" width="160" height="58" fill="var(--surface)" stroke="currentColor" strokeOpacity="0.24" />
        <text x="40" y="360" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
          04 // INFRASTRUCTURE
        </text>
        <text x="40" y="378" fill="currentColor" fontSize="12" fontFamily="var(--font-geist-sans), sans-serif" fontWeight="500">
          DNS + 15d Warmup
        </text>
        <text x="40" y="391" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
          SPF / DKIM / DMARC
        </text>

        {/* 05 Bottom-Right: Speed to Lead */}
        <path d="M 348 316 L 404 368 L 444 368" stroke="currentColor" strokeOpacity="0.38" strokeWidth="1" />
        <circle cx="348" cy="316" r="3" fill="var(--gold)" />
        <rect x="352" y="340" width="160" height="58" fill="var(--surface)" stroke="currentColor" strokeOpacity="0.22" />
        <text x="364" y="360" fill="var(--gold)" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
          05 // REVOPS
        </text>
        <text x="364" y="378" fill="currentColor" fontSize="12" fontFamily="var(--font-geist-sans), sans-serif" fontWeight="500">
          n8n &lt;5m Routing
        </text>
        <text x="364" y="391" fill="currentColor" fillOpacity="0.55" fontSize="9" fontFamily="var(--font-geist-mono), monospace">
          SLACK + HUBSPOT CRM
        </text>

        {/* Bottom drafting dimension bar */}
        <text
          x="28"
          y="452"
          fill="currentColor"
          fillOpacity="0.45"
          fontSize="9"
          fontFamily="var(--font-geist-mono), monospace"
          letterSpacing="1.2"
        >
          SCALE: 0 -&gt; 50+ BOOKED MEETINGS / MO
        </text>
      </svg>
    </div>
  );
}
