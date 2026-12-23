// Original watch-bot emblem (robot inside a watch-dial ring) used as a faint
// full-site watermark. Decorative only; not based on any existing character or logo.
export default function SiteBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 240 240"
        className="absolute top-1/2 left-1/2 h-auto w-[min(108vw,720px)] -translate-x-1/2 -translate-y-1/2 text-amber opacity-[0.035]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="120" cy="120" r="112" opacity="0.6" />
        <circle cx="120" cy="120" r="102" strokeDasharray="1 8" opacity="0.7" />
        <path d="M120 2V12M120 228V238M2 120H12M228 120H238" opacity="0.7" />

        <circle cx="120" cy="50" r="7" />
        <path d="M120 57V72" />
        <path d="M95 61L88 55M145 61L152 55" />
        <path d="M72 89L89 72H151L168 89V139L151 156H89L72 139Z" />
        <path d="M61 100H72V131H61ZM168 100H179V131H168Z" />
        <circle cx="120" cy="112" r="15" />
        <circle cx="120" cy="112" r="5" />
        <path d="M103 138H137M113 145H127" />
        <path d="M106 156V167M134 156V167" />
        <path d="M95 167H145L162 196H78Z" />
        <path d="M120 174L129 183L120 192L111 183Z" />
      </svg>
    </div>
  )
}
