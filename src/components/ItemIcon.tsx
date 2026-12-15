import { useState } from 'react'

// Painted item art from public/art/item-<id>.webp; falls back to the item's emoji if the file is missing.
export default function ItemIcon({ id, emoji, className = 'h-14 w-14' }: { id: string; emoji?: string; className?: string }) {
  const [broken, setBroken] = useState(false)
  if (broken) return <span className="text-3xl" aria-hidden="true">{emoji ?? '🎁'}</span>
  return (
    <img
      src={`${import.meta.env.BASE_URL}art/item-${id}.webp`}
      alt=""
      loading="lazy"
      className={`${className} rounded-md object-cover mix-blend-multiply`}
      onError={() => setBroken(true)}
    />
  )
}
