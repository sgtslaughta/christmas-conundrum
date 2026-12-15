import { useId, useState } from 'react'
import items from '../data/items.json'
import { isValidSetup } from '../cast/hash'
import { ADLIB_POOLS, AGES, LABEL_POOL, NAME_POOL, PETS, PRONOUNS, normalizeSetup, randomFrom, randomSetup } from '../cast/pools'
import { statsFor } from '../cast/stats'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { AdlibKey, ItemDef, Person, Role, Setup, Sidekick } from '../types'
import ItemDraw, { STAT_ICON } from './ItemDraw'
import Avatar, { looks } from './Avatar'
import Die from './Die'
import { playSfx } from '../audio/sfx'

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
  <button type="button" className="dice" aria-label={`Random ${what}`} onClick={onClick}><Die /></button>
)

function TextField({ label, hint, value, onChange, onDice, list, required, who, invalid, placeholder, className = '' }: {
  label: string; who?: string; invalid?: boolean; hint?: string; placeholder?: string; className?: string; value: string; onChange: (v: string) => void; onDice?: () => void; list?: string; required?: boolean
}) {
  const id = useId()
  return (
    <div className={`flex min-w-0 flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="text-base font-bold">{label}{hint && <span className="font-normal italic"> ({hint})</span>}</label>
      <div className={onDice ? 'field-group' : 'flex'}>
        <input id={id} className="field" value={value} maxLength={24} list={list} required={required} aria-invalid={invalid || undefined} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
        {onDice && dice(onDice, `${label.toLowerCase()}${who ? ` for ${who}` : ''}`)}
      </div>
    </div>
  )
}

function Select({ label, value, options, names, onChange }: { label: string; value: string; options: readonly string[]; names: Record<string, string>; onChange: (v: string) => void }) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <label htmlFor={id} className="text-base font-bold">{label}</label>
      <select id={id} className="field select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o} value={o}>{names[o] ?? o}</option>)}
      </select>
    </div>
  )
}

const STAT_TIP = {
  bravery: 'Bravery: helps with scary, daring jobs',
  cheer: 'Cheer: helps with singing, smiling and cheering others up',
  cleverness: 'Cleverness: helps with puzzles, plans and tricky problems',
}

function Stats({ p }: { p: Person | Sidekick }) {
  const s = statsFor(p, ITEM_DEFS)
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-sm" role="group" aria-label="Starting stats">
      <span className="mr-1 font-display text-xs tracking-wide text-ink/70 uppercase">Powers</span>
      {(Object.keys(s) as (keyof typeof s)[]).map((k) => (
        <span key={`${k}${s[k]}`} className="stat pop" tabIndex={0} data-tip={STAT_TIP[k]} aria-label={`${k} ${s[k]}`}>
          <span aria-hidden="true">{STAT_ICON[k]} {s[k]}</span>
        </span>
      ))}
    </div>
  )
}

// Cast cards share rows (header, name, age, powers, items) via subgrid, so the three line up exactly.
const Section = ({ title, extra, cast, children }: { title: string; extra?: React.ReactNode; cast?: boolean; children: React.ReactNode }) => (
  <section className={`flex min-w-0 flex-col gap-3 rounded-lg border border-gilt/60 bg-white/30 p-4 shadow-[0_6px_16px_-10px_rgb(80_50_10/0.5)] ${cast ? 'lg:row-span-6 lg:grid lg:grid-cols-1 lg:grid-rows-subgrid' : ''}`}>
    <div className="flex min-h-11 items-center justify-between gap-3">
      <div className="contents">
        <h2 className="font-display text-xl font-bold whitespace-nowrap text-berry">{title}</h2>
        {extra}
      </div>
    </div>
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
    void playSfx('dice-roll')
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
    <TextField label={label} required who={`the ${role === 'grownup' ? 'grown-up' : role}`} invalid={!!err && !p.name.trim()} value={p.name} onChange={(v) => setCast(role, { name: v })} onDice={() => setCast(role, { name: randomFrom(NAME_POOL.filter((n) => ![hero, sidekick, grownup].some((x) => x.name === n))) })} />
  )
  const ageAndPronoun = (role: Role, p: Person, first?: React.ReactNode) => (
    <div className="flex gap-3">
      {first ?? <Select label="Age" value={p.age} options={AGES} names={AGE_LABEL} onChange={(v) => setCast(role, { age: v as Person['age'] })} />}
      <Select label="Pronouns" value={p.pronoun} options={PRONOUNS} names={PRONOUN_LABEL} onChange={(v) => setCast(role, { pronoun: v as Person['pronoun'] })} />
    </div>
  )
  // Row of portraits to choose from; the chosen one is ringed in gilt.
  const picker = (role: Role, p: Person | Sidekick) => (
    <div role="radiogroup" aria-label={`Portrait for the ${role === 'grownup' ? 'grown-up' : role}`} className="flex justify-center gap-3">
      {looks(p).map((name, i) => {
        const on = (p.look ?? 0) === i
        return (
          <button key={`${gen}${i}`} type="button" role="radio" aria-checked={on} aria-label={name} onClick={() => setCast(role, { look: i })} className={`look ${on ? 'on' : ''}`}>
            <Avatar p={p} look={i} className="h-16 w-16" />
          </button>
        )
      })}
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
            <button type="button" className="btn-gilt fill-all inline-flex items-center gap-2 text-sm" onClick={fillAll}><Die size={18} /> Fill all</button>
          </header>

          <div className="grid gap-5 lg:grid-cols-3">
            <Section cast title="The Hero">
              {picker('hero', hero)}
              {nameField('hero', 'Name', hero)}
              {ageAndPronoun('hero', hero)}
              <Stats p={hero} />
              {items3('hero', 'Hero', hero)}
            </Section>

            <Section
              cast
              title="The Sidekick"
              extra={
                <div role="group" aria-label="Sidekick kind" className="toggle">
                  {(['person', 'pet'] as const).map((k) => (
                    <button key={k} type="button" aria-pressed={sidekick.kind === k} onClick={() => setCast('sidekick', { kind: k, look: 0 })}>
                      {k === 'person' ? 'Person' : 'Pet'}
                    </button>
                  ))}
                </div>
              }
            >
              {picker('sidekick', sidekick)}
              {nameField('sidekick', 'Name', sidekick)}
              {ageAndPronoun(
                'sidekick',
                sidekick,
                pet ? <Select label="Kind of pet" value={sidekick.petType} options={PETS} names={{ dog: 'Dog', cat: 'Cat', mouse: 'Mouse' }} onChange={(v) => setCast('sidekick', { petType: v as Sidekick['petType'] })} /> : undefined,
              )}
              <Stats p={sidekick} />
              {items3('sidekick', 'Sidekick', sidekick)}
            </Section>

            <Section cast title="The Grown-up">
              {picker('grownup', grownup)}
              <div className="flex gap-3">
                <div className="min-w-0 flex-[3]">{nameField('grownup', 'Name', grownup)}</div>
                <TextField className="flex-[2]" label="Called" placeholder="Grandma…" value={grownup.label} list="labels" onChange={(v) => setCast('grownup', { label: v })} />
                <datalist id="labels">{LABEL_POOL.map((l) => <option key={l} value={l} />)}</datalist>
              </div>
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
            <button type="submit" className="btn-gilt the-end text-lg">Start the Story <span aria-hidden="true">✦</span></button>
          </div>
        </div>
      </form>
    </main>
  )
}
