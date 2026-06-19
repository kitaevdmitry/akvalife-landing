import {
  TelegramIcon,
  InstagramIcon,
  VKIcon,
  YouTubeIcon,
  MaxIcon,
  DzenIcon,
  RutubeIcon,
  GlobeIcon,
  ChatIcon,
  DropletIcon,
  ArrowIcon,
} from './icons.jsx'
import DisplayCards from './components/DisplayCards.jsx'

// Links from linktr.ee/AkvaLife + the full channel set provided by the owner.
const LINKS = [
  {
    title: 'Наш сайт',
    subtitle: 'Каталог ионизаторов воды',
    url: 'https://akvalife.club/catalog/ionizatory_vody/akvalife',
    Icon: GlobeIcon,
    accent: 'from-cyan-400/90 to-sky-500/90',
  },
  {
    title: 'Telegram',
    subtitle: 'Новости и польза о воде',
    url: 'https://t.me/akvalifewater',
    Icon: TelegramIcon,
    accent: 'from-sky-400/90 to-blue-500/90',
  },
  {
    title: 'MAX',
    subtitle: 'Мы в мессенджере MAX',
    url: 'https://max.ru/id5040143861_biz',
    Icon: MaxIcon,
    accent: 'from-blue-400/90 to-violet-500/90',
  },
  {
    title: 'Дзен',
    subtitle: 'Статьи и публикации',
    url: 'https://dzen.ru/akvalifewater',
    Icon: DzenIcon,
    accent: 'from-slate-300/90 to-slate-500/90',
  },
  {
    title: 'ВКонтакте',
    subtitle: 'Сообщество и отзывы',
    url: 'https://vk.com/akvalifeclub',
    Icon: VKIcon,
    accent: 'from-blue-400/90 to-indigo-500/90',
  },
  {
    title: 'YouTube',
    subtitle: 'Видео о ионизации воды',
    url: 'https://youtube.com/@akvalife_club',
    Icon: YouTubeIcon,
    accent: 'from-red-400/90 to-rose-500/90',
  },
  {
    title: 'Rutube',
    subtitle: 'Наш канал на Rutube',
    url: 'https://rutube.ru/channel/39482054/',
    Icon: RutubeIcon,
    accent: 'from-fuchsia-400/90 to-cyan-500/90',
  },
  {
    title: 'Instagram',
    subtitle: 'Фото и истории',
    url: 'https://www.instagram.com/akvalife.club',
    Icon: InstagramIcon,
    accent: 'from-fuchsia-400/90 to-pink-500/90',
  },
  {
    title: 'Есть вопрос? Напишите нам',
    subtitle: 'Поддержка в Telegram',
    url: 'https://t.me/akvalife_support',
    Icon: ChatIcon,
    accent: 'from-teal-400/90 to-cyan-500/90',
  },
]

const SOCIALS = [
  { label: 'Telegram', url: 'https://t.me/akvalifewater', Icon: TelegramIcon },
  { label: 'ВКонтакте', url: 'https://vk.com/akvalifeclub', Icon: VKIcon },
  { label: 'YouTube', url: 'https://youtube.com/@akvalife_club', Icon: YouTubeIcon },
  { label: 'Rutube', url: 'https://rutube.ru/channel/39482054/', Icon: RutubeIcon },
  { label: 'Дзен', url: 'https://dzen.ru/akvalifewater', Icon: DzenIcon },
  { label: 'MAX', url: 'https://max.ru/id5040143861_biz', Icon: MaxIcon },
  { label: 'Instagram', url: 'https://www.instagram.com/akvalife.club', Icon: InstagramIcon },
]

function CosmicBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* deep space base */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,#0b2a44_0%,#060818_45%,#03040f_100%)]" />

      {/* aurora blobs */}
      <div className="aurora-1 absolute -top-1/3 left-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.30),transparent_60%)] blur-3xl" />
      <div className="aurora-2 absolute top-1/4 -right-1/4 h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.28),transparent_60%)] blur-3xl" />
      <div className="aurora-1 absolute bottom-[-20%] left-[-10%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.22),transparent_60%)] blur-3xl" />

      {/* starfield */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(1px 1px at 20% 30%, #fff, transparent), radial-gradient(1px 1px at 70% 60%, #cffafe, transparent), radial-gradient(1.5px 1.5px at 40% 80%, #fff, transparent), radial-gradient(1px 1px at 85% 20%, #a5f3fc, transparent), radial-gradient(1px 1px at 55% 15%, #fff, transparent), radial-gradient(1px 1px at 10% 70%, #e0f2fe, transparent)',
          backgroundSize: '550px 550px',
        }}
      />

      {/* floating droplets */}
      <DropletIcon className="bubble absolute left-[12%] top-[18%] h-6 w-6 text-cyan-300/30" />
      <DropletIcon className="bubble absolute right-[15%] top-[30%] h-9 w-9 text-sky-300/20" />
      <DropletIcon className="bubble absolute left-[20%] bottom-[20%] h-5 w-5 text-teal-200/30" />
      <DropletIcon className="bubble absolute right-[22%] bottom-[28%] h-7 w-7 text-cyan-200/20" />
    </div>
  )
}

function LinkButton({ link, index }) {
  const { title, subtitle, url, Icon, accent } = link
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ animationDelay: `${0.15 + index * 0.09}s` }}
      className="rise group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.1] hover:shadow-[0_8px_40px_-8px_rgba(34,211,238,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70"
    >
      {/* glow gradient edge */}
      <span
        className={`absolute inset-0 -z-10 bg-gradient-to-r ${accent} opacity-0 transition-opacity duration-300 group-hover:opacity-20`}
      />
      {/* shimmer sweep on hover */}
      <span className="shimmer-layer absolute inset-0 -z-10 overflow-hidden rounded-2xl" />

      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-7 w-7 text-cyan-100" />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-base font-semibold text-white">
          {title}
        </span>
        <span className="block truncate text-sm text-cyan-100/60">{subtitle}</span>
      </span>

      <ArrowIcon className="h-5 w-5 shrink-0 text-cyan-200/50 transition-all duration-300 group-hover:translate-x-1 group-hover:text-cyan-200" />
    </a>
  )
}

export default function App() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center px-5 py-12 sm:py-16">
      <CosmicBackground />

      <div className="w-full max-w-lg">
        {/* ---------- Profile header ---------- */}
        <header className="flex flex-col items-center text-center">
          {/* avatar with orbital ring + ripple */}
          <div className="rise relative mb-6" style={{ animationDelay: '0s' }}>
            <span className="absolute inset-0 -z-10 animate-[ripple_3s_ease-out_infinite] rounded-full bg-cyan-400/40" />
            <span className="absolute inset-0 -z-10 animate-[ripple_3s_ease-out_infinite_1.5s] rounded-full bg-sky-400/30" />
            <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-indigo-500 p-[3px] shadow-[0_0_50px_-5px_rgba(34,211,238,0.8)]">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-deep-900/90 backdrop-blur">
                <DropletIcon className="h-12 w-12 text-cyan-300 drop-shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
              </div>
            </div>
          </div>

          <h1
            className="rise font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_0_24px_rgba(34,211,238,0.45)]"
            style={{ animationDelay: '0.05s' }}
          >
            Akva
            <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent">
              Life
            </span>
          </h1>

          <p
            className="rise mt-3 max-w-xs text-balance text-sm leading-relaxed text-cyan-100/70"
            style={{ animationDelay: '0.1s' }}
          >
            Ионизаторы воды AkvaLife и товары для здоровья 💧
          </p>
        </header>

        {/* ---------- Water types showcase (21st.dev Display Cards) ---------- */}
        <section className="mt-12">
          <h2
            className="rise text-center font-display text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200/70"
            style={{ animationDelay: '0.15s' }}
          >
            Вода под любую задачу
          </h2>
          <div
            className="rise mt-8 flex min-h-[260px] origin-top scale-[0.72] items-start justify-center sm:scale-90"
            style={{ animationDelay: '0.25s' }}
          >
            <DisplayCards />
          </div>
        </section>

        {/* ---------- Links ---------- */}
        <nav className="mt-6 flex flex-col gap-3.5">
          {LINKS.map((link, i) => (
            <LinkButton key={link.url} link={link} index={i} />
          ))}
        </nav>

        {/* ---------- Social row ---------- */}
        <div
          className="rise mt-10 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: '0.7s' }}
        >
          {SOCIALS.map(({ label, url, Icon }) => (
            <a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-white/10 hover:shadow-[0_0_24px_-4px_rgba(34,211,238,0.7)]"
            >
              <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
            </a>
          ))}
        </div>

        {/* ---------- Footer ---------- */}
        <footer
          className="rise mt-12 text-center text-xs text-cyan-100/40"
          style={{ animationDelay: '0.85s' }}
        >
          © {new Date().getFullYear()} AkvaLife · Живая вода для жизни
        </footer>
      </div>
    </main>
  )
}
