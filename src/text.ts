import map from './data/storyMap.json'

/** Straight → typographic quotes. IM Fell draws `"` as a closing curl, so opening quotes look backwards. */
export const curly = (s: string): string =>
  s
    .replace(/(^|[\s([{—-])"/g, '$1“')
    .replace(/"/g, '”')
    .replace(/(^|[\s([{—-])'/g, '$1‘')
    .replace(/'/g, '’')

const LABEL = new Map(map.nodes.map((n) => [n.id, n.label]))
/** Ink chapter tag id → reader-facing title ("crash" → "The Crash"). */
export const chapterTitle = (id: string): string => LABEL.get(id) ?? id
