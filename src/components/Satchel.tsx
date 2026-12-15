import { useRef } from 'react'
import itemsJson from '../data/items.json'
import Avatar from './Avatar'
import ItemIcon from './ItemIcon'
import type { ItemDef, Role, Setup, Snapshot, StatName } from '../types'

const ITEMS = new Map((itemsJson as ItemDef[]).map((i) => [i.id, i]))
const STATS: [StatName, string, string][] = [
  ['bravery', '🛡️', 'Bravery: helps with scary, daring jobs'],
  ['cheer', '✨', 'Cheer: helps with singing, smiling and cheering others up'],
  ['cleverness', '🧠', 'Cleverness: helps with puzzles, plans and tricky problems'],
]
const ROLE: Record<Role, string> = { hero: 'The Hero', sidekick: 'The Sidekick', grownup: 'The Grown-up' }

export default function Satchel({ snap, setup }: { snap: Snapshot; setup: Setup }) {
  const dlg = useRef<HTMLDialogElement>(null) // native <dialog>: Esc closes, focus returns to opener
  const { hero, sidekick, grownup } = setup.cast
  const who = [['hero', hero], ['sidekick', sidekick], ['grownup', grownup]] as const
  const n = snap.satchel.length
  return (
    <>
      <button
        type="button"
        onClick={() => dlg.current?.showModal()}
        className="tool relative"
        data-tip="Open the satchel"
        aria-label={`Open the satchel (${n} item${n === 1 ? '' : 's'})`}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 8V6a4 4 0 0 1 8 0v2M5 8h14l-1 12H6L5 8zM9 12h6" />
        </svg>
        {n > 0 && (
          // re-keyed so the badge pops each time something new lands in the satchel
          <span key={n} className="pop absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-berry px-1 font-display text-[0.7rem] text-parchment" aria-hidden="true">
            {n}
          </span>
        )}
      </button>
      <dialog
        ref={dlg}
        aria-labelledby="satchel-title"
        onClick={(e) => e.target === dlg.current && dlg.current.close()}
        className="parchment m-auto max-h-[90dvh] w-[min(94vw,44rem)] overflow-x-hidden overflow-y-auto rounded-md p-5 text-ink backdrop:bg-black/60 sm:p-7"
      >
        <div className="flex items-center justify-between">
          <h2 id="satchel-title" className="font-display text-2xl font-bold text-berry">Satchel</h2>
          <button type="button" className="tool" aria-label="Close satchel" onClick={() => dlg.current?.close()}>✕</button>
        </div>

        <ul className="mt-4 flex flex-wrap justify-center gap-3">
          {n === 0 && <li className="py-4 italic">Nothing yet. Keep reading to find treasures!</li>}
          {snap.satchel.map((id) => {
            const it = ITEMS.get(id)
            return (
              <li key={id} className="flex w-[11.5rem] flex-col items-center rounded-lg border border-gilt/70 bg-white/45 p-3 text-center text-sm shadow-[0_2px_8px_-4px_rgb(80_50_10/0.4)]">
                <ItemIcon id={id} emoji={it?.emoji} className="mb-2 h-20 w-20" />
                <strong className="font-display leading-tight">{it?.name ?? id}</strong>
                <p className="mt-1 leading-snug">{it?.desc}</p>
              </li>
            )
          })}
        </ul>

        <h3 className="mt-6 mb-2 font-display text-lg font-bold text-holly">The crew</h3>
        <ul className="grid gap-3 sm:grid-cols-3">
          {who.map(([role, p]) => (
            <li key={role} className="flex flex-col items-center rounded-lg border border-ink/20 bg-white/40 p-3 text-center">
              <Avatar p={p} className="h-16 w-16" />
              <strong className="mt-1 font-display text-lg leading-tight">{p.name}</strong>
              <span className="text-xs tracking-wide text-ink/70 uppercase">{ROLE[role]}</span>
              <div className="mt-2 flex justify-center gap-1.5 text-sm">
                {STATS.map(([s, e, tip]) => (
                  <span key={s} className="stat" tabIndex={0} data-tip={tip} aria-label={`${s} ${snap.stats[role][s]}`}>
                    <span aria-hidden="true">{e} {snap.stats[role][s]}</span>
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
