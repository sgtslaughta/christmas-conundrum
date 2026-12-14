export type AgeBracket = 'little-kid' | 'big-kid' | 'teen' | 'adult' | 'grandparent'
export type Pronoun = 'he' | 'she' | 'they'
export type PetType = 'dog' | 'cat' | 'hamster' | 'goat' | 'parrot' | 'guinea-pig'
export type Role = 'hero' | 'sidekick' | 'grownup'
export type StatName = 'bravery' | 'cheer' | 'cleverness'
export interface Person { name: string; age: AgeBracket; pronoun: Pronoun; startItem: number }
export interface Sidekick extends Person { kind: 'person' | 'pet'; petType: PetType }
export interface Grownup extends Person { label: string }
export interface Cast { hero: Person; sidekick: Sidekick; grownup: Grownup }
export type AdlibKey = 'sillyWord'|'food'|'animal'|'sound'|'place'|'adjective'|'number'|'exclamation'|'smell'|'dance'
export type Adlibs = Record<AdlibKey, string>
export interface Dedication { owner: string; teller: string }
export interface Setup { cast: Cast; adlibs: Adlibs; dedication: Dedication; seed: number }
export interface Segment { text: string; voice?: string; sfx: string[]; act: boolean }
export interface Roll { id: string; who: Role; stat: StatName; value: number; success: boolean }
export interface StoryPage {
  id: number; img?: string; chapter?: string; ending?: string; rare: boolean
  segments: Segment[]; choices: { index: number; text: string }[]; chosen?: number; roll?: Roll; found?: string
}
export interface Snapshot { satchel: string[]; stats: Record<Role, Record<StatName, number>>; nice: number; chapters: string[]; ending?: string }
export interface ItemDef { id: string; value: number; name: string; desc: string; emoji: string; bonus?: { stat: StatName; amount: number } }
