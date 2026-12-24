// Simple classic lantern line art — shared by the site backdrop and Night Watch card.
export default function LanternMark({ className = '', strokeWidth = 2 }) {
  return (
    <svg
      viewBox="0 0 160 190"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* Carry handle */}
      <path d="M60 64 C60 22 100 22 100 64" />

      {/* Peaked cap */}
      <path d="M42 78 L80 48 L118 78" />
      <path d="M50 78 H110" />

      {/* Glass body with vertical frame bars */}
      <path d="M54 78 H106 L114 150 H46 Z" />
      <path d="M68 80 V150 M80 80 V150 M92 80 V150" />

      {/* Flame */}
      <path className="lantern-flame" d="M80 102 C88 114 87 126 80 136 C73 126 72 114 80 102 Z" />

      {/* Flat base */}
      <path d="M46 150 V160 M114 150 V160" />
      <path d="M38 160 H122 V172 H38 Z" />
    </svg>
  )
}
