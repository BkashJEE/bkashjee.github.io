import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { HomeDivider } from './HomeDivider'
import { Eyebrow } from './Eyebrow'
import { identity, plugins } from '../content/projects'
import github from '../content/github.json'
import { HeroPortrait } from './HeroPortrait'
import { HeroTicker } from './HeroTicker'
import { AgentField } from './AgentField'
import { useMotionPref } from '../motion/useMotionPref'

const BOT_FORGE = 'https://github.com/BkashJEE/hermes-bot-forge'
// X Analytics, read 23 Nov 2026
const X_IMPRESSIONS = '5.3M'
const X_IMPRESSIONS_PERIOD = 'last 12 months'

/**
 * The strongest facts on the site, at first sight, each linking to its
 * evidence. Stars are GitHub's count at the last build.
 */
function HeroProof() {
  const stars = plugins.find((p) => p.repo === BOT_FORGE)?.stars
  // Spaced like the link row below rather than dot-separated, so a wrap can
  // never leave a separator dangling. Each fact says what its number counts.
  const item = 'inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-fg hover:underline'
  const figure = 'font-medium text-fg tabular-nums'
  return (
    <div className="pointer-events-auto flex max-w-xl flex-wrap gap-x-6 font-mono text-[13px] text-fg-dim">
      {typeof stars === 'number' && (
        <a href={BOT_FORGE} aria-label={`Bot Forge: ${stars} stars. Source: Bot Forge on GitHub`} className={item}>
          <span className="text-accent" aria-hidden="true">★</span> <span className={figure}>{stars}</span> Bot Forge stars
        </a>
      )}
      <a href="https://github.com/BkashJEE?tab=repositories" aria-label={`${github.repos.length} public repos. Source: Bikash Joshi’s GitHub repositories`} className={item}>
        <span className={figure}>{github.repos.length}</span> public repos
      </a>
      <a href={identity.x} aria-label={`${X_IMPRESSIONS} X impressions, ${X_IMPRESSIONS_PERIOD}. X Analytics, read 23 Nov 2026`} className={item}>
        <span className={figure}>{X_IMPRESSIONS}</span> X impressions · {X_IMPRESSIONS_PERIOD}
      </a>
      <a href="https://github.com/NousResearch/hermes-agent/pull/114057" aria-label="Bot Forge in the Hermes plugin catalog. Source: Nous Research catalog pull request on GitHub" className={item}>
        Bot Forge in the Hermes plugin catalog
      </a>
    </div>
  )
}

/**
 * The hero is one lit scene. On desktop with motion allowed it pins for a
 * short scroll: the camera pushes in, the name slides back behind the
 * portrait, and the plugins he shipped switch on around him one by one.
 * Phones and reduced motion get the same scene as a still composition.
 * Every layer reads one progress value; nothing re-renders on scroll.
 */
export function Hero() {
  const reduced = useMotionPref()
  const track = useRef<HTMLDivElement>(null)
  const [wide, setWide] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const set = () => setWide(mq.matches)
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])
  const live = wide && !reduced

  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })
  // A function transform keeps every layer on this one JS value. Without it,
  // Motion hands opacity to the browser's scroll timeline, which measures the
  // whole page instead of the hero track, so fades lag behind the movement.
  const p = useTransform(scrollYProgress, (v) => v)
  const lit = useMotionValue(1)

  const plateScale = useTransform(p, [0, 1], [1.04, 1.16])
  const plateY = useTransform(p, [0, 1], ['0%', '-3%'])
  const fieldY = useTransform(p, [0, 1], ['4%', '-7%'])
  const fieldScale = useTransform(p, [0, 1], [0.97, 1.06])
  const nameScale = useTransform(p, [0, 0.6], [1, 0.78])
  const nameX = useTransform(p, [0, 0.6], ['0vw', '29vw'])
  const introOpacity = useTransform(p, [0.06, 0.26], [1, 0])
  const introY = useTransform(p, [0.06, 0.26], [0, -28])
  const introVis = useTransform(p, (v) => (v > 0.27 ? 'hidden' : 'visible'))
  const portraitScale = useTransform(p, [0, 0.7], [1, 1.2])
  const portraitX = useTransform(p, [0, 0.7], ['0vw', '-9vw'])
  const hazeY = useTransform(p, [0, 1], ['8%', '-20%'])
  const hazeOpacity = useTransform(p, [0, 0.5], [0.55, 1])
  const beatOpacity = useTransform(p, [0.64, 0.8], [0, 1])
  const beatY = useTransform(p, [0.64, 0.8], [26, 0])
  const beatVis = useTransform(p, (v) => (v < 0.63 ? 'hidden' : 'visible'))

  const intro = live ? { opacity: introOpacity, y: introY, visibility: introVis } : undefined

  return (
    <div ref={track} className="relative lg:motion-safe:h-[250vh]">
      <section
        id="top"
        className="relative isolate flex min-h-svh flex-col overflow-clip lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-svh"
      >
        <HomeDivider />
        {/* Far plane: the lab. */}
        <motion.div aria-hidden="true" className="absolute inset-0 -z-10" style={live ? { scale: plateScale, y: plateY } : undefined}>
          <div className="hero-plate absolute inset-0" />
        </motion.div>
        {/* Mid plane: the agents. */}
        <motion.div
          className="absolute inset-0 z-[1] hidden lg:block"
          style={live ? { y: fieldY, scale: fieldScale } : undefined}
        >
          <AgentField progress={reduced ? lit : p} />
        </motion.div>
        <div className="relative flex flex-1 flex-col">
          {/* Subject: the portrait stands on the post strip and dollies in. */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-[3] hidden lg:block"
            style={live ? { scale: portraitScale, x: portraitX, transformOrigin: '79% 100%' } : undefined}
          >
            <HeroPortrait />
          </motion.div>
          {/* pointer-events-none so the full-width text block doesn't swallow the
              portrait's hover; interactive children re-enable themselves. */}
          <div className="pointer-events-none relative z-[2] mx-auto my-auto w-full max-w-6xl px-6 pt-8 pb-6">
            <motion.div style={intro}>
              <div className="hero-rise">
                <Eyebrow className="mb-6">{identity.role}</Eyebrow>
              </div>
            </motion.div>
            <motion.h1
              className="font-display text-[clamp(3.25rem,10vw,8rem)] leading-[0.95]"
              style={live ? { scale: nameScale, x: nameX, transformOrigin: '0% 50%' } : undefined}
            >
              {/* Each word slides up out of its own clip; the right padding keeps
                  the last glyph's overhang from being cut off. */}
              <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] pr-[0.14em] -mr-[0.14em] align-bottom">
                <span className="hero-word" style={{ '--d': '0.05s' } as React.CSSProperties}>
                  Bikash
                </span>
              </span>
              <br />
              <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] pr-[0.14em] -mr-[0.14em] align-bottom text-accent">
                <span className="hero-word" style={{ '--d': '0.13s' } as React.CSSProperties}>
                  Joshi
                </span>
              </span>
            </motion.h1>
            <motion.div style={intro}>
              <div className="hero-rise mt-5 max-w-xl sm:mt-8" style={{ '--d': '0.25s' } as React.CSSProperties}>
                {/* identity.bio in plain text; here ScreenPolish links to its project. */}
                <p className="text-base leading-relaxed text-fg-dim sm:text-lg">
                  I build desktop tools and AI agent plugins. I made{' '}
                  <a href="#screenpolish" className="link-sweep pointer-events-auto inline-flex min-h-11 items-center text-fg hover:text-accent sm:min-h-6">
                    ScreenPolish
                  </a>
                  , a screen recorder that polishes your recordings for you, and I maintain Hermes Agent Archive, a
                  source-attributed collection of Hermes Agent workflows and skills.
                </p>
              </div>
              <div className="hero-rise mt-3 sm:mt-5" style={{ '--d': '0.3s' } as React.CSSProperties}>
                <HeroProof />
              </div>
              <div className="hero-rise mt-4 sm:mt-8 lg:mt-10" style={{ '--d': '0.35s' } as React.CSSProperties}>
                <div className="pointer-events-auto flex flex-col items-start gap-2 font-mono text-[13px]">
                  <div className="flex flex-wrap items-center gap-3">
                    <a href={identity.xSubscribe} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 py-2.5 font-medium text-ink transition-colors hover:bg-fg">
                      Subscribe on X ↗
                    </a>
                    <a href="#work" className="inline-flex min-h-11 items-center rounded-full border border-line px-5 py-2.5 text-fg transition-colors hover:border-fg">
                      Selected work ↓
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6">
                    <a href={identity.github} target="_blank" rel="noreferrer" className="link-sweep inline-flex min-h-11 items-center text-fg-dim hover:text-fg">
                      GitHub
                    </a>
                    <a href={identity.x} target="_blank" rel="noreferrer" className="link-sweep inline-flex min-h-11 min-w-11 items-center text-fg-dim hover:text-fg sm:min-w-0">
                      X
                    </a>
                    <a href={`mailto:${identity.email}`} className="link-sweep inline-flex min-h-11 items-center text-fg-dim hover:text-fg">
                      {identity.email}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
            {/* Phones never see the interactive portrait — give them a still, below
                the buttons so the main action stays above the fold. */}
            <div className="hero-lift relative mt-6 sm:mt-10 lg:hidden">
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-3/4 w-[120%] -translate-x-1/2"
                style={{
                  background:
                    'radial-gradient(50% 60% at 50% 75%, color-mix(in oklab, var(--color-accent) 16%, transparent), transparent 75%)',
                }}
              />
              <img
                src="/assets/portrait-cut-duo.webp"
                srcSet="/assets/portrait-cut-duo-480.webp 480w, /assets/portrait-cut-duo.webp 1000w"
                sizes="(min-width: 640px) 224px, 160px"
                width={1000}
                height={1080}
                alt="Portrait of Bikash Joshi"
                className="relative mx-auto w-40 sm:w-56"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 80%, transparent 99%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 99%)',
                }}
                fetchPriority="high"
              />
            </div>
          </div>
          {/* Resolve: the second line, once the agents are on. */}
          {live && (
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-[50%] z-[2] mx-auto w-full max-w-6xl px-6"
              style={{ opacity: beatOpacity, y: beatY, visibility: beatVis }}
            >
              <div className="max-w-md">
                <Eyebrow className="mb-4">Agents, switched on</Eyebrow>
                <p className="font-display text-[clamp(1.75rem,2.8vw,2.6rem)] leading-[1.05] text-fg">
                  {plugins.length} plugins and tools. <span className="text-accent">All public on GitHub.</span>
                </p>
                <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-3 font-mono text-[13px]">
                  <a href={identity.xSubscribe} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 py-2.5 font-medium text-ink transition-colors hover:bg-fg">
                    Subscribe on X ↗
                  </a>
                  <a href="#subscribe" className="link-sweep inline-flex min-h-11 items-center text-fg-dim hover:text-fg">
                    What subscribers get ↓
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </div>
        {/* Near plane: haze in front of everything but the copy's reading line. */}
        <motion.div
          aria-hidden="true"
          className="hero-haze pointer-events-none absolute inset-x-0 top-0 z-[4] hidden h-[125%] lg:block"
          style={live ? { y: hazeY, opacity: hazeOpacity } : { opacity: 0.55 }}
        />
        <div className="relative z-[5]">
          <HeroTicker />
        </div>
      </section>
    </div>
  )
}
