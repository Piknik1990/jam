import type { ReactNode } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Правая панель стартового экрана (5.6): бэнд из пяти человек вокруг экрана
 * с основным интерфейсом, сразу играет, бесконечный цикл (~4 фразы).
 * Ноты по ролям: барабанщик — бит, ритм-гитара — аккорды, соло-гитара — поток,
 * бас — редкие ноты «под бочку», клавиши — аккорды + поток.
 *
 * Стиль — в духе Adventure Time (свои персонажи), вектор SVG, мелкие детали
 * (кофе, кот). Анимации — SMIL; при prefers-reduced-motion не монтируются,
 * сцена замирает на базовом «игровом» кадре.
 */

// --- Вспомогательные глифы нот ---

function NoteGlyph({ color }: { color: string }) {
  return (
    <>
      <ellipse cx="0" cy="0" rx="5" ry="3.6" fill={color} transform="rotate(-20)" />
      <line x1="4.4" y1="-0.6" x2="4.4" y2="-16" stroke={color} strokeWidth="2.2" />
      <path d="M4.4 -16 q7 4 9 9" stroke={color} strokeWidth="2.2" fill="none" />
    </>
  )
}

function BeatGlyph({ color }: { color: string }) {
  return <circle cx="0" cy="0" r="4.5" fill={color} />
}

function ChordGlyph({ color }: { color: string }) {
  return <path d="M0 -6 L6 0 L0 6 L-6 0 Z" fill={color} />
}

function BassGlyph({ color }: { color: string }) {
  return (
    <>
      <circle cx="0" cy="0" r="6" fill={color} />
      <line x1="5" y1="-3" x2="12" y2="-12" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </>
  )
}

// --- Обёртка для «вылетающих» нот (бесконечный цикл) ---

interface FloatProps {
  x: number
  y: number
  delay: number
  dur?: number
  dx?: number
  dy?: number
  motion: boolean
  children: ReactNode
}

function Float({ x, y, delay, dur = 1.6, dx = 0, dy = -34, motion, children }: FloatProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g>
        {children}
        {motion && (
          <>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.12;0.5;1"
              dur={`${dur}s`}
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values={`0 0; ${dx} ${dy}`}
              dur={`${dur}s`}
              begin={`${delay}s`}
              repeatCount="indefinite"
            />
          </>
        )}
      </g>
    </g>
  )
}

// --- Общая фигура (фронтально), инструмент — через children ---

interface MusicianProps {
  x: number
  y: number
  hair?: string
  children?: ReactNode
}

function Musician({ x, y, hair = 'var(--ill-ink)', children }: MusicianProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1="-11" y1="52" x2="-14" y2="92" stroke="var(--ill-ink)" strokeWidth="9" strokeLinecap="round" />
      <line x1="11" y1="52" x2="14" y2="92" stroke="var(--ill-ink)" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="-16" cy="96" rx="13" ry="5" fill="var(--ill-ink)" />
      <ellipse cx="16" cy="96" rx="13" ry="5" fill="var(--ill-ink)" />
      <rect x="-22" y="6" width="44" height="52" rx="16" fill="var(--ill-ink)" stroke="var(--ill-ink)" strokeWidth="3" />
      <circle cx="0" cy="-18" r="22" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="3.5" />
      <path d="M-22 -18 A22 22 0 0 1 22 -18 Z" fill={hair} />
      <circle cx="-8" cy="-16" r="3" fill="var(--ill-ink)" />
      <circle cx="8" cy="-16" r="3" fill="var(--ill-ink)" />
      <path d="M-6 -4 Q0 0 6 -4" stroke="var(--ill-ink)" strokeWidth="3" fill="none" strokeLinecap="round" />
      {children}
    </g>
  )
}

// --- Гитарист (ритм- и соло-) ---

function GuitaristArms({ motion }: { motion: boolean }) {
  return (
    <>
      <line x1="-20" y1="16" x2="-24" y2="-8" stroke="var(--ill-ink)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="-24" cy="-10" r="8" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />
      <g transform="translate(0 34) rotate(-16)">
        <rect x="-7" y="-58" width="14" height="70" rx="7" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />
        <ellipse cx="0" cy="12" rx="24" ry="17" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="3" />
        <circle cx="0" cy="12" r="6" fill="var(--ill-ink)" />
      </g>
      <g className="band-strum">
        <line x1="20" y1="16" x2="10" y2="34" stroke="var(--ill-ink)" strokeWidth="8" strokeLinecap="round" />
        <circle cx="10" cy="36" r="8" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />
        {motion && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-8 20 16;8 20 16;-8 20 16"
            keyTimes="0;0.5;1"
            dur="0.55s"
            repeatCount="indefinite"
            calcMode="spline"
            keySplines="0.4 0 0.6 1;0.4 0 0.6 1"
          />
        )}
      </g>
    </>
  )
}

// --- Басист ---

function BassArms({ motion }: { motion: boolean }) {
  return (
    <>
      <line x1="-20" y1="16" x2="-24" y2="-18" stroke="var(--ill-ink)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="-24" cy="-20" r="8" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />
      <g transform="translate(0 30) rotate(-20)">
        <rect x="-6" y="-78" width="12" height="90" rx="6" fill="var(--ill-ink)" stroke="var(--ill-accent)" strokeWidth="2.5" />
        <ellipse cx="0" cy="12" rx="22" ry="16" fill="var(--ill-ink)" stroke="var(--ill-accent)" strokeWidth="3" />
        <circle cx="0" cy="12" r="5" fill="var(--ill-accent)" />
      </g>
      <g className="band-pluck">
        <line x1="20" y1="16" x2="12" y2="30" stroke="var(--ill-ink)" strokeWidth="8" strokeLinecap="round" />
        <circle cx="12" cy="32" r="8" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />
        {motion && (
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 4;0 0"
            keyTimes="0;0.5;1"
            dur="0.9s"
            repeatCount="indefinite"
          />
        )}
      </g>
    </>
  )
}

// --- Клавишник ---

function KeysArms() {
  return (
    <>
      <line x1="-22" y1="18" x2="-28" y2="34" stroke="var(--ill-ink)" strokeWidth="8" strokeLinecap="round" />
      <line x1="22" y1="18" x2="28" y2="34" stroke="var(--ill-ink)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="-28" cy="36" r="8" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />
      <circle cx="28" cy="36" r="8" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />
      <g transform="translate(0 44)">
        <rect x="-34" y="0" width="68" height="18" rx="6" fill="var(--ill-ink)" stroke="var(--ill-accent)" strokeWidth="2.5" />
        <line x1="-28" y1="4" x2="28" y2="4" stroke="var(--ill-accent)" strokeWidth="2" />
        {[-24, -12, 0, 12, 24].map((kx) => (
          <rect key={kx} x={kx - 4} y="8" width="8" height="8" rx="2" fill="var(--ill-accent)" />
        ))}
        <rect x="22" y="-14" width="14" height="14" rx="3" fill="var(--ill-rare)" stroke="var(--ill-ink)" strokeWidth="2" />
        <path d="M36 -11 q8 0 8 7" stroke="var(--ill-rare)" strokeWidth="2" fill="none" />
        <path d="M24 -6 q5 4 10 0" stroke="var(--ill-ink)" strokeWidth="1.5" fill="none" />
      </g>
    </>
  )
}

// --- Барабанщик за установкой ---

function Drummer({ x, y, motion }: { x: number; y: number; motion: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx="0" cy="-46" r="20" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="3.5" />
      <path d="M-20 -46 A20 20 0 0 1 20 -46 Z" fill="var(--ill-ink)" />
      <circle cx="-7" cy="-48" r="2.8" fill="var(--ill-ink)" />
      <circle cx="7" cy="-48" r="2.8" fill="var(--ill-ink)" />
      <path d="M-5 -36 Q0 -32 5 -36" stroke="var(--ill-ink)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <rect x="-18" y="-26" width="36" height="40" rx="14" fill="var(--ill-ink)" stroke="var(--ill-ink)" strokeWidth="3" />

      <g className="drum-stick drum-stick--left">
        <line x1="-18" y1="-20" x2="-34" y2="-8" stroke="var(--ill-ink)" strokeWidth="5" strokeLinecap="round" />
        {motion && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-14 -18 -20;14 -18 -20;-14 -18 -20"
            keyTimes="0;0.5;1"
            dur="0.5s"
            repeatCount="indefinite"
          />
        )}
      </g>
      <g className="drum-stick drum-stick--right">
        <line x1="18" y1="-20" x2="34" y2="-8" stroke="var(--ill-ink)" strokeWidth="5" strokeLinecap="round" />
        {motion && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="14 18 -20;-14 18 -20;14 18 -20"
            keyTimes="0;0.5;1"
            dur="0.5s"
            repeatCount="indefinite"
          />
        )}
      </g>

      <circle cx="0" cy="-6" r="30" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="3.5" />
      <circle cx="0" cy="-6" r="20" fill="var(--ill-bg)" stroke="var(--ill-ink)" strokeWidth="2.5" />
      <rect x="-26" y="20" width="18" height="14" rx="4" fill="var(--ill-ink)" stroke="var(--ill-accent)" strokeWidth="2.5" />

      <line x1="-40" y1="14" x2="-40" y2="-30" stroke="var(--ill-ink)" strokeWidth="4" />
      <ellipse cx="-40" cy="-34" rx="16" ry="4" fill="none" stroke="var(--ill-accent)" strokeWidth="3" />
      <ellipse cx="-40" cy="-28" rx="16" ry="4" fill="none" stroke="var(--ill-accent)" strokeWidth="3" />

      <line x1="44" y1="10" x2="44" y2="-42" stroke="var(--ill-ink)" strokeWidth="4" />
      <ellipse cx="44" cy="-46" rx="20" ry="6" fill="var(--ill-rare)" stroke="var(--ill-ink)" strokeWidth="3" />

      {/* Кот у установки */}
      <g className="band-cat">
        <ellipse cx="60" cy="16" rx="12" ry="9" fill="var(--ill-ink)" />
        <circle cx="60" cy="2" r="7" fill="var(--ill-ink)" />
        <path d="M55 -2 l-4 -6 l4 0 M65 -2 l4 -6 l-4 0" fill="var(--ill-ink)" />
        <circle cx="57" cy="1" r="1.4" fill="var(--ill-accent)" />
        <circle cx="63" cy="1" r="1.4" fill="var(--ill-accent)" />
        <path d="M58 20 q3 6 8 0" stroke="var(--ill-ink)" strokeWidth="2" fill="none" />
      </g>
    </g>
  )
}

export default function Band() {
  const reduce = usePrefersReducedMotion()
  const motion = !reduce

  return (
    <svg
      className="illustration"
      viewBox="0 0 400 460"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Барабанщик — задний план, нижний центр */}
      <Drummer x={230} y={424} motion={motion} />

      {/* Клавишник — верх слева, за экраном */}
      <Musician x={64} y={96} hair="var(--ill-accent)">
        <KeysArms />
      </Musician>

      {/* Басист — нижний левый */}
      <Musician x={96} y={356}>
        <BassArms motion={motion} />
      </Musician>

      {/* Ритм-гитарист — слева */}
      <Musician x={56} y={254} hair="var(--ill-rare)">
        <GuitaristArms motion={motion} />
      </Musician>

      {/* Соло-гитарист — справа (отзеркален, лицом к экрану) */}
      <g transform="translate(344 254) scale(-1 1)">
        <Musician x={0} y={0}>
          <GuitaristArms motion={motion} />
        </Musician>
      </g>

      {/* Экран с основным интерфейсом (поверх клавишника) */}
      <g>
        <rect x="120" y="40" width="160" height="108" rx="12" fill="var(--ill-bg)" stroke="var(--ill-ink)" strokeWidth="4" />
        <text x="136" y="66" fontSize="18" fontWeight="800" fill="var(--ill-ink)" fontFamily="system-ui, sans-serif">
          JAM
        </text>
        <circle cx="176" cy="60" r="3" fill="var(--ill-accent)" />
        <rect x="196" y="50" width="48" height="20" rx="10" fill="none" stroke="var(--ill-accent)" strokeWidth="2" />
        <text x="220" y="64" fontSize="12" fontWeight="700" fill="var(--ill-accent)" textAnchor="middle" fontFamily="system-ui, sans-serif">
          Am
        </text>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={136 + i * 34} y="100" width="28" height="28" rx="6" fill="none" stroke="var(--ill-ink)" strokeWidth="2.5" />
        ))}
        <rect x="136" y="100" width="28" height="28" rx="6" fill="var(--ill-accent)" stroke="var(--ill-accent)" strokeWidth="2.5">
          {motion && (
            <animate attributeName="opacity" values="0.5;1;0.5" dur="0.5s" repeatCount="indefinite" />
          )}
        </rect>
      </g>

      {/* Ноты по ролям */}
      {/* Барабанщик — бит */}
      <Float x={210} y={332} delay={0} dur={0.8} dx={0} dy={-20} motion={motion}>
        <BeatGlyph color="var(--ill-rare)" />
      </Float>
      <Float x={252} y={322} delay={0.2} dur={0.8} dx={0} dy={-22} motion={motion}>
        <BeatGlyph color="var(--ill-accent)" />
      </Float>
      <Float x={230} y={300} delay={0.4} dur={0.8} dx={0} dy={-18} motion={motion}>
        <BeatGlyph color="var(--ill-rare)" />
      </Float>

      {/* Ритм-гитара — аккорды */}
      <Float x={74} y={206} delay={0.3} dx={14} dy={-26} motion={motion}>
        <ChordGlyph color="var(--ill-accent)" />
      </Float>
      <Float x={92} y={182} delay={0.7} dx={16} dy={-30} motion={motion}>
        <ChordGlyph color="var(--ill-accent)" />
      </Float>

      {/* Соло-гитара — поток нот */}
      <Float x={326} y={200} delay={0.1} dx={-18} dy={-36} motion={motion}>
        <NoteGlyph color="var(--ill-accent)" />
      </Float>
      <Float x={306} y={176} delay={0.45} dx={-16} dy={-40} motion={motion}>
        <NoteGlyph color="var(--ill-rare)" />
      </Float>
      <Float x={350} y={166} delay={0.8} dx={-20} dy={-34} motion={motion}>
        <NoteGlyph color="var(--ill-accent)" />
      </Float>

      {/* Бас — редкие ноты «под бочку» */}
      <Float x={116} y={346} delay={0.6} dur={2} dx={0} dy={-30} motion={motion}>
        <BassGlyph color="var(--ill-accent)" />
      </Float>
      <Float x={126} y={320} delay={1.7} dur={2} dx={0} dy={-28} motion={motion}>
        <BassGlyph color="var(--ill-accent)" />
      </Float>

      {/* Клавиши — аккорды + поток */}
      <Float x={84} y={66} delay={0.2} dx={16} dy={-16} motion={motion}>
        <ChordGlyph color="var(--ill-accent)" />
      </Float>
      <Float x={104} y={48} delay={0.9} dx={18} dy={-18} motion={motion}>
        <NoteGlyph color="var(--ill-rare)" />
      </Float>
    </svg>
  )
}
