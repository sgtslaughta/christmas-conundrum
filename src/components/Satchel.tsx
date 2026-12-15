import { useRef } from 'react'
import itemsJson from '../data/items.json'
import ItemIcon from './ItemIcon'
import type { ItemDef, Role, Setup, Snapshot, StatName } from '../types'

const ITEMS = new Map((itemsJson as ItemDef[]).map((i) => [i.id, i]))
const STATS: [StatName, string][] = [['bravery', '🛡️'], ['cheer', '✨'], ['cleverness', '🧠']]
const PET: Record<string, string> = { dog: '🐶', cat: '🐱', hamster: '🐹', goat: '🐐', parrot: '🦜', 'guinea-pig': '🐹' }

export default function Satchel({ snap, setup }: { snap: Snapshot; setup: Setup }) {
  const dlg = useRef<HTMLDialogElement>(null) // native <dialog>: Esc closes, focus returns to opener
  const { hero, sidekick, grownup } = setup.cast
  const who: [Role, string, string][] = [
    ['hero', hero.name, '🧒'],
    ['sidekick', sidekick.name, sidekick.kind === 'pet' ? PET[sidekick.petType] ?? '🐾' : '🧑‍🤝‍🧑'],
    ['grownup', grownup.name, '🧑'],
  ]
  return (
    <>
      <button
        type="button"
        onClick={() => dlg.current?.showModal()}
        className="fixed top-2 right-2 z-40 rounded-lg border-2 border-gilt bg-berry px-4 py-2 font-display text-sm text-parchment shadow-lg min-[900px]:top-1/3 min-[900px]:right-0 min-[900px]:z-20 min-[900px]:bottom-auto min-[900px]:rounded-l-lg min-[900px]:rounded-r-none min-[900px]:border-r-0 min-[900px]:px-2 min-[900px]:py-4 min-[900px]:[writing-mode:vertical-rl] focus-visible:outline-3 focus-visible:outline-gilt"
      >
        <span aria-hidden="true">🎒</span> <span className="max-[899px]:sr-only">Satchel</span>{snap.satchel.length > 0 && (
          // re-keyed so the count pops each time something new lands in the satchel
          <span key={snap.satchel.length} className="pop ms-1">({snap.satchel.length})</span>
        )}
      </button>
      <dialog
        ref={dlg}
        aria-labelledby="satchel-title"
        onClick={(e) => e.target === dlg.current && dlg.current.close()}
        className="parchment m-auto max-h-[90dvh] w-[min(92vw,40rem)] overflow-y-auto rounded-md p-5 text-ink backdrop:bg-black/60"
      >
        <div className="flex items-center justify-between">
          <h2 id="satchel-title" className="font-display text-2xl font-bold text-berry">Satchel</h2>
          <button type="button" className="text-2xl" aria-label="Close satchel" onClick={() => dlg.current?.close()}>✕</button>
        </div>
        <ul className="my-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {snap.satchel.length === 0 && <li className="italic">Nothing yet.</li>}
          {snap.satchel.map((id) => {
            const it = ITEMS.get(id)
            return (
              <li key={id} className="gilt-border bg-white/40 p-2 text-sm">
                <ItemIcon id={id} emoji={it?.emoji} className="mb-1 h-16 w-16" />
                <strong>{it?.name ?? id}</strong>
                <p>{it?.desc}</p>
              </li>
            )
          })}
        </ul>
        <ul className="grid gap-2 sm:grid-cols-3">
          {who.map(([role, name, emoji]) => (
            <li key={role} className="rounded-md border-2 border-ink/30 bg-white/40 p-2 text-center">
              <div className="text-3xl" aria-hidden="true">{emoji}</div>
              <strong>{name}</strong>
              <div className="mt-1 flex justify-center gap-2 text-sm">
                {STATS.map(([s, e]) => (
                  <span key={s} title={s}>
                    <span aria-hidden="true">{e}</span>
                    <span className="sr-only">{s}</span> {snap.stats[role][s]}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  )
}
