import { useState } from 'react'
import images from '../data/images.json'

const ALT = new Map(images.map((i) => [i.id, i.alt]))

export default function Illustration({ id }: { id?: string }) {
  const [broken, setBroken] = useState<string | null>(null)
  const alt = (id && ALT.get(id)) || 'A storybook illustration.'
  if (!id || broken === id) {
    return (
      <figure className="gilt-border m-0 flex h-full w-full flex-col items-center justify-center gap-3 bg-holly/15 p-4 text-center">
        <span className="text-6xl" aria-hidden="true">❄️</span>
        <figcaption className="text-sm text-holly italic sm:text-base">{alt}</figcaption>
      </figure>
    )
  }
  return (
    <img
      src={`${import.meta.env.BASE_URL}art/${id}.webp`}
      alt={alt}
      className="gilt-border block h-full w-full bg-holly/10 object-cover"
      onError={() => setBroken(id)}
    />
  )
}
