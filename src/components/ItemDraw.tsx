import ItemIcon from './ItemIcon'
import Die from './Die'
import { useState } from 'react'
import items from '../data/items.json'
import type { ItemDef, StatName } from '../types'

const ITEMS = items as ItemDef[]
export const STAT_ICON: Record<StatName, string> = { bravery: '🛡️', cheer: '✨', cleverness: '🧠' }
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

function draw(keep?: number): number[] {
  const pool = ITEMS.map((i) => i.value).filter((v) => v !== keep)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  const picks = pool.slice(0, keep === undefined ? 3 : 2)
  if (keep !== undefined) picks.splice(Math.floor(Math.random() * 3), 0, keep)
  return picks
}

export default function ItemDraw({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const [cards, setCards] = useState(() => draw(ITEMS.some((i) => i.value === value) ? value : undefined))
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="flex w-full items-center justify-between font-display text-sm text-holly">
        <span>Pick a starting item<span className="sr-only"> for the {label.toLowerCase()}</span></span>
        <button type="button" className="dice" aria-label={`Draw new items for the ${label.toLowerCase()}`} onClick={() => setCards(draw(value))}><Die /></button>
      </legend>
      {cards.map((v) => {
        const it = ITEMS.find((i) => i.value === v)!
        const on = v === value
        return (
          <button
            key={v}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(v)}
            className={`relative flex items-start gap-3 rounded-md border-2 p-2 text-left transition-colors focus-visible:outline-3 focus-visible:outline-gilt ${on ? 'border-gilt bg-gilt/25 shadow-[0_0_10px_rgb(201_162_39/0.7)]' : 'border-ink/20 bg-white/30 hover:border-gilt/70'}`}
          >
            {on && <span className="pop absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-holly text-parchment shadow" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>}
            <ItemIcon id={it.id} emoji={it.emoji} className="h-14 w-14 shrink-0" />
            <span className="flex flex-col text-sm leading-snug">
              <strong className="text-base">{it.name}</strong>
              <span>{it.desc}</span>
              <em className="text-holly">{it.bonus ? `+${it.bonus.amount} ${STAT_ICON[it.bonus.stat]} ${cap(it.bonus.stat)}` : 'No bonus, just charm'}</em>
            </span>
          </button>
        )
      })}
    </fieldset>
  )
}
