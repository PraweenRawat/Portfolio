import type { ProjectStudy } from '../../types/portfolio';

interface StudyPreviewVisualProps {
  study: ProjectStudy;
  compact?: boolean;
}

export function StudyPreviewVisual({ study, compact = false }: StudyPreviewVisualProps) {
  if (study.coverImage) {
    return (
      <img
        src={study.coverImage}
        alt={`${study.title} visualization`}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#07090e]">
      {/* Background measurement grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-30"
        viewBox="0 0 400 240"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id={`grid-${study.id}-${compact ? 'c' : 'f'}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(94,234,212,0.16)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="400" height="240" fill={`url(#grid-${study.id}-${compact ? 'c' : 'f'})`} />
      </svg>

      {/* Domain-specific schematic vector telemetry */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 220"
        className="relative z-10 h-full w-full max-h-[220px] p-4"
        fill="none"
      >
        {study.visualVariant === 'embedding' && (
          <>
            <circle cx="115" cy="92" r="36" stroke="rgba(94,234,212,0.28)" strokeDasharray="4 4" />
            <circle cx="275" cy="128" r="44" stroke="rgba(255,90,54,0.28)" strokeDasharray="4 4" />
            <path d="M115 92 L185 68 L275 128 L205 156 Z" stroke="rgba(94,234,212,0.42)" strokeWidth="1.2" />
            {[
              [98, 82], [124, 76], [108, 108], [132, 101],
              [256, 118], [286, 112], [268, 144], [295, 136],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r={idx % 2 === 0 ? 3.5 : 2.5}
                fill={idx < 4 ? '#5eead4' : '#ff5a36'}
              />
            ))}
          </>
        )}

        {study.visualVariant === 'forecast' && (
          <>
            <path d="M36 168 H364" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <path d="M242 40 V176" stroke="rgba(255,90,54,0.45)" strokeDasharray="4 4" strokeWidth="1.2" />
            <path
              d="M242 104 L295 82 L352 68 L352 126 L295 118 Z"
              fill="rgba(94,234,212,0.12)"
            />
            <path
              d="M42 146 L86 130 L132 138 L178 108 L214 116 L242 104 L295 98 L352 94"
              stroke="#5eead4"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="242" cy="104" r="4" fill="#ff5a36" />
          </>
        )}

        {study.visualVariant === 'pipeline' && (
          <>
            {[
              { x: 38, label: 'INGEST' },
              { x: 132, label: 'SCHEMA' },
              { x: 226, label: 'MODEL' },
              { x: 320, label: 'SERVE' },
            ].map((node, i) => (
              <g key={node.label}>
                {i < 3 && (
                  <path
                    d={`M${node.x + 56} 110 H${node.x + 92}`}
                    stroke={i === 2 ? '#ff5a36' : '#5eead4'}
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                )}
                <rect
                  x={node.x}
                  y="84"
                  width="56"
                  height="52"
                  rx="8"
                  fill="#0e1016"
                  stroke={i === 2 ? '#ff5a36' : 'rgba(94,234,212,0.45)'}
                  strokeWidth="1.2"
                />
                <text
                  x={node.x + 28}
                  y="114"
                  textAnchor="middle"
                  fill="#a1a8b8"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.label}
                </text>
              </g>
            ))}
          </>
        )}

        {study.visualVariant === 'manifold' && (
          <>
            {[0, 1, 2, 3, 4].map((row) => (
              <path
                key={row}
                d={`M50 ${72 + row * 22} Q 140 ${46 + row * 20}, 200 ${110 + row * 12} T 350 ${84 + row * 18}`}
                stroke={row === 2 ? '#ff5a36' : 'rgba(94,234,212,0.38)'}
                strokeWidth={row === 2 ? '1.8' : '1.1'}
                fill="none"
              />
            ))}
            <circle cx="200" cy="134" r="4.5" fill="#ff5a36" />
          </>
        )}
      </svg>

      {/* Subtle corner badge indicating schematic architecture preview */}
      <span className="pointer-events-none absolute right-3 bottom-2.5 left-3 z-20 w-fit max-w-[calc(100%-24px)] truncate rounded border border-white/10 bg-[#0e1016]/85 px-2 py-0.5 font-mono text-[9px] tracking-[0.1em] text-[#a1a8b8] uppercase">
        {study.status === 'completed'
          ? 'Schematic · Screenshot Pending'
          : 'Schematic Preview'}
      </span>
    </div>
  );
}
