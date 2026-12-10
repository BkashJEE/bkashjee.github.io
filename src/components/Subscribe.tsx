import { HomeDivider } from './HomeDivider'
import { Eyebrow } from './Eyebrow'
import { Reveal } from '../motion/Reveal'
import { identity } from '../content/projects'

/* What an X subscription to @BkashJosi includes, in Bikash's own four picks. */
const perks = [
  { tag: 'Early', title: 'Posts before everyone else', line: 'New builds, demos and threads reach subscribers first, plus posts only subscribers see.' },
  { tag: 'Kits', title: 'Hermes kits and skills', line: 'The skills, prompts and plugin setups I use, ready to install in your own Hermes Agent.' },
  { tag: 'Builds', title: 'Behind the build', line: 'Full walkthroughs and real runs of how each tool gets made, mistakes included.' },
  { tag: 'Access', title: 'Ask me directly', line: 'Subscriber Q&A, and your questions get answered first.' },
] as const

export function Subscribe() {
  return (
    <section id="subscribe" className="relative overflow-clip py-16 sm:py-28">
      <HomeDivider />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <Eyebrow>Subscribe on X</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] text-fg">
            Get the builds <span className="text-accent">before they ship.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-fg-dim sm:text-lg">
            Subscriptions are open on X. Subscribing supports the work and gets you closer to it.
          </p>
          <a
            href={identity.xSubscribe}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-11 items-center rounded-full bg-accent px-6 py-3 font-mono text-sm font-medium text-ink transition-colors hover:bg-fg"
          >
            Subscribe on X ↗
          </a>
        </Reveal>
        <Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {perks.map((perk) => (
              <li key={perk.tag} className="grid gap-1 py-6 sm:grid-cols-[6.5rem_1fr] sm:gap-6">
                <span className="pt-1 font-mono text-[12px] uppercase tracking-[0.14em] text-accent">{perk.tag}</span>
                <div>
                  <h3 className="text-lg font-semibold text-fg">{perk.title}</h3>
                  <p className="mt-1 max-w-[52ch] text-[15px] leading-relaxed text-fg-dim">{perk.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
