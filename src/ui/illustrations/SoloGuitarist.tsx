import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Левая панель стартового экрана (5.6): соло-гитарист перед экраном
 * с основным интерфейсом. Ракурс — сбоку и чуть сзади (профиль лица + экран).
 *
 * Последовательность (номинальные секунды, не привязаны к темпу):
 *   0–2.1s    настройка: панель настроек видна, курсор кликает
 *   2.1–3.6s  подготовка: точки отсчёта горят
 *   3.9–4.8s  старт: активный такт загорается, кнопка вспыхивает
 *   ≥6s       игра: зацикленные ~2 фразы (бой, покачивание, ноты)
 *
 * Анимации — SMIL; при prefers-reduced-motion не монтируются, и сцена
 * замирает на базовом «игровом» кадре (рука на струнах, активный такт).
 */

interface PlayingNoteProps {
  x: number
  y: number
  dx: number
  dy: number
  delay: number
  color: string
  motion: boolean
}

function NoteGlyph({ color }: { color: string }) {
  return (
    <>
      <ellipse cx="0" cy="0" rx="5" ry="3.6" fill={color} transform="rotate(-20)" />
      <line x1="4.4" y1="-0.6" x2="4.4" y2="-16" stroke={color} strokeWidth="2.2" />
      <path d="M4.4 -16 q7 4 9 9" stroke={color} strokeWidth="2.2" fill="none" />
    </>
  )
}

function PlayingNote({ x, y, dx, dy, delay, color, motion }: PlayingNoteProps) {
  const begin = 6 + delay
  return (
    <g transform={`translate(${x} ${y})`}>
      <g>
        <NoteGlyph color={color} />
        {motion && (
          <>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.15;0.55;1"
              dur="1.4s"
              begin={`${begin}s`}
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values={`0 0; ${dx} ${dy}`}
              dur="1.4s"
              begin={`${begin}s`}
              repeatCount="indefinite"
            />
          </>
        )}
      </g>
    </g>
  )
}

export default function SoloGuitarist() {
  const reduce = usePrefersReducedMotion()
  const motion = !reduce

  return (
    <svg
      className="illustration"
      viewBox="0 0 360 440"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* --- Экран с основным интерфейсом --- */}
      <g>
        <line x1="130" y1="210" x2="130" y2="224" stroke="var(--ill-ink)" strokeWidth="4" />
        <line x1="110" y1="224" x2="150" y2="224" stroke="var(--ill-ink)" strokeWidth="4" strokeLinecap="round" />
        <rect x="16" y="20" width="230" height="190" rx="14" fill="var(--ill-bg)" stroke="var(--ill-ink)" strokeWidth="4" />

        {/* Заголовок интерфейса */}
        <text x="40" y="52" fontSize="22" fontWeight="800" fill="var(--ill-ink)" fontFamily="system-ui, sans-serif">
          JAM
        </text>
        <circle cx="92" cy="46" r="3.5" fill="var(--ill-accent)" />

        {/* Плашка тоники */}
        <rect x="150" y="36" width="58" height="24" rx="12" fill="none" stroke="var(--ill-accent)" strokeWidth="2.5" />
        <text x="179" y="53" fontSize="14" fontWeight="700" fill="var(--ill-accent)" textAnchor="middle" fontFamily="system-ui, sans-serif">
          Am
        </text>

        {/* Панель настроек (интро: настройка) */}
        <g className="solo-settings" opacity="0">
          <rect x="36" y="70" width="188" height="86" rx="10" fill="var(--ill-bg)" stroke="var(--ill-ink)" strokeWidth="2.5" />
          <line x1="52" y1="96" x2="196" y2="96" stroke="var(--ill-ink)" strokeWidth="2" />
          <circle cx="120" cy="96" r="7" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2" />
          <line x1="52" y1="122" x2="196" y2="122" stroke="var(--ill-ink)" strokeWidth="2" />
          <circle cx="158" cy="122" r="7" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2" />
          <circle cx="52" cy="140" r="5" fill="var(--ill-rare)" />
          {motion && (
            <animate
              attributeName="opacity"
              values="0;1;1;0;0"
              keyTimes="0;0.05;0.35;0.5;1"
              dur="6s"
              fill="freeze"
            />
          )}
        </g>

        {/* Точки подготовки (интро: подготовка) */}
        <g className="solo-countin" opacity="0">
          {[78, 96, 114, 132].map((cx) => (
            <circle key={cx} cx={cx} cy="102" r="6" fill="var(--ill-accent)" />
          ))}
          <circle cx="150" cy="102" r="7" fill="var(--ill-rare)">
            {motion && (
              <animate attributeName="opacity" values="1;0;1" dur="0.5s" begin="2.4s" repeatCount="indefinite" />
            )}
          </circle>
          {motion && (
            <animate
              attributeName="opacity"
              values="0;0;1;1;0;0"
              keyTimes="0;0.35;0.4;0.6;0.7;1"
              dur="6s"
              fill="freeze"
            />
          )}
        </g>

        {/* Такты (текущая фраза) */}
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={40 + i * 32}
              y="164"
              width="26"
              height="26"
              rx="6"
              fill="none"
              stroke="var(--ill-ink)"
              strokeWidth="2.5"
            />
          ))}
          <rect
            className="solo-active-bar"
            x="40"
            y="164"
            width="26"
            height="26"
            rx="6"
            fill="var(--ill-accent)"
            stroke="var(--ill-accent)"
            strokeWidth="2.5"
          >
            {motion && (
              <animate
                attributeName="opacity"
                values="0;0;1;1"
                keyTimes="0;0.65;0.75;1"
                dur="6s"
                fill="freeze"
              />
            )}
          </rect>

          {/* Кнопка «Старт» */}
          <rect x="172" y="164" width="48" height="26" rx="13" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />
          <path d="M192 171 l8 6 -8 6 z" fill="var(--ill-ink)" />

          {/* Вспышка старта */}
          <rect
            className="solo-start-flash"
            x="168"
            y="160"
            width="56"
            height="34"
            rx="17"
            fill="none"
            stroke="var(--ill-rare)"
            strokeWidth="3"
            opacity="0"
          >
            {motion && (
              <animate
                attributeName="opacity"
                values="0;0;1;0;0"
                keyTimes="0;0.68;0.72;0.8;1"
                dur="6s"
                fill="freeze"
              />
            )}
          </rect>
        </g>

        {/* Курсор (интро: клики по настройкам и старту) */}
        <g className="solo-cursor" opacity="0">
          <polygon points="0,0 14,5 7,14 4,7" fill="var(--ill-ink)" />
          {motion && (
            <>
              <animate
                attributeName="opacity"
                values="0;1;1;0;0"
                keyTimes="0;0.04;0.55;0.72;1"
                dur="6s"
                fill="freeze"
              />
              <animateTransform
                attributeName="transform"
                type="translate"
                values="72 104;72 104;200 176;200 176"
                keyTimes="0;0.3;0.68;1"
                dur="6s"
                fill="freeze"
              />
            </>
          )}
        </g>
      </g>

      {/* --- Соло-гитарист --- */}
      <g className="solo-body">
        {/* Ноги (статичны) */}
        <line x1="282" y1="262" x2="274" y2="418" stroke="var(--ill-ink)" strokeWidth="9" strokeLinecap="round" />
        <line x1="300" y1="262" x2="308" y2="418" stroke="var(--ill-ink)" strokeWidth="9" strokeLinecap="round" />
        <ellipse cx="272" cy="422" rx="14" ry="6" fill="var(--ill-ink)" />
        <ellipse cx="310" cy="422" rx="14" ry="6" fill="var(--ill-ink)" />

        {/* Верх тела (покачивается в игре) */}
        <g className="solo-upper">
          {motion && (
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="-1.5 290 264;1.5 290 264;-1.5 290 264"
              keyTimes="0;0.5;1"
              dur="1.6s"
              begin="6s"
              repeatCount="indefinite"
            />
          )}

          {/* Торс */}
          <rect x="266" y="198" width="48" height="66" rx="18" fill="var(--ill-ink)" stroke="var(--ill-ink)" strokeWidth="3.5" />
          <line x1="276" y1="204" x2="304" y2="204" stroke="var(--ill-accent)" strokeWidth="3" strokeLinecap="round" />

          {/* Голова в профиль (лицом к экрану, влево) */}
          <circle cx="290" cy="170" r="30" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="3.5" />
          <path d="M260 170 A30 30 0 0 1 320 170 Z" fill="var(--ill-ink)" />
          <polygon points="262,180 246,188 266,194" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="272" cy="172" r="3.5" fill="var(--ill-ink)" />
          <path d="M266 198 q7 6 14 2" stroke="var(--ill-ink)" strokeWidth="3" fill="none" strokeLinecap="round" />

          {/* Гитара (гриф к экрану) */}
          <g transform="translate(284 300) rotate(-32)">
            <rect x="-8" y="-96" width="16" height="110" rx="8" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="3" />
            <ellipse cx="0" cy="0" rx="30" ry="22" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="3.5" />
            <circle cx="0" cy="0" r="7" fill="var(--ill-ink)" />
            <rect x="-6" y="10" width="12" height="4" rx="2" fill="var(--ill-ink)" />
          </g>

          {/* Левая (грифирующая) рука — статична */}
          <line x1="272" y1="214" x2="264" y2="258" stroke="var(--ill-ink)" strokeWidth="8" strokeLinecap="round" />
          <circle cx="264" cy="260" r="8.5" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />

          {/* Правая (бьющая по струнам) рука — бой в игре */}
          <g className="solo-strum">
            <line x1="308" y1="214" x2="284" y2="294" stroke="var(--ill-ink)" strokeWidth="8" strokeLinecap="round" />
            <circle cx="283" cy="296" r="9" fill="var(--ill-accent)" stroke="var(--ill-ink)" strokeWidth="2.5" />
            {motion && (
              <animateTransform
                attributeName="transform"
                type="rotate"
                values="-10 308 214;10 308 214;-10 308 214"
                keyTimes="0;0.5;1"
                dur="0.6s"
                begin="6s"
                repeatCount="indefinite"
                calcMode="spline"
                keySplines="0.4 0 0.6 1;0.4 0 0.6 1"
              />
            )}
          </g>
        </g>

        {/* Ноты, вылетающие из гитары в игре (обёртка прячет их до старта, в замершем кадре — видны) */}
        <g>
          {motion && (
            <animate
              attributeName="opacity"
              values="0;0;1;1"
              keyTimes="0;0.9;0.95;1"
              dur="6s"
              fill="freeze"
            />
          )}
          <PlayingNote x={272} y={286} dx={-12} dy={-40} delay={0.1} color="var(--ill-accent)" motion={motion} />
          <PlayingNote x={300} y={268} dx={14} dy={-44} delay={0.45} color="var(--ill-rare)" motion={motion} />
          <PlayingNote x={258} y={306} dx={-16} dy={-28} delay={0.8} color="var(--ill-accent)" motion={motion} />
          <PlayingNote x={292} y={318} dx={10} dy={-46} delay={1.1} color="var(--ill-accent)" motion={motion} />
        </g>
      </g>
    </svg>
  )
}
