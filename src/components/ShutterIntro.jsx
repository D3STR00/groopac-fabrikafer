import { useState } from 'react'

const SLATS = 14
const KEY = 'shutter-intro-seen'

// The intro is desktop only. On phones it would delay the page, which hurts
// speed and ad performance, so phones go straight to the content.
function shouldSkip() {
  try {
    if (window.matchMedia('(max-width: 799px)').matches) return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

function remember() {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    // storage unavailable: the intro will simply play again next time
  }
}

// A stack of steel slats that lifts once, like a roller shutter, to reveal the page.
export default function ShutterIntro() {
  const [done, setDone] = useState(shouldSkip)

  if (done) return null

  const finish = () => {
    remember()
    setDone(true)
  }

  return (
    <div className="shutter" aria-hidden="true">
      {Array.from({ length: SLATS }, (_, i) => (
        <div
          key={i}
          className="shutter-slat"
          style={{ '--i': i }}
          onAnimationEnd={i === SLATS - 1 ? finish : undefined}
        />
      ))}
    </div>
  )
}
