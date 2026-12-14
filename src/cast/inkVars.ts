import type { ItemDef, Person, Pronoun, Setup, Sidekick } from '../types'
import { statsFor } from './stats'

type V = string | number | boolean

const PRONOUNS: Record<Pronoun, [string, string, string, string, string]> = {
  he: ['he', 'He', 'him', 'his', 'is'],
  she: ['she', 'She', 'her', 'her', 'is'],
  they: ['they', 'They', 'them', 'their', 'are'],
}

function role(r: string, p: Person | Sidekick, items: ItemDef[]): Record<string, V> {
  const [they, They, them, their, are] = PRONOUNS[p.pronoun]
  const pet = 'kind' in p && p.kind === 'pet'
  const st = statsFor(p, items)
  return {
    [`${r}_name`]: p.name, [`${r}_they`]: they, [`${r}_They`]: They, [`${r}_them`]: them,
    [`${r}_their`]: their, [`${r}_are`]: are, [`${r}_is_pet`]: pet, [`${r}_age`]: pet ? 'pet' : p.age,
    [`${r}_bravery`]: st.bravery, [`${r}_cheer`]: st.cheer, [`${r}_cleverness`]: st.cleverness,
    [`${r}_start`]: p.startItem,
  }
}

export function inkVars(setup: Setup, items: ItemDef[]): Record<string, V> {
  const { cast, adlibs } = setup
  const out: Record<string, V> = {
    seed: setup.seed,
    ...role('hero', cast.hero, items),
    ...role('sidekick', cast.sidekick, items),
    ...role('grownup', cast.grownup, items),
    sidekick_pet: cast.sidekick.kind === 'pet' ? cast.sidekick.petType : '',
    grownup_label: cast.grownup.label,
  }
  for (const [k, v] of Object.entries(adlibs)) out[`ad_${k}`] = v
  return out
}
