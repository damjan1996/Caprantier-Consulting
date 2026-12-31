'use client'

import Link from 'next/link'
import { useState, type ComponentProps } from 'react'

/** Erst bei Mauszeiger oder Tastaturfokus vorladen. Sichtbare Linklisten
 * sollen beim Laden und Scrollen keine ganzen Seitenfamilien abrufen. */
export default function IntentLink({ onMouseEnter, onFocus, prefetch, ...props }: ComponentProps<typeof Link>) {
  const [interested, setInterested] = useState(false)

  return (
    <Link
      {...props}
      prefetch={interested ? prefetch : false}
      onMouseEnter={event => {
        setInterested(true)
        onMouseEnter?.(event)
      }}
      onFocus={event => {
        setInterested(true)
        onFocus?.(event)
      }}
    />
  )
}
