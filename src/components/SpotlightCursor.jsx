import { useEffect, useRef, useState } from 'react'

const FINE_POINTER = '(hover: hover) and (pointer: fine)'

// Soft spotlight cursor: an amber lamp above the page plus a subtle grid
// revealed behind the content. Uses direct transform updates (no React
// re-renders) and is fully disabled on touch / coarse-pointer devices.
export default function SpotlightCursor() {
  const [enabled, setEnabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(FINE_POINTER).matches,
  )
  const gridRef = useRef(null)
  const lampRef = useRef(null)
  const coreRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia(FINE_POINTER)
    const sync = () => setEnabled(media.matches)
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (!enabled) return

    const root = document.documentElement
    let frame = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2

    const place = (el, px, py) => {
      if (el) el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`
    }

    const paint = () => {
      frame = 0
      place(gridRef.current, x, y)
      place(lampRef.current, x, y)
      place(coreRef.current, x, y)
    }

    const show = () => {
      root.dataset.watchCursor = 'on'
    }

    const hide = () => {
      root.dataset.watchCursor = 'off'
    }

    const onMove = (event) => {
      if (event.pointerType === 'touch') return
      x = event.clientX
      y = event.clientY
      show()
      if (!frame) frame = requestAnimationFrame(paint)
    }

    const onLeave = () => hide()
    const onEnter = () => show()

    root.classList.add('watch-cursor')
    hide()
    paint()

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    document.documentElement.addEventListener('pointerenter', onEnter)
    window.addEventListener('blur', onLeave)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.removeEventListener('pointerenter', onEnter)
      window.removeEventListener('blur', onLeave)
      root.classList.remove('watch-cursor')
      delete root.dataset.watchCursor
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div ref={gridRef} className="watch-cursor-layer watch-cursor-grid" aria-hidden="true" />
      <div ref={lampRef} className="watch-cursor-layer watch-cursor-lamp" aria-hidden="true" />
      <div ref={coreRef} className="watch-cursor-layer watch-cursor-core" aria-hidden="true" />
    </>
  )
}
