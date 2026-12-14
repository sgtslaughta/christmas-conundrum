import { useState } from 'react'
import Cover from './components/Cover'
import CastForm from './components/CastForm'
import { isValidSetup } from './cast/hash'
import { loadJSON } from './hooks/useLocalStorage'
import type { Setup } from './types'

function saved(): Setup | null {
  try {
    return loadJSON<Setup | null>(localStorage.getItem('cc.setup'), null, isValidSetup)
  } catch {
    return null
  }
}

export default function App() {
  const [step, setStep] = useState<'cover' | 'form' | 'book'>(() => (location.search.includes('form') ? 'form' : 'cover'))
  const [, setSetup] = useState<Setup | null>(null)
  if (step === 'cover') return <Cover onBegin={() => setStep('form')} />
  // Task 13 replaces the placeholder below with the book.
  if (step === 'book') return <main className="p-8 text-center text-parchment">The story begins...</main>
  return <CastForm initial={saved()} onSubmit={(s) => { setSetup(s); setStep('book') }} />
}
