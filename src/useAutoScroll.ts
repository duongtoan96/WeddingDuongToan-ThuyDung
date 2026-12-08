import { useEffect } from 'react'

const START_DELAY_MS = 2000
const SCROLL_SPEED_PX_PER_SECOND = 30

export default function useAutoScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const root = document.documentElement
    if (reducedMotion.matches || window.location.hash) return

    let frame = 0
    let timer = 0
    let previousTime: number | undefined
    let position = 0
    let stopped = false

    const stop = () => {
      if (stopped) return
      stopped = true
      window.clearTimeout(timer)
      window.cancelAnimationFrame(frame)
      root.classList.remove('auto-scrolling')
      window.removeEventListener('pointerdown', stop, true)
      window.removeEventListener('touchstart', stop, true)
      window.removeEventListener('wheel', stop, true)
      window.removeEventListener('keydown', stop, true)
      reducedMotion.removeEventListener('change', onMotionChange)
    }

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) stop()
    }

    const scroll = (time: number) => {
      if (document.visibilityState === 'visible' && previousTime !== undefined) {
        const maxScroll = root.scrollHeight - window.innerHeight
        position = Math.min(maxScroll, position + Math.min(time - previousTime, 100) * SCROLL_SPEED_PX_PER_SECOND / 1000)
        window.scrollTo(0, position)
        if (position >= maxScroll) {
          stop()
          return
        }
      }
      previousTime = document.visibilityState === 'visible' ? time : undefined
      frame = window.requestAnimationFrame(scroll)
    }

    window.addEventListener('pointerdown', stop, { capture: true, passive: true })
    window.addEventListener('touchstart', stop, { capture: true, passive: true })
    window.addEventListener('wheel', stop, { capture: true, passive: true })
    window.addEventListener('keydown', stop, true)
    reducedMotion.addEventListener('change', onMotionChange)

    timer = window.setTimeout(() => {
      position = window.scrollY
      root.classList.add('auto-scrolling')
      frame = window.requestAnimationFrame(scroll)
    }, START_DELAY_MS)

    return stop
  }, [])
}
