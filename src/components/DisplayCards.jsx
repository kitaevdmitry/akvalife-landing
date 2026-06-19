// Ported from 21st.dev — Codehagen / "Display Cards" (default).
// Adapted to plain React + Tailwind v4 (no shadcn `cn`, no lucide) and
// re-themed to the AkvaLife cosmic-aqua palette.
import { DropletIcon } from '../icons.jsx'

// tiny className joiner (replaces shadcn's `cn`)
const cx = (...parts) => parts.filter(Boolean).join(' ')

function DisplayCard({
  className,
  icon = <DropletIcon className="h-4 w-4 text-cyan-200" />,
  title = 'Живая вода',
  description = 'Антиоксидант для здоровья',
  date = 'pH 9–10',
  titleClassName = 'text-cyan-300',
}) {
  return (
    <div
      className={cx(
        "relative flex h-36 w-[20rem] -skew-y-[8deg] select-none flex-col justify-between rounded-xl border-2 border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-md transition-all duration-700 after:absolute after:-right-1 after:top-[-5%] after:h-[110%] after:w-[18rem] after:bg-gradient-to-l after:from-deep-900 after:to-transparent after:content-[''] hover:border-cyan-300/30 hover:bg-white/[0.1] [&>*]:flex [&>*]:items-center [&>*]:gap-2",
        className,
      )}
    >
      <div>
        <span className="relative inline-block rounded-full bg-cyan-500/30 p-1 ring-1 ring-cyan-300/30">
          {icon}
        </span>
        <p className={cx('text-lg font-semibold', titleClassName)}>{title}</p>
      </div>
      <p className="whitespace-nowrap text-lg text-white/90">{description}</p>
      <p className="text-cyan-100/50">{date}</p>
    </div>
  )
}

export default function DisplayCards({ cards }) {
  const defaultCards = [
    {
      title: 'Живая вода',
      description: 'Щелочная · антиоксидант',
      date: 'pH 9–10',
      className:
        "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-full before:h-full before:rounded-xl before:outline-1 before:outline-white/10 before:content-[''] before:bg-deep-900/60 before:left-0 before:top-0 grayscale-[100%] hover:grayscale-0 hover:before:opacity-0 before:transition-opacity before:duration-700",
    },
    {
      title: 'Питьевая вода',
      description: 'Мягкая · каждый день',
      date: 'pH 7–8',
      className:
        "[grid-area:stack] translate-x-12 translate-y-10 hover:-translate-y-1 before:absolute before:w-full before:h-full before:rounded-xl before:outline-1 before:outline-white/10 before:content-[''] before:bg-deep-900/60 before:left-0 before:top-0 grayscale-[100%] hover:grayscale-0 hover:before:opacity-0 before:transition-opacity before:duration-700",
    },
    {
      title: 'Мёртвая вода',
      description: 'Кислотная · антисептик',
      date: 'pH 4–5',
      className: '[grid-area:stack] translate-x-24 translate-y-20 hover:translate-y-10',
    },
  ]

  const displayCards = cards || defaultCards

  return (
    <div className="grid place-items-center [grid-template-areas:'stack']">
      {displayCards.map((cardProps, index) => (
        <DisplayCard key={index} {...cardProps} />
      ))}
    </div>
  )
}
