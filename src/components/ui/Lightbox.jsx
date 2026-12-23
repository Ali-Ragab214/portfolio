import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react'

const control =
  'grid size-8 place-items-center border transition-colors duration-200'

export default function Lightbox({ project, images, index, setIndex, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const [failedSrc, setFailedSrc] = useState(null)
  const count = images.length
  const src = images[index]
  const failed = failedSrc === src

  useEffect(() => {
    const previous = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [])

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'ArrowRight' && count > 1) {
        event.preventDefault()
        setIndex((i) => (i + 1) % count)
        return
      }

      if (event.key === 'ArrowLeft' && count > 1) {
        event.preventDefault()
        setIndex((i) => (i - 1 + count) % count)
        return
      }

      if (event.key === 'Tab') {
        const root = dialogRef.current
        if (!root) return
        const focusable = Array.from(
          root.querySelectorAll(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ),
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement

        if (event.shiftKey) {
          if (active === first || active === root) {
            event.preventDefault()
            last.focus()
          }
        } else if (active === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [count, onClose, setIndex])

  return createPortal(
    <div
      className="lightbox-in fixed inset-0 z-[90] flex items-center justify-center bg-ink/92 p-3 backdrop-blur-sm sm:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} screenshot viewer`}
        tabIndex={-1}
        className="plate flex max-h-[92vh] w-full max-w-5xl flex-col border border-amber/25 bg-ink shadow-[0_0_40px_rgb(0_0_0/0.55)]"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-carbon/80 px-3 py-2 sm:px-4">
          <p className="min-w-0 truncate font-mono text-[11px] tracking-wider text-amber-soft uppercase">
            {project.title} <span className="text-mist/50">/</span>{' '}
            <span className="text-mist">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </p>

          <div className="flex shrink-0 items-center gap-1.5">
            {count > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i - 1 + count) % count)}
                  aria-label="Previous screenshot"
                  className={`${control} border-white/10 text-mist hover:border-amber/50 hover:text-amber`}
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i + 1) % count)}
                  aria-label="Next screenshot"
                  className={`${control} border-white/10 text-mist hover:border-amber/50 hover:text-amber`}
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </>
            ) : null}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close screenshot viewer"
              className={`${control} border-amber/35 bg-amber/10 text-amber hover:bg-amber hover:text-ink`}
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#02050c] p-3 sm:p-5">
          {failed ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 px-6 py-16 text-mist">
              <ImageOff size={32} className="text-amber/70" aria-hidden="true" />
              <p className="font-mono text-xs tracking-widest uppercase">
                Screenshot unavailable
              </p>
            </div>
          ) : (
            <img
              key={src}
              src={src}
              alt={`${project.title} screenshot ${index + 1} of ${count}`}
              width={1600}
              height={900}
              onError={() => setFailedSrc(src)}
              className="mx-auto max-h-[72vh] w-auto max-w-full object-contain"
            />
          )}
        </div>

        <p className="border-t border-white/10 px-3 py-2 font-mono text-[10px] tracking-wider text-mist sm:px-4">
          Esc to close{count > 1 ? ' · ← → to browse' : ''}
        </p>
      </div>
    </div>,
    document.body,
  )
}
