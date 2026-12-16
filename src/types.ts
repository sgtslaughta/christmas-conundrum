export type AgeBracket = 'little-kid' | 'big-kid' | 'teen' | 'adult' | 'grandparent'
export type Pronoun = 'he' | 'she' | 'they'
export type PetType = 'dog' | 'cat' | 'mouse'
export type Role = 'hero' | 'sidekick' | 'grownup'
export type StatName = 'bravery' | 'cheer' | 'cleverness'
/** look: which portrait. People 0 neutral, 1 female, 2 male; pets 0 young, 1 old. Optional for old share links. */
export interface Person { name: string; age: AgeBracket; pronoun: Pronoun; startItem: number; look?: number }
export interface Sidekick extends Person { kind: 'person' | 'pet'; petType: PetType }
export interface Grownup extends Person { label: string }
export interface Cast { hero: Person; sidekick: Sidekick; grownup: Grownup }
export type AdlibKey = 'sillyWord'|'food'|'animal'|'sound'|'place'|'adjective'|'number'|'exclamation'|'smell'|'dance'
export type Adlibs = Record<AdlibKey, string>
export interface Dedication { owner: string; teller: string }
export interface Setup { cast: Cast; adlibs: Adlibs; dedication: Dedication; seed: number }
export interface Segment { text: string; voice?: string; sfx: string[]; act: boolean }
/** value: the die (1–6); bonus: the roller's power; target: what value + bonus had to reach. */
export interface Roll { id: string; who: Role; stat: StatName; value: number; success: boolean; bonus?: number; target?: number }
export interface StoryPage {
  id: number; img?: string; chapter?: string; ending?: string; rare: boolean
  segments: Segment[]; choices: { index: number; text: string }[]; chosen?: number; roll?: Roll; found?: string
  /** The question posed before the choices (ink line tagged `# ask`). */
  ask?: string
  /** For a "who will…" question: the power the job needs and each cast member's value of it right then. */
  power?: { stat: StatName; values: Record<Role, number> }
}
export interface Snapshot { satchel: string[]; stats: Record<Role, Record<StatName, number>>; nice: number; chapters: string[]; ending?: string; path: string[] }
export interface ItemDef { id: string; value: number; name: string; desc: string; emoji: string; bonus?: { stat: StatName; amount: number } }
