import type { ProjectPlateVariant } from '../data/content';

interface ProjectPlateArtProps {
  variant: ProjectPlateVariant;
  index: string;
  label?: string;
}

export function ProjectPlateArt({
  variant,
  index,
  label = 'Repository Linked',
}: ProjectPlateArtProps) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#151719] border border-white/10">
      <svg
        viewBox="0 0 640 400"
        className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`grad-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#292D30" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#151719" stopOpacity="1" />
          </linearGradient>
          <radialGradient id={`glow-${variant}`} cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#B9BDC1" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#151719" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="640" height="400" fill={`url(#grad-${variant})`} />
        <rect width="640" height="400" fill={`url(#glow-${variant})`} />

        {/* Subtle precision hairline crosshairs */}
        <line x1="40" y1="200" x2="600" y2="200" stroke="rgba(255,255,255,0.06)" />
        <line x1="320" y1="36" x2="320" y2="364" stroke="rgba(255,255,255,0.06)" />

        {variant === 'monolith' && (
          <g stroke="rgba(242,242,240,0.45)" fill="none" strokeWidth="1.2">
            <polygon points="320,86 436,150 436,258 320,322 204,258 204,150" fill="rgba(185,189,193,0.05)" />
            <polygon points="320,124 398,168 398,242 320,286 242,242 242,168" stroke="rgba(185,189,193,0.35)" />
            <line x1="320" y1="86" x2="320" y2="322" stroke="rgba(255,255,255,0.18)" />
            <line x1="204" y1="150" x2="436" y2="258" stroke="rgba(255,255,255,0.14)" />
            <line x1="436" y1="150" x2="204" y2="258" stroke="rgba(255,255,255,0.14)" />
            <circle cx="320" cy="204" r="14" fill="rgba(242,242,240,0.14)" stroke="rgba(242,242,240,0.65)" />
          </g>
        )}

        {variant === 'layers' && (
          <g fill="none" strokeWidth="1.2">
            <polygon points="180,248 320,178 460,248 320,318" fill="rgba(185,189,193,0.04)" stroke="rgba(242,242,240,0.28)" />
            <polygon points="180,204 320,134 460,204 320,274" fill="rgba(185,189,193,0.07)" stroke="rgba(242,242,240,0.42)" />
            <polygon points="180,160 320,90 460,160 320,230" fill="rgba(185,189,193,0.1)" stroke="rgba(242,242,240,0.62)" />
            <line x1="320" y1="90" x2="320" y2="318" stroke="rgba(255,255,255,0.16)" strokeDasharray="4 6" />
          </g>
        )}

        {variant === 'matrix' && (
          <g stroke="rgba(242,242,240,0.34)" fill="none" strokeWidth="1.1">
            <rect x="176" y="102" width="128" height="196" rx="2" fill="rgba(185,189,193,0.05)" />
            <rect x="322" y="102" width="142" height="90" rx="2" fill="rgba(185,189,193,0.09)" stroke="rgba(242,242,240,0.58)" />
            <rect x="322" y="208" width="64" height="90" rx="2" fill="rgba(185,189,193,0.04)" />
            <rect x="400" y="208" width="64" height="90" rx="2" fill="rgba(185,189,193,0.06)" />
            <line x1="196" y1="132" x2="278" y2="132" stroke="rgba(242,242,240,0.5)" />
            <line x1="196" y1="154" x2="254" y2="154" stroke="rgba(255,255,255,0.22)" />
            <line x1="196" y1="176" x2="266" y2="176" stroke="rgba(255,255,255,0.18)" />
          </g>
        )}

        {variant === 'orbit' && (
          <g fill="none" stroke="rgba(242,242,240,0.45)" strokeWidth="1.2">
            <ellipse cx="320" cy="200" rx="146" ry="54" transform="rotate(-18 320 200)" stroke="rgba(242,242,240,0.34)" />
            <ellipse cx="320" cy="200" rx="146" ry="54" transform="rotate(24 320 200)" stroke="rgba(242,242,240,0.58)" />
            <circle cx="320" cy="200" r="46" fill="rgba(185,189,193,0.08)" stroke="rgba(242,242,240,0.32)" />
            <circle cx="320" cy="200" r="10" fill="rgba(242,242,240,0.6)" />
            <circle cx="446" cy="154" r="5" fill="rgba(242,242,240,0.75)" />
            <circle cx="204" cy="252" r="4" fill="rgba(185,189,193,0.55)" />
          </g>
        )}
      </svg>

      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] tracking-[0.06em] text-[#A4A8AC]">
        <span className="tabular-nums">Project {index}</span>
        <span>{label}</span>
      </div>
    </div>
  );
}
