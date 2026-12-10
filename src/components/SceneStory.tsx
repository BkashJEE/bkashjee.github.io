import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { identity, plugins } from '../content/projects'
import github from '../content/github.json'
import { useMotionPref } from '../motion/useMotionPref'

const BOT_FORGE = 'https://github.com/BkashJEE/hermes-bot-forge'
const X_IMPRESSIONS = '5.3M'

type Action = { label: string; href: string; primary?: boolean; external?: boolean }
type Scene = {
  id: string
  plate: string
  /** object-position for the plate on phones, where the 16:9 frame is cropped. */
  focus: string
  kicker: string
  title: ReactNode
  body: ReactNode
  actions: Action[]
}

const stars = plugins.find((p) => p.repo === BOT_FORGE)?.stars

const scenes: Scene[] = [
  {
    id: 'cover',
    plate: 's1-dawn',
    focus: '70% 50%',
    kicker: 'Builder of agent tools',
    title: <span className="sr-only">Bikash Joshi</span>,
    body: 'Desktop tools and AI agent plugins, built in public.',
    actions: [
      { label: 'Subscribe on X ↗', href: identity.xSubscribe, primary: true, external: true },
      { label: 'Selected work', href: '/work/' },
    ],
  },
  {
    id: 'screenpolish',
    plate: 's2-morning',
    focus: '78% 50%',
    kicker: 'ScreenPolish',
    title: <>Recordings that <em className="not-italic text-accent">polish themselves.</em></>,
    body: 'Record as usual and get a finished video: automatic zoom on clicks, a smooth cursor, a clean frame. Open source, and it all stays on your machine.',
    actions: [{ label: 'See the case study', href: '/work/#screenpolish' }],
  },
  {
    id: 'plugins',
    plate: 's3-afternoon',
    focus: '75% 50%',
    kicker: 'Hermes plugins',
    title: <>{plugins.length} plugins. <em className="not-italic text-accent">All on GitHub.</em></>,
    body: (
      <>
        {typeof stars === 'number' && <>Bot Forge has <span className="tabular-nums text-fg">{stars}</span> stars and </>}
        sits in the{' '}
        <a className="underline decoration-line underline-offset-4 hover:text-fg" href="https://github.com/NousResearch/hermes-agent/pull/114057">Hermes plugin catalog</a>.
        {' '}{github.repos.length} public repos in all.
      </>
    ),
    actions: [{ label: 'Browse plugins', href: '/work/#plugins' }],
  },
  {
    id: 'reach',
    plate: 's4-sunset',
    focus: '65% 50%',
    kicker: 'On X, last 12 months',
    title: <><span className="tabular-nums text-accent">{X_IMPRESSIONS}</span> impressions in a year.</>,
    body: 'Real runs, plugin demos and build notes for people running Hermes Agent. X Analytics, read 23 Nov 2026.',
    actions: [{ label: 'Follow @BkashJosi ↗', href: identity.x, external: true }],
  },
  {
    id: 'subscribe',
    plate: 's5-dusk',
    focus: '55% 50%',
    kicker: 'Subscribe on X',
    title: <>Get the builds <em className="not-italic text-accent">before they ship.</em></>,
    body: (
      <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {['Posts before everyone else', 'Hermes kits and skills', 'Behind every build', 'Ask me directly'].map((perk) => (
          <li key={perk} className="flex items-baseline gap-3 border-t border-line/70 pt-2">
            <span className="size-1.5 shrink-0 translate-y-[-2px] bg-accent" aria-hidden="true" />
            {perk}
          </li>
        ))}
      </ul>
    ),
    actions: [{ label: 'Subscribe on X ↗', href: identity.xSubscribe, primary: true, external: true }],
  },
  {
    id: 'contact',
    plate: 's6-night',
    focus: '85% 50%',
    kicker: 'Contact',
    title: <>Say <em className="not-italic text-accent">hello.</em></>,
    body: <a className="font-mono text-fg underline decoration-line underline-offset-4 hover:decoration-accent" href={`mailto:${identity.email}`}>{identity.email}</a>,
    actions: [
      { label: 'Email me', href: `mailto:${identity.email}`, primary: true },
      { label: 'GitHub ↗', href: identity.github, external: true },
      { label: 'X ↗', href: identity.x, external: true },
    ],
  },
]

const N = scenes.length
/** Half-width of each crossfade, in progress units. */
const F = 0.035

function useLive() {
  const reduced = useMotionPref()
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const set = () => setWide(mq.matches)
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])
  return wide && !reduced
}

function Actions({ actions }: { actions: Action[] }) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      {actions.map((a) => (
        <a
          key={a.label}
          href={a.href}
          {...(a.external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className={`btn-cine inline-flex min-h-11 items-center px-5 transition-colors ${
            a.primary ? 'bg-accent text-ink hover:bg-fg' : 'border border-fg/25 text-fg hover:border-fg'
          }`}
        >
          {a.label}
        </a>
      ))}
    </div>
  )
}

function Copy({ scene, index }: { scene: Scene; index: number }) {
  const Heading = index === 0 ? 'h1' : 'h2'
  return (
    <div className="max-w-xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">{scene.kicker}</p>
      {index === 0 ? (
        <Heading>{scene.title}</Heading>
      ) : (
        <Heading className="font-display mt-5 text-[clamp(2.4rem,min(5vw,8.5dvh),5.25rem)] leading-[0.98] text-fg">
          {scene.title}
        </Heading>
      )}
      <div className={`${index === 0 ? 'mt-4' : 'mt-6'} max-w-md text-[17px] leading-relaxed text-fg-dim`}>{scene.body}</div>
      <Actions actions={scene.actions} />
    </div>
  )
}

/**
 * One scene on the shared stage. Its window runs from just before its
 * segment starts to just after it ends; across that window the plate keeps
 * pushing forward (the camera walks into the room), and the next scene fades
 * in over it. Copy rests in the middle of the window.
 */
function LiveScene({ scene, index, p, live }: { scene: Scene; index: number; p: MotionValue<number>; live: boolean }) {
  const a = index / N
  const b = (index + 1) / N
  const first = index === 0
  const last = index === N - 1
  const opacity = useTransform(p, first ? [0, b - F, b + F] : last ? [a - F, a + F, 1] : [a - F, a + F, b - F, b + F], first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0])
  const visibility = useTransform(opacity, (o) => (o > 0.01 ? 'visible' : 'hidden'))
  const scale = useTransform(p, [Math.max(0, a - F), Math.min(1, b + F)], [1.0, 1.14])
  const copyOpacity = useTransform(
    p,
    // Text holds from a+F to b-F (about 60% of the segment) and is fully out
    // before the plates cross, so two scenes' words never share the frame.
    first ? [0, b - F, b - 0.2 * F] : last ? [a + 0.2 * F, a + F, 1] : [a + 0.2 * F, a + F, b - F, b - 0.2 * F],
    first ? [1, 1, 0] : last ? [0, 1, 1] : [0, 1, 1, 0],
  )
  const copyY = useTransform(p, [a, b], first ? ['0px', '-60px'] : ['40px', '-40px'])

  return (
    <motion.section
      aria-labelledby={`${scene.id}-k`}
      id={scene.id === 'cover' ? 'top' : scene.id}
      className={`scene relative isolate flex min-h-svh items-end overflow-clip lg:motion-safe:absolute lg:motion-safe:inset-0 lg:motion-safe:items-center ${
        first ? '' : 'lg:motion-safe:invisible lg:motion-safe:opacity-0'
      }`}
      style={live ? { opacity, visibility } : undefined}
    >
      <motion.img
        src={`/assets/scenes/${scene.plate}.webp`}
        srcSet={`/assets/scenes/${scene.plate}-1280.webp 1280w, /assets/scenes/${scene.plate}.webp 2400w`}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        {...(first ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
        className="absolute inset-0 -z-10 size-full object-cover"
        style={live ? { scale, objectPosition: '50% 50%' } : { objectPosition: scene.focus }}
      />
      <div className="scene-scrim absolute inset-0 -z-10" aria-hidden="true" />
      {first && <CoverLayers p={p} live={live} />}
      <motion.div
        className="relative z-[3] mx-auto w-full max-w-7xl px-6 pb-16 pt-40 sm:px-10 lg:motion-safe:py-0"
        style={live ? { opacity: copyOpacity, y: copyY } : undefined}
      >
        <span id={`${scene.id}-k`} className="sr-only">{scene.kicker}</span>
        <div className={first ? 'lg:pt-[50vh]' : ''}>
          <Copy scene={scene} index={index} />
        </div>
      </motion.div>
    </motion.section>
  )
}

/**
 * Frame one: the name sits between the room and the portrait, so the
 * portrait overlaps the letters. The name drifts at its own depth, the
 * portrait faster, and both clear out as the camera walks on.
 */
function CoverLayers({ p, live }: { p: MotionValue<number>; live: boolean }) {
  const end = 1 / N + F
  const nameY = useTransform(p, [0, end], ['0%', '-22%'])
  const nameOpacity = useTransform(p, [0, 1 / N - 1.6 * F, 1 / N - 0.4 * F], [1, 1, 0])
  const portraitY = useTransform(p, [0, end], ['0%', '18%'])
  const portraitScale = useTransform(p, [0, end], [1, 1.12])
  // The portrait leaves with the cover text, before the next room fades in,
  // so it never ghosts over scene two.
  const portraitOpacity = useTransform(p, [0, 1 / N - F, 1 / N - 0.2 * F], [1, 1, 0])
  return (
    <>
      <motion.p
        aria-hidden="true"
        className="cover-name font-display display-caps pointer-events-none absolute inset-x-0 top-[14%] z-[1] select-none text-center text-fg lg:motion-safe:top-[12%]"
        style={live ? { y: nameY, opacity: nameOpacity } : undefined}
      >
        Bikash
      </motion.p>
      <div className="pointer-events-none absolute inset-x-0 bottom-[30svh] z-[2] flex justify-center lg:bottom-0 lg:justify-end lg:pr-[7vw]">
        <motion.img
          src="/assets/portrait-cut-color.webp"
          alt="Bikash Joshi"
          width={1000}
          height={1080}
          fetchPriority="high"
          className="cover-portrait h-[46svh] w-auto max-w-none select-none lg:h-[86svh]"
          style={live ? { y: portraitY, scale: portraitScale, opacity: portraitOpacity, transformOrigin: '50% 100%' } : undefined}
        />
      </div>
    </>
  )
}

/** Light dust drifting in front of every scene; screen-blended, so black is clear. */
function Haze({ p, live }: { p: MotionValue<number>; live: boolean }) {
  const y = useTransform(p, [0, 1], ['6%', '-30%'])
  const opacity = useTransform(p, [0, 0.15, 0.55, 0.8, 1], [0.7, 0.35, 0.25, 0.6, 0.55])
  if (!live) return null
  return <motion.div aria-hidden="true" className="hero-haze pointer-events-none absolute inset-x-0 top-0 z-[4] h-[140%]" style={{ y, opacity }} />
}

/** Corner chrome: hidden on the title card, then a wordmark and two actions. */
function CornerHeader({ p, live }: { p: MotionValue<number>; live: boolean }) {
  const opacity = useTransform(p, [0.015, 0.05], [0, 1])
  const visibility = useTransform(opacity, (o) => (o > 0.01 ? 'visible' : 'hidden'))
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  const links = [
    ['Selected work', '/work/'],
    ['Plugins', '/work/#plugins'],
    ['Playbook', '/use-cases/'],
    ['All work', '/archive/'],
    ['Partners', '/partners/'],
    ['About', '/work/#about'],
  ]
  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 sm:px-10"
        style={live ? { opacity, visibility } : undefined}
      >
        <a href="#top" className="font-display display-caps text-[22px] leading-none text-fg">
          Bikash<span className="text-accent">.</span>
        </a>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setOpen(true)} className="btn-cine inline-flex min-h-11 items-center border border-fg/25 bg-ink/40 px-4 text-fg backdrop-blur-sm transition-colors hover:border-fg">
            Menu
          </button>
          <a href={identity.xSubscribe} target="_blank" rel="noreferrer" className="btn-cine inline-flex min-h-11 items-center bg-accent px-4 text-ink transition-colors hover:bg-fg">
            Subscribe ↗
          </a>
        </div>
      </motion.header>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && setOpen(false)}
        className="menu-dialog m-0 ml-auto h-svh max-h-none w-full max-w-md border-l border-line bg-ink p-0 text-fg backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col px-8 py-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-faint">Menu</span>
            <button type="button" onClick={() => setOpen(false)} className="btn-cine inline-flex min-h-11 items-center border border-line px-4 hover:border-fg">
              Close
            </button>
          </div>
          <nav aria-label="Site" className="mt-12">
            <ul>
              {links.map(([label, href]) => (
                <li key={href} className="border-t border-line">
                  <a href={href} onClick={() => setOpen(false)} className="font-display flex min-h-16 items-center text-[2rem] leading-none transition-colors hover:text-accent">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex gap-6 font-mono text-[13px] text-fg-dim">
            <a href={identity.github} target="_blank" rel="noreferrer" className="hover:text-fg">GitHub ↗</a>
            <a href={identity.x} target="_blank" rel="noreferrer" className="hover:text-fg">X ↗</a>
            <a href={`mailto:${identity.email}`} className="hover:text-fg">Email</a>
          </div>
        </div>
      </dialog>
    </>
  )
}

/**
 * The homepage is six scenes in one lab, dawn to night. On desktop with
 * motion allowed they share one pinned stage and the camera walks through
 * them on scroll; phones and reduced motion get the same six scenes stacked
 * as still frames. Every layer reads one progress value.
 */
export function SceneStory() {
  const live = useLive()
  const track = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  // A function transform keeps Motion from handing opacity to the native
  // scroll timeline, which measures the whole page instead of this track.
  const p = useTransform(scrollYProgress, (v) => v)

  return (
    <>
      <CornerHeader p={p} live={live} />
      <div ref={track} className="relative lg:motion-safe:h-[660svh]">
        <div className="relative lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-svh lg:motion-safe:overflow-clip">
          {scenes.map((scene, i) => (
            <LiveScene key={scene.id} scene={scene} index={i} p={p} live={live} />
          ))}
          <Haze p={p} live={live} />
        </div>
      </div>
    </>
  )
}
