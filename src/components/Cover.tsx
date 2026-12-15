import { useState } from 'react'
import Snow from './Snow'

export default function Cover({ onBegin }: { onBegin: () => void }) {
  const [broken, setBroken] = useState(false)
  return (
    <main className="relative flex min-h-screen items-center justify-center p-4 sm:p-8">
      <Snow />
      <div className="parchment relative w-full max-w-xl rounded-md p-3 sm:p-4">
        <div className="lights" />
        <div className="gilt-border m-3 flex flex-col items-center gap-5 px-5 py-8 text-center sm:m-4 sm:px-10 sm:py-10">
          <h1 className="font-display text-3xl leading-tight font-bold text-berry sm:text-5xl">
            The Christmas Conundrum
          </h1>
          {broken ? (
            <div className="gilt-border flex h-[45dvh] w-full max-w-sm flex-col items-center justify-center gap-3 bg-holly/15 p-6">
              <span className="text-7xl" aria-hidden="true">❄️</span>
              <span className="font-display text-xl text-holly">The Christmas Conundrum</span>
            </div>
          ) : (
            // The cover art paints its own gilded frame, so no extra border here.
            <img
              src={import.meta.env.BASE_URL + 'art/cover.webp'}
              fetchPriority="high"
              alt="Storybook cover: a family in winter coats watches a sleigh crash onto their snowy roof"
              className="cover-art mx-auto block aspect-[3/4] max-h-[48dvh] w-auto max-w-full rounded-sm object-contain"
              onError={() => setBroken(true)}
            />
          )}
          <p className="text-xl text-ink italic sm:text-2xl">A Choose-Your-Own Christmas Story</p>
          <button type="button" className="btn-gilt text-lg" onClick={onBegin}>
            Begin
          </button>
        </div>
      </div>
    </main>
  )
}
