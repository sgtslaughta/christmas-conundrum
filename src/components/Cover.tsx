import { useState } from 'react'
import Snow from './Snow'

const STEPS = [
  ['✍️', 'Name your cast', 'Put your family, friends and pets in the story, plus a few silly words.'],
  ['🧭', 'Choose the path', 'Pick what happens next. When things get tricky, roll the dice.'],
  ['🔊', 'Listen along', 'A storyteller reads every page aloud, with voices for Santa and the elves.'],
  ['🎁', 'Find a happy ending', 'Collect treasures, reach one of many endings, then print your book.'],
] as const

/** Welcome splash: what this is, how it works, one button in. */
export default function Cover({ onBegin }: { onBegin: () => void }) {
  const [broken, setBroken] = useState(false)
  return (
    <main className="relative flex min-h-screen items-center justify-center p-4 sm:p-8">
      <Snow />
      <div className="parchment relative w-full max-w-5xl rounded-md p-3 sm:p-4">
        <div className="lights" />
        <div className="gilt-border m-3 grid items-center gap-6 px-5 py-7 sm:m-4 sm:px-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10 md:py-6">
          {broken ? (
            <div className="gilt-border flex aspect-[3/4] max-h-[40dvh] w-full flex-col items-center justify-center bg-holly/15 md:max-h-none" aria-hidden="true">
              <span className="text-7xl">📖</span>
            </div>
          ) : (
            <img
              src={import.meta.env.BASE_URL + 'art/welcome-storybook.webp'}
              fetchPriority="high"
              alt="A family by the fire opens a glowing storybook; a sleigh, an elf and a snowman swirl out of its pages."
              className="cover-art mx-auto block aspect-[3/4] max-h-[40dvh] w-auto max-w-full rounded-sm object-cover md:max-h-[78dvh]"
              onError={() => setBroken(true)}
            />
          )}
          <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
            <div>
              <h1 className="font-display text-3xl leading-tight font-bold text-berry sm:text-5xl md:text-4xl lg:text-5xl">The Christmas Conundrum</h1>
              <p className="mt-2 text-lg text-ink italic sm:text-xl">
                A choose-your-own Christmas story starring <em>your</em> family. It's different every time.
              </p>
            </div>
            <ol className="flex w-full flex-col gap-3 text-left">
              {STEPS.map(([icon, title, body]) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-gilt bg-parchment text-xl shadow-sm" aria-hidden="true">
                    {icon}
                  </span>
                  <span>
                    <strong className="font-display text-lg text-holly">{title}</strong>
                    <span className="block text-ink/85">{body}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="flex flex-col items-center gap-2 md:items-start">
              <button type="button" className="btn-gilt text-lg" onClick={onBegin}>
                Start your story
              </button>
              <p className="text-sm text-ink/70">Free, no sign-up. Best read aloud together.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
