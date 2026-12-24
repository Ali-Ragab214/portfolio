import { useCallback, useState } from 'react'
import { ImageOff, Layers, Maximize2 } from 'lucide-react'
import Lightbox from './ui/Lightbox'

const pad = (value) => String(value).padStart(2, '0')

function Stage({ src, alt, badge, total, onOpen }) {
  const [failed, setFailed] = useState(false)

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open ${alt} in full-screen viewer`}
      className="group/shot block w-full text-left"
    >
      <span className="plate relative block w-full bg-line-strong p-px">
        <span className="plate relative block overflow-hidden bg-carbon">
          {failed ? (
            <span className="night-grid flex aspect-video w-full flex-col items-center justify-center gap-2 text-mist/60">
              <Layers className="size-8" aria-hidden="true" />
              <span className="px-4 text-center font-mono text-[11px] tracking-widest uppercase">
                screenshot unavailable
              </span>
            </span>
          ) : (
            <img
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              width={1280}
              height={720}
              onError={() => setFailed(true)}
              className="aspect-video w-full object-cover object-top transition-transform duration-300 ease-out group-hover/shot:scale-[1.02] group-focus-visible/shot:scale-[1.02]"
            />
          )}

          <span className="pointer-events-none absolute top-2 right-2 inline-flex items-center gap-1.5 border border-line-strong bg-ink/85 px-2 py-1 font-mono text-[10px] tracking-wider text-bone/85 uppercase">
            <Maximize2 size={12} className="text-amber" aria-hidden="true" />
            <span className="hidden sm:inline">expand</span>
          </span>
          <span
            className="pointer-events-none absolute right-2 bottom-2 border border-amber/25 bg-ink/85 px-2 py-0.5 font-mono text-[10px] text-amber-soft"
            aria-hidden="true"
          >
            {badge} / {total}
          </span>
        </span>
      </span>
    </button>
  )
}

function Thumb({ src, alt, active, onSelect }) {
  const [failed, setFailed] = useState(false)

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`Show ${alt}`}
      aria-pressed={active}
      className="block w-full"
    >
      <span
        className={`plate relative block w-full p-px transition-colors duration-200 ${
          active ? 'bg-amber/70' : 'bg-line-strong hover:bg-amber/40'
        }`}
      >
        <span className="plate block overflow-hidden bg-carbon">
          {failed ? (
            <span className="night-grid flex aspect-video w-full items-center justify-center text-mist/50">
              <ImageOff size={16} aria-hidden="true" />
            </span>
          ) : (
            <img
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              width={320}
              height={180}
              onError={() => setFailed(true)}
              className={`aspect-video w-full object-cover object-top transition-opacity duration-200 ${
                active ? 'opacity-100' : 'opacity-60 hover:opacity-100'
              }`}
            />
          )}
        </span>
      </span>
    </button>
  )
}

function Placeholder({ label }) {
  return (
    <div className="plate night-grid relative aspect-video overflow-hidden border border-dashed border-line-strong bg-carbon">
      <div
        className="absolute inset-0 bg-gradient-to-br from-amber/10 via-transparent to-panel"
        aria-hidden="true"
      />
      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
        <Layers
          className="size-9 text-mist/60 transition-colors duration-300 group-hover:text-amber/70"
          aria-hidden="true"
        />
        <p className="font-mono text-xs tracking-widest text-mist/70 uppercase">{label}</p>
        <p className="max-w-56 text-[11px] leading-relaxed text-mist/50">
          Drop 1–4 screenshots in <code className="text-amber/80">data.js → images</code>
        </p>
      </div>
    </div>
  )
}

export default function ProjectGallery({ project }) {
  const images = (project.images ?? []).slice(0, 4)
  const [active, setActive] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const closeLightbox = useCallback(() => setLightboxOpen(false), [])

  if (images.length === 0) {
    return <Placeholder label={`${project.title} — screenshots`} />
  }

  const safeActive = Math.min(active, images.length - 1)
  const current = images[safeActive]
  const activeAlt = `${project.title} screenshot ${safeActive + 1}`

  return (
    <div>
      <div className="flex flex-col gap-3">
        <Stage
          key={current}
          src={current}
          alt={activeAlt}
          badge={pad(safeActive + 1)}
          total={pad(images.length)}
          onOpen={() => setLightboxOpen(true)}
        />

        {images.length > 1 ? (
          <div
            className={`grid grid-cols-2 gap-2.5 sm:gap-3 ${
              images.length === 2
                ? 'sm:grid-cols-2'
                : images.length === 3
                  ? 'sm:grid-cols-3'
                  : 'sm:grid-cols-4'
            }`}
          >
            {images.map((src, i) => (
              <Thumb
                key={src}
                src={src}
                alt={`${project.title} screenshot ${i + 1}`}
                active={i === safeActive}
                onSelect={() => setActive(i)}
              />
            ))}
          </div>
        ) : null}
      </div>

      {lightboxOpen ? (
        <Lightbox
          project={project}
          images={images}
          index={safeActive}
          setIndex={setActive}
          onClose={closeLightbox}
        />
      ) : null}
    </div>
  )
}
