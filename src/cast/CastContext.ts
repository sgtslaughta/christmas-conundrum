import { createContext, useContext } from 'react'
import type { Setup } from '../types'

/** The current cast and ad-libs, for components deep inside the book (choice labels, ad-lib highlights). */
export const CastContext = createContext<Setup | null>(null)
export const useCast = () => useContext(CastContext)
