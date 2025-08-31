'use client'

import type { Liff } from '@line/liff'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

type LiffState = { liff: Liff | null; liffError: string | null }
const Ctx = createContext<LiffState>({ liff: null, liffError: null })

export function LiffProvider({ children }: { children: ReactNode }) {
  const [liff, setLiff] = useState<Liff | null>(null)
  const [liffError, setLiffError] = useState<string | null>(null)

  useEffect(() => {
    import('@line/liff')
      .then((m) => m.default)
      .then((l) =>
        l.init({ liffId: process.env.NEXT_PUBLIC_LIFF_ID! })
          .then(() => setLiff(l))
          .catch((e: Error) => setLiffError(e.toString()))
      )
  }, [])

  return <Ctx.Provider value={{ liff, liffError }}>{children}</Ctx.Provider>
}

export function useLiff() {
  return useContext(Ctx)
}
