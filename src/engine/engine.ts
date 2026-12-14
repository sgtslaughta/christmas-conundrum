import { Story } from 'inkjs/engine/Story'
import type { InkList } from 'inkjs/engine/InkList'
import { inkVars } from '../cast/inkVars'
import type { ItemDef, Role, Roll, Setup, Snapshot, StatName, StoryPage } from '../types'
import { parseTags } from './tags'

export interface Engine {
  pages(): StoryPage[]
  choose(pageId: number, index: number): void
  snapshot(): Snapshot
  done(): boolean
}

const ROLES: Role[] = ['hero', 'sidekick', 'grownup']
const STATS: StatName[] = ['bravery', 'cheer', 'cleverness']

function parseRoll(v: string): Roll | undefined {
  const [id, who, stat, value, res] = v.split(':')
  if (!id || !res) return undefined
  return { id, who: who as Role, stat: stat as StatName, value: Number(value), success: res === 'pass' }
}

export function createEngine(storyJson: object | string, setup: Setup, items: ItemDef[]): Engine {
  const story = new Story(storyJson as string)
  for (const [k, v] of Object.entries(inkVars(setup, items))) story.variablesState[k] = v

  const pages: StoryPage[] = []
  const chapters: string[] = []
  let ending: string | undefined
  let fresh = true // next text starts a new page

  const newPage = (): StoryPage => {
    const p: StoryPage = { id: pages.length, rare: false, segments: [], choices: [] }
    pages.push(p)
    fresh = false
    return p
  }

  function advance(): void {
    while (story.canContinue) {
      const text = (story.Continue() ?? '').trim()
      const tags = parseTags(story.currentTags ?? [])
      let page = pages[pages.length - 1]
      if (!page || fresh || ('page' in tags && page.segments.length)) page = newPage()
      if ('img' in tags) page.img = tags.img
      if ('chapter' in tags) {
        page.chapter = tags.chapter
        if (!chapters.includes(tags.chapter)) chapters.push(tags.chapter)
      }
      if ('ending' in tags) page.ending = ending = tags.ending
      if ('found' in tags) page.found = tags.found
      if ('rare' in tags) page.rare = true
      if ('roll' in tags) page.roll = parseRoll(tags.roll)
      if (!text) continue
      page.segments.push({
        text,
        voice: tags.voice,
        sfx: 'sfx' in tags ? [tags.sfx] : [],
        act: 'act' in tags,
      })
    }
    const page = pages[pages.length - 1]
    if (page) page.choices = story.currentChoices.map((c) => ({ index: c.index, text: c.text }))
    fresh = true
  }

  const num = (name: string): number => {
    const v = story.variablesState[name]
    return typeof v === 'number' ? v : 0
  }

  advance()

  return {
    pages: () => pages,
    choose(pageId, index) {
      const last = pages[pages.length - 1]
      if (!last || last.id !== pageId || last.chosen !== undefined) throw new Error('locked')
      last.chosen = index
      story.ChooseChoiceIndex(index)
      advance()
    },
    snapshot() {
      const list = story.variablesState.satchel as InkList | undefined
      const satchel = list?.orderedItems?.map((e) => e.Key.itemName ?? '') ?? []
      const stats = {} as Snapshot['stats']
      for (const r of ROLES) {
        stats[r] = {} as Record<StatName, number>
        for (const s of STATS) stats[r][s] = num(`${r}_${s}`)
      }
      return { satchel, stats, nice: num('nice'), chapters: [...chapters], ending }
    },
    done: () => !story.canContinue && story.currentChoices.length === 0,
  }
}
