import { motion, useTransform, type MotionValue } from 'motion/react'
import { plugins } from '../content/projects'

/*
 * The hero's middle plane: windows for plugins that actually shipped, placed
 * around the portrait. As the hero scroll advances they switch on one by one.
 * Names and lines come straight from the Plugins section, so nothing here is
 * invented. Decorative: the real, linked list lives in the Plugins section.
 */

// Where each window sits on the stage (percent of the stage) and when it
// lights (scroll progress). Spread so the lit order sweeps around the subject.
const SLOTS = [
  { left: 54, top: 14, at: 0.16 },
  { left: 80, top: 22, at: 0.24 },
  { left: 47, top: 40, at: 0.32 },
  { left: 84, top: 48, at: 0.4 },
  { left: 62, top: 6, at: 0.47 },
  { left: 40, top: 64, at: 0.54 },
  { left: 88, top: 70, at: 0.6 },
] as const

const PICK = [
  'Hermes Bot Forge',
  'Hermes Newsroom',
  'Hermes Vitals',
  'Hermes Night Shift',
  'Hermes Agent Inbox',
  'Hermes Key Doctor',
  'Hermes Footprint',
]

export const fieldAgents = PICK.map((name) => plugins.find((p) => p.name === name)).filter(
  (p): p is (typeof plugins)[number] => Boolean(p),
)

function AgentWindow({
  name,
  line,
  slot,
  progress,
}: {
  name: string
  line: string
  slot: (typeof SLOTS)[number]
  progress: MotionValue<number>
}) {
  const on = useTransform(progress, [slot.at - 0.06, slot.at], [0, 1], { clamp: true })
  const opacity = useTransform(on, [0, 1], [0.22, 1])
  const lamp = useTransform(on, [0, 1], ['rgba(125,125,138,0.5)', 'rgba(245,165,36,1)'])
  const edge = useTransform(on, [0, 1], ['rgba(38,38,47,0.9)', 'rgba(245,165,36,0.55)'])
  const shadow = useTransform(
    on,
    [0, 1],
    ['0px 18px 40px -16px rgba(245,165,36,0)', '0px 18px 40px -16px rgba(245,165,36,0.45)'],
  )
  return (
    <motion.div
      className="absolute w-[15.5rem] rounded-lg border bg-[#101018]/85 px-3.5 py-3"
      style={{ left: `${slot.left}%`, top: `${slot.top}%`, opacity, borderColor: edge, boxShadow: shadow }}
    >
      <div className="flex items-center gap-2 font-mono text-[11px] text-fg">
        <motion.span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: lamp }} />
        {name}
      </div>
      <p className="mt-1.5 line-clamp-2 text-[12px] leading-snug text-fg-dim">{line}</p>
    </motion.div>
  )
}

export function AgentField({ progress }: { progress: MotionValue<number> }) {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      {fieldAgents.map((p, i) => (
        <AgentWindow key={p.name} name={p.name} line={p.line} slot={SLOTS[i]} progress={progress} />
      ))}
    </div>
  )
}
