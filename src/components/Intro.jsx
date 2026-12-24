import { useCallback, useEffect, useRef } from 'react'

const DURATION_MS = 2950

const LOG_LINES = [
  'Starting AliPortfolioApplication v1.0 using Java 21',
  'Tomcat initialized with port 8080 (http)',
  "Tomcat started on port 8080 (http) with context path '/'",
  'Started AliPortfolioApplication in 2.1 seconds',
]

const CAPE_KEY_TIMES = '0;0.25;0.5;0.75;1'
const CAPE_KEY_SPLINES =
  '0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1'

const CAPE_FRAMES = [
  'M 88 78 C 92 84 95 96 96 110 C 97 130 99 148 97 166 C 80 174 62 173 45 166 C 28 159 12 167 -6 164 C -24 161 -42 149 -58 148 C -61 127 -57 105 -54 84 C -36 80 -8 78 20 81 C 30 82 38 79 44 78 Z',
  'M 88 78 C 92 84 95 96 96 110 C 97 130 99 148 97 166 C 80 176 62 178 45 175 C 28 171 12 183 -6 183 C -24 182 -42 172 -58 172 C -59 150 -55 128 -48 108 C -36 103 -8 98 20 88 C 30 82 38 79 44 78 Z',
  'M 88 78 C 92 84 95 96 96 110 C 97 130 99 148 97 166 C 80 174 62 175 45 172 C 28 169 12 183 -6 186 C -24 189 -42 183 -58 188 C -57 165 -53 143 -46 124 C -36 116 -8 102 20 87 C 30 82 38 79 44 78 Z',
  'M 88 78 C 92 84 95 96 96 110 C 97 130 99 148 97 166 C 80 172 62 170 45 163 C 28 157 12 167 -6 167 C -24 168 -42 160 -58 164 C -59 142 -55 120 -52 100 C -36 93 -8 82 20 80 C 30 82 38 79 44 78 Z',
]

const FOLD_1_FRAMES = [
  'M 43 84 C 18 83 -12 84 -40 92',
  'M 43 84 C 18 87 -12 92 -39 114',
  'M 43 84 C 18 88 -12 96 -37 122',
  'M 43 84 C 18 82 -12 86 -40 101',
]

const FOLD_2_FRAMES = [
  'M 45 87 C 22 92 -6 111 -34 140',
  'M 45 87 C 22 106 -6 131 -34 163',
  'M 45 87 C 22 104 -6 133 -34 172',
  'M 45 87 C 22 90 -6 114 -34 149',
]

const FOLD_3_FRAMES = [
  'M 47 90 C 34 106 22 132 16 160',
  'M 47 90 C 34 116 22 146 16 176',
  'M 47 90 C 34 114 22 144 16 176',
  'M 47 90 C 34 104 22 130 16 160',
]

const morphValues = (frames) => [...frames, frames[0]].join(';')

const CAPE_VALUES = morphValues(CAPE_FRAMES)
const FOLD_1_VALUES = morphValues(FOLD_1_FRAMES)
const FOLD_2_VALUES = morphValues(FOLD_2_FRAMES)
const FOLD_3_VALUES = morphValues(FOLD_3_FRAMES)

function CapeMorph({ values }) {
  return (
    <animate
      attributeName="d"
      dur="1s"
      repeatCount="indefinite"
      calcMode="spline"
      keyTimes={CAPE_KEY_TIMES}
      keySplines={CAPE_KEY_SPLINES}
      values={values}
    />
  )
}

function Bat({ index }) {
  return (
    <svg
      className={`intro-bat intro-bat--${index}`}
      viewBox="0 0 48 24"
      fill="none"
      focusable="false"
    >
      <g className="bat-wing bat-wing--left">
        <path
          className="bat-shape"
          d="M22 11 C18 7 13 5 6 6 C8.5 8 9.5 9.5 10 11.5 C8 11 6 11 4.5 11.5 C8 12.5 10.5 14 12.5 16 C13.5 14.5 15.5 13 18.5 12.5 C19.5 12.5 21 12 22 11 Z"
        />
      </g>
      <g className="bat-wing bat-wing--right">
        <path
          className="bat-shape"
          d="M26 11 C30 7 35 5 42 6 C39.5 8 38.5 9.5 38 11.5 C40 11 42 11 43.5 11.5 C40 12.5 37.5 14 35.5 16 C34.5 14.5 32.5 13 29.5 12.1 C28.5 12.2 27 12 26 11 Z"
        />
      </g>
      <path
        className="bat-shape"
        d="M24 8.5 C25.8 8.5 26.8 9.8 26.8 11.4 C26.8 13.6 25.5 16.2 24 17.8 C22.5 16.2 21.2 13.6 21.2 11.4 C21.2 9.8 22.2 8.5 24 8.5 Z"
      />
      <path className="bat-shape" d="M22.4 9 L21.5 5.8 L23.3 8 Z" />
      <path className="bat-shape" d="M25.6 9 L26.5 5.8 L24.7 8 Z" />
    </svg>
  )
}

export default function Intro({ onDone }) {
  const doneRef = useRef(false)
  const skipRef = useRef(null)
  // Intro is unmounted under reduced motion; guard SMIL here too in case the
  // preference flips between the initial check and mount.
  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    onDone()
  }, [onDone])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (event) => {
      if (event.matches) finish()
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        finish()
      }
    }

    const timer = window.setTimeout(finish, DURATION_MS)
    skipRef.current?.focus()
    motionQuery.addEventListener('change', onMotionChange)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(timer)
      motionQuery.removeEventListener('change', onMotionChange)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [finish])

  return (
    <div
      className="intro-root fixed inset-0 z-[100] overflow-hidden bg-ink"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio intro"
    >
      <button
        ref={skipRef}
        type="button"
        onClick={finish}
        className="intro-skip notch-sm"
        aria-label="Skip intro"
      >
        Skip intro
        <kbd aria-hidden="true">Esc</kbd>
      </button>

      <div className="intro-bats" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <Bat key={i} index={i + 1} />
        ))}
      </div>

      <div className="intro-stage">
        <div className="intro-watchman" aria-hidden="true">
          <svg viewBox="0 0 160 220" fill="none" focusable="false">
            <defs>
              <linearGradient id="introRimGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" className="intro-watch-rim-stop-1" />
                <stop offset="45%" className="intro-watch-rim-stop-2" />
                <stop offset="100%" className="intro-watch-rim-stop-3" />
              </linearGradient>
              <radialGradient id="introHaloGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" className="intro-svg-halo-stop-1" />
                <stop offset="45%" className="intro-svg-halo-stop-2" />
                <stop offset="100%" className="intro-svg-halo-stop-3" />
              </radialGradient>
              <linearGradient id="introBeamGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" className="intro-svg-beam-stop-1" />
                <stop offset="38%" className="intro-svg-beam-stop-2" />
                <stop offset="100%" className="intro-svg-beam-stop-3" />
              </linearGradient>
            </defs>

            <ellipse cx="62" cy="207" rx="46" ry="4.5" fill="var(--t-amber)" opacity="0.09" />

            <g className="intro-lantern-swing">
              <g className="intro-svg-light">
                <path
                  className="intro-svg-beam"
                  d="M127 96 L-700 520 L954 520 Z"
                  fill="url(#introBeamGradient)"
                />
                <circle
                  className="intro-svg-halo"
                  cx="127"
                  cy="99"
                  r="58"
                  fill="url(#introHaloGradient)"
                />
              </g>

              {/* Lantern */}
              <g>
                <path
                  d="M121 89 C121 68 133 68 133 89"
                  stroke="var(--t-watchman-rim)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M117 88 H137 L133 94 H121 Z"
                  fill="var(--t-watchman-fill)"
                  stroke="url(#introRimGradient)"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
                <path
                  className="intro-lantern-glass"
                  d="M121 94 H133 L135 113 H119 Z"
                  fill="var(--t-amber)"
                />
                <path
                  className="intro-lantern-flame"
                  d="M127 99 C130 103.5 129 108 127 110 C125 108 124 103.5 127 99 Z"
                  fill="var(--t-amber-soft)"
                />
                <path
                  d="M121 94 H133 L135 113 H119 Z"
                  stroke="var(--t-watchman-rim)"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                  opacity="0.85"
                />
                <path
                  d="M126 94 V113 M132 94 L133 113 M121 103 H134"
                  stroke="var(--t-watchman-fill)"
                  strokeWidth="1.1"
                />
                <path
                  d="M119 113 H135 L132 119 H122 Z"
                  fill="var(--t-watchman-fill)"
                  stroke="url(#introRimGradient)"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* Opaque amber-brown cape: narrow at the shoulders, flag-like out to
                the left with a soft 3-wave hem, drawn above the beam */}
            <g className="intro-cape-sway">
              <path
                className="intro-cape-shape"
                d={CAPE_FRAMES[0]}
                fill="var(--t-watchman-cape)"
                stroke="url(#introRimGradient)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              >
                {!reduceMotion && <CapeMorph values={CAPE_VALUES} />}
              </path>
              <path
                className="intro-cape-fold intro-cape-fold--1"
                d={FOLD_1_FRAMES[0]}
                stroke="var(--t-watchman-cape-fold)"
                strokeWidth="1.2"
                strokeLinecap="round"
              >
                {!reduceMotion && <CapeMorph values={FOLD_1_VALUES} />}
              </path>
              <path
                className="intro-cape-fold intro-cape-fold--2"
                d={FOLD_2_FRAMES[0]}
                stroke="var(--t-watchman-cape-fold)"
                strokeWidth="1.2"
                strokeLinecap="round"
              >
                {!reduceMotion && <CapeMorph values={FOLD_2_VALUES} />}
              </path>
              <path
                className="intro-cape-fold intro-cape-fold--3"
                d={FOLD_3_FRAMES[0]}
                stroke="var(--t-watchman-cape-fold)"
                strokeWidth="1.2"
                strokeLinecap="round"
              >
                {!reduceMotion && <CapeMorph values={FOLD_3_VALUES} />}
              </path>
              <path
                d="M 90 162 C 84 170 76 172 68 172"
                stroke="var(--t-watchman-rim)"
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.45"
              />
            </g>

            {/* Two legs */}
            <path
              d="M50 134 H62 V191 H50 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.1"
            />
            <path
              d="M70 134 H82 V191 H70 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.1"
            />

            {/* Two boots */}
            <path
              d="M48 190 H63 V201 Q63 206 58 206 H48 Q44 206 44 201 V194 Q44 190 48 190 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M69 190 H84 V201 Q84 206 79 206 H69 Q65 206 65 201 V194 Q65 190 69 190 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M46 197 H61 M67 197 H82"
              stroke="var(--t-watchman-rim)"
              strokeWidth="0.6"
              opacity="0.3"
              strokeLinecap="round"
            />

            {/* Tunic torso with belt and buckle */}
            <path
              d="M48 79 C45 86 44 97 45 110 V135 Q45 141 51 141 H81 Q87 141 87 135 V110 C88 97 87 86 84 79 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M45 125 H87 V133 H45 Z"
              fill="var(--t-watchman-belt)"
              stroke="url(#introRimGradient)"
              strokeWidth="0.9"
              opacity="0.95"
            />
            <rect
              x="61.5"
              y="123.5"
              width="8"
              height="11"
              rx="1.2"
              fill="var(--t-watchman-belt)"
              stroke="var(--t-watchman-rim)"
              strokeWidth="1.15"
            />
            <path
              d="M65.5 126 V132"
              stroke="var(--t-watchman-rim)"
              strokeWidth="0.8"
              opacity="0.65"
            />
            <path
              d="M49 84 L65 96 L81 84"
              stroke="var(--t-watchman-rim)"
              strokeWidth="0.75"
              opacity="0.3"
              strokeLinejoin="round"
            />

            {/* Hanging arm at his side */}
            <path
              d="M50 81 C42 90 38 108 38 126 C38 134 42 137 46 132 C49 115 53 99 58 89 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <circle
              cx="42"
              cy="135"
              r="3.1"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.05"
            />

            {/* Raised arm and hand gripping the lantern handle */}
            <path
              d="M79 80 C94 78 108 69 120 62 L128 73 C115 82 100 93 84 101 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M115.5 66 L123 76"
              stroke="var(--t-watchman-rim)"
              strokeWidth="0.8"
              opacity="0.4"
              strokeLinecap="round"
            />
            <path
              d="M121 68 C123 64 129 64 132 67 C135 70 134 76 130 79 C126 82 121 80 120 75 C119 72 119.5 70 121 68 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <path
              d="M124 68.5 C126 70.5 127 73.5 126 77"
              stroke="var(--t-watchman-rim)"
              strokeWidth="0.75"
              opacity="0.5"
              strokeLinecap="round"
            />

            {/* Neck, collar, head and flat cap */}
            <path d="M57 60 H73 V77 H57 Z" fill="var(--t-watchman-fill)" />
            <path
              d="M50 80 C50 72 54 67 59 65 L65 72 L71 65 C76 67 80 72 80 80 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            <path
              d="M53 48 C53 39 58 35 65 35 C72 35 77 39 77 48 C77 58 72 66 65 66 C58 66 53 58 53 48 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.15"
            />
            <path
              d="M51 43 C51 34 57 30 65 30 C73 30 79 35 79 42 L91 45 C93 46 93 49 89 49 L52 49 C49 49 49 45 51 43 Z"
              fill="var(--t-watchman-fill)"
              stroke="url(#introRimGradient)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M53 42 C60 38 70 38 78 41"
              stroke="var(--t-watchman-rim)"
              strokeWidth="0.7"
              opacity="0.3"
              strokeLinecap="round"
            />

            {/* Small round clasps fastening the cape at both shoulders */}
            <circle
              cx="43"
              cy="86"
              r="2.4"
              fill="var(--t-watchman-cape)"
              stroke="var(--t-watchman-rim)"
              strokeWidth="1.1"
            />
            <circle cx="43" cy="86" r="0.9" fill="var(--t-watchman-rim)" />
            <circle
              cx="89"
              cy="87"
              r="2.4"
              fill="var(--t-watchman-cape)"
              stroke="var(--t-watchman-rim)"
              strokeWidth="1.1"
            />
            <circle cx="89" cy="87" r="0.9" fill="var(--t-watchman-rim)" />
          </svg>
        </div>

        <div className="intro-terminal notch">
          <div className="intro-term-bar" aria-hidden="true">
            <span className="intro-term-dot" />
            <span className="intro-term-dot" />
            <span className="intro-term-dot" />
            <span className="ml-1.5">ali-portfolio · boot</span>
          </div>
          <div className="intro-log" role="log" aria-live="polite">
            {LOG_LINES.map((line, index) => (
              <p
                key={line}
                className="intro-log-line"
                style={{ animationDelay: `${0.68 + index * 0.16}s` }}
              >
                <span className="intro-log-level">INFO</span>{' '}
                <span className={index === LOG_LINES.length - 1 ? 'intro-log-ok' : undefined}>
                  {line}
                </span>
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="intro-progress" aria-hidden="true">
        <span />
      </div>
    </div>
  )
}
