import { useRef } from 'react'
import itemsJson from '../data/items.json'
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
        className="fixed top-1/3 right-0 z-20 rounded-l-lg border-2 border-r-0 border-gilt bg-berry px-2 py-4 font-display text-sm text-parchment shadow-lg [writing-mode:vertical-rl] focus-visible:outline-3 focus-visible:outline-gilt"
      >
        🎒 Satchel{snap.satchel.length > 0 && ` (${snap.satchel.length})`}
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
        <ul className="my-3 grid gap-2 sm:grid-cols-3">
          {snap.satchel.length === 0 && <li className="italic">Nothing yet.</li>}
          {snap.satchel.map((id) => {
            const it = ITEMS.get(id)
            return (
              <li key={id} className="gilt-border bg-white/40 p-2 text-sm">
                <div className="text-3xl" aria-hidden="true">{it?.emoji ?? '🎁'}</div>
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
