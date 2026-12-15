import { useId, useState } from 'react'
import items from '../data/items.json'
import { isValidSetup } from '../cast/hash'
import { ADLIB_POOLS, AGES, LABEL_POOL, NAME_POOL, PETS, PRONOUNS, normalizeSetup, randomFrom, randomSetup } from '../cast/pools'
import { statsFor } from '../cast/stats'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { AdlibKey, ItemDef, Person, Role, Setup, Sidekick } from '../types'
import ItemDraw, { STAT_ICON } from './ItemDraw'

const KEY = 'cc.setup'
const ITEM_DEFS = items as ItemDef[]
const ADLIB_LABELS: Record<AdlibKey, [string, string]> = {
  sillyWord: ['A silly word', 'a silly made-up word'],
  food: ['A food', 'any kind!'],
  animal: ['An animal', 'any animal at all'],
  sound: ['A sound', 'like honk or splat'],
  place: ['A place', 'like “the attic”'],
  adjective: ['A describing word', 'like squishy or sparkly'],
  number: ['A number', 'any number, even a silly one'],
  exclamation: ['Something to shout', 'like “Holy hot cocoa!”'],
  smell: ['A smell', 'pleasant or yucky'],
  dance: ['A dance', 'e.g. the chicken dance'],
}
const AGE_LABEL: Record<string, string> = { 'little-kid': 'Little kid', 'big-kid': 'Big kid', teen: 'Teen', adult: 'Adult', grandparent: 'Grandparent' }
const PRONOUN_LABEL: Record<string, string> = { he: 'he / him', she: 'she / her', they: 'they / them' }

function blank(): Setup {
  const s = randomSetup()
  s.cast.hero.name = s.cast.sidekick.name = s.cast.grownup.name = s.cast.grownup.label = ''
  for (const k of Object.keys(s.adlibs) as AdlibKey[]) s.adlibs[k] = ''
  return s
}

function seed(): number {
  return (crypto.getRandomValues(new Uint32Array(1))[0] & 0x7fffffff) || 1
}

const dice = (onClick: () => void, what: string) => (
  <button type="button" className="dice" aria-label={`Random ${what}`} onClick={onClick}>🎲</button>
)

function TextField({ label, hint, value, onChange, onDice, list, required, who, invalid }: {
  label: string; who?: string; invalid?: boolean; hint?: string; value: string; onChange: (v: string) => void; onDice?: () => void; list?: string; required?: boolean
}) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-base font-bold">{label}{hint && <span className="font-normal italic"> ({hint})</span>}</label>
      <div className="flex gap-2">
        <input id={id} className="field" value={value} maxLength={24} list={list} required={required} aria-invalid={invalid || undefined} onChange={(e) => onChange(e.target.value)} />
        {onDice && dice(onDice, `${label.toLowerCase()}${who ? ` for ${who}` : ''}`)}
      </div>
    </div>
  )
}

function Select({ label, value, options, names, onChange }: { label: string; value: string; options: readonly string[]; names: Record<string, string>; onChange: (v: string) => void }) {
  const id = useId()
  return (
    <div className="flex flex-1 flex-col gap-1">
      <label htmlFor={id} className="text-base font-bold">{label}</label>
      <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o} value={o}>{names[o] ?? o}</option>)}
      </select>
    </div>
  )
}

function Stats({ p }: { p: Person | Sidekick }) {
  const s = statsFor(p, ITEM_DEFS)
  return (
    <p className="text-sm" role="group" aria-label="Starting stats">
      {(Object.keys(s) as (keyof typeof s)[]).map((k) => <span key={k} className="mr-3 whitespace-nowrap">{STAT_ICON[k]} {s[k]}</span>)}
    </p>
  )
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="flex flex-col gap-3 rounded-md border border-gilt/60 bg-white/25 p-4">
    <h2 className="font-display text-xl font-bold text-berry">{title}</h2>
    {children}
  </section>
)

export default function CastForm({ initial, onSubmit }: { initial: Setup | null; onSubmit: (s: Setup) => void }) {
  const [, save, forget] = useLocalStorage<Setup | null>(KEY, null, isValidSetup)
  const [s, setS] = useState<Setup>(() => (initial && isValidSetup(initial) ? initial : blank()))
  const [gen, setGen] = useState(0)
  const [err, setErr] = useState('')
  const { hero, sidekick, grownup } = s.cast
  const pet = sidekick.kind === 'pet'

  const setCast = <R extends Role>(r: R, patch: Partial<Setup['cast'][R]>) => setS({ ...s, cast: { ...s.cast, [r]: { ...s.cast[r], ...patch } } })
  const setAd = (k: AdlibKey, v: string) => setS({ ...s, adlibs: { ...s.adlibs, [k]: v } })
  const fillAll = () => {
    const r = randomSetup()
    setS({ ...r, cast: { ...r.cast, sidekick: { ...r.cast.sidekick, kind: sidekick.kind } }, dedication: s.dedication })
    setGen(gen + 1)
    setErr('')
  }
  const clear = () => {
    forget()
    setS(blank())
    setGen(gen + 1)
    setErr('')
  }
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (![hero, sidekick, grownup].every((p) => p.name.trim())) return setErr('Every hero needs a name! Type one, or tap 🎲 to pick one.')
    const done = { ...normalizeSetup(s), seed: seed() }
    save(done)
    onSubmit(done)
  }

  const nameField = (role: Role, label: string, p: Person) => (
    <TextField label={label} required who={`the ${role === 'grownup' ? 'grown-up' : role}`} invalid={!!err && !p.name.trim()} value={p.name} onChange={(v) => setCast(role, { name: v })} onDice={() => setCast(role, { name: randomFrom(NAME_POOL) })} />
  )
  const ageAndPronoun = (role: Role, p: Person, noAge?: boolean) => (
    <div className="flex gap-3">
      {!noAge && <Select label="Age" value={p.age} options={AGES} names={AGE_LABEL} onChange={(v) => setCast(role, { age: v as Person['age'] })} />}
      <Select label="Pronouns" value={p.pronoun} options={PRONOUNS} names={PRONOUN_LABEL} onChange={(v) => setCast(role, { pronoun: v as Person['pronoun'] })} />
    </div>
  )
  const items3 = (role: Role, label: string, p: Person) => (
    <ItemDraw key={`${role}${gen}`} label={label} value={p.startItem} onChange={(v) => setCast(role, { startItem: v })} />
  )

  return (
    <main className="relative flex min-h-screen items-start justify-center p-3 sm:p-8">
      <form noValidate onSubmit={submit} className="parchment relative w-full max-w-6xl rounded-md p-2 sm:p-4">
        <div className="lights" />
        <div className="gilt-border m-3 flex flex-col gap-5 px-3 py-6 sm:m-4 sm:px-8">
          <header className="flex flex-col items-center gap-2 text-center">
            <h1 className="font-display text-2xl font-bold text-berry sm:text-4xl">Who&rsquo;s in the Story?</h1>
            <p className="text-lg italic">Fill in the blanks, or let the dice decide!</p>
            <button type="button" className="btn-gilt text-sm" onClick={fillAll}>🎲 Fill all</button>
          </header>

          <div className="grid gap-5 lg:grid-cols-3">
            <Section title="The Hero">
              {nameField('hero', 'Name', hero)}
              {ageAndPronoun('hero', hero)}
              <Stats p={hero} />
              {items3('hero', 'Hero', hero)}
            </Section>

            <Section title="The Sidekick">
              <div role="group" aria-label="Sidekick kind" className="flex gap-2">
                {(['person', 'pet'] as const).map((k) => (
                  <button key={k} type="button" aria-pressed={sidekick.kind === k} onClick={() => setCast('sidekick', { kind: k })}
                    className={`flex-1 min-h-11 rounded-full border-2 px-3 py-1 font-display text-sm ${sidekick.kind === k ? 'border-gilt bg-berry text-parchment' : 'border-ink/20 bg-white/30'}`}>
                    {k === 'person' ? '🧑 Person' : '🐾 Pet'}
                  </button>
                ))}
              </div>
              {nameField('sidekick', 'Name', sidekick)}
              {pet && <Select label="What kind of pet?" value={sidekick.petType} options={PETS} names={{ 'guinea-pig': 'guinea pig' }} onChange={(v) => setCast('sidekick', { petType: v as Sidekick['petType'] })} />}
              {ageAndPronoun('sidekick', sidekick, pet)}
              <Stats p={sidekick} />
              {items3('sidekick', 'Sidekick', sidekick)}
            </Section>

            <Section title="The Grown-up">
              {nameField('grownup', 'Name', grownup)}
              <TextField label="What do you call them?" hint="Grandma, Dad..." who="the grown-up" value={grownup.label} list="labels" onChange={(v) => setCast('grownup', { label: v })} onDice={() => setCast('grownup', { label: randomFrom(LABEL_POOL) })} />
              <datalist id="labels">{LABEL_POOL.map((l) => <option key={l} value={l} />)}</datalist>
              {ageAndPronoun('grownup', grownup)}
              <Stats p={grownup} />
              {items3('grownup', 'Grown-up', grownup)}
            </Section>
          </div>

          <Section title="Comedy Words">
            <p className="italic">Leave any blank and we&rsquo;ll pick something silly.</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {(Object.keys(ADLIB_POOLS) as AdlibKey[]).map((k) => (
                <TextField key={k} label={ADLIB_LABELS[k][0]} hint={ADLIB_LABELS[k][1]} value={s.adlibs[k]} onChange={(v) => setAd(k, v)} onDice={() => setAd(k, randomFrom(ADLIB_POOLS[k]))} />
              ))}
            </div>
          </Section>

          <Section title="Dedication">
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField label="This book belongs to" value={s.dedication.owner} onChange={(v) => setS({ ...s, dedication: { ...s.dedication, owner: v } })} />
              <TextField label="Story told by" value={s.dedication.teller} onChange={(v) => setS({ ...s, dedication: { ...s.dedication, teller: v } })} />
            </div>
          </Section>

          {err && <p role="alert" className="text-center text-lg font-bold text-berry">{err}</p>}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button type="button" className="min-h-11 px-2 underline" onClick={clear}>Clear</button>
            <button type="submit" className="btn-gilt text-lg">Start the Story</button>
          </div>
        </div>
      </form>
    </main>
  )
}
